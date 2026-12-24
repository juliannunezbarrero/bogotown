"""Cerros de los Alpes y Reserva de la Sierra (punto 30f): escribe dist/cerrosAlpesDatos.js. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/cerrosAlpes/datos.py   (idempotente, unos segundos; después de celdas.py y relieve.mjs)"""
import array,gzip,json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas')];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely.prepared import prep
R=lambda v:round(v,2);azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for i in range(4,9) for j in range(-16,-10) if (d:=abrir(c:=f'{i}_{j}'))}
P={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c
V=json.load(open(A+'/vias.json'))
internas=[(n,cm/100,LineString(p),k in V['conAnden']) for k,(n,cm,_,p) in enumerate(V['vias'])]
vias=[(v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for w,l in vias]);anden=unary_union([l.buffer(w+2.62) for _,w,l,s in internas if s])
paginas={}
def altura(x,z):
    """Cota del relieve del juego, con interpolación lineal: basta para decidir."""
    u,v=round(x/768),round((z+115)/768)
    if (u,v) not in paginas:
        f=next(q for e in('urbana/mdt','mdt') if os.path.exists(q:=f'{D0}/ciudad/{e}/{u}_{v}.bin'));a=array.array('h',gzip.decompress(open(f,'rb').read()));m=[0]*len(a)
        for j in range(103):
            t=0
            for i in range(103):t+=a[j*103+i];m[j*103+i]=t+(m[j*103+i-103] if j else 0)
        paginas[u,v]=m
    m=paginas[u,v];X,Y=x/8+51-u*96,(z+115)/8+51-v*96;i,j=int(X),int(Y);a,b=X-i,Y-j;k=j*103+i
    return ((m[k]*(1-a)+m[k+1]*a)*(1-b)+(m[k+103]*(1-a)+m[k+104]*a)*b)/40
def anillo(g,t):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
# --- Torres de Cerros de los Alpes: módulos rectos de unos 25 a 38 m, corridos uno del otro como en la planta de Catastro ---
COLOR={'008406029005':'#b4664a','008406029008':'#bd6f4e','008406029006':'#bd6f4e','008406029010':'#bd6f4e','008406029011':'#bd6f4e','008406029012':'#c08a68','008406029013':'#c08a68','008406029014':'#c08a68','008406029015':'#c08a68','008406029016':'#c08a68'}
FOTO=282236388 # Torre de Reserva de la Sierra que ya tiene modelo de fotos.
vol=[];sierra=[];cerca=lambda p:min(l.distance(Point(p)) for n,_,l,_ in internas if n=='Vía interna' or l.coords[0][0]>1630)
for lote,pisos,r in json.load(open(A+'/huellas.json'))['construcciones']:
    g=Polygon(r).buffer(0)
    if lote=='008426001001':
        if P[FOTO].intersection(g).area<.5*g.area:sierra.append((pisos,g))
        continue
    e=list(g.minimum_rotated_rectangle.exterior.coords);a=max((0,1),key=lambda i:math.dist(e[i],e[i+1]));o=e[a];L=math.dist(o,e[a+1]);u=((e[a+1][0]-o[0])/L,(e[a+1][1]-o[1])/L);v=(-u[1],u[0])
    if (g.centroid.x-o[0])*v[0]+(g.centroid.y-o[1])*v[1]<0:v=(-v[0],-v[1])
    n=max(1,round(L/33));q=lambda s,t:(o[0]+u[0]*s+v[0]*t,o[1]+u[1]*s+v[1]*t)
    for k in range(n):
        s0,s1=L*k/n,L*(k+1)/n;c=g.intersection(Polygon([q(s0,-5),q(s1,-5),q(s1,60),q(s0,60)]))
        T=[(x-o[0])*v[0]+(z-o[1])*v[1] for x,z in c.exterior.coords] if c.geom_type=='Polygon' else [(x-o[0])*v[0]+(z-o[1])*v[1] for h in c.geoms for x,z in h.exterior.coords]
        m=((c.centroid.x-o[0])*v[0]+(c.centroid.y-o[1])*v[1]);w=min(c.area/(s1-s0),max(T)-min(T));t0,t1=max(min(T),m-w/2),min(max(T),m+w/2)
        ring=[q(s0,t0),q(s1,t0),q(s1,t1),q(s0,t1)]
        # Lado 0, el largo que mira al valle: el que no da a la vía de servicio de la torre.
        if cerca(q(L/2,-1))<cerca(q(L/2,max(math.dist(e[a+1],e[(a+2)%4]),1)+1)):ring=ring[2:]+ring[:2]
        if sum(p[0]*z[1]-z[0]*p[1] for p,z in zip(ring,ring[1:]+ring[:1]))<0:ring=[ring[1],ring[0],ring[3],ring[2]]
        vol.append([lote,pisos,ring,Polygon(ring),k])
todos=[q[3] for q in vol]+[g for _,g in sierra]+[P[i] for i in P if not any(P[i].intersection(q[3]).area>.2*q[3].area for q in vol) and not any(P[i].intersection(g).area>.4*g.area for _,g in sierra)]
arbol=STRtree(todos)
def fachadas(r,yo,lejos=40):
    """Por lado: 0 pegado a otro volumen, 1 interior, 2 mira a una vía a menos de 40 m, 10 + antejardín si da a la calle."""
    f=[]
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z)
        if L<.8:f.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;q=[Point(x+u*L*t+v*.9,z+v*L*t-u*.9) for t in(.2,.5,.8)]
        if sum(any(j!=yo and todos[j].contains(p) for j in arbol.query(p)) for p in q)>2:f.append(0);continue
        d=99
        for t in(.2,.5,.8):
            rayo=LineString([(x+u*L*t+v*.3,z+v*L*t-u*.3),(x+u*L*t+v*40,z+v*L*t-u*40)]);choca=min([99]+[rayo.project(Point(rayo.intersection(todos[j]).representative_point())) for j in arbol.query(rayo) if j!=yo and rayo.intersects(todos[j])]);w=rayo.intersection(calzada)
            e=min([99]+[rayo.project(Point(c)) for g in(getattr(w,'geoms',[w]) if not w.is_empty else []) for c in g.coords]);d=min(d,e if e<choca else 99)
        f.append(R(10+min(9,max(0,d-2.75))) if d<11 else 2 if d<lejos else 1)
    return f
E={};quita={}
def quitar(g,c):
    for i,q in P.items():
        if i!=FOTO and q.intersection(g).area>.3*min(g.area,q.area):quita.setdefault(donde[i],set()).add(i)
for yo,(lote,pisos,ring,g,k) in enumerate(vol):
    c=g.centroid;quitar(g,c);E.setdefault(celda(c.x,c.y),[]).append(['torre',dict(c=COLOR[lote]),pisos,[R(v) for p in ring for v in p],fachadas(ring,yo)])
TONO=['#a9704a','#a56b46','#ad7650']
for k,(pisos,g) in enumerate(sierra):
    c=g.centroid;quitar(g,c);r=anillo(g,1.8 if pisos>8 else 1.4);E.setdefault(celda(c.x,c.y),[]).append(['apto',dict(c=TONO[k%3],t='#b9b6ae',s=1),pisos,[R(v) for p in r for v in p],fachadas(r,len(vol)+k,22)])
# --- Pabellones: portería de vidrio y ladrillo, salón de la terraza y piscina cubierta (aérea y foto de la portería) ---
def rect(x,z,w,f,a):
    u,v=math.cos(a),math.sin(a);return [(x+u*p-v*q,z+v*p+u*q) for p,q in((-w/2,-f/2),(w/2,-f/2),(w/2,f/2),(-w/2,f/2))]
PAB=[(rect(1376.3,-3269,6.2,3.4,-1.15),2.6,'#b4664a','#5d7d55'),(rect(1371,-3291,17,5.5,.13),2.9,'#b4664a','#b5674a'),([(1629,-3196.4),(1649,-3165),(1660,-3171),(1640,-3200)],3.2,'#bd6f4e','#7d929c')]
for r,h,c,t in PAB:
    if sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))<0:r=r[::-1]
    g=Polygon(r);todos.append(g);E.setdefault(celda(g.centroid.x,g.centroid.y),[]).append(['pabellon',dict(c=c,t=t,h=h),1,[R(v) for p in r for v in p],[1]*4])
casas=unary_union(todos)
# --- Muros de piedra: bajos en la curva de la 121 y en la portería, y de contención junto a las vías donde el talud sube ---
W={}
def muro(a,b,h):
    l=LineString([a,b])
    if l.length>1.5 and not l.buffer(.2).intersects(calzada) and not l.buffer(.2).intersects(casas):W.setdefault(celda((a[0]+b[0])/2,(a[1]+b[1])/2),[]).append([R(a[0]),R(a[1]),R(b[0]),R(b[1]),R(h)])
def linea(l,w,lado,s0,s1,h,paso=6):
    s1=min(s1,l.length);n=max(1,round((s1-s0)/paso));q=[]
    for j in range(n+1):
        s=s0+(s1-s0)*j/n;a,b=l.interpolate(max(0,s-.5)),l.interpolate(min(l.length,s+.5));m=a.distance(b);u,v=(b.x-a.x)/m,(b.y-a.y)/m;c=l.interpolate(s);q.append((c.x-v*lado*w,c.y+u*lado*w))
    for a,b in zip(q,q[1:]):muro(*((a,b) if lado<0 else (b,a)),h)
c121=internas[0][2] # De la calle ancha a la portería.
linea(c121,4.5+3.05,-1,56,114,.5);linea(c121,4.5+3.05,-1,120,206,.5,8)
linea(c121,4.5+3.05,1,188,236,.95,7)
MURO=LineString([(1361.4,-3252),(1360.2,-3262),(1362.6,-3274)]);linea(MURO,.4,1,0,MURO.length,1,8)
# Contención: donde a 6 m del borde el terreno sube más de 2,6 m.
for nombre,w,l,conA in internas:
    n=max(1,int(l.length//7));paso=l.length/n;o=w+(3.05 if conA else .75)
    for lado in(-1,1):
        for j in range(n):
            q=[]
            for s in(j*paso,(j+1)*paso):
                a,b=l.interpolate(max(0,s-.5)),l.interpolate(min(l.length,s+.5));m=a.distance(b);u,v=(b.x-a.x)/m,(b.y-a.y)/m;c=l.interpolate(s);q.append((c.x-v*lado*o,c.y+u*lado*o,c.x-v*lado*(o+6),c.y+u*lado*(o+6)))
            sube=min(altura(*k[2:])-altura(*k[:2]) for k in q)
            if sube<2.6 or anden.intersects(LineString([q[0][:2],q[1][:2]]).buffer(.17)):continue
            a,b=(q[0],q[1]) if lado<0 else (q[1],q[0]);muro(a[:2],b[:2],min(1.7,.5+.2*sube))
muros=unary_union([LineString([m[:2],m[2:4]]) for l in W.values() for m in l])
# --- Faroles de globos junto a la portería y postes sencillos en las curvas; talanqueras y juegos ---
FAROLES=[[1363.2,-3250.5,3],[1364.4,-3278,3],[1391.2,-3279.2,3],[1383.6,-3257.2,2]]
TALANQUERAS=[[1373.8,-3271.9,-2.72,4.6],[1379.5,-3270.8,.364,4.6]]
MUEBLES=[['juego',1481.5,-3257.5,.5,1],['juego',1486.5,-3260,2,0],['banca',1477,-3255,.2,0],['banca',1610,-3211,.4,0],['banca',1590,-3213,2.7,0]]
# --- Bosque: eucalipto, pino y masas bajas, más tupido junto a las vías. Las cuadras de abajo ya tenían su inventario ---
META={'6_-13':225,'7_-13':135,'7_-12':120,'6_-12':62,'5_-13':10,'6_-14':50,'5_-14':5}
BOSQUE=unary_union([Polygon(json.load(open(A+'/linderos.json'))['Cerros de los Alpes']).buffer(0),box(1408,-3827,1920,-3315),box(1690,-3315,1920,-3215)]).difference(unary_union([Polygon([(1555,-3238),(1700,-3200),(1690,-3150),(1640,-3160),(1590,-3200)]),box(1420,-3720,1450,-3630)]))
SIERRA=Polygon(json.load(open(A+'/linderos.json'))['Reserva de la Sierra']).buffer(0)
eje=unary_union([l for _,_,l,_ in internas]);aire=prep(unary_union([casas.buffer(4.6),calzada.buffer(1.9),anden.buffer(.3)]+[muros.buffer(1)]+[Point(q[1],q[2]).buffer(6) for q in MUEBLES]+[Point(q[0],q[1]).buffer(2.5) for q in FAROLES]))
suelo=prep(BOSQUE.union(SIERRA));sembrados=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];T={}
for c,meta in META.items():
    i,j=map(int,c.split('_'));n=t=0
    while n<meta and t<14000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z);e=eje.distance(p)
        if e>85 or azar(t,5)<(e-14)/75 or not suelo.contains(p) or aire.contains(p):continue
        sep=5 if e<25 else 6.5
        if any(abs(x-a)<sep and abs(z-b)<sep and math.dist((x,z),(a,b))<sep for a,b in sembrados):continue
        q=azar(t,9);f=azar(t,11)
        if q<.42 and p.distance(calzada)<4.2:continue # Las masas bajas abren la copa desde el piso.
        a=[R(6.5+4*f),8,12 if f<.5 else 23] if q<.42 else [R(15+8*f),4,2] if q<.8 else [R(12+8*f),7,14]
        sembrados.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),*a])
    print(c,'árboles',n)
def grupos(l,x=0,z=1):
    o={}
    for q in l:o.setdefault(celda(q[x],q[z]),[]).append(q)
    return o
LIND=json.load(open(A+'/linderos.json'));J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=D0+'/cerrosAlpesDatos.js'
open(f,'w').write(f"""// Lo escribe source/cerrosAlpes/datos.py: no editar a mano.
// celda -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 interior, 2 mira a una vía, 10 + antejardín si da a la calle]
// En las torres el lado 0 es el largo que mira al valle.
export const edificios={J(dict(sorted(E.items())))}
export const reemplazos={J({c:sorted(v) for c,v in sorted(quita.items())})}
export const arboles={J(dict(sorted(T.items())))}
export const globos={J(grupos(FAROLES))}
export const talanqueras={J(grupos(TALANQUERAS))}
export const muros={J(W)}
export const muebles={J(grupos(MUEBLES,1,2))}
// Linderos de los dos conjuntos: su suelo va en pasto.
export const prado={J([[R(v) for p in LIND[k] for v in p] for k in('Cerros de los Alpes','Reserva de la Sierra')])}
""")
print({c:len(v) for c,v in E.items()},'muros',{c:len(v) for c,v in W.items()},'predios',{c:sorted(v) for c,v in quita.items()},os.path.getsize(f))
for yo,(lote,p,r,g,k) in enumerate(vol):
    d=g.distance(calzada)
    if d<1.5:print('cerca de la calzada',lote,k,R(d))
