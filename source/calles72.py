"""Inventario de calzadas jugables de Bogotown, en coordenadas mundo (x, z).

Ejecutar con Python 3.9+ desde cualquier directorio. Por defecto usa las
529 celdas y los ejes del núcleo de dist/ y escribe work/r72/vias.json.
"""

import argparse
from collections import defaultdict
import gzip
import hashlib
import json
from math import ceil, dist, floor
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SALIDA = REPO.parents[1] / "work" / "r72" / "vias.json"
# Mismo rectángulo jugable que en ciudad.py, dentro del borde de las celdas.
LIMITES = ((-2900, 2900), (-3015, 2785))
NOMBRES_GENERICOS = {"Conector", "Vía de servicio", "Vía local"}
AJUSTE_CRUCE = 0.52


def punto(x, z):
    return (round(x, 2) or 0.0, round(z, 2) or 0.0)


def decimetros(p):
    return tuple(round(v * 10) for v in p)


def leer_celdas(directorio):
    for i in range(-11, 12):
        for j in range(-11, 12):
            archivo = directorio / "ciudad" / f"{i}_{j}.bin"
            with gzip.open(archivo, "rt", encoding="utf-8") as f:
                vias = json.load(f)[0]
            for _, _, nombre, coordenadas, _ in vias:
                yield nombre, [punto(x / 10, z / 10) for x, z in coordenadas]


def interpolar(a, b, t):
    return (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]))


def proyectar(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    norma2 = dx * dx + dz * dz
    if not norma2:
        return 0.0
    t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / norma2
    return max(0.0, min(1.0, t))


def distancia_punto(p, a, b):
    return dist(p, interpolar(a, b, proyectar(p, a, b)))


def recortar(a, b):
    """Recorta una arista al rectángulo jugable."""
    entrada, salida = 0.0, 1.0
    for eje, (minimo, maximo) in enumerate(LIMITES):
        origen, delta = a[eje], b[eje] - a[eje]
        if delta == 0:
            if not minimo <= origen <= maximo:
                return None
            continue
        s, t = sorted(((minimo - origen) / delta, (maximo - origen) / delta))
        entrada, salida = max(entrada, s), min(salida, t)
        if entrada >= salida:
            return None
    return punto(*interpolar(a, b, entrada)), punto(*interpolar(a, b, salida))


def elegir_nombre(a, b):
    return min((a, b), key=lambda n: (n in NOMBRES_GENERICOS, n))


def agregar(aristas, nombre, a, b):
    if a != b:
        clave = tuple(sorted((a, b)))
        aristas[clave] = elegir_nombre(aristas.get(clave, nombre), nombre)


def del_nucleo(a, b, segmentos):
    """Detecta las aristas de celda cubiertas por el eje de detalle."""
    margen = 0.52  # La simplificación de ciudad.py tiene tolerancia de 0,45 m.
    candidatos = [
        (c, d)
        for c, d in segmentos
        if all(
            min(a[i], b[i]) <= max(c[i], d[i]) + margen
            and max(a[i], b[i]) >= min(c[i], d[i]) - margen
            for i in (0, 1)
        )
    ]
    if not candidatos:
        return False
    pasos = max(1, ceil(dist(a, b) / 4))
    return all(
        any(distancia_punto(p, c, d) <= margen for c, d in candidatos)
        for p in (interpolar(a, b, i / pasos) for i in range(pasos + 1))
    )


def cargar_aristas(directorio, nucleo):
    por_nombre = defaultdict(list)
    precisos = {}
    for nombre, coordenadas in nucleo:
        for p in coordenadas:
            precisos[decimetros(p)] = p
        por_nombre[nombre].extend(zip(coordenadas, coordenadas[1:]))

    aristas = {}
    for nombre, coordenadas in leer_celdas(directorio):
        puntos = [precisos.get(decimetros(p), p) for p in coordenadas]
        for a, b in zip(puntos, puntos[1:]):
            if del_nucleo(a, b, por_nombre.get(nombre, ())):
                continue
            recorte = recortar(a, b)
            if recorte:
                agregar(aristas, nombre, *recorte)
    for nombre, segmentos in por_nombre.items():
        for a, b in segmentos:
            agregar(aristas, nombre, a, b)
    return aristas


def adyacencia(aristas):
    incidencias = defaultdict(list)
    for a, b in sorted(aristas):
        incidencias[a].append(b)
        incidencias[b].append(a)
    return incidencias


def celdas(a, b, margen=0):
    """Índice espacial local para buscar empalmes sin comparar toda la ciudad."""
    rangos = [
        range(floor((min(x, y) - margen) / 32), floor((max(x, y) + margen) / 32) + 1)
        for x, y in zip(a, b)
    ]
    for i in rangos[0]:
        for j in rangos[1]:
            yield i, j


def conectar_terminales(aristas):
    """Recupera uniones en T ocultas por la simplificación de los ejes.

    Un cruce entre interiores sin un nodo común puede ser un puente. Sólo se
    ajustan terminales de ramales que casi tocan otro eje.
    """
    vecinos = adyacencia(aristas)
    indice = defaultdict(list)
    for a, b in sorted(aristas):
        for celda in celdas(a, b, AJUSTE_CRUCE):
            indice[celda].append((a, b))

    cortes = defaultdict(list)
    reemplazos = {}
    for p, destinos in vecinos.items():
        if len(destinos) != 1 or en_limite(p):
            continue
        otro = destinos[0]
        opciones = []
        for a, b in indice[next(celdas(p, p))]:
            if otro in (a, b) or p in (a, b):
                continue
            t = proyectar(p, a, b)
            d = dist(p, interpolar(a, b, t))
            if d <= AJUSTE_CRUCE:
                opciones.append((d, a, b, t))
        if not opciones:
            continue
        d, a, b, t = min(opciones)
        if t in (0.0, 1.0):
            vecino = a if t == 0 else b
            # La esquina ya existe. Sólo corrige diferencias de cuantización.
            if d <= 0.15 and (len(vecinos[vecino]) > 1 or vecino < p):
                reemplazos[p] = vecino
        else:
            cortes[a, b].append((t, p))

    def resolver(p):
        while p in reemplazos:
            p = reemplazos[p]
        return p

    ajustadas = {}
    for (a, b), nombre in aristas.items():
        puntos = [a, *(p for _, p in sorted(cortes[a, b])), b]
        for p, q in zip(puntos, puntos[1:]):
            agregar(ajustadas, nombre, resolver(p), resolver(q))
    return ajustadas


def en_limite(p):
    return any(v in bordes for v, bordes in zip(p, LIMITES))


def recorridos(aristas):
    vecinos = adyacencia(aristas)
    nombres = {
        p: {aristas[tuple(sorted((p, q)))] for q in destinos}
        for p, destinos in vecinos.items()
    }
    cruces = {p for p, destinos in vecinos.items() if len(destinos) != 2 or len(nombres[p]) != 1}
    pendientes = set(aristas)

    def recorrer(a, b):
        clave = tuple(sorted((a, b)))
        nombre = aristas[clave]
        puntos = [a, b]
        pendientes.remove(clave)
        while b not in cruces:
            c = next(p for p in vecinos[b] if p != a)
            clave = tuple(sorted((b, c)))
            if clave not in pendientes:
                break
            pendientes.remove(clave)
            puntos.append(c)
            a, b = b, c
        return nombre, tuple(puntos)

    def extremo(p, nombre):
        otras = nombres[p] - {nombre}
        if otras:
            return " / ".join(sorted(otras, key=lambda n: (n in NOMBRES_GENERICOS, n)))
        if en_limite(p):
            return "Límite del mapa"
        if len(vecinos[p]) == 1:
            return "Sin salida"
        if p in cruces:
            return f"Empalme de {nombre}"
        return f"Circuito cerrado de {nombre}"

    for a in sorted(cruces):
        for b in vecinos[a]:
            if tuple(sorted((a, b))) in pendientes:
                nombre, puntos = recorrer(a, b)
                yield nombre, puntos, extremo(puntos[0], nombre), extremo(puntos[-1], nombre)
    for a, b in sorted(pendientes):
        if (a, b) in pendientes:
            nombre, puntos = recorrer(a, b)
            yield nombre, puntos, extremo(puntos[0], nombre), extremo(puntos[-1], nombre)


def orientacion(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def distancia_segmentos(a, b, c, d):
    o1, o2 = orientacion(a, b, c), orientacion(a, b, d)
    o3, o4 = orientacion(c, d, a), orientacion(c, d, b)
    if o1 * o2 < 0 and o3 * o4 < 0:
        return 0.0
    return min(
        distancia_punto(a, c, d),
        distancia_punto(b, c, d),
        distancia_punto(c, a, b),
        distancia_punto(d, a, b),
    )


def medir(puntos, referencia):
    segmentos = list(zip(puntos, puntos[1:]))
    largos = [dist(a, b) for a, b in segmentos]
    largo = sum(largos)
    mitad = largo / 2
    for (a, b), longitud in zip(segmentos, largos):
        if mitad <= longitud:
            medio = interpolar(a, b, mitad / longitud)
            break
        mitad -= longitud
    distancia = min(distancia_segmentos(a, b, c, d) for a, b in segmentos for c, d in referencia)
    return largo, distancia, min(distancia_punto(medio, a, b) for a, b in referencia)


def tramos(directorio=REPO / "dist"):
    """Devuelve los tramos completos, ordenados por distancia al eje de la 16."""
    directorio = Path(directorio)
    nucleo = [
        (nombre, [punto(x, z) for x, z in coordenadas])
        for nombre, coordenadas in json.loads((directorio / "vias.json").read_text(encoding="utf-8"))
    ]
    eje, = (coordenadas for nombre, coordenadas in nucleo if nombre == "Carrera 16")
    referencia = list(zip(eje, eje[1:]))
    red = conectar_terminales(cargar_aristas(directorio, nucleo))
    inventario = []
    for nombre, puntos, inicio, fin in recorridos(red):
        inverso = puntos[::-1]
        if inverso < puntos:
            puntos, inicio, fin = inverso, fin, inicio
        texto_id = json.dumps([nombre, puntos], ensure_ascii=False, separators=(",", ":"))
        id_tramo = hashlib.blake2b(texto_id.encode("utf-8"), digest_size=9).hexdigest()
        largo, distancia, medio = medir(puntos, referencia)
        inventario.append(dict(
            id=id_tramo, nombre=nombre, inicio=inicio, fin=fin, puntos=[list(p) for p in puntos],
            largo=round(largo, 4), distancia=round(distancia, 4), medio=round(medio, 4),
        ))
    return sorted(inventario, key=lambda t: (t["distancia"], t["medio"], t["id"]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dist", type=Path, default=REPO / "dist")
    parser.add_argument("--salida", type=Path, default=SALIDA)
    args = parser.parse_args()
    inventario = tramos(args.dist)
    args.salida.parent.mkdir(parents=True, exist_ok=True)
    args.salida.write_text(
        json.dumps(inventario, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8"
    )
    print(f"{len(inventario)} tramos viales en {args.salida}")


if __name__ == "__main__":
    main()
