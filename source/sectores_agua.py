"""Organiza la red superficial por sector y conserva la fase longitudinal entre sectores."""

from collections import defaultdict
import json, math
from pathlib import Path
from shapely.geometry import LineString, Polygon, box
from shapely import union_all

datos = json.loads(Path("source/agua.json").read_text())
salida = defaultdict(list)
poligonos = []
for registro in datos["water"]:
    if registro["closed"]:
        p = Polygon(registro["points"]).buffer(0)
        if p.area > 0.8:
            poligonos.append(p)
orillas = union_all(poligonos)


def piezas(g, clase):
    if g.is_empty:
        return
    if g.geom_type == clase:
        yield g
    else:
        for sub in getattr(g, "geoms", []):
            yield from piezas(sub, clase)


for r in datos["water"]:
    cerrado = r["closed"]
    s = Polygon(r["points"]).buffer(0) if cerrado else LineString(r["points"])
    if s.is_empty or (cerrado and s.area < 0.8):
        continue
    original = s
    if not cerrado:
        s = s.difference(orillas)
    if s.is_empty:
        continue
    x0, z0, x1, z1 = s.bounds
    for i in range(math.floor((x0 + 128) / 256), math.floor((x1 + 128) / 256) + 1):
        for j in range(math.floor((z0 + 243) / 256), math.floor((z1 + 243) / 256) + 1):
            X, Z = i * 256 - 128, j * 256 - 243
            for g in piezas(
                s.intersection(box(X, Z, X + 256, Z + 256)),
                "Polygon" if cerrado else "LineString",
            ):
                if g.length < 0.2:
                    continue
                pts = list((g.exterior if cerrado else g).coords)
                fase = 0
                if cerrado:
                    pts.pop()
                else:
                    fase = round(original.project(g.interpolate(0)), 2)
                puntos = []
                for x, z in pts:
                    p = [round(x, 2), round(z, 2)]
                    if not puntos or puntos[-1] != p:
                        puntos.append(p)
                if len(puntos) < (3 if cerrado else 2):
                    continue
                salida[f"{i}_{j}"].append([r["width"], fase, puntos])
Path("dist/aguaDatos.js").write_text(
    "// Generado por source/sectores_agua.py. Ancho, distancia de flujo y puntos en metros.\nexport const redAgua={\n"
    + ",\n".join(
        json.dumps(k) + ":" + json.dumps(v, separators=(",", ":"))
        for k, v in sorted(salida.items())
    )
    + "\n}\n"
)
print(len(salida), "sectores", sum(map(len, salida.values())), "fragmentos")
