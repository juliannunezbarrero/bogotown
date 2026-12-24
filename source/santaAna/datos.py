"""Santa Ana Oriental (punto 45): escribe dist/santaAnaDatos.js con la casa de cada predio (cuerpos, cubiertas y lados), los
cierres de cada lote, los separadores de pasto y los árboles que faltan. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely,numpy python -I source/santaAna/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys,random
import numpy as np
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from fichas import CASAS,EDIFICIOS,blanco,crema,gris,naranja,claro,rosado,tierra
from shapely import contains_xy
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
SALIDA=os.path.join(A,'..','..','dist','santaAnaDatos.js')
# Del Río Molinos y la Diagonal 108 a la Calle 112, y de la Séptima al cerro.
BARRIO=Polygon([(1165,-2268),(1300,-2294),(1475,-2331),(1600,-2350),(1743,-2392),(1905,-2375),(2060,-2380),(2170,-2390),(2260,-2300),(2260,-1960),(2110,-1890),(2030,-1800),(1770,-1800),(1660,-1850),(1500,-1800),(1470,-1850),(1330,-1905),(1240,-1950),(1190,-2100)])
CELDAS=[f'{i}_{j}' for i in range(4,10) for j in range(-10,-5)]
R=lambda v:round(v,1)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in CELDAS if (d:=abrir(c))}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
def vecinos(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,l,w in vias])
zona=BARRIO.buffer(90)
bloques=list(zona.difference(calzada).geoms)
manzanas=[g for g in bloques if not g.buffer(-9).is_empty and g.buffer(-9).area>300]
privado=unary_union([g.buffer(-3) for g in manzanas])
# Predios que ya modela otro módulo o que vienen de foto: se conservan.
from respetar import nombrados
import re
def ajenos():
    """Como nombrados(), sin contar lo que escribe este mismo guion."""
    s=nombrados()
    if not os.path.exists(SALIDA):return s
    mio=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(SALIDA).read())));otro=set()
    import glob,gzip
    for f in glob.glob(os.path.dirname(SALIDA)+'/*.js'):
        if os.path.basename(f).startswith(('casas','cerramientosDatos','patioMercado','santaAnaDatos')):continue
        otro|=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(f,encoding='utf8').read())))
    for f in glob.glob(os.path.dirname(SALIDA)+'/edificios/*.bin'):
        b=open(f,'rb').read();b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b;otro|=set(map(int,re.findall(rb'(?<!\d)\d{6,10}(?!\d)',b)))
    return s-(mio-otro)
AJENOS=ajenos()
cubiertas=json.load(open(os.path.join(A,'cubiertas.json')))
def anillo(g,t=.15):
    """Contorno limpio, en el sentido de las huellas: la calle queda del lado (v,-u)."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
def plano(r):return [R(v) for p in r for v in p]
def codigos(r,id,cuerpo=None):
    """Lado -> 0 a 3 según el aire que tiene (0 pegado, 3 libre) o 10 + fondo del antejardín si da a la calle."""
    n=len(r);o=[]
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<1:o.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;libre=0
        for t in(1.2,3.5,7):
            q=[Point(x+u*L*k+v*t,z+v*L*k-u*t) for k in(.2,.5,.8)]
            if sum(bool(vecinos(p,id)) or (cuerpo is not None and P[id].contains(p)) for p in q)>1:break
            libre+=1
        if libre==3:
            for t in range(1,65):
                if any(not privado.contains(Point(x+u*L*k+v*t/4,z+v*L*k-u*t/4)) for k in(.05,.5,.95)):libre=10+R(max(0,t/4-.25));break
        o.append(libre)
    return o
def rectangulos(g,ang,cuantos=4,minimo=14):
    """Los rectángulos más grandes que caben en la huella, orientados con el frente: cada uno es un tejado."""
    c,s=math.cos(-ang),math.sin(-ang);r=[(x*c-z*s,x*s+z*c) for x,z in g.exterior.coords];q=Polygon(r).buffer(0);x0,z0,x1,z1=q.bounds;p=.5
    X,Y=np.meshgrid(np.arange(x0+p/2,x1,p),np.arange(z0+p/2,z1,p));M=contains_xy(q.buffer(.2),X,Y);o=[]
    for _ in range(cuantos):
        alto=np.zeros(M.shape[1],int);mejor=(0,)
        for j in range(M.shape[0]):
            alto=np.where(M[j],alto+1,0);pila=[]
            for i in range(len(alto)+1):
                h=alto[i] if i<len(alto) else 0;ini=i
                while pila and pila[-1][1]>=h:
                    ini,H=pila.pop();a=(i-ini)*H
                    if a>mejor[0] and min(i-ini,H)*p>=2.6:mejor=(a,ini,j-H+1,i-ini,H)
                pila.append((ini,h))
        if mejor[0]*p*p<minimo:break
        _,i,j,w,h=mejor;M[j:j+h,i:i+w]=False;o.append((x0+i*p,z0+j*p,x0+(i+w)*p,z0+(j+h)*p))
    c,s=math.cos(ang),math.sin(ang);giro=lambda x,z:(x*c-z*s,x*s+z*c)
    return [[giro(a,b),giro(e,b),giro(e,f),giro(a,f)] for a,b,e,f in o]
def tejado(r,fondo=False):
    """Centro, eje de la cumbrera, medio largo y medio fondo. Con `fondo`, la cumbrera va hacia adentro del lote."""
    a=math.dist(r[0],r[1]);b=math.dist(r[1],r[2]);i=0 if a>=b and not fondo else 1;p,q=r[i],r[i+1];L=(a,b)[i];cx=sum(v[0] for v in r)/4;cz=sum(v[1] for v in r)/4
    return [R(cx),R(cz),round((q[0]-p[0])/L,3),round((q[1]-p[1])/L,3),round(L/2,1),round((b,a)[i]/2,1)]
# --- Fichas ---
corto=lambda id:str(id%100000)
E={};B={};FICHA={}
def elegir(r,l):
    s=r.random()*sum(p for _,p in l)
    for e,p in l:
        s-=p
        if s<0:return e
    return l[0][0]
for id,g in sorted(P.items()):
    if id in AJENOS or not BARRIO.contains(g.centroid):continue
    e=predios[id];r=random.Random(id);k=corto(id);pisos=e[1];cub=cubiertas.get(str(id),'gris')
    if g.area<16:continue
    ring=anillo(g);cod=codigos(ring,id);n=len(ring);largo=lambda i:math.dist(ring[i],ring[(i+1)%n])
    calle=[i for i in range(n) if cod[i]>=10 and largo(i)>2.4]
    if k in EDIFICIOS or (pisos>=4 or pisos==3 and g.centroid.x>2170) and k not in CASAS:
        fam,op=EDIFICIOS.get(k) or (elegir(r,[('terrazas',4),('cintas',3),('miradores',2)]),dict(c=elegir(r,[(naranja,4),(claro,3),(rosado,2),(tierra,1)]),ch=1,z='seto'))
        op=dict(op);FICHA[id]=op;pisos=op.pop('pisos',pisos);cierre={q:op[q] for q in('z','g','po','cz','mz') if q in op}
        op={q:v for q,v in op.items() if q not in cierre};FICHA[id]=cierre
        if 'lado' in op:
            dx,dz=dict(n=(0,-1),s=(0,1),o=(-1,0),e=(1,0))[op.pop('lado')];m=[(largo(i),i) for i in calle if ((ring[(i+1)%n][1]-ring[i][1])*dx-(ring[(i+1)%n][0]-ring[i][0])*dz)/largo(i)>.45]
            if m:op['f']=max(m)[1]
        retiro=op.pop('retiro',2.3);altos=op.pop('altos',2);g2=g.buffer(-retiro,join_style=2) if retiro else None
        if isinstance(g2,MultiPolygon):g2=max(g2.geoms,key=lambda q:q.area)
        cuerpos=[[0,pisos,plano(ring)]]
        if g2 and not g2.is_empty and g2.area>g.area*.35 and pisos>4:cuerpos=[[0,pisos-altos,plano(ring)],[pisos-altos,pisos,plano(anillo(g2))]]
        B.setdefault(donde[id],{})[id]=[fam,op,cuerpos,cod];continue
    if k in CASAS:fam,op=CASAS[k];op=dict(op)
    elif cub=='teja':
        op=dict(m='panete',c=elegir(r,[(blanco,5),(crema,4),('#d9c9a8',1.5)])) if r.random()<.55 else dict(m='ladrillo')
        if r.random()<.3:op['b']=1
        fam='teja'
    else:
        op=elegir(r,[(dict(m='panete',c=blanco),5),(dict(m='panete',c='#d4d3cd'),2),(dict(m='arena'),2),(dict(m='ladrillo'),2.5),(dict(m='panete',c='#8f9293'),1)]);fam='moderna';op=dict(op)
        if r.random()<.2:op['q']=1
    if fam=='moderna':op['k']=dict(blanco=0,gris=1,oscuro=2,verde=3,teja=1)[cub]
    op.setdefault('z',elegir(r,[('muro',28),('reja',15),('teja',16 if fam=='teja' else 2),('seto',15),('mixto',9),('listones',8 if fam=='moderna' else 2),('piedra',8),('abierto',9)]))
    FICHA[id]={q:op.pop(q) for q in('z','g','po','cz','mz') if q in op};FICHA[id]['casa']=(op.get('m'),op.get('c'))
    if op.pop('t',None):op['t']=1
    # El eje de la casa es el de su frente más largo a la calle, o el de su lado más largo.
    j=max(calle or range(n),key=largo);a=ring[j];b=ring[(j+1)%n];ang=math.atan2(b[1]-a[1],b[0]-a[0]);op['f']=j
    con=fam!='moderna';q=rectangulos(g,ang);cuerpos=[]
    # En el conjunto las culatas miran a la calle: cada tejado se parte en casas de unos nueve metros.
    if fam=='conjunto':
        o=[]
        for t in q:
            (x,z),(X,Z)=t[0],t[1];m=max(1,round(math.dist(t[0],t[1])/9))
            for i in range(m):o.append([[(a[0]+(b[0]-a[0])*k/m),(a[1]+(b[1]-a[1])*k/m)] for a,b,k in((t[0],t[1],i),(t[0],t[1],i+1),(t[3],t[2],i+1),(t[3],t[2],i))])
        q=o
    # Casa grande de dos pisos: el segundo no cubre todo; las alas bajas llevan su propio tejado o terraza.
    alto=[];s=0
    if pisos==2 and g.area>210 and len(q)>1 and fam in('teja','moderna'):
        for t in q:
            if s>g.area*.55:break
            alto.append(t);s+=Polygon(t).area
    if alto and len(alto)<len(q) and s>g.area*.45:
        cuerpos=[[0,1,plano(ring),cod,[tejado(t) for t in q if t not in alto] if con else 0]]
        for t in alto:
            w=anillo(Polygon(t),.01);cuerpos.append([1,2,plano(w),codigos(w,id,1),[tejado(t)] if con else 0])
    else:cuerpos=[[0,pisos,plano(ring),cod,[tejado(t,fam=='conjunto') for t in q] if con and q else 0]]
    E.setdefault(donde[id],{})[id]=[fam,op,cuerpos]
# --- Cierres: el borde interior del andén, repartido entre las casas que dan a él ---
C={};verdes=[]
for g in manzanas:
    h=g.buffer(-3.25)
    for h in (h.geoms if isinstance(h,MultiPolygon) else [h]):
        l=h.exterior;N=int(l.length);dueno=[]
        for t in range(N):
            p=l.interpolate(t+.5);m=None;d0=17
            for i in arbol.query(p.buffer(17)):
                d=P[llaves[i]].distance(p)
                if d<d0:d0=d;m=llaves[i]
            dueno.append(m if m in FICHA and d0>.9 else None)
        if not any(dueno):continue
        s=next((i for i in range(N) if dueno[i]!=dueno[i-1]),0);dueno=dueno[s:]+dueno[:s];i=0;corr=[]
        while i<N:
            j=i
            while j<N and dueno[j]==dueno[i]:j+=1
            if dueno[i] is not None and j-i>=2:corr.append((dueno[i],(i+s)%N,j-i))
            i=j
        mayor={}
        for id,a,n in corr:mayor[id]=max(mayor.get(id,0),n)
        for id,a,n in corr:
            pts=[l.interpolate((a+t)%l.length) for t in range(0,n+1)];q=list(LineString(pts).simplify(.18).coords);op=FICHA[id]
            tr=sorted(((math.dist(x,y),i) for i,(x,y) in enumerate(zip(q,q[1:]))),reverse=True)
            entra=tr[0][1] if n==mayor[id] and tr[0][0]>7.5 else -1
            if entra>=0:mayor[id]=1e9
            r=random.Random(id*7+1);casa=op.get('casa',('ladrillo',None))
            color=op.get('cz') or (casa[1] if casa[0]=='panete' and r.random()<.7 else elegir(r,[('#ece9e0',4),('#dccfb0',3),('#cdb48c',2),('#b9bab6',2)]))
            mat=op.get('mz') or (r.choice(['ladrillo','piedra']) if op['z']=='mixto' else 'ladrillo' if casa[0]=='ladrillo' and r.random()<.75 else 'panete')
            por=op.get('g') or elegir(r,[('me_g2',4),('me_g4',4),('negro',3),('me_g1',2),('me_g6',2),('bme_q0',1.5),('me_g0',1)])
            for i,(x,y) in enumerate(zip(q,q[1:])):
                L=math.dist(x,y)
                if L<.6:continue
                # La calle queda del lado (v,-u).
                u,v=(y[0]-x[0])/L,(y[1]-x[1])/L;m=((x[0]+y[0])/2+v*1.5,(x[1]+y[1])/2-u*1.5)
                if h.contains(Point(m)):x,y=y,x
                fondo=0
                if op['z'] in('abierto','adoquin'):
                    m=((x[0]+y[0])/2,(x[1]+y[1])/2);fondo=R(min(9,max(.8,P[id].distance(Point(m))-.1)))
                t=[op['z'],mat,color,R(x[0]),R(x[1]),R(y[0]),R(y[1])]
                if i==entra:t+=[por,round(r.choice([.3,.7,.35,.62])*L,1),op.get('po',0)]
                elif fondo:t+=[0,0,0]
                if fondo:t+=[fondo]
                C.setdefault(celda((x[0]+y[0])/2,(x[1]+y[1])/2),[]).append(t)
# --- Separadores de la 109: pasto de borde a borde ---
S=[]
for g in bloques:
    m=g.minimum_rotated_rectangle
    if g.area<60 or not m.area or any(P[k].intersects(g) for k in vecinos(g)):continue
    c=list(m.exterior.coords);a,b=sorted((math.dist(c[0],c[1]),math.dist(c[1],c[2])));q=g.centroid
    if 2*g.area/g.length<26 and b>18 and any('109' in n and l.distance(g)<8 for n,l,w in vias) and BARRIO.contains(q):S.append(g)
separadores=[plano(anillo(g.buffer(.3),.3)) for g in S]
# --- Árboles: copas grandes vistas en la aérea (copas.json) que el mapa no traía ---
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];puestos=[];T={}
cierres=unary_union([LineString([(t[3],t[4]),(t[5],t[6])]) for l in C.values() for t in l]) if C else Point(0,0)
f=os.path.join(A,'copas.json')
for x,z,alto in (json.load(open(f)) if os.path.exists(f) else []):
    p=Point(x,z)
    if calzada.distance(p)<.8 or any(P[k].distance(p)<1.6 for k in vecinos(p.buffer(1.6))) or cierres.distance(p)<.8:continue
    if any(math.dist((x,z),q)<6 for q in viejos+puestos):continue
    puestos.append((x,z));k=int(x*7+z*13)%97;T.setdefault(celda(x,z),[]).append([R(x),R(z),alto,3+k%2,1+k%3])
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('.0,',',').replace('.0]',']')
open(SALIDA,'w').write(f"""// Lo escribe source/santaAna/datos.py: no editar a mano.
// celda -> predio -> [familia, opciones, [[piso inicial, piso final, contorno, lados, tejados [x, z, eje x, eje z, medio largo, medio fondo] o 0]]]
export const casas={J(E)}
// Edificios de apartamentos, con la ficha de laCabrera.js.
export const edificios={J(B)}
// celda -> [cierre, material, color, x, z, X, Z, portón, dónde va, portería, fondo del adoquín]; la calle queda a la derecha de ir de x a X.
export const cierres={J(C)}
export const separadores={J(separadores)}
export const arboles={J(T)}
""")
print('casas',{c:len(v) for c,v in E.items()},'edificios',sum(map(len,B.values())),'cierres',{c:len(v) for c,v in C.items()},'separadores',len(S),'árboles',{c:len(v) for c,v in T.items()},os.path.getsize(SALIDA))
faltan=[k for k in [*CASAS,*EDIFICIOS] if k not in {corto(i) for i in P if BARRIO.contains(P[i].centroid)}];print('fichas sin predio',faltan)
