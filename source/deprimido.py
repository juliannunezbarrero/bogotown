"""Genera la planta del deprimido de la Calle 94 desde el extracto OSM del juego.
Uso: python3 source/deprimido.py ../../work/city/osm.json
Requiere Shapely 2.1 o superior. La profundidad se define en dist/hundido.js.
"""
from collections import defaultdict
import heapq
import json
from pathlib import Path
import sys

from shapely import constrained_delaunay_triangles, segmentize, union_all
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import substring

# Identificadores de fila del extracto fijado por source/osm.py.
ANILLO = (6297, 16171, 18345, 25906, 25907, 27426)
RAMALES = (2629, 6299, 6300, 8767, 10421, 10987, 11717, 11718,
           12021, 12022, 12023, 12024, 12038, 12048, 16261, 18234,
           18235, 18325, 18346, 18350, 30947, 30948, 30949)
# Conserva la dirección del dato y prolonga la boca a ras por el eje de superficie.
BOCAS = (
    (30755, False, 15), (30758, True, 17),
    (30740, True, 29), (14586, False, 30),
    (6298, True, 13), (12041, False, 16),
    (30950, False, 39), (12027, False, 12),
    (8766, True, 12), (10422, True, 13),
)
# Calzadas de superficie que atraviesan el corte. 10422 comparte nivel con
# Diagonal 92 hasta que empieza su rampa en la última boca.
TABLEROS = ((30, 28031, 28030), (25905, 2623), (13539,), (10422,))
EXTERIOR = .46


def parts(geometry, name):
    if geometry.is_empty:
        return
    if geometry.geom_type == name:
        yield geometry
    elif hasattr(geometry, 'geoms'):
        for part in geometry.geoms:
            yield from parts(part, name)


def line(ways, index):
    return LineString(ways[index][1])


def lanes(ways, index):
    return int(ways[index][0]['lanes'])


def half_width(n):
    return max(2.38, n * 1.58 + .44)


def rings(geometry):
    return [
        [coords(poly.exterior), *[coords(ring) for ring in poly.interiors]]
        for poly in parts(geometry, 'Polygon')
    ]


def coords(path):
    return [[round(x, 3), round(z, 3)] for x, z in path.coords]


def triangles(geometry):
    result = []
    for poly in parts(geometry, 'Polygon'):
        # Malla conforme a bordes de losas y separadores.
        blocks = constrained_delaunay_triangles(segmentize(poly, 3))
        for triangle in parts(blocks, 'Polygon'):
            result.append(coords(triangle.exterior)[:3])
    return result


def strip(geometry, width):
    return geometry.buffer(width, cap_style='flat', join_style='round', quad_segs=3)


def network(ways):
    roads = []
    caps = []
    for i in ANILLO + RAMALES:
        assert ways[i][0].get('tunnel') == 'yes'
        roads.append((line(ways, i), lanes(ways, i), i in ANILLO))
    for i, reverse, distance in BOCAS:
        axis = line(ways, i)
        if reverse:
            axis = axis.reverse()
        approach = substring(axis, 0, distance)
        caps.append(tuple(approach.coords[-1]))
        roads.append((approach, lanes(ways, i), False))
    graph = defaultdict(list)
    for axis, _, _ in roads:
        for a, b in zip(axis.coords, list(axis.coords)[1:]):
            length = Point(a).distance(Point(b))
            graph[a].append((b, length))
            graph[b].append((a, length))
    distances = {point: 0 for point in caps}
    queue = [(0, end) for end in caps]
    heapq.heapify(queue)
    while queue:
        distance, node = heapq.heappop(queue)
        if distance != distances[node]:
            continue
        for neighbor, length in graph[node]:
            total = distance + length
            if total < distances.get(neighbor, float('inf')):
                distances[neighbor] = total
                heapq.heappush(queue, (total, neighbor))
    assert len(distances) == len(graph)
    return roads, distances, caps


def tableros(ways, filled):
    spans = []
    pads = []
    entradas = {i: distance for i, reverse, distance in BOCAS if reverse}
    for ids in TABLEROS:
        axis = LineString([p for j, i in enumerate(ids) for p in list(line(ways, i).coords)[int(j > 0):]])
        if ids[-1] in entradas:
            axis = substring(axis, 0, axis.length - entradas[ids[-1]])
        n = lanes(ways, ids[0])
        width = half_width(n)
        overlap = strip(axis, width + .75).intersection(filled)
        for patch in parts(overlap, 'Polygon'):
            if axis.intersection(patch).length < 1:
                continue
            distances = [axis.project(Point(p)) for p in patch.exterior.coords]
            span = substring(axis, max(0, min(distances)-1), min(axis.length, max(distances)+1))
            pads.append(strip(span, width))
            spans.append([coords(span), n])
    decks = union_all(pads)
    return spans, rings(decks), triangles(decks.intersection(filled))


def main():
    ways, _ = json.loads(Path(sys.argv[1]).read_text())
    roads, distances, caps = network(ways)
    asphalt = union_all([strip(axis, half_width(n)) for axis, n, _ in roads])
    # Las bocas tienen el extremo plano para enlazar con la calzada de superficie.
    filled = asphalt.buffer(EXTERIOR, quad_segs=3, join_style='round')
    # El recorte también termina en la boca. La cuneta no debe cerrar el carril
    # con un labio transversal entre la rampa y la vía de superficie.
    for (x, z), (axis, n, _) in zip(caps, roads[-len(BOCAS):]):
        a = axis.coords[-2]
        length = Point(a).distance(Point(x, z))
        ux, uz = (x-a[0])/length, (z-a[1])/length
        w = half_width(n) + EXTERIOR + .03
        cap = Polygon([
            (x + s*ux - t*uz, z + s*uz + t*ux)
            for s, t in [(0, -w), (.5, -w), (.5, w), (0, w)]
        ])
        filled = filled.difference(cap)
    shoulder = filled.difference(asphalt)
    spans, deck_edges, deck_pavement = tableros(ways, filled)
    directions = [1] * (len(ANILLO) + len(RAMALES))
    directions.extend(-1 if reverse else 1 for _, reverse, _ in BOCAS)
    profiles = [
        [n, ring, [p + [round(distances[a], 2)] for a, p in zip(axis.coords, coords(axis))], direction]
        for (axis, n, ring), direction in zip(roads, directions)
    ]
    data = {
        'rasantes': profiles, 'bordes': rings(filled), 'pavimento': triangles(asphalt),
        'cunetas': triangles(shoulder), 'puentes': spans,
        'bordesTableros': deck_edges, 'pavimentoTableros': deck_pavement, 'bocas': caps,
    }
    target = Path(__file__).resolve().parents[1] / 'dist' / 'ramales94.js'
    target.write_text('// Generado por source/deprimido.py desde coordenadas OSM.\nexport const plano94='
                      + json.dumps(data, separators=(',', ':')) + '\n')
    print(f'Planta {filled.bounds}: {len(roads)} tramos, {len(spans)} tableros, {len(data["pavimento"])} triángulos')


if __name__ == '__main__':
    main()
