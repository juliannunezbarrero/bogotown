"""Niza (punto 48): escribe dist/nizaDatos.js con la ficha de cada casa (familia, frente, cuerpos y agua del techo), los patios
de los racimos, porterías, cercas de los parques y árboles del censo. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely,numpy python -I source/niza/datos.py   (idempotente, unos segundos)"""
import json,math,os,sys,random,re,glob,gzip
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas'),os.path.join(A,'..')]
from celdas import abrir
from respetar import nombrados
from zonas import ANTIGUA,RACIMO,OCHO,NORTE,VILLAS
from arbolado import forma
from perfiles_arbolado import perfil
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,split
from shapely.strtree import STRtree
SALIDA=os.path.join(A,'..','..','dist','nizaDatos.js')
CELDAS=[f'{i}_{j}' for i in range(-18,-9) for j in range(-13,-3)]
R=lambda v:round(v,1)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in CELDAS if (d:=abrir(c))}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
def vecinos(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
vias=[(v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100,v[1]) for d in D.values() for v in d[0] if len(v[3])>1]
calzada=unary_union([l.buffer(w) for _,l,w,_ in vias])
osm=json.load(open(os.path.join(A,'osm.json')))
def ajenos():
    """Como nombrados(), sin contar lo que escribe este mismo guion."""
    s=nombrados()
    if not os.path.exists(SALIDA):return s
    n=lambda t:set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',t)));mio=n(open(SALIDA).read());otro=set()
    for f in glob.glob(os.path.dirname(SALIDA)+'/*.js'):
        if not os.path.basename(f).startswith(('casas','cerramientosDatos','patioMercado','nizaDatos')):otro|=n(open(f,encoding='utf8').read())
    for f in glob.glob(os.path.dirname(SALIDA)+'/edificios/*.bin'):
        b=open(f,'rb').read();otro|=n((gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b).decode('latin1'))
    return s-(mio-otro)
AJENOS=ajenos()
techos=json.load(open(os.path.join(A,'techos.json')))
zonas=dict(antigua=ANTIGUA,racimo=RACIMO,ocho=OCHO,norte=NORTE,villas=VILLAS)
def anillo(g,t=.12):
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R(v) for p in r for v in p]
# --- Patios: el eje de servicio de cada racimo, ensanchado hasta los antejardines ---
# El parqueadero de la Av. Suba con 124 no es un racimo.
servicio=[l for t,p in osm['vias'] if t=='patio' and not (l:=LineString(p)).intersects(box(-3475,-2175,-3395,-2100))]
# Lo que cae debajo de una casa no se ve: el contorno queda de pocas esquinas.
patios=unary_union([l.simplify(.4).buffer(4.3,cap_style=2,join_style=2) for l in servicio]).difference(calzada.buffer(.2)).simplify(.5)
# --- Frentes: la calle local o el patio más cercano; en Niza Norte también los senderos ---
senderos=[(z[0],LineString([(x/10,y/10) for x,y in z[1]])) for d in D.values() for z in d[2] if z[0] in(6,8) and len(z[1])>1]
locales=[(l,w) for n,l,w,c in vias if not n.startswith(('Av','Transversal 60')) and n not in('Conector','Vía de servicio')]
acceso=dict(antigua=locales,racimo=locales+[(l,4.3) for l in servicio],ocho=locales+[(l,4.3) for l in servicio],villas=locales)
acceso['norte']=locales+[(l,1.5) for _,l in senderos]
indice={k:STRtree([l for l,_ in v]) for k,v in acceso.items()}
def codigos(r,id,g):
    """Lado -> aire que tiene: 0 pegado a otra casa, 1 patio angosto, 2 abierto."""
    o=[];n=len(r)
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<.8:o.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;c=0
        for t in(1.1,4):
            q=[Point(x+u*L*k+v*t,z+v*L*k-u*t) for k in(.2,.5,.8)]
            if sum(bool(vecinos(p,id)) or g.contains(p) for p in q)>1:break
            c+=1
        o.append(c)
    return o
def frente(r,cod,k):
    """El lado abierto que mira de lleno al acceso más cercano, y cuánto hay de ahí al borde de la calzada o del patio."""
    mejor=None;n=len(r)
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<2.4 or not cod[i]:continue
        u,v=(X-x)/L,(Z-z)/L;m=Point((x+X)/2,(z+Z)/2)
        for j in indice[k].query(m.buffer(30)):
            l,w=acceso[k][j];q=l.interpolate(l.project(m));d=q.distance(m)
            if d<.3 or ((q.x-m.x)*v-(q.y-m.y)*u)/d<.8:continue
            s=d-w-min(L,8)*.7
            if mejor is None or s<mejor[0]:mejor=(s,i,max(.3,d-w))
    return mejor
E={};cuenta={};sin=0
for id,g in sorted(P.items()):
    k=next((n for n,q in zonas.items() if q.contains(g.centroid)),None);e=predios[id]
    if not k or id in AJENOS or e[1]>3 or not 38<g.area<(420 if k!='norte' else 520):continue
    r=random.Random(id);ring=anillo(g);cod=codigos(ring,id,g);f=frente(ring,cod,k)
    if not f:
        # Sin salida clara (interior de manzana): el lado abierto más largo.
        a=[(math.dist(ring[i],ring[(i+1)%len(ring)]),i) for i in range(len(ring)) if cod[i]] or [(math.dist(ring[i],ring[(i+1)%len(ring)]),i) for i in range(len(ring))]
        f=(0,max(a)[1],1);sin+=1
    i,D0=f[1],R(min(12,f[2]));(x,z),(X,Z)=ring[i],ring[(i+1)%len(ring)];L=math.hypot(X-x,Z-z);u,v=(X-x)/L,(Z-z)/L
    fondo=lambda p:(p[0]-x)*-v+(p[1]-z)*u
    d0=min(map(fondo,ring));d1=max(map(fondo,ring));H=d1-d0
    # Agua del techo: alto en el borde d0 y caída por metro. Dos aguas: el predio se parte por la cumbrera.
    pisos=2 if k in('ocho','racimo') else max(2,e[1]) if k in('antigua','villas') else e[1];teja=techos.get(str(id),0);alto=.35+2.72*pisos if k!='ocho' else 7.7
    piezas=[]
    if k=='ocho':piezas=[(g,alto,-(alto-(3.4 if H>9 else 5))/max(H,6),d0)]
    elif k=='norte' or teja==1 and H>6 and k!='villas':
        m=(d0+d1)/2;pend=.34 if k=='norte' else .2;sube=min(1.9,pend*H/2);y0=alto-(.25 if k=='norte' else .1)
        a=(x-v*m-u*200,z+u*m-v*200);b=(x-v*m+u*200,z+u*m+v*200);partes=[q for q in split(g,LineString([a,b])).geoms if q.area>1.5]
        for q in partes:
            c=fondo(q.centroid.coords[0]);piezas.append((q,y0,sube/(H/2),d0) if c<m else (q,y0+2*sube,-sube/(H/2),d0))
    else:piezas=[(g,alto,-(.09 if k=='racimo' else .06),d0)]
    # Primero el cuerpo del frente: de ahí salen el alero y la chimenea.
    piezas.sort(key=lambda t:fondo(t[0].centroid.coords[0]))
    o=[]
    for q,h,p,d in piezas:
        t=anillo(q);partido=len(piezas)>1
        c=codigos(t,id,q) if partido else cod
        # Entre las dos aguas no hay muro.
        if partido:c=[3 if abs(fondo(t[j])-m)<.12 and abs(fondo(t[(j+1)%len(t)])-m)<.12 else c[j] for j in range(len(t))]
        o.append([plano(t),c,round(h,2),round(p,3),R(d)])
    # Frente en metros sobre el terreno: punto, rumbo y largo; antejardín; techo (0 gris, 1 teja, 2 claro).
    E.setdefault(donde[id],{})[id]=[k,pisos,[round(x,2),round(z,2),round(u,3),round(v,3),R(L),D0],teja,o];cuenta[k]=cuenta.get(k,0)+1
# Bloques grandes de las tres celdas que no tenían receta: siguen como estaban. Con su número aquí, publicar.py los respeta.
intactos=sorted(id for id,g in P.items() if donde[id] in('-14_-10','-13_-10','-12_-10') and g.area>=420 and id not in AJENOS)
# --- Patios por celda ---
def partes(g,minimo=4):
    for q in getattr(g,'geoms',[g]):
        if q.geom_type=='Polygon' and q.area>minimo:yield q
def simple(q):
    """Sin huecos: un patio con hueco se parte por la mitad."""
    if not q.interiors:yield q;return
    c=q.interiors[0].centroid;x0,z0,x1,z1=q.bounds
    for b in(box(x0-1,z0-1,c.x,z1+1),box(c.x,z0-1,x1+1,z1+1)):
        for t in partes(q.intersection(b)):yield from simple(t)
S={}
def losa(g,tipo):
    for c in CELDAS:
        i,j=map(int,c.split('_'));b=box(i*256-128,j*256-243,i*256+128,j*256+13)
        if not b.intersects(g):continue
        for q in partes(g.intersection(b)):
            for t in simple(q):S.setdefault(c,[]).append([tipo,plano(anillo(t,.5))])
losa(patios,5)
todas=unary_union(list(zonas.values()))
macizo=unary_union([g for k,g in P.items() if todas.buffer(20).intersects(g)]).buffer(.95)
# --- Porterías: donde OpenStreetMap marca una puerta sobre un patio, junto a la calle ---
G={}
for x,z in osm['puertas']:
    p=Point(x,z);l=min(servicio,key=lambda l:l.distance(p))
    if l.distance(p)>2.5 or not RACIMO.buffer(25).union(OCHO.buffer(10)).contains(p):continue
    # La puerta va detrás del andén, a lo ancho del paso que dejan las casas; adentro queda el patio.
    s=l.project(p);q=l.interpolate(s);o,w=min(((o,w) for o,w in locales),key=lambda t:t[0].distance(q));d=o.distance(q)-w
    if d>25:continue
    dentro=1 if o.distance(l.interpolate(min(l.length,s+3)))>o.distance(l.interpolate(max(0,s-3))) else -1
    s+=dentro*max(0,4.2-d);s=max(.6,min(l.length-.6,s));a,b=l.interpolate(s-.5),l.interpolate(s+.5);u,v=(b.x-a.x)*dentro,(b.y-a.y)*dentro;n=math.hypot(u,v);u/=n;v/=n;q=l.interpolate(s)
    # Ancho libre a cada lado, hasta la casa.
    lado=[]
    for t in(-1,1):
        k=.5
        while k<4.4 and not vecinos(Point(q.x-v*t*k,q.y+u*t*k).buffer(.35)):k+=.25
        lado.append(k-.25)
    # Ni la caseta ni la reja se arriman a la calle de al lado.
    while min(lado)>.5 and (k:=min((0,1),key=lambda i:calzada.distance(Point(q.x+v*lado[i]*(1,-1)[i],q.y-u*lado[i]*(1,-1)[i])))) is not None and calzada.distance(Point(q.x+v*lado[k]*(1,-1)[k],q.y-u*lado[k]*(1,-1)[k]))<2.2:lado[k]-=.25
    if lado[0]+lado[1]<4.6 or any(math.dist((q.x,q.y),w[:2])<9 for c in G.values() for w in c):continue
    G.setdefault(celda(q.x,q.y),[]).append([R(q.x),R(q.y),round(u,3),round(v,3),R(lado[0]),R(lado[1])])
# --- Carros de los patios: en fila contra un lado; por el otro queda el paso ---
K=[];puestos_=[q[:2] for l in G.values() for q in l]
for q in sorted(partes(patios),key=lambda g:g.bounds):
    lista=[]
    for l in servicio:
        if l.length<16 or not q.contains(l.centroid):continue
        s=7
        while s<l.length-4:
            a,b=l.interpolate(s-1),l.interpolate(s+1);u,v=(b.x-a.x)/2,(b.y-a.y)/2;s+=9
            if math.hypot(u,v)<.98:continue
            for t in(1,-1) if int(l.length)%2 else(-1,1):
                x,z=(a.x+b.x)/2-v*t*3,(a.y+b.y)/2+u*t*3;c=LineString([(x-u*2.2,z-v*2.2),(x+u*2.2,z+v*2.2)]).buffer(.95,cap_style=2)
                if q.buffer(.1).contains(c) and calzada.distance(c)>4 and not vecinos(c.buffer(.35)) and all(math.dist((x,z),p)>6 for p in puestos_) and all(o is l or o.distance(Point(x,z))>4.6 for o in servicio):
                    puestos_.append((x,z));lista.append([R(x),R(z),round(math.atan2(u,-v),2)]);break
    if lista:K.append(lista)
# --- Cerca blanca de dos largueros alrededor del parque de la Calle 127C ---
F={}
for p in osm['cercas']:
    l=LineString(p).difference(calzada.buffer(1)).difference(macizo)
    for q in getattr(l,'geoms',[l]):
        q=q.simplify(.3)
        for a,b in zip(q.coords,q.coords[1:]):
            if math.dist(a,b)>1:F.setdefault(celda((a[0]+b[0])/2,(a[1]+b[1])/2),[]).append([R(v) for v in(*a,*b)])
# --- Patios traseros de Niza Antigua y Las Villas: tapia de ladrillo hasta la casa de atrás o, contra un parque, a cuatro metros ---
quieto=STRtree(llano:=[l.buffer(w+3.5) for _,l,w,_ in vias]+[l.buffer(1.7) for _,l in senderos]+[Polygon([(x/10,y/10) for x,y in z[1]]).buffer(0) for d in D.values() for z in d[2] if z[0] in(3,4,9,10) and len(z[1])>3])
M={};puestos=[]
def tapia(a,b,mata=0):
    l=LineString([a,b])
    if l.length<1.2 or any(llano[i].intersects(l) for i in quieto.query(l)) or any(P[k].intersection(l).length>.4 for k in vecinos(l)):return
    if any(q.distance(l.centroid)<.7 and q.hausdorff_distance(l)<4 for q in puestos[-60:]) :return
    puestos.append(l);M.setdefault(celda(l.centroid.x,l.centroid.y),[]).append([R(v) for v in(*a,*b)]+[mata])
for c,o in E.items():
    for id,(k,pisos,(x,z,u,v,L,D0),teja,cuerpos) in o.items():
        if k not in('antigua','villas'):continue
        ring=anillo(P[id]);q=[((px-x)*u+(pz-z)*v,-(px-x)*v+(pz-z)*u) for px,pz in ring];s0,s1=min(s for s,_ in q),max(s for s,_ in q);H=max(t for _,t in q)
        a=lambda s,t:(x+u*s-v*t,z+v*s+u*t);libre_=lambda t:not any(P[j].contains(Point(a(s,t))) for s in((s0+s1)/2,s0+1,s1-1) for j in vecinos(Point(a(s,t)),id)) and not any(llano[i].contains(Point(a((s0+s1)/2,t))) for i in quieto.query(Point(a((s0+s1)/2,t))))
        t=H+.4
        while t<H+16 and libre_(t):t+=.4
        f=(t-H)/2 if t<H+15.5 and any(P[j].distance(Point(a((s0+s1)/2,t)))<.6 for j in vecinos(Point(a((s0+s1)/2,t)).buffer(.6),id)) else min(4,t-H-.6)
        if f<1.6:continue
        # Los costados arrancan donde termina la casa en cada extremo.
        for s,e in((s0+.12,s0+1.2),(s1-.12,s1-1.2)):tapia(a(s,max([tt for ss,tt in q if abs(ss-s)<1.3] or [H])),a(s,H+f))
        tapia(a(s0+.12,H+f),a(s1-.12,H+f),1 if t>=H+15.5 and int(id)%2 else 0)
# --- Árboles del censo: los más altos primero, con tope por celda ---
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];rej={}
def pon(x,z):rej.setdefault((int(x//8),int(z//8)),[]).append((x,z))
for a in viejos:pon(*a)
libre=unary_union([calzada.buffer(.7),patios.buffer(.8)]+[l.buffer(1.6) for _,l in senderos]+[LineString([(q[0],q[1]),(q[2],q[3])]).buffer(.6) for l in F.values() for q in l]+[Point(q[0],q[1]).buffer(6) for l in G.values() for q in l]+[LineString([(q[0],q[1]),(q[2],q[3])]).buffer(.7) for l in M.values() for q in l])
TOPE=json.load(open(os.path.join(A,'topes.json')));T={}
censo=[l.rstrip('\n').split('\t') for l in open(os.path.join(A,'arboles_jbb.tsv')) if l[0]!='#']
for x,z,h,n in sorted(((float(a),float(b),float(h),n) for a,b,h,n in censo),key=lambda q:-q[2]):
    p=Point(x,z);c=celda(x,z)
    if not todas.buffer(12).contains(p) or len(T.get(c,[]))>=TOPE.get(c,0):continue
    if libre.contains(p) or any(P[k].distance(p)<1.5 for k in vecinos(p.buffer(1.5))):continue
    s=6 if h>8 else 4.5
    if any(math.dist((x,z),q)<s for a in(-1,0,1) for b in(-1,0,1) for q in rej.get((int(x//8)+a,int(z//8)+b),[])):continue
    pon(x,z);h=round(min(20,h)*2)/2;T.setdefault(c,[]).append([x,z,h,forma(h,n),perfil(n)])
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('.0,',',').replace('.0]',']')
open(SALIDA,'w').write(f"""// Lo escribe source/niza/datos.py: no editar a mano. Trazos de OpenStreetMap (ODbL), árboles del censo del Jardín Botánico (CC BY 4.0).
// celda -> predio -> [familia, pisos, [x, z, eje x, eje z, largo, antejardín] del frente, techo 0 gris 1 teja 2 claro,
//  [[contorno, lados 0 pegado 1 angosto 2 abierto 3 cumbrera, alto en el borde, cuánto sube por metro hacia adentro, dónde empieza]]]
export const casas={J(E)}
// celda -> [zona del mapa (5 plaza), contorno]
export const pisos={J(S)}
// celda -> [x, z, eje hacia adentro, libre a cada lado]
export const porterias={J(G)}
export const cercas={J(F)}
// Tapias de los patios traseros: x, z, X, Z, con enredadera.
export const tapias={J(M)}
// Un parqueadero por patio: [x, z, rumbo].
export const cupos={J(K)}
export const arboles={J(T)}
// Bloques que conservan el generador común.
export const intactos={J(intactos)}
""")
print('casas',cuenta,'sin frente',sin,'patios m2',round(patios.area),'porterías',sum(map(len,G.values())),'tapias',{c:len(v) for c,v in M.items()},'cupos',sum(map(len,K)),'cercas',sum(map(len,F.values())),'árboles',{c:len(v) for c,v in T.items()},os.path.getsize(SALIDA)//1024,'KB')
