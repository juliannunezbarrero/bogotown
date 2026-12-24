"""Bosque Medina (punto 30a): escribe dist/bosqueMedinaDatos.js. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/bosqueMedina/datos.py   (idempotente, unos segundos; después de celdas.py)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas'),A];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from fichas import TIPOS,OCTOGONO,KIOSCOS,SETOS,CASETAS,TALANQUERAS,MUEBLES
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union,nearest_points
from shapely.strtree import STRtree
from shapely.prepared import prep
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
CELDAS=[f'{i}_{j}' for i in(2,3,4) for j in(-19,-18,-17,-16)];D={c:d for c in CELDAS if (d:=abrir(c))}
P={};donde={};E0={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c;E0[e[0]]=e
internas=[(n,cm/100,LineString(p)) for n,cm,_,p in json.load(open(A+'/vias.json'))['vias']]
vias=[(v[2],v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,w,l in vias]);anden=prep(calzada.buffer(2.62));ejes=unary_union([l for _,_,l in vias])
def anillo(g,t=.15):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);u,v=((X-x)/L,(Z-z)/L) if L else (0,0);yield i,x,z,X,Z,L,u,v
azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
# --- Volúmenes: cada construcción de más de un piso, con el tipo de su lote, repartida al predio del mapa que la contiene ---
vol=[]
for lote,pisos,r in json.load(open(A+'/huellas.json'))['construcciones']:
    if lote not in TIPOS or pisos<2:continue
    g=Polygon(r).buffer(0)
    if g.area<28:continue
    vol.append([lote,pisos,g])
E={};quita=set();U=[]
mios=[i for i,g in P.items() if g.representative_point().x>690 and any(g.intersects(q) and g.intersection(q).area>.25*min(g.area,q.area) for _,_,q in vol)]
foto=set(OCTOGONO['fotos'])
mios=[i for i in mios if i not in foto]
for lote,pisos,g in vol:
    if max((P[i].intersection(g).area for i in mios),default=0)>.3*g.area:U.append([lote,pisos,g])
# Los volúmenes bajos que un volumen alto cubre no se dibujan dos veces.
U.sort(key=lambda q:-q[1]);k=0
while k<len(U):
    resto=U[k][2].difference(unary_union([q[2].buffer(.05) for q in U[:k]]+[Point(0,0)]))
    if hasattr(resto,'geoms'):resto=max(resto.geoms,key=lambda q:q.area)
    if resto.area<24:U.pop(k);continue
    U[k][2]=resto;k+=1
for i in OCTOGONO['predios']:U.append(['octogono',E0[i][1],P[i]]);mios.append(i)
arbol=STRtree([q[2] for q in U]+[P[i] for i in P if i not in mios]);todos=[q[2] for q in U]+[P[i] for i in P if i not in mios]
def fachadas(r,yo):
    """Por lado: 0 pegado a otro volumen, 1 interior, 2 mira a una vía a menos de 40 m, 10 + antejardín si da a la calle."""
    f=[]
    for i,x,z,X,Z,L,u,v in lados(r):
        if L<.8:f.append(0);continue
        q=[Point(x+u*L*t+v*.9,z+v*L*t-u*.9) for t in(.2,.5,.8)]
        if sum(any(j!=yo and todos[j].contains(p) for j in arbol.query(p)) for p in q)>1:f.append(0);continue
        rayo=LineString([(x+u*L/2+v*.3,z+v*L/2-u*.3),(x+u*L/2+v*40,z+v*L/2-u*40)]);choca=[rayo.project(Point(rayo.intersection(todos[j]).representative_point())) for j in arbol.query(rayo) if j!=yo and rayo.intersects(todos[j])]
        via=rayo.intersection(calzada);d=min([99]+[rayo.project(Point(c)) for g in (getattr(via,'geoms',[via]) if not via.is_empty else []) for c in g.coords])+.3
        if d>min([99]+choca):f.append(1);continue
        f.append(R(10+min(9,max(0,d-2.75))) if d<11 else 2 if d<40 else 1)
    return f
resumen={}
# Casetas de un piso que el mapa tenía como edificios de cuatro y ocho, y el pasadizo entre dos bloques.
for i,h in CASETAS.items():
    quita.add(i)
    if h:E.setdefault(donde[i],[]).append(['caseta',dict(c='#c08a63',t='#8a5a48'),1,[R(v) for p in anillo(P[i],.3) for v in p],[1]*len(anillo(P[i],.3))])
for k,(lote,pisos,g) in enumerate(U):
    fam,op=TIPOS[lote];lista=op if isinstance(op,list) else [op];op=dict(lista[k%len(lista)] if lote!='octogono' else lista[0]);r=anillo(g,.45 if fam in('terraza','chale') else .3);c=g.representative_point();id=max(mios,key=lambda i:P[i].intersection(g).area);quita.add(id)
    eje=unary_union([l for _,_,l in internas]);q=nearest_points(eje,g)[0]
    f=fachadas(r,k)
    if fam=='chale':
        # Dos casas por volumen, cada una con su techo a dos aguas y el hastial hacia la calle.
        m=g.minimum_rotated_rectangle;e=list(m.exterior.coords);a=[(math.dist(e[i],e[i+1]),e[i],e[i+1]) for i in(0,1)];s=eje.project(q);p1,p2=eje.interpolate(0),None
        via=min((l for _,_,l in internas),key=lambda l:l.distance(g));t=via.project(g.centroid);p1,p2=via.interpolate(t-2),via.interpolate(t+2);n=p1.distance(p2);w=((p2.x-p1.x)/n,(p2.y-p1.y)/n)
        largo=max(a,key=lambda q:abs((q[2][0]-q[1][0])*w[0]+(q[2][1]-q[1][1])*w[1])/q[0]);otro=a[1] if largo is a[0] else a[0]
        u=((largo[2][0]-largo[1][0])/largo[0],(largo[2][1]-largo[1][1])/largo[0]);esc=math.sqrt(g.area/m.area);W,H=largo[0]*esc,otro[0]*esc;o=m.centroid;n=max(1,round(W/7));ph=nearest_points(via,g)[0]
        # n apunta de la casa a la calle.
        nx,nz=-u[1],u[0]
        if (ph.x-o.x)*nx+(ph.y-o.y)*nz<0:u=(-u[0],-u[1]);nx,nz=-nx,-nz
        for j in range(n):
            s=(j+.5)*W/n-W/2;d=.5*(1 if j%2 else -1);x,z=o.x+u[0]*s+nx*d,o.y+u[1]*s+nz*d;libre=Point(x+nx*H/2,z+nz*H/2).distance(calzada)-2.75
            E.setdefault(celda(x,z),[]).append(['chale',op,2,[R(x),R(z),R(W/n-.12),R(H-1),R(math.atan2(u[1],u[0]))],[R(max(0,min(9,libre))),int(j==0)|int(j==n-1)<<1]])
        resumen[fam]=resumen.get(fam,0)+n;continue
    if fam in('terraza','casa'):
        # La cota del primer piso es la de la calle al frente, y la comparten los volúmenes de la misma casa.
        via=min((l for _,_,l in internas),key=lambda l:l.distance(g));h=via.interpolate(via.project(c));w=min(w for _,w,l in internas if l is via);n=h.distance(c);op['q']=[R(h.x+(c.x-h.x)*(w+3)/n),R(h.y+(c.y-h.y)*(w+3)/n)]
    E.setdefault(celda(c.x,c.y),[]).append([fam,op,pisos,[R(v) for p in r for v in p],f]);resumen[fam]=resumen.get(fam,0)+1
# --- Árboles de la calle, setos y faroles ---
casas=unary_union(todos);viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];T={};F={};puestos=[];cuenta={c:len(d[3]) for c,d in D.items()}
malo=prep(unary_union([casas.buffer(3.2),calzada.buffer(.9)]+[Point(k[0],k[1]).buffer(k[3]+2) for k in KIOSCOS]))
k=0
for nombre,w,l in internas:
    if nombre in('Calle 132',):continue
    for s in range(6,int(l.length)-4,7):
        a,b=l.interpolate(s),l.interpolate(s+.6);n=a.distance(b);u,v=(b.x-a.x)/n,(b.y-a.y)/n
        for lado in(-1,1):
            k+=1;x,z=a.x-v*lado*(w+1.05),a.y+u*lado*(w+1.05);p=Point(x,z);c=celda(x,z)
            if k%7==3 and not malo.contains(p) and all(math.dist((x,z),q)>21 for q in F.get('t',[])):
                F.setdefault('t',[]).append((x,z));F.setdefault(c,[]).append([R(x),R(z)]);puestos.append((x,z));continue
            if malo.contains(p) or azar(k)<.3 or cuenta[c]>=250 or any(math.dist((x,z),q)<5.6 for q in viejos+puestos):continue
            puestos.append((x,z));cuenta[c]+=1;q=azar(k,2);T.setdefault(c,[]).append([R(x),R(z)]+([R(7+4.5*azar(k,1)),[4,1,3][int(q*3)],[1,4,5][int(q*3)]] if q<.62 else [R(1.5+.7*azar(k,3)),8,8]))
F.pop('t',None)
# --- Setos frente a los chalés y muros de contención donde el talud sube o baja más de un metro junto al andén ---
import gzip
import array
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
SETO=[]
# Los del borde de la Séptima se arriman al andén del juego, como el cerramiento (borde.py).
from shapely.ops import substring
orilla=unary_union([l.buffer(w+3.3) for _,w,l in vias]);orillas=[LineString(r.coords) for g in getattr(orilla,'geoms',[orilla]) for r in(g.exterior,*g.interiors)]
for x,z,X,Z,w,h in SETOS:
    a,b=Point(x,z),Point(X,Z);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));p,q=sorted((o.project(a),o.project(b)));t=list(substring(o,p,q).simplify(.1).coords)
    if q-p<60:SETO+=[[R(v) for v in (*i,*j)]+[w,h] for i,j in zip(t,t[1:]) if math.dist(i,j)>1.2]
W={};frentes=unary_union([Point(0,0)]+[LineString([(r[i],r[i+1]),(r[(i+2)%len(r)],r[(i+3)%len(r)])]).buffer(9) for l in E.values() for fam,_,_,r,cod in l if fam!='chale' for i in range(0,len(r),2) if cod[i//2]>=10])
rampas=[]
for l in E.values():
    for fam,_,_,r,cod in l:
        if fam!='chale' or cod[0]<1.6:continue
        x,z,w,d,t=r;D1=min(cod[0],8);u,v=math.cos(t),math.sin(t);p=lambda a,c:(x+u*a-v*c,z+v*a+u*c);a,b=p(-.1,d/2+D1-.35),p(w/2-1.9,d/2+D1-.35)
        if math.dist(a,b)>.9 and not anden.intersects(LineString([a,b]).buffer(.3)):SETO.append([R(a[0]),R(a[1]),R(b[0]),R(b[1]),.6,.95])
        rampas.append(LineString([p(-w/2,d/2+4),p(w/2,d/2+4)]).buffer(4.5))
tapa=prep(unary_union([frentes.buffer(1),casas.buffer(1.2)]+rampas+[Point(q[0],q[1]).buffer(q[3]+2.5) for q in KIOSCOS]))
for nombre,w,l in internas:
    n=max(1,int(l.length//5.5));paso=l.length/n
    for lado in(-1,1):
        for j in range(n):
            q=[]
            for s in(j*paso,(j+1)*paso):
                a,b=l.interpolate(max(0,s-.5)),l.interpolate(min(l.length,s+.5));m=a.distance(b);u,v=(b.x-a.x)/m,(b.y-a.y)/m;c=l.interpolate(s);o=lado*(w+3.05);q.append((c.x-v*o,c.y+u*o,c.x-v*(o+lado*6.5),c.y+u*(o+lado*6.5)))
            g=LineString([q[0][:2],q[1][:2]]);sube=min(altura(*k[2:])-altura(*k[:2]) for k in q)
            if g.length<3 or sube<1.9 or anden.intersects(g.buffer(.17)) or tapa.intersects(g):continue
            a,b=(q[0],q[1]) if lado<0 else (q[1],q[0]);W.setdefault(celda(g.centroid.x,g.centroid.y),[]).append([R(a[0]),R(a[1]),R(b[0]),R(b[1]),R(min(1.35,.5+.2*sube))])
# --- Bosque: el inventario del mapa se queda corto junto a las vías; se densifica con las mismas especies de cada celda ---
BOSQUE={'3_-18':110,'4_-17':120,'4_-18':45,'3_-17':25};aire=prep(unary_union([casas.buffer(4.5),calzada.buffer(4.4)]+[Point(q[1],q[2]).buffer(7) for q in MUEBLES]+[Polygon(q) for q in([(918,-4700),(975,-4690),(972,-4662),(925,-4664)],)]))
eje=unary_union([l for _,_,l in internas]);suelo_=unary_union([Polygon([(x/10,y/10) for x,y in z[1]]).buffer(0) for d in D.values() for z in d[2] if z[0]==2])
for c,meta in BOSQUE.items():
    i,j=map(int,c.split('_'));tipos=[a for a in D[c][3] if len(a)>5 and a[2]>7] or [a for a in D[c][3] if a[2]>7];n=t=0
    while n<meta and t<9000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z);e=eje.distance(p)
        if e>95 or azar(t,5)<(e-25)/90 or aire.contains(p) or not suelo_.contains(p) or any(abs(x-a)<5 and abs(z-b)<5 and math.dist((x,z),(a,b))<4.6 for a,b in viejos+puestos):continue
        a=tipos[int(azar(t,9)*len(tipos))];puestos.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),R(a[2]*(.8+.35*azar(t,11))),a[3]]+([a[4]] if len(a)>4 and a[4] is not None else []))
    print(c,'árboles de bosque',n)
G={}
for q in MUEBLES:G.setdefault(celda(q[1],q[2]),[]).append(q)
S={}
for x,z,X,Z,w,h in SETO:S.setdefault(celda((x+X)/2,(z+Z)/2),[]).append([x,z,X,Z,w,h])
K={}
for q in KIOSCOS:K.setdefault(celda(q[0],q[1]),[]).append(q)
B={}
for q in TALANQUERAS:B.setdefault(celda(q[0],q[1]),[]).append(q)
Q={}
for i in quita:Q.setdefault(donde[i],[]).append(i)
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'bosqueMedinaDatos.js')
open(f,'w').write(f"""// Lo escribe source/bosqueMedina/datos.py: no editar a mano.
// celda -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 interior, 2 mira a una vía, 10 + antejardín si da a la calle]
// Los chalés llevan [x, z, ancho, fondo, giro] y [antejardín, culatas libres].
export const edificios={J(dict(sorted(E.items())))}
export const reemplazos={J({c:sorted(v) for c,v in sorted(Q.items())})}
export const arboles={J(dict(sorted(T.items())))}
export const faroles={J(dict(sorted(F.items())))}
export const setos={J(S)}
export const kioscos={J(K)}
export const talanqueras={J(B)}
export const muros={J(W)}
export const muebles={J(G)}
""")
print(resumen,{c:len(v) for c,v in E.items()},'árboles',{c:len(v) for c,v in T.items()},'faroles',{c:len(v) for c,v in F.items()},'muros',{c:len(v) for c,v in W.items()},'setos',len(SETO),'predios',sum(map(len,Q.values())),os.path.getsize(f))
sobran=[(i,donde[i],E0[i][1]) for i in P if i not in quita and i not in foto and P[i].centroid.x>690 and P[i].centroid.y<-4440 and P[i].centroid.y>-4830]
print('predios del barrio sin ficha:',sobran)
