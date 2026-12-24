"""Genera el inventario de pasos viales y sus excavaciones desde OSM proyectado.

Uso: python3 source/desniveles.py ../../work/city/osm.json

(rampas_deprimidos, rellenos del MDT y de nuevo rampas_deprimidos con la
rasante absoluta sobre el terreno rellenado).
"""
import argparse
import gzip
import json
import math
from collections import defaultdict
from pathlib import Path

from shapely import STRtree, union_all
from shapely.geometry import LineString, Point, box
from shapely.ops import substring

RAIZ = Path(__file__).resolve().parents[1]
JUGABLE = box(-2900, -3015, 2900, 2785)
# En orden de marcha: vía enterrada, acceso anterior, acceso posterior,
# longitud de los dos accesos, profundidad estimada, ancho por calzada.
# La cota de la 72 proviene del comunicado de apertura de la Alcaldía.
OBRAS = {
    'Calle 100 · Avenida Carrera 9': [
        (2610, 18372, 16279, 62, 62, 5.2, 5.18),
        (5097, 22760, 18373, 62, 62, 5.2, 5.18),
    ],
    'Calle 72 · Avenida Caracas': [
        (21733, 32154, 32144, 68, 64, 5.5, 3.60),
        (28132, 32143, 32155, 65, 70, 5.5, 3.60),
    ],
    'NQS · Calle 92': [(5279, 960, 961, 61, 54, 4.9, 2.38)],
    'Avenida Carrera 6 · El Refugio': [
        (2705, 13320, 2690, 47, 54, 4.9, 3.60),
        (10428, 13322, 2731, 51, 42, 4.9, 3.60),
    ],
    'TransMilenio · NQS y Calle 80': [
        (1939, 6506, 6505, 46, 29, 4.8, 2.10),
        (1940, 18450, 5339, 27, 47, 4.8, 3.60),
        (1941, 11038, 18451, 47, 26, 4.8, 3.60),
        (2171, 6503, 6504, 35, 46, 4.8, 2.10),
    ],
    'TransMilenio · Héroes': [
        (5427, 35953, 6517, 56, 45, 4.8, 2.10),
        (6282, 35687, 35954, 45, 57, 4.8, 2.10),
    ],
    'Calle 80 · Paso mixto de Héroes': [(1942, 31072, 6516, 58, 59, 4.8, 3.60)],
}
# Se representan los trazados históricos del puente de la Séptima y sus
# dos orejas. Las calzadas locales 264, 5152 y 39035 siguen en superficie.
PUENTE_HISTORICO = {262, 263, 5082, 36453, 36454, 36471}
ESTACIONAMIENTOS = {2005, 13609, 13611, 15656, 15657, 19360, 19621, 19719, 19720,
                   22652, 28816, 34498, 34870, 34871, 34872, 35533}
VEHICULARES = set('motorway trunk primary secondary tertiary residential unclassified living_street service busway'.split())


def celdas(linea):
    a, b, c, d = linea.bounds
    for i in range(math.floor((a+128)/256), math.floor((c+128)/256)+1):
        for j in range(math.floor((b+243)/256), math.floor((d+243)/256)+1):
            if -11 <= i <= 11 and -11 <= j <= 11:
                yield f'{i}_{j}'


def borde_celda(id):
    i, j = map(int, id.split('_'))
    x, z = i*256-128, j*256-243
    return x, z, x+256, z+256


def partes(geometria, tipo):
    if geometria.is_empty:
        return
    if geometria.geom_type == tipo:
        yield geometria
    elif hasattr(geometria, 'geoms'):
        for parte in geometria.geoms:
            yield from partes(parte, tipo)


def curva(t):
    return t*t*(3-2*t)


def anotar(d, x, z):
    return [round(x, 3), round(z, 3), round(d, 3) or 0]


def muestrear(linea, largo, perfil):
    distancias = {0, largo}
    s = 0
    for a, b in zip(linea.coords, list(linea.coords)[1:]):
        salto = math.dist(a, b)
        divisiones = max(1, math.ceil(salto/2.5))
        distancias.update(s+salto*i/divisiones for i in range(divisiones))
        s += salto
    return [anotar(perfil(d/largo), *linea.interpolate(d).coords[0]) for d in sorted(distancias)]


def usar_acceso(linea, boca, tramo, antes):
    assert linea.coords[-1 if antes else 0] == boca
    largo = min(tramo, linea.length)
    return substring(linea, linea.length-largo if antes else 0, linea.length if antes else largo)


def unir_estaciones(l1, interior, l2, prof):
    entrada = muestrear(l1, l1.length, lambda t: -prof*curva(t))
    medio = muestrear(interior, interior.length, lambda t: -prof)
    salida = muestrear(l2, l2.length, lambda t: -prof*curva(1-t))
    eje = entrada[:-1]+medio+salida[1:]
    return eje, len(entrada)-1, len(entrada)+len(medio)-2


def apertura(eje, ancho, entrada, salida):
    """El corredor cubierto conserva la plataforma y las calles superiores."""
    cortes = []
    for tramo in (eje[:entrada+1], eje[salida:]):
        coords = [tuple(p[:2]) for p in tramo if p[2]<-.07]
        if len(coords)>1:
            cortes.append(LineString(coords).buffer(ancho+.12, cap_style='flat', join_style='mitre'))
    return cortes


def mascara_sector(poligono, id):
    """Máscara en tramos por fila de 0,25 m, limitada a la excavación."""
    x, z, _, _ = borde_celda(id)
    paso = 4
    corte = poligono.intersection(box(*borde_celda(id)))
    if corte.is_empty or not corte.area:
        return
    a,b,c,d=corte.bounds
    i,j,u,v=(math.floor((a-x)*paso),math.floor((b-z)*paso),math.ceil((c-x)*paso),math.ceil((d-z)*paso))
    w,h=u-i,v-j
    rayas=[]
    for k in range(h):
        y=z+(k+j+.5)/paso
        fila=corte.intersection(LineString([(a-1,y),(c+1,y)]))
        for linea in partes(fila,'LineString'):
            X,_,U,_=linea.bounds
            ini=max(0,math.ceil((X-x)*paso-i-.5))
            fin=min(w,math.ceil((U-x)*paso-i-.5))
            if fin>ini:
                rayas.extend((k*w+ini,fin-ini))
    return [x+i/paso,z+j/paso,w,h,rayas]


def clave(via):
    w,k,n,p,s,*_=via
    x,z=p[0]
    X,Z=p[-1]
    return f'{w}/{k}/{n}/{x},{z},{X},{Z}'


def tableros():
    datos=(RAIZ/'dist'/'tableros.js').read_text().split('export const tableros=',1)[1]
    return json.loads(datos)


def conexiones_septima(vias):
    """Recupera en la red los dos recorridos retirados de OSM por el cierre."""
    celdas_historicas=defaultdict(list)
    for _,nombre,carriles,ancho,_,bus,_,puntos,_ in tableros():
        if nombre!='Avenida Calle 100' or bus or not any(x>1300 for x,_,_ in puntos):
            continue
        assert carriles==1
        eje=[(x,z) for x,z,_ in puntos]
        if eje[0][0]<eje[-1][0]:
            # Bifurcación en la vía de servicio de la 100 y empalme con la
            # calzada oriental de la Séptima. La losa empieza entre ambos.
            eje.insert(0,tuple(vias[31593][1][0]))
            eje.append(tuple(vias[263][1][-1]))
        linea=LineString(eje)
        for id in celdas(linea):
            for parte in partes(linea.intersection(box(*borde_celda(id))),'LineString'):
                puntos=[]
                coords=list(parte.coords)
                if linea.project(Point(coords[0]))>linea.project(Point(coords[-1])):
                    coords.reverse()
                for x,z in coords:
                    punto=[round(x*10),round(z*10)]
                    if not puntos or puntos[-1]!=punto:
                        puntos.append(punto)
                if len(puntos)>=2:
                    celdas_historicas[id].append([round(ancho*100),2,nombre,puntos,1,None,2])
    return celdas_historicas


def jardines_huerfanos(id,bordes,cortes,jardines):
    x,z,_,_=borde_celda(id)
    segmentos=[]
    for i,linea in enumerate(bordes):
        cortados=set(cortes.get(i,()))
        for j,(a,b) in enumerate(zip(linea,linea[1:]),1):
            if j in cortados:
                continue
            ax,az=a[0]*.1,a[1]*.1
            dx,dz=(b[0]-a[0])*.1,(b[1]-a[1])*.1
            largo=math.hypot(dx,dz)
            if largo:
                segmentos.append((ax,az,dx/largo,dz/largo,largo))
    def coincide(X,Z,U,V,s):
        ax,az,u,v,largo=s
        dx,dz=X-ax,Z-az
        ex,ez=U-ax,V-az
        return (0<=dx*u+dz*v<=largo and abs(dz*u-dx*v-2.68)<=.008
                and 0<=ex*u+ez*v<=largo and abs(ez*u-ex*v-2.68)<=.008)
    huerfanos=[]
    for i,(a,b,dx,dz,_,_) in enumerate(jardines):
        X,Z=x+128+a*.01,z+128+b*.01
        if not any(coincide(X,Z,X+dx*.01,Z+dz*.01,s) for s in segmentos):
            huerfanos.append(i)
    return huerfanos


def sectorizar(vias, lineas, reemplazos):
    """Casa ejes originales con las teselas existentes, incluso en celdas parcheadas."""
    ids = defaultdict(list)
    for i in reemplazos:
        for id in celdas(lineas[i]):
            ids[id].append(i)
    cambios = {}
    bordillos = {}
    contabilizados = defaultdict(int)
    for id, candidatos in sorted(ids.items()):
        ruta = RAIZ/'dist'/'ciudad'/f'{id}.bin'
        if not ruta.is_file():
            continue
        sector=json.loads(gzip.decompress(ruta.read_bytes()))
        datos,bordes=sector[0],sector[4]
        ajustes = {}
        suelos, elevados = [], []
        for via in datos:
            w,k,n,p,s,*_=via
            eje = LineString([(x/10,z/10) for x,z in p])
            if eje.length<.2:
                continue
            muestra=[eje.interpolate(t, normalized=True) for t in (0,.2,.45,.7,1)]
            for i in candidatos:
                tags = vias[i][0]
                via_osm = tags.get('name') or ('Conector' if '_link' in tags['highway'] else 'Vía de servicio')
                if n!=via_osm and not (n=='Vía local' and not tags.get('name')):
                    continue
                if not all(lineas[i].distance(q)<.53 for q in muestra):
                    continue
                ajustes[clave(via)] = reemplazos[i]
                contabilizados[i]+=1
                break
            if abs(ajustes.get(clave(via),0))>=2:
                elevados.append(eje.buffer(w*.01+1.5,quad_segs=3))
            else:
                suelos.append(eje.buffer(w*.01+.36,quad_segs=3))
        if ajustes:
            cambios[id]=ajustes
        if elevados:
            falso=union_all(elevados).difference(union_all(suelos))
            ajustes_borde={}
            for k, borde in enumerate(bordes):
                s=[]
                for j,(a,b) in enumerate(zip(borde,borde[1:]),1):
                    medio=Point((a[0]+b[0])*.05,(a[1]+b[1])*.05)
                    if falso.covers(medio):
                        s.append(j)
                if s:
                    ajustes_borde[k]=s
            if ajustes_borde:
                jardines=sector[8] if len(sector)>8 else []
                bordillos[id]=[ajustes_borde,jardines_huerfanos(id,bordes,ajustes_borde,jardines)]
    return cambios, bordillos, contabilizados


def generar(archivo):
    from cruces_especiales import SUBTERRANEOS

    vias, _=json.loads(archivo.read_text())
    lineas=[LineString(eje) if len(eje)>1 else Point(eje[0]) for _,eje in vias]
    bajos=[]
    huecos=defaultdict(list)
    reemplazos={}
    for grupo, ramales in OBRAS.items():
        corredores=[]
        for idx, inicio, fin, l, r, prof, ancho in ramales:
            tags=vias[idx][0]
            assert tags.get('tunnel')=='yes' and tags.get('layer')=='-1', idx
            eje=lineas[idx]
            antes=usar_acceso(lineas[inicio],eje.coords[0],l,True)
            despues=usar_acceso(lineas[fin],eje.coords[-1],r,False)
            puntos,a,b=unir_estaciones(antes,eje,despues,prof)
            excavaciones=apertura(puntos,ancho,a,b)
            for p in excavaciones:
                for id in celdas(p):
                    huecos[id].append(p)
            buses=tags.get('name')=='TransMilenio'
            cerrado=tags['highway']=='construction'
            corredor=[ancho,int(tags.get('lanes','1')),buses,a,b,puntos]
            if cerrado:
                corredor.append(True)
                reemplazos[idx]=reemplazos[inicio]=reemplazos[fin]=3
            elif not buses:
                reemplazos[idx]=-2
                reemplazos[inicio]=reemplazos[fin]=-1
            corredores.append(corredor)
        bajos.append([grupo, corredores])
    ejes_peatonales=(RAIZ/'dist'/'crucesEspecialesDatos.js').read_text().split('export const ejesPeatonales=',1)[1]
    ejes_peatonales={int(id):LineString(eje) for id,eje in json.loads(ejes_peatonales).items()}
    for grupo,(idx,inicio,fin,l,r,prof,ancho) in SUBTERRANEOS.items():
        eje=ejes_peatonales[idx]
        antes=usar_acceso(ejes_peatonales[inicio],eje.coords[0],l,True)
        despues=usar_acceso(ejes_peatonales[fin],eje.coords[-1],r,False)
        puntos,a,b=unir_estaciones(antes,eje,despues,prof)
        for p in apertura(puntos,ancho,a,b):
            for id in celdas(p):
                huecos[id].append(p)
        bajos.append([grupo, [[ancho,0,False,a,b,puntos,False,True]]])
    for i,(t,eje) in enumerate(vias):
        h=t.get('highway','').removesuffix('_link')
        if i in ESTACIONAMIENTOS:
            reemplazos[i]=3
        if i in PUENTE_HISTORICO:
            reemplazos[i]=2
        if h not in VEHICULARES or t.get('bridge') not in {'yes','viaduct'}:
            continue
        if t.get('access') in ('no','private') and t.get('name')!='TransMilenio':
            continue
        if lineas[i].length>=8 and any(abs(x)<2900 and abs(z+115)<2900 for x,z in eje):
            reemplazos[i]=2
    cambios, bordillos, recuento=sectorizar(vias,lineas,reemplazos)
    cortes={id:mascara_sector(union_all(poligonos),id) for id,poligonos in sorted(huecos.items())}
    contenido='// Generado por source/desniveles.py. Metros en el sistema del juego.\n'
    for nombre,datos in [('pasosInferiores',bajos),('nivelesCiudad',cambios),('bordillosCiudad',bordillos),
                         ('excavacionesCiudad',cortes),('ejesHistoricos',conexiones_septima(vias))]:
        contenido+=f'export const {nombre}='+json.dumps(datos,ensure_ascii=False,separators=(',',':'))+'\n'
    (RAIZ/'dist'/'desnivelesDatos.js').write_text(contenido)
    print('Bajos:',sum(len(q) for _,q in bajos),'sectores con excavación:',len(cortes))
    print('Ejes de ciudad corregidos:',sum(len(q) for q in cambios.values()),'sectores:',len(cambios))
    print('Sin eje en teselas:',[(i,vias[i][0].get('name','')) for i in reemplazos if not recuento[i]])


def inventario(archivo):
    vias,_=json.loads(archivo.read_text())
    reconstruidos={idx:nombre for nombre,ramales in OBRAS.items() for idx,*_ in ramales}
    tableros_viales=STRtree([LineString([(x,z) for x,z,_ in fila[7]]) for fila in tableros()])
    cruces=[(i,t,LineString(eje)) for i,(t,eje) in enumerate(vias) if len(eje)>1 and (
        t.get('highway','').removesuffix('_link') in VEHICULARES-{'service'} or t.get('name')=='TransMilenio'
        or t.get('waterway') in {'river','stream','ditch','canal'} or t.get('railway') in {'rail','subway'})]
    indice=STRtree([linea for _,_,linea in cruces])
    for i,(t,eje) in enumerate(vias):
        h=t.get('highway','').removesuffix('_link')
        if h not in VEHICULARES|{'construction'} or len(eje)<2:
            continue
        puente=t.get('bridge') in ('yes','viaduct')
        tunel=t.get('tunnel')=='yes' or t.get('layer')=='-1'
        linea=LineString(eje)
        if not (puente or tunel) or not linea.intersects(JUGABLE):
            continue
        if i in reconstruidos:
            estado=reconstruidos[i]+(' · cerrado' if h=='construction' else '')
        elif i in PUENTE_HISTORICO:
            estado='Calle 100 · Séptima histórica'
        elif h=='construction':
            estado='extracto en obra o con cierre'
        elif i in ESTACIONAMIENTOS:
            estado='acceso a estacionamiento'
        elif t.get('access')=='private':
            estado='acceso restringido o pequeño'
        elif tunel and linea.within(box(-540,-611,-236,-168)):
            estado='Calle 94 · ramales existentes'
        elif puente:
            if linea.length<8 or t.get('access') in ('private','no') and t.get('name')!='TransMilenio':
                estado='acceso restringido o pequeño'
            elif len(tableros_viales.query(linea.interpolate(.5,normalized=True),predicate='dwithin',distance=.65)):
                estado='tablero existente'
            else:
                estado='tablero sin correspondencia'
        else:
            estado='por clasificar'
        x,z=linea.interpolate(.5,normalized=True).coords[0]
        otro_nivel=set()
        capa=int(t.get('layer',1 if puente else -1))
        for j in indice.query(linea,predicate='crosses'):
            k,t2,otra=cruces[j]
            capa2=int(t2.get('layer',1 if t2.get('bridge')=='yes' else -1 if t2.get('tunnel')=='yes' else 0))
            if k==i or puente and capa2>=max(1,capa) or tunel and capa2<=capa:
                continue
            nombre=t2.get('name') or t2.get('waterway') or t2.get('railway') or 'Conector'
            otro_nivel.add(nombre)
        print(f'{i}\t{"puente" if puente else "inferior"}\t{t.get("name","")}\t{h}\t{round(x)},{round(z)}\t{round(linea.length)}\t{estado}\t{", ".join(sorted(otro_nivel))}')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('extracto', type=Path)
    parser.add_argument('--inventario',action='store_true',help='Enumera ejes y clasificación sin regenerar las teselas.')
    args=parser.parse_args()
    (inventario if args.inventario else generar)(args.extracto)
