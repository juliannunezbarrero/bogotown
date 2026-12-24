"""Extrae pasarelas públicas que atraviesan calzadas principales del mapa OSM."""
import argparse
from collections import Counter, defaultdict
from heapq import heappop, heappush
import json
from math import ceil, dist, floor, inf
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
MAYORES = {'motorway', 'trunk', 'primary', 'secondary'}
VEHICULARES = MAYORES | {'tertiary', 'unclassified', 'residential', 'service', 'living_street'}
PEATONALES = {'footway', 'steps', 'cycleway'}
PEATONALES_ADICIONALES = PEATONALES | {'path', 'pedestrian'}
CELDA = 80
CALLE94 = ((-492.65, -244.50), (-381.91, -249.99))


def numero(valor, alternativo):
    m = re.match(r'\d+(?:\.\d+)?', str(valor))
    return float(m[0]) if m else alternativo


def celdas(a, b, margen=0):
    for x in range(floor((min(a[0], b[0])-margen)/CELDA), floor((max(a[0], b[0])+margen)/CELDA)+1):
        for z in range(floor((min(a[1], b[1])-margen)/CELDA), floor((max(a[1], b[1])+margen)/CELDA)+1):
            yield x, z


def punto(a, b, t):
    return tuple(u+(v-u)*t for u, v in zip(a, b))


def distancia_eje(p, a, b):
    dx, dz = b[0]-a[0], b[1]-a[1]
    t = ((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz)
    return dist(p, punto(a, b, max(0, min(1, t))))


def cruce(a, b, c, d):
    ux, uz = b[0]-a[0], b[1]-a[1]
    vx, vz = d[0]-c[0], d[1]-c[1]
    det = ux*vz-uz*vx
    seno = abs(det)/(dist(a,b)*dist(c,d))
    if seno < .32:
        return None
    x, z = c[0]-a[0], c[1]-a[1]
    t, u = (x*vz-z*vx)/det, (x*uz-z*ux)/det
    return (t,seno) if 0 <= t <= 1 and 0 <= u <= 1 else None


def distancias(red, nodos):
    mejor = dict(nodos)
    cola = []
    for nodo, valor in nodos.items():
        heappush(cola, (valor, nodo))
    while cola:
        valor, nodo = heappop(cola)
        if valor != mejor[nodo]:
            continue
        for vecino, largo in red[nodo]:
            nuevo = valor+largo
            if nuevo < mejor.get(vecino, inf):
                mejor[vecino] = nuevo
                heappush(cola, (nuevo, vecino))
    return mejor


def en_juego(camino):
    return any(abs(x) < 2900 and abs(z+115) < 2900 for x,z in camino)


def obra_local(camino):
    return any((-551 < x < -229 and -611 < z < -154) or
               (-570 < x < 1160 and 441 < z < 543) for x,z in camino)


def pasarela_94(camino, carreteras):
    """Retornos a ambos lados de la luz principal de la Diagonal 92."""
    puntos = [camino[0]]
    for a,b in zip(camino,camino[1:]):
        n = ceil(dist(a,b)/2.6)
        cortes = {i/n for i in range(1,n+1)}
        if a[0] < -469 and b[0] > -405:
            cortes.update((x-a[0])/(b[0]-a[0]) for x in (-469,-405))
        puntos.extend(punto(a,b,t) for t in sorted(cortes))
    acumulada = [0]
    for a,b in zip(puntos,puntos[1:]):
        acumulada.append(acumulada[-1]+dist(a,b))
    i = min(range(len(puntos)),key=lambda i:dist(puntos[i],(-469,-226.31)))
    j = min(range(len(puntos)),key=lambda i:dist(puntos[i],(-405,-224.69)))
    t0,t1 = acumulada[i],acumulada[j]
    alturas,pilares,ultimo = [],[],-inf
    for k,(p,d) in enumerate(zip(puntos,acumulada)):
        f = min(1,d/t0,(acumulada[-1]-d)/(acumulada[-1]-t1))
        factor = f*f*(3-2*f)
        alturas.append([*p,round(factor,3)])
        if 0<k<len(puntos)-1 and factor>.41 and d-ultimo>15:
            vecinas = carreteras[next(celdas(p,p))]
            if all(distancia_eje(p,a,b)>ancho+1.1 for a,b,ancho,_,_ in vecinas):
                pilares.append(k)
                ultimo = d
    referencias = [[round(x,2),round(z,2)] for x,z in (puntos[i],puntos[j],punto(puntos[i],puntos[j],.5))]
    return ['Calle 94 · deprimido',False,referencias,[['footway',2.85,alturas,pilares]]]


def extraer(osm, previas=None):
    ampliar = previas is not None
    carreteras = defaultdict(list)
    cauces_y_trenes = defaultdict(list)
    cubiertos = set()
    if ampliar:
        for _,_,_,piezas in previas:
            for _,_,puntos,_ in piezas:
                cubiertos.update((round(x,3),round(z,3)) for x,z,_ in puntos)
    rutas = []
    for tags, puntos in osm:
        via = tags.get('highway', '')
        clase = via.removesuffix('_link')
        if clase in VEHICULARES:
            carriles = numero(tags.get('lanes'), 2 if tags.get('oneway') == 'yes' else 3)
            ancho = numero(tags.get('width'), carriles*3.35)/2+.65
            for a,b in zip(puntos,puntos[1:]):
                if a == b:
                    continue
                tramo = (a,b,ancho,clase in MAYORES,tags)
                for celda in celdas(a,b,ancho+2):
                    carreteras[celda].append(tramo)
        if ampliar and tags.get('tunnel') != 'yes' and tags.get('bridge') in (None,'no'):
            agua = tags.get('waterway') in ('stream','river','canal','ditch')
            tren = tags.get('railway') in ('rail','light_rail','narrow_gauge')
            if agua or tren:
                ancho = numero(tags.get('width'),2.4 if tren else 1.8)
                alto = 6.25 if tren else .95
                nombre = tags.get('name') or ('Corredor férreo' if tren else 'Paso sobre cauce')
                for a,b in zip(puntos,puntos[1:]):
                    if a == b:
                        continue
                    for celda in celdas(a,b,ancho+1):
                        cauces_y_trenes[celda].append((a,b,ancho,alto,nombre))
        tipos = PEATONALES_ADICIONALES if ampliar else PEATONALES
        if via not in tipos or tags.get('access') in ('no','private') or tags.get('indoor') == 'yes' or tags.get('covered') == 'yes':
            continue
        elevado = tags.get('bridge') in ('yes','viaduct')
        if elevado or via == 'steps' or tags.get('ramp') == 'yes':
            camino = [tuple(p) for i,p in enumerate(puntos) if not i or p != puntos[i-1]]
            if len(camino) >= 2 and (not ampliar or (en_juego(camino) and not obra_local(camino) and
                    any((round(x,3),round(z,3)) not in cubiertos for x,z in camino))):
                rutas.append((tags,camino,elevado))
    indices = defaultdict(set)
    for i,(_,camino,_) in enumerate(rutas):
        for p in camino:
            indices[p].add(i)

    bases = {}
    for i,(tags,camino,elevado) in enumerate(rutas):
        especial = (camino[0], camino[-1]) in (CALLE94, CALLE94[::-1])
        if especial:
            bases[i] = (True, [])
            continue
        acera = tags.get('footway') == 'sidewalk'
        if not elevado or acera and not ampliar or tags.get('highway') == 'steps' or numero(tags.get('layer'),1) < 1:
            continue
        cruces = []
        vial_corto = ampliar and (acera or tags.get('footway') == 'crossing' or sum(dist(a,b) for a,b in zip(camino,camino[1:])) < 18)
        sobre_túnel = True
        for j,(a,b) in enumerate(zip(camino,camino[1:])):
            for c,d,ancho,mayor,via in (r for celda in celdas(a,b) for r in carreteras[celda]):
                if vial_corto or (not mayor and (not ampliar or via.get('highway') in ('service','living_street'))) or (via.get('bridge','no') != 'no' and numero(via.get('layer'),1) >= numero(tags.get('layer'),1)):
                    continue
                interseccion = cruce(a,b,c,d)
                if interseccion:
                    t,seno = interseccion
                    sobre_túnel &= via.get('tunnel') == 'yes'
                    cruces.append((j,t,punto(a,b,t),(ancho+.6)/seno,via.get('name',via.get('ref','')),5.72))
            for c,d,ancho,alto,nombre in (r for celda in celdas(a,b) for r in cauces_y_trenes[celda]):
                interseccion = cruce(a,b,c,d)
                if interseccion:
                    t,seno = interseccion
                    sobre_túnel = False
                    cruces.append((j,t,punto(a,b,t),ancho/seno,nombre,alto))
        if cruces:
            bases[i] = (sobre_túnel, list(dict.fromkeys(cruces)))

    visitados = set()
    salida = []
    for inicio,(especial,_) in bases.items():
        if inicio in visitados:
            continue
        conjunto, pendientes = {inicio}, [inicio]
        while pendientes:
            i = pendientes.pop()
            if especial:
                continue
            for p in rutas[i][1]:
                for j in indices[p]-conjunto:
                    tags,camino,elevado = rutas[j]
                    if j in visitados or bases.get(j,(False,))[0] or tags.get('footway') == 'sidewalk':
                        continue
                    if not elevado and (p not in (camino[0],camino[-1]) or sum(dist(a,b) for a,b in zip(camino,camino[1:])) > 85):
                        continue
                    conjunto.add(j)
                    pendientes.append(j)
        visitados |= conjunto

        red = defaultdict(list)
        piso_alto, referencias, nombres, muestreadas = {}, {}, Counter(), []
        for i in sorted(conjunto):
            tags, camino, _ = rutas[i]
            anchos = {'steps':2.35, 'footway':2.85, 'cycleway':3.45, 'path':1.75, 'pedestrian':3.1}
            categoria = tags['highway']
            tipo = categoria if categoria in PEATONALES else 'footway'
            w = min(7,max(1.45,numero(tags.get('width'),1.75 if tags.get('footway') == 'sidewalk' else anchos[categoria])))
            cruces = bases.get(i,(False,[]))[1]
            muestras = [camino[0]]
            for j,(a,b) in enumerate(zip(camino,camino[1:])):
                largo = dist(a,b)
                cortes = ceil(largo/3.2)
                puntos = {k/cortes: punto(a,b,k/cortes) for k in range(1,cortes)}
                for segmento,t,p,radio,nombre,cota in cruces:
                    if segmento != j:
                        continue
                    referencias[p] = max(cota,referencias.get(p,0))
                    if nombre:
                        nombres[nombre] += 1
                    # Distancia del centro de la vía al extremo de su sección.
                    piso_alto[p] = min(piso_alto.get(p,inf), -radio)
                    if 0 < t < 1:
                        puntos[t] = p
                muestras.extend(p for _,p in sorted(puntos.items()))
                muestras.append(b)
            for a,b in zip(muestras,muestras[1:]):
                largo = dist(a,b)
                if largo > .00001:
                    if (b,largo) not in red[a]:
                        red[a].append((b,largo))
                        red[b].append((a,largo))
            muestreadas.append((tipo,w,[p for i,p in enumerate(muestras) if not i or dist(p,muestras[i-1])>.00001]))
        if especial:
            camino = rutas[inicio][1]
            if (camino[0],camino[-1]) in (CALLE94,CALLE94[::-1]):
                salida.append(pasarela_94(camino,carreteras))
                continue
            # Los demás cruces sobre túnel se apoyan en la superficie peatonal.
            nombre = 'Paso sobre túnel'
            salida.append([nombre,True,[],[[tipo,w,[[*p,0] for p in puntos],[]] for tipo,w,puntos in muestreadas]])
            continue
        if ampliar:
            entradas = {p:0 for p,vecinos in red.items() if len(vecinos)==1}
            desde_entrada = distancias(red,entradas)
            # Un tablero de quebrada a veces solo tiene unos metros de largo.
            # Reservar en ambos lados la transición hasta el sendero existente.
            margen = max(.4,min(referencias.values())*.7)
            piso_alto = {p:max(r,margen-desde_entrada.get(p,inf)) for p,r in piso_alto.items()}
            desde_via = distancias(red,piso_alto)
        else:
            desde_via = distancias(red,piso_alto)
            entradas = {p:0 for p,vecinos in red.items() if len(vecinos)==1 and desde_via.get(p,inf)>1.2}
            desde_entrada = distancias(red,entradas)
        piezas = []
        for tipo,w,puntos in muestreadas:
            muestras, pilares, ultimo = [], [], -inf
            recorrido = 0
            for j,p in enumerate(puntos):
                if j:
                    recorrido += dist(p,puntos[j-1])
                cerca = max(0,desde_via.get(p,0))
                acceso = desde_entrada.get(p,inf)
                factor = 0 if ampliar and acceso==0 else acceso/(acceso+cerca) if acceso < inf and cerca > 0 else 1
                muestras.append([*p,round(factor,3)])
                if recorrido-ultimo < 19 or not 0<j<len(puntos)-1 or factor < .42:
                    continue
                vecinas = carreteras[next(celdas(p,p))]
                if all(distancia_eje(p,a,b)>ancho+1.05 for a,b,ancho,_,_ in vecinas):
                    pilares.append(j)
                    ultimo = recorrido
            piezas.append([tipo,w,muestras,pilares])
        nombre = nombres.most_common(1)[0][0] if nombres else 'Pasarela'
        cotas = [[round(x,2),round(z,2),*([referencias[x,z]] if ampliar else [])] for x,z in sorted(referencias)]
        salida.append([nombre,False,cotas,piezas])
    return salida


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('osm', type=Path, nargs='?', default=ROOT/'../../work/city/osm.json')
    parser.add_argument('--salida', type=Path, default=ROOT/'dist/pasarelasDatos.js')
    args = parser.parse_args()
    vias,_ = json.loads(args.osm.read_text())
    resultado = extraer(vias)
    if not any(esp for _,esp,_,_ in resultado):
        raise ValueError('Falta el eje OSM del deprimido de la Calle 94')
    resultado += extraer(vias,resultado)
    for _,_,_,piezas in resultado:
        for _,_,puntos,_ in piezas:
            for p in puntos:
                p[0],p[1] = round(p[0],3),round(p[1],3)
    contenido = ',\n'.join(json.dumps(p,separators=(',',':'),ensure_ascii=False) for p in resultado)
    metodos = '''
export function cotaPasarela(referencias,altura){
 return Math.max(...referencias.map(([x,z,despeje=5.72])=>altura(x,z)+despeje))
}
export function accesoPasarela(referencias){
 return referencias.length&&referencias.every(([, ,despeje])=>despeje<2)?.165:.32
}
'''
    args.salida.write_text('// Generado por source/pasarelas.py a partir de ejes OSM.\n'
        "import {pasarelasAdicionales} from './crucesEspecialesDatos.js'\n"
        'export const datosPasarelas=[\n'+contenido+'\n,...pasarelasAdicionales]\n'+metodos)
    print(f'{len(resultado)} pasarelas, {sum(len(p) for _,_,_,p in resultado)} tramos')


if __name__ == '__main__':
    main()
