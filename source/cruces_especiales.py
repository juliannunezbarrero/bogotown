"""Casos peatonales y férreos que requieren la topología del PBF sin recortar."""
import argparse
import gzip
import json
from collections import defaultdict
from pathlib import Path
from math import ceil, dist, floor

import osmium
from shapely.geometry import LineString, Point, box

ROOT = Path(__file__).resolve().parents[1]
RAIL = 329398541
CICLORRUTA = list(range(1448325384, 1448325410, 2))
# Identificadores de acceso, tablero, salida y vía/cauce que pasa por debajo.
PASARELAS = {
    'Estación Avenida Chile · acceso norte': ([1389343572, 1575541194], 188692619, [1575541195, 1389343567], RAIL, 6.25, 2.85),
    'Estación Avenida Chile · acceso sur': ([1389343571, 1575541193], 188694073, [1575541192, 1389343576], RAIL, 6.25, 2.85),
    'Estación La Castellana': ([1409640899, 1409640900], 1017903860, [1409640904, 1409640905], RAIL, 6.25, 2.85),
    'Estación NQS Calle 75': ([1409640894, 1409640893], 1074346323, [1409640892, 1409640895], RAIL, 6.25, 2.85),
    'Quebrada La Vieja · escalinata': ([], 344310242, [], 1100725251, .85, 2.3),
    'Río Salitre · ciclorruta occidental': ([], 1074348251, [], 58390754, 1.25, 3.45),
    'Río Salitre · ciclorruta oriental': ([], 1074348261, [], 58390754, 1.25, 3.45),
    'Escuela Militar · paso sobre acceso BRT': ([188692113,625463351], 848605639, [625463350], 1422743844, 5.72, 2.85),
    'Calle 80 · paso sobre túnel BRT': ([], 545994911, [], 67828440, 0, 2.55),
    'Río Molinos · paso sobre cauce cubierto': ([], 1014108033, [], 39990846, 0, 2.55),
}
SUBTERRANEOS = {
    'Quebrada La Vieja · Carrera 2 Este': (344384216, 38827537, 344384219, 21, 8, 3.9, 1.94),
    'NQS · conexión peatonal': (795757803, 795757801, 795757802, 8.7, 3.4, 2.5, 1.05),
}
RAMAL_CASTELLANA = (1409640903, 1409640901)


def xy(lon, lat):
    a = (lon+74.0526848)*110954
    b = (lat-4.6771797)*110585
    return round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)


def extraer(pbf, ids):
    resultado = {}
    class Vias(osmium.SimpleHandler):
        def way(self, w):
            if w.id in ids:
                resultado[w.id] = dict(w.tags), LineString([xy(n.lon,n.lat) for n in w.nodes if n.location.valid()])
    Vias().apply_file(str(pbf), locations=True, idx='flex_mem')
    assert resultado.keys() == ids, sorted(ids-resultado.keys())
    return resultado


def invertir(linea):
    return LineString(list(linea.coords)[::-1])


def concatenar(tramos, portal, hacia_portal):
    recorrido=[]
    for tramo in reversed(tramos) if hacia_portal else tramos:
        coords=list(tramo.coords)
        assert portal in (coords[0],coords[-1]), (portal,coords[0],coords[-1])
        if portal != coords[0]:
            coords.reverse()
        recorrido.extend(coords if not recorrido else coords[1:])
        portal=coords[-1]
    if hacia_portal:
        recorrido.reverse()
    return LineString(recorrido) if recorrido else None


def muestrear(linea):
    coords=list(linea.coords)
    puntos=[coords[0]]
    for a,b in zip(coords,coords[1:]):
        n=ceil(dist(a,b)/2.8)
        for k in range(1,n+1):
            puntos.append(tuple(round(x+(y-x)*k/n,3) for x,y in zip(a,b)))
    return puntos


def perfil(t):
    return t*t*(3-2*t)


def pasarela(datos, nombre, entrada, id, salida, inferior, alto, ancho):
    tag, tablero = datos[id]
    inicio,fin=tablero.coords[0],tablero.coords[-1]
    a=concatenar([datos[k][1] for k in entrada],inicio,True)
    b=concatenar([datos[k][1] for k in salida],fin,False)
    inter=tablero.intersection(datos[inferior][1])
    assert not inter.is_empty, id
    centro=inter.centroid
    longitud=tablero.length
    referencia=[[round(centro.x,3),round(centro.y,3),alto]] if alto else []
    def fase(linea,tipo):
        valores=[]
        for x,z in muestrear(linea):
            s=linea.project(Point(x,z))
            if not alto:
                h=0
            elif tipo=='acceso':
                h=perfil(s/linea.length)
            elif tipo=='salida':
                h=perfil(1-s/linea.length)
            else:
                # Los tableros cortos de cauce vuelven a la cota de las dos orillas.
                h=1 if a or b else perfil(min(1,s/min(5,longitud*.48),(longitud-s)/min(5,longitud*.48)))
            valores.append([x,z,round(h,4)])
        clase=tag['highway'] if tipo=='tablero' else 'footway'
        return [clase,ancho,valores,[]]
    piezas=[]
    if a:
        piezas.append(fase(a,'acceso'))
    piezas.append(fase(tablero,'tablero'))
    if b:
        piezas.append(fase(b,'salida'))
    if id==1017903860:
        principal,continuacion=(list(datos[k][1].coords) for k in RAMAL_CASTELLANA)
        if principal[0]!=continuacion[-1]:
            continuacion.reverse()
        assert principal[0]==continuacion[-1]
        assert tablero.distance(Point(principal[-1]))<.02
        piezas.append(['footway',2.25,[[x,z,1] for x,z in muestrear(LineString(continuacion+principal[1:]))],[]])
    return [nombre,not alto,referencia,piezas]


def celdas(linea):
    a,b,c,d=linea.bounds
    for i in range(floor((a+128)/256),floor((c+128)/256)+1):
        for j in range(floor((b+243)/256),floor((d+243)/256)+1):
            if -11<=i<=11 and -11<=j<=11:
                yield f'{i}_{j}',box(i*256-128,j*256-243,i*256+128,j*256+13)


def partes(g):
    if g.is_empty:
        return
    if g.geom_type=='LineString':
        yield g
    elif hasattr(g,'geoms'):
        for parte in g.geoms:
            yield from partes(parte)


def ajustar_senderos(datos):
    originales=defaultdict(list)
    reposicion=defaultdict(list)
    objetivos=[id for _,id,*_ in PASARELAS.values()]
    objetivos += [q[0] for q in SUBTERRANEOS.values()]+list(RAMAL_CASTELLANA)
    for id in objetivos:
        linea=datos[id][1]
        for k,_ in celdas(linea):
            originales[k].append(linea)
    for id in CICLORRUTA:
        for k,rect in celdas(datos[id][1]):
            for v in partes(datos[id][1].intersection(rect)):
                reposicion[k].append([7,[[round(x*10),round(z*10)] for x,z in v.coords]])
    salida={}
    for k in sorted(originales.keys()|reposicion.keys()):
        ruta=ROOT/'dist'/'ciudad'/f'{k}.bin'
        sector=json.loads(gzip.decompress(ruta.read_bytes()))
        quitar=[]
        for i,(tipo,puntos) in enumerate(sector[2]):
            if tipo not in (6,7,8) or len(puntos)<2:
                continue
            linea=LineString([(x*.1,z*.1) for x,z in puntos])
            if any(linea.difference(q.buffer(.65)).length<.3 and linea.length>2 for q in originales[k]):
                quitar.append(i)
        salida[k]=[quitar,reposicion[k]]
    return salida


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pbf',type=Path)
    args=parser.parse_args()
    ids={RAIL,*CICLORRUTA,*RAMAL_CASTELLANA}
    for entrada,tablero,salida,inferior,*_ in PASARELAS.values():
        ids.update([*entrada,tablero,*salida,inferior])
    for id,anterior,siguiente,*_ in SUBTERRANEOS.values():
        ids.update((id,anterior,siguiente))
    datos=extraer(args.pbf,ids)
    puentes=[pasarela(datos,nombre,*p) for nombre,p in PASARELAS.items()]
    via_ferrea=datos[RAIL][1].intersection(box(-2900,-3015,2900,2785))
    rieles={}
    for k,rect in celdas(via_ferrea):
        caminos=[muestrear(l) for l in partes(via_ferrea.intersection(rect))]
        if caminos:
            rieles[k]=caminos
    tabla={str(id):list(q.coords) for id,(_,q) in datos.items() if any(id in p[:3] for p in SUBTERRANEOS.values())}
    contenido='// Generado por source/cruces_especiales.py desde el PBF.\n'
    for nombre,valor in [('pasarelasAdicionales',puentes),('senderosCruces',ajustar_senderos(datos)),('ferrocarrilPorSector',rieles),('ejesPeatonales',tabla)]:
        contenido+=f'export const {nombre}='+json.dumps(valor,ensure_ascii=False,separators=(',',':'))+'\n'
    (ROOT/'dist'/'crucesEspecialesDatos.js').write_text(contenido)
    print(f'{len(puentes)} pasos elevados o cubiertas peatonales y {len(rieles)} sectores con vía férrea')

if __name__=='__main__':
    main()
