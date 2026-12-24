"""Genera los recorridos troncales del juego a partir de ejes y paradas OSM.

Uso: python3 source/redTM.py [ruta/a/osm.json]
"""
import argparse
from collections import defaultdict
from heapq import heappop, heappush
from itertools import groupby
import json
from math import dist
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
LIMITES = ((-2900, 2900), (-3015, 2785))

# Extremos exteriores de las calzadas exclusivas, antes del recorte del mapa.
NORTE = ((-2176.83, -4589.40), (-2159.09, -4599.27))
CARACAS = ((309.99, 3582.84), (285.58, 3589.98))
SUBA = ((-4293.36, -3075.93), (-4286.35, -3081.19))
NQS = ((-1227.37, 3777.33), (-1242.38, 3783.05))
CALLE_80 = ((-4420.18, 64.42), (-4419.59, 57.03))
CORREDORES = (
    ("Autonorte", NORTE, "Caracas", CARACAS),
    ("Suba", SUBA, "NQS", NQS),
    ("Calle 80", CALLE_80, "Caracas", CARACAS),
)


def red(ways):
    conexiones = defaultdict(list)
    atributos = {}
    for tags, puntos in ways:
        via = tags.get("highway")
        nombre = tags.get("name", "").casefold()
        if via != "busway" and (via != "service" or "transmilenio" not in nombre):
            continue
        eje = tuple(p for p, _ in groupby(map(tuple, puntos)))
        if len(eje) < 2:
            continue
        costo = sum(dist(a, b) for a, b in zip(eje, eje[1:]))
        carriles_osm = tags.get("lanes", "1")
        carriles = min(2, max(1, int(carriles_osm))) if carriles_osm.isdecimal() else 1
        estructura = "puente" if tags.get("bridge") not in (None, "no") else (
            "túnel" if tags.get("tunnel") not in (None, "no") else "superficie"
        )
        sentido = tags.get("oneway")
        if sentido != "-1":
            conexiones[eje[0]].append((costo, eje))
            atributos[eje] = (carriles, estructura)
        if sentido not in ("yes", "1", "true"):
            inverso = eje[::-1]
            conexiones[eje[-1]].append((costo, inverso))
            atributos[inverso] = (carriles, estructura)
    return conexiones, atributos


def recorrido(conexiones, origen, destino):
    por_visitar = [(0, origen)]
    costos = {origen: 0}
    previos = {}
    while por_visitar:
        costo, nodo = heappop(por_visitar)
        if nodo == destino:
            break
        if costo > costos[nodo]:
            continue
        for tramo, eje in conexiones.get(nodo, ()):
            siguiente = eje[-1]
            acumulado = costo + tramo
            if siguiente not in costos or acumulado < costos[siguiente]:
                costos[siguiente] = acumulado
                previos[siguiente] = eje
                heappush(por_visitar, (acumulado, siguiente))
    if destino not in previos:
        raise ValueError(f"Sin conexión troncal desde {origen} hasta {destino}")
    ejes = []
    while destino != origen:
        eje = previos[destino]
        ejes.append(eje)
        destino = eje[0]
    return list(reversed(ejes))


def interpolar(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def recortar_tramo(a, b):
    inicio, fin = 0.0, 1.0
    for x, y, (minimo, maximo) in zip(a, b, LIMITES):
        if x == y:
            if not minimo <= x <= maximo:
                return None
            continue
        t1, t2 = sorted(((minimo - x) / (y - x), (maximo - x) / (y - x)))
        inicio, fin = max(inicio, t1), min(fin, t2)
        if inicio >= fin:
            return None
    return tuple(tuple(round(p, 2) for p in interpolar(a, b, t)) for t in (inicio, fin))


def recortar(ejes, atributos):
    puntos, tramos = [], []
    for eje in ejes:
        anterior = len(puntos)
        for a, b in zip(eje, eje[1:]):
            segmento = recortar_tramo(a, b)
            if segmento is None:
                continue
            inicio, fin = segmento
            if not puntos:
                puntos.append(inicio)
            if inicio != puntos[-1]:
                raise ValueError(f"El recorrido sale del mapa y vuelve a entrar en {inicio}")
            if fin != inicio:
                puntos.append(fin)
        if len(puntos) > max(anterior, 1):
            carriles, estructura = atributos[eje]
            if tramos and tramos[-1][1:] == [carriles, estructura]:
                tramos[-1][0] = len(puntos) - 1
            else:
                tramos.append([len(puntos) - 1, carriles, estructura])
    if len(puntos) < 2:
        raise ValueError("El recorrido quedó fuera del mapa")
    return puntos, tramos


def paradas(puntos, estaciones):
    por_nombre = defaultdict(list)
    segmentos = []
    d = 0.0
    for a, b in zip(puntos, puntos[1:]):
        largo = dist(a, b)
        segmentos.append((d, largo, a, b))
        if a in estaciones:
            por_nombre[estaciones[a]].append(d)
        d += largo
    if puntos[-1] in estaciones:
        por_nombre[estaciones[puntos[-1]]].append(d)

    # Una estación puede tener varios puntos de detención a lo largo de su andén.
    # Su punto medio permite un solo alto manteniendo el bus sobre el mismo carril.
    distancias = sorted(((min(ds) + max(ds)) / 2, n) for n, ds in por_nombre.items())
    resultado = []
    cursor = 0
    for d, nombre in distancias:
        while cursor < len(segmentos) - 1 and d > segmentos[cursor][0] + segmentos[cursor][1]:
            cursor += 1
        inicio, largo, a, b = segmentos[cursor]
        x, z = interpolar(a, b, (d - inicio) / largo)
        resultado.append(dict(nombre=nombre, d=round(d, 2), x=round(x, 2), z=round(z, 2)))
    return resultado


def generar(ways, pts):
    conexiones, atributos = red(ways)
    estaciones = {
        tuple(p): t["name"] for t, p in pts
        if t.get("public_transport") == "stop_position" and t.get("bus") == "yes" and t.get("name")
    }
    for nombre_a, extremo_a, nombre_b, extremo_b in CORREDORES:
        for nombre, origen, destino in (
            (f"{nombre_a} → {nombre_b}", extremo_a[0], extremo_b[1]),
            (f"{nombre_b} → {nombre_a}", extremo_b[0], extremo_a[1]),
        ):
            puntos, tramos = recortar(recorrido(conexiones, origen, destino), atributos)
            yield dict(nombre=nombre, puntos=puntos, paradas=paradas(puntos, estaciones),
                       circular=False, tramos=tramos)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("osm", nargs="?", type=Path, default=RAIZ.parent.parent / "work/city/osm.json")
    args = parser.parse_args()
    rutas = list(generar(*json.loads(args.osm.read_text(encoding="utf-8"))))
    datos = ",\n".join(json.dumps(ruta, ensure_ascii=False, separators=(",", ":")) for ruta in rutas)
    (RAIZ / "dist/redTM.js").write_text(
        "// Generado por source/redTM.py con datos © OpenStreetMap contributors.\n"
        "export const rutas = [\n" + datos + "\n];\n",
        encoding="utf-8",
    )
    for ruta in rutas:
        print(ruta["nombre"], len(ruta["puntos"]), "puntos", len(ruta["paradas"]), "paradas")


if __name__ == "__main__":
    main()
