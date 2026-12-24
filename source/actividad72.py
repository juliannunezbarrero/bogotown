"""Percentiles de actividad potencial y jerarquía vial para Bogotown.

Python 3.9+. Por defecto usa dist/ y work/r72/vias.json. Si falta el
inventario, lo reconstruye en memoria con calles72.py. --osm permite añadir
el extracto local de osm.py, sin red. El atlas sólo aporta plazas y nombres de
referencia para el informe, sus destinos de cámara no son paraderos.

Peatón: 36% locales cercanos, 20% destinos de barrio, 15% transporte, 13%
superficie construida, 10% conectividad, 6% cruces. Los radios son 65, 200,
180, 130, 180 y 70 m, respectivamente. Vía: 65% clase funcional, 20%
ancho de calzada en el juego y 15% conectividad a 450 m. Los valores y pesos
quedan fijos para que se pueda reproducir y auditar el resultado.

La salida se indexa por id y expresa peaton/via como percentiles de 0 a 100
de todos los tramos, con rango medio en empates. Los demás campos conservan
las señales antes de ponderar. superficie_construida usa miles de m² de
planta ponderados por uso y distancia. cobertura_eje indica la fracción de
muestras emparejadas con una calzada, cuyo ancho y clase pueden ser nulos.

Para las señales espaciales se promedian muestras equidistantes a lo largo
de cada tramo. Los puntos pierden peso linealmente con la distancia. El grafo
usa intersecciones compartidas de calles72 y distancias por la red, sin
inferir un cruce a nivel por la mera intersección de dos líneas.

Son aproximaciones sin aforos, frecuencia de rutas, horarios ni afluencia
observada. La cobertura y fecha de OSM varían. Los locales renderizados son
una selección, varios usos de edificios son aproximados y los pasos dibujados
se infieren de la geometría cuando falta cartografía explícita. El acceso a
puntos cercanos no descuenta cerramientos ni desniveles. El grafo omite calles
fuera del mapa y no representa restricciones de giro, sentidos, ni andenes.
"""

import argparse
from collections import Counter, defaultdict
import gzip
import heapq
import json
from math import ceil, dist, floor
from pathlib import Path
import unicodedata

from calles72 import REPO, SALIDA as INVENTARIO, distancia_punto, interpolar, tramos

CELDA = 64
EMPAREJAMIENTO = 5
CLASE_VIAL = (0.22, 0.58, 0.82, 1.0)
USO_EDIFICIO = (0.8, 0.8, 1.0, 1.0, 1.0, 0.55, 0.2, 0.8)
COMERCIO = {
    "bar", "pub", "cafe", "restaurant", "fast_food", "ice_cream",
    "bank", "pharmacy", "cinema", "theatre", "marketplace",
}
DESTINOS = {
    "school", "college", "university", "kindergarten", "hospital", "clinic",
    "library", "community_centre", "arts_centre", "place_of_worship",
}
SALIDA = INVENTARIO.with_name("actividad.json")


def posiciones(a, b, margen):
    limites = [
        range(floor((min(x, y) - margen) / CELDA), floor((max(x, y) + margen) / CELDA) + 1)
        for x, y in zip(a, b)
    ]
    return ((i, j) for i in limites[0] for j in limites[1])


class Puntos:
    def __init__(self):
        self.celdas = defaultdict(list)

    def agregar(self, p, peso, nombre=""):
        self.celdas[next(posiciones(p, p, 0))].append((p, peso, nombre))

    def cerca(self, p, radio):
        for celda in posiciones(p, p, radio):
            for q, peso, nombre in self.celdas.get(celda, ()):
                distancia = dist(p, q)
                if distancia < radio:
                    yield distancia, peso, nombre

    def intensidad(self, p, radio):
        return sum(peso * (1 - d / radio) for d, peso, _ in self.cerca(p, radio))

    def agregar_unico(self, p, peso, radio, nombre=""):
        if not any(not nombre or n == nombre for _, _, n in self.cerca(p, radio)):
            self.agregar(p, peso, nombre)


def leer(archivo):
    abrir = gzip.open if archivo.suffix == ".bin" else open
    with abrir(archivo, "rt", encoding="utf-8") as fichero:
        return json.load(fichero)


def metros(puntos):
    return [(x / 10, z / 10) for x, z in puntos]


def centro_area(puntos):
    """Centroide y área del polígono, en m y m²."""
    aristas = list(zip(puntos, puntos[1:] + puntos[:1]))
    cruces = [x * v - z * u for (x, z), (u, v) in aristas]
    doble = sum(cruces)
    if abs(doble) < 0.01:
        return puntos[0], 0.0
    centro = tuple(
        sum((a[eje] + b[eje]) * c for (a, b), c in zip(aristas, cruces)) / (3 * doble)
        for eje in (0, 1)
    )
    return centro, abs(doble) / 2


def muestras(puntos, paso=40):
    """Devuelve muestras en los centros de intervalos de igual largo."""
    aristas = list(zip(puntos, puntos[1:]))
    largos = [dist(a, b) for a, b in aristas]
    total = sum(largos)
    if total == 0:
        yield puntos[0]
        return
    n = max(1, ceil(total / paso))
    i, acumulado = 0, 0.0
    for j in range(n):
        buscado = total * (j + 0.5) / n
        while i + 1 < len(largos) and acumulado + largos[i] <= buscado:
            acumulado += largos[i]
            i += 1
        yield interpolar(*aristas[i], (buscado - acumulado) / largos[i])


def clave(nombre):
    texto = unicodedata.normalize("NFKD", nombre.casefold())
    return "".join(c for c in texto if c.isalnum())


def peso_local(subtipo):
    if subtipo == 4:  # Reparación, repuestos y otros comercios de automotor.
        return 0.55
    if subtipo in (2, 3, 6, 10, 13):  # Farmacia, banco, hogar, ferretería, hotel.
        return 0.8
    return 1.0


def agregar_osm(archivo, locales, destinos, transporte, pasos):
    vias, nodos = leer(archivo)
    for tags, geometria in vias + nodos:
        area = 0.0
        punto = tuple(geometria)
        if isinstance(geometria[0], list):
            if len(geometria) >= 4 and geometria[0] == geometria[-1]:
                punto, area = centro_area(geometria[:-1])
            else:
                punto, = muestras(geometria, paso=float("inf"))
        if tags.get("access") in ("no", "private"):
            continue
        nombre = clave(tags.get("name", ""))
        comercio, uso = tags.get("shop"), tags.get("amenity")
        turismo, recreo = tags.get("tourism"), tags.get("leisure")
        if tags.get("highway") == "bus_stop" or tags.get("public_transport") in (
            "platform", "stop_position;platform", "platform;stop_position"
        ):
            transporte.agregar_unico(punto, 1.0, 20)
        if tags.get("footway") == "crossing" or tags.get("highway") == "crossing":
            pasos.agregar_unico(punto, 1.0, 10)
        if nombre and (
            (comercio and comercio not in ("no", "yes", "vacant"))
            or uso in COMERCIO or turismo == "hotel"
        ):
            subtipo = 0
            if comercio in ("car", "car_parts", "car_repair", "tyres", "motorcycle", "motorcycle_repair"):
                subtipo = 4
            elif uso in ("bank", "pharmacy") or turismo == "hotel" or comercio in (
                "furniture", "hardware", "interior_decoration", "doityourself"
            ):
                subtipo = 2
            locales.agregar_unico(punto, peso_local(subtipo), 35, nombre)
        if (
            uso in DESTINOS or turismo in ("museum", "gallery", "attraction")
            or recreo in ("park", "sports_centre") or comercio == "mall"
        ) and (nombre or area >= 450):
            peso = 0.65 + min(area / 6000, 1.35)
            destinos.agregar_unico(punto, peso, 40, nombre)


def cargar(dist_dir, osm):
    locales, destinos, transporte, pasos, edificios = (Puntos() for _ in range(5))
    ejes = defaultdict(list)
    paraderos_base, pasos_base = [], []
    for i in range(-11, 12):
        for j in range(-11, 12):
            datos = leer(dist_dir / "ciudad" / f"{i}_{j}.bin")
            for ancho, clase, nombre, puntos, *_ in datos[0]:
                linea = metros(puntos)
                for a, b in zip(linea, linea[1:]):
                    for celda in posiciones(a, b, EMPAREJAMIENTO):
                        ejes[nombre, celda].append((a, b, clase, ancho / 50))
            for _, pisos, uso, anillo, _ in datos[1]:
                p, area = centro_area(metros(anillo))
                edificios.agregar(p, area * min(pisos, 15) * USO_EDIFICIO[uso] / 1000)
            for tipo, x, z in datos[5]:
                if tipo == 2:
                    paraderos_base.append((x / 10, z / 10))
            if len(datos) > 6:
                for x, z, _, _, tipo, nombre, *extra in datos[6]:
                    subtipo = extra[0] if extra else tipo
                    locales.agregar_unico((x / 10, z / 10), peso_local(subtipo), 25, clave(nombre))
            if len(datos) > 7:
                pasos_base.extend((x / 10, z / 10) for x, z, *_ in datos[7])

    # El núcleo usa zonas de catastro por bandas de altura, algunas también
    # presentes en las celdas. Se añaden únicamente las bandas del núcleo.
    excluidos = set(leer(dist_dir / "ciudad" / "nucleo.json"))
    for lote, inferior, superior, anillo in leer(dist_dir / "barrio.json")[0]:
        if lote in excluidos:
            p, area = centro_area(anillo)
            edificios.agregar(p, area * max(0, min(superior, 15) - inferior) * 0.8 / 1000)

    if osm is not None:
        agregar_osm(osm, locales, destinos, transporte, pasos)
    for p in paraderos_base:
        transporte.agregar_unico(p, 1.0, 20)
    for p in pasos_base:
        pasos.agregar_unico(p, 0.35, 13)
    _, zonas, lugares = leer(dist_dir / "ciudad" / "atlas.bin")
    for clase, anillo in zonas:
        if clase == 5:
            p, area = centro_area(anillo)
            destinos.agregar_unico(p, 0.65 + min(area / 6000, 1.35), 40)
    return ejes, (locales, destinos, transporte, pasos, edificios), lugares


def medir_via(nombre, puntos, ejes):
    """Alinea los ejes simplificados por nombre y distancia, nunca por clase."""
    clases, anchos = [], []
    for p in puntos:
        candidatos = ejes.get((nombre, next(posiciones(p, p, 0))), ())
        d, clase, ancho = min(
            ((distancia_punto(p, a, b), cat, w) for a, b, cat, w in candidatos),
            default=(float("inf"), 0, 0.0),
        )
        if d <= EMPAREJAMIENTO:
            clases.append(clase)
            anchos.append(ancho)
    if not clases:
        return None, None, 0.0, 0.0
    clase = Counter(clases).most_common(1)[0][0]
    jerarquia = sum(CLASE_VIAL[c] for c in clases) / len(clases)
    return clase, sum(anchos) / len(anchos), jerarquia, len(clases) / len(puntos)


def conectividad(vecinos, a, b, largo):
    """Ramas en cruces alcanzables por la red, con decaimiento por distancia."""
    peatones, vias = 0.0, 0.0
    mitad = largo / 2
    distancias = {a: mitad, b: mitad}
    pendientes = [(mitad, p) for p in sorted(distancias)]
    while pendientes:
        d, p = heapq.heappop(pendientes)
        if d != distancias[p] or d >= 450:
            continue
        ramas = min(3, max(0, len(vecinos[p]) - 2))
        peatones += ramas * max(0, 1 - d / 180)
        vias += ramas * (1 - d / 450)
        for q, longitud in vecinos[p].items():
            llegada = d + longitud
            if llegada < min(450, distancias.get(q, float("inf"))):
                distancias[q] = llegada
                heapq.heappush(pendientes, (llegada, q))
    return peatones, vias


def percentiles(valores):
    """Posición de 0 a 100, con rango medio para los empates."""
    orden = sorted(valores, key=valores.get)
    n = len(orden)
    salida = {}
    i = 0
    while i < n:
        j = i + 1
        while j < n and valores[orden[j]] == valores[orden[i]]:
            j += 1
        rango = round(50 * (i + j - 1) / (n - 1), 2) if n > 1 else 50.0
        salida.update((k, rango) for k in orden[i:j])
        i = j
    return salida


def saturar(valor, escala):
    return valor / (valor + escala)


def puntuar(inventario, dist_dir, osm=None):
    ejes, puntos, lugares = cargar(dist_dir, osm)
    vecinos = defaultdict(dict)
    for t in inventario:
        a, b = tuple(t["puntos"][0]), tuple(t["puntos"][-1])
        largo = min(t["largo"], vecinos[a].get(b, float("inf")))
        vecinos[a][b] = vecinos[b][a] = largo

    salida, peaton, vial = {}, {}, {}
    for t in inventario:
        id_tramo = t["id"]
        linea = t["puntos"]
        m = list(muestras(linea))
        locales, destinos, transporte, pasos, edificios = [
            sum(indice.intensidad(p, radio) for p in m) / len(m)
            for indice, radio in zip(puntos, (65, 200, 180, 70, 130))
        ]
        cruce_p, cruce_v = conectividad(vecinos, tuple(linea[0]), tuple(linea[-1]), t["largo"])
        clase, ancho, jerarquia, ajuste = medir_via(t["nombre"], m, ejes)
        # Las calles de servicio conservan menor jerarquía dentro de la clase 0.
        if t["nombre"] == "Vía de servicio":
            jerarquia *= 0.5

        peaton[id_tramo] = (
            0.36 * saturar(locales, 5) + 0.20 * saturar(destinos, 5)
            + 0.15 * saturar(transporte, 2) + 0.13 * saturar(edificios, 12)
            + 0.10 * saturar(cruce_p, 4) + 0.06 * saturar(pasos, 2)
        )
        vial[id_tramo] = (
            0.65 * jerarquia + 0.20 * min(18, ancho or 0) / 18
            + 0.15 * saturar(cruce_v, 12)
        )
        salida[id_tramo] = dict(
            clase=clase, ancho_m=round(ancho, 2) if ancho is not None else None,
            cobertura_eje=round(ajuste, 3), locales=round(locales, 3),
            destinos=round(destinos, 3), paraderos=round(transporte, 3),
            pasos=round(pasos, 3), superficie_construida=round(edificios, 3),
            conexiones_180m=round(cruce_p, 3), conexiones_450m=round(cruce_v, 3),
        )
    for campo, valores in (("peaton", peaton), ("via", vial)):
        for id_tramo, percentil in percentiles(valores).items():
            salida[id_tramo][campo] = percentil
    return salida, lugares


def informar(inventario, actividad, lugares, cantidad):
    for campo, titulo in (("peaton", "Potencial peatonal"), ("via", "Jerarquía vial")):
        if cantidad <= 0:
            continue
        print(f"\n{titulo} — picos separados al menos 400 m")
        seleccion = []
        orden = sorted(inventario, key=lambda t: (-actividad[t["id"]][campo], t["id"]))
        for t in orden:
            p, = muestras(t["puntos"], paso=float("inf"))
            if any(dist(p, q) < 400 for q in seleccion):
                continue
            distancia, lugar = min(
                (dist(p, (x, z)), nombre) for nombre, _, x, z, *_ in lugares
            )
            cerca = f" · cerca de {lugar}" if distancia < 400 else ""
            valor = actividad[t["id"]][campo]
            print(f"  P{valor:05.2f} {t['nombre']} ({t['inicio']} — {t['fin']}){cerca}")
            seleccion.append(p)
            if len(seleccion) == cantidad:
                break


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=REPO / "dist")
    parser.add_argument("--vias", type=Path, help="inventario de calles72.py")
    parser.add_argument("--osm", type=Path, help="extracto local de osm.py, opcional")
    parser.add_argument("--salida", type=Path, default=SALIDA)
    parser.add_argument("--top", type=int, default=7, help="picos por índice (0 los omite)")
    opciones = parser.parse_args()
    entrada = opciones.vias
    if entrada is None and opciones.dist == REPO / "dist" and INVENTARIO.is_file():
        entrada = INVENTARIO
    inventario = leer(entrada) if entrada is not None else tramos(opciones.dist)
    actividad, lugares = puntuar(inventario, opciones.dist, opciones.osm)
    opciones.salida.parent.mkdir(parents=True, exist_ok=True)
    with opciones.salida.open("w", encoding="utf-8") as archivo:
        json.dump(actividad, archivo, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        archivo.write("\n")
    sin_eje = sum(d["clase"] is None for d in actividad.values())
    print(f"{len(actividad)} tramos · {sin_eje} sin eje emparejado · {opciones.salida}")
    informar(inventario, actividad, lugares, opciones.top)


if __name__ == "__main__":
    main()
