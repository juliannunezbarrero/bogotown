"""Entradas de OSM de source/fichas_centro.py para el Centro Internacional.

Une los dos extractores originales de la primera pasada
(op-centroIntegral/.evidencia/aux/osm_ci.py y vias.py) sin cambiar su lógica,
para que las fichas se regeneren desde el repositorio.

  ../.venv/bin/python source/cotejo_centro/osm/extraer_osm.py Bogota.osm.pbf

Escribe plantas_osm.json (ways de edificio, uso del suelo y peatonales, ya
proyectados al plano del juego) y vias_osm.json (ejes de vías con nombre) en
esta carpeta. Requiere pyosmium. El PBF usado fue un extracto local
Bogota.osm.pbf del 18 dic. 2026; un extracto más nuevo de OSM dará archivos distintos y, por tanto, fichas
distintas. Los JSON versionados son los que reproducen dist/centroIntegral.js.
"""
import json, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
S, N, W, E = 4.6070, 4.6215, -74.0770, -74.0630


def xy(lon, lat, d):
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return [round(.889 * a - .4579 * b, d), round(-.4579 * a - .889 * b, d)]


def main(pbf):
    import osmium as o
    plantas, vias = [], {}

    class H(o.SimpleHandler):
        def way(self, w):
            t = dict(w.tags)
            pts = [(n.lon, n.lat) for n in w.nodes if n.location.valid()]
            # Ejes con nombre (vias.py).
            if 'highway' in t and 'name' in t and any(S < la < N and W < lo < E for lo, la in pts):
                vias.setdefault(t['name'], []).append([xy(*p, 1) for p in pts if S < p[1] < N and W < p[0] < E])
            # Plantas y áreas (osm_ci.py).
            if not any(k in t for k in ('building', 'building:part', 'amenity', 'leisure', 'highway', 'place',
                                         'landuse', 'tourism', 'man_made', 'area:highway')):
                return
            if len(pts) < 2:
                return
            lon = sum(p[0] for p in pts) / len(pts); lat = sum(p[1] for p in pts) / len(pts)
            if not (S < lat < N and W < lon < E):
                return
            if 'highway' in t and t.get('area') != 'yes' and t['highway'] not in ('pedestrian', 'footway', 'steps'):
                return
            g = [xy(*p, 2) for p in pts]
            cx = sum(p[0] for p in g) / len(g); cz = sum(p[1] for p in g) / len(g)
            plantas.append({'id': w.id, 'tags': t, 'c': [round(cx, 1), round(cz, 1)], 'cell': f'{int(cx // 250)}_{int(cz // 250)}',
                            'll': [round(lat, 6), round(lon, 6)], 'g': g})

    H().apply_file(pbf, locations=True)
    json.dump(plantas, open(AQUI / 'plantas_osm.json', 'w'))
    json.dump(vias, open(AQUI / 'vias_osm.json', 'w'))
    print(len(plantas), 'ways;', len(vias), 'vías con nombre')


if __name__ == '__main__':
    main(sys.argv[1])
