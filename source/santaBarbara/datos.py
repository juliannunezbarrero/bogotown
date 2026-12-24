"""Santa Bárbara Occidental (punto 53): escribe dist/santaBarbaraDatos.js. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/santaBarbara/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys,glob,gzip
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from fichas import PISOS,VISTAS,MUROS,TIENDAS,FUERA,PARQUES,JUEGOS,TOPE
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in [f'{i}_{j}' for i in range(-7,2) for j in range(-14,-6)] if (d:=abrir(c))}
# De la 116 a la 127 y de la Autopista a la 15 (sector catastral Santa Bárbara Occidental).
ZONA=Polygon([(-1405,-2070),(-826,-2257),(-46,-2378),(-402,-3162),(-1065,-2993),(-1664,-2837)])
P={};E0={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);E0[e[0]]=e;donde[e[0]]=c
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
foto=set()
for c in D:
    f=f'{D0}/edificios/{c}.bin'
    if os.path.exists(f):foto|=set(map(int,json.loads(gzip.decompress(open(f,'rb').read()))['edificios']))
vias=[(v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,l,w in vias]);privado=prep(box(-1800,-3400,200,-1900).difference(unary_union([l.buffer(w+2.95) for _,l,w in vias])))
comercial=unary_union([l for n,l,_ in vias if n=='Avenida Carrera 19' or n=='Calle 122' and l.centroid.x>-1010])
def anillo(g):
    """Contorno limpio con la calle a la izquierda, como las huellas."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(.15).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R(v) for p in r for v in p]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
def semilla(id,k=0):return (math.sin(id%99991*12.9898+k*78.233)*43758.5453)%1
# Cuadras que no tenían receta: ahí todos los edificios de apartamentos van con ficha.
NUEVAS={'-3_-9','-2_-9','-1_-9','-4_-8','-3_-8'}
E={};reparto={}
for id,g in P.items():
    e=E0[id];pisos,uso=PISOS.get(id,e[1]),e[2];vista=id in VISTAS
    if id in foto or id in FUERA or g.area<60:continue
    if not vista and not ZONA.contains(g.representative_point()):continue
    frente_comercial=pisos<=3 and uso in(2,3,5) and g.distance(comercial)<19 and g.area<2500
    # Lo demás que ya viste la receta del barrio se queda: aquí sólo lo visto en foto, el comercio y una parte de los edificios.
    if not vista and not frente_comercial and not (pisos>=(3 if donde[id] in NUEVAS else 5) and uso in(0,1,2) and (donde[id] in NUEVAS or semilla(id,3)<.4)):continue
    if vista:fam,op=VISTAS[id];op=dict(op)
    elif frente_comercial:
        c,a=TIENDAS[int(semilla(id)*len(TIENDAS))];fam,op='local',dict(c=c,a=a)
    else:
        v=semilla(id);fam='balcon' if v<.42 else 'cinta' if v<.64 else 'suelta' if v<.84 else 'franja';op=dict(c=MUROS[int(semilla(id,1)*len(MUROS))])
        if uso==2:fam,op='vidrio',dict(c='#c9c5ba',v='#4a606b',h=1)
        if fam=='franja':op['f']=['#8f9296','#3b3e43','#b98a72'][int(semilla(id,2)*3)]
        if fam=='balcon' and semilla(id,2)<.3:op['b']='ladrillo'
    r=anillo(g);fr=[]
    for i,x,z,X,Z,L,u,v in lados(r):
        if L<1:fr.append(0);continue
        libre=0
        for t in(1.6,4.5,9):
            q=[Point(x+u*L*k+v*t,z+v*L*k-u*t) for k in(.2,.5,.8)]
            if sum(any(llaves[j]!=id and P[llaves[j]].contains(p) for j in arbol.query(p)) for p in q)>1:break
            libre+=1
        calle=0
        if libre==3 or libre and any(calzada.distance(Point(x+u*L*k+v*2,z+v*L*k-u*2))<4 for k in(.5,)):
            for t in range(1,61 if fam!='local' else 77):
                if any(not privado.contains(Point(x+u*L*k+v*t/4,z+v*L*k-u*t/4)) for k in(.02,.25,.5,.75,.98)):calle=t/4;break
        fr.append(R(10+(calle+.1 if fam=='local' else min(6,max(0,calle-.25)))) if calle else min(libre,3))
    # Ático: el último piso se retira de la calle.
    atico=None
    if fam in('balcon','suelta','franja','cinta') and 5<=pisos<=9 and semilla(id,5)<.62:
        q=g.difference(unary_union([LineString([(x,z),(X,Z)]).buffer(2.3,cap_style=2) for i,x,z,X,Z,L,u,v in lados(r) if fr[i]>=10]+[Point(0,0)])).buffer(-.6,join_style=2).buffer(.6,join_style=2)
        if isinstance(q,MultiPolygon):q=max(q.geoms,key=lambda q:q.area)
        if q.area>g.area*.45:atico=plano(anillo(q))
    E.setdefault(donde[id],{})[id]=[fam,op,max(1,pisos),plano(r),fr]+([atico] if atico else []);reparto[fam]=reparto.get(fam,0)+1
# --- Parques lineales: la arboleda que en la aérea cierra copa con copa, faroles por los senderos, juegos y gimnasio ---
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
casas=unary_union(list(P.values()));zonas=[(z[0],[(x/10,y/10) for x,y in z[1]]) for d in D.values() for z in d[2]]
pasto=unary_union([Polygon(q).buffer(.05) for t,q in zonas if t in(1,2) and len(q)>3]);senderos=[LineString(q) for t,q in zonas if t in(6,8) and len(q)>1]
canchas=unary_union([Polygon(q) for t,q in zonas if t==4]+[Point(0,0)]);parques=[g for g in pasto.geoms if any(g.intersects(Point(c).buffer(25)) for c in PARQUES)]
viejos=[(a[0]/10,a[1]/10,a[2]) for d in D.values() for a in d[3]];puestos=[];TT={};k=0
malo=prep(unary_union([casas.buffer(4),calzada.buffer(3.2),canchas.buffer(3),unary_union(senderos).buffer(2)]+[Point(m[1:3]).buffer(6) for m in JUEGOS]))
def sembrar(x,z,h,t,taxon,sep):
    c=celda(x,z)
    if len(TT.get(c,[]))>=TOPE.get(c,99) or any(math.dist((x,z),q)<sep for q in puestos) or any(math.dist((x,z),q[:2])<(sep if q[2]>8 else 2.2) for q in viejos):return
    puestos.append((x,z));TT.setdefault(c,[]).append([R(x),R(z),h,t,taxon])
for g in parques:
    dentro=prep(g.buffer(-3));a,b,c,d=g.bounds
    for i in range(int((c-a)*(d-b)/22)):
        k+=1;x,z=a+(c-a)*azar(k*1.37),b+(d-b)*azar(k*2.71+.4)
        if dentro.contains(Point(x,z)) and not malo.contains(Point(x,z)):sembrar(x,z,R(10+6*azar(k+.3)),4,[1,4,5,6,9,14][int(azar(k+.7)*6)],9.5)
# Un árbol pequeño en los antejardines hondos.
for c,o in E.items():
    for id,(fam,op,pisos,r,fr,*_) in o.items():
        if fam=='local':continue
        pr=[(r[i],r[i+1]) for i in range(0,len(r),2)]
        for i,x,z,X,Z,L,u,v in lados(pr):
            if fr[i]>=13.4 and L>9:
                k+=1;s=L*(.35 if azar(k)<.5 else .92);t=fr[i]-10-1.15;q=Point(x+u*s+v*t,z+v*s-u*t)
                if casas.distance(q)>1.7 and calzada.distance(q)>2.9:sembrar(q.x,q.y,R(4+2.2*azar(k+.3)),4,[8,12,18][int(azar(k+.7)*3)],4)
muebles=[list(m) for m in JUEGOS];faroles=[]
for l in senderos:
    if not any(g.buffer(1).contains(l.centroid) for g in parques):continue
    for i in range(int(l.length//11)):
        a,b=l.interpolate(i*11+4),l.interpolate(i*11+4.6);n=a.distance(b)
        if n<.1:continue
        u,v=(b.x-a.x)/n,(b.y-a.y)/n;x,z=a.x+v*1.6,a.y-u*1.6
        if any(math.dist((x,z),q)<21 for q in faroles) or casas.distance(Point(x,z))<1.5 or calzada.distance(Point(x,z))<3 or any(math.dist((x,z),q[:2])<1.2 for q in viejos) or any(math.dist((x,z),q)<1.2 for q in puestos):continue
        faroles.append((x,z));muebles.append(['luz',R(x),R(z),R(math.atan2(v,u)),len(faroles)%4])
M={}
for m in muebles:M.setdefault(celda(m[1],m[2]),[]).append(m)
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'santaBarbaraDatos.js')
open(f,'w').write(f"""// Lo escribe source/santaBarbara/datos.py: no editar a mano.
// celda -> predio -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 a 3 interior, 10 + fondo del antejardín si da a la calle, ático]
export const edificios={J(E)}
export const arboles={J(TT)}
export const muebles={J(M)}
""")
print({c:len(v) for c,v in sorted(E.items())},'árboles',{c:len(v) for c,v in TT.items()},'faroles',len(faroles),reparto,'vistas sin usar',[i for i in VISTAS if i not in {k for v in E.values() for k in v}],os.path.getsize(f))
