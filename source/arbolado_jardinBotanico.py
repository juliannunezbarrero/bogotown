"""Árboles del Jardín Botánico en las celdas del juego. Idempotente.

uv run -q --with shapely python source/arbolado_jardinBotanico.py [--mirar]
uv run -q --with shapely python source/arbolado_jardinBotanico.py --datos CARPETA
Entradas: source/jardin_botanico_arboles.tsv y las celdas de dist/ciudad/urbana.
Reemplaza los árboles sembrados al azar dentro del lindero por los reales, con especie y altura. Lo que
hay que dejar libre (senderos, agua, edificios, colecciones) lo dice reservas() de dist/jardinBotanicoPlano.js.
Primero entran los más altos, que son los que forman el dosel; el tronco que cae en una reserva se corre hasta 3 m.

--datos rehace el .tsv con dos capas del Jardín Botánico (geoportal.jbb.gov.co, CC BY 4.0) ya descargadas:
censo.json (Arbolado Urbano, con x y z del juego) y viva.json, viva2.json (Colección viva, sin altura).
La especie que falta en el censo se toma de la colección viva a menos de 2 m."""
import gzip, json, math, subprocess, sys
from collections import Counter
from pathlib import Path

from shapely import LineString, Point, Polygon, STRtree

from arbolado import forma
from perfiles_arbolado import perfil

RAIZ = Path(__file__).resolve().parents[1]
CELDAS = ['-15_13', '-15_14', '-16_12', '-16_13', '-16_14', '-17_12', '-17_13', '-17_14', '-18_13', '-18_14']
TSV = RAIZ/'source/jardin_botanico_arboles.tsv'
TOPE = 280  # árboles por celda, como el resto de la ciudad (hasta 294)
# Palmas fénix de la plaza de afuera, en la ortofoto de 2025 y en fotos de calle (mar-2025). Altura medida en foto.
PLAZA = [(-3953, 3136, 7.5, 'Dentro: palma fenix'), (-3935, 3137, 7.5, 'Dentro: palma fenix'), (-3919, 3137.5, 7, 'Dentro: palma fenix')]
# Nombres de la colección viva que cambian la silueta; los demás se dejan en latín.
COMUNES = {'Ceroxylon': 'Palma de cera', 'Quercus': 'Roble', 'Retrophyllum': 'Pino romeron', 'Podocarpus': 'Pino colombiano',
           'Ficus': 'Caucho', 'Cedrela': 'Cedro', 'Juglans': 'Nogal', 'Cyathea': 'Palma boba', 'Sphaeropteris': 'Palma boba',
           'Dicksonia': 'Palma boba', 'Phoenix': 'Palma fenix', 'Archontophoenix': 'Palma payanesa', 'Prestoea': 'Palma prestoea',
           'Parajubaea': 'Palma coquito', 'Washingtonia': 'Palma washingtoniana', 'Syagrus': 'Palma', 'Lafoensia': 'Guayacan de Manizales',
           'Croton': 'Sangregado', 'Salix': 'Sauce', 'Escallonia': 'Mangle', 'Magnolia': 'Magnolio', 'Prunus': 'Cerezo'}


def xy(lon, lat):
    a = (lon+74.0526848)*110954; b = (lat-4.6771797)*110585
    return .889*a-.4579*b, -.4579*a-.889*b


def del_juego():
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', '''
        import {reservas,contorno,domos,acceso} from './dist/jardinBotanicoPlano.js';
        console.log(JSON.stringify({reservas:reservas(),contorno,domos,acceso}))'''], cwd=RAIZ))


def armar(carpeta, m):
    lote = Polygon(m['contorno'])
    vivas = []
    for f in ('viva.json', 'viva2.json'):
        for q in json.loads((carpeta/f).read_text())['features']:
            g = q.get('geometry') or {}
            if isinstance(g.get('x'), (int, float)):
                vivas.append((*xy(g['x'], g['y']), q['attributes']['Nombre_esp'] or ''))
    indice = STRtree([Point(x, z) for x, z, _ in vivas])
    comun = lambda n: COMUNES.get(n.split(' ')[0], n)
    filas = []
    for a in {q['Codigo_Arbol']: q for q in json.loads((carpeta/'censo.json').read_text())}.values():
        p, h, n = Point(a['x'], a['z']), a['Altura_Total'] or 0, (a['Nombre_Esp'] or 'NN').strip()
        if h < 3.5 or h > 40 or not lote.contains(p):
            continue
        if n in ('NN', 'Otro', ''):
            i = indice.nearest(p)
            n = comun(vivas[i][2]) if indice.geometries[i].distance(p) < 2 else 'NN'
        filas.append((round(p.x, 1), round(p.y, 1), round(h, 1), n))
    # Dentro de los invernaderos: posición y especie de la colección viva; la altura es supuesta.
    for d in m['domos']:
        if not d['senda']:
            continue
        dentro, senda, puestos = Polygon(d['planta']).buffer(-3.4), LineString(d['senda']).buffer(1.6), []
        for x, z, n in sorted(vivas, key=lambda v: (not any(t in v[2] for t in ('palma', 'Palma', 'Carludovica', 'Euterpe', 'Cavanillesia', 'Ficus', 'Garcinia', 'Cecropia')), v)):
            p = Point(x, z)
            if len(puestos) < (9 if d['h'] > 15 else 6) and dentro.contains(p) and not senda.contains(p) and all(p.distance(q) > 3 for q in puestos):
                puestos.append(p)
                alto = {True: 6.5, False: 3.6}[d['h'] > 15]+(len(puestos)*7 % 5)*(.8 if d['h'] > 15 else .3)
                palma = len(puestos) % 3 != 2 if d['h'] > 15 else len(puestos) % 3 == 1
                filas.append((round(x, 1), round(z, 1), round(alto, 1), 'Dentro: '+('palma ' if palma else '')+n))
    TSV.write_text('# Jardín Botánico de Bogotá José Celestino Mutis: Arbolado Urbano y Colección viva, CC BY 4.0. Consultado el 23-dic-2026.\n'
                   '# Ejemplares desde 3,5 m. "Dentro:" son plantas de los invernaderos, con altura supuesta.\nx\tz\taltura\tespecie\n'
                   + ''.join('\t'.join(map(str, f))+'\n' for f in sorted(filas)))
    print(len(filas), 'filas', Counter(f[3] for f in filas).most_common(12))


def main():
    m = del_juego()
    if '--datos' in sys.argv:
        return armar(Path(sys.argv[sys.argv.index('--datos')+1]).expanduser(), m)
    ruta = lambda k: RAIZ/f'dist/ciudad/urbana/{k}.bin'
    celdas = {k: json.loads(gzip.decompress(ruta(k).read_bytes())) for k in CELDAS if ruta(k).exists()}
    antes = {k: json.dumps(d) for k, d in celdas.items()}
    lote, plaza = Polygon(m['contorno']).buffer(0), Polygon(m['acceso']).buffer(1)
    formas, holgura = [], []
    for r, puntos, cerrado in m['reservas']:
        formas.append(Polygon(puntos).buffer(0) if cerrado else LineString(puntos)); holgura.append(r)
    # La reja y las vías de alrededor.
    formas.append(lote.exterior); holgura.append(1.2)
    for d in celdas.values():
        for ancho, _, _, r, *_ in d[0]:
            formas.append(LineString([(x/10, z/10) for x, z in r])); holgura.append(ancho*.01+1.5)
        for t, r, *_ in d[2]:
            if t == 7:
                formas.append(LineString([(x/10, z/10) for x, z in r])); holgura.append(2)
    barreras = STRtree(formas)
    previos, fuera = Counter(), []
    for k, d in celdas.items():
        quedan = [a for a in d[3] if not lote.contains(p := Point(a[0]/10, a[1]/10)) and not plaza.contains(p)]
        previos[k] = len(d[3])-len(quedan); d[3] = quedan
        fuera += [Point(a[0]/10, a[1]/10) for a in quedan]
    vecinos = STRtree(fuera)
    rejilla, cuenta, sin = {}, Counter(), Counter()

    def cabe(x, z, r, interior):
        p = Point(x, z)
        if not interior:
            if not lote.contains(p) or any(barreras.geometries[i].distance(p) < holgura[i] for i in barreras.query(p, predicate='dwithin', distance=12)):
                return False
            if vecinos.query(p, predicate='dwithin', distance=r).size:
                return False
        i, j = math.floor(x/8), math.floor(z/8)
        return all((x-a)**2+(z-b)**2 >= ((r+s)/2)**2 for u in (-1, 0, 1) for v in (-1, 0, 1) for a, b, s in rejilla.get((i+u, j+v), ()))

    filas = [l.split('\t') for l in TSV.read_text().splitlines() if l[0] not in '#x']
    filas = [(float(x), float(z), float(h), n) for x, z, h, n in filas]+PLAZA
    # Primero los invernaderos y las palmas de cera, que identifican el lugar; después, de mayor a menor.
    clase = lambda f: (not f[3].startswith('Dentro'), not ('cera' in f[3] and f[2] > 7), -f[2], f[0], f[1])
    for x, z, h, n in sorted(filas, key=clase):
        interior, palma = n.startswith('Dentro'), 'alma' in n
        # Separación entre troncos: los altos dan sombra a los de abajo y mandan sobre ellos.
        r = 2.4 if interior else 3 if palma else 6 if h >= 14 else 5.5 if h >= 8 else 5
        k = f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
        if k not in celdas or len(celdas[k][3]) >= TOPE and not interior and not ('cera' in n):
            sin['tope'] += 1; continue
        sitio = next(((round(x+l*math.cos(a*math.pi/6), 1), round(z+l*math.sin(a*math.pi/6), 1)) for l in ((0,) if interior else (0, 1, 2, 3)) for a in range(12 if l else 1)
                      if cabe(round(x+l*math.cos(a*math.pi/6), 1), round(z+l*math.sin(a*math.pi/6), 1), r, interior)), None)
        if not sitio:
            sin['sitio'] += 1; continue
        X, Z = sitio
        k = f'{math.floor((X+128)/256)}_{math.floor((Z+243)/256)}'
        rejilla.setdefault((math.floor(X/8), math.floor(Z/8)), []).append((X, Z, r))
        p = perfil(n); h = min(28, round(h*2)/2)
        dato = [round(X*10), round(Z*10), int(h) if h == int(h) else h, forma(h, n)]
        celdas[k][3].append(dato+([p] if p else []))
        cuenta[k] += 1
    print('antes', sum(previos.values()), dict(previos)); print('ahora', sum(cuenta.values()), dict(cuenta), 'fuera', dict(sin))
    for k, d in celdas.items():
        if json.dumps(d) != antes[k]:
            print('cambia', k, len(d[3]))
            if '--mirar' not in sys.argv:
                ruta(k).write_bytes(gzip.compress(json.dumps(d, separators=(',', ':'), ensure_ascii=False).encode(), compresslevel=9, mtime=0))


if __name__ == '__main__':
    main()
