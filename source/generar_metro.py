"""Proyecta IDECA a las coordenadas del juego. Uso: python3 source/generar_metro.py [cache GeoJSON]."""
import gzip
import json
import math
import sys
from itertools import pairwise
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1]) if len(sys.argv) > 1 else None
SERVICIO = 'https://sig.catastrobogota.gov.co/arcgis/rest/services/movilidad/metrobogota/MapServer'


def features(capa):
    nombre = f'{capa}.json'
    if CACHE:
        return json.loads((CACHE / nombre).read_bytes())['features']
    url = f'{SERVICIO}/{capa}/query?where=1%3D1&outFields=*&outSR=4326&f=geojson'
    with urlopen(url, timeout=30) as respuesta:
        return json.load(respuesta)['features']


def proyectar(lon, lat):
    a, b = (lon+74.0526848)*110954, (lat-4.6771797)*110585
    return [round(.889*a-.4579*b, 2), round(-.4579*a-.889*b, 2)]


def proyeccion(p, a, b):
    dx, dz = b[0]-a[0], b[1]-a[1]
    largo2 = dx*dx+dz*dz
    t = max(0, min(1, ((p[0]-a[0])*dx+(p[1]-a[1])*dz)/largo2)) if largo2 else 0
    return math.hypot(p[0]-a[0]-t*dx, p[1]-a[1]-t*dz), t


def simplificar(puntos):
    a, b = puntos[0], puntos[-1]
    if len(puntos) < 3:
        return puntos
    error, indice = max((proyeccion(p, a, b)[0], i) for i, p in enumerate(puntos[1:-1], 1))
    if error <= .24:
        return [a, b]
    return simplificar(puntos[:indice+1])[:-1]+simplificar(puntos[indice:])


def sector(x, z):
    return math.floor((x+128)/256), math.floor((z+243)/256)


def inventario(i, j):
    base = ROOT/'dist/ciudad'
    for carpeta in ('urbana', '', 'norte'):
        p = base/carpeta/f'{i}_{j}.bin'
        if p.exists():
            return json.loads(gzip.decompress(p.read_bytes()))


def dentro(p, r):
    x, z = p
    return sum((a[1]>z) != (b[1]>z) and x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]
               for a, b in pairwise(r+[r[0]])) % 2


def interseccion(a, b, c, d):
    dx, dz = b[0]-a[0], b[1]-a[1]
    ex, ez = d[0]-c[0], d[1]-c[1]
    k = dx*ez-dz*ex
    if abs(k) < .38*math.hypot(dx,dz)*math.hypot(ex,ez) or k == 0:
        return
    px, pz = c[0]-a[0], c[1]-a[1]
    t, u = (px*ez-pz*ex)/k, (px*dz-pz*dx)/k
    if 0<=t<=1 and 0<=u<=1:
        return t


def cargar_estacion(f):
    numero = int(f['properties']['NUMERO'])
    nombre = f['properties']['NOMALTE'].strip().split('-')[0].strip()
    r = [proyectar(*p) for p in f['geometry']['coordinates'][0][:-1]]
    return numero, nombre, r


destino = ROOT/'dist/metroDatos.js'
original = destino.read_text().split('// Generado por source/generar_metro.py')[0].rstrip()
norte = json.loads(original.split('ejeMetro=', 1)[1].splitlines()[0])
oficial = [proyectar(*p) for p in features(1)[0]['geometry']['coordinates']]
corte = min(range(len(oficial)), key=lambda i: math.dist(oficial[i], norte[0]))
sur = simplificar(oficial[:corte]+[norte[0]])
eje = sur+norte[1:]
segmentos = []
acumulado = 0
for a,b in pairwise(eje):
    largo = math.dist(a,b)
    segmentos.append((a,b,acumulado,largo))
    acumulado += largo
distancia_norte = segmentos[len(sur)-1][2]


def al_eje(p):
    _, s = min((e, inicio+t*largo) for a,b,inicio,largo in segmentos
               for e,t in [proyeccion(p,a,b)])
    return round(s,2)


estaciones = []
for numero,nombre,r in sorted(map(cargar_estacion,features(0))):
    s = sorted(map(al_eje,r))
    latitudes = [min(proyeccion(p,a,b)[0] for a,b,_,_ in segmentos) for p in r]
    estaciones.append([numero, nombre, s[0], s[-1], round(max(latitudes),2),r])

def huella_acceso(anillo):
    # Medir después del redondeo a centímetros. La capa incluye restos de
    # deslindes que no deben generar ni edificios ni colisiones.
    r = []
    for p in anillo:
        punto = proyectar(*p)
        if not r or r[-1] != punto:
            r.append(punto)
    if len(r) > 1 and r[-1] == r[0]:
        r.pop()
    if len(r) < 3:
        return None
    area = abs(sum(a[0]*b[1]-a[1]*b[0] for a,b in pairwise(r+[r[0]]))) / 2
    return r if area >= 1 else None


lotes = []
for f in features(6):
    if not f['geometry']['coordinates']:
        continue
    r = huella_acceso(f['geometry']['coordinates'][0])
    if not r:
        continue
    numero = int(f['properties']['NOMBRE'].split()[-1])
    lotes.append([numero, f['properties']['OBJECTID'], r])

archivos = {}
def datos(id):
    if id not in archivos:
        archivos[id] = inventario(*id)
    return archivos[id] or ([], [])


calles = set()
edificios = set()
for a,b,s,largo in segmentos:
    if s>=distancia_norte:
        break
    n = math.ceil(largo/100)
    ids = {sector(a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n) for t in range(n+1)}
    for id in ids:
        for ancho,_,nombre,via,*_ in datos(id)[0]:
            if ancho < 270:
                continue
            for c,d in pairwise([[x/10,z/10] for x,z in via]):
                t = interseccion(a,b,c,d)
                if t is not None:
                    calles.add((round(s+t*largo,1), round(ancho/100+1.8,1)))

for numero,_,r in lotes:
    if numero==16:
        continue
    xs,zs=zip(*r)
    i,j=sector(min(xs),min(zs))
    I,J=sector(max(xs),max(zs))
    for y in range(j-1,J+2):
        for x in range(i-1,I+2):
            for id,_,_,predio,*_ in datos((x,y))[1]:
                p = [[px/10,pz/10] for px,pz in predio]
                if sum(dentro(a,r) for a in p) >= len(p)*.5 and len(p)>=3:
                    edificios.add(id)

# Las huellas elevadas del simulador reutilizan el catastro anterior a la obra.
# Retirar edificios que el nuevo tablero atraviesa al menos 1,35 m hacia
# dentro de la cubierta. Los edificios bajos quedan bajo el tablero.
colisiones = set()
for a,b,s,largo in segmentos:
    dx,dz = (b[0]-a[0])/largo,(b[1]-a[1])/largo
    if s+largo<295:
        continue
    n = math.ceil(largo/2.5)
    for k in range(n+1):
        t=k/n
        m=s+t*largo
        x,z=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t
        ancho = next((w for _,_,inicio,fin,w,_ in estaciones if inicio<m<fin),4.8)
        for l in range(-int(ancho-1.35),int(ancho-1.35)+1,2):
            p=(x-dz*l,z+dx*l)
            for id,pisos,_,predio,*_ in datos(sector(*p))[1]:
                if pisos < (3 if m<470 else 4) or id in edificios or id in colisiones:
                    continue
                if dentro(p,[[px/10,pz/10] for px,pz in predio]):
                    colisiones.add(id)

salida = {
    'ejeSurMetro': sur[:-1], 'estacionesPlanoMetro': estaciones,
    'lotesPlanoMetro': lotes, 'crucesPlanoMetro': sorted(calles),
    'prediosPlanoMetro': sorted(edificios|colisiones)
}
lineas = '\n'.join('export const '+k+'='+json.dumps(v, ensure_ascii=False, separators=(',',':')) for k,v in salida.items())
destino.write_text(original+'\n\n// Generado por source/generar_metro.py; geometría IDECA/EMB y cruces del juego.\n'+lineas+'\n')
print(f'{acumulado:.2f} m; corte norte {distancia_norte:.2f}; {len(eje)} vértices; {len(lotes)} lotes; {len(calles)} cruces; {len(edificios)} predios; {len(colisiones)} cruces en altura')
