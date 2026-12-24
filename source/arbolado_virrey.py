"""Arbolado, plazas y floristerías del Parque El Virrey en las celdas del juego. Idempotente.

uv run -q --with shapely python source/arbolado_virrey.py [--mirar]
Entradas: source/virrey_arboles.tsv (censo del Jardín Botánico, CC BY 4.0) y las celdas de dist/ciudad.
1. Reemplaza los árboles que hay dentro de los tres tramos por los del censo, con su especie y su altura.
   El censo tiene de 1 a 3 m de error: el tronco que cae en canal, senda, calzada o mueble se corre
   hasta 3,2 m; si ahí tampoco cabe, no se siembra.
2. Quita el pasto que quedaba debajo de las dos plazas de la Carrera 15.
3. Pone las dos floristerías donde las muestra la ortofoto distrital de 2025.
Después corre faroles_virrey.py, que esquiva los troncos."""
import gzip, json, math, subprocess, sys
from collections import Counter
from pathlib import Path

from shapely import LineString, Point, Polygon, STRtree

from arbolado import forma
from perfiles_arbolado import perfil

RAIZ = Path(__file__).resolve().parents[1]
CELDAS = [f'{i}_{j}' for j in (1, 2, 3) for i in range(-3, 5)]
FLORISTERIAS = {1427858084: [[820,5006],[630,5080],[612,5036],[802,4963]],
                239001915: [[604,5180],[618,5132],[822,5189],[809,5236]]}


# Cuánto queda al sur el canal del juego (trazado de OpenStreetMap) frente al agua en la ortofoto.
# El censo se corre lo mismo cerca del canal para que cada árbol siga en su orilla y a su lado de la senda.
DESFASE = [(-530,2), (-440,2.2), (-400,2.4), (-380,0), (-300,-.2), (-200,-.7), (-100,-1.1), (5,-2.3), (30,-2.7), (48,-1.6), (56,0), (135,0),
           (145,2.1), (180,2), (230,2.7), (300,4.8), (340,4.6), (390,3.7), (450,2.6), (560,2.7), (620,1.5), (680,-.7), (850,-.5),
           (905,0), (930,2.5), (960,2.9), (1000,0)]


def interpolar(tabla, x):
    for (a, b), (c, d) in zip(tabla, tabla[1:]):
        if a <= x <= c:
            return b+(d-b)*(x-a)/(c-a)
    return tabla[0 if x < tabla[0][0] else -1][1]


def metros(r):
    return [(x/10, z/10) for x, z in r]


def leer():
    filas = []
    for l in (RAIZ/'source/virrey_arboles.tsv').read_text().splitlines():
        if l[0] in '#x':
            continue
        x, z, h, especie, año, tramo = l.split('\t')
        filas.append((float(x), float(z), float(h), especie, int(tramo)))
    return filas


def del_juego():
    """Plazas, muebles y tramos tal como los dibujan los módulos."""
    crudo = subprocess.check_output(['node', '--input-type=module', '-e', '''
        import {plazas,rutasPlaza,mueblesPlaza,macizos,tramosParque,arcosVirrey} from './dist/plazasVirrey.js';
        import {parquesDatos} from './dist/parquesDatos.js';
        import {ejeVirrey} from './dist/cauces.js';
        import {ejesPeatonalesVirrey,perfil} from './dist/virrey.js';
        import {altos,torresLinea} from './dist/farolesVirrey.js';
        console.log(JSON.stringify({plazas,rutasPlaza,mueblesPlaza,macizos,tramosParque,ejeVirrey,cauce:Array.from({length:172},(_,i)=>[i*10-561,...perfil(i*10-561)]),ejesPeatonalesVirrey,arcosVirrey,
         altos,torresLinea,muebles:Object.values(parquesDatos).flat()}));
    '''], cwd=RAIZ)
    return json.loads(crudo)


def reservas(celdas, m):
    formas, holgura = [], []

    def reservar(f, r):
        if not f.is_empty:
            formas.append(f); holgura.append(r)

    for (x, z, w), (X, Z, W) in zip(m['cauce'], m['cauce'][1:]):
        reservar(LineString([(x, z), (X, Z)]), max(w, W)+.75)
    reservar(LineString([p for p in m['ejeVirrey'] if 16 < p[0] < 80]), 4.6)
    for vias, predios, zonas, *_ in celdas.values():
        for ancho, _, _, r, *_ in vias:
            reservar(LineString(metros(r)), ancho*.01+.75)
        for id, _, _, r, *_ in predios:
            reservar(Polygon(metros(FLORISTERIAS.get(id, r))).buffer(0), 1.5)
        for t, r, *_ in zonas:
            if t in (6, 7, 8) and len(r) > 1:
                reservar(LineString(metros(r)), {6: 1.32, 7: 1.72, 8: 2.9}[t])
    for r in m['ejesPeatonalesVirrey']:
        reservar(LineString(r), 2.1)
    for r in m['rutasPlaza']:
        reservar(LineString(r), 1.75)
    for t, x, z, *_ in m['muebles']:
        reservar(Point(x, z), {'juego': 5.2, 'gym': 4.5, 'mesa': 2.4, 'bici': 2}.get(t, 1.6))
    for x, z, r in m['mueblesPlaza']:
        reservar(Point(x, z), r)
    for x, z, *_ in m['altos']+m['torresLinea']+m['arcosVirrey']:
        reservar(Point(x, z), 1.3)
    for r in m['macizos']:
        reservar(Polygon(r), .5)
    return STRtree(formas), holgura


def main():
    celdas = {k: json.loads(gzip.decompress((RAIZ/f'dist/ciudad/{k}.bin').read_bytes())) for k in CELDAS}
    antes = {k: json.dumps(d) for k, d in celdas.items()}
    m = del_juego()
    tramos = [Polygon(r).buffer(0) for r in m['tramosParque']]
    barreras, holgura = reservas(celdas, m)

    def libre(p):
        return not any(barreras.geometries[i].distance(p) < holgura[i]
                       for i in barreras.query(p, predicate='dwithin', distance=9))

    previos, fuera = Counter(), []
    for d in celdas.values():
        quedan = []
        for a in d[3]:
            p = Point(a[0]/10, a[1]/10)
            t = next((i for i, r in enumerate(tramos) if r.contains(p)), None)
            if t is None:
                quedan.append(a); fuera.append(p)
            else:
                previos[t+1] += 1
        d[3] = quedan
    # En el andén y la calzada de la 15, entre las dos plazas, no hay árboles en la ortofoto.
    for d in celdas.values():
        d[3] = [a for a in d[3] if not (840 <= a[0] <= 1000 and 4340 <= a[1] <= 5282)]
    vecinos = STRtree(fuera)
    puestos, rejilla, cuenta, perdidos, corridos = [], {}, Counter(), Counter(), 0

    def cabe(x, z, r):
        p = Point(x, z)
        if not any(r.contains(p) for r in tramos) or not libre(p) or vecinos.query(p, predicate='dwithin', distance=r).size:
            return False
        i, j = math.floor(x/2), math.floor(z/2)
        return all((x-a)**2+(z-b)**2 >= min(r, s)**2 for u in (-1, 0, 1) for v in (-1, 0, 1)
                   for a, b, s in rejilla.get((i+u, j+v), ()))

    # Primero los de mayor porte: conservan su sitio exacto.
    for x, z, h, especie, t in sorted(leer(), key=lambda a: (-a[2], a[0], a[1])):
        lejos = abs(z-interpolar(m['ejeVirrey'], x))
        z += interpolar(DESFASE, x)*min(1, max(0, 2-lejos/14))
        r = 1.6 if h >= 6 else 1.2 if h >= 3 else .7
        sitio = next(((round(x+l*math.cos(a*math.pi/8), 1), round(z+l*math.sin(a*math.pi/8), 1))
                      for l in (0, .5, 1, 1.5, 2, 2.6, 3.2) for a in range(16 if l else 1)
                      if cabe(round(x+l*math.cos(a*math.pi/8), 1), round(z+l*math.sin(a*math.pi/8), 1), r)), None)
        if not sitio:
            perdidos[t] += 1
            if '--perdidos' in sys.argv:
                print('sin sitio', x, round(z, 1), h, especie)
            continue
        X, Z = sitio
        corridos += math.hypot(X-x, Z-z) > .2
        rejilla.setdefault((math.floor(X/2), math.floor(Z/2)), []).append((X, Z, r))
        k = perfil(especie)
        dato = [round(X*10), round(Z*10), int(h) if h == int(h) else h, forma(h, especie)]
        celdas[f'{math.floor((X+128)/256)}_{math.floor((Z+243)/256)}'][3].append(dato+([k] if k else []))
        cuenta[t] += 1
    print('Tramo: antes', dict(sorted(previos.items())), 'ahora', dict(sorted(cuenta.items())),
          'sin sitio', dict(sorted(perdidos.items())), 'corridos', corridos)

    plazas = [Polygon(r).buffer(0) for r in m['plazas']]
    for k, d in celdas.items():
        for zona in d[2]:
            if zona[0] != 1 or len(zona[1]) < 3:
                continue
            q = Polygon(metros(zona[1])).buffer(0)
            corte = q
            for p in plazas:
                corte = corte.difference(p)
            if q.area-corte.area < 3:
                continue
            piezas = sorted(getattr(corte, 'geoms', [corte]), key=lambda g: -g.area)
            zona[1] = [[round(x*10), round(z*10)] for x, z in list(piezas[0].exterior.coords)[:-1]]
            d[2] += [[1, [[round(x*10), round(z*10)] for x, z in list(g.exterior.coords)[:-1]]]
                     for g in piezas[1:] if g.area > 12]
            print('Pasto recortado en', k, round(q.area-corte.area), 'm²')
        for p in d[1]:
            if p[0] in FLORISTERIAS:
                p[3] = FLORISTERIAS[p[0]]
    for k, d in celdas.items():
        if json.dumps(d) == antes[k]:
            continue
        print('cambia', k, len(d[3]), 'árboles')
        if '--mirar' not in sys.argv:
            texto = json.dumps(d, separators=(',', ':'), ensure_ascii=False).encode()
            (RAIZ/f'dist/ciudad/{k}.bin').write_bytes(gzip.compress(texto, compresslevel=9, mtime=0))


if __name__ == '__main__':
    main()
