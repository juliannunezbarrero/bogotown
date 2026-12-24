"""Multicentro (punto 52): escribe dist/multicentroDatos.js (fichas de los edificios lado por lado, casas, senderos, plazoletas,
árboles, setos y parqueaderos) y source/predios/cerramientos/multicentro.json. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/multicentro/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys,heapq
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from fichas import T,BAHIAS,PATIOS,PARQUE,ROTONDA,GARITA
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in [f'{i}_{j}' for i in range(-1,3) for j in range(-14,-10)] if (d:=abrir(c))}
ZONA=Polygon([(-62,-3290),(-20,-3362),(58,-3350),(120,-3396),(215,-3462),(262,-3420),(470,-3400),(470,-2975),(330,-3010),(60,-2985),(48,-3090),(-6,-3225)])
P={};pisos={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);pisos[e[0]]=e[1];donde[e[0]]=c
for i in T:assert i in P,('no existe',i)
llaves=list(P);arbol=STRtree([P[k] for k in llaves]);casas=unary_union(list(P.values()))
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,l,w in vias]);anden=unary_union([l.buffer(w+2.75) for _,l,w in vias])
def anillo(g):
    """Contorno limpio con la calle a la izquierda, como las huellas."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(.12).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R(v) for p in r for v in p]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
def concavo(r,i):
    a,b,c=r[i-1],r[i],r[(i+1)%len(r)];return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])<-.05
propios=[i for i,(t,_) in T.items()]
# --- Conjuntos: los bloques de cada manzana, entre calles y senderos públicos; la reja sigue su contorno ---
bloques=[i for i in propios if T[i][0] in('bloque','patio','porteria','foto')]
viejas=[LineString([(x/10,z/10) for x,z in z_[1]]) for d in D.values() for z_ in d[2] if z_[0] in(6,8) and len(z_[1])>1]
publico=anden.buffer(.3).union(unary_union([l.buffer(1.3) for l in viejas]));juntos=[]
for m in box(-70,-3480,470,-2960).difference(publico).geoms:
    suyos=[i for i in bloques if P[i].representative_point().within(m)]
    if sum(P[i].area for i in suyos)<500:continue
    q=unary_union([P[i] for i in suyos]).convex_hull.buffer(.6,join_style=2).intersection(m.union(unary_union([P[i] for i in suyos])))
    juntos.append(max(getattr(q,'geoms',[q]),key=lambda q:q.area))
sueltos=[Point(a[0]/10,a[1]/10) for d in D.values() for a in d[3]]
# --- Senderos: de la calle al patio y del patio a cada punto fijo, por una malla de un metro ---
S=[];fijos={};plazas=[]
def ruta(a,b,muro,zona):
    m=prep(muro);z=prep(zona);x0,y0,x1,y1=zona.bounds;K=lambda p:(round(p[0]-x0),round(p[1]-y0));Q=lambda k:Point(k[0]+x0,k[1]+y0)
    s,t=K(a),K(b);cola=[(0,s)];g={s:0};de={};visto={}
    def libre(k):
        if k not in visto:visto[k]=k in(s,t) or z.contains(Q(k)) and not m.contains(Q(k))
        return visto[k]
    while cola:
        _,k=heapq.heappop(cola)
        if k==t:break
        for i in(-1,0,1):
            for j in(-1,0,1):
                n=(k[0]+i,k[1]+j);c=g[k]+math.hypot(i,j)
                if (i or j) and c<g.get(n,1e9) and libre(n):g[n]=c;de[n]=k;heapq.heappush(cola,(c+math.dist(n,t),n))
    else:return None
    r=[t]
    while r[-1]!=s:r.append(de[r[-1]])
    return LineString([(k[0]+x0,k[1]+y0) for k in r]).simplify(1.1) if len(r)>1 else None
for h in juntos:
    dentro=[i for i in bloques if P[i].representative_point().within(h)]
    # Los patios de parqueo y los edificios sueltos de la 122 no tienen jardín interior.
    if len(dentro)<2 or any(T[i][0]=='patio' or T[i][1].get('s') for i in dentro):continue
    libre=h.difference(unary_union([P[i] for i in dentro]).buffer(2.2));g=max(getattr(libre,'geoms',[libre]),key=lambda q:q.area)
    if g.buffer(-1).is_empty:continue
    # Centro del patio: el punto libre más lejos de los muros.
    r=1
    while not g.buffer(-r-1).is_empty:r+=1
    c=g.buffer(-r+.5).representative_point();centro=(c.x,c.y);muro=unary_union([P[i] for i in dentro]).buffer(1.15)
    if r>3.4:
        q=Point(c).buffer(min(6.5,r-1),4).intersection(g.buffer(1));plazas.append(anillo(q))
    for i in dentro:
        if T[i][0] not in('bloque','foto'):continue
        o=anillo(P[i])
        for k,x,z,X,Z,L,u,v in lados(o):
            # Punto fijo: el fondo de la hendidura entre las dos alas.
            if 1.9<L<7.2 and concavo(o,k) and concavo(o,(k+1)%len(o)):
                a=((x+X)/2+v*1.6,(z+Z)/2-u*1.6)
                if casas.distance(Point(a))<.9:continue
                fijos.setdefault(i,set()).add(k)
                # Al patio, o derecho a la calle o sendero más próximo si queda por fuera.
                q=Point(a);y=[m.interpolate(m.project(q)) for m in viejas if m.distance(q)<30]+[m.interpolate(m.project(q)) for _,m,w in vias if m.distance(q)<34]
                y=[p for p in y if not LineString([a,(p.x,p.y)]).intersects(muro)];y=min(y,key=q.distance,default=None)
                if y is not None and q.distance(y)<max(9,.8*q.distance(c)):
                    l=LineString([a,(y.x,y.y)]).difference(calzada.buffer(2.2));l=max(getattr(l,'geoms',[l]),key=lambda q:q.length)
                else:l=ruta(centro,a,muro,h.buffer(4))
                if l is not None and l.length<75:S.append(l)
    # Salida a la calle más próxima al centro del patio.
    b=min((l.interpolate(l.project(c)) for _,l,w in vias if l.distance(c)<60),key=lambda p:p.distance(c),default=None)
    if b is not None:
        l=ruta(centro,(b.x,b.y),muro.union(casas.buffer(.8)),h.buffer(34))
        if l is not None:
            l=l.difference(calzada.buffer(2.2));l=max(getattr(l,'geoms',[l]),key=lambda q:q.length)
            if l.length>2:S.append(l)
# Une los trazos repetidos: lo que ya cubre otro sendero no se pinta dos veces.
limpios=[];cubierto=unary_union([l.buffer(1.2) for l in viejas]+[Polygon(p).buffer(-.6) for p in plazas]+[casas])
for l in sorted(S,key=lambda l:-l.length):
    q=l.difference(cubierto)
    for t in getattr(q,'geoms',[q]):
        if t.length>1.4:limpios.append(t);cubierto=cubierto.union(t.buffer(1.05))
caminos=unary_union([l.buffer(.87) for l in limpios+viejas]);plazoleta=unary_union([Polygon(p) for p in plazas])
# --- Edificios lado por lado: 0 tapado, 1 culata, 2 cinta, 3 punto fijo; +10 si se ve de cerca desde una calle o sendero ---
visible=unary_union([l.buffer(w+2.6) for _,l,w in vias]+[l.buffer(1) for l in limpios+viejas]+[plazoleta]);E={}
for id in propios:
    tipo,op=T[id];g=P[id];o=anillo(g);cod=[]
    if tipo in('casas','foto'):continue
    for k,x,z,X,Z,L,u,v in lados(o):
        pts=[Point(x+u*L*t+v*.7,z+v*L*t-u*.7) for t in(.15,.5,.85)]
        if L<.4 or sum(any(llaves[j]!=id and pisos[llaves[j]]>=min(3,pisos[id]) and P[llaves[j]].contains(p) for j in arbol.query(p)) for p in pts)>1:cod.append(0);continue
        ve=0
        for t in(.2,.5,.8):
            a=(x+u*L*t+v*.3,z+v*L*t-u*.3);rayo=LineString([a,(a[0]+v*40,a[1]-u*40)]);corte=rayo.intersection(visible)
            if corte.is_empty:continue
            d=Point(a).distance(corte)
            if not LineString([a,(a[0]+v*max(.1,d),a[1]-u*max(.1,d))]).intersects(casas):ve=1
        c=3 if k in fijos.get(id,()) else 2 if L>=11 or tipo!='bloque' and L>=6.5 else 1
        cod.append(c+10*ve)
    piso=max(5,pisos[id]) if tipo!='porteria' else 1
    # Ático: el último piso se retira de las caras de cinta y deja la terraza.
    atico=None
    if tipo=='bloque':
        q=g.difference(unary_union([LineString([(x,z),(X,Z)]).buffer(2.4,cap_style=2) for k,x,z,X,Z,L,u,v in lados(o) if cod[k]%10==2]+[Point(0,0)])).buffer(-.5,join_style=2).buffer(.5,join_style=2)
        if not q.is_empty:
            q=max(getattr(q,'geoms',[q]),key=lambda q:q.area)
            if q.area>g.area*.3:atico=plano(anillo(q))
    E.setdefault(donde[id],{})[id]=[tipo,op,piso,plano(o),cod]+([atico] if atico else [])
# --- Casas: el contorno escalonado se parte en rectángulos, uno por techo ---
C={}
for id in [i for i in propios if T[i][0]=='casas']:
    g=P[id];pesos={}
    for _,x,z,X,Z,L,u,v in lados(anillo(g)):a=round(math.degrees(math.atan2(v,u))%90);pesos[a]=pesos.get(a,0)+L
    ang=max(pesos,key=lambda a:sum(pesos.get((a+k)%90,0) for k in(-2,-1,0,1,2)));t=math.radians(ang);co,si=math.cos(t),math.sin(t)
    q=Polygon([(x*co+z*si,-x*si+z*co) for x,z in g.exterior.coords]).buffer(0);x0,y0,x1,y1=q.bounds;paso=.75;nx,ny=math.ceil((x1-x0)/paso),math.ceil((y1-y0)/paso);p=prep(q)
    M=[[p.contains(Point(x0+(i+.5)*paso,y0+(j+.5)*paso)) for j in range(ny)] for i in range(nx)];rs=[]
    while True:
        # Mayor rectángulo libre de hasta 9 m de lado.
        mejor=(0,);alto=[[0]*(ny+1) for _ in range(nx)]
        for i in range(nx):
            for j in range(ny-1,-1,-1):alto[i][j]=alto[i][j+1]+1 if M[i][j] else 0
        for i in range(nx):
            for j in range(ny):
                m=12
                for k in range(i,min(nx,i+12)):
                    m=min(m,alto[k][j])
                    if not m:break
                    s=(k-i+1)*m
                    if s>mejor[0]:mejor=(s,i,j,k-i+1,m)
        if mejor[0]<14:break
        _,i,j,w,h=mejor
        for a in range(i,i+w):
            for b in range(j,j+h):M[a][b]=False
        rs.append((x0+i*paso,y0+j*paso,w*paso,h*paso))
    for a,b,w,h in rs:
        cx,cy=a+w/2,b+h/2;x,z=cx*co-cy*si,cx*si+cy*co;n=2 if w*h>26 else 1
        fuera=0
        # Lados al aire: abajo, derecha, arriba, izquierda en el marco del grupo.
        for k,(e,f) in enumerate([(cx,b-1),(a+w+1,cy),(cx,b+h+1),(a-1,cy)]):fuera|=(not q.contains(Point(e,f)))<<k
        C.setdefault(celda(x,z),{}).setdefault(id,[]).append([R(x),R(z),R(w),R(h),R(t),n,fuera])
# --- Rejas en los huecos entre fachadas, abiertas donde pasa un sendero o entra una calle ---
rejas=[];abierto=caminos.buffer(1.1).union(anden.buffer(.25))
for h in juntos:
    crema=sum(T[i][1].get('h',0) for i in bloques if P[i].representative_point().within(h))>1
    for t in getattr(b:=h.exterior.difference(casas.buffer(.45)).difference(abierto),'geoms',[b]):
        t=t.simplify(.3)
        if 1.6<t.length<90 and len(t.coords)>1:
            c=h.representative_point();rejas.append(dict(tipo='reja-zocalo',alto=2.1,color='#1d1a18',zocalo='#cfc7b2' if crema else '#a8674d',altoZocalo=.4,dentro=[R(c.x),R(c.y)],puntos=[[R(x),R(z)] for x,z in t.coords]))
json.dump(dict(predio='Multicentro',fuente='Rejas negras sobre bordillo vistas en fotos de calle (Carreras 11C, 11D y 12, jun-2024 y feb-2025); trazado deducido de los huecos entre las huellas de Catastro',dentro=[200,-3200],tramos=rejas),open(os.path.join(A,'..','predios','cerramientos','multicentro.json'),'w'),ensure_ascii=False,separators=(',',':'))
# --- Parqueaderos en batería: detrás del andén, con el andén rebajado ---
B=[];lotes=[];reja=unary_union([LineString(r['puntos']) for r in rejas])
def bahia(x,z,X,Z,sep):
    l=LineString([(x,z),(X,Z)]);n=int(l.length//2.5);u,v=(X-x)/l.length,(Z-z)/l.length;m=l.interpolate(l.length/2)
    mejores=[]
    for s in(1,-1):
        fila=[]
        for k in range(n):
            c=(x+u*(k+.5)*2.5+v*s*sep,z+v*(k+.5)*2.5-u*s*sep);q=LineString([(c[0]-v*s*2.4,c[1]+u*s*2.4),(c[0]+v*s*2.4,c[1]-u*s*2.4)]).buffer(1.2,cap_style=2)
            if not q.intersects(casas.buffer(.3)) and not q.intersects(anden) and not q.intersects(reja.buffer(.2)):fila.append([R(c[0]),R(c[1]),R(math.atan2(v*s,u*s))])
        mejores.append(fila)
    return max(mejores,key=len)
for b in BAHIAS:
    m=LineString([b[:2],b[2:]]).centroid;w,l=min(((w,l) for _,l,w in vias if l.distance(m)<25),key=lambda q:q[1].distance(m))
    a,c=(l.interpolate(l.project(Point(p))) for p in(b[:2],b[2:]))
    if a.distance(c)<5:continue
    f=bahia(a.x,a.y,c.x,c.y,w+2.85+2.5)
    if f:B.append(f)
patio=[bahia(*p,0) for p in PATIOS];B+=[f for f in patio if f]
cupos=unary_union([Point(c[:2]).buffer(3) for f in B for c in f]+[Point(0,0)])
# --- Árboles: hileras del antejardín y copas de los patios ---
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
canchas=unary_union([Polygon([(x/10,z/10) for x,z in q[1]]) for d in D.values() for q in d[2] if q[0]==4]).buffer(1.6)
malo=prep(unary_union([casas.buffer(2.5),calzada.buffer(2.95),caminos.buffer(.5),plazoleta.buffer(-1.5),cupos,canchas,Point(ROTONDA).buffer(7),Point(GARITA[:2]).buffer(4)]));puestos=[(p.x,p.y) for p in sueltos];TT={};k=0
def sembrar(x,z,h,copa,sep):
    if malo.contains(Point(x,z)) or not ZONA.contains(Point(x,z)) or any((x-a)**2+(z-b)**2<sep*sep for a,b in puestos):return
    puestos.append((x,z));TT.setdefault(celda(x,z),[]).append([R(x),R(z),h,copa,1+int(azar(k+.9)*3)])
for nombre,l,w in vias:
    if not l.intersects(ZONA) or 'Avenida' in (nombre or ''):continue
    for s in(1,-1):
        for i in range(int(l.length//8.5)+1):
            k+=1;d=(i+.5+.35*(azar(k)-.5))*8.5
            if d>l.length:continue
            a,b=l.interpolate(max(0,d-.5)),l.interpolate(min(l.length,d+.5));n=a.distance(b)
            if n<.1:continue
            p=l.interpolate(d);u,v=(b.x-a.x)/n,(b.y-a.y)/n;o=(w+3.7+1.2*azar(k+.2))*s;sembrar(p.x+v*o,p.y-u*o,R(7+4*azar(k+.3)),3+int(azar(k+.7)*2),8.4)
for h in juntos:
    x0,z0,x1,z1=h.buffer(5).bounds
    for i in range(int((x1-x0)*(z1-z0)/26)):
        k+=1;x,z=x0+(x1-x0)*azar(k*1.37),z0+(z1-z0)*azar(k*2.71+.4)
        if h.buffer(5).contains(Point(x,z)):sembrar(x,z,R(6+6*azar(k+.3)),3+int(azar(k+.7)*2),9.5)
# El prado arbolado entre las canchas y las torres, con un claro para los perros.
prado=Polygon([(376,-3304),(428,-3312),(448,-3290),(440,-3250),(398,-3246)]).difference(Point(428,-3270).buffer(7.5))
for i in range(60):
    k+=1;x,z=376+72*azar(k*1.37),-3312+66*azar(k*2.71+.4)
    if prado.contains(Point(x,z)):sembrar(x,z,R(8+5*azar(k+.3)),4,8.8)
# --- Setos: el separador de la 124 y los antejardines de las porterías ---
setos=[]
c124=[l for n,l,w in vias if n=='Calle 124' and l.intersects(box(108,-3262,284,-3170))];antes=None
for x in range(112,252,4):
    zs=sorted(p.y for l in c124 for p in [l.intersection(LineString([(x,-3300),(x,-3150)]))] if p.geom_type=='Point')
    p=(x,(zs[0]+zs[-1])/2) if len(zs)>1 and 7.5<zs[-1]-zs[0]<17 else None
    if p and antes and calzada.distance(LineString([p,antes]))>.7:setos.append([R(v) for q in(antes,p) for v in q])
    antes=p
# Pisos duros de ladrillo: el patio de parqueo de los edificios rojos y el suelo entre las casas.
duros=[LineString([p[:2],p[2:]]).buffer(9.5,cap_style=3) for p in PATIOS];duros=[unary_union(duros).difference(unary_union([P[i] for i in propios if T[i][0]=='patio']).buffer(.02))]
duros+=[P[i].buffer(2,join_style=2).buffer(1.2,join_style=2).buffer(-1.2,join_style=2) for i in propios if T[i][0]=='casas']
suelos=[]
for g in duros:
    g=g.difference(anden.buffer(.05)).difference(unary_union([l.buffer(.9) for l in viejas]))
    for q in getattr(g,'geoms',[g]):
        if q.area>20:suelos.append(anillo(Polygon(q.exterior).simplify(.5)))
# --- Bancas y faroles por los senderos y las plazoletas ---
muebles=[list(m) for m in PARQUE];puesto=[]
def mueble(tipo,x,z,a,v,libre,sep):
    p=Point(x,z)
    if casas.distance(p)<libre or calzada.distance(p)<3 or canchas.contains(p) or cupos.contains(p) or any(t==tipo and math.dist(q,(x,z))<sep for t,q in puesto) or any(math.dist(q,(x,z))<1.3 for _,q in puesto) or any(math.dist(q,(x,z))<1 for q in puestos):return
    puesto.append((tipo,(x,z)));muebles.append([tipo,R(x),R(z),R(a),v])
for l in limpios+[l for l in viejas if l.intersects(ZONA) and l.length>18]:
    for i in range(1,int(l.length//9)+1):
        d=i*9-3;a,b=l.interpolate(d-.4),l.interpolate(d+.4);n=a.distance(b)
        if n<.1 or not ZONA.contains(a):continue
        u,v=(b.x-a.x)/n,(b.y-a.y)/n;s=1 if i%2 else -1;ang=math.atan2(v,u)
        if i%2:mueble('luz',a.x+v*1.5*s,a.y-u*1.5*s,ang+(0 if s>0 else math.pi),i,1.2,42)
        else:mueble('banca',a.x+v*1.75*s,a.y-u*1.75*s,ang+(0 if s>0 else math.pi),i,1.5,52)
for i,p in enumerate(plazas):
    c=Polygon(p).centroid;r=math.sqrt(Polygon(p).area/math.pi)-.7
    for a in(.6,3.7):mueble('banca',c.x+r*math.cos(a),c.y+r*math.sin(a),a+math.pi/2,i,1.2,3)
    mueble('luz',c.x+r*math.cos(1.6),c.y+r*math.sin(1.6),0,i,1.2,3)
def porCelda(l,f):
    o={}
    for e in l:o.setdefault(celda(*f(e)),[]).append(e)
    return o
senderos=porCelda([[[R(x),R(z)] for x,z in l.coords] for l in limpios],lambda l:l[len(l)//2])
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(A,'..','..','dist','multicentroDatos.js')
open(f,'w').write(f"""// Lo escribe source/multicentro/datos.py: no editar a mano.
// celda -> predio -> [tipo, opciones, pisos, contorno, lado -> 0 tapado, 1 culata, 2 cinta, 3 punto fijo (+10: a la vista de cerca), ático]
export const edificios={J(E)}
// celda -> predio -> casas [x, z, ancho, fondo, giro, pisos, lados al aire]
export const casas={J(C)}
export const senderos={J(senderos)}
export const plazoletas={J(porCelda([[[R(x),R(z)] for x,z in p] for p in plazas+suelos],lambda p:p[0]))}
export const arboles={J(TT)}
export const setos={J(porCelda(setos,lambda s:((s[0]+s[2])/2,(s[1]+s[3])/2)))}
export const muebles={J(porCelda(muebles,lambda m:(m[1],m[2])))}
export const bahias={J(porCelda(B,lambda b:b[len(b)//2][:2]))}
export const rotonda={J(ROTONDA)},garita={J(GARITA)}
""")
print({c:len(v) for c,v in E.items()},'casas',{c:sum(map(len,v.values())) for c,v in C.items()},'conjuntos',len(juntos),'senderos',len(limpios),'fijos',sum(map(len,fijos.values())),'plazoletas',len(plazas),'rejas',len(rejas),'árboles',{c:len(v) for c,v in TT.items()},'setos',len(setos),'muebles',len(muebles),'cupos',[len(b) for b in B],os.path.getsize(f))
if '-v' in sys.argv:json.dump(dict(juntos=[list(h.exterior.coords) for h in juntos],rejas=[r['puntos'] for r in rejas],senderos=[list(l.coords) for l in limpios],plazas=plazas,arboles=puestos,setos=setos,cupos=[c for f in B for c in f],muebles=muebles,casas=[q for v in C.values() for l in v.values() for q in l]),open(sys.argv[-1],'w'))
