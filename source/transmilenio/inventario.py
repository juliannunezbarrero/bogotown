"""Cotejo de la red distrital con los sectores y recorridos del simulador.

Uso: python3 source/transmilenio/inventario.py [--datos carpeta]
Con --datos usa los GeoJSON locales 2.json, 5.json y p.json.
Sin --datos consulta los servicios geográficos de TransMilenio S.A.
"""
import argparse
from collections import Counter
import json
from math import atan2, cos, sin, pi, hypot
from pathlib import Path
import unicodedata
from urllib.parse import urlencode
from urllib.request import urlopen

from shapely import union_all, transform, STRtree
from shapely.geometry import Point, Polygon, LineString, box, shape

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / 'dist'
DIR = Path(__file__).resolve().parent
GIS = 'https://gis.transmilenio.gov.co/arcgis/rest/services/'
PLAN = GIS + 'ConsultaSubgerenciaPlanificacionSITP/Consulta_Planificacion_SITP/FeatureServer/'
CAPAS = {'2': PLAN+'2', '5': PLAN+'5', 'p': GIS+'BRT/consulta_poligonos_infraestructura_sitp/FeatureServer/3'}
EJES_CONSERVADOS = {
    'Av. Suba - Calle 116': '03009',
    'NQS Calle 75': '07102',
    'Avenida Chile': '07103',
}
PROPIAS = {'10009': 'Museo Nacional (subterráneo)'}
BOYACA = '04102'
PORTALES_OSM = {'04000': [500300848,500300855], '06000': [1092204062],
                '07000': [1007742129,1007742130,1007742131],
                '10000': [509700106,1385164918,1385164919,1385164920]}


def grabar(ruta, datos):
    ruta.write_text(datos, encoding='utf-8')


def geojson(capa, carpeta):
    if carpeta:
        return json.loads((carpeta / (capa+'.json')).read_text())['features']
    params = urlencode(dict(f='geojson', outSR=4326, outFields='*', where='1=1'))
    with urlopen(CAPAS[capa] + '/query?' + params, timeout=45) as respuesta:
        return json.load(respuesta)['features']


def xy(lon, lat):
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return .889*a - .4579*b, -.4579*a - .889*b


def local(rasgo):
    return transform(shape(rasgo['geometry']), xy, interleaved=False)


def normalizar(t):
    return ''.join(
        c for c in unicodedata.normalize('NFD', t.lower())
        if not unicodedata.combining(c) and c.isalnum()
    )


def partes(g, tipo):
    if g.is_empty:
        return
    if g.geom_type == tipo:
        yield g
    elif hasattr(g, 'geoms'):
        for p in g.geoms:
            yield from partes(p, tipo)


def cobertura():
    celdas = {(i, j) for i in range(-11, 12) for j in range(-11, 12)}
    norte = (DIST/'extensionNorte.js').read_text().split('new Set(')[1].split(')')[0]
    celdas.update(tuple(map(int, id_.split('_'))) for id_ in json.loads(norte))
    filas = json.loads((DIST/'urbana.js').read_text().split('const ciudad=')[1].splitlines()[0])
    for i, intervalos in filas.items():
        for a,b in zip(intervalos[::2], intervalos[1::2]):
            celdas.update((int(i), j) for j in range(a, b+1))
    return union_all([box(i*256-128, j*256-243, i*256+128, j*256+13) for i,j in celdas])


def vector(eje, d):
    a = eje.interpolate(max(0, d-12))
    b = eje.interpolate(min(eje.length, d+12))
    return atan2(b.x-a.x, a.y-b.y)


def pabellones(ubicacion, angulo, recinto, vias, mapeados):
    # Huellas OSM específicas primero. Las demás son islas estrechas que
    # caben en el recinto y evitan las calzadas exclusivas conocidas.
    c,s = cos(angulo),sin(angulo)
    origen = ubicacion.x,ubicacion.y
    def al_mundo(x,z):
        return origen[0]+x*c-z*s,origen[1]+x*s+z*c
    def al_local(x,z):
        x,z=x-origen[0],z-origen[1]
        return x*c+z*s,-x*s+z*c
    elegidas,formas = [], []
    for p in mapeados:
        rect = p.minimum_rotated_rectangle
        if rect.geom_type!='Polygon' or rect.area<20:
            continue
        puntos=list(rect.exterior.coords)
        a,b=sorted(zip(puntos,puntos[1:]),key=lambda ab:hypot(ab[0][0]-ab[1][0],ab[0][1]-ab[1][1]))[-1]
        largo=hypot(a[0]-b[0],a[1]-b[1])
        rumbo=atan2(b[0]-a[0],a[1]-b[1])
        ancho=min(10,rect.area/largo*.82)
        centro=rect.centroid
        x,z=al_local(centro.x,centro.y)
        elegidas.append([x,z,rumbo-angulo,min(115,largo*.88),ancho])
        formas.append(rect.buffer(3))
    if len(elegidas)>=2:
        return elegidas
    bordes = []
    for largo in (60,43,29):
        for x in (0,-11,11,-20,20,-30,30,-40,40,-52,52):
            for z in (0,-27,27,-55,55,-82,82):
                ancho=5.4
                rect=Polygon([al_mundo(x+u*ancho*.5,z+v*largo*.5)
                              for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]])
                if recinto.covers(rect) and not len(vias.query(rect.buffer(1.45),predicate='intersects')):
                    bordes.append((hypot(x,z)*.56-largo,x,z,largo,ancho,rect))
    for _,x,z,largo,ancho,rect in sorted(bordes,key=lambda e:e[0]):
        if any(rect.intersects(f) for f in formas):
            continue
        elegidas.append([x,z,0,largo,ancho])
        formas.append(rect.buffer(9))
        if len(elegidas)>=3:
            break
    return elegidas


def islas(ubicacion, angulo, largo, ancho, modulos, vias, corredor):
    c,s=cos(angulo),sin(angulo)
    paso=largo/modulos
    opciones=[]
    for i in range(modulos):
        z=(i+.5)*paso-largo/2
        l=min(26,paso-1.6)
        forma=None
        # Conserva el número de vagones donde caben. En una curva prueba
        # el eje local y perfiles más cortos antes de mover la estación.
        for k in (1,.75,.53):
            if forma is not None:
                break
            for u in (0,-2,2,-4,4,-6,6):
                x_m=ubicacion.x+u*c-z*s
                z_m=ubicacion.y+u*s+z*c
                punto=Point(x_m,z_m)
                a=vector(corredor,corredor.project(punto))
                a=atan2(sin(a-angulo),cos(a-angulo))+angulo
                if abs(a-angulo)>1.1:
                    a=angulo
                v,w=cos(a),sin(a)
                rect=Polygon([(x_m+x*v-y*w,z_m+x*w+y*v)
                              for x,y in [(-ancho/2,-l*k/2),(ancho/2,-l*k/2),
                                          (ancho/2,l*k/2),(-ancho/2,l*k/2)]])
                if not len(vias.query(rect.buffer(1.35),predicate='intersects')):
                    forma=[u,z,a-angulo,l*k,ancho]
                    break
        if forma is not None:
            opciones.append(forma)
    return opciones


def generar(carpeta, osm):
    mapa = cobertura()
    geometrias, _, plataformas = json.loads(osm.read_text()) if osm else ([],[],[])
    vias = STRtree([LineString([(x,z) for _,x,z in puntos]) for _,_,puntos in geometrias])
    poligonos = {id_: Polygon(p) for id_,_,p in plataformas}
    rutas = json.loads((DIST/'redTM.js').read_text().split('export const rutas = ')[1].split(';')[0])
    anteriores = {p['nombre']: Point(p['x'], p['z']) for r in rutas for p in r['paradas']}
    ejes_existentes = union_all([LineString(r['puntos']) for r in rutas])
    trazados = {}
    for f in geojson('5', carpeta):
        p = f['properties']
        trazados[p['id_trazado']] = (p, local(f))
    huellas = [(f['properties']['nombre_poligono_infraestructura'], local(f)) for f in geojson('p', carpeta)]
    estaciones, registros, poses = [], [], []
    for f in sorted(geojson('2', carpeta), key=lambda f: int(f['properties']['num_est'])):
        p = f['properties']
        id_, nombre, tipo, corredor = (p[k] for k in ('num_est', 'nom_est', 'tipo_esta', 'id_trazado'))
        ubicacion_oficial = ubicacion = local(f)
        eje = min(partes(trazados[corredor][1], 'LineString'), key=ubicacion.distance)
        d = eje.project(ubicacion)
        angulo = vector(eje, d)
        recinto = mapa.covers(ubicacion)
        coincidencias = [
            n for n, q in anteriores.items()
            if ubicacion.distance(q)<220 and
            (EJES_CONSERVADOS.get(n)==id_ or normalizar(nombre.removeprefix('Temporal ')).startswith(normalizar(n)))
        ]
        original = min(coincidencias, key=lambda n: ubicacion.distance(anteriores[n]), default=None)
        huella = min(
            ((n, g) for n, g in huellas if g.distance(ubicacion)<20),
            key=lambda par: par[1].distance(ubicacion),
            default=None,
        )
        fuera = not recinto
        estado = 'fuera del mapa' if fuera else 'modelo aproximado con referencia distrital'
        if original or id_ in PROPIAS:
            estado = 'modelo conservado'
        elif recinto:
            largo = min(100 if tipo==1 else 145, max(18, p['long_est'] or 25))
            ancho = min(7, max(3, p['ancho_est'] or 3.5))
            modulos = min(5,max(1,p['num_vag'] or 1))
            anexos=[]
            if tipo==1:
                recinto=huella[1].buffer(0) if huella else ubicacion.buffer(28)
                anexos=pabellones(ubicacion,angulo,recinto,vias,
                                  [poligonos[i] for i in PORTALES_OSM.get(id_,[]) if i in poligonos])
                ancho,modulos=5.4,3
            elif id_==BOYACA:
                # Dos puntos de embarque en ambos sentidos y el conector a Titán.
                # IDs OSM 14240969752–14240969755.
                centros=[(-4250.81,99.36),(-4159.51,131.44)]
                angulo=atan2(91.30,-32.08)
                ubicacion=Point(-4205.16,115.40)
                largo=137
                for x,z in centros:
                    dx,dz=x-ubicacion.x,z-ubicacion.y
                    anexos.append([dx*cos(angulo)+dz*sin(angulo),
                                   -dx*sin(angulo)+dz*cos(angulo),0,45,4])
            elif geometrias:
                anexos=islas(ubicacion,angulo,largo,ancho,modulos,vias,eje)
                if not anexos:
                    # Mantener un solo vestíbulo corto cuando el eje de la
                    # cartografía cae sobre una bifurcación de las calzadas.
                    anexos=islas(ubicacion,angulo,20,min(3,ancho),1,vias,eje)
            if id_ == '10008':
                # San Diego. Separar la esquina norte 15 cm del carril curvo
                # de la Carrera 10 sin recortar el ancho ni la cubierta.
                for isla in anexos:
                    if isla[0] == -4 and isla[1] > 0:
                        isla[0] += .15
            estaciones.append([
                id_, nombre, round(ubicacion.x,2), round(ubicacion.y,2), round(angulo,5),
                tipo, round(largo,2), ancho, modulos, corredor,
                [[round(v,3) for v in p] for p in anexos],
            ])
        registros.append([
            id_, corredor, nombre, tipo, p['eta_oper'], f'{ubicacion_oficial.x:.2f}', f'{ubicacion_oficial.y:.2f}',
            estado, original or PROPIAS.get(id_, ''), huella[0] if huella else '—',
        ])
        if recinto and not original and id_ not in PROPIAS:
            distancia = 26 if tipo == 1 else 12
            x = ubicacion.x + cos(angulo)*distancia
            z = ubicacion.y + sin(angulo)*distancia
            yaw = (angulo % (2*pi))-pi/2
            if yaw>pi:
                yaw-=2*pi
            if mapa.buffer(-4).covers(Point(x,z)):
                poses.append(dict(id=id_, nombre=nombre, x=round(x,2), z=round(z,2), yaw=round(yaw,4), pitch=.065))
    corredores = []
    for id_, (p, eje) in sorted(trazados.items()):
        corredores.append([
            id_, p['le_troncal'], p['nom_traz'], p['tipo_tra'], round(eje.length),
            round(eje.intersection(mapa).length), round(eje.intersection(ejes_existentes.buffer(15)).length),
            sum(r[1]==id_ for r in registros), sum(r[1]==id_ and r[7]=='modelo conservado' for r in registros),
            sum(r[1]==id_ and r[7]!='fuera del mapa' for r in registros),
        ])
    grabar(DIST/'estacionesTM.js',
           '// Datos de TransMilenio S.A., CC BY 4.0. Generado con source/transmilenio/inventario.py.\n'
           'export const estacionesDistritales = [\n' +
           ',\n'.join(json.dumps(e, ensure_ascii=False,separators=(',', ':')) for e in estaciones) + '\n]\n')
    def tabla(nombre, cabecera, filas):
        grabar(DIR/nombre, cabecera+'\n'+'\n'.join('\t'.join(map(str,fila)) for fila in filas)+'\n')
    tabla('estaciones.tsv', 'id\ttrazado\tnombre oficial\ttipo\tetapa\tx\tz\tmodelo\toriginal\tpolígono próximo', registros)
    tabla('corredores.tsv', 'id\tletra\ttrazado\ttipo\tmetros oficiales\tmetros dentro del mapa\tmetros junto a las rutas originales\testaciones\tmodelos previos\tmodelos incluidos', corredores)
    grabar(DIR/'poses.json', json.dumps(poses, ensure_ascii=False,indent=2)+'\n')
    print(dict(Counter(r[7] for r in registros)), len(trazados), 'trazados oficiales')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--datos', type=Path)
    cli.add_argument('--osm', type=Path)
    args=cli.parse_args()
    generar(args.datos,args.osm)
