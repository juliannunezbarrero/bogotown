#!/usr/bin/env python3
"""Saca de OSM todos los cruces a desnivel de Bogotá a source/datos/cruces_osm.json.

Se corre una sola vez (o cuando cambie OSM). El auditor, source/auditar_desniveles.mjs,
trabaja desde ese JSON y no necesita el PBF.

  uv run -q --with osmium,shapely python -I source/extraer_cruces_osm.py \
      ~/bogotown-tm-datos/osm/bogota.osm.pbf [mas.json de Overpass ...]

Los JSON adicionales son respuestas «out body geom» de Overpass para lo que el recorte
del PBF no trae (al norte de 4.771, al sur de 4.52 y al occidente de -74.2155).

Un cruce es un par de vías que se cortan en planta en capas distintas y sin nodo común.
De cada vía se guarda su recorrido prolongado 260 m a cada lado por la calle que
sigue, para que el auditor pueda subir y bajar las rampas y no sólo mirar el punto.
"""
import json, math, os, sys
from collections import defaultdict
from pathlib import Path
import osmium
from shapely.geometry import LineString
from shapely.strtree import STRtree

SALIDA = Path(__file__).resolve().parent / 'datos/cruces_osm.json'
VEH = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street',
       'service', 'busway', 'track', 'road'}
PEA = {'footway', 'steps', 'cycleway', 'path', 'pedestrian', 'corridor', 'bridleway'}
CLASE = {'motorway': 5, 'trunk': 5, 'primary': 4, 'secondary': 3, 'tertiary': 2, 'residential': 1, 'unclassified': 1, 'living_street': 1}
ALCANCE = 260


def xy(lon, lat):
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return (.889 * a - .4579 * b, -.4579 * a - .889 * b)


def tipo(t):
    """veh, bus, ped, tren, metro, agua, o None si no participa."""
    h = t.get('highway')
    if h == 'proposed' or t.get('railway') == 'proposed':
        return None
    if h == 'construction':
        h = t.get('construction') or 'service'
    b = (h or '').removesuffix('_link')
    if b in VEH:
        if 'transmilenio' in t.get('name', '').lower() or b == 'busway' or t.get('access') == 'no' and (t.get('bus') or t.get('psv') in ('yes', 'bus', 'designated')):
            return 'bus'
        return 'veh'
    if b in PEA:
        return 'ped'
    r = t.get('railway')
    if r in ('rail', 'narrow_gauge', 'light_rail', 'disused'):
        return 'tren'
    if r in ('subway', 'construction'):
        return 'metro'
    if t.get('waterway') in ('river', 'canal', 'stream', 'drain', 'ditch') and t.get('tunnel') in (None, 'no'):
        return 'agua'
    return None


def capa(t):
    try:
        return int(t['layer'])
    except (KeyError, ValueError):
        pass
    if t.get('bridge', 'no') != 'no':
        return 1
    if t.get('tunnel', 'no') not in ('no', 'building_passage'):
        return -1
    return 0


vias = {}


def agregar(i, t, nodos, pts):
    k = tipo(t)
    if not k or len(pts) < 2 or i in vias:
        return
    if t.get('oneway') == '-1':
        nodos, pts = nodos[::-1], pts[::-1]
    vias[i] = dict(id=i, t=t, k=k, n=nodos, p=pts, capa=capa(t), una=t.get('oneway') in ('yes', '-1') or t.get('junction') == 'roundabout')


class Lector(osmium.SimpleHandler):
    def way(self, w):
        t = dict(w.tags)
        if not tipo(t):
            return
        q = [(n.ref, xy(n.lon, n.lat)) for n in w.nodes if n.location.valid()]
        agregar(w.id, t, [a for a, _ in q], [b for _, b in q])


def main():
    pbf, *extra = [os.path.expanduser(a) for a in sys.argv[1:]]
    # Primero lo más reciente: agregar() no pisa lo que ya está.
    for f in extra:
        for e in json.load(open(f))['elements']:
            if e['type'] == 'way' and 'geometry' in e and None not in e['geometry']:
                agregar(e['id'], e.get('tags', {}), e['nodes'], [xy(g['lon'], g['lat']) for g in e['geometry']])
    Lector().apply_file(pbf, locations=True, idx='flex_mem')
    por_nodo = defaultdict(list)
    for v in vias.values():
        if v['k'] in ('veh', 'bus'):
            for k, n in enumerate(v['n']):
                por_nodo[n].append((v['id'], k))

    def sigue(v, atras):
        """Prolonga la vía por su extremo: la calle más derecha, respetando el sentido."""
        n = v['n'][::-1] if atras else v['n']
        p = v['p'][::-1] if atras else v['p']
        ruta, largo, vistos, actual = [], 0, {v['id']}, v
        nodo, a, b = n[-1], p[-2], p[-1]
        while largo < ALCANCE:
            rumbo = math.atan2(b[1] - a[1], b[0] - a[0])
            mejor = None
            for i, k in por_nodo[nodo]:
                o = vias[i]
                if i in vistos or (o['t'].get('highway') == 'construction') != (v['t'].get('highway') == 'construction') and o['t'].get('highway') == 'construction':
                    continue
                for paso in (1, -1):
                    # Con atras se recorre al revés del sentido de circulación.
                    if o['una'] and (paso == 1) == atras:
                        continue
                    if not 0 <= k + paso < len(o['p']):
                        continue
                    c = o['p'][k + paso]
                    g = abs((math.atan2(c[1] - b[1], c[0] - b[0]) - rumbo + math.pi) % (2 * math.pi) - math.pi)
                    if g > 1.05:
                        continue
                    peso = g + (0 if o['t'].get('name') and o['t'].get('name') == actual['t'].get('name') else .18) \
                        + (0 if o['k'] == v['k'] else .7) + (0 if o['capa'] == actual['capa'] else .02) + (.25 if o['t'].get('highway') == 'service' and o['k'] == 'veh' else 0)
                    if mejor is None or peso < mejor[0]:
                        mejor = (peso, o, k, paso)
            if not mejor:
                break
            _, o, k, paso = mejor
            vistos.add(o['id'])
            while 0 <= k + paso < len(o['p']) and largo < ALCANCE:
                k += paso
                a, b = b, o['p'][k]
                if a == b:
                    continue
                largo += math.dist(a, b)
                ruta.append(b)
                nodo = o['n'][k]
                # En un cruce en T al final de su calle no se sigue de largo por dentro de otra.
            actual = o
        return ruta

    lineas, dueno = [], []
    for v in vias.values():
        lineas.append(LineString(v['p']))
        dueno.append(v['id'])
        v['linea'] = lineas[-1]
    arbol = STRtree(lineas)
    pares, vistos = [], set()
    for v in vias.values():
        t = v['t']
        obra = t.get('bridge', 'no') != 'no' or t.get('tunnel', 'no') not in ('no', 'building_passage')
        if v['k'] == 'agua' or not (obra or v['capa']):
            continue
        cruza = False
        for j in arbol.query(v['linea'], predicate='intersects'):
            o = vias[dueno[j]]
            if o['id'] == v['id'] or o['capa'] == v['capa']:
                continue
            clave = (min(v['id'], o['id']), max(v['id'], o['id']))
            comunes = [v['p'][v['n'].index(n)] for n in set(v['n']) & set(o['n'])]
            cruces = v['linea'].intersection(o['linea'])
            for g in getattr(cruces, 'geoms', [cruces]):
                c = g.centroid
                if any(math.dist((c.x, c.y), q) < 1 for q in comunes):
                    continue
                cruza = True
                if clave in vistos:
                    continue
                s, i = (v, o) if v['capa'] > o['capa'] else (o, v)
                pares.append((c.x, c.y, s, i))
            vistos.add(clave)
        v['suelto'] = obra and not cruza and v['linea'].length >= 12 and v['k'] in ('veh', 'bus')

    def servicio(v):
        t = v['t']
        return v['k'] == 'veh' and (t.get('highway') == 'service' or t.get('construction') == 'service' or t.get('access') in ('private', 'no') or t.get('indoor') == 'yes' or t.get('highway') == 'track')

    def categoria(s, i):
        ks = {s['k'], i['k']}
        if 'metro' in ks:
            return 'metro'
        if any(v['t'].get('highway') == 'construction' for v in (s, i)):
            return 'obra'
        if 'ped' in ks:
            return 'peatonal'
        if 'tren' in ks:
            return 'tren'
        if 'agua' in ks:
            return 'agua'
        if servicio(s) or servicio(i):
            return 'servicio'
        return 'transmilenio' if 'bus' in ks else 'vial'

    usadas, cruces = defaultdict(list), []
    for x, z, s, i in pares:
        c = categoria(s, i)
        if {s['k'], i['k']} <= {'ped', 'tren', 'agua', 'metro'}:
            continue
        cruces.append([round(x, 1), round(z, 1), s['id'], i['id'], c])
        for v in (s, i):
            usadas[v['id']].append((x, z))
    sueltos = []
    for v in vias.values():
        if v.get('suelto'):
            m = v['linea'].interpolate(.5, normalized=True)
            c = 'obra' if v['t'].get('highway') == 'construction' else 'servicio' if servicio(v) else 'transmilenio' if v['k'] == 'bus' else 'vial'
            sueltos.append([round(m.x, 1), round(m.y, 1), v['id'], c])
            usadas[v['id']].append((m.x, m.y))
    datos = {}
    for i, puntos in sorted(usadas.items()):
        v = vias[i]
        t = v['t']
        p = v['p']
        if v['k'] in ('veh', 'bus'):
            antes, despues = sigue(v, True)[::-1], sigue(v, False)
            p = antes + p + despues
        # Una oreja pasa dos veces por el mismo punto: el cruce es el de su propio tramo.
        previo = LineString(antes + v['p'][:1]).length if v['k'] in ('veh', 'bus') and antes else 0
        l = LineString(p)
        # Recorta a lo que rodea los cruces y quita puntos que no aportan (12 cm).
        ds = [previo + v['linea'].project(LineString([q, q]).centroid) for q in puntos] if v['k'] in ('veh', 'bus') else [l.project(LineString([q, q]).centroid) for q in puntos]
        a, b = max(0, min(ds) - ALCANCE), min(l.length, max(ds) + ALCANCE)
        q = [l.interpolate(a)] + [LineString([r, r]).centroid for r in p if a < l.project(LineString([r, r]).centroid) < b] + [l.interpolate(b)]
        q = LineString([(r.x, r.y) for r in q]).simplify(.12)
        plano, ux, uz = [], 0, 0
        for x, z in q.coords:
            X, Z = round(x * 10), round(z * 10)
            plano += [X - ux, Z - uz]
            ux, uz = X, Z
        estructura = 'puente' if t.get('bridge', 'no') != 'no' else 'tunel' if t.get('tunnel', 'no') != 'no' else ''
        clase = (t.get('construction') if t.get('highway') == 'construction' else t.get('highway')) or t.get('railway') or t.get('waterway')
        datos[i] = [v['k'], t.get('name', ''), clase, v['capa'], estructura, 1 if v['una'] else 0, plano, round(v['linea'].length), round(max(0, previo - a))]
    cruces.sort()
    sueltos.sort()
    # vias: id -> [tipo, nombre, clase, capa, estructura, un sentido, recorrido en dm por diferencias, largo propio en m, dónde empieza en el recorrido]
    texto = '{"vias":{\n' + ',\n'.join(f'"{i}":' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for i, v in datos.items()) \
        + '\n},\n"cruces":[\n' + ',\n'.join(json.dumps(c, separators=(',', ':')) for c in cruces) \
        + '\n],\n"sueltos":[\n' + ',\n'.join(json.dumps(c, separators=(',', ':')) for c in sueltos) + '\n]}\n'
    SALIDA.write_text(texto)
    cuenta = defaultdict(int)
    for c in cruces:
        cuenta[c[4]] += 1
    print(len(vias), 'vías leídas;', len(cruces), 'cruces', dict(cuenta), len(sueltos), 'puentes o túneles sin cruce;', round(len(texto) / 1024), 'KB')


main()
