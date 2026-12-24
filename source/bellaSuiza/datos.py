"""Bella Suiza (punto 46): escribe dist/bellaSuizaDatos.js. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/bellaSuiza/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys,gzip
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from fichas import *
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
semilla=lambda id,k=0:(math.sin(id%99991*12.9898+k*78.233)*43758.5453)%1
D={c:d for c in [f'{i}_{j}' for i in range(0,7) for j in range(-19,-12)] if (d:=abrir(c))}
ZONA=unary_union([Polygon(SECTOR),Polygon(LOMA)])
P={};E0={};donde={}
for c,d in D.items():
    for e in d[1]:
        if len(e[3])>2:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);E0[e[0]]=e;donde[e[0]]=c
# Los que el mapa no trae entran como un predio más.
for id,(fam,op,pisos,r) in NUEVOS.items():P[id]=Polygon(r);E0[id]=[id,pisos,1];donde[id]=celda(*P[id].centroid.coords[0]);VISTAS[id]=(fam,op)
llaves=list(P);arbol=STRtree([P[k] for k in llaves]);foto=set()
for c in D:
    f=f'{D0}/edificios/{c}.bin'
    if os.path.exists(f):foto|=set(map(int,json.loads(gzip.decompress(open(f,'rb').read()))['edificios']))
vias=[(LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for l,w in vias]);privado=prep(box(0,-4900,1700,-3400).difference(unary_union([l.buffer(w+2.95) for l,w in vias])))
def anillo(g):
    """Contorno limpio con la calle a la izquierda, como las huellas."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(.15).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R(v) for p in r for v in p]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
E={};reparto={}
for id,g in P.items():
    e=E0[id];pisos,uso=PISOS.get(id,e[1]),e[2];vista=id in VISTAS
    if id in foto or id in FUERA or g.area<60 or not ZONA.contains(g.representative_point()):continue
    # Las casas y los edificios bajos se quedan con la receta del barrio.
    if not vista and not(pisos>=4 and uso in(0,1,2) and (pisos>4 or semilla(id,3)<.6)):continue
    if vista:fam,op=VISTAS[id];op=dict(op)
    else:
        v=semilla(id);fam='balcon' if v<.36 else 'cinta' if v<.58 else 'suelta' if v<.8 else 'franja';op=dict(c=MUROS[int(semilla(id,1)*len(MUROS))])
        if uso==2 and pisos>6:fam,op='vidrio',dict(c='#c9c5ba',v='#4a606b',h=1)
        if fam=='franja':op['f']=['#e6e3da','#33363a','#8d8a7c'][int(semilla(id,2)*3)]
        if fam=='balcon':w=semilla(id,2);op.update({'b':'ladrillo'} if w<.25 else {'b':'#3a3432'} if w<.55 else {})
        w=semilla(id,4)
        if w<.55:op['q']='piedra' if w<.08 else 'alta' if w<.3 else 'reja'
    r=anillo(g);fr=[]
    for i,x,z,X,Z,L,u,v in lados(r):
        if L<1:fr.append(0);continue
        libre=0
        for t in(1.6,4.5,9):
            q=[Point(x+u*L*k+v*t,z+v*L*k-u*t) for k in(.2,.5,.8)]
            if sum(any(llaves[j]!=id and P[llaves[j]].contains(p) for j in arbol.query(p)) for p in q)>1:break
            libre+=1
        calle=0
        if libre==3 or libre and calzada.distance(Point(x+u*L*.5+v*2,z+v*L*.5-u*2))<4:
            for t in range(1,61):
                if any(not privado.contains(Point(x+u*L*k+v*t/4,z+v*L*k-u*t/4)) for k in(.02,.25,.5,.75,.98)):calle=t/4;break
        fr.append(R(10+min(6,max(0,calle-.25))) if calle else min(libre,3))
    atico=None
    if fam!='vidrio' and 5<=pisos<=9 and semilla(id,5)<.55:
        q=g.difference(unary_union([LineString([(x,z),(X,Z)]).buffer(2.3,cap_style=2) for i,x,z,X,Z,L,u,v in lados(r) if fr[i]>=10]+[Point(0,0)])).buffer(-.6,join_style=2).buffer(.6,join_style=2)
        if isinstance(q,MultiPolygon):q=max(q.geoms,key=lambda q:q.area)
        if q.area>g.area*.45:atico=plano(anillo(q))
    E.setdefault(donde[id],{})[id]=[fam,op,max(1,pisos),plano(r),fr]+([atico] if atico else []);reparto[fam]=reparto.get(fam,0)+1
# --- Parques: en la aérea las copas se tocan ---
casas=unary_union(list(P.values()));zonas=[(z[0],[(x/10,y/10) for x,y in z[1]]) for d in D.values() for z in d[2]]
pasto=unary_union([Polygon(q).buffer(.05) for t,q in zonas if t in(1,2) and len(q)>3]);senderos=[LineString(q) for t,q in zonas if t in(6,8) and len(q)>1]
canchas=unary_union([Polygon(q) for t,q in zonas if t==4]+[Point(0,0)]);parques=[g for g in pasto.geoms if any(g.intersects(Point(c).buffer(6)) for c in PARQUES)]
viejos=[(a[0]/10,a[1]/10,a[2]) for d in D.values() for a in d[3]];puestos=[];TT={};k=0
malo=prep(unary_union([casas.buffer(4),calzada.buffer(3.2),canchas.buffer(3),unary_union(senderos).buffer(1.8),Point(CASETA[:2]).buffer(7)]+[Point(m[1:3]).buffer(4.5 if m[0] in('juego','gym') else 1.8) for m in MOBILIARIO]))
def sembrar(x,z,h,t,taxon,sep):
    c=celda(x,z)
    if any(math.dist((x,z),q)<sep for q in puestos) or any(math.dist((x,z),q[:2])<(sep if q[2]>8 else 2.2) for q in viejos):return
    puestos.append((x,z));TT.setdefault(c,[]).append([R(x),R(z),h,t,taxon])
for g in parques+[Polygon(b) for b in BOSQUETES]:
    dentro=prep(g.buffer(-1.5));a,b,c,d=g.bounds
    for i in range(int((c-a)*(d-b)/9)):
        k+=1;x,z=a+(c-a)*azar(k*1.37),b+(d-b)*azar(k*2.71+.4)
        if dentro.contains(Point(x,z)) and not malo.contains(Point(x,z)):sembrar(x,z,R(10+7*azar(k+.3)),4,[1,4,5,6,9,14][int(azar(k+.7)*6)],7.2)
for c,o in E.items():
    for id,(fam,op,pisos,r,fr,*_) in o.items():
        pr=[(r[i],r[i+1]) for i in range(0,len(r),2)]
        for i,x,z,X,Z,L,u,v in lados(pr):
            if fr[i]>=13.4 and L>9:
                k+=1;s=L*(.35 if azar(k)<.5 else .92);t=fr[i]-10-1.15;q=Point(x+u*s+v*t,z+v*s-u*t)
                if casas.distance(q)>1.7 and calzada.distance(q)>2.9:sembrar(q.x,q.y,R(4+2.2*azar(k+.3)),4,[8,12,18][int(azar(k+.7)*3)],4)
# Las cestas que OSM deja sobre la calzada o el andén no se ponen.
muebles=[list(m) for m in MOBILIARIO if calzada.distance(Point(m[1:3]))>3.6 and casas.distance(Point(m[1:3]))>1];faroles=[]
libre=lambda x,z,t:casas.distance(Point(x,z))>1.5 and calzada.distance(Point(x,z))>t and all(math.dist((x,z),q[:2])>1.2 for q in viejos+puestos)
for l in senderos:
    if not any(g.buffer(1).contains(l.centroid) for g in parques):continue
    for i in range(int(l.length//11)):
        a,b=l.interpolate(i*11+4),l.interpolate(i*11+4.6);n=a.distance(b)
        if n<.1:continue
        u,v=(b.x-a.x)/n,(b.y-a.y)/n;x,z=a.x+v*1.6,a.y-u*1.6
        if any(math.dist((x,z),q)<21 for q in faroles) or not libre(x,z,3):continue
        faroles.append((x,z));muebles.append(['luz',R(x),R(z),R(math.atan2(v,u)),len(faroles)%4])
# Machones por el borde del parque grande que da a la calle; se abren en los senderos.
orilla=next(g for g in parques if g.contains(Point(PARQUES[0]))).difference(calzada.buffer(3.4));orilla=max(getattr(orilla,'geoms',[orilla]),key=lambda g:g.area).exterior;paso=unary_union(senderos).buffer(1.4)
for i in range(int(orilla.length//3.6)):
    q=orilla.interpolate(i*3.6);e=orilla.interpolate(i*3.6+.3)
    if calzada.distance(q)<5 and not paso.contains(q) and casas.distance(q)>2 and all(math.dist((q.x,q.y),w[:2])>1 for w in viejos+puestos):muebles.append(['machon',R(q.x),R(q.y),R(math.atan2(e.y-q.y,e.x-q.x)),0])
muebles.append(['caseta',*CASETA,0])
# Cercos: tramos de 2,6 m a 3,15 m del borde de la calzada, sin tocar edificios.
CC={}
for tipo,nombre,a,b,lado in CERCOS:
    l,w=max(((LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0] if v[2]==nombre),key=lambda q:-q[0].distance(Point(a))-q[0].distance(Point(b))+q[0].length/1e3)
    L=math.dist(a,b);u,v=(b[0]-a[0])/L,(b[1]-a[1])/L;n=round(L/2.6);F=[]
    for i in range(n+1):
        q=l.interpolate(l.project(Point(a[0]+u*L*i/n,a[1]+v*L*i/n)));F.append((q.x-v*lado*(w+3.15),q.y+u*lado*(w+3.15)))
    for p,q in zip(F,F[1:]):
        t=LineString([p,q])
        if t.length>.5 and casas.distance(t)>.3 and calzada.distance(t)>2.95:CC.setdefault(celda(*t.centroid.coords[0]),[]).append([tipo,*map(R,p),*map(R,q)])
M={}
for m in muebles:M.setdefault(celda(m[1],m[2]),[]).append(m)
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'bellaSuizaDatos.js')
open(f,'w').write(f"""// Lo escribe source/bellaSuiza/datos.py: no editar a mano.
// celda -> predio -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 a 3 interior, 10 + fondo del antejardín si da a la calle, ático]
export const edificios={J(E)}
// Los que no están en el mapa de predios (necesitan su propio choque), y retazos que quedan debajo de ellos.
export const nuevos={J(list(NUEVOS))}
export const tapados={J(TAPADOS)}
export const arboles={J(TT)}
export const cercos={J(CC)}
export const muebles={J(M)}
""")
print({c:len(v) for c,v in sorted(E.items())},'árboles',{c:len(v) for c,v in TT.items()},'cercos',{c:len(v) for c,v in CC.items()},'faroles',len(faroles),{t:sum(m[0]==t for m in muebles) for t in('machon','caseta','banca')},reparto,'vistas sin usar',[i for i in VISTAS if i not in {k for v in E.values() for k in v}],os.path.getsize(f))
if 'ver' in sys.argv:
    for g in parques:print([round(v) for v in g.bounds],round(g.area),'nuevos',sum(g.contains(Point(q)) for q in puestos),'viejos',sum(g.contains(Point(q[:2])) for q in viejos))
