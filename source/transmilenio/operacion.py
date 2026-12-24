"""Genera las nuevas calzadas y servicios locales a partir de vías exclusivas OSM.

Uso: python3 source/transmilenio/operacion.py vias-osm.json --datos geojson
La red se corta en discontinuidades y estructuras sin rasante comprobada.
"""
import argparse
from collections import defaultdict
from itertools import groupby
import json
from math import atan2, cos, dist
from pathlib import Path

from shapely import union_all
from shapely.geometry import LineString, Point, box

from inventario import DIST, DIR, cobertura, geojson, grabar, local, normalizar, partes, vector

# Tableros de la Calle 80 codificados en dist/viaductos.js.
TABLEROS_BOYACA = {73241289, 73241291}
RAMPAS_BOYACA = {
    59923408: (-4721.23,-4380.59),
    73241296: (-4721.23,-4380.59),
    606450676: (-4704.93,-4384.16),
    1195399577: (-4704.93,-4384.16),
}


def clasificar(linea, ejes):
    medio = linea.interpolate(.5, normalized=True)
    rumbo = atan2(linea.coords[-1][0]-linea.coords[0][0],
                  linea.coords[0][1]-linea.coords[-1][1])
    alternativas = []
    for id_, nombre, eje in ejes:
        distancia = eje.distance(medio)
        if distancia > 54:
            continue
        d = eje.project(medio)
        acuerdo = cos(rumbo-vector(eje,d))
        if abs(acuerdo)>.60:
            alternativas.append((distancia+8*(1-abs(acuerdo)),id_,nombre,acuerdo>0))
    return min(alternativas,default=None)


def calcular_ruta(geom, paradas, nombre, delante):
    puntos = list(geom.coords)
    distancias = defaultdict(list)
    for _, n, x, z in paradas:
        punto = Point(x,z)
        d = geom.project(punto)
        if 18 < d < geom.length-18 and geom.distance(punto)<.11:
            distancias[n].append(d)
    paradas = []
    for n, ds in distancias.items():
        d = (min(ds)+max(ds))*.5
        q = geom.interpolate(d)
        paradas.append(dict(nombre=n,d=round(d,2),x=round(q.x,2),z=round(q.y,2)))
    paradas.sort(key=lambda p:p['d'])
    if not paradas:
        return None
    destino = paradas[-1]['nombre']
    return dict(nombre=f'{nombre} → {destino}',puntos=puntos,paradas=paradas,
                circular=False,sentido=delante)


def caminos(aristas):
    """Prioriza continuaciones suaves para escoger calzadas y evitar retornos."""
    origenes, destinos = defaultdict(list), defaultdict(list)
    for i, (_,_,puntos) in enumerate(aristas):
        origenes[puntos[0]].append(i)
        destinos[puntos[-1]].append(i)
    enlazados, siguentes = set(), {}
    for nodo, entrantes in destinos.items():
        salientes = origenes.get(nodo, [])
        combinaciones = []
        for i in entrantes:
            p = aristas[i][2][-2]
            for j in salientes:
                q = aristas[j][2][1]
                if p==q:
                    continue
                giro = ((nodo[0]-p[0])*(q[0]-nodo[0]) + (nodo[1]-p[1])*(q[1]-nodo[1]))/(dist(nodo,p)*dist(nodo,q))
                if giro>.42:
                    combinaciones.append((-giro,i,j))
        for _,i,j in sorted(combinaciones):
            if i not in siguentes and j not in enlazados:
                siguentes[i]=j
                enlazados.add(j)
    usados=set()
    for i in range(len(aristas)):
        if i in enlazados:
            continue
        puntos=[]
        j=i
        while j is not None and j not in usados:
            usados.add(j)
            camino=aristas[j][2]
            puntos.extend(camino if not puntos else camino[1:])
            j=siguentes.get(j)
        if len(puntos)>1:
            yield LineString(puntos)


def generar(archivo, datos):
    vias, paradas = json.loads(archivo.read_text())[:2]
    mapa = cobertura()
    rutas = json.loads((DIST/'redTM.js').read_text().split('export const rutas = ')[1].split(';')[0])
    anteriores = union_all([LineString(r['puntos']) for r in rutas])
    ejes = []
    for rasgo in geojson('5', datos):
        props = rasgo['properties']
        for eje in partes(local(rasgo), 'LineString'):
            ejes.append((props['id_trazado'],props['nom_traz'],eje))
    capa, puentes, servicios, grupos, metros = [], [], [], defaultdict(list), defaultdict(float)
    protegida = anteriores.buffer(1.1, cap_style='flat')
    for osm, t, r in vias:
        if 'Patio' in t.get('name','') or ('bridge' in t and osm not in TABLEROS_BOYACA) or 'tunnel' in t:
            continue
        # Las calles semaforizadas, bahías y retornos quedan en la calzada.
        # Solo las vías unidireccionales se usan para mover un bus.
        puntos = [p for p,_ in groupby((x,z) for _,x,z in r)]
        if len(puntos)<2:
            continue
        cruda = LineString(puntos)
        recortada = cruda.intersection(mapa).difference(protegida)
        ancho = int(t.get('lanes','1')) if t.get('lanes','1').isdigit() else 1
        for linea in partes(recortada,'LineString'):
            if linea.length<2:
                continue
            coords = [p for p,_ in groupby((round(x,2),round(z,2)) for x,z in linea.coords)]
            if len(coords)<2:
                continue
            det = clasificar(linea,ejes)
            if osm in TABLEROS_BOYACA or osm in RAMPAS_BOYACA:
                # Validación de continuidad incluye el eje que sustenta la
                # malla artesanal. El pintado solo entra fuera del tablero.
                puentes.append(coords)
                if osm in RAMPAS_BOYACA:
                    a,b = RAMPAS_BOYACA[osm]
                    suelo = linea.difference(box(a,-30000,b,30000))
                    for tramo in partes(suelo,'LineString'):
                        ps = [p for p,_ in groupby((round(x,2),round(z,2)) for x,z in tramo.coords)]
                        if len(ps)>1:
                            capa.append([ps,min(2,max(1,ancho))])
            else:
                capa.append([coords,min(2,max(1,ancho))])
            if det:
                _,id_,nombre,sentido = det
                metros[id_] += linea.length
                if t.get('oneway') in ('yes','1','true','-1'):
                    if t['oneway']=='-1':
                        coords.reverse()
                        sentido=not sentido
                    grupos[id_,nombre,sentido].append((osm,ancho,coords))
    estaciones=[]
    for f in geojson('2',datos):
        p=f['properties']
        estaciones.append((p['num_est'],p['nom_est'],p['id_trazado'],p['tipo_esta'],local(f)))
    nuevas=defaultdict(set)
    resumen=defaultdict(list)
    for (id_,nombre,sentido), aristas in sorted(grupos.items()):
        for geom in caminos(aristas):
            if geom.length<500:
                continue
            ruta = calcular_ruta(geom,paradas,nombre,sentido)
            if ruta:
                servicios.append(ruta)
                resumen[id_].append((geom.length,len(ruta['paradas'])))
                for p in ruta['paradas']:
                    punto=Point(p['x'],p['z'])
                    n=normalizar(p['nombre'])
                    coinciden=[]
                    for est,nombre_,corredor,tipo,ubicacion in estaciones:
                        if corredor!=id_:
                            continue
                        d=ubicacion.distance(punto)
                        q=normalizar(nombre_.removeprefix('Temporal '))
                        equivalentes=len(n)>=5 and (n in q or q in n)
                        if d<50 or equivalentes and d<(210 if tipo in (1,2) else 135):
                            coinciden.append((d-(48 if equivalentes else 0),est))
                    if coinciden:
                        nuevas[min(coinciden)[1]].add((p['nombre'],sentido))

    d = lambda filas: ',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in filas)
    grabar(DIST/'operacionTM.js',
           '// © OpenStreetMap contributors (ODbL). Generado por source/transmilenio/operacion.py.\n'
           'export const calzadasDistritales = [\n'+d(capa)+'\n]\n'
           'export const tablerosDistritales = [\n'+d(puentes)+'\n]\n'
           'export const serviciosDistritales = [\n'+d(servicios)+'\n]\n')
    grabar(DIR/'operacion.tsv','trazado\tmetros de calzada adicional\tservicios de simulación\tmetros de servicio\tparadas direccionales\n'+
           '\n'.join(f'{c}\t{round(metros[c])}\t{len(resumen[c])}\t{round(sum(m for m,_ in resumen[c]))}\t{sum(n for _,n in resumen[c])}'
                     for c in sorted(set(id_ for id_,_,_ in ejes)))+'\n')
    grabar(DIR/'detenciones.tsv',
           'id\tnombre oficial\ttrazado\tnombres de detención asociados por trazado y proximidad\tsentidos regionales\n'+
           '\n'.join(f'{id_}\t{nombre}\t{corredor}\t'+
                     ', '.join(sorted({n for n,_ in nuevas[id_]}))+
                     f'\t{len({sentido for _,sentido in nuevas[id_]})}'
                     for id_,nombre,corredor,_,_ in sorted(estaciones,key=lambda e:int(e[0])))+'\n')
    print(len(capa),'tramos nuevos;'
,len(servicios),'servicios; ',sum(len(s['paradas']) for s in servicios),'detenciones')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('osm', type=Path)
    cli.add_argument('--datos', type=Path)
    args = cli.parse_args()
    generar(args.osm,args.datos)
