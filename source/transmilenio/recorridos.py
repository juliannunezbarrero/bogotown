"""Genera dist/recorridosTM.js: recorridos troncales continuos y paradas por vagón.

Uso: recorridos.py carpeta-de-datos   (referencia.json, osm/ y gtfs/; ver CONTRATO.md)
Python con shapely y numpy. Los recorridos son pares reales del GTFS, trazados
sobre el grafo dirigido de vías exclusivas de OSM. La planta sale de
dist/plantaTM.js: si cambia, hay que volver a correr este guion.
"""
import csv,io,json,re,sys,zipfile
from collections import Counter,defaultdict
from heapq import heappop,heappush
from math import acos,atan2,cos,degrees,dist,hypot,sin
from pathlib import Path
import numpy as np
import shapely
from shapely import STRtree,union_all
from shapely.geometry import LineString,Point,Polygon
from inventario import cobertura

ROOT=Path(__file__).resolve().parents[2]
DATOS=Path(sys.argv[1] if len(sys.argv)>1 else Path.home()/'bogotown-tm-datos')
MEDIO=1.29                # medio ancho del articulado
LUZ=.19                   # aire entre el costado y el andén
LIBRE=MEDIO+.15           # eje a cualquier pieza de estación
PASO=4.22                 # eje del carril de adelantamiento junto a un bus arrimado
# Cinemática, igual en dist/marchaTM.js: el eje delantero y el trasero siguen la
# línea; MESETA es el tramo paralelo al andén y ARRIMO escala lo que tarda en llegar.
DELANTE,ATRAS,MESETA,ARRIMO=8.3,5.1,8.4,20

# ---------------------------------------------------------------- estaciones
def plantas():
    t=(ROOT/'dist/plantaTM.js').read_text()
    return json.loads(re.search(r'plantasTM=(\[.*?\n\])',t,re.S).group(1))
EST=plantas()
# Alquería trae un vagón suelto encima del carril, a 1,8 m del vagón bueno: ahí
# no cabe un bus. Se ignora por posición, no por índice.
SOBRAN=[(7005,-3802.6,12291.3,6)]
PIEZAS=[(e['id'],k,Polygon(p[1]).buffer(0)) for e in EST for k,p in enumerate(e['piezas'])]
PIEZAS=[q for q in PIEZAS if not any(q[0]==i and hypot(q[2].centroid.x-x,q[2].centroid.y-z)<r for i,x,z,r in SOBRAN)]
GEO=[g for *_,g in PIEZAS]
TP=STRtree(GEO)
JUNTO=union_all(GEO).buffer(46)
shapely.prepare(JUNTO)

# ---------------------------------------------------------------- grafo
REF=json.loads((DATOS/'referencia.json').read_text())
nodos,indice=[],{}
def nodo(p):
    p=(round(p[0],2),round(p[1],2))
    if p not in indice: indice[p]=len(nodos);nodos.append(p)
    return indice[p]
SEG=[]                    # (a,b,clase,carriles)
PAR={}                    # segmento -> su inverso en vías de doble sentido
def tramo(a,b,clase,carriles,doble):
    n=1
    l=dist(a,b)
    if JUNTO.intersects(LineString([a,b])) or l<60 and QUIEBRES.intersects(LineString([a,b])): n=max(1,int(np.ceil(l/4.5)))
    cortes=[i/n for i in range(1,n)]
    if n==1 and l>=60: cortes=[d/l for d in(4,8,12,16,20)]*bool(QUIEBRES.intersects(Point(a)))+[1-d/l for d in(20,16,12,8,4)]*bool(QUIEBRES.intersects(Point(b)))
    ps=[a]+[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in cortes]+[b]
    ids=[nodo(p) for p in ps]
    for u,v in zip(ids,ids[1:]):
        if u==v: continue
        SEG.append((u,v,clase,carriles))
        if doble: PAR[len(SEG)-1]=len(SEG);PAR[len(SEG)]=len(SEG)-1;SEG.append((v,u,clase,carriles))
CRUDO=[]
for clase,carriles,nombre,sentido,ps in REF['vias']:
    if 'Patio' in nombre: continue
    if sentido=='-1': ps=ps[::-1]
    c=int(carriles) if carriles.isdigit() else 1
    CRUDO+=[(a,b,clase,c,sentido not in('yes','1','true','-1')) for a,b in zip(ps,ps[1:])]
# Entre el Portal Américas e Islandia la troncal sigue en obra: los K63 y Z63
# van hoy por la calzada mixta de la carrera 86 y la transversal 85.
MIXTAS=[([-9411.51,11053.4],[1014450142,1078106269,642968754,1228564143,1078106263],[-9967.7,12335.03]),
        ([-9951.34,12340.61],[1078106260,1175375500,1068276125,1078106267,648647756,1155249887],None)]
def mixtas():
    import osmium
    from inventario import xy
    faltan={i for _,l,_ in MIXTAS for i in l};V={}
    class H(osmium.SimpleHandler):
        def way(self,w):
            if w.id in faltan: V[w.id]=[xy(n.lon,n.lat) for n in w.nodes]
    H().apply_file(str(DATOS/'osm/bogota.osm.pbf'),locations=True,idx='flex_mem')
    for a,l,b in MIXTAS:
        ps=[a]
        for i in l: ps+=V[i] if dist(V[i][0],ps[-1])>.05 else V[i][1:]
        if b: ps.append(b)
        CRUDO.extend((u,v,3,1,False) for u,v in zip(ps,ps[1:]))
mixtas()
def esquinas():
    """Nodos donde la vía quiebra más de 30°: ahí se parte fino para redondear."""
    en,sale=defaultdict(list),defaultdict(list);k=lambda p:(round(p[0],2),round(p[1],2))
    for a,b,_,_,doble in CRUDO:
        l=dist(a,b)
        if l<.02: continue
        u=((b[0]-a[0])/l,(b[1]-a[1])/l);sale[k(a)].append(u);en[k(b)].append(u)
        if doble: sale[k(b)].append((-u[0],-u[1]));en[k(a)].append((-u[0],-u[1]))
    return [n for n in en if any(-.3<u[0]*v[0]+u[1]*v[1]<.866 for u in en[n] for v in sale[n])]
QUIEBRES=shapely.union_all(shapely.points(esquinas())).buffer(20);shapely.prepare(QUIEBRES)
for fila in CRUDO: tramo(*fila)
P0=np.array(nodos,float);P=P0.copy()
SAL,ENT=defaultdict(list),defaultdict(list)
for i,(a,b,*_) in enumerate(SEG): SAL[a].append(i);ENT[b].append(i)
def largo(i): return dist(P[SEG[i][0]],P[SEG[i][1]])
LARGO=[largo(i) for i in range(len(SEG))]
def rumbo(i):
    a,b=P0[SEG[i][0]],P0[SEG[i][1]];return (b-a)/max(1e-9,hypot(*(b-a)))
RUMBO=[rumbo(i) for i in range(len(SEG))]
SIG=defaultdict(list)
for i,(a,b,*_) in enumerate(SEG):
    for j in SAL[b]:
        if PAR.get(i)==j: continue
        c=float(RUMBO[i]@RUMBO[j])
        if c<-.25: continue
        SIG[i].append((j,0 if c>.55 else 25))
TS=STRtree([LineString([P0[a],P0[b]]) for a,b,*_ in SEG])

# ---------------------------------------------------------------- puestos de parada
# Un puesto es un sitio donde un articulado queda frente a las puertas. Mismo
# reparto que centros() en dist/estacionTM.js, que es donde están los vanos.
class Puesto:
    __slots__=('id','est','pieza','borde','p','n','t','seg','D','lado','largo','u')
def puestos():
    r=[]
    for e in EST:
        if e['estado']: continue
        for kb,b in enumerate(e['bordes']):
            if b[0]!=2: continue
            a,c=np.array(b[1:3]),np.array(b[3:5]);L=hypot(*(c-a))
            if L<18: continue
            t=(c-a)/L;n=np.array([t[1],-t[0]]);g=Polygon(e['piezas'][b[5]][1])
            if g.contains(Point(*((a+c)/2+n*.2))): n=-n
            plataforma=e['piezas'][b[5]][0]==5
            m=max(1,int(L//30)) if plataforma else 2 if L>40 else 1
            for k in range(m):
                u=L*(k+.5)/m
                q=a+t*u;rayo=LineString([q-n*1.7,q+n*7.6]);hits={}
                for i in TS.query(rayo,predicate='intersects'):
                    f=float(RUMBO[i]@t)
                    if abs(f)<.86: continue
                    x=LineString([P0[SEG[i][0]],P0[SEG[i][1]]]).intersection(rayo)
                    hits[int(i)]=(float((np.array([x.centroid.x,x.centroid.y])-q)@n),f)
                if not hits: continue
                d0=min(h[0] for h in hits.values())
                for i,(d,f) in hits.items():
                    if d>d0+.4: continue
                    # Nada de la estación entre el borde y el carril.
                    if d>1 and any(GEO[j].intersects(LineString([q+n*.7,q+n*(d-.2)])) for j in TP.query(LineString([q+n*.7,q+n*(d-.2)]))): continue
                    w=Puesto();w.est=e['id'];w.pieza=b[5];w.borde=kb;w.p=q;w.n=n;w.seg=i;w.D=d;w.largo=L;w.u=u
                    w.t=t if f>0 else -t
                    # Derecha de la marcha: (-tz, tx). El andén queda hacia -n.
                    w.lado=1 if (-n)@np.array([-w.t[1],w.t[0]])>0 else -1
                    # El articulado solo abre por la izquierda. Las plataformas a
                    # la derecha de la marcha son de alimentadores y duales.
                    if w.lado<0: w.id=len(r);r.append(w)
    return r
PUE=puestos()
DE=defaultdict(list)
for w in PUE: DE[w.est].append(w)

# ---------------------------------------------------------------- búsqueda
cache={}
def camino(origen,limite=30000):
    """Dijkstra por segmentos desde el puesto (seg, avance dentro del segmento)."""
    s,av=origen
    if origen in cache: return cache[origen]
    costo={s:LARGO[s]-av};previo={s:-1};cola=[(costo[s],s)];vuelta=None
    while cola:
        c,i=heappop(cola)
        if c>costo[i] or c>limite: continue
        for j,extra in SIG[i]:
            v=c+extra+LARGO[j]
            if j==s:
                if vuelta is None or v<vuelta[0]: vuelta=(v,i)
                continue
            if v<costo.get(j,1e9): costo[j]=v;previo[j]=i;heappush(cola,(v,j))
    cache[origen]=(costo,previo,vuelta)
    return cache[origen]
def avance(w):
    a=P0[SEG[w.seg][0]];return float((w.p+w.n*w.D-a)@RUMBO[w.seg])
def entre(w,v):
    """Costo y segmentos de w a v (sin el de salida, con el de llegada)."""
    s,a,b=w.seg,avance(w),avance(v)
    if v.seg==s and b>a+.5: return b-a,[]
    costo,previo,vuelta=camino((s,a))
    if v.seg==s:
        if not vuelta: return 1e9,None
        r=[s];i=vuelta[1];c=vuelta[0]
    else:
        if v.seg not in costo: return 1e9,None
        r=[v.seg];i=previo[v.seg];c=costo[v.seg]
    while i!=s: r.append(i);i=previo[i]
    return c-LARGO[v.seg]+b,r[::-1]


# ---------------------------------------------------------------- servicios del GTFS
ALIAS={'90004':9000,'90007':3011,'90008':9005,'90009':5010,'90010':5009,'90011':5008,'90012':9118,'90013':11007,'90014':11006,'90015':11008,'90016':11009,'4004':4100}
FUERA={7503:'C.C. Santafé - Terreros',7504:'San Mateo',7505:'La Despensa',7506:'León XIII',10009:'Museo Nacional'}
def servicios():
    from inventario import xy
    z=zipfile.ZipFile(DATOS/'gtfs/g.zip')
    stops={s['stop_id']:s for s in csv.DictReader(io.TextIOWrapper(z.open('stops.txt'),'utf-8-sig'))}
    g=json.loads((DATOS/'gtfs/resumen.json').read_text());r=[]
    for codigo,forma,sec in g['secuencias']:
        k=[]
        for i in sec:
            s=stops[i];m=s['parent_station'] or i
            m=ALIAS.get(m,int(m) if m.isdigit() else 0)
            if m in DE or m in FUERA: k.append((m,xy(float(s['stop_lon']),float(s['stop_lat'])),s['stop_name']))
        if len(k)<.8*len(sec): continue        # duales: salen de la troncal
        r.append((codigo,forma,k,g['rutas'].get(codigo,[''])[0]))
    return r
# Dos estaciones enlazadas por túnel comparten nodo en el GTFS.
GEMELAS={7111:12003,9110:14003}
def aparte():
    """Paradas sin planta: Museo Nacional (subterránea) y Soacha, fuera del mapa."""
    for f in REF['estaciones']:
        if f['id'] not in FUERA: continue
        for x,z,a in f['paradas']:
            p=np.array([x,z]);t=np.array([sin(a),-cos(a)])
            i=min(TS.query(Point(x,z).buffer(3)),key=lambda i:TS.geometries[i].distance(Point(x,z))-.5*float(RUMBO[i]@t),default=None)
            if i is None: continue
            w=Puesto();w.id=len(PUE);w.est=f['id'];w.pieza=None;w.borde=None;w.p=p;w.n=np.zeros(2);w.D=0;w.seg=int(i);w.largo=0;w.u=0;w.t=t;w.lado=-1
            PUE.append(w);DE[w.est].append(w)
aparte()
def opciones(m,q):
    """Puestos de una estación y lo que cuesta alejarse del vagón que dice el GTFS."""
    return [(w,2.2*max(0,dist(q,w.p)-12)) for w in DE[m]+DE[GEMELAS.get(m,0)]]
def trazar(k):
    """Programación dinámica por estaciones: lista de (puesto, segmentos desde el anterior)."""
    capa=None;pasos=[];faltan=[]
    for m,q,_ in k:
        op=opciones(m,q)
        if not op: faltan.append(m);continue
        nueva={}
        for v,c in op:
            if capa is None: nueva[v.id]=(c,None);continue
            mejor=min(((cu+entre(PUE[u],v)[0]+c,u) for u,(cu,_) in capa.items()),default=(1e9,None))
            if mejor[0]<1e8: nueva[v.id]=mejor
        if not nueva: return None,m
        capa=nueva;pasos.append(nueva)
    u=min(capa,key=lambda i:capa[i][0]);r=[]
    for c in reversed(pasos): r.append(u);u=c[u][1]
    r=[PUE[i] for i in r[::-1]]
    return r,faltan

def limpia(ruta):
    """Segmentos del recorrido entre su primer y su último puesto."""
    segs=[ruta[0].seg]
    for a,b in zip(ruta,ruta[1:]): segs+=entre(a,b)[1]
    return segs

# ---------------------------------------------------------------- selección
# Las ocho rutas fáciles paran en todo; las demás completan los tramos que
# ellas no pisan y las combinaciones entre troncales más usadas.
SERVICIOS=[('8','13307','8','13308'),('3','13826','3','13828'),('5','12639','5','12841'),('7','14048','7','14047'),
 ('4','11747','4','11853'),('6','13305','F60','13310','A60','13309','6','13306'),('2','13787','2','13788'),('1','14042','1','14043'),
 ('B72','13840','H72','13476'),('K43','13276','S43','13277'),('J23','14096','F23','14095'),('J73','14051','C73','14052'),
 ('M83','13503','H83','13504'),('G53','13819','K53','13820'),('B28','14087','F28','14088'),('K10','14041','L10','14040'),
 ('C17','13494','H17','13545'),('B12','14078','G12','14077'),('B74','12933','J74','12576'),('D20','13497','H20','13498'),('S45','13238','G45','13239'),('Z63','13680','K63','13679'),('P85','13421','M85','13421')]
def elegir():
    """Ciclos de recorridos: al terminar uno, el bus sigue por el siguiente."""
    S=servicios();D={(c,f):(k,d) for c,f,k,d in S};r=[]
    for fila in SERVICIOS:
        if fila[0]=='P85':
            k=D['P85-M85',fila[1]][0];m=len(k)//2
            r.append([('P85',k[:m]),('M85',k[m:])])
        else: r.append([(c,D[c,f][0]) for c,f in zip(fila[::2],fila[1::2])])
    return r
def ciclos():
    r=[]
    for grupo in elegir():
        t=[]
        for c,k in grupo:
            ruta,f=trazar(k)
            if ruta is None or f: raise SystemExit(f'sin trazo {c} {f}')
            t.append(dict(ruta=c,puestos=ruta,tramos=[entre(a,b)[1] for a,b in zip(ruta,ruta[1:])]))
        for a,b in zip(t,t[1:]+t[:1]):
            c,ss=entre(a['puestos'][-1],b['puestos'][0])
            a['vuelta']=(0,[]) if a['puestos'][-1] is b['puestos'][0] else (c,ss)
        r.append(t)
    return r

# ---------------------------------------------------------------- geometría
def corregir(usados):
    """Corre los ejes que rozan una estación y los deja paralelos al andén.

    Devuelve los nodos movidos. Los nodos son comunes a todos los recorridos,
    de modo que la corrección es una sola y el empalme no se abre."""
    ns=sorted({n for i in usados for n in SEG[i][:2]});q={n:k for k,n in enumerate(ns)}
    X0=P0[ns];N=len(ns);segs=[(q[SEG[i][0]],q[SEG[i][1]],i) for i in usados]
    veci=defaultdict(dict)
    for a,b,i in segs: veci[a][b]=veci[b][a]=1/max(.3,LARGO[i])
    puntos=shapely.points(X0)
    cerca=shapely.intersects(JUNTO,puntos)
    TN=STRtree(puntos);lineas=[LineString([P0[SEG[i][0]],P0[SEG[i][1]]]) for i in usados];TL=STRtree(lineas)
    direc=defaultdict(list)
    for a,b,i in segs: direc[a].append(RUMBO[i]);direc[b].append(RUMBO[i])
    fijo={}                                      # nodo -> posiciones pedidas por andenes
    for e in EST:
        if e['estado']: continue
        for b in e['bordes']:
            if b[0]!=2: continue
            a,c=np.array(b[1:3]),np.array(b[3:5]);L=hypot(*(c-a))
            if L<18: continue
            t=(c-a)/L;n=np.array([t[1],-t[0]])
            if Polygon(e['piezas'][b[5]][1]).contains(Point(*((a+c)/2+n*.2))): n=-n
            caja=Polygon([a-t*9-n*2.2,c+t*9-n*2.2,c+t*9+n*10.5,a-t*9+n*10.5]);fila=[]
            for k in TN.query(caja,predicate='intersects'):
                v=X0[k]-a;u,d=float(v@t),float(v@n)
                if max(abs(float(r@t)) for r in direc[k])<.9: continue
                # Solo el carril pegado al andén.
                medio=LineString([a+t*u-n*2.2,X0[k]-n*.35]);otro=False
                for j in TL.query(medio,predicate='intersects'):
                    if abs(float(RUMBO[usados[j]]@t))>.9 and k not in(q[SEG[usados[j]][0]],q[SEG[usados[j]][1]]): otro=True
                if not otro: fila.append((k,u,d))
            if len(fila)<3 or min(f[2] for f in fila)>7.4: continue
            u,d=np.array([f[1] for f in fila]),np.array([f[2] for f in fila])
            beta,alfa=np.polyfit(u,d,1) if np.ptp(u)>12 else (0,float(np.median(d)))
            tope=.0055;beta2=max(-tope,min(tope,beta));alfa=float(np.median(d-beta2*u))
            menor=min(alfa,alfa+beta2*L);meta=max(menor,MEDIO+LUZ)
            if 2.75<menor<PASO:
                # Hay sitio para que otro bus adelante al que está arrimado.
                m=a+t*L/2;rayo=LineString([m+n*(menor+.6),m+n*(PASO+2.9)])
                libre=not any(abs(float(RUMBO[j]@t))>.8 for j in TS.query(rayo,predicate='intersects'))
                if libre and not len(TP.query(LineString([a+n*3,a+n*(PASO+1.6),c+n*(PASO+1.6),c+n*3]),predicate='intersects')): meta=PASO
            for k,u_,d_ in fila:
                w=1 if -1<u_<L+1 else .35
                fijo.setdefault(k,[]).append((w,X0[k]+n*(alfa+beta2*u_+meta-menor-d_)))
    des=np.zeros((N,2));pedido={}
    for k,v in fijo.items():
        w=sum(a for a,_ in v);pedido[k]=(sum(a*p for a,p in v)/w-X0[k],min(1,max(a for a,_ in v)))
    G=max(len(v) for v in veci.values());J=np.zeros((N,G),int);W=np.zeros((N,G))
    for k in range(N):
        for m,(o,w) in enumerate(veci[k].items()): J[k,m]=o;W[k,m]=w
    W/=W.sum(1,keepdims=True)
    F=np.zeros(N);Q=np.zeros((N,2))
    for k,(v,f) in pedido.items(): F[k]=f if f==1 else .5;Q[k]=v
    F=F[:,None];lejos=~cerca
    empuje=np.zeros((N,2))
    def relajar(veces):
        nonlocal des
        for _ in range(veces):
            m=(W[:,:,None]*des[J]).sum(1);m=m*(1-F)+Q*F;m[lejos]=0
            des=des+.9*(m-des)
    def separar(luz,peso):
        """Saca de las piezas los nodos y los puntos medios de cada segmento."""
        X=X0+des;A,B=np.array([[a,b] for a,b,_ in segs]).T
        pts=np.concatenate([X,(X[A]+X[B])/2]);ii,jj=TP.query(shapely.points(pts),predicate='dwithin',distance=luz)
        tot=np.zeros((N,2));n=np.zeros(N)
        for i,j in zip(ii,jj):
            g=GEO[j];o=Point(*pts[i]);bd=g.exterior;c=bd.interpolate(bd.project(o));v=np.array([o.x-c.x,o.y-c.y]);h=hypot(*v)
            if h<1e-6: continue
            v=v/h*(luz-h) if not g.contains(o) else -v/h*(luz+h)
            for k in ([i] if i<N else [A[i-N],B[i-N]]):
                if not lejos[k]: tot[k]+=v;n[k]+=1
        k=n>0;des[k]+=tot[k]/n[k][:,None]*peso
        return int(k.sum())
    for ronda in range(60): relajar(40);separar(LIBRE,.9)
    P[ns]=X0+des
    return ns,des

# ---------------------------------------------------------------- recorridos
def perfil(s,lateral):
    t=np.clip((np.abs(s)-MESETA)/(ARRIMO*max(.4,abs(lateral))**.5),0,1);return (1-t**2.5)**2
class Eje:
    """Polilínea con la misma cinemática de dist/marchaTM.js."""
    def __init__(self,pts,paradas=()):
        self.p=pts;self.ac=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(pts,axis=0).T))]);self.largo=self.ac[-1];self.paradas=paradas
    def eje(self,d):
        d=np.asarray(d,float);r=np.stack([np.interp(d,self.ac,self.p[:,0]),np.interp(d,self.ac,self.p[:,1])],-1)
        for fuera,a,b in((d<0,0,1),(d>self.largo,-1,-2)):
            if fuera.any():
                u=self.p[a]-self.p[b];u=u/hypot(*u);r[fuera]=self.p[a]+u*np.abs(d[fuera]-(0 if a==0 else self.largo))[:,None]
        return r
    def derecha(self,d):
        u=self.eje(d+4)-self.eje(d-4);u=u/np.maximum(1e-9,np.hypot(*u.T))[:,None];return np.stack([-u[:,1],u[:,0]],-1)
    def desvio(self,d):
        r=np.zeros(len(d))
        for q in self.paradas:
            v=q['lateral']*perfil(d-q['d'],q['lateral']);k=np.abs(v)>np.abs(r);r[k]=v[k]
        return r
    def en(self,d):
        d=np.asarray(d,float);return self.eje(d)+self.derecha(d)*self.desvio(d)[:,None]
    def cajas(self,d,medio=MEDIO):
        c,f,r=self.en(d),self.en(d+DELANTE),self.en(d-ATRAS);sal=[]
        for u,x0,x1 in((f-c,-.5,10.67),(c-r,-7.1,.5)):
            u=u/np.maximum(1e-9,np.hypot(*u.T))[:,None];v=np.stack([-u[:,1],u[:,0]],1)
            sal.append(shapely.polygons(np.stack([c+u*x0-v*medio,c+u*x1-v*medio,c+u*x1+v*medio,c+u*x0+v*medio],1)))
        return sal
def islas():
    """Para cada pieza, la isla de piezas unidas a la que pertenece."""
    r=[]
    for e in EST:
        partes=[q for q in getattr(union_all([g.buffer(.3) for (i,_,_),g in zip(PIEZAS,GEO) if i==e['id']]),'geoms',[None])]
        mias=[g for (i,_,_),g in zip(PIEZAS,GEO) if i==e['id']]
        if partes==[None]: partes=[union_all([g.buffer(.3) for g in mias])]
        for g in mias:
            q=max(partes,key=lambda q:q.intersection(g).area);r.append(union_all([h for h in mias if h.intersection(q).area>.5*h.area]))
    return r
NUEVOS={}
def nodo_nuevo(q):
    global P
    k=(round(float(q[0]),2),round(float(q[1]),2))
    if k not in NUEVOS: NUEVOS[k]=len(P);P=np.vstack([P,k])
    return NUEVOS[k]
def redondear(R,limite=.84):
    """Abre las esquinas donde el articulado doblaría más de lo que puede.

    La curva depende solo de los nodos vecinos: dos rutas que comparten el giro
    reciben los mismos puntos y siguen compartiendo el tramo."""
    quedan=[];hechos=0;segs={}
    def giros(e,ds):
        c,f,r=e.eje(ds),e.eje(ds+DELANTE),e.eje(ds-ATRAS);u,v=f-c,c-r
        return np.abs(np.arctan2(u[:,0]*v[:,1]-u[:,1]*v[:,0],(u*v).sum(1)))
    for a in R:
        vistos=set()
        for _ in range(60):
            ns=[SEG[i][0] for i in a['segs']]+[SEG[a['segs'][-1]][1]];e=Eje(P[ns]);ds=np.arange(9,e.largo-9,1.);g=giros(e,ds)
            for d in vistos: g[np.abs(ds-d)<3]=0
            k=int(g.argmax())
            if g[k]<=limite: break
            d=ds[k];listo=False
            # El nodo que más quiebra cerca del peor punto ancla la ventana.
            c=[h for h in range(1,len(ns)-1) if abs(e.ac[h]-d)<9 and e.ac[h]>e.ac[h-1]+.02 and e.ac[h+1]>e.ac[h]+.02]
            if not c: vistos.add(d);continue
            def quiebre(h):
                u,v=e.p[h]-e.p[h-1],e.p[h+1]-e.p[h];return abs(atan2(u[0]*v[1]-u[1]*v[0],u@v))
            h=max(c,key=quiebre)
            for w,tope in((12,limite),(16,limite),(20,limite),(25,limite),(16,1.02),(22,1.02),(30,1.02),(16,1.15),(24,1.2),(32,1.2),(40,1.2),(50,1.2)):
                if g[k]<=tope: break
                x0,x1=e.ac[h]-w,e.ac[h]+w
                if x0<2 or x1>e.largo-2: break
                q=e.eje(np.linspace(x0,x1,2*w//2+1))
                for vuelta in range(400):
                    q[1:-1]+=.5*((q[:-2]+q[2:])/2-q[1:-1])
                    if vuelta%8==7:
                        antes=e.eje(np.arange(x0-16,x0,2.));tras=e.eje(np.arange(x1+2,x1+17,2.));t=Eje(np.vstack([antes,q,tras]))
                        if giros(t,np.arange(8,t.largo-9,1.)).max()<tope-.03: listo=True;break
                if listo: break
            if not listo: vistos.add(d);quedan.append((a['ruta'],round(degrees(g[k])),e.eje(np.array([d]))[0].round()));continue
            i0=int(np.searchsorted(e.ac,x0))-1;i1=int(np.searchsorted(e.ac,x1))      # segmentos i0..i1-1 cambian
            ids=[ns[i0]]+[nodo_nuevo(p) for p in q]+[ns[i1]];mios=[]
            for u,v in zip(ids,ids[1:]):
                if u==v or dist(P[u],P[v])<.005: continue
                base=SEG[a['segs'][min(i1-1,max(i0,int(np.searchsorted(e.ac,x0+w))-1))]]
                if (u,v) not in segs: segs[u,v]=len(SEG);SEG.append((u,v,*base[2:]));LARGO.append(dist(P[u],P[v]))
                mios.append(segs[u,v])
            # Un salto de menos de medio centímetro no deja hueco entre segmentos.
            for x in range(1,len(mios)):
                if SEG[mios[x]][0]!=SEG[mios[x-1]][1]: raise SystemExit('hueco al redondear')
            a['segs'][i0:i1]=mios;dif=len(mios)-(i1-i0)
            a['ps']=[(p,j+dif if j>=i1 else min(j,i0+len(mios)-1) if j>=i0 else j) for p,j in a['ps']];hechos+=1
    print('esquinas redondeadas:',hechos,'pendientes:',quedan[:8],flush=True)
CONJUNTO=islas()
def despejar(R,vueltas=14,arrimados=False):
    """Aparta los ejes donde la carrocería, no solo la línea, toca una pieza."""
    zona=JUNTO
    for vuelta in range(vueltas):
        pide={};cuantos=0;vistos=set();hechas=set();tocadas=set()
        for a in R:
            ns=np.array([SEG[i][0] for i in a['segs']]+[SEG[a['segs'][-1]][1]]);q=P[ns]
            ok=np.concatenate([[True],np.hypot(*np.diff(q,axis=0).T)>1e-6]);ns=ns[ok];e=Eje(q[ok],a['paradas'] if arrimados else ())
            ds=np.arange(0,e.largo,1.)
            # Cada sitio se revisa una vez aunque lo compartan veinte rutas.
            h=np.searchsorted(e.ac,ds,side='right');claves=[(*ns[max(0,k-7):k+7],)+((next((q['w'].id for q in a['paradas'] if abs(q['d']-e.ac[min(k,len(ns)-1)])<55),0),) if arrimados else ()) for k in range(len(ns)+1)];nueva=np.array([c not in hechas for c in claves]);hechas.update(claves)
            ds=ds[nueva[h]]
            if not len(ds): continue
            ds=ds[shapely.intersects(zona,shapely.points(e.eje(ds)))]
            if not len(ds): continue
            for g,(x0,x1) in zip(e.cajas(ds),((-.5,10.67),(-7.1,.5))):
                ii,jj=TP.query(g,predicate='dwithin',distance=.025 if arrimados else .105)
                for i,j in zip(ii,jj):
                    k=(int(j),x0,*np.round(e.eje(ds[i:i+1])[0],1))
                    if k in vistos: continue
                    vistos.add(k);cuantos+=1;tocadas.add(int(j))
                    v=np.array(g[i].exterior.coords[:4]);u=v[1]-v[0];u/=hypot(*u);n=np.array([-u[1],u[0]]);o=(v[0]+v[3])/2;l=dist(v[0],v[1])
                    franja=shapely.Polygon([o-n*7,o+u*l-n*7,o+u*l+n*7,o+n*7]).intersection(CONJUNTO[j])
                    lat=(shapely.get_coordinates(franja)-o)@n
                    if not len(lat): continue
                    # Solo la isla que se toca, no la del otro lado del carril.
                    toca=(shapely.get_coordinates(shapely.Polygon([o-n*1.42,o+u*l-n*1.42,o+u*l+n*1.42,o+n*1.42]).intersection(CONJUNTO[j]))-o)@n
                    if not len(toca): continue
                    m,M=toca.min(),toca.max()
                    if M>=1.41 and m>-1.41: s=-(1.42-m)
                    elif m<=-1.41 and M<1.41: s=1.42+M
                    else: s=lat.max()+1.42 if lat.max()<-lat.min() else lat.min()-1.42
                    s=max(-1.2,min(1.2,s-(.09 if s>0 else -.09)*arrimados));d0,d1=ds[i]+x0-2,ds[i]+x1+2
                    for h in np.flatnonzero((e.ac>d0-16)&(e.ac<d1+16)):
                        w=max(0,1-max(0,d0-e.ac[h],e.ac[h]-d1)/16);w=w*w*(3-2*w);f=ns[h]
                        if abs(s*w)>abs(pide.get(f,(0,))[0]): pide[f]=(s*w,n)
        for f,(s,n) in pide.items(): P[f]+=n*s*.7
        if not cuantos: break
        zona=union_all([GEO[j] for j in tocadas]).buffer(46);shapely.prepare(zona)
    print('despeje de carrocería:',vuelta+1,'vueltas, quedan',cuantos,flush=True)
def cortar(C,dentro):
    """Reparte cada ciclo cerrado entre sus recorridos y mide las paradas."""
    r=[]
    for t in C:
        full=[t[0]['puestos'][0].seg];marca=[]
        for a in t:
            idx=[len(full)-1]
            for l in a['tramos']: full+=l;idx.append(len(full)-1)
            marca.append(idx);full+=a['vuelta'][1]
        full.pop();n=len(full)
        ini=np.array([P[SEG[i][0]] for i in full]);lar=np.hypot(*(np.roll(ini,-1,0)-ini).T)
        cum=np.concatenate([[0],np.cumsum(lar)]);tot=cum[-1]
        def donde(w,j):
            j%=n;a=ini[j];b=ini[(j+1)%n];u=(b-a)/max(1e-9,lar[j]);return cum[j]+float(np.clip((w.p-a)@u,0,lar[j]))
        cortes=[]
        for k,a in enumerate(t):
            b=t[(k+1)%len(t)];A=donde(a['puestos'][-1],marca[k][-1]);B=donde(b['puestos'][0],marca[(k+1)%len(t)][0])
            ret=(B-A)%tot
            if ret>tot-5: ret=0
            b['quita']=ret<=60;meta=A+(35 if ret<=60 else ret/2)
            c=int(np.argmin(np.abs(cum[:-1]-meta%tot)));cortes.append(c)
        base=len(r)
        for k,a in enumerate(t):
            c0,c1=cortes[k-1],cortes[k];m=(c1-c0)%n or n
            ss=[full[(c0+i)%n] for i in range(m)]
            ps=[(w,(j-c0)%n) for w,j in zip(a['puestos'],marca[k])]
            if a.get('quita'): ps=ps[1:]
            r.append(dict(ruta=a['ruta'],segs=ss,ps=ps,de=a['puestos'][0].est,destino=a['puestos'][-1].est,sigue=base+(k+1)%len(t)))
    # Fuera del mapa no hay ciudad: el recorrido termina 30 m después del borde.
    for a in r:
        ok=[dentro[SEG[i][0]] for i in a['segs']]
        if all(ok): continue
        d0=0;k0,k1=0,len(ok)
        if not ok[0]:
            k0=ok.index(True)
            while k0>0 and d0<30: k0-=1;d0+=LARGO[a['segs'][k0]]
        d0=0
        if not ok[-1]:
            k1=len(ok)-ok[::-1].index(True)
            while k1<len(ok) and d0<30: d0+=LARGO[a['segs'][k1]];k1+=1
        a['segs']=a['segs'][k0:k1];a['ps']=[(w,j-k0) for w,j in a['ps'] if k0<=j<k1 and dentro[SEG[w.seg][0]]]
        if not all(dentro[SEG[i][0]] for i in a['segs'][12:-12]): print('sale del mapa a mitad',a['ruta'])
    return r
def repartir(R):
    """Que todos los vagones que dan a un recorrido reciban alguna ruta."""
    uso=Counter(w.id for a in R for w,_ in a['ps']);cambios=0
    for w in PUE:
        if uso[w.id] or w.pieza is None or w.id in PUE_MALOS: continue
        op=[]
        for a in R:
            for k,(v,j) in enumerate(a['ps']):
                if v.est!=w.est or uso[v.id]<2 or float(v.t@w.t)<.8: continue
                for m in range(max(0,j-45),min(len(a['segs']),j+46)):
                    if a['segs'][m]==w.seg: op.append((uso[v.id],-dist(v.p,w.p),R.index(a),k,m,v));break
        if not op: continue
        _,_,ia,k,m,v=max(op,key=lambda o:o[:3]);R[ia]['ps'][k]=(w,m);uso[v.id]-=1;uso[w.id]+=1;cambios+=1
    return cambios
def encadenar(R):
    """Tramos compartidos entre recorridos, en centímetros."""
    corta=set();vec=defaultdict(set)
    for a in R:
        n=[SEG[i][0] for i in a['segs']]+[SEG[a['segs'][-1]][1]];corta|={n[0],n[-1]}
        for u,v in zip(n,n[1:]): vec[u].add((1,v));vec[v].add((0,u))
        for i,j in zip(a['segs'],a['segs'][1:]):
            if SEG[i][2:]!=SEG[j][2:]: corta.add(SEG[i][1])
    corta|={k for k,v in vec.items() if len(v)!=2 or sum(x for x,_ in v)!=1}
    idx={};T=[]
    for a in R:
        a['ids']=[];act=[]
        for i in a['segs']:
            act.append(i)
            if SEG[i][1] in corta:
                k=tuple(act);act=[]
                if k not in idx:
                    idx[k]=len(T);l=LineString([P[SEG[k[0]][0]]]+[P[SEG[j][1]] for j in k]).simplify(.012)
                    q=[tuple(round(c*100) for c in p) for p in l.coords];q=[q[0]]+[v for u,v in zip(q,q[1:]) if u!=v]
                    if len(q)<2: q=None
                    T.append((SEG[k[0]][2],SEG[k[0]][3],q,k))
                if T[idx[k]][2]: a['ids'].append(idx[k])
        assert not act
        q=[]
        for k in a['ids']: q+=T[k][2] if not q else T[k][2][1:]
        a['pts']=np.array(q,float)/100
    return T
def medir(a):
    """Distancia, arrimo y luz de cada parada sobre la polilínea final."""
    e=Eje(a['pts']);sal=[];seg=e.ac;ult=0
    aprox=np.concatenate([[0],np.cumsum([dist(P[SEG[i][0]],P[SEG[i][1]]) for i in a['segs']])])
    for w,j in a['ps']:
        m=np.flatnonzero((seg[1:]>aprox[j]-60)&(seg[:-1]<aprox[j]+60));mejor=None
        for k in m:
            u,v=e.p[k],e.p[k+1];f=v-u
            if w.pieza is None:
                t=np.clip((w.p-u)@f/(f@f),0,1);D=0;err=dist(u+f*t,w.p)
            else:
                # Corte del eje con la normal al andén en el centro del vagón.
                g=f@w.t
                if g<=0: continue
                t=(w.p-u)@w.t/g
                if t<-.02 or t>1.02: continue
                D=float((u+f*t-w.p)@w.n);err=abs(D-w.D)
            if mejor is None or err<mejor[0]: mejor=(err,seg[k]+hypot(*f)*t,D)
        if mejor is None or mejor[0]>6: print('parada perdida',a['ruta'],w.est,w.pieza,mejor);continue
        err,d,D=mejor
        sal.append(dict(id=w.est,d=round(float(d),2),lateral=round(w.lado*(D-MEDIO-LUZ),2) if w.pieza is not None else 0,lado=w.lado,pieza=w.pieza,w=w))
    sal.sort(key=lambda q:q['d'])
    return sal

def principal():
    MAPA=cobertura();shapely.prepare(MAPA);dentro=shapely.covers(MAPA,shapely.points(P0))
    global P
    n0=len(SEG)
    for intento in range(8):
        P=P0.copy();NUEVOS.clear();del SEG[n0:],LARGO[n0:];C=ciclos();usados=set()
        for t in C:
            for a in t:
                for l in a['tramos']+[a['vuelta'][1]]: usados|=set(l)
                usados|={w.seg for w in a['puestos']}
        usados=sorted(usados);ns,des=corregir(usados)
        h=np.hypot(*des.T);print('nodos usados',len(ns),'movidos',int((h>.05).sum()),'máx',h.max().round(2),flush=True)
        R=cortar(C,dentro);print('vagones repartidos',repartir(R));redondear(R);despejar(R);T=encadenar(R)
        for a in R: a['paradas']=medir(a)
        despejar(R,6,True);T=encadenar(R)
        for a in R: a['paradas']=medir(a)
        print(len(R),'recorridos',len(T),'tramos',sum(len(t[2] or ()) for t in T),'puntos',round(sum(Eje(a['pts']).largo for a in R)/1000),'km')
        malos=revisar(R)
        if not malos: break
        # Puestos donde el bus no queda paralelo: se usa otro del mismo andén.
        for w in dict.fromkeys(malos):
            # Si el bus se monta en el andén, el vagón entero queda en curva.
            grave=any(q['w'] is w and q['luz'][0]<-.05 for a in R for q in a['paradas'] if 'luz' in q)
            fuera=[v for v in DE[w.est] if v is w or grave and v.pieza==w.pieza and v.borde==w.borde and float(v.t@w.t)>.8]
            if len([v for v in DE[w.est] if float(v.t@w.t)>.8])<=len(fuera): fuera=[w]
            if w in DE[w.est] and len([v for v in DE[w.est] if float(v.t@w.t)>.8])>len(fuera):
                for v in fuera: DE[w.est].remove(v);PUE_MALOS.add(v.id)
    return R,T
PUE_MALOS=set()
# ---------------------------------------------------------------- calzada
def lista(texto,nombre):
    return json.loads(re.search(nombre+r' ?= ?(\[.*?\n\])',texto,re.S).group(1))
def losas():
    """Losa que ya dibuja carrilTM.js: redTM.js y calzadasDistritales."""
    r=[]
    def poner(ps,c):
        for a,b in zip(ps,ps[1:]):
            if dist(a,b)>.05: r.append(LineString([a,b]).buffer(3.17 if c==2 else 1.69,cap_style='flat',join_style='mitre').union(Point(b).buffer(1.2)))
    for q in lista((ROOT/'dist/redTM.js').read_text(),'rutas'):
        i=0
        for fin,c,clase in q['tramos']:
            if clase=='superficie': poner(q['puntos'][i:fin+1],c)
            i=fin
    for ps,c in lista((ROOT/'dist/operacionTM.js').read_text(),'calzadasDistritales'): poner(ps,c)
    return r
def calzadas(R,T):
    L=losas();arbol=STRtree(L);extra=[];ex=[None]
    def descubierto(a,b):
        g=LineString([a,b]).buffer(1.33,cap_style='flat')
        ya=[L[i] for i in arbol.query(g,predicate='intersects')]
        if ex[0] is not None: ya+=[extra[i] for i in ex[0].query(g,predicate='intersects')]
        return g.difference(union_all(ya)).area/g.area if ya else 1
    def tramos(ps):
        """Parte la línea cada 5 m y agrupa lo que está sin losa o a medias."""
        q=[ps[0]]
        for a,b in zip(ps,ps[1:]):
            n=max(1,round(dist(a,b)/5));q+=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(1,n+1)]
        u=[descubierto(a,b) if dist(a,b)>.05 else 0 for a,b in zip(q,q[1:])]
        t=[2 if v>.8 else 1 if v>.13 else 0 for v in u];sal=[];i=0
        while i<len(t):
            j=i
            while j<len(t) and (t[j]==t[i] or (t[i] and j+1<len(t) and t[j+1]==t[i])): j+=1
            if t[i]:
                l=LineString(q[i:j+1]).simplify(.03)
                if l.length>(4 if t[i]==1 else 1): sal.append((t[i],[[round(x,2),round(z,2)] for x,z in l.coords]))
            i=max(j,i+1)
        return sal
    r=[]
    def anotar(t,c,bahia=False):
        for k,ps in t:
            r.append([ps,min(2,c) if k==2 else 1]+([1] if k==1 or bahia else []))
            for a,b in zip(ps,ps[1:]):
                if dist(a,b)>.05: extra.append(LineString([a,b]).buffer(3.17 if k==2 and c>=2 else 1.69,cap_style='flat'))
        if t: ex[0]=STRtree(extra)
    usados={k for a in R for k in a['ids']}
    for k in sorted(usados):
        clase,c,q,_=T[k]
        if clase==0: anotar(tramos([(x/100,z/100) for x,z in q]),c)
    # Bahía de cada parada: donde se arrima el bus. Los puentes no la necesitan.
    vistos=set()
    for a in R:
        e=Eje(a['pts'],a['paradas'])
        for q in a['paradas']:
            if q['pieza'] is None or q['w'].id in vistos or SEG[q['w'].seg][2]: continue
            vistos.add(q['w'].id);ds=np.arange(q['d']-28,q['d']+28.1,4)
            anotar(tramos([tuple(p) for p in e.en(ds)]),1,True)
    return r
# ---------------------------------------------------------------- salida
def exportar(R,T):
    usados=sorted({k for a in R for k in a['ids']});nuevo={k:i for i,k in enumerate(usados)}
    nombres={e['id']:re.split(' - | – ',e['nombre'])[0] for e in EST};nombres.update(FUERA);nombres[4100]='Granja';nombres[6000]='Portal Eldorado'
    filas=[]
    for k in usados:
        clase,c,q,_=T[k];v=[q[0][0],q[0][1]]
        for a,b in zip(q,q[1:]): v+=[b[0]-a[0],b[1]-a[1]]
        filas.append([clase,c,v])
    rutas=[]
    for a in R:
        e=Eje(a['pts'],a['paradas']);ps=[]
        for q in a['paradas']:
            x,z=e.en(np.array([q['d']]))[0]
            ps.append([q['id'],q['d'],round(float(x),2),round(float(z),2),q['lateral'],q['lado'],q['pieza']])
        rutas.append([a['ruta'],nombres[a['de']],nombres[a['destino']],a['sigue'],[nuevo[k] for k in a['ids']],ps])
    # Intervalo de cada ciclo: que por cualquier carril pase un bus cada 280 m,
    # sumando todas las rutas que lo comparten.
    veces=Counter(k for a in R for k in a['ids']);larg=lambda k:LineString(T[k][2]).length/100
    padre=list(range(len(R)))
    for i,a in enumerate(R):
        x,y=min(padre[i],padre[a['sigue']]),max(padre[i],padre[a['sigue']]);padre=[x if p==y else p for p in padre]
    for i,f in enumerate(rutas):
        ids=[k for q,a in enumerate(R) if padre[q]==padre[i] for k in a['ids']];l=sum(map(larg,ids))
        f.insert(4,round(max(600,min(1900,280*sum(veces[k]*larg(k) for k in ids)/l))))
    faltan=calzadas(R,T)
    j=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
    est={q['id'] for a in R for q in a['paradas']}
    (ROOT/'dist/recorridosTM.js').write_text(
'// Trazado © colaboradores de OpenStreetMap (ODbL); servicios y vagones del GTFS de TransMilenio S.A.\n'
'// Generado por source/transmilenio/recorridos.py a partir de plantaTM.js. No editar a mano.\n'
'// Tramos compartidos: [clase 0 superficie|1 puente|2 túnel|3 calzada mixta, carriles, [x,z,dx,dz,…] en cm].\n'
'const T=[\n'+',\n'.join(map(j,filas))+'\n]\n'
'const N='+j({k:nombres[k] for k in sorted(est)})+'\n'
'// [código, origen, destino, recorrido que sigue, metros entre buses, tramos, paradas [id,d,x,z,lateral,lado,pieza]].\n'
'const R=[\n'+',\n'.join(map(j,rutas))+'\n]\n'
"""export const tramosTM=T.map(([clase,carriles,v])=>{
 let x=v[0],z=v[1]
 const puntos=[[x/100,z/100]]
 for(let i=2;i<v.length;i+=2){x+=v[i];z+=v[i+1];puntos.push([x/100,z/100])}
 return {clase,carriles,puntos}
})
// `d` es la distancia de la articulación del bus detenido, con (x,z) ya arrimado.
// `lateral`: metros a la derecha de la marcha que se corre para quedar junto al andén.
// `lado`: -1 si el andén queda a la izquierda. `pieza`: vagón o plataforma en plantaTM.js.
// `tramos`: [último punto, clase] de cada tramo, para saber dónde hay puente o túnel.
export const recorridosTM=R.map(([ruta,origen,destino,sigue,cada,ids,paradas])=>{
 const puntos=[],tramos=[]
 for(const i of ids){
  const t=tramosTM[i]
  for(let k=puntos.length?1:0;k<t.puntos.length;k++)puntos.push(t.puntos[k])
  tramos.push([puntos.length-1,t.clase])
 }
 return {nombre:`${ruta} ${origen} → ${destino}`,ruta,destino,puntos,tramos,sigue,cada,circular:false,
  paradas:paradas.map(([id,d,x,z,lateral,lado,pieza])=>({id,nombre:N[id],d,x,z,lateral,lado,pieza}))}
})
"""
'// Losa que falta en redTM.js y operacionTM.js: [puntos, carriles, 1 si es ensanche o bahía sin pintura].\n'
'export const calzadasFaltantes=[\n'+',\n'.join(map(j,faltan))+'\n]\n')
    km=lambda f:round(sum(LineString(q[0]).length for q in faltan if f(q))/1000,1)
    print('recorridosTM.js',(ROOT/'dist/recorridosTM.js').stat().st_size//1024,'KB; calzada nueva',km(lambda q:len(q)<3),'km, ensanches',km(lambda q:len(q)>2),'km en',len(faltan))
def revisar(R):
    """Huella real cada metro contra todas las piezas, y luz en cada parada."""
    malos=Counter();ej={};E_={e['id']:e['nombre'] for e in EST};luz=[];torcidos=[]
    for a in R:
        e=Eje(a['pts'],a['paradas']);ds=np.arange(0,e.largo,1.)
        ds=ds[shapely.intersects(JUNTO,shapely.points(e.eje(ds)))]
        for g in e.cajas(ds):
            ii,jj=TP.query(g,predicate='dwithin',distance=.1)
            for i,j in zip(ii,jj):
                h=shapely.distance(g[i],GEO[j])
                # Arrimado o arrimándose basta con no tocar.
                if h>.03 and any(abs(q['d']-ds[i])<55 and q['id']==PIEZAS[j][0] for q in a['paradas']): continue
                ar=g[i].intersection(GEO[j]).area;k=PIEZAS[j][:2];malos[k]+=1
                if ar>.03: torcidos+=[q['w'] for q in a['paradas'] if abs(q['d']-ds[i])<45 and q['id']==k[0]]
                if k not in ej or ar>ej[k][0]: ej[k]=(round(ar,2),a['ruta'],int(ds[i]),[round(v,1) for v in g[i].centroid.coords[0]])
        for q in a['paradas']:
            if q['pieza'] is None: continue
            w=q['w'];v=[]
            for c in e.cajas(np.array([q['d']])):
                for x in c[0].exterior.coords[:4]: v.append(float((x[0]-w.p[0])*w.n[0]+(x[1]-w.p[1])*w.n[1]))
            q['luz']=(min(v),sorted(v)[3]);
            if min(v)<.05 or sorted(v)[3]>.35: torcidos.append(w)
            luz.append((round(min(v),3),round(sorted(v)[3],3),a['ruta'],q['id'],q['pieza'],q['lateral']))
    l=np.array([x[0] for x in luz]);print('luz al andén, percentiles 0/1/50/99/100',np.percentile(l,[0,1,50,99,100]).round(3),'fuera',[x for x in luz if x[0]<.05 or x[1]>.35][:20])
    print(len(malos),'piezas tocadas')
    for k,n in malos.most_common(40): print(k,E_[k[0]],n,ej[k])
    return torcidos
if __name__=='__main__': exportar(*principal())
