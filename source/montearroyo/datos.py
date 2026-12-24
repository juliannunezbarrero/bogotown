"""Montearroyo (punto 30c): escribe dist/montearroyoDatos.js y source/predios/cerramientos/montearroyo.json. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/montearroyo/datos.py   (idempotente, unos segundos; después de relieve.sh)"""
import array,gzip,json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas'),A];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from fichas import TIPOS,PARTIR,PORTERIA,PERGOLA,CANCHAS,MESAS,MUEBLES
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
from shapely.prepared import prep
from shapely import affinity
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
CELDAS=[f'{i}_{j}' for i in range(1,6) for j in range(-22,-17)];D={c:d for c in CELDAS if (d:=abrir(c))}
P={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c
J=json.load(open(A+'/vias.json'));H=json.load(open(A+'/huellas.json'));internas=[(n,cm/100,LineString(p)) for n,cm,_,p in J['vias']];PASTO=['2_-20','2_-19',*[c for c in J['celdas'] if c not in('2_-20','2_-19')]]
# Las calzadas del vecino (30e) todavía pueden no estar en las celdas: también se respetan.
vecinas=[(n,cm/100,LineString(p)) for n,cm,_,p in J['vecinas']]
vias=[(v[2],v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]+vecinas
calzada=unary_union([l.buffer(w) for _,w,l in vias]);anden=prep(calzada.buffer(2.62))
barrio=unary_union([Polygon(r).buffer(.5) for r in H['lotes'].values()]+[l.buffer(w+6) for _,w,l in internas]);mio=prep(barrio)
def anillo(g,t):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
U=[]
for lote,pisos,r in H['construcciones']:
    g=Polygon(r).buffer(0)
    if lote in PARTIR:g=g.difference(Polygon(PARTIR[lote]))
    for q in getattr(g,'geoms',[g]):
        if q.area>90:U.append([lote,pisos,q])
# La torre que pisa el andén se corre lo justo, hacia el otro lado de la vía: Catastro no levantó aquí la calzada.
from shapely.ops import nearest_points
propias=unary_union([l.buffer(w) for _,w,l in internas])
originales=[q[2] for q in U]
for q in U:
    o=q[2]
    for _ in range(12):
        d=q[2].distance(propias)
        if d>=2.85:break
        a,b=nearest_points(propias,q[2]);c=q[2].centroid;u,v=(b.x-a.x,b.y-a.y) if d>.05 else (c.x-a.x,c.y-a.y);n=math.hypot(u,v);q[2]=affinity.translate(q[2],u/n*(2.95-d),v/n*(2.95-d))
    if q[2] is not o:print('corrida',q[0],round(o.centroid.x),round(o.centroid.y),round(q[2].centroid.distance(o.centroid),1),'m')
mios=[i for i,g in P.items() if any(g.intersection(q).area>.3*min(g.area,q.area) for q in originales)]
todos=[q[2] for q in U]+[P[i] for i in P if i not in mios];arbol=STRtree(todos)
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
        f.append(1 if d>min([99]+choca) else R(10+min(9,max(0,d-2.75))) if d<11 else 2 if d<40 else 1)
    return f
E={};cuantos={};resumen={}
for k,(lote,pisos,g) in enumerate(U):
    fam,op=TIPOS[lote];n=cuantos[lote]=cuantos.get(lote,-1)+1;op=dict(op[n%len(op)] if isinstance(op,list) else op);r=anillo(g,.5);c=g.representative_point()
    E.setdefault(celda(c.x,c.y),[]).append([fam,op,pisos,[R(v) for p in r for v in p],fachadas(r,k)]);resumen[fam]=resumen.get(fam,0)+1
paginas={}
def altura(x,z):
    """Cota del relieve del juego (dist/ciudad/urbana/mdt), con interpolación lineal: basta para decidir."""
    u,v=round(x/768),round((z+115)/768)
    if (u,v) not in paginas:
        f=next(q for e in('urbana/mdt','mdt') if os.path.exists(q:=f'{D0}/ciudad/{e}/{u}_{v}.bin'));a=array.array('h',gzip.decompress(open(f,'rb').read()));m=[0]*len(a)
        for j in range(103):
            t=0
            for i in range(103):t+=a[j*103+i];m[j*103+i]=t+(m[j*103+i-103] if j else 0)
        paginas[u,v]=m
    m=paginas[u,v];X,Y=x/8+51-u*96,(z+115)/8+51-v*96;i,j=int(X),int(Y);a,b=X-i,Y-j;k=j*103+i
    return ((m[k]*(1-a)+m[k+1]*a)*(1-b)+(m[k+103]*(1-a)+m[k+104]*a)*b)/40
# --- Portería: el giro sale de la vía ---
via=internas[0][2];s=via.project(Point(PORTERIA['eje']));a,b=via.interpolate(s-3),via.interpolate(s+3);n=a.distance(b);giro=math.atan2((b.y-a.y)/n,(b.x-a.x)/n)+math.pi/2;c=via.interpolate(s)
porteria=[R(c.x),R(c.y),round(giro,3),PORTERIA['largo'],PORTERIA['ancho'],R(internas[0][1])]
libre_porteria=Point(c).buffer(13)
# Brazos levantados a los dos lados de la vía, antes de la bóveda.
T_=via.interpolate(s-3.4);TAL=[[R(T_.x+k*math.cos(giro)*(internas[0][1]+.7)),R(T_.y+k*math.sin(giro)*(internas[0][1]+.7)),R(giro+(math.pi if k>0 else 0)),3.1] for k in(-1,1)]
# --- Faroles y árboles de la calle ---
casas=unary_union(todos);viejos=[(x[0]/10,x[1]/10) for d in D.values() for x in d[3]];T={};F={};puestos=[];faroles=[]
canchas=unary_union([affinity.rotate(LineString([(x-w/2,z),(x+w/2,z)]).buffer(l/2,cap_style=2),math.degrees(t),origin=(x,z)) for x,z,t,w,l,_ in CANCHAS+MESAS])
malo=prep(unary_union([casas.buffer(3.4),calzada.buffer(.9),libre_porteria,canchas.buffer(2),Point(PERGOLA[:2]).buffer(5)]));k=0
for nombre,w,l in internas:
    for s in range(6,int(l.length)-4,9):
        a,b=l.interpolate(s),l.interpolate(s+.6);n=a.distance(b);u,v=(b.x-a.x)/n,(b.y-a.y)/n
        for lado in(-1,1):
            k+=1;x,z=a.x-v*lado*(w+1.05),a.y+u*lado*(w+1.05);p=Point(x,z);c=celda(x,z)
            if malo.contains(p):continue
            if k%5==3 and all(math.dist((x,z),q)>26 for q in faroles):faroles.append((x,z));F.setdefault(c,[]).append([R(x),R(z)]);puestos.append((x,z))
# --- Bosque: eucaliptos y pinos altos sobre los taludes de las vías y de la Séptima, como en la foto; las especies ya están en cada celda ---
ALTOS=[(4,2,20,26.5),(7,14,17.5,23),(7,13,16.5,21),(5,4,13.5,18)]
META={'2_-20':26,'3_-20':14,'4_-20':7,'4_-21':10,'3_-21':8,'4_-19':8,'2_-19':10}
eje=unary_union([l for _,_,l in internas]);aire=prep(unary_union([casas.buffer(5),calzada.buffer(4.2),libre_porteria,canchas.buffer(3),Point(PERGOLA[:2]).buffer(6)]));suelo=prep(unary_union([Polygon([(x/10,y/10) for x,y in z[1]]).buffer(0) for d in D.values() for z in d[2] if z[0]==2]))
for c,meta in META.items():
    i,j=map(int,c.split('_'));n=t=0
    while n<meta and t<9000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z);e=eje.distance(p)
        if e>70 or azar(t,5)<(e-28)/70 or aire.contains(p) or not suelo.contains(p) or not mio.contains(p) or any(abs(x-a)<5 and abs(z-b)<5 and math.dist((x,z),(a,b))<4.4 for a,b in viejos+puestos):continue
        q=ALTOS[int(azar(t,9)**1.3*4)];puestos.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),R(q[2]+(q[3]-q[2])*azar(t,11)),q[0],q[1],'ladera'])
    print(c,'árboles de bosque',n)
# --- Muros de contención de piedra donde el talud sube más de dos metros junto al andén ---
W={};tapa=prep(unary_union([casas.buffer(3),libre_porteria.buffer(-3),canchas.buffer(1)]))
for nombre,w,l in internas:
    n=max(1,int(l.length//6));paso=l.length/n
    for lado in(-1,1):
        for j in range(n):
            q=[]
            for s in(j*paso,(j+1)*paso):
                a,b=l.interpolate(max(0,s-.5)),l.interpolate(min(l.length,s+.5));m=a.distance(b);u,v=(b.x-a.x)/m,(b.y-a.y)/m;c=l.interpolate(s);o=lado*(w+3.05);q.append((c.x-v*o,c.y+u*o,c.x-v*(o+lado*6.5),c.y+u*(o+lado*6.5)))
            g=LineString([q[0][:2],q[1][:2]]);sube=min(altura(*k[2:])-altura(*k[:2]) for k in q)
            if g.length<3 or sube<2 or anden.intersects(g.buffer(.17)) or tapa.intersects(g) or not mio.contains(g.centroid):continue
            a,b=(q[0],q[1]) if lado<0 else (q[1],q[0]);W.setdefault(celda(g.centroid.x,g.centroid.y),[]).append([R(a[0]),R(a[1]),R(b[0]),R(b[1]),1.05])
# --- Borde de la Séptima: zócalo de piedra y reja negra, arrimados al andén del juego ---
sept=unary_union([l.buffer(w+2.95) for n,w,l in vias if l.distance(Point(365,-5180))<140]);sept=max(getattr(sept,'geoms',[sept]),key=lambda g:g.area);orillas=[LineString(r.coords) for r in(sept.exterior,*sept.interiors)]
def orilla(p,q):
    a,b=Point(p),Point(q);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));i,j=o.project(a),o.project(b);l=substring(o,min(i,j),max(i,j))
    if l.length>o.length/2:l=substring(o,max(i,j),o.length);l=LineString(list(l.coords)+list(substring(o,0,min(i,j)).coords)[1:])
    if Point(l.coords[0]).distance(a)>Point(l.coords[-1]).distance(a):l=LineString(l.coords[::-1])
    return [[R(x),R(z)] for x,z in l.simplify(.12).coords]
reja=dict(tipo='reja-zocalo',alto=2.3,color='#1f2426',zocalo='#b5a486',piedra=True,altoZocalo=.75)
tramos=[dict(nombre='Séptima, de la entrada de la 140 al lindero norte: piedra y reja negra',**reja,puntos=orilla((384.5,-5085),(359,-5236)))]
f=A+'/../predios/cerramientos/montearroyo.json'
d={'predio':'Montearroyo, borde de la Avenida Séptima','fuente':'Lindero: lotes 008536064008 y 008536064005 de Catastro Distrital (IDECA, CC BY 4.0). Zócalo bajo de piedra y reja negra: fotos de calle de la Séptima con 140, feb-2025.','dentro':[420,-5150],'tramos':tramos}
open(f,'w').write('{'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}:'+(('[\n'+',\n'.join(json.dumps(t,ensure_ascii=False) for t in v)+']') if k=='tramos' else json.dumps(v,ensure_ascii=False)) for k,v in d.items())+'}\n')
Q={}
for i in mios:Q.setdefault(donde[i],[]).append(i)
porcelda=lambda l,x=0:(lambda o:[o.setdefault(celda(q[x],q[x+1]),[]).append(q) for q in l] and o)({})
S=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'montearroyoDatos.js')
open(f,'w').write(f"""// Lo escribe source/montearroyo/datos.py: no editar a mano.
// celda -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 interior, 2 mira a una vía, 10 + antejardín si da a la calle]
export const edificios={S(dict(sorted(E.items())))}
export const reemplazos={S({c:sorted(v) for c,v in sorted(Q.items())})}
export const arboles={S(dict(sorted(T.items())))}
export const faroles={S(dict(sorted(F.items())))}
export const muros={S(W)}
export const muebles={S(porcelda(MUEBLES,1))}
export const talanqueras={S(porcelda(TAL))}
// Tenis: [x, z, giro, ancho, largo]
export const canchas={S(porcelda([c[:5] for c in CANCHAS]))}
// Portería: x, z sobre el eje de la vía, giro de la cumbrera, largo, ancho, media calzada. Pérgola: x, z, giro.
export const porteria={S(porteria)}
export const pergola={S(list(PERGOLA))}
export const pasto={S({c:0x688967 for c in PASTO})}
""")
print(resumen,{c:len(v) for c,v in E.items()},'árboles',{c:len(v) for c,v in T.items()},'faroles',{c:len(v) for c,v in F.items()},'muros',{c:len(v) for c,v in W.items()},'predios',{c:len(v) for c,v in Q.items()},os.path.getsize(f),'portería',porteria)
print('predios dentro del barrio sin ficha:',[(i,donde[i],[round(v) for v in P[i].centroid.coords[0]]) for i in P if i not in mios and mio.contains(P[i].centroid)])
