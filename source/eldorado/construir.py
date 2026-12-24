"""Genera dist/elDoradoDatos.js: pavimentos, demarcación, reja, puentes de
abordaje y aviones de El Dorado, partidos por celda de 256 m.
   python3 source/eldorado/construir.py      (requiere shapely)
Fuente: source/eldorado/osm.json, © colaboradores de OpenStreetMap, ODbL 1.0.
Las coordenadas salen en decímetros desde la esquina de cada celda."""
import json,os,re,math,glob
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,linemerge,nearest_points
from shapely import affinity
from shapely.prepared import prep
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(os.path.dirname(AQUI))
def xz(p):
    a=(p[0]+74.0526848)*110954;b=(p[1]-4.6771797)*110585
    return .889*a-.4579*b,-.4579*a-.889*b
E=[(o['id'],o['t'],[xz(p) for p in o.get('g',[])],[[r,[xz(p) for p in g]] for r,g in o.get('m',[])]) for o in json.load(open(AQUI+'/osm.json'))]
W={i:g for i,t,g,m in E if g}
def de(tipo):return [(i,t,g) for i,t,g,m in E if t.get('aeroway')==tipo and len(g)>1]
def poli(g):return Polygon(g).buffer(0)
def partes(g,tipo):return [p for p in getattr(g,'geoms',[g]) if p.geom_type==tipo and not p.is_empty]
import gzip,functools
@functools.lru_cache(None)
def celda(id):
    f=RAIZ+'/dist/ciudad/urbana/%s.bin'%id
    if not os.path.exists(f):return None
    b=open(f,'rb').read();return json.loads(gzip.decompress(b) if b[0]==31 else b)
def pares(r):
    if r and not isinstance(r[0],list):r=[r[k:k+2] for k in range(0,len(r),2)]
    return [(a/10,b/10) for a,b in r]
def predio(id,ref):return next(pares(p[3]) for p in celda(id)[1] if p[0]==ref)
campo=poli(W[175759487])
t1=poli(W[67200836])
cuerpo=max(partes(t1.buffer(-5).buffer(5,join_style=2),'Polygon'),key=lambda p:p.area).simplify(.35)
mangas=[p for p in partes(t1.difference(cuerpo.buffer(.4)),'Polygon') if p.area>60]
nucleo=max(partes(cuerpo.buffer(-27).buffer(27),'Polygon'),key=lambda p:p.area).simplify(1)
anillo=predio('-39_10',2202560000)
publica=LineString(anillo[100:111]) # la dibuja elDorado.js
ala=[Polygon(pares(p[3])).buffer(0) for id in('-37_10','-37_9','-38_9','-38_10','-36_10') for p in (celda(id) or [0,[]])[1] if 2203207170<=p[0]<=2203207174 or p[0]==2202879488]
muro=unary_union([Polygon(anillo).buffer(0)]+ala).buffer(.6,join_style=2).buffer(-.6,join_style=2)
muro=max(partes(muro.buffer(-5,join_style=2).buffer(5,join_style=2).simplify(.3),'Polygon'),key=lambda p:p.area)
muro=Polygon(muro.exterior)
frente=LineString(anillo[101:111]).buffer(9.2,single_sided=False,cap_style=2,join_style=1)
techo=Polygon(max(partes(unary_union([cuerpo,muro.buffer(1.2,join_style=2),frente]).simplify(.4),'Polygon'),key=lambda p:p.area).exterior)
alto=Polygon(max(partes(techo.buffer(-27).buffer(27).intersection(box(-9990,2200,-9560,2700)),'Polygon'),key=lambda p:p.area).simplify(.5).exterior)
bajo=techo.difference(alto)
carga=[poli(W[24198658]),poli(W[65866132])]
t2=unary_union([poli(g) for i,t,_,m in E if i==5143794 for r,g in m if r=='outer' and len(g)>3 and g[0]==g[-1]])
hangares=[poli(g) for i,t,g in de('hangar') if len(g)>3]
# --- Pavimentos --------------------------------------------------------------
pistas=[]
for i,t,g in de('runway'):
    eje=LineString([g[0],g[-1]]);pistas.append((t['ref'],g[0],g[-1],eje))
pista=unary_union([e.buffer(22.5,cap_style=2) for *_,e in pistas])
berma=unary_union([LineString(e).buffer(30,cap_style=2) for *_,e in pistas]).difference(pista)
plataforma=unary_union([poli(g) for i,t,g in de('apron') if len(g)>3]).buffer(1).buffer(-1).difference(pista.buffer(7.5))
# La losa llega hasta los muros de la T1, por debajo del alero.
plataforma=unary_union([plataforma,techo.buffer(9).intersection(unary_union([campo,techo]))]).difference(LineString(anillo[99:146]).buffer(30))
anchos,finos=[],[]
rodajes=[LineString(g) for i,t,g in de('taxiway')]
for l in rodajes:
    # Las calles de los hangares del costado oriental y de CATAM son angostas.
    c=l.interpolate(.5,normalized=True);angosta=c.x>-8560 and c.y>2320 or -11900<c.x<-11150 and 1750<c.y<2160
    (finos if angosta and l.length<420 else anchos).append(l)
nucleoRodaje=unary_union([l.buffer(12.5) for l in anchos]+[l.buffer(7.5) for l in finos]).buffer(11).buffer(-11)
hombro=nucleoRodaje.buffer(8)
nucleoRodaje=nucleoRodaje.difference(unary_union([pista,berma]))
rodaje=nucleoRodaje.difference(plataforma)
hombro=hombro.difference(unary_union([pista,berma,plataforma,nucleoRodaje])).buffer(-.05)
duro=unary_union([pista,berma,plataforma,rodaje,hombro])
edificios=unary_union([cuerpo,muro,t2]+carga+hangares)
servicio=unary_union([LineString(g).buffer(3.4,cap_style=2) for i,t,g,m in E if t.get('highway') in('service','unclassified') and len(g)>1]).intersection(campo.buffer(2)).difference(duro).difference(edificios)
parqueo=unary_union([poli(W[k]) for k in (345217862,345308326,345308327,476368725,476368728,476368732,698665739,476368709,954899739,532640164,705318403)]).buffer(3).difference(campo).difference(edificios)
# Prados entre las vías de acceso: en el atlas eran adoquín gris.
prado=Polygon([(-9880,2400),(-9600,2360),(-9280,2400),(-9080,2470),(-8700,2520),(-8480,2560),(-8420,2900),(-8900,2830),(-9290,2760),(-9640,2690),(-9905,2720)]).difference(unary_union([campo.buffer(1),techo.buffer(16),t2.buffer(14),parqueo.buffer(3)]+[c.buffer(16) for c in carga]))
CLASES=[(0,pista),(1,berma),(2,rodaje),(3,hombro),(4,plataforma),(5,servicio),(6,parqueo)]
# Franja de pasto con borde exacto: la cuadrícula del piso dentaba el lindero.
DUROS=len(CLASES)
firme=unary_union([g for _,g in CLASES])
for k,g in((7,campo),(8,prado)):CLASES.append((k,g.difference(g.buffer(-6)).difference(firme)))
adentro=campo.buffer(-3);prado=prado.buffer(-3)
# --- Líneas ------------------------------------------------------------------
lineas=[]
def linea(tipo,g):
    for p in partes(g,'LineString'):
        if p.length>1.5:lineas.append((tipo,p))
zonaPista=unary_union([pista,berma])
for l in rodajes:linea(1,l.simplify(.12).difference(pista.buffer(-1)))
linea(2,nucleoRodaje.simplify(.25).boundary.difference(unary_union([plataforma,zonaPista]).buffer(.6)))
posiciones=[(i,g) for i,t,g in de('parking_position')]
for i,g in posiciones:linea(4,LineString(g).simplify(.12).difference(edificios))
linea(5,plataforma.simplify(.3).buffer(-2).boundary.intersection(nucleoRodaje.buffer(9)))
# Rayas transversales del hombro en los tramos curvos.
ticks=[]
for anillo in [r for p in partes(nucleoRodaje.simplify(.25),'Polygon') for r in [p.exterior,*p.interiors]]:
    n=int(anillo.length/11)
    for k in range(n):
        s=k*11.;a,b,c=[anillo.interpolate((s+d)%anillo.length) for d in(-9,0,9)]
        u,v=(b.x-a.x,b.y-a.y),(c.x-b.x,c.y-b.y);giro=abs(math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]))
        if not .12<giro<1:continue
        l=math.hypot(c.x-a.x,c.y-a.y);nx,nz=(c.y-a.y)/l,-(c.x-a.x)/l
        for sg in(1,-1):
            q=LineString([(b.x+sg*nx*.8,b.y+sg*nz*.8),(b.x+sg*nx*6.6,b.y+sg*nz*6.6)])
            if hombro.contains(q):ticks.append(q);break
for q in ticks:linea(3,q)
# Puntos de espera: dos líneas llenas y dos a trazos, perpendiculares al rodaje.
esperas=[]
for i,t,g,m in E:
    if t.get('aeroway')!='holding_position' or len(g)!=1:continue
    p=Point(g[0]);l=min(rodajes,key=lambda l:l.distance(p))
    if l.distance(p)>6:continue
    s=l.project(p);a,b=l.interpolate(max(0,s-4)),l.interpolate(min(l.length,s+4));d=math.hypot(b.x-a.x,b.y-a.y)
    u,v=(b.x-a.x)/d,(b.y-a.y)/d
    cerca=min(pistas,key=lambda q:q[3].distance(p));h=nearest_points(p,cerca[3])[1]
    if (h.x-p.x)*u+(h.y-p.y)*v<0:u,v=-u,-v
    esperas.append((p.x,p.y,math.atan2(v,u),cerca[0]))
# --- Reja --------------------------------------------------------------------
# El lindero de OSM bordea los terminales; ahí el cierre es el propio edificio.
reja=campo.exterior.simplify(.4).difference(unary_union([cuerpo.buffer(9),t2.buffer(7),*[c.buffer(7) for c in carga],*[h.buffer(3) for h in hangares]]))
vias=[]
a,b,c,d=campo.bounds
for i in range(math.floor((a+128)/256)-1,math.floor((c+128)/256)+2):
    for j in range(math.floor((b+243)/256)-1,math.floor((d+243)/256)+2):
        q=celda('%d_%d'%(i,j))
        for v in q[0] if q else []:vias.append((LineString(pares(v[3])),v[0]/100))
accesos=[LineString(g) for i,t,g,m in E if t.get('highway') in('service','unclassified','track') and len(g)>1]
portones=[];hueco=[]
for l,w in vias:
    if l.intersects(reja):hueco.append(l.intersection(reja).buffer(w+1.6))
    elif l.distance(reja)<w+.8:hueco.append(l.buffer(w+.8))
for l in accesos:
    for p in partes(l.intersection(reja),'Point'):
        if any(math.hypot(p.x-q[0],p.y-q[1])<45 for q in portones):continue
        s=l.project(p);a,b=l.interpolate(max(0,s-3)),l.interpolate(min(l.length,s+3));portones.append((p.x,p.y,math.atan2(b.y-a.y,b.x-a.x)));hueco.append(p.buffer(4.6))
reja=reja.difference(unary_union(hueco))
# Cierre de aletas del parqueadero principal, abierto en vías y talanqueras.
aletas=poli(W[345217862]).buffer(1.6,join_style=2).simplify(.5).exterior.difference(unary_union([l.buffer(w+1.4) for l,w in vias]+[Point(-9826,2533).buffer(13),Point(-9692,2520).buffer(9)]))
tr=[]
for p in partes(aletas,'LineString'):
    k=0.
    while k<p.length:
        q=min(p.length,k+46);tr.append(LineString([p.interpolate(v) for v in(k,*[x for x in [p.project(Point(c)) for c in p.coords] if k<x<q],q)]));k=q+2.6
aletas=[q for q in tr if q.length>2.5]
# --- Parqueaderos adicionales ------------------------------------------------
puestos=[];GIRO=.1668
for ref,tipo in((345308327,0),(532640164,1),(698665739,2),(476368732,2),(476368709,0),(954899739,0),(705318403,3)):
    g=poli(W[ref]).buffer(-1.2)
    if tipo!=3:g=g.difference(unary_union([edificios.buffer(2),poli(W[705318403]).buffer(4)]+[l.buffer(w+1) for l,w in vias]))
    R=affinity.rotate(g,-math.degrees(GIRO),origin=(0,0));x0,z0,x1,z1=R.bounds;an,fo,ca=(2.55,5,6.1) if tipo in(0,1,3) else(4.2,15,17)
    if tipo==1:ca=3.4
    z=z0;fila=0
    while z<z1:
        for lado in(0,1):
            zz=z+lado*(fo+ca);x=x0
            while x<x1:
                q=box(x,zz,x+an,zz+fo)
                if R.contains(q):
                    c=affinity.rotate(q.centroid,math.degrees(GIRO),origin=(0,0));puestos.append((c.x,c.y,tipo,lado))
                x+=an
        z+=2*fo+ca;fila+=1
edificioParqueo=poli(W[705318403])
# --- Aviones -----------------------------------------------------------------
terminales=unary_union([cuerpo,t2]+carga)
TIPOS={'A320':(37.6,17.9,2.3),'B787':(56.7,30,3.1),'ATR':(27.2,13.5,1.7)}
def silueta(x,z,u,v,tipo):
    L,E2,R=TIPOS[tipo];P=lambda s,t:(x+s*u-t*v,z+s*v+t*u)
    return unary_union([Polygon([P(L/2,R),P(L/2,-R),P(-L/2,-R),P(-L/2,R)]),
     Polygon([P(L*.16,0),P(-L*.12,E2),P(-L*.18,E2),P(-L*.1,0),P(-L*.18,-E2),P(-L*.12,-E2)]),
     Polygon([P(-L*.38,0),P(-L*.47,L*.17),P(-L*.5,L*.17),P(-L*.48,0),P(-L*.5,-L*.17),P(-L*.47,-L*.17)])])
aviones=[];ocupado=[]
lineasPuente=[]
for p in mangas:
    f=max(p.exterior.coords,key=lambda q:Point(q).distance(cuerpo));n=nearest_points(cuerpo,Point(f))[0]
    lineasPuente.append(LineString([(n.x,n.y),(n.x+(f[0]-n.x)*.72,n.y+(f[1]-n.y)*.72)]).buffer(1.6))
edificios2=unary_union([edificios]+lineasPuente)
def cabe(s,holgura=1.6):return s.buffer(holgura).disjoint(edificios2) and all(s.buffer(holgura).disjoint(o) for o in ocupado)
orden=sorted(posiciones,key=lambda q:LineString(q[1]).distance(cuerpo))
for k,(i,g) in enumerate(orden):
    l=LineString(g)
    if l.length<18:continue
    a,b=Point(g[0]),Point(g[-1])
    if a.distance(edificios)<b.distance(edificios):g=g[::-1];l=LineString(g);b=Point(g[-1])
    q=l.interpolate(l.length-min(18,l.length*.6));d=math.hypot(b.x-q.x,b.y-q.y);u,v=(b.x-q.x)/d,(b.y-q.y)/d
    dT1,dC=b.distance(cuerpo),min(b.distance(c) for c in carga)
    if (i*7919)%100<(14 if dT1<90 else 34):continue
    zona=0 if dT1<230 else 2 if dC<160 else 1 if b.distance(t2)<190 else 3
    if b.x<-10560:zona=4
    pide=['B787','A320'] if (zona==0 and i%5==0 or zona==2 and i%2==0) else ['ATR'] if zona in(3,4) else ['A320'] if zona!=1 or i%3 else ['ATR']
    for tipo in pide:
        L=TIPOS[tipo][0];pasa=False
        for atras in(3 if dT1<60 else 0,7,12):
            x,z=b.x-u*(L/2+atras),b.y-v*(L/2+atras);s=silueta(x,z,u,v,tipo)
            if cabe(s) and plataforma.buffer(6).contains(Point(x,z)):pasa=True;break
        if pasa:aviones.append([x,z,math.atan2(v,u),tipo,zona,i%97]);ocupado.append(s);break
# Tres en movimiento detenido: cabecera 14R... rodaje paralelo y salida.
def sobre(l,s,tipo,zona,k,signo=1):
    a,b=l.interpolate(s-6),l.interpolate(s+6);d=math.hypot(b.x-a.x,b.y-a.y);u,v=signo*(b.x-a.x)/d,signo*(b.y-a.y)/d
    c=l.interpolate(s);t=silueta(c.x,c.y,u,v,tipo)
    if cabe(t):aviones.append([c.x,c.y,math.atan2(v,u),tipo,zona,k]);ocupado.append(t)
largas=sorted(rodajes,key=lambda l:-l.length)
for l,s,k in((largas[0],.62,3),(largas[1],.35,11),(largas[2],.55,29),(largas[3],.4,8)):sobre(l,l.length*s,'A320',5,k)
for ref,A,B,e in pistas:sobre(e,e.length-70 if ref[:3]=='14L' else 70,'A320',5,5 if ref[:3]=='14L' else 21,-1 if ref[:3]=='14L' else 1)
# --- Puentes de abordaje -----------------------------------------------------
puentes=[]
for p in mangas:
    pts=list(p.exterior.coords);lejos=max(pts,key=lambda q:Point(q).distance(cuerpo));f=Point(lejos)
    ancla=nearest_points(cuerpo.exterior,p)[0] if p.distance(cuerpo)<1 else nearest_points(f,cuerpo)[1]
    # Centro de la cabina: promedio de los vértices de la punta.
    punta=[q for q in pts if f.distance(Point(q))<4.5];cx,cz=sum(q[0] for q in punta)/len(punta),sum(q[1] for q in punta)/len(punta)
    base=[q for q in pts if Point(q).distance(cuerpo)<1.2] or [(ancla.x,ancla.y)]
    bx,bz=sum(q[0] for q in base)/len(base),sum(q[1] for q in base)/len(base)
    # Entrar bajo el alero hasta el muro.
    d=math.hypot(cx-bx,cz-bz) or 1
    for k in range(12):
        if muro.contains(Point(bx,bz)):break
        bx-=(cx-bx)/d;bz-=(cz-bz)/d
    puentes.append((bx,bz,cx,cz))
# --- Señales de la pista -----------------------------------------------------
marcas=[] # [tipo,x,z,ángulo,ancho,largo] · 0 blanco 1 caucho; números aparte
numeros=[]
for ref,A,B,e in pistas:
    L=e.length;u,v=(B[0]-A[0])/L,(B[1]-A[1])/L;ang=math.atan2(v,u)
    n1,n2=ref.split('/')
    # La cabecera 14 mira al sudeste (azimut 137) y la 32 al noroeste.
    lonA=.889*A[0]-.4579*A[1];lonB=.889*B[0]-.4579*B[1];oeste=lonA<lonB
    def R(tipo,s,t,ancho,largo):marcas.append([tipo,A[0]+s*u-t*v,A[1]+s*v+t*u,ang,ancho,largo])
    s=25.
    for k in range(int(L//50)):
        c=25+50*k
        if 85<c<L-85:R(0,c,0,.9,30)
    for lado in(-1,1):
        for k in range(int(L//50)):R(0,25+50*k,lado*21.6,.9,50)
    for extremo in(0,1):
        F=lambda d:d if not extremo else L-d
        for k in range(6):
            for lado in(-1,1):R(0,F(21),lado*(2.7+3.45*k),1.8,30)
        for lado in(-1,1):
            R(0,F(430),lado*10.5,9,60)
            for d,n in((180,3),(310,3),(590,2),(740,2),(890,1)):
                for q in range(n):R(0,F(d),lado*(8.2+3.1*q),1.8,22.5)
        num=(n1 if (extremo==0)==oeste else n2)
        numeros.append([num,A[0]+F(62)*u,A[1]+F(62)*v,ang+(math.pi if extremo else 0)])
        for k in range(34):
            q=(k*37%101)/101;R(1,F(260+k*23),(q-.5)*13,.5+q*1.1,60+80*((k*53%97)/97))
# --- Partir por celda --------------------------------------------------------
urb=open(RAIZ+'/dist/urbana.js').read();ciudad=json.loads(re.search(r'const ciudad=(\{.*?\})',urb).group(1))
def existe(i,j):
    f=ciudad.get(str(i),[]);return any(f[k]<=j<=f[k+1] for k in range(0,len(f),2))
zona=unary_union([campo,duro,prado]).buffer(4)
a,b,c,d=zona.bounds;celdas={};faltan=[];P=prep(zona)
r1=lambda v:int(round(v*10))
def rel(X,Z,pts):
    s=[]
    for x,z in pts:s+= [r1(x-X),r1(z-Z)]
    return s
def celda_de(x,z):return math.floor((x+128)/256),math.floor((z+243)/256)
for i in range(math.floor((a+128)/256),math.floor((c+128)/256)+1):
    for j in range(math.floor((b+243)/256),math.floor((d+243)/256)+1):
        X,Z=i*256-128,j*256-243;q=box(X,Z,X+256,Z+256)
        if not P.intersects(q):continue
        o={}
        dentro=adentro.intersection(q)
        o['c']=1 if dentro.area>65500 else [rel(X,Z,p.simplify(.4).exterior.coords[:-1]) for p in partes(dentro,'Polygon') if p.area>40]
        v=[rel(X,Z,p.simplify(.6).exterior.coords[:-1]) for p in partes(prado.intersection(q),'Polygon') if p.area>60]
        if v:o['j']=v
        o['p']=[]
        for k,g in CLASES:
            for p in partes(g.intersection(q).simplify(.18),'Polygon'):
                if p.area<1.2:continue
                p=p.buffer(0)
                for p in partes(p,'Polygon'):o['p'].append([k]+[rel(X,Z,r.coords[:-1]) for r in [p.exterior,*[h for h in p.interiors if Polygon(h).area>2]]])
        o['l']=[]
        for tipo in(1,2,3,4,5):
            for l in [l for t,l in lineas if t==tipo and l.intersects(q)]:
                for p in partes(l.intersection(q),'LineString'):
                    if p.length>.6:o['l'].append([tipo]+rel(X,Z,p.coords))
        o['r']=[rel(X,Z,p.coords) for p in partes(reja.intersection(q),'LineString') if p.length>2]
        celdas[(i,j)]=o
        if not existe(i,j) and (duro.intersects(q) or dentro.area>9000):faltan.append((i,j))
def poner(clave,x,z,fila):
    k=celda_de(x,z)
    if k in celdas:celdas[k].setdefault(clave,[]).append([r1(x-k[0]*256+128),r1(z-k[1]*256+243)]+fila)
for t,x,z,an,w,l in marcas:poner('m',x,z,[t,round(an,4),r1(w),r1(l)])
for n,x,z,an in numeros:poner('n',x,z,[n,round(an,4)])
for x,z,an,ref in esperas:poner('e',x,z,[round(an,3),ref])
for x,z,an,tipo,zn,k in aviones:poner('a',x,z,[round(an,3),list(TIPOS).index(tipo),zn,k])
for x,z,X,Z in puentes:poner('b',x,z,[r1(X-x),r1(Z-z)])
for o in celdas.values():
    for k in [k for k,v in o.items() if v==[]]:del o[k]
r2=lambda g:[round(v,1) for p in g.exterior.coords[:-1] for v in p]
for id,o in list(celdas.items()):
    X,Z=id[0]*256-128,id[1]*256-243;q=box(X,Z,X+256,Z+256)
    for clave,g in(('h',alto),('k',bajo)):
        v=[rel(X,Z,p.exterior.coords[:-1]) for p in partes(g.intersection(q),'Polygon') if p.area>1]
        if v:o[clave]=v
    v=[rel(X,Z,p.coords) for p in partes(unary_union(aletas).intersection(q),'LineString') if p.length>1]
    if v:o['v']=v
for x,z,an in portones:poner('g',x,z,[round(an,3)])
for x,z,tipo,lado in puestos:poner('q',x,z,[tipo,lado])
# Muros en módulos de unos 8 m. [x,z,dx,dz,zona alta]
co=list(muro.exterior.coords)[:-1]
if not muro.exterior.is_ccw:co=co[::-1]
for k,p in enumerate(co):
    q=co[(k+1)%len(co)];l=math.hypot(q[0]-p[0],q[1]-p[1]);m=max(1,round(l/8.2))
    if l<.3:continue
    for i in range(m):
        A=[p[c]+(q[c]-p[c])*i/m for c in(0,1)];B=[p[c]+(q[c]-p[c])*(i+1)/m for c in(0,1)];M=Point((A[0]+B[0])/2,(A[1]+B[1])/2)
        if M.distance(publica)<.9:continue
        poner('w',*A,[r1(B[0]-A[0]),r1(B[1]-A[1]),1 if alto.buffer(-1).contains(M) else 0])
# Ventanal alto donde la cubierta principal se levanta sobre los muelles.
for l in partes(alto.exterior.intersection(techo.buffer(-1.5)),'LineString'):
    m=max(1,round(l.length/8))
    for i in range(m):
        A,B=l.interpolate(i/m,normalized=True),l.interpolate((i+1)/m,normalized=True);poner('u',A.x,A.y,[r1(B.x-A.x),r1(B.y-A.y)])
# Bordes de cubierta. [x,z,dx,dz,alta]
for zona,g in((1,alto),(0,techo)):
    co=list(g.exterior.coords)[:-1]
    if not g.exterior.is_ccw:co=co[::-1]
    for k,p in enumerate(co):
        q=co[(k+1)%len(co)];l=math.hypot(q[0]-p[0],q[1]-p[1]);m=max(1,round(l/30))
        for i in range(m):
            A=[p[c]+(q[c]-p[c])*i/m for c in(0,1)];B=[p[c]+(q[c]-p[c])*(i+1)/m for c in(0,1)]
            if not zona and alto.buffer(.6).contains(Point((A[0]+B[0])/2,(A[1]+B[1])/2)):continue
            poner('f',*A,[r1(B[0]-A[0]),r1(B[1]-A[1]),zona])
celdas={k:o for k,o in celdas.items() if o}
sal='// Generado por source/eldorado/construir.py. No editar a mano.\n// © colaboradores de OpenStreetMap, ODbL 1.0.\n// Decímetros desde la esquina de la celda (256i-128, 256j-243).\n'
sal+='export const techoAlto='+json.dumps(r2(alto),separators=(',',':'))+'\n'
sal+='export const techoT1='+json.dumps(r2(techo),separators=(',',':'))+'\n'
sal+='export const muroT1='+json.dumps(r2(muro),separators=(',',':'))+'\n'
sal+='export const parqueoAlto='+json.dumps(r2(edificioParqueo),separators=(',',':'))+'\n'
sal+='export const celdas={\n'+',\n'.join('"%d_%d":%s'%(i,j,re.sub(r'"([a-z])":',r'\1:',json.dumps(o,separators=(',',':')))) for (i,j),o in sorted(celdas.items()))+'\n}\n'
open(RAIZ+'/dist/elDoradoDatos.js','w').write(sal)
# celdas_nuevas.json es la lista fija de celdas creadas por celdas.mjs; 'faltan' sólo avisa.
from collections import Counter
print('bytes',len(sal),'celdas',len(celdas),'faltan',len(faltan),faltan)
print('ha pista %.1f berma %.1f rodaje %.1f hombro %.1f plataforma %.1f servicio %.1f parqueo %.1f'%tuple(g.area/1e4 for _,g in CLASES[:DUROS]))
print('líneas',Counter(t for t,_ in lineas),'reja km %.1f'%(reja.length/1e3),'esperas',len(esperas),'puentes',len(puentes),[round(math.hypot(a-c,b-d)) for a,b,c,d in puentes],'aviones',Counter((q[3],q[4]) for q in aviones))
print('portones',len(portones),[(round(p[0]),round(p[1])) for p in portones],'aletas',len(aletas),'puestos',Counter(p[2] for p in puestos),'techo',round(techo.area),'alto',round(alto.area),'muro',round(muro.area),len(muro.exterior.coords))
r={}
for i,j in sorted(celdas):r.setdefault(i,[]).append(j)
print(json.dumps({i:[min(v),max(v)] for i,v in r.items()},separators=(',',':')),[i for i,v in r.items() if len(v)!=max(v)-min(v)+1])
if os.environ.get('VER'):
    from PIL import Image,ImageDraw
    x0,z0,x1,z1,e=[float(v) for v in os.environ['VER'].split(',')[:5]];im=Image.new('RGB',(int((x1-x0)*e),int((z1-z0)*e)),'#6b7a45');dr=ImageDraw.Draw(im)
    f=lambda pts:[((x-x0)*e,(z-z0)*e) for x,z in pts]
    for (k,g),col in zip(CLASES,['#2b2d30','#3c3e42','#45484c','#54575a','#b9b4a8','#5a5a5a','#4a4a55','#7c9166','#99d49d']):
        for p in partes(g,'Polygon'):
            dr.polygon(f(p.exterior.coords),fill=col)
            for h in p.interiors:dr.polygon(f(h.coords),fill='#6b7a45')
    for t,l in lineas:dr.line(f(l.coords),fill={5:'#c33'}.get(t,'#e2b62c'),width=1)
    for t,x,z,an,w,l in marcas:
        u,v=math.cos(an),math.sin(an);dr.polygon(f([(x+a*l/2*u-b*w/2*v,z+a*l/2*v+b*w/2*u) for a,b in((1,1),(1,-1),(-1,-1),(-1,1))]),fill='#fff' if not t else '#222')
    for g in [techo,t2]+carga+hangares:
        for p in partes(g,'Polygon'):dr.polygon(f(p.exterior.coords),fill='#8fa7b8')
    for g,c in((alto,'#06c'),(muro,'#c00')):dr.line(f(g.exterior.coords),fill=c)
    for x,z,t,l in puestos:dr.ellipse([(x-x0)*e-1,(z-z0)*e-1,(x-x0)*e+1,(z-z0)*e+1],fill=['#fff','#fd0','#8cf','#f80'][t])
    for l in aletas:dr.line(f(l.coords),fill='#0f0',width=2)
    for x,z,_ in portones:dr.ellipse([(x-x0)*e-4,(z-z0)*e-4,(x-x0)*e+4,(z-z0)*e+4],fill='#0ff')
    for x,z,X,Z in puentes:dr.line(f([(x,z),(X,Z)]),fill='#0ff',width=2)
    for o in ocupado:
        for p in partes(o,'Polygon'):dr.polygon(f(p.exterior.coords),fill='#fff',outline='#a00')
    for p in partes(reja,'LineString'):dr.line(f(p.coords),fill='#f0f',width=2)
    im.save(os.environ['VER'].split(',')[5])
