"""Ciudadela Colsubsidio (punto 50): escribe dist/ciudadelaColsubsidioDatos.js con los multifamiliares por agrupación, los salones
comunales, los pisos (adoquín, pasto y parqueaderos), las rejas, los árboles y los paseos peatonales. Las celdas sólo se leen.
Uso: uv run -q --with shapely python -I source/ciudadelaColsubsidio/datos.py   (idempotente, menos de un minuto)
Trazado de agrupaciones, senderos y parqueaderos: © colaboradores de OpenStreetMap (ODbL)."""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from fichas import *
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,split
from shapely.strtree import STRtree
R=lambda v:round(v,2);R1=lambda v:round(v,1)
CELDAS=['-34_-4','-34_-3','-33_-4','-33_-3','-35_-4','-35_-3','-34_-2','-33_-2','-34_-5','-33_-5','-32_-5','-32_-4','-34_-6','-33_-6',
 '-32_-6','-32_-7','-31_-6','-31_-7','-33_-7','-34_-7','-35_-7','-35_-6','-34_-8']
VECINAS=sorted({f'{int(c.split("_")[0])+a}_{int(c.split("_")[1])+b}' for c in CELDAS for a in(-1,0,1) for b in(-1,0,1)})
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
caja=lambda c:(lambda i,j:box(i*256-128,j*256-243,i*256+128,j*256+13))(*map(int,c.split('_')))
D={c:d for c in VECINAS if (d:=abrir(c))}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
O=json.load(open(A+'/osm.json'));V=json.load(open(A+'/verdes.json'))
conj={n:Polygon(l).buffer(0) for _,n,l in O['conjuntos'] if n in AGRUPACIONES}
sitio={i:Polygon(l).buffer(0) for i,_,_,_,l in O['sitios']};conj['Colegio']=sitio[41785179]
abiertos=set(PARQUEADEROS)|TEMPLETE
llaves=[k for k in P if k not in abiertos];arbol=STRtree([P[k] for k in llaves])
def vecinos(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
# Sólo lo que está a menos de 60 m de una agrupación: las miles de casas de los barrios vecinos no cambian nada y demoran mucho.
ambito=unary_union([g.buffer(60) for g in conj.values()]);construido=unary_union([P[k] for k in llaves if P[k].intersects(ambito)])
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0] if len(v[3])>1]
calzada=unary_union([l.buffer(w) for _,l,w in vias])
# Por dónde camina la gente: calles y senderos públicos (los que no quedan dentro de una agrupación).
dentro=unary_union([g.buffer(-1.5) for g in conj.values()])
sendas=[]
for i,t,area,l in O['vias']:
    if t in('footway','pedestrian','path') and not area:
        q=LineString(l).difference(dentro);sendas+=[s for s in(q.geoms if hasattr(q,'geoms') else [q]) if s.length>3]
publico=unary_union([l for _,l,_ in vias]+sendas)
def anillo(g,tol=.12):
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(tol).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R1(v) for p in r for v in p]
def agrupacion(g):
    n=max(conj,key=lambda n:conj[n].intersection(g).area);return n if conj[n].intersection(g).area>g.area*.5 else min((q for q in conj if conj[q].distance(g)<2),key=lambda q:conj[q].distance(g),default=None)
def caja4(g):
    """Rectángulo que lo encierra: centro, rumbo del lado largo y medias medidas."""
    c=list(g.minimum_rotated_rectangle.exterior.coords);a,b=math.dist(c[0],c[1]),math.dist(c[1],c[2]);p,q=(c[0],c[1]) if a>=b else (c[1],c[2]);o=g.minimum_rotated_rectangle.centroid
    return [R(o.x),R(o.y),round(math.atan2(q[1]-p[1],q[0]-p[0]),4),R(max(a,b)/2),R(min(a,b)/2)]
E={};S={};fuera=[]
def lados(r):
    n=len(r);o=[]
    giro=lambda a,b,c:(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
    for i in range(n):
        a,b,c,d=r[i-1],r[i],r[(i+1)%n],r[(i+2)%n];o.append((b,c,math.dist(b,c),giro(a,b,c)>0,giro(b,c,d)>0))
    return o
for c in CELDAS:
    for e in D[c][1]:
        id=e[0];g=P[id];n=agrupacion(g)
        if id in abiertos or id not in SUPER and id not in EQUIPOS and (not n or n=='Colegio' or e[1]<4):continue
        r=anillo(g);ls=lados(r)
        # Salón comunal: octágono de 100 a 185 m², a veces con un cuarto pegado.
        nucleo=g.buffer(-2.6).buffer(2.6);nucleo=max(nucleo.geoms,key=lambda q:q.area) if hasattr(nucleo,'geoms') and len(nucleo.geoms) else nucleo
        if 90<g.area<200 and id not in EQUIPOS and id not in HILERAS and id not in SUPER:
            m=nucleo.minimum_rotated_rectangle.area if nucleo.area else 1;red=4*math.pi*nucleo.area/(nucleo.length**2 or 1) if nucleo.area else 0
            if red>.93 and nucleo.area>85:
                q=nucleo.centroid;ra=math.sqrt(nucleo.area/2.83);k=max(ls,key=lambda s:s[2]);S.setdefault(c,{})[id]=[R(q.x),R(q.y),R(ra),plano(r),n];continue
        familia,op=('super',dict(f=VERDE)) if id in SUPER else (EQUIPOS[id][0],dict(f='#1557c0')) if id in EQUIPOS else AGRUPACIONES[n];roles=[];pisos=3 if id in SUPER else EQUIPOS[id][1] if id in EQUIPOS else e[1]
        if id in HILERAS:familia,pisos='hilera',3
        elif id not in SUPER and id not in EQUIPOS and g.area<112:familia,pisos='anexo',1
        for (x,z),(X,Z),L,ca,cb in ls:
            if L<.3:roles.append(0);continue
            u,v=(X-x)/L,(Z-z)/L;m=((x+X)/2+v*.4,(z+Z)/2-u*.4);w=vecinos(Point(m),id)
            if w and (3 if w[0] in HILERAS else predios[w[0]][1])>=pisos:roles.append(9);continue
            libre=0
            for t in(3,6,10,16,24,32,40):
                if vecinos(Point((x+X)/2+v*t,(z+Z)/2-u*t),id):break
                libre=t
            if L<2.3 or libre<3:rol=0
            elif ca and cb:rol=1 if L<4.6 else 4 if L>=5.4 else 3
            elif ca!=cb:rol=0 if L<3.7 else 3
            else:rol=2 if L<4.1 else 3
            if familia=='hilera' and L>=5.4:rol=6 if ca and cb and L<9 else 3
            # Detalle: mira hacia una calle o alameda a menos de 40 m, sin edificio en medio.
            rayo=LineString([((x+X)/2+v*.5,(z+Z)/2-u*.5),((x+X)/2+v*max(3,libre),(z+Z)/2-u*max(3,libre))]);cerca=rol and rayo.distance(publico)<2.5
            if rol==2 and not cerca:rol=5
            roles.append(rol+(10 if cerca else 0))
        E.setdefault(c,{})[id]=[familia,op['f'],pisos,plano(r),roles,plano(anillo(g,2.2))]+([caja4(g)] if id in EQUIPOS and EQUIPOS[id][0] in('aula','nave','coliseo') else [])
# Patios que los dueños de las casas techaron: el hueco angosto entre dos filas.
filas=[P[k] for k in HILERAS if k in P];techos=unary_union(filas).buffer(4.6,join_style=2).buffer(-4.6,join_style=2).difference(unary_union([construido.buffer(.15)])).buffer(-.6).buffer(.6)
Y={}
for q in(techos.geoms if hasattr(techos,'geoms') else [techos]):
    if q.area>25 and (c:=celda(q.centroid.x,q.centroid.y)) in CELDAS:Y.setdefault(c,[]).append(plano(anillo(q,.4)))
# --- Pisos: dentro de cada manzana con agrupaciones, adoquín; encima se abren pasto y parqueaderos ---
manzanas=[g for g in unary_union([caja(c) for c in CELDAS]).buffer(40).difference(calzada).geoms if any(g.intersection(q).area>300 for q in conj.values())]
# Alrededor del círculo se pinta la manzana entera; en las demás, la agrupación y nueve metros más (los parques ya tienen lo suyo).
ENTERAS={'Los Abedules','Los Chicala','Palmacera','Pimientos','Tibares','Higuerillos','Los Raques','Los Saucos','Bocore','Tucurinca','Pacabuy','Haycatá','Siete Cueros','Los Sauces'}
alcance=unary_union([g for g in manzanas if any(g.intersection(conj[n]).area>300 for n in ENTERAS)]+[g.buffer(9) for g in conj.values()])
interior=unary_union([g.buffer(-3.1) for g in manzanas]).intersection(alcance)
lote=[(PARQUEADEROS[k],P[k]) for k in PARQUEADEROS if k in P]
for i,t,_,_,l in O['sitios']:
    if t=='parking' and (g:=Polygon(l).buffer(0)).intersects(interior) and not any(g.intersection(q).area>.4*min(g.area,q.area) for _,q in lote):lote.append(({1594062507:'asfalto',1594062506:'concreto'}.get(i,'adoquin'),g))
# Los demás parqueaderos son del mismo adoquín de la agrupación; los de concreto dejan ver la losa de la cuadra.
lote=[q for q in lote if q[0]!='adoquin'];cochera=unary_union([q for _,q in lote])
paso=unary_union([s.buffer(1.7) for s in sendas]+[LineString(l).buffer(2.6) for _,t,a,l in O['vias'] if t=='service'])
verde=unary_union([Polygon(q[0],q[1:]).buffer(0) for q in V['pasto']])
verde=verde.intersection(interior).difference(unary_union([construido.buffer(.7),cochera.buffer(.4),paso])).buffer(-.7).buffer(.7).simplify(.5);verde=unary_union([q for q in getattr(verde,'geoms',[verde]) if q.area>45])
# Donde el mapa ya trae pasto no se pone otro encima.
prado=unary_union([Polygon([(x/10,y/10) for x,y in z[1]]).buffer(0) for q in D.values() for z in q[2] if z[0]==1 and len(z[1])>3])
verde=verde.difference(prado).buffer(-.7).buffer(.7);verde=unary_union([q for q in getattr(verde,'geoms',[verde]) if q.area>45])
rot=Point(ROTONDA);verde=verde.difference(rot.buffer(24.5))
# La Rotonda: prado en gajos entre los cuatro pasos y el piso del templete.
anden=interior.difference(unary_union([verde,prado,cochera,construido.buffer(-.3)])).buffer(-.25).buffer(.25)
atrio=sitio[658340549].intersection(unary_union([g.buffer(-3.1) for g in unary_union([caja(c) for c in CELDAS]).difference(calzada).geoms]))
anden=unary_union([anden,atrio.difference(construido.buffer(-.3))]).buffer(.05)
Zs={}
def trozos(g):
    """Polígonos simples: donde hay huecos se parte por el centro de cada uno."""
    if g.is_empty:return
    for q in(g.geoms if hasattr(g,'geoms') else [g]):
        if q.geom_type!='Polygon' or q.area<1.5:continue
        if q.interiors:
            h=Polygon(q.interiors[0]).centroid;x0,z0,x1,z1=q.bounds
            corte=LineString([(h.x,z0-1),(h.x,z1+1)]) if x1-x0>z1-z0 else LineString([(x0-1,h.y),(x1+1,h.y)])
            yield from trozos(split(q,corte))
        else:yield q
GRUESO={'-34_-6':2,'-33_-6':1}
def piso(tipo,g,ap=None,tol=.5):
    for c in CELDAS:
        # Cuadras que hoy pesan poco: contornos más gruesos y sin retazos, para no subir la media distancia.
        grueso=GRUESO.get(c)
        for q in trozos(g.intersection(caja(c)).simplify(grueso or tol)):
            if grueso and q.area<(400 if c=='-34_-6' else 40):continue
            Zs.setdefault(c,[]).append([tipo,plano([(R1(x),R1(z)) for x,z in anillo(q,.05)])]+([ap] if ap else []))
# El pasto y el parqueadero van unos centímetros más abajo que el adoquín: se meten medio metro debajo para no dejar rendijas.
# Los Alisos: jardín en el piso base de la cuadra (pradoBase), sin una malla más.
alisos=conj['Los Alisos'].intersection(interior);anden=anden.difference(alisos);verde=verde.difference(alisos)
prados=[plano(anillo(alisos.difference(cochera.buffer(3)),1))]
piso(5,anden);piso(1,verde.buffer(.5,join_style=2),tol=.6)
for k,g in lote:
    if k=='asfalto':piso(5,g.buffer(.5,join_style=2).difference(construido),'asfalto')
# --- Rejas verdes sobre murete, por el lindero de cada agrupación, abiertas donde entra una senda o la vía de servicio ---
pasos=[]
for i,t,area,l in O['vias']:
    if area and t=='pedestrian':continue
    q=LineString(l)
    for n,g in conj.items():
        w=q.intersection(g.exterior)
        for p in(w.geoms if hasattr(w,'geoms') else [w]):
            if not p.is_empty and p.geom_type=='Point':pasos.append((p.x,p.y,6.4 if t=='service' else 3.2,t,n))
TOPE={'-32_-4':18,'-35_-7':6,'-31_-7':4,'-32_-6':30,'-32_-7':24,'-33_-2':25,'-34_-5':20,'-33_-5':8,'-34_-6':0,'-33_-6':12,'-32_-5':24}
J={};porterias=[];lineas=[]
fijos=unary_union([construido.buffer(.45),calzada.intersection(ambito).buffer(2.75),cochera.buffer(-.5),techos.buffer(.5)]+[s.buffer(2.1) for s in sendas]+[Point(x,z).buffer(w/2) for x,z,w,t,_ in pasos])
for n,g in conj.items():
    # La galería y la entrada del colegio dan a la calle sin cerramiento.
    ga=rot.buffer(47) if n in('Siete Cueros','Los Sauces') else P[2204829230].buffer(14) if n=='Colegio' else rot.buffer(1)
    l=LineString(g.exterior.coords).difference(ga).difference(fijos.intersection(g.buffer(9)))
    # Dos agrupaciones comparten lindero: una sola reja.
    if lineas:l=l.difference(unary_union(lineas).buffer(1.6))
    g0=l.simplify(.4);lineas+=[g0]
    for h in(g0.geoms if hasattr(g0,'geoms') else [g0]):
        if h.length<1.5:continue
        for (x,z),(X,Z) in zip(h.coords,h.coords[1:]):
            L=math.dist((x,z),(X,Z))
            if L<.5:continue
            m=Point((x+X)/2+(Z-z)/L*1.5,(z+Z)/2-(X-x)/L*1.5)
            if g.contains(m):x,z,X,Z=X,Z,x,z
            k=math.ceil(L/60)
            for i in range(k):
                a,b=i/k,(i+1)/k;q=[x+(X-x)*a,z+(Z-z)*a,x+(X-x)*b,z+(Z-z)*b];J.setdefault(celda((q[0]+q[2])/2,(q[1]+q[3])/2),[]).append([R1(v) for v in q]+([1] if AGRUPACIONES[n][1].get('cerca') else [] if n in REJA_VERDE else [2]))
J={c:v for c,v in J.items() if c in CELDAS}
# Caseta de portería junto a cada entrada de carros.
K={}
for x,z,w,t,n in pasos:
    if t!='service' or any(math.dist((x,z),q)<12 for q in porterias):continue
    g=conj[n];p=min((Point(x+4.6*math.cos(a*.3),z+4.6*math.sin(a*.3)) for a in range(21)),key=lambda p:abs(g.exterior.distance(p)-.9)+(9 if not g.contains(p) else 0)+(20 if construido.distance(p)<1.7 or calzada.distance(p)<3.6 or paso.distance(p)<1.3 else 0))
    if construido.distance(p)<1.7 or calzada.distance(p)<3.6 or paso.distance(p)<1.3 or not g.contains(p):continue
    porterias.append((x,z));c=celda(p.x,p.y)
    if c in CELDAS:K.setdefault(c,[]).append([R(p.x),R(p.y),R(math.atan2(x-p.x,z-p.y)),AGRUPACIONES[n][1]['f']])
# --- Árboles vistos en la aérea, donde el mapa no tiene ya uno ---
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];T={};puestos=[];galeria=rot.buffer(43).difference(rot.buffer(27))
for i,(x,z,h) in enumerate([*COPAS,*V['copas']]):
    p=Point(x,z);c=celda(x,z)
    if c not in CELDAS or not(interior.buffer(2.2).contains(p) or 12.5<rot.distance(p)<23.5) or construido.distance(p)<2.4 or cochera.distance(p)<1.5 or paso.distance(p)<.5 or galeria.contains(p) or calzada.distance(p)<.9:continue
    if any(math.dist((x,z),q)<6 for q in viejos+puestos) or len(T.get(c,[]))>=TOPE.get(c,40):continue
    puestos.append((x,z));T.setdefault(c,[]).append([x,z,h,3+i%2,1+i%3])
# --- Paseos: por donde anda la gente en las alamedas (dist/vida.js, d.paseos). La ruta va al lado izquierdo de la línea ---
W={}
tramos=[]
for s in sendas:# La senda de la Calle 80 pasa bajo un puente del supermercado, que el catastro trae macizo.
    q=s.simplify(.8).difference(construido.buffer(.8));tramos+=list(q.geoms) if hasattr(q,'geoms') else [q]
for s in tramos:
    r=[(R1(x),R1(z)) for x,z in s.coords]
    for q in(r,r[::-1]):
        for a,b in zip(q,q[1:]):
            c=celda((a[0]+b[0])/2,(a[1]+b[1])/2)
            if c in CELDAS and math.dist(a,b)>=14 and interior.contains(LineString([a,b]).centroid):W.setdefault(c,[]).append([list(a),list(b)])
# Faroles a un lado de las alamedas.
F={}
for s in sendas:
    t=8
    while t<s.length-3:
        p,q=s.interpolate(t-.5),s.interpolate(t+.5);u=(q.x-p.x,q.y-p.y);x,z=p.x-u[1]*2.6,p.y+u[0]*2.6;c=celda(x,z);t+=22
        if c in CELDAS and interior.contains(Point(x,z)) and construido.distance(Point(x,z))>1 and not any(math.dist((x,z),f[:2])<9 for v in F.values() for f in v):F.setdefault(c,[]).append([R(x),R(z),R(math.atan2(u[1],u[0]))])
# Senderos grises del mapa que ya cubre el adoquín: se retiran para que no peleen por el mismo plano.
G={}
for c in CELDAS:
    for z in D[c][2]:
        if z[0] in(6,8) and len(z[1])>1:
            l=LineString([(x/10,y/10) for x,y in z[1]])
            if l.intersection(interior).length>l.length*.6:G.setdefault(c,[]).append([z[0],z[1][0][0]/10,z[1][0][1]/10,len(z[1])])
# Centro de la plazoleta redonda: el punto más lejos de todos los edificios.
pz=max((Point(PLAZOLETA[0]+a*.5,PLAZOLETA[1]+b*.5) for a in range(-20,21) for b in range(-20,21)),key=lambda p:construido.distance(p));plazoleta=[R(pz.x),R(pz.y),R(construido.distance(pz))]
# --- Bolardos en las bocas de las alamedas, y cajones de parqueo a los lados de las vías internas ---
B={}
for s in sendas:
    for p,q in((Point(s.coords[0]),s.coords[1]),(Point(s.coords[-1]),s.coords[-2])):
        L=math.dist(p.coords[0],q)
        if calzada.distance(p)>7 or L<6:continue
        u=((q[0]-p.x)/L,(q[1]-p.y)/L);k=next((k for k in range(1,14) if interior.contains(Point(p.x+u[0]*k,p.y+u[1]*k))),None)
        if k is None:continue
        for w in(-2.7,-.9,.9,2.7):
            x,z=p.x+u[0]*(k+1)-u[1]*w,p.y+u[1]*(k+1)+u[0]*w;c=celda(x,z)
            if c in CELDAS and calzada.distance(Point(x,z))>2.9 and construido.distance(Point(x,z))>1 and not any(math.dist((x,z),b)<1.2 for v in B.values() for b in v):B.setdefault(c,[]).append([R(x),R(z)])
C={};hechos=[]
cercas=unary_union([LineString([q[:2],q[2:4]]) for v in J.values() for q in v]);casetas=unary_union([Point(k[0],k[1]).buffer(1.4) for v in K.values() for k in v])
libre=unary_union([g.buffer(-1) for g in conj.values()]).difference(unary_union([construido.buffer(1.1),verde,prado,cercas.buffer(.5),casetas,techos]))
eje=[LineString(l) for _,t,a,l in O['vias'] if t=='service'];carril=unary_union(eje).buffer(2.35)
for l in eje:
    for lado in(-1,1):
        s=1.6
        while s<l.length-1.4:
            p,q=l.interpolate(s-.4),l.interpolate(s+.4);L=math.dist(p.coords[0],q.coords[0]) or 1;u=((q.x-p.x)/L,(q.y-p.y)/L);v=(-u[1]*lado,u[0]*lado);m=((p.x+q.x)/2,(p.y+q.y)/2)
            e=lambda d,w:(m[0]+v[0]*d+u[0]*w,m[1]+v[1]*d+u[1]*w);caj=Polygon([e(2.75,-1.2),e(7.35,-1.2),e(7.35,1.2),e(2.75,1.2)])
            if libre.contains(caj) and not carril.intersects(caj.buffer(-.15)) and not any(caj.distance(h)<.1 for h in hechos[-400:]):
                hechos.append(caj);x,z=e(5.05,0);c=celda(x,z);s+=2.55
                if c in CELDAS:C.setdefault(c,[]).append([R1(x),R1(z),R(math.atan2(-v[0],v[1]))])
            else:s+=.5
Q=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
sal=os.path.join(A,'..','..','dist','ciudadelaColsubsidioDatos.js')
open(sal,'w').write(f"""// Lo escribe source/ciudadelaColsubsidio/datos.py: no editar a mano. Trazado: © colaboradores de OpenStreetMap (ODbL).
// celda -> predio -> [familia, color de la franja, pisos, contorno, papel de cada lado, contorno lejano]. Papel: 0 ciego, 1 crujía en punta,
// 2 punto fijo a la calle, 3 paño de ventanas, 4 culata, 5 punto fijo con puerta, 9 pegado al vecino; +10 si da a una calle o alameda a menos de 40 m.
export const edificios={Q(E)}
// celda -> predio -> [x, z, radio, contorno, agrupación]: salones comunales de un piso.
export const salones={Q(S)}
export const patios={Q(Y)}
export const abiertos={Q(sorted(PARQUEADEROS))}
export const templete={Q([sorted(TEMPLETE)[0],*ROTONDA])}
export const galeria={Q([*ROTONDA,*GALERIA])}
// celda -> [tipo de zona, contorno, piso]
export const pisos={Q(Zs)}
export const rejas={Q(J)}
export const porterias={Q(K)}
export const arboles={Q(T)}
export const paseos={Q(W)}
export const senderos={Q(G)}
export const faroles={Q(F)}
export const plazoleta={Q(plazoleta)}
export const prados={Q(prados)}
export const bolardos={Q(B)}
// [x, z, rumbo] del carro parqueado: frente hacia la vía interna.
export const cupos={Q(C)}
""")
cuenta=lambda d:{c:len(v) for c,v in d.items()}
print('plazoleta',plazoleta);print('edificios',cuenta(E),'salones',cuenta(S),'pisos',cuenta(Zs),'rejas',cuenta(J),'porterías',cuenta(K),'árboles',cuenta(T),'paseos',cuenta(W),'bolardos',cuenta(B),'faroles',cuenta(F),'cupos',cuenta(C),os.path.getsize(sal))
from collections import Counter;print(Counter(r for v in E.values() for e in v.values() for r in e[4]))
