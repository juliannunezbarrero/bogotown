"""Puntos en metros del arbolado con posición, altura y especie registradas por el JBB.
Uso: python3 source/arbolado.py CACHE [DESTINO]
Sin DESTINO solo crea CACHE/arbolado.json. Para reconstruir el juego, ejecutar
después de ciudad.py y comercio.py con DESTINO=dist/ciudad (numpy, shapely).
Luego ejecutar perfiles_arbolado.py CACHE/arbolado.json para añadir los perfiles.
La selección no sustituye el núcleo manual ni el Parque de la 93.
"""
import collections, datetime, gzip, hashlib, json, math, subprocess, sys, urllib.parse
from pathlib import Path

URL='https://geoportal.jbb.gov.co/agc/rest/services/IDECA/CensoArbol/FeatureServer/0/query'
def ll(x,z):
    d=.889**2+.4579**2
    return [round(-74.0526848+(.889*x-.4579*z)/(110954*d),9),round(4.6771797+(-.4579*x-.889*z)/(110585*d),9)]
def xy(lon,lat,*_):
    a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
    return round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)
limites=[ll(x,z) for x,z in [(-2900,-3015),(-2900,2785),(2900,2785),(2900,-3015),(-2900,-3015)]]
def consulta(raiz,**params):
    forma=json.dumps({'rings':[limites],'spatialReference':{'wkid':4326}},separators=(',',':'))
    peticion=dict(geometry=forma,geometryType='esriGeometryPolygon',inSR=4326,spatialRel='esriSpatialRelIntersects',where='1=1',f='json',**params)
    url=URL+'?'+urllib.parse.urlencode(peticion)
    f=raiz/(hashlib.sha256(url.encode()).hexdigest()[:18]+'.json.gz')
    if f.exists():
        with gzip.open(f,'rt',encoding='utf-8') as g:return json.load(g)
    contenido=subprocess.check_output(['curl','-sfLS','--compressed','--max-time','65',url])
    data=json.loads(contenido)
    if 'error' in data:raise RuntimeError(data['error'])
    f.write_bytes(gzip.compress(contenido,compresslevel=4,mtime=0))
    return data
def descargar(raiz):
    directorio=raiz/'jbb'
    directorio.mkdir(exist_ok=True,parents=True)
    total=consulta(directorio,returnCountOnly='true')['count']
    print(total,'registros en el área',flush=True)
    # ArcGIS puede aplicar el filtro espacial después de paginar. La capa
    # permite 1 500 000 filas, de modo que se solicita el polígono completo.
    data=consulta(directorio,returnGeometry='true',outSR=4326,geometryPrecision=7,
                  outFields='OBJECTID,Nombre_Esp,Altura_Total,Fecha_Actualizacion')
    datos=data['features']
    print('recibidos',len(datos),flush=True)
    if len(datos)!=total or len({f['attributes']['OBJECTID'] for f in datos})!=total:
        raise ValueError('Inventario incompleto o con duplicados')
    return datos
if __name__=='__main__':
    raiz=Path(sys.argv[1])
    datos=descargar(raiz)
    registros=[];años=[];control=collections.Counter()
    for f in datos:
        g=f.get('geometry') or {}
        if g.get('x') is None or g.get('y') is None:
            control['sin geometría']+=1
            continue
        x,z=xy(g['x'],g['y'])
        a=f['attributes']
        h=a['Altura_Total']
        nombre=(a.get('Nombre_Esp') or '').strip()
        if not (abs(x)<=2900.02 and abs(z+115)<=2900.02):
            control['fuera']+=1
            continue
        if not h or not math.isfinite(h) or not 0<h<=65:
            control['altura inválida']+=1
            continue
        if not nombre:control['sin nombre']+=1
        registros.append([x,z,round(h,2),nombre])
        if a.get('Fecha_Actualizacion'):
            años.append(datetime.datetime.fromtimestamp(int(a['Fecha_Actualizacion'])/1000,datetime.timezone.utc).year)
    (raiz/'arbolado.json').write_text(json.dumps(registros,separators=(',',':'),ensure_ascii=False))
    print('válidos',len(registros),'incidencias',control)
    print('celdas',len({(math.floor((x+128)/256),math.floor((z+243)/256)) for x,z,h,n in registros}))
    print('especies',len({n for x,z,h,n in registros}),collections.Counter(n for x,z,h,n in registros).most_common(20))
    print('años',sorted(collections.Counter(años).items()))
    print('alturas',collections.Counter('arbusto' if h<3 else 'bajo' if h<6 else 'medio' if h<14 else 'alto' for x,z,h,n in registros))

# El código 0–2 identifica la población de relleno. El resto identifica el
# hábito del individuo censado. La altura del censo se conserva en el JSON.
def forma(h,nombre):
    n=nombre.lower()
    if h<3:return 8
    if 'palma' in n or 'palmiche' in n:return 6
    if any(t in n for t in ('ciprés','pino','araucaria','conífera')):return 7
    if any(t in n for t in ('eucalipto','urapán','sauce','chopo','álamo')):return 4
    if any(t in n for t in ('caucho','roble','guayacan','acacia','flamboyan','nogal')):return 5
    return 3

def seleccionar(raiz,destino,registros):
    import numpy as np
    import shapely as sh
    celdas=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
    datos={};candidatos=[];vias=[];ancho=[];edificios=[];agua=[]
    for file in sorted(celdas.glob('*_*.bin')):
        i,j=map(int,file.stem.split('_'))
        d=json.loads(gzip.decompress(file.read_bytes()))
        datos[i,j]=d
        for w,_,_,r,*otros in d[0]:
            vias.append(sh.LineString(r));ancho.append(w/10)
        for _,_,_,r,_ in d[1]:edificios.append(sh.Polygon(r))
        for k,r in d[2]:
            if k in (3,4):agua.append(sh.Polygon(r))
            if k>5:
                vias.append(sh.LineString(r));ancho.append([8.7,11.8,24.5,13.2,33.2][k-6])
        for a in d[3]:
            if a[3]<3:candidatos.append(a)
        d[3]=[]
    medidos=[]
    for x,z,h,n in registros:
        if h<1.35 or (-126<x<133 and -264<z<29):continue
        if 361<x<550 and -231<z<-119:continue
        medidos.append([round(x*10),round(z*10),min(28,round(h*2)*.5),forma(h,n)])
    # El filtrado ocurre tras redondear a decímetros para que las posiciones
    # transmitidas sean las que se verifican, incluidas las de celdas vecinas.
    todo=medidos+candidatos
    pts=sh.points([[x,z] for x,z,_,_ in todo])
    altura=np.array([h for _,_,h,_ in todo])
    radio=np.clip(altura*.21,1.4,5.5)
    ev=sh.STRtree(vias)
    col=np.zeros(len(pts),dtype=bool)
    i,j=ev.query(pts,predicate='dwithin',distance=116)
    dist=sh.distance(pts[i],ev.geometries[j])-np.array(ancho)[j]
    col[i[dist<radio[i]+1.8]]=True
    pe=sh.STRtree(edificios+agua)
    col[pe.query(pts,predicate='dwithin',distance=radio+3.5)[0]]=True
    # Priorizar los ejemplares altos cuando el plan de plantación equivale
    # a un seto o bosque muy denso. Los más pequeños conservan su escala.
    cuadricula=collections.defaultdict(list)
    conteos=collections.Counter()
    def cercano(x,z,r):
        i=x//100;j=z//100;k=math.ceil(r/100)
        return any((x-a)**2+(z-b)**2<r*r for u in range(i-k,i+k+1) for v in range(j-k,j+k+1) for a,b in cuadricula.get((u,v),()))
    def insertar(idx,censo):
        x,z,h,t=todo[idx]
        i=max(-11,min(11,(x+1280)//2560))
        j=max(-11,min(11,(z+2430)//2560))
        if not censo and (3610<x<5500 and -2310<z<-1190 or -1260<x<1330 and -2640<z<290):
            datos[i,j][3].append([x,z,h,t]);return
        if col[idx]:
            conteos['conflictos' if censo else 'conflictos sintéticos']+=1;return
        if censo:
            if cercano(x,z,min(36,max(15,13+h*1.3))):return
            if len(datos[i,j][3])>=294:return
            cuadricula[x//100,z//100].append((x,z))
        elif cercano(x,z,131):return
        datos[i,j][3].append([x,z,int(h) if h==int(h) else h,t])
    for i in sorted(range(len(medidos)),key=lambda i:-medidos[i][2]):insertar(i,True)
    for i in range(len(medidos),len(todo)):insertar(i,False)
    sizes=0
    destino.mkdir(exist_ok=True,parents=True)
    for (i,j),d in datos.items():
        for x,z,h,t in d[3]:conteos[t]+=1
        f=destino/f'{i}_{j}.bin'
        contenido=gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0)
        sizes+=len(contenido)
        f.write_bytes(contenido)
    print('totales',conteos,'bytes',sizes)
    print('JBB',sum(conteos[k] for k in range(3,9)),'otras',sum(conteos[k] for k in range(3)))
    print('máximo por celda',max(len(d[3]) for d in datos.values()))

if __name__=='__main__' and len(sys.argv)>2:
    seleccionar(raiz,Path(sys.argv[2]),registros)
