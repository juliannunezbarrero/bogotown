"""Lindaraja (punto 49): escribe dist/lindarajaDatos.js (vías internas, senderos, parque, árboles, muros, porterías, cupos y
edificios por familia). Las celdas del mapa sólo se leen. Las vías privadas salen de source/lindaraja/osm.json (OpenStreetMap, ODbL).
Uso: uv run -q --with shapely python -I source/lindaraja/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
import fichas as F
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,linemerge
from shapely.strtree import STRtree
from shapely.prepared import prep
from shapely import affinity
R=lambda v:round(v,1);R2=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
caja=lambda c:(lambda i,j:box(i*256-128,j*256-243,i*256+128,j*256+13))(*map(int,c.split('_')))
D={c:d for c in [f'{i}_{j}' for i in range(-21,-15) for j in range(-12,-6)] if (d:=abrir(c))}
P={};pisos={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);pisos[e[0]]=e[1];donde[e[0]]=c
llaves=list(P);arbol=STRtree([P[k] for k in llaves]);casas=unary_union(list(P.values()))
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,l,w in vias]);anden=unary_union([l.buffer(w+2.75) for _,l,w in vias])
senderoJuego=unary_union([LineString([(x/10,z/10) for x,z in q[1]]) for d in D.values() for q in d[2] if q[0] in(6,8) and len(q[1])>1])
canchas=unary_union([Polygon([(x/10,z/10) for x,z in q[1]]).buffer(0) for d in D.values() for q in d[2] if q[0]==4])
agua=unary_union([LineString([(x/10,z/10) for x,z in q[1]]).buffer(1.4) for d in D.values() for q in d[2] if q[0] in(9,10) and len(q[1])>1])
OSM=json.load(open(os.path.join(A,'osm.json')))
lineas=lambda g:[l for l in getattr(g,'geoms',[g]) if l.geom_type=='LineString' and l.length>.6]
def suave(l,k=2):
    """Redondea los quiebres del eje (Chaikin), dejando fijas las puntas."""
    p=list(l.coords)
    for _ in range(k):
        if len(p)<3:break
        q=[p[0]]
        for i,(a,b) in enumerate(zip(p,p[1:])):
            if i:q.append((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25))
            if i<len(p)-2:q.append((a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))
        p=q+[p[-1]]
    return LineString(p).simplify(.12)
# --- Vías internas y senderos: [tono, medio ancho, puntos], cortados por celda ---
V=[]
for tono,w,p in [(t,w,OSM[i][1]) for t,w,ids in F.VIAS for i in ids.split()]+F.EXTRA:
    l=suave(LineString(p))
    for t in lineas(l.difference(unary_union([calzada.buffer(.2)]+[Polygon(p).buffer(-w*.6) for p in F.PISOS]))):V.append((tono,w,t))
S=[(m,w,suave(LineString(p))) for m,w,p in F.SENDEROS]
alto=LineString(OSM[F.OSM_SENDERO][1])
S.append(('L',.95,suave(LineString([p for p in alto.coords if p[0]<-4621]+[(-4621,-2328.6)]))))
interno=unary_union([l.buffer(w) for _,w,l in V]+[Polygon(p) for p in F.PISOS])
malla=unary_union([l.buffer(w) for _,w,l in S])
# Lo que un edificio de Catastro pisa del eje dibujado en OSM se corta ahí.
def porCelda(l,f):
    o={}
    for e in l:o.setdefault(f(e),[]).append(e)
    return o
def cortar(L):
    o={}
    for c in D:
        q=caja(c)
        for t,w,l in L:
            if not l.intersects(q):continue
            for s in lineas(l.difference(casas.buffer(.25)).intersection(q)):o.setdefault(c,[]).append([t,w,[[R2(x),R2(z)] for x,z in s.coords]])
    return o
# --- Mobiliario ---
muebles=[[t,R2(x),R2(z),a,v] for t,x,z,a,v in F.MUEBLES]
# Faroles de las vías internas, al borde y de un solo lado.
farol=[]
for tono,w,l in V:
    if tono=='A':continue
    for k in range(int(l.length//34)+1):
        d=17+34*k
        if d>l.length-3:break
        a,b=l.interpolate(d-.5),l.interpolate(d+.5);n=a.distance(b);u,v=(b.x-a.x)/n,(b.y-a.y)/n;p=Point(l.interpolate(d).x+v*(w+.9),l.interpolate(d).y-u*(w+.9))
        # El brazo del farol sale hacia +z de su marco: se gira para que mire a la vía.
        if casas.distance(p)<1.2 or calzada.distance(p)<3 or interno.distance(p)<.5 or any(p.distance(q)<20 for q in farol):continue
        farol.append(p);muebles.append(['luz',R2(p.x),R2(p.y),R2(math.atan2(v,u)),1])
# --- Edificios por familia: contorno, lados y rectángulos de cubierta ---
def anillo(g):
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(.12).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    # `simplify` no toca el vértice donde empieza el anillo.
    k=0
    while len(r)>4 and k<len(r):
        a0,b0,c0=r[k-1],r[k],r[(k+1)%len(r)];L=math.dist(a0,c0) or 1
        if abs((c0[0]-a0[0])*(b0[1]-a0[1])-(c0[1]-a0[1])*(b0[0]-a0[0]))/L<.1:r.pop(k)
        else:k+=1
    return r if a>0 else r[::-1]
plano=lambda r:[R2(v) for p in r for v in p]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
visible=unary_union([l.buffer(w) for _,l,w in vias]+[interno,malla]);E={};C={};sendas=[]
def rectangulos(g,ang,lado=12):
    """Parte un contorno escalonado en rectángulos alineados, el mayor primero."""
    t=math.radians(ang);co,si=math.cos(t),math.sin(t)
    q=Polygon([(x*co+z*si,-x*si+z*co) for x,z in g.exterior.coords]).buffer(0);x0,y0,x1,y1=q.bounds;paso=.75;nx,ny=math.ceil((x1-x0)/paso),math.ceil((y1-y0)/paso);p=prep(q)
    M=[[p.contains(Point(x0+(i+.5)*paso,y0+(j+.5)*paso)) for j in range(ny)] for i in range(nx)];rs=[]
    while True:
        mejor=(0,);h=[[0]*(ny+1) for _ in range(nx)]
        for i in range(nx):
            for j in range(ny-1,-1,-1):h[i][j]=h[i][j+1]+1 if M[i][j] else 0
        for i in range(nx):
            for j in range(ny):
                m=lado
                for k in range(i,min(nx,i+lado)):
                    m=min(m,h[k][j])
                    if not m:break
                    if (k-i+1)*m>mejor[0]:mejor=((k-i+1)*m,i,j,k-i+1,m)
        if mejor[0]<14:break
        _,i,j,w,d=mejor
        for a in range(i,i+w):
            for b in range(j,j+d):M[a][b]=False
        rs.append((x0+i*paso,y0+j*paso,w*paso,d*paso))
    return rs,q,co,si
def eje(g):
    pesos={}
    for _,x,z,X,Z,L,u,v in lados(anillo(g)):a=round(math.degrees(math.atan2(v,u))%90);pesos[a]=pesos.get(a,0)+L
    return max(pesos,key=lambda a:sum(pesos.get((a+k)%90,0) for k in(-2,-1,0,1,2)))
for id,(tipo,op) in F.T.items():
    g=P[id];o=anillo(g);op=dict(op)
    if tipo in('hilera','quinta'):
        rs,q,co,si=rectangulos(g,eje(g),12 if tipo=='hilera' else 17)
        for a,b,w,h in rs:
            cx,cy=a+w/2,b+h/2;x,z=cx*co-cy*si,cx*si+cy*co;fuera=0;frente=[9e9,0]
            for k,(e,f) in enumerate([(cx,b-1),(a+w+1,cy),(cx,b+h+1),(a-1,cy)]):
                n=[(0,-1),(1,0),(0,1),(-1,0)][k];m=(w if k%2==0 else h)*.32
                if all(q.contains(Point(e+n[1]*s,f+n[0]*s)) for s in(-m,0,m)):continue
                fuera|=1<<k;r=(h if k%2==0 else w)/2;p=lambda s:((cx+n[0]*s)*co-(cy+n[1]*s)*si,(cx+n[0]*s)*si+(cy+n[1]*s)*co)
                y=LineString([p(r+.3),p(r+26)]).intersection(interno if tipo=='hilera' else visible);frente=min(frente,[Point(p(r)).distance(y) if not y.is_empty else 9e8,k])
            C.setdefault(celda(x,z),{}).setdefault(id,[]).append([R2(x),R2(z),R2(w),R2(h),round(math.atan2(si,co),3),(1 if w*h>29 else 0) if tipo=='hilera' else F.PISOS_DE.get(id,min(2,pisos[id])),fuera,frente[1] if frente[0]<9e8 else -1])
        E.setdefault(donde[id],{})[id]=[tipo,op,3 if tipo=='hilera' else min(2,pisos[id]),plano(o),[0]*len(o)];continue
    cod=[];cerca=[]
    for k,x,z,X,Z,L,u,v in lados(o):
        pts=[Point(x+u*L*t+v*.7,z+v*L*t-u*.7) for t in(.15,.5,.85)]
        if L<.4 or sum(any(llaves[j]!=id and pisos[llaves[j]]>=min(3,pisos[id]) and P[llaves[j]].contains(p) for j in arbol.query(p)) for p in pts)>1:cod.append(0);continue
        d=99
        for t in(.2,.5,.8):
            a=(x+u*L*t+v*.3,z+v*L*t-u*.3);rayo=LineString([a,(a[0]+v*38,a[1]-u*38)]).intersection(visible)
            if rayo.is_empty:continue
            q=Point(a).distance(rayo)
            if not LineString([a,(a[0]+v*max(.1,q),a[1]-u*max(.1,q))]).intersects(casas):d=min(d,q)
        cod.append(2 if d<38 else 1);
        if L>2.6:
            m=Point(x+u*L/2+v*.3,z+v*L/2-u*.3);cerca.append((m.distance(interno)-min(L,8)*.4,k,m,(u,v)))
    # Entrada: el lado con vía interna más próxima; de ahí sale la senda de ladrillo hasta la calzada.
    if cerca:
        _,k,m,(u,v)=min(cerca,key=lambda c:c[:2]);op['e']=k;b=interno.boundary.interpolate(interno.boundary.project(m));l=LineString([(m.x,m.y),(m.x+v*1.6,m.y-u*1.6),(b.x,b.y)])
        if 1<l.length<26 and not LineString([(m.x+v*.4,m.y-u*.4),(m.x+v*1.6,m.y-u*1.6),(b.x,b.y)]).intersects(casas):sendas.append(('L',.8,l))
    ficha=[tipo,op,F.PISOS_DE.get(id,pisos[id]),plano(o),cod]
    if tipo=='blanca':
        q=g.buffer(-2.3,join_style=2);q=max(getattr(q,'geoms',[q]),key=lambda q:q.area) if not q.is_empty else None
        if q is not None and q.area>40:ficha.append(plano(anillo(q.simplify(.8))))
    if tipo=='barril':
        t=math.radians(eje(g));c=g.minimum_rotated_rectangle;r=list(c.exterior.coords);a,b=[(math.dist(r[i],r[i+1]),i) for i in(0,1)];(L,i),(W,_)=max(a,b),min(a,b)
        u,v=(r[i+1][0]-r[i][0])/L,(r[i+1][1]-r[i][1])/L;m=c.centroid;ficha.append([R2(m.x),R2(m.y),R2(L),R2(W),round(math.atan2(v,u),3)])
    E.setdefault(donde[id],{})[id]=ficha
S=[(t,w,q) for t,w,l in S+sendas for q in lineas(l.difference(anden.buffer(-.15)))];malla=unary_union([l.buffer(w) for _,w,l in S])
# --- Cupos de los parqueaderos: filas [x, z, X, Z] por donde va el centro de los carros, y hacia dónde miran ---
B=[]
for x,z,X,Z,lado in F.FILAS:
    L=math.hypot(X-x,Z-z);u,v=(X-x)/L,(Z-z)/L;n=max(1,int(L//2.55));fila=[]
    for k in range(n):
        a=x+u*(k+.5)*L/n,z+v*(k+.5)*L/n;q=LineString([(a[0]-v*2.4,a[1]+u*2.4),(a[0]+v*2.4,a[1]-u*2.4)]).buffer(1,cap_style=2)
        if not q.intersects(casas.buffer(.3)):fila.append([R2(a[0]),R2(a[1]),R2(math.atan2(v*lado,u*lado))])
    if fila:B.append(fila)
cupos=unary_union([Point(c[:2]).buffer(3) for f in B for c in f]+[Point(0,0)])
# --- Árboles: el dosel del parque, con sus claros, y las hileras de los conjuntos ---
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
sueltos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]]
claros=unary_union([Point(x,z).buffer(r) for x,z,r in F.CLAROS]+[Polygon(F.PLAZOLETA['p']).buffer(2.5)])
malo=prep(unary_union([casas.buffer(3),calzada.buffer(3),interno.buffer(1.2),malla.buffer(.9),cupos,canchas.buffer(2.5),agua,claros]+[Point(m[1:3]).buffer(1.6) for m in muebles]+[LineString(p).buffer(1) for _,p in F.MUROS]+[Point(g[1:3]).buffer(4) for g in F.GARITAS]));puestos=list(sueltos);TT={};k=0
for contorno,sep in F.DOSEL:
    g=Polygon(contorno).buffer(0);x0,z0,x1,z1=g.bounds;q=prep(g)
    for i in range(int((x1-x0)*(z1-z0)/14)):
        k+=1;x,z=x0+(x1-x0)*azar(k*1.37),z0+(z1-z0)*azar(k*2.71+.4);p=Point(x,z)
        if not q.contains(p) or malo.contains(p) or any((x-a)**2+(z-b)**2<sep*sep for a,b in puestos):continue
        puestos.append((x,z));TT.setdefault(celda(x,z),[]).append([R(x),R(z),R(8+6*azar(k+.3)),3+int(azar(k+.7)*3)])
boyaca=linemerge([l for n,l,w in vias if n=='Avenida Carrera 72' and 2.3<w<2.5 and -4360<l.centroid.x<-4284 and -2560<l.centroid.y<-2080])
for tipo,z0,z1 in F.BORDES:
    pts=[]
    for q in range(int(abs(z1-z0)//4)+2):
        z=max(z1,z0-q*4);c=[p for g in getattr(boyaca,'geoms',[boyaca]) for p in [g.intersection(LineString([(-4400,z),(-4270,z)]))] if p.geom_type=='Point']
        if c:pts.append((min(p.x for p in c)-2.38-3.05,z))
    if len(pts)>1:F.MUROS.append([tipo,[list(p) for p in pts]])
def porTramo(L):
    """Muros y setos cortados por celda, sin pisar calzadas, casas ni vías internas."""
    o={}
    for t,p in L:
        l=LineString(p).difference(unary_union([calzada.buffer(2.7),casas.buffer(.15),interno.buffer(.3)]))
        for c in D:
            for s in lineas(l.intersection(caja(c))):o.setdefault(c,[]).append([t,[[R2(x),R2(z)] for x,z in s.coords]])
    return o
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(A,'..','..','dist','lindarajaDatos.js')
enc=lambda x,z:celda(x,z)
open(f,'w').write(f"""// Lo escribe source/lindaraja/datos.py: no editar a mano. Vías privadas: © colaboradores de OpenStreetMap (ODbL).
// celda -> [tono, medio ancho, eje]: A asfalto, O adoquín oscuro, N adoquín naranja, L ladrillo del parque, T tierra
export const caminos={J({c:v for c,v in cortar(V+S).items()})}
export const pisosDuros={J(porCelda(F.PISOS,lambda p:enc(sum(a for a,_ in p)/len(p),sum(b for _,b in p)/len(p))))}
// celda -> predio -> [familia, opciones, pisos, contorno, lado -> 0 tapado, 1 lejos de una vía, 2 a la vista, ático o marco]
export const edificios={J(E)}
// celda -> predio -> casas en hilera [x, z, ancho, fondo, giro, con tejado, lados al aire, lado de la calle]
export const hileras={J(C)}
export const arboles={J(TT)}
export const muebles={J(porCelda(muebles,lambda m:enc(m[1],m[2])))}
export const muros={J(porTramo(F.MUROS))}
export const garitas={J(porCelda(F.GARITAS,lambda g:enc(g[1],g[2])))}
export const bahias={J(porCelda(B,lambda b:enc(*b[len(b)//2][:2])))}
export const puentes={J(porCelda(F.PUENTES,lambda p:enc(*p[:2])))}
export const canchas={J(porCelda(F.CANCHAS,lambda p:enc(*p[1:3])))}
export const plazoleta={J(F.PLAZOLETA)}
""")
print('vías',round(sum(l.length for _,_,l in V)),'m; senderos',round(sum(l.length for _,_,l in S)),'m; edificios',{c:len(v) for c,v in E.items()},'hileras',{c:sum(map(len,v.values())) for c,v in C.items()},'árboles',{c:len(v) for c,v in TT.items()},'cupos',sum(map(len,B)),os.path.getsize(f),'bytes')
