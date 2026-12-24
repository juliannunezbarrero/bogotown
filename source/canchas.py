"""Canchas de toda la ciudad: rectángulo entero de cada una, para pintar sus líneas (dist/canchasDatos.js).
Los .bin las traen cortadas por los bordes de las cuadras: aquí se vuelven a unir.
uv run --with shapely python source/canchas.py
"""
import collections, gzip, json, math, os, re
from shapely.geometry import Polygon
from shapely.ops import unary_union

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist")
piezas = []
for d in ("ciudad", "ciudad/norte", "ciudad/urbana"):
    for f in sorted(os.listdir(os.path.join(raiz, d))):
        if not re.fullmatch(r"-?\d+_-?\d+\.bin", f):
            continue
        for t, r, *_ in json.loads(gzip.open(os.path.join(raiz, d, f)).read())[2]:
            if t == 4 and len(r) > 2:
                p = Polygon([(x / 10, z / 10) for x, z in r]).buffer(0)
                if p.area > 1:
                    piezas.append(p.buffer(0.12, join_style=2))  # los cortes se tocan en el borde
todas = unary_union(piezas)
celdas = collections.defaultdict(list)
n = collections.Counter()
for g in getattr(todas, "geoms", [todas]):
    q = g.minimum_rotated_rectangle
    if g.area < 100 or q.geom_type != "Polygon" or g.area < 0.86 * q.area:
        n["sin forma"] += 1
        continue
    a, b, c = list(q.exterior.coords)[:3]
    l, w = math.dist(a, b) - 0.24, math.dist(b, c) - 0.24
    u = ((b[0] - a[0]) / math.dist(a, b), (b[1] - a[1]) / math.dist(a, b))
    if l < w:
        l, w, u = w, l, (-u[1], u[0])
    if w < 9 or l > 3 * w:
        n["sin forma"] += 1
        continue
    futbol = l >= 45 and w >= 30 and l <= 125
    if l > 125:  # estadios y pistas enteras
        n["sin forma"] += 1
        continue
    x, z = q.centroid.x, q.centroid.y
    n["fútbol" if futbol else "barrio"] += 1
    fila = [round(x, 1), round(z, 1), round(math.atan2(u[1], u[0]), 3), round(l, 1), round(w, 1)]
    m = q.bounds
    for i in range(math.floor((m[0] + 128) / 256), math.floor((m[2] + 128) / 256) + 1):
        for j in range(math.floor((m[1] + 243) / 256), math.floor((m[3] + 243) / 256) + 1):
            celdas[f"{i}_{j}"].append(fila)
salida = os.path.join(raiz, "canchasDatos.js")
with open(salida, "w") as f:
    f.write("// Generado por source/canchas.py. Por cuadra: [x, z, ángulo del largo, largo, ancho] de cada cancha que la toca.\n")
    f.write("export const canchas=" + json.dumps(dict(sorted(celdas.items())), separators=(",", ":")) + "\n")
print(dict(n), os.path.getsize(salida) // 1024, "kB")
