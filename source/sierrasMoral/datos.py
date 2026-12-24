"""Sierras del Moral (punto 30d): escribe dist/sierrasMoralDatos.js y source/predios/cerramientos/sierrasMoral.json. Las celdas sólo se leen.
Uso: uv run -q --with shapely python -I source/sierrasMoral/datos.py   (idempotente, unos segundos; después de celdas.py)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas'),A];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
del sys.modules['celdas']
from fichas import *
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union,substring,nearest_points
from shapely.strtree import STRtree
from shapely.prepared import prep
from shapely import affinity
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
MIAS=['2_-21','2_-22','3_-21','3_-22'];D={c:abrir(c) for c in ['1_-21','1_-22','2_-20','3_-20',*MIAS]}
P={};donde={}
for c in MIAS:
    for e in D[c][1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c
H=json.load(open(A+'/huellas.json'));internas=[(n,cm/100,LineString(p)) for n,cm,_,p in json.load(open(A+'/vias.json'))['vias']]
vias=[(v[2],v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,w,l in vias]);propias=unary_union([l.buffer(w) for _,w,l in internas]);anden=prep(calzada.buffer(2.62))
barrio=unary_union([Polygon(r).buffer(.5) for r in H['lotes'].values()]+[l.buffer(w+4) for _,w,l in internas[:4]]);mio=prep(barrio)
def anillo(g,t):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
cons=[(l,p,Polygon(r).buffer(0)) for l,p,r in H['construcciones']]
def cerca(g,t):
    c=g.centroid;return next((k for k in t if math.dist(k,(c.x,c.y))<3),None)
# --- Casas de ladrillo y teja: todas son la misma planta de tres cuerpos, unas al derecho y otras en espejo ---
# Local: s del poniente (la vista) al oriente (la calle); o a lo ancho. Cuerpo largo, cuerpo del salón y cuerpo de servicio.
CUERPOS=[(0,15.75,-2.25,2.25),(2.25,11.25,-6.75,-2.25),(2.25,7.75,2.25,4.45)]
def planta(x,z,t,m):
    C,S=math.cos(t),math.sin(t);q=lambda s,o:(x+s*C-m*o*S,z+s*S+m*o*C);return unary_union([Polygon([q(a,c),q(b,c),q(b,d),q(a,d)]).buffer(.02) for a,b,c,d in CUERPOS])
casas=[];garajes=[]
for l,p,g in cons:
    if l!=CASAS or p<2 or cerca(g,SUELTAS):continue
    n=round(g.area/124);r=list(g.exterior.coords);queda=g;hay=[];cand=[]
    # Cada casa se reconoce por la punta de su cuerpo largo: un lado de 4,5 m del que sale la planta entera.
    for (x,z),(X,Z) in zip(r,r[1:]):
        if abs(math.hypot(X-x,Z-z)-4.5)>.25:continue
        for s in(1,-1):
            t=math.atan2(Z-z,X-x)+s*math.pi/2;t=math.atan2(math.sin(t),math.cos(t))
            if math.cos(t)<.7:continue
            for m in(1,-1):
                q=planta((x+X)/2,(z+Z)/2,t,m);cand.append((g.intersection(q).area/q.area,(x+X)/2,(z+Z)/2,t,m,q))
    for f,x,z,t,m,q in sorted(cand,key=lambda c:-c[0]):
        if f>.93 and queda.intersection(q).area>.9*q.area:hay.append([R(x),R(z),round(t,4),m]);queda=queda.difference(q)
    assert len(hay)==n,(n,hay,queda.area);casas+=hay
G=[]
for l,p,g in cons:
    if l==CASAS and p==1 and g.area<30:
        c=g.centroid;k=min(range(len(casas)),key=lambda k:math.dist((c.x,c.y),(casas[k][0]+13*math.cos(casas[k][2]),casas[k][1]+13*math.sin(casas[k][2]))));G.append([R(c.x),R(c.y),casas[k][2],4.8 if g.area>22 else 3.6])
garajes=[affinity.rotate(Point(x,z).buffer(l/2,cap_style=3),t,use_radians=True) for x,z,t,l in G];cuerpos=[planta(*c) for c in casas]
# --- Edificios ---
U=[]
for l,p,g in cons:
    if l==GRADAS and p==4:U.append(['apto',L(len(U),'#e4e1da',b='l'),4,g,'grada'])
    elif (k:=cerca(g,TORRES)):
        m=g.minimum_rotated_rectangle;r=list(m.exterior.coords);a,b=max(((r[i],r[i+1]) for i in range(2)),key=lambda q:math.dist(*q));t=math.atan2(b[1]-a[1],b[0]-a[0]);f=math.dist(a,b)/38;w=m.area/math.dist(a,b)/20
        q=[(s*f,o*w) for s,o in ALA]+[(-s*f,o*w) for s,o in ALA[::-1]];U.append(['apto',TORRES[k],p,Polygon([(m.centroid.x+s*math.cos(t)-o*math.sin(t),m.centroid.y+s*math.sin(t)+o*math.cos(t)) for s,o in q]),'torre'])
    elif (k:=cerca(g,DETALLE)):U.append(['apto',DETALLE[k],p,g,'torre'])
    elif (k:=cerca(g,SUELTAS)):U.append([*SUELTAS[k],g,'suelta'])
for l,pisos in UNIR.items():
    u=unary_union([g.buffer(.3) for m,p,g in cons if m==l and p>5]).buffer(-.3)
    for g in getattr(u,'geoms',[u]):
        if g.area>200:U.append(['apto',L(len(U),'#dfddd6',b='l'),pisos,g,'torre'])
originales=[g for *_,g in cons]
for q in U:
    o=q[3]
    for _ in range(12):
        d=q[3].distance(propias)
        if d>=2.85:break
        a,b=nearest_points(propias,q[3]);c=q[3].centroid;u,v=(b.x-a.x,b.y-a.y) if d>.05 else (c.x-a.x,c.y-a.y);n=math.hypot(u,v);q[3]=affinity.translate(q[3],u/n*(2.95-d),v/n*(2.95-d))
    if q[3] is not o:print('corrida',q[4],round(o.centroid.x),round(o.centroid.y),round(q[3].centroid.distance(o.centroid),1),'m')
mios=[i for i,g in P.items() if any(g.intersection(q).area>.3*min(g.area,q.area) for q in originales)]
todos=[q[3] for q in U]+cuerpos+garajes+[P[i] for i in P if i not in mios];arbol=STRtree(todos)
def fachadas(r,yo):
    """Por lado: 0 pegado a otro volumen, 1 interior, 2 mira a una vía a menos de 40 m, 10 + antejardín si da a la calle."""
    f=[]
    for i,x,z,X,Z,L,u,v in lados(r):
        if L<.8:f.append(0);continue
        q=[Point(x+u*L*t+v*.9,z+v*L*t-u*.9) for t in(.2,.5,.8)]
        if sum(any(j!=yo and todos[j].contains(p) for j in arbol.query(p)) for p in q)>1:f.append(0);continue
        if L<1.6:f.append(1);continue
        rayo=LineString([(x+u*L/2+v*.3,z+v*L/2-u*.3),(x+u*L/2+v*40,z+v*L/2-u*40)]);choca=[rayo.project(Point(rayo.intersection(todos[j]).representative_point())) for j in arbol.query(rayo) if rayo.intersects(todos[j])]
        via=rayo.intersection(calzada);d=min([99]+[rayo.project(Point(c)) for g in (getattr(via,'geoms',[via]) if not via.is_empty else []) for c in g.coords])+.3
        f.append(1 if d>min([99]+choca) else R(10+min(9,max(0,d-2.75))) if d<11 else 2 if d<(26 if len(r)>20 else 40) else 1)
    return f
E={};faldones={}
for k,(fam,op,pisos,g,tipo) in enumerate(U):
    r=anillo(g,.7 if tipo=='grada' else .5);c=g.representative_point();q=celda(c.x,c.y);E.setdefault(q,[]).append([fam,op,pisos,[R(v) for p in r for v in p],fachadas(r,k)])
    if tipo=='grada':
        # Dos cuerpos de teja a través del bloque, entre las terrazas blancas (aérea).
        m=list(g.minimum_rotated_rectangle.exterior.coords);a,b=max(((m[i],m[i+1]) for i in range(2)),key=lambda q:abs(q[1][0]-q[0][0]));t=math.atan2(b[1]-a[1],b[0]-a[0]);faldones.setdefault(q,[]).append([len(E[q])-1,R(g.centroid.x),R(g.centroid.y),round(t,3)])
# --- Portería: en el eje de la Calle 146 ---
via=internas[0][2];s=PORTERIA['s'];c,a,b=via.interpolate(s),via.interpolate(s-2),via.interpolate(s+2);giro=math.atan2(b.y-a.y,b.x-a.x);w=internas[0][1]
porteria=[R(c.x),R(c.y),round(giro,4),PORTERIA['largo'],w]
en=lambda s,o:(porteria[0]+s*math.cos(giro)-o*math.sin(giro),porteria[1]+s*math.sin(giro)+o*math.cos(giro))
TAL=[]
for k in(-1,1):x,z=en(-4.6,k*(w+.75));TAL.append([R(x),R(z),R(giro-k*math.pi/2),3.7])
libre_porteria=Point(c).buffer(13);x,z=CABINA_ALTA;q=internas[2][2];s=q.project(Point(x,z));a,b=q.interpolate(s-1),q.interpolate(s+1);cabina=[x,z,round(math.atan2(b.y-a.y,b.x-a.x),3)]
# --- Faroles ---
volumenes=unary_union(todos);viejos=[(x[0]/10,x[1]/10) for d in D.values() for x in d[3]];T={};F={};W={};puestos=[]
canchas=unary_union([affinity.rotate(LineString([(x-w/2,z),(x+w/2,z)]).buffer(l/2,cap_style=2),t,origin=(x,z),use_radians=True) for x,z,t,w,l,*_ in CANCHAS])
malo=prep(unary_union([volumenes.buffer(3),calzada.buffer(.9),libre_porteria,canchas.buffer(2),Point(cabina[:2]).buffer(5)]));k=0
for nombre,w,l in internas:
    for s in range(6,int(l.length)-4,9):
        a,b=l.interpolate(s),l.interpolate(s+.6);n=a.distance(b);u,v=(b.x-a.x)/n,(b.y-a.y)/n
        for lado in(-1,1):
            k+=1;x,z=a.x-v*lado*(w+1.05),a.y+u*lado*(w+1.05)
            if not malo.contains(Point(x,z)) and k%5==3 and all(math.dist((x,z),q)>27 for q in puestos):F.setdefault(celda(x,z),[]).append([R(x),R(z)]);puestos.append((x,z))
# --- Bosque: eucaliptos, pinos y acacias altos entre los edificios, con las especies que ya trae cada celda ---
ALTOS=[(4,2,18,25),(7,14,16,23),(7,13,15,21),(5,4,11,17)];META=json.load(open(A+'/bosque.json'))
eje=unary_union([l for _,_,l in internas]);aire=prep(unary_union([volumenes.buffer(4),calzada.buffer(4),libre_porteria.buffer(-3),canchas.buffer(3),Point(cabina[:2]).buffer(6)]))
for c,meta in META.items():
    i,j=map(int,c.split('_'));n=t=0
    while n<meta and t<12000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z);e=eje.distance(p)
        if e>60 or azar(t,5)<(e-26)/60 or aire.contains(p) or not mio.contains(p) or any(abs(x-a)<4.5 and abs(z-b)<4.5 and math.dist((x,z),(a,b))<4 for a,b in viejos+puestos):continue
        q=ALTOS[int(azar(t,9)**1.2*4)];puestos.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),R(q[2]+(q[3]-q[2])*azar(t,11)),q[0],q[1],'ladera'])
    print(c,'árboles de bosque',n,'de',meta)
# --- Muro de piedra de la Séptima: al borde del andén, de la entrada al lindero con La Reserva (z -5519) ---
sept=unary_union([l.buffer(w+3.05) for n,w,l in vias if n=='Avenida Carrera 7' or w==3.6 and n=='Calle 146' and l.distance(Point(393,-5625))<25]);sept=max(getattr(sept,'geoms',[sept]),key=lambda g:g.area);orillas=[LineString(r.coords) for r in(sept.exterior,*sept.interiors)]
def orilla(p,q):
    a,b=Point(p),Point(q);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));i,j=o.project(a),o.project(b);l=substring(o,min(i,j),max(i,j))
    if l.length>o.length/2:l=substring(o,max(i,j),o.length);l=LineString(list(l.coords)+list(substring(o,0,min(i,j)).coords)[1:])
    if Point(l.coords[0]).distance(a)>Point(l.coords[-1]).distance(a):l=LineString(l.coords[::-1])
    return l.simplify(.15)
def muro(l,h,paso=7):
    n=max(1,round(l.length/paso))
    for i in range(n):
        a,b=l.interpolate(i/n,normalized=True),l.interpolate((i+1)/n,normalized=True);g=LineString([a,b])
        if anden.intersects(g.buffer(.16)):print('muro sobre el andén en',round(a.x),round(a.y));continue
        W.setdefault(celda(g.centroid.x,g.centroid.y),[]).append([R(a.x),R(a.y),R(b.x),R(b.y),h,PIEDRA])
muro(orilla((400,-5612),(372,-5521)),1.45)
# Muros de piedra a los dos lados de la subida, de la Séptima a la portería y un poco más arriba.
for k,i,f in((-1,10,16),(-1,24,60),(1,14,46)): # con un claro donde va la cabina
    p=[]
    for s in range(i,f+1,6):
        a,b=via.interpolate(s-.5),via.interpolate(s+.5);m=a.distance(b);q=via.interpolate(s);o=k*(internas[0][1]+3.1);p.append((q.x-(b.y-a.y)/m*o,q.y+(b.x-a.x)/m*o))
    muro(LineString(p),1.05,6)
# --- Reja negra sobre el talud, detrás de las casas, y zócalo de piedra con reja en los lotes verdes del norte ---
def reja(nombre,p,**k):return dict(nombre=nombre,**{**dict(tipo='reja-zocalo',alto=2.1,color='#1b1d1e',zocalo='#a8936c',altoZocalo=.35,piedra=True),**k},puntos=[[R(x),R(z)] for x,z in p])
tramos=[reja('Séptima: reja negra sobre el talud, detrás de las casas',[(381.5,-5522),(381.2,-5562),(387,-5582),(392.5,-5601.5),(410,-5606.5),(414,-5617)]),
 reja('Séptima, al norte de la entrada: muro de piedra y reja',[(405.5,-5667),(401.5,-5688),(396,-5709),(388.5,-5731)],altoZocalo=1.1,alto=2.6)]
for t in tramos:
    if anden.intersects(LineString(t['puntos'])):print('REJA SOBRE EL ANDÉN',t['nombre'],[round(v) for v in LineString(t['puntos']).intersection(calzada.buffer(2.62)).bounds])
d={'predio':'Sierras del Moral, borde de la Avenida Séptima','fuente':'Lindero: lotes 008536059001, 008536001003 y 008536001004 de Catastro Distrital (IDECA, CC BY 4.0). Piedra amarilla y reja negra: fotos de calle de la Séptima con 146, feb-2025.','dentro':[425,-5590],'tramos':tramos}
open(A+'/../predios/cerramientos/sierrasMoral.json','w').write('{'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}:'+(('[\n'+',\n'.join(json.dumps(t,ensure_ascii=False) for t in v)+']') if k=='tramos' else json.dumps(v,ensure_ascii=False)) for k,v in d.items())+'}\n')
# --- Adoquín: rojizo en los callejones de las casas y gris en la entrada, de la Séptima a la portería. Se parte por celda ---
from shapely.geometry import box
ramales=[(n,cm/100,LineString(p)) for n,cm,_,p in json.load(open(A+'/../montearroyo/vias.json'))['vecinas'] if n in('Sierras del Moral, entrada','Sierras del Moral, salida')]
AD={}
# El adoquín empieza en el borde de la vía de la que sale.
avenida=unary_union([l.buffer(w+2,cap_style=2) for n,w,l in vias if n=='Avenida Carrera 7']);principal=via.buffer(internas[0][1]+.1)
for l,w,tono in [(internas[4][2].difference(principal),internas[4][1],0),(internas[5][2].difference(internas[4][2].buffer(internas[4][1]-.3)),internas[5][1],0),(substring(via,0,PORTERIA['s']+PORTERIA['largo']/2),internas[0][1],1),*[(l.difference(avenida),w,1) for _,w,l in ramales]]:
    for c in ['1_-21','1_-22',*MIAS]:
        i,j=map(int,c.split('_'));g=l.intersection(box(i*256-128,j*256-243,i*256+128,j*256+13))
        for q in getattr(g,'geoms',[g]):
            if q.geom_type=='LineString' and q.length>.5:AD.setdefault(c,[]).append([tono,w,[R(v) for p in q.coords for v in p]])
# --- Talud de la Séptima: la celda 1_-21 tiene piso de concreto; entre el andén y el barrio va pasto ---
talud=box(350,-5619,384,-5519).difference(calzada.buffer(2.75));talud=max(getattr(talud,'geoms',[talud]),key=lambda g:g.area if g.centroid.x>368 else 0).simplify(.1);assert talud.centroid.x>368
# --- Árboles del mapa que caen dentro de lo construido ---
ocupado=prep(unary_union([volumenes.buffer(.9),Point(cabina[:2]).buffer(3.4),Polygon([en(s,o) for s,o in((-5,9),(5,9),(5,-11.5),(-5,-11.5))])]));talados={}
for c in MIAS:
    l=[[x[0]/10,x[1]/10] for x in D[c][3] if ocupado.contains(Point(x[0]/10,x[1]/10))]
    if l:talados[c]=l
Q={}
for i in mios:Q.setdefault(donde[i],[]).append(i)
porcelda=lambda l,x=0:(lambda o:[o.setdefault(celda(q[x],q[x+1]),[]).append(q) for q in l] and o)({})
S=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'sierrasMoralDatos.js')
open(f,'w').write(f"""// Lo escribe source/sierrasMoral/datos.py: no editar a mano.
// celda -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 interior, 2 mira a una vía, 10 + antejardín si da a la calle]
export const edificios={S(dict(sorted(E.items())))}
export const reemplazos={S({c:sorted(v) for c,v in sorted(Q.items())})}
// Casas: x, z de la punta de la vista; giro hacia la calle; 1 al derecho, -1 en espejo. Garajes: x, z, giro, lado.
export const casas={S(porcelda(casas))}
export const garajes={S(porcelda(G))}
// Techos de teja de los bloques en gradas: edificio, x, z, giro.
export const faldones={S(faldones)}
export const arboles={S(dict(sorted(T.items())))}
export const faroles={S(dict(sorted(F.items())))}
export const muros={S(W)}
export const talanqueras={S(porcelda(TAL))}
// Tenis: x, z, giro, ancho, largo, piso, borde.
export const canchas={S(porcelda(CANCHAS))}
// Portería: x, z sobre el eje de la vía, giro de la vía, largo de la cubierta, media calzada. Cabina de arriba: x, z, giro.
export const porteria={S(porteria)}
export const cabina={S(cabina)}
// Adoquín: celda -> [0 rojizo o 1 gris, media calzada, eje].
export const adoquines={S(AD)}
export const talud={S([[R(x),R(z)] for x,z in talud.exterior.coords[:-1]])}
export const talados={S(talados)}
export const pasto={S({c:0x688967 for c in MIAS})}
""")
print(len(casas),'casas',len(G),'garajes',len(U),'edificios',{c:len(v) for c,v in E.items()},'muros',{c:len(v) for c,v in W.items()},'predios',{c:len(v) for c,v in Q.items()},os.path.getsize(f),'bytes; árboles talados',{c:len(v) for c,v in talados.items()})
print('predios del barrio sin ficha:',[(i,donde[i],[round(v) for v in P[i].centroid.coords[0]]) for i in P if i not in mios and mio.contains(P[i].centroid)])
