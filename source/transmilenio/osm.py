"""Extrae vías exclusivas y puntos de detención de un PBF de OpenStreetMap."""
import argparse
import json
from pathlib import Path

import osmium

from inventario import xy


def extraer(path):
    vias, paradas, plataformas = [], [], []
    class Red(osmium.SimpleHandler):
        def node(self, n):
            t = n.tags
            if t.get('public_transport') == 'stop_position' and t.get('bus') == 'yes' and t.get('name'):
                paradas.append([n.id,t['name'],*(round(v,2) for v in xy(n.lon,n.lat))])
        def way(self, w):
            t = w.tags
            if t.get('public_transport') == 'platform' or w.id in (509700106,1385164918,1385164919,1385164920,1092204062):
                p = [[round(v,2) for v in xy(n.lon,n.lat)] for n in w.nodes if n.location.valid()]
                if len(p)>=4 and p[0]==p[-1]:
                    plataformas.append([w.id, t.get('name',''), p])
            if not (t.get('highway') == 'busway'  or
                    t.get('highway') == 'service' and 'transmilenio' in t.get('name','').lower()):
                return
            p = [[n.ref, *(round(v,2) for v in xy(n.lon,n.lat))] for n in w.nodes if n.location.valid()]
            if len(p)>=2:
                vias.append([w.id,dict(t),p])
    Red().apply_file(str(path), locations=True, idx='flex_mem')
    return sorted(vias), sorted(paradas), sorted(plataformas)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pbf', type=Path)
    parser.add_argument('salida', type=Path)
    a = parser.parse_args()
    a.salida.write_text(json.dumps(extraer(a.pbf), ensure_ascii=False, separators=(',',':')))
