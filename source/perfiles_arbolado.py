"""Añade perfiles y árboles del JBB a los sectores ya preparados para el juego.

python3 source/arbolado.py CACHE
python3 source/perfiles_arbolado.py CACHE/arbolado.json --base REV
"""
from argparse import ArgumentParser
from collections import Counter, defaultdict
import gzip
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
import tarfile
from unicodedata import normalize

from shapely import LineString, Point, Polygon, STRtree

from arbolado import forma

RAIZ = Path(__file__).resolve().parents[1]
SECTORES = RAIZ / 'dist/ciudad'
CLAVE = re.compile(r'-?\d+_-?\d+\.bin')
CORREDOR = re.compile(r'^(?:Avenida )?(Calle 92|Calle 94|Carrera 15|Carrera 11)$', re.I)

# Los números corresponden a las copas de dist/arborizacion.js. Un nombre
# ambiguo conserva el hábito de origen si no corresponde a ningún perfil.
PERFILES = {
    1: ('urapan',), 2: ('eucalipto',), 3: ('sauce',),
    4: ('roble', 'nogal', 'cedro'), 5: ('caucho',),
    6: ('acacia', 'leucaena', 'carbonero'), 7: ('liquidambar', 'estoraque'),
    8: ('guayacan',), 9: ('magnolio', 'magnolia', 'eugenia', 'holly'),
    10: ('yarumo', 'schefflera', 'pategallina'), 11: ('sangregao', 'higuerillo', 'drago'),
    12: ('cerezo', 'aliso', 'arrayan', 'laurel', 'jazmin'),
    13: ('cipres', 'tuya'), 15: ('araucaria', 'pino candelabro'),
    14: ('pino', 'romeron'), 16: ('palma de cera', 'palma blanca'),
    17: ('palma yuca', 'palmiche'), 18: ('chicala', 'chirlobirlo'),
    19: ('fucsia', 'cayeno', 'siete cueros', 'abutilon'), 20: ('cajeto',),
    21: ('falso pimiento',), 22: ('alcaparro', 'canafistula'), 23: ('sauco',),
}


def perfil(nombre):
    nombre = normalize('NFKD', nombre.lower()).encode('ascii', 'ignore').decode()
    return next((k for k, tallas in PERFILES.items() if any(t in nombre for t in tallas)), 0)


def cargar(base):
    if not base:
        return {p.stem: json.loads(gzip.decompress(p.read_bytes()))
                for p in sorted(SECTORES.glob('*_*.bin')) if CLAVE.fullmatch(p.name)}
    crudo = subprocess.check_output(['git', 'archive', base, 'dist/ciudad'], cwd=RAIZ)
    with tarfile.open(fileobj=BytesIO(crudo)) as archivos:
        return {Path(p.name).stem: json.loads(gzip.decompress(archivos.extractfile(p).read()))
                for p in archivos if CLAVE.fullmatch(Path(p.name).name) and p.isfile()
                and Path(p.name).parent.name == 'ciudad'}


def frente_virrey(x, z):
    return -563 <= x <= 1156 and 439 <= z <= 542


def metros(r):
    return [(x/10, z/10) for x, z in r]


def preparar_suelo(celdas):
    obstaculos, margenes, parques, nombres, ejes = [], [], [], [], []

    def reservar(forma, radio):
        if not forma.is_empty:
            obstaculos.append(forma)
            margenes.append(radio)

    for vias, predios, zonas, _, bordes, nodos, locales, pasos, *_ in celdas.values():
        for ancho, _, nombre, p, *_ in vias:
            linea = LineString(metros(p))
            reservar(linea, ancho*.01+2.8)
            if m := CORREDOR.fullmatch(nombre or ''):
                nombres.append(m[1]); ejes.append(linea)
        for _, _, _, p, *_ in predios:
            reservar(Polygon(metros(p)).buffer(0), 3.5)
        for t, p in zonas:
            if t == 1:
                parques.append(Polygon(metros(p)).buffer(0))
            if 3 <= t <= 5:
                reservar(Polygon(metros(p)).buffer(0), 1.8)
            if t >= 6:
                reservar(LineString(metros(p)), (1.8, 2.15, 3.3, 5.5, 5.4)[t-6])
        for p in bordes:
            reservar(LineString(metros(p)), 3.15)
        for _, x, z, *_ in nodos:
            reservar(Point(x/10, z/10), 5.4)
        for x, z, *_ in locales:
            reservar(Point(x/10, z/10), 5.1)
        for x, z, *_ in pasos:
            reservar(Point(x/10, z/10), 6.1)

    # Preservar los equipamientos ya colocados y los tableros de las pasarelas.
    extras = subprocess.check_output(['node', '--input-type=module', '-e', '''
        import {parquesDatos} from './dist/parquesDatos.js';
        import {ejesPeatonalesVirrey} from './dist/virrey.js';
        console.log(JSON.stringify([Object.values(parquesDatos).flat(),ejesPeatonalesVirrey]));
    '''], cwd=RAIZ)
    muebles, pasarelas = json.loads(extras)
    for t, x, z, *_ in muebles:
        reservar(Point(x,z), 5.6 if t in ('juego','gym','mesa') else 3.0)
    for eje in pasarelas:
        reservar(LineString(eje), 3.8)
    return STRtree(parques), STRtree(ejes), nombres, STRtree(obstaculos), margenes


def enriquecer(celdas, inventario):
    # Conservar la primera coincidencia del censo si hay alturas equivalentes.
    censo = defaultdict(list)
    for x, z, h, nombre in inventario:
        censo[round(x*10), round(z*10)].append((h, nombre, perfil(nombre)))
    tipos, altos = Counter(), Counter()
    usados = set()
    existentes = []
    parques, ejes, nombres, barreras, margen = preparar_suelo(celdas)

    def parque(p):
        return any(parques.geometries[k].boundary.distance(p) >= 1.1
                   for k in parques.query(p,predicate='within'))

    def corredor(p):
        return {nombres[i] for i in ejes.query(p,predicate='dwithin',distance=22)}

    for d in celdas.values():
        for arbol in d[3]:
            x, z, h, t = arbol[:4]
            existentes.append(Point(x/10,z/10))
            usados.add((x,z))
            if t < 3:
                continue
            candidatos = censo.get((x,z),())
            medido, nombre, k = min(candidatos, key=lambda a: abs(h-min(28,a[0])), default=(0,'',0))
            if abs(h-min(28,medido)) > .251:
                continue
            if k:
                arbol[4:] = [k]
                tipos[k] += 1
            # El juego truncaba a 28 m. Recuperar los valores altos, con
            # un límite de 34 m, donde el tronco queda fuera de las obras.
            if h == 28 and medido > 28.25:
                arbol[2] = min(34,round(medido*2)/2)
                altos['restaurados'] += 1

    bosque = STRtree(existentes)
    nuevas = []
    por_sitio = Counter()
    for (x,z), filas in sorted(censo.items(),key=lambda p:-max(r[0] for r in p[1])):
        h, nombre, k = max(filas,key=lambda a:a[0])
        X, Z = x/10, z/10
        # El modelado manual del núcleo y del Parque 93 tiene otra fuente.
        if h < 17 or (x,z) in usados or -126<X<133 and -264<Z<29 or 361<X<550 and -231<Z<-119:
            continue
        p = Point(X,Z)
        sitios = corredor(p)
        en_parque = frente_virrey(X,Z) and parque(p)
        if en_parque:
            sitios.add('El Virrey')
        if not sitios or not en_parque and not parque(p) and h<20:
            continue
        if any(barreras.geometries[i].distance(p) < margen[i]
               for i in barreras.query(p,predicate='dwithin',distance=31)):
            continue
        # La separación entre troncos adultos conserva el claro alrededor
        # de las raíces. Las copas de una arboleda sí pueden tocarse.
        if bosque.query(p,predicate='dwithin',distance=2.55 if en_parque else 3.1).size:
            continue
        if any((X-a)**2+(Z-b)**2<6.55**2 for a,b in nuevas):
            continue
        id = f'{(x+1280)//2560}_{(z+2430)//2560}'
        if id not in celdas:
            continue
        celdas[id][3].append([x,z,min(34,round(h*2)/2),forma(h,nombre),k])
        por_sitio.update(sitios)
        tipos[k] += 1
        nuevas.append((X,Z))
    print('Perfiles',sum(tipos.values()),dict(sorted(tipos.items())))
    print('Alturas recuperadas',altos['restaurados'],'nuevos',len(nuevas),dict(por_sitio))


def main():
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('censo',type=Path)
    cli.add_argument('--base',help='Revisión anterior a la colocación de ejemplares adicionales')
    cli.add_argument('--destino',type=Path,default=SECTORES)
    args = cli.parse_args()
    celdas = cargar(args.base)
    antes = {k:[v[:] for v in d[3]] for k,d in celdas.items()}
    enriquecer(celdas,json.loads(args.censo.read_bytes()))
    args.destino.mkdir(parents=True,exist_ok=True)
    cambios = 0
    for k,d in celdas.items():
        ruta = args.destino/f'{k}.bin'
        if ruta.exists() and d[3] == antes[k]:
            continue
        texto = json.dumps(d,separators=(',',':'),ensure_ascii=False).encode()
        ruta.write_bytes(gzip.compress(texto,compresslevel=9,mtime=0))
        cambios += 1
    print('Sectores escritos',cambios)


if __name__ == '__main__':
    main()
