"""La Cabrera (punto 54): escribe dist/laCabreraDatos.js con los edificios de apartamentos por familia, los separadores
verdes, los muros de lindero, las jardineras y los árboles que faltan. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/laCabrera/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from fichas import FICHAS,EXTRA,MUROS,FILAS,COPAS
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
R=lambda v:round(v,2)
CELDAS=[f'{i}_{j}' for i in range(2,6) for j in range(2,6)]
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:abrir(c) for c in CELDAS}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
def vecinos(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
vias=[];
for c,d in D.items():
    for v in d[0]:vias.append((v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
calzada=unary_union([l.buffer(w) for _,l,w in vias])
# Lo que queda entre calzadas: manzanas (grandes) y separadores (angostos).
zona=box(-100+500,300,1400,1300)
bloques=[g for g in zona.difference(calzada).geoms]
manzanas=[g for g in bloques if g.buffer(-6).area>400]
privado=unary_union([g.buffer(-3.0) for g in manzanas])
def anillo(g):
    """Contorno limpio, sin vértices casi en línea, en el sentido de la calle a la izquierda (como las huellas)."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    g=g.simplify(.12);r=list(g.exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
def plano(r):return [R(v) for p in r for v in p]
E={}
for id,(familia,op) in {**FICHAS,**EXTRA}.items():
    e=predios[id];g=P[id];pisos=op.pop('pisos',e[1]);r=anillo(g);n=len(r);frentes=[]
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<1.2:frentes.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;libre=0
        for t in(1.6,4.5,9):
            q=[Point(x+u*L*k+v*t,z+v*L*k-u*t) for k in(.2,.5,.8)]
            if sum(bool(vecinos(p,id)) for p in q)>1:break
            libre+=1
        # Fondo del antejardín: hasta donde empieza el andén, sin tocar otro predio.
        calle=0
        if libre==3:
            for t in range(1,81):
                if any(not privado.contains(Point(x+u*L*k+v*t/4,z+v*L*k-u*t/4)) for k in(.02,.25,.5,.75,.98)):calle=t/4;break
        frentes.append(9 if libre==3 and calle and calle<14 else libre)
        if frentes[-1]==9:frentes[-1]=10+min(5,max(0,calle-.25))
    # Lado de la portería visto en la calle: hacia dónde mira (n, s, o, e).
    if 'lado' in op:
        dx,dz=dict(n=(0,-1),s=(0,1),o=(-1,0),e=(1,0))[op.pop('lado')];m=[]
        for i in range(n):
            (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
            if frentes[i]>=10 and L>3 and ((Z-z)*dx-(X-x)*dz)/L>.45:m.append((L,i))
        if m:op['f']=max(m)[1]
        else:print('sin frente hacia ese lado',id)
    # Los dos pisos altos se retiran donde el edificio es ancho: terrazas escalonadas.
    retiro=op.pop('retiro',2.3);cuerpos=[];g2=g.buffer(-retiro,join_style=2) if retiro else None
    if isinstance(g2,MultiPolygon):g2=max(g2.geoms,key=lambda q:q.area)
    if g2 and not g2.is_empty and g2.area>g.area*.35 and pisos>5:
        k=pisos-op.pop('altos',2);cuerpos=[[0,k,plano(r)],[k,pisos,plano(anillo(g2))]]
    else:op.pop('altos',0);cuerpos=[[0,pisos,plano(r)]]
    E.setdefault(donde[id],{})[id]=[familia,op,cuerpos,[R(f) for f in frentes]]
# Separadores verdes: tiras angostas entre las dos calzadas de la 86, la 87 y la Novena.
S=[]
for g in bloques:
    m=g.minimum_rotated_rectangle
    if g.area<60 or not m.area:continue
    c=list(m.exterior.coords);a,b=sorted((math.dist(c[0],c[1]),math.dist(c[1],c[2])))
    q=g.centroid
    if a<7.5 and b>25 and 636<q.x<1160 and 560<q.y<860:S.append(g)
separadores=[plano(anillo(g.buffer(.35))) for g in S]
# Muros de lindero: tramo del borde del andén entre dos puntos.
M={}
for tipo,*t in MUROS:
    a,b=Point(t[0]),Point(t[1]);g=min(manzanas,key=lambda q:q.distance(LineString([a,b]).centroid));g=g.buffer(-2.95);l=(min(g.geoms,key=lambda q:q.distance(a)) if hasattr(g,'geoms') else g).exterior
    s0,s1=l.project(a),l.project(b)
    if s0>s1:s0,s1=s1,s0
    q=substring(l,s0,s1)
    if s1-s0>l.length/2:q=LineString(list(substring(l,s1,l.length).coords)+list(substring(l,0,s0).coords)[1:])
    q=q.simplify(.15)
    # Se interrumpe donde hay un predio encima y en las entradas.
    q=q.difference(unary_union([P[k].buffer(.4) for k in vecinos(q.buffer(1))]+[Point(p).buffer(w/2) for *p,w in t[2:]]))
    for h in (q.geoms if hasattr(q,'geoms') else [q]):
        if h.length<1:continue
        for (x,z),(X,Z) in zip(h.coords,h.coords[1:]):
            # La calle queda del lado +o: (dz,-dx).
            m=((x+X)/2,(z+Z)/2);L=math.hypot(X-x,Z-z);f=Point(m[0]+(Z-z)/L*2,m[1]-(X-x)/L*2)
            if privado.contains(f):x,z,X,Z=X,Z,x,z
            M.setdefault(celda(*m),[]).append([tipo,R(x),R(z),R(X),R(Z)])
# Árboles: filas sobre separadores y franja verde, y copas del interior vistas en la aérea.
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];T={};puestos=[]
def sembrar(x,z,h,copa,tipo,aire=2.2,cerca=6.5):
    p=Point(x,z)
    if calzada.distance(p)<.75 or any(P[k].distance(p)<aire for k in vecinos(p.buffer(aire))):return
    if any(math.dist((x,z),q)<cerca for q in viejos+puestos):return
    puestos.append((x,z));T.setdefault(celda(x,z),[]).append([R(x),R(z),h,copa,tipo])
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
k=0
for a,b,paso,h0,h1 in FILAS:
    l=LineString([a,b]);n=int(l.length//paso)
    for i in range(n+1):
        k+=1;p=l.interpolate((i+.5+.3*(azar(k)-.5))*paso)
        if any(p.distance(s)<.01 for s in S):# En el separador, centrado.
            s=min(S,key=lambda s:s.distance(p))
        sembrar(p.x,p.y,round(h0+(h1-h0)*azar(k+.3),1),3+int(azar(k+.7)*2),1+int(azar(k+.9)*3))
for x,z,h in COPAS:k+=1;sembrar(x,z,h,4,1+int(azar(k)*3),2.5,5)
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
open(os.path.join(A,'..','..','dist','laCabreraDatos.js'),'w').write(f"""// Lo escribe source/laCabrera/datos.py: no editar a mano.
// celda -> predio -> [familia, opciones, [[piso inicial, piso final, contorno]], lado -> 0 a 3 pegado o interior, 10 + fondo del antejardín si da a la calle]
export const edificios={J(E)}
export const separadores={J(separadores)}
export const muros={J(M)}
export const arboles={J(T)}
""")
print({c:len(v) for c,v in E.items()},'separadores',len(S),'muros',sum(map(len,M.values())),'árboles',{c:len(v) for c,v in T.items()},os.path.getsize(os.path.join(A,'..','..','dist','laCabreraDatos.js')))
