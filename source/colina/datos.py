"""Colina Campestre sur (punto 47a): escribe dist/colinaDatos.js con la ficha de cada torre (cuerpos y lados), los cerramientos y
porterías de cada conjunto, sus parqueaderos y los árboles que faltan. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely,numpy python -I source/colina/datos.py [carpeta]   (idempotente, unos segundos)
Para otro tramo del barrio: una carpeta hermana con sus propios fichas.py (con ZONA, CELDAS y TOPE), osm.json y copas.json;
con su nombre como argumento se escribe dist/<carpeta>Datos.js."""
import json,math,os,sys
import numpy as np
from shapely import contains_xy
CARPETA=sys.argv[1] if len(sys.argv)>1 else 'colina';A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',CARPETA);sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
import fichas
from fichas import TORRES,CUERPOS,CONJUNTOS,PATIOS,CIERRE_TIPO,HILERAS,VILLAS,LINEAS,PARQUES,ZONA,CELDAS,TOPE
from respetar import respetados
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
SALIDA=os.path.join(A,'..','..','dist',CARPETA+'Datos.js')
R=lambda v:round(v,1)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in CELDAS if (d:=abrir(c))}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
def tocan(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
publicas=unary_union([l.buffer(w) for n,l,w in vias if not n.startswith(('Vía','Conector'))])
calzada=unary_union([l.buffer(w) for _,l,w in vias])
def anillo(g,t=.3):
    """Contorno limpio, en el sentido de las huellas: la calle queda del lado (v,-u)."""
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
plano=lambda r:[R(v) for p in r for v in p]
# --- Torres ---
E={};mio={};partes={}
dentroZona=lambda g:ZONA[0]<g.centroid.x<ZONA[2] and ZONA[1]<g.centroid.y<ZONA[3]
for id,g in P.items():
    k=str(id%100000)
    if k in TORRES and dentroZona(g):assert k not in mio,('repetido',k);mio[k]=id
faltan=[k for k in TORRES if k not in mio]
def codigos(r,propia,otros):
    """Lado -> 0 tapado, 1 libre, 2 a menos de 40 m de una vía pública y sin nada delante."""
    n=len(r);o=[]
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<.8:o.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;q=[Point(x+u*L*k+v*.7,z+v*L*k-u*.7) for k in(.2,.5,.8)]
        if sum(bool(tocan(p,propia)) or any(h.contains(p) for h in otros) for p in q)>1:o.append(0);continue
        ve=0
        for k in(.15,.5,.85):
            a=(x+u*L*k+v*.7,z+v*L*k-u*.7);rayo=LineString([a,(a[0]+v*40,a[1]-u*40)]);c=rayo.intersection(publicas)
            if c.is_empty:continue
            d=Point(a).distance(c);corto=LineString([a,(a[0]+v*d,a[1]-u*d)])
            if not tocan(corto,propia) and not any(h.intersects(corto) for h in otros):ve+=1
        o.append(2 if ve>1 else 1)
    return o
def cuerpos(id,k,tipo,op):
    g=P[id];pisos=op.get('pisos',predios[id][1])
    if k in CUERPOS and len(CUERPOS[k][0])==3: # el predio se reparte por zonas, cada una con su altura
        return [(k0,k1,max(getattr(q,'geoms',[q]),key=lambda e:e.area)) for k0,k1,z in CUERPOS[k] for q in [g.intersection(Polygon(z))]]
    if k in CUERPOS:
        l=[]
        for k0,k1,a,b,s0,s1,f in CUERPOS[k]:
            L=math.dist(a,b);u,v=(b[0]-a[0])/L,(b[1]-a[1])/L;s=1 if g.contains(Point(a[0]+u*L/2-v*5,a[1]+v*L/2+u*5)) else -1
            q=lambda t,o:(a[0]+u*t-v*o*s,a[1]+v*t+u*o*s);l.append((k0,k1,Polygon([q(s0,.2),q(s1,.2),q(s1,f),q(s0,f)])))
        if 'sinbase' in op: # 1: el resto del predio es patio, no plataforma. La torre no se sale de él.
            h=g.buffer(.4,join_style=2);return ([] if op['sinbase'] else [(0,1,g)])+[(a,b,max(getattr(p,'geoms',[p]),key=lambda e:e.area)) for a,b,q in l for p in [q.intersection(h)]]
        return [(0,1,g)]+l
    if k=='28264': # La torre es la mitad occidental; el resto es el salón y la cancha cubierta.
        c=Polygon([(-4150,-3960),(-4112.6,-3960),(-4112.6,-3915),(-4150,-3915)]);return [(0,pisos,g.intersection(c)),(0,2,g.difference(c))]
    if tipo=='miradores' and pisos>6: # Los dos últimos pisos se retiran en terrazas.
        h=g.buffer(-2.4,join_style=2);h=max(h.geoms,key=lambda q:q.area) if isinstance(h,MultiPolygon) else h
        if h.area>g.area*.4:return [(0,pisos-2,g),(pisos-2,pisos,h)]
    return [(0,pisos,g)]
for k,id in mio.items():
    tipo,op=TORRES[k];c=cuerpos(id,k,tipo,op);l=[];polis=[q for *_,q in c]
    for i,(a,b,q) in enumerate(c):
        r=anillo(q,.45 if q.area>250 else .2);otros=[h for j,h in enumerate(polis) if j!=i and c[j][1]>a and c[j][0]<=a and not (c[j][0]<a and h.contains(q.centroid))]
        # De lejos basta la forma gruesa: sin dientes de menos de metro y medio.
        w=q.buffer(1.1,join_style=2).buffer(-1.1,join_style=2);w=anillo(w.buffer(-1.1,join_style=2).buffer(1.1,join_style=2) if w.buffer(-1.1).area>q.area*.6 else w,1.3)
        cod=codigos(r,id,otros)
        # mira=(x,z): también llevan detalle los lados libres que dan hacia allá (un parque, una plazoleta).
        if 'mira' in op:cod=[2 if e==1 and ((q1[1]-q0[1])*op['mira'][0]-(q1[0]-q0[0])*op['mira'][1])>.7*math.dist(q0,q1) else e for e,q0,q1 in zip(cod,r,r[1:]+r[:1])]
        l.append([a,b,plano(r),cod,plano(w),[min(1,e) for e in codigos(w,id,otros)]])
    E.setdefault(donde[id],{})[id]=[tipo,{q:v for q,v in op.items() if q in('teja','techos')},l]
torres=unary_union([P[i] for i in mio.values()]);todo=unary_union(list(P[k] for k in tocan(Polygon([(ZONA[0]-50,ZONA[1]-50),(ZONA[2]+50,ZONA[1]-50),(ZONA[2]+50,ZONA[3]+50),(ZONA[0]-50,ZONA[3]+50)]))))
# --- Casas ---
def rectangulos(g,ang,cuantos=3,minimo=14):
    """Los rectángulos más grandes que caben en la huella, orientados con el frente: cada uno es un tejado (como en santaAna/datos.py)."""
    c,s=math.cos(-ang),math.sin(-ang);q=Polygon([(x*c-z*s,x*s+z*c) for x,z in g.exterior.coords]).buffer(0);x0,z0,x1,z1=q.bounds;p=.5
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
        _,i,j,w,h=mejor;M[j:j+h,i:i+w]=False;o.append((x0+i*p,z0+j*p,w*p,h*p))
    c,s=math.cos(ang),math.sin(ang);r=[]
    for a,b,w,h in o:
        x,z=a+w/2,b+h/2;r.append([R(x*c-z*s),R(x*s+z*c),round(c,3),round(s,3),R(w/2),R(h/2)])
    return r
# Hileras con cubierta a dos aguas: techos=n pide los n rectángulos mayores de la huella, orientados con su lado más largo.
for c in E.values():
    for id,q in c.items():
        if 'techos' in q[1]:
            r=list(P[id].simplify(1.5).exterior.coords);a,b=max(zip(r,r[1:]),key=lambda e:math.dist(*e));q[1]['techos']=rectangulos(P[id],math.atan2(b[1]-a[1],b[0]-a[0]),q[1]['techos'],25)
H={};ANTE={};barrio=Polygon(VILLAS)
# Lo que este mismo guion ya escribió no cuenta como modelo ajeno.
import respetar;texto=open(SALIDA).read() if os.path.exists(SALIDA) else None
if texto:open(SALIDA,'w').close()
respetar.nombrados()
if texto:open(SALIDA,'w').write(texto)
quedan={c:respetados(c) for c in CELDAS if c in D}
for id,g in P.items():
    k=str(id%100000);fila=k in HILERAS and dentroZona(g);pisos=predios[id][1]
    if id in mio.values() or not fila and not(barrio.contains(g.centroid) and pisos<=3 and 45<g.area<330 and id not in quedan[donde[id]]):continue
    r=anillo(g,.4);cod=codigos(r,id,[]);n=len(r);largo=lambda i:math.dist(r[i],r[(i+1)%n]);calle=[i for i in range(n) if cod[i]==2]
    if not calle and not fila:continue
    j=max(calle or range(n),key=largo);a=r[j];b=r[(j+1)%n];ang=math.atan2(b[1]-a[1],b[0]-a[0])
    if fila:ang=max(((largo(i),math.atan2(r[(i+1)%n][1]-r[i][1],r[(i+1)%n][0]-r[i][0])) for i in range(n)))[1]
    if calle: # Antejardín: reja baja con machones a tres metros de la calzada.
        L=largo(j);u,v=(b[0]-a[0])/L,(b[1]-a[1])/L;d=min((publicas.distance(Point(a[0]+u*L*t,a[1]+v*L*t)) for t in(.05,.5,.95)))-3.05
        if 1.3<d<9:
            q=[(a[0]+v*d,a[1]-u*d),(b[0]+v*d,b[1]-u*d)]
            if todo.distance(LineString(q))>.5:ANTE.setdefault(celda((q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2),[]).append(['azul' if fila else 'villa',*map(R,(*q[1],*q[0]))])
    H.setdefault(donde[id],{})[id]=[1 if fila else 0,min(pisos,2) if not fila else 2,plano(r),cod,j,rectangulos(g,ang,2 if not fila else 3)]
# --- Conjuntos: lindero, portería y parqueaderos ---
O=json.load(open(os.path.join(A,'osm.json')));lotes={int(i):Polygon(p).buffer(0) for i,(n,p) in O['conjuntos'].items()};pasillos=[LineString(p) for p in O['pasillos']]
def pisar(donde,g,minimo):
    """Parte el piso en anillos sin huecos que no se salgan de su celda."""
    piezas=[q for q in (g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon' and q.area>=minimo]
    while piezas:
        h=piezas.pop();x0,z0,x1,z1=h.bounds;cx=[math.floor((v+128)/256) for v in(x0+.01,x1-.01)];cz=[math.floor((v+243)/256) for v in(z0+.01,z1-.01)]
        if cx[0]!=cx[1]:corte=('x',cx[1]*256-128)
        elif cz[0]!=cz[1]:corte=('z',cz[1]*256-243)
        elif h.interiors:corte=('x',Polygon(h.interiors[0]).centroid.x)
        else:donde.setdefault(celda(*h.representative_point().coords[0]),[]).append(plano(anillo(h,.1)));continue
        for lado in(-1,1):
            m=Polygon([(corte[1],-9e3),(corte[1],9e3),(corte[1]+lado*9e3,9e3),(corte[1]+lado*9e3,-9e3)]) if corte[0]=='x' else Polygon([(-9e3,corte[1]),(9e3,corte[1]),(9e3,corte[1]+lado*9e3),(-9e3,corte[1]+lado*9e3)])
            w=h.intersection(m);piezas+=[e for e in (w.geoms if hasattr(w,'geoms') else [w]) if e.geom_type=='Polygon' and e.area>2]
# Torres sueltas: lote propio alrededor de la huella.
for k,id in mio.items():
    t=TORRES[k][0];g=P[id]
    if t not in CIERRE_TIPO or any(q.buffer(3).contains(g.centroid) for q in lotes.values()):continue
    h=g.buffer(4.5,join_style=2).difference(unary_union(list(lotes.values())).buffer(.5));o=[P[j] for j in tocan(h,id)]
    if o:h=h.difference(unary_union(o).buffer(.6))
    h=max(h.geoms,key=lambda q:q.area) if isinstance(h,MultiPolygon) else h
    if h.contains(g.centroid):lotes[id]=Polygon(h.exterior);CONJUNTOS[id]=(CIERRE_TIPO[t],0)
C={};G={};asfaltos={};adoquines={};suelos=[];cupos=[];hecho=None;prohibido=publicas.buffer(2.75).union(todo.buffer(.35))
for i,g in sorted(lotes.items(),key=lambda q:-q[1].area):
    estilo,caseta=CONJUNTOS[i];h=g.buffer(-.3).difference(publicas.buffer(2.95));h=max(h.geoms,key=lambda q:q.area) if isinstance(h,MultiPolygon) else h;b=h.exterior.difference(prohibido)
    if hecho:b=b.difference(hecho.buffer(1.6))
    nuevo=[t for t in (b.geoms if hasattr(b,'geoms') else [b]) if t.length>2.5]
    if len(nuevo)>1 and math.dist(nuevo[0].coords[0],nuevo[-1].coords[-1])<.1:nuevo=[LineString([*nuevo[-1].coords,*nuevo[0].coords[1:]]),*nuevo[1:-1]]
    if not nuevo:continue
    # Portería: donde el pasillo interno cruza el lindero; si no hay, en el tramo más cercano a una calle.
    borde=g.exterior;cr=[q for l in pasillos if l.intersects(borde) for q in ([l.intersection(borde)] if l.intersection(borde).geom_type=='Point' else list(getattr(l.intersection(borde),'geoms',[])))]
    # Si el mapa trae la puerta del conjunto (`puertas` en osm.json), manda sobre los cruces de pasillos.
    cr=[q for q in map(Point,O.get('puertas',[])) if borde.distance(q)<6] or cr
    mejor=None
    for t in nuevo:
        if t.length<9:continue
        for s in range(5,int(t.length)-4):
            p=t.interpolate(s);d=publicas.distance(p);c=min((p.distance(q) for q in cr),default=30)
            q0,q1=t.interpolate(s-3.6),t.interpolate(s+3.6)
            if q0.distance(q1)<7 or d>9:continue
            u,w=(q1.x-q0.x)/q0.distance(q1),(q1.y-q0.y)/q0.distance(q1)
            if not g.contains(Point(p.x-w*1.5,p.y+u*1.5)):u,w=-u,-w
            pisa=[Point(p.x+u*a-w*o,p.y+w*a+u*o) for a,o in((-6,.3),(-4,.3),(3.1,0),(0,4),*(((6.3,1.3),(6.3,3.9),(3.7,2.6)) if caseta else ()))]
            if any(publicas.distance(q)<2.3 for q in pisa) or any(todo.distance(q)<.4 for q in (pisa if caseta else pisa[:3])):continue
            v=d+min(c,30)*.6
            if mejor is None or v<mejor[0]:mejor=(v,t,s,p)
    for t in nuevo:
        tr=[t]
        if mejor and t is mejor[1]:tr=[substring(t,0,mejor[2]-3.1),substring(t,mejor[2]+3.1,t.length)]
        for q in tr:
            q=q.simplify(.15);r=list(q.coords)
            # El interior queda a la izquierda de ir de un punto al otro: (-v,u).
            (x,z),(X,Z)=r[0],r[1];L=math.dist(r[0],r[1]);m=Point((x+X)/2-(Z-z)/L*.8,(z+Z)/2+(X-x)/L*.8)
            if not g.contains(m):r=r[::-1]
            for a,c in zip(r,r[1:]):
                L=math.dist(a,c);n=max(1,math.ceil(L/60))
                for h in range(n):
                    p,w=[(a[0]+(c[0]-a[0])*(h+e)/n,a[1]+(c[1]-a[1])*(h+e)/n) for e in(0,1)]
                    if L>.4:C.setdefault(celda((p[0]+w[0])/2,(p[1]+w[1])/2),[]).append([estilo,*map(R,(*p,*w))])
    if mejor:
        _,t,s,p=mejor;a,c=t.interpolate(s-1),t.interpolate(s+1);u,v=(c.x-a.x)/2,(c.y-a.y)/2
        if not g.contains(Point(p.x-v*1.5,p.y+u*1.5)):u,v=-u,-v
        G.setdefault(celda(p.x,p.y),[]).append([estilo,R(p.x),R(p.y),round(u,3),round(v,3),caseta])
    hecho=nuevo[0] if hecho is None else hecho;hecho=unary_union([hecho,*nuevo])
    # Pasillos: asfalto o adoquín de seis metros y carros a los lados donde quepan.
    ll=[l.intersection(g) for l in pasillos if l.intersects(g)]
    if not ll:continue
    via=unary_union([l.buffer(2.9,cap_style=2) for l in ll]);libre=g.buffer(-1.2).difference(todo.buffer(.8));n0=len(cupos)
    for l in ll:
        for s in (l.geoms if hasattr(l,'geoms') else [l]):
            if s.geom_type!='LineString':continue
            for a,c in zip(s.coords,list(s.coords)[1:]):
                L=math.dist(a,c);u,v=((c[0]-a[0])/L,(c[1]-a[1])/L) if L else (1,0)
                for lado in(1,-1):
                    for h in range(int(L/2.6)):
                        t=(h+.5)*2.6;q=lambda e,o:(a[0]+u*(t+e)-v*o*lado,a[1]+v*(t+e)+u*o*lado);caja=Polygon([q(-1.2,3),q(1.2,3),q(1.2,7.9),q(-1.2,7.9)])
                        if libre.contains(caja) and not via.intersects(caja.buffer(-.1)) and all(math.dist(q(0,5.4),w[:2])>2.4 for w in cupos):cupos.append([*map(R,q(0,5.4)),round(math.atan2(v*lado,u*lado),2)])
    # Tope de cupos por conjunto: repartidos, no los primeros.
    tope=40 if g.area>15e3 else 18
    if len(cupos)-n0>tope:q=cupos[n0:];cupos[n0:]=[q[int(e*len(q)/tope)] for e in range(tope)]
    bahias=unary_union([Point(x,z).buffer(3.1) for x,z,_ in cupos[n0:]]) if cupos[n0:] else Point(0,0)
    suelo=unary_union([via,bahias]).buffer(.6).buffer(-.6).intersection(g.buffer(-.4)).difference(todo.buffer(.05)).simplify(.4)
    pisar(asfaltos,suelo,25)
    suelos.append(suelo)
# Patios de adoquín donde la aérea los muestra, con tres metros de jardín contra la reja.
negro=unary_union(suelos).buffer(.1)
prado=unary_union([Polygon([(x/10,z/10) for x,z in q[1]]).buffer(0) for d in D.values() for q in d[2] if q[0] in(1,2,4) and len(q[1])>3])
# Pasto del predio donde el mapa no lo trae y saldría la losa de concreto (opcional).
prados={}
for i in getattr(fichas,'PRADOS',[]):pisar(prados,lotes[i].buffer(-.2).difference(publicas.buffer(2.8)).simplify(.5),40)
for i in PATIOS:pisar(adoquines,lotes[i].buffer(-3).difference(negro).difference(prado).difference(publicas.buffer(5)).difference(todo.buffer(1.6)).buffer(-.9).buffer(.9).simplify(.6),40)
# Parqueaderos trazados a mano (opcionales): pavimento y filas de carros.
for piso,q in getattr(fichas,'SUELOS',[]):
    q=Polygon(q).difference(publicas.buffer(2.9)).difference(todo.buffer(.3));suelos.append(q);pisar(asfaltos if piso=='asfalto' else adoquines,q,25)
for x,z,X,Z,a in getattr(fichas,'FILAS',[]):
    n=int(math.dist((x,z),(X,Z))/2.7);cupos+=[[R(x+(X-x)*(k+.5)/n),R(z+(Z-z)*(k+.5)/n),a] for k in range(n) if k%7!=6 and todo.distance(Point(x+(X-x)*(k+.5)/n,z+(Z-z)*(k+.5)/n))>3]
for e,*q in LINEAS:C.setdefault(celda((q[0]+q[2])/2,(q[1]+q[3])/2),[]).append([e,*map(R,q)])
J0={}
for x,z,a in PARQUES:J0.setdefault(celda(x,z),[]).append([x,z,a])
jugar=unary_union([Point(x,z).buffer(6.5) for x,z,_ in PARQUES])
for c,l in ANTE.items():C.setdefault(c,[]).extend(l)
# --- Árboles: copas vistas en la aérea (copas.json) que el mapa no traía ---
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];puestos=[];T={}
lineas=unary_union([LineString([(t[1],t[2]),(t[3],t[4])]) for l in C.values() for t in l]);asf=unary_union([Polygon(list(zip(r[::2],r[1::2]))).buffer(0) for l in asfaltos.values() for r in l])
canchas=unary_union([Polygon([(x/10,z/10) for x,z in q[1]]).buffer(1) for d in D.values() for q in d[2] if q[0]==4 and len(q[1])>2])
puertas=unary_union([Point(q[1],q[2]).buffer(5.5) for l in G.values() for q in l]);f=os.path.join(A,'copas.json')
for x,z,alto,tipo in (json.load(open(f)) if os.path.exists(f) else []):
    p=Point(x,z)
    if calzada.distance(p)<.9 or todo.distance(p)<1.9 or lineas.distance(p)<.9 or jugar.contains(p) or canchas.contains(p) or asf.contains(p) or puertas.contains(p):continue
    if any(math.dist((x,z),q)<4.6 for q in viejos+puestos):continue
    c=celda(x,z)
    if len(T.get(c,[]))>=TOPE.get(c,30):continue
    puestos.append((x,z));T.setdefault(c,[]).append([R(x),R(z),alto,tipo,1+int(x*7+z*13)%3])
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('.0,',',').replace('.0]',']')
open(SALIDA,'w').write(f"""// Lo escribe source/colina/datos.py{' '+CARPETA if CARPETA!='colina' else ''}: no editar a mano. Linderos y pasillos: OpenStreetMap (ODbL). Huellas: Catastro.
// celda -> predio -> [tipo, opciones, [[piso inicial, piso final, contorno, lados: 0 tapado, 1 libre, 2 a la calle, contorno grueso para lejos, sus lados]]]
export const torres={J(E)}
// celda -> predio -> [0 villa o 1 hilera, pisos, contorno, lados, frente, tejados [x, z, eje x, eje z, medio largo, medio fondo]]
export const casas={J(H)}
// celda -> [cierre, x, z, X, Z]; el conjunto queda a la izquierda de ir de x a X.
export const cierres={J(C)}
// celda -> [cierre, x, z, u, v, caseta]
export const porterias={J(G)}
export const asfaltos={J(asfaltos)}
export const adoquines={J(adoquines)}
export const parques={J(J0)}
{'export const prados='+J(prados)+chr(10) if prados else ''}// [x, z, rumbo]
export const cupos={J(cupos)}
export const arboles={J(T)}
""")
print('casas',{c:len(v) for c,v in H.items()},'torres',{c:len(v) for c,v in E.items()},'a la calle',sum(k==2 for c in E.values() for e in c.values() for q in e[2] for k in q[3]),'cierres',sum(map(len,C.values())),'porterías',sum(map(len,G.values())),'pisos',sum(map(len,asfaltos.values())),sum(map(len,adoquines.values())),'cupos',len(cupos),'árboles',{c:len(v) for c,v in T.items()},os.path.getsize(SALIDA))
print('fichas sin predio',faltan)
