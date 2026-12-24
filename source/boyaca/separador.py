"""Separadores y canal de la Avenida Boyacá, de la 170 a la Autopista Sur (punto 13g): escribe dist/avenidaBoyacaSeparador.js.
uv run -q --with shapely python source/boyaca/separador.py
Mismo método que source/calle63/separador.py y source/calle80/separador.py. En la aérea y en fotos de calle (2024 a may-2026) todos los
separadores son de pasto con árboles, menos los laterales de la 80 a la 69 y de la 53 a la 26, que son un sardinel de concreto; y de la
69 a la 26 por el del centro baja abierto el Canal Boyacá (OSM 25447552 y 344362950). Todo lo demás sale de las calzadas de las celdas.
source/boyaca/pesos_antes.json trae los triángulos [lejos, media, cerca] de cada cuadra con las demás ramas del occidente y sin la Boyacá."""
import gzip,json,math,os,re
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import triangulate,unary_union
from shapely import prepare
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
N0,N1=-7560,12640                     # de la 170 a la Autopista Sur
AGUA=[(-290,-195),(6690,6830)]        # tableros sobre el Salitre y el Fucha: ahí el separador es la losa del puente
# Puentes que cruzan por encima, y el viaducto del metro en la Primero de Mayo: pasto sí, árboles no.
CRUCES=[(-3400,-2990),(-2000,-1770),(-940,-640),(20,75),(1115,1205),(2800,2915),(3955,4130),(4650,4810),(6455,6570),(7070,7290),(8850,8975),(10060,10310)]
CONCRETO=[(300,1560),(3300,3960)]     # laterales de concreto
CANAL=[(1560,3940)]                   # el Canal Boyacá por el separador del centro
SEMI=1.5                              # medio ancho del canal en planta
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
en=lambda z,l:any(a<=z<=b for a,b in l)
vias=[];arboles=[];nodos=[];anillos=[]
for i in range(-26,-14):
    for j in range(-31,52):
        f=next((p for p in (os.path.join(RAIZ,'ciudad',c,f'{i}_{j}.bin') for c in ('urbana','norte','')) if os.path.exists(p)),None)
        if not f:continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:anillos.append((f'{i}_{j}',b[0],Polygon([(x/10,z/10) for x,z in b])))
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
ES='Avenida Carrera 72'
suyas=[(l,w) for n,l,w in vias if n==ES and N0-60<l.centroid.y<N1+60]
ejes=unary_union([l for l,_ in suyas]);cerca=ejes.buffer(75).simplify(2);prepare(cerca)
vias=[v for v in vias if cerca.intersects(v[1])];arboles=[a for a in arboles if cerca.contains(Point(a))];nodos=[a for a in nodos if cerca.contains(Point(a))]
anillos=[q for q in anillos if q[2].area<6 and cerca.contains(q[2])]
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
propia=unary_union([l.buffer(w,cap_style=2,join_style=1) for l,w in suyas]);borde=propia.buffer(.06);prepare(borde)
# Cortes horizontales cada 6 m: entre la primera y la última calzada de la avenida, lo que no es calzada es separador.
bloques=[];z=N0
franjas=[]
marco=lambda a,b:box(-7000,a,-3800,b)
while z<N1:
    a,b=z,min(z+6,N1);z+=6
    if en((a+b)/2,AGUA):continue
    t=ejes.intersection(LineString([(-7000,(a+b)/2),(-3800,(a+b)/2)]));xs=sorted(q.x for q in getattr(t,'geoms',[t]) if q.geom_type=='Point')
    if len(xs)<2:continue
    # Una transversal con el mismo nombre queda lejos: se corta donde el salto pasa de 40 m.
    franjas.append(box(xs[0],a-.01,xs[-1],b+.01))
hueco=unary_union(franjas).difference(calzada).buffer(-.18,join_style=2).buffer(.18,join_style=2)
ancho=lambda g:2*g.area/g.length
for g in getattr(hueco,'geoms',[hueco]):
    g=g.difference(calzada)
    for g in getattr(g,'geoms',[g]):
        if g.geom_type!='Polygon' or g.area<1.5:continue
        # Con calzada de la avenida en la mayor parte de su orilla: así no entra la esquina de una manzana.
        if g.exterior.intersection(borde).length<.55*g.length and ancho(g)<14:continue
        if ancho(g)>26:continue
        bloques.append(Polygon(g.exterior,[h for h in g.interiors if Polygon(h).area>4]))
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
def cruza(z):
    t=ejes.intersection(LineString([(-7000,z),(-3800,z)]));return sorted(q.x for q in getattr(t,'geoms',[t]) if q.geom_type=='Point')
def central(g):
    c=g.representative_point();xs=cruza(c.y);n=sum(x<c.x for x in xs);return len(xs)==2*n
# Los retazos que ya quita y asfalta otra avenida en su cruce (la 63, la 53, la 80) no se repiten.
ajenos=set()
for f in sorted(os.listdir(RAIZ)):
    if re.fullmatch(r'calle\d+Separador\.js',f):
        m=re.search(r'^export const sueltos=(\{.*\})$',open(os.path.join(RAIZ,f)).read(),re.M)
        if m:ajenos|={(c,q[0],q[1]) for c,l in json.loads(m[1]).items() for q in l}
sueltos={}
for c,p,g in anillos:
    if (c,*p) in ajenos:continue
    if ejes.distance(g)<22 and N0<g.centroid.y<N1:sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
islas=[];pasto={};losa={};copas={};canal={};abiertos=[];puestas=[];area=0
# Relleno al ras del borde en tajadas de 16 m: convexas, o partidas en triángulos donde no lo son.
def rellenar(resto,cal,destino):
    if resto.is_empty:return
    bx0,bz0,bx1,bz1=resto.bounds;h0=math.floor(bz0/16)
    while h0*16<bz1:
        t=resto.intersection(box(bx0-1,h0*16,bx1+1,h0*16+16));h0+=1
        for q in getattr(t,'geoms',[t]):
            if q.is_empty or q.geom_type!='Polygon' or q.area<.5:continue
            h=q.convex_hull.simplify(.08);piezas=[h] if h.intersection(cal).area<.25 and h.area-q.area<1.5 else [r for r in triangulate(q.simplify(.08)) if q.buffer(.05).contains(r.centroid) and r.area>.05]
            for r in piezas:
                c=r.centroid;destino.setdefault(celda(c.x,c.y),[]).append([R(v) for p in list(r.exterior.coords)[:-1] for v in p])
def corte(g,z):
    t=g.intersection(LineString([(g.bounds[0]-1,z),(g.bounds[2]+1,z)]));l=[q for q in getattr(t,'geoms',[t]) if q.geom_type=='LineString']
    return max(l,key=lambda q:q.length) if l else None
largo=0
# Tajadas de 90 m: el contorno que consulta el juego queda corto y su caja sirve de filtro.
for g0 in sorted(bloques,key=lambda q:q.centroid.y):
    x0,z0,x1,z1=g0.bounds;medio=central(g0);zc=(z0+z1)/2
    n=max(1,round((z1-z0)/90))
    for k in range(n):
        a=z0+(z1-z0)*k/n;b=z0+(z1-z0)*(k+1)/n;t=g0.intersection(marco(a,b))
        for g in getattr(t,'geoms',[t]):
            if g.geom_type!='Polygon' or g.area<1:continue
            m=(a+b)/2;abierto=medio and en(m,CANAL);duro=not medio and en(m,CONCRETO) and ancho(g)<3
            s=g.buffer(1.2,join_style=2,mitre_limit=2).simplify(.1);islas.append([2 if abierto else -1 if duro else 1,[R(v) for p in list(s.exterior.coords)[:-1] for v in p]]);area+=g.area
            bx0,bz0,bx1,bz1=g.bounds;cal=calzada.intersection(box(bx0-9,bz0-9,bx1+9,bz1+9))
            if not duro and not abierto:rellenar(g.difference(cal.buffer(2.5)),cal,pasto)
    # Canal abierto en el del centro, donde caben el cauce y sus dos bermas y no pasa una calle ni un puente por encima.
    if medio and en(zc,CANAL) or medio and any(a<z1 and b>z0 for a,b in CANAL):
        run=[];cauces=[]
        def cerrar():
            if len(run)>3:
                p=[]
                for k,(x,z) in enumerate(run):
                    a=run[max(0,k-1)];b=run[min(len(run)-1,k+1)];l=math.hypot(b[0]-a[0],b[1]-a[1]);p.append([R(x),R(z),round(-(b[1]-a[1])/l,4),round((b[0]-a[0])/l,4)])
                global largo;largo+=math.dist(run[0],run[-1]);abiertos.append([R(run[0][1]),R(run[-1][1])]);cauces.append(LineString(run).buffer(SEMI-.04,cap_style=2))
                for k in range(1,len(p)):
                    m=((p[k-1][0]+p[k][0])/2,(p[k-1][1]+p[k][1])/2);canal.setdefault(celda(*m),[]).append([p[k-1],p[k],int(k==1),int(k==len(p)-1)])
            run.clear()
        z=math.ceil((z0+2.4)/8)*8
        while z<z1-2.4:
            l=corte(g0,z)
            if l is None or l.length<2*SEMI+1.4 or not en(z,CANAL) or en(z,[(a-4,b+4) for a,b in CRUCES if a>1000]):cerrar()
            else:
                q=l.interpolate(.5,normalized=True);run.append((q.x,q.y))
            z+=8
        cerrar()
        # Donde el canal va tapado, el separador es una losa de lado a lado.
        cal=calzada.intersection(g0.envelope.buffer(9));tapado=[z0-1,*[v for q in abiertos if z0<q[0]<z1 for v in q],z1+1]
        for a,b in zip(tapado[::2],tapado[1::2]):rellenar(g0.intersection(marco(a,b)).difference(cal.buffer(2.5)),cal,losa)
    # Un árbol cada catorce metros, más o menos, donde el censo no trae uno; en el canal y en el concreto, ninguno.
    z=z0+4;n=0
    while z<z1-4:
        n+=1;paso=12+6*azar(n+z0)
        if not (medio and en(z,CANAL)) and not en(z,CRUCES) and not (not medio and en(z,CONCRETO)):
            l=corte(g0,z);filas=[.5] if l is None or l.length<11 else [.27,.73]
            for u in filas:
                if l is None or l.length<1.5:continue
                p=l.interpolate(min(.9,max(.1,u+.08*(azar(n*5+z0)-.5))),normalized=True)
                if calzada.distance(p)>.65 and all(abs(p.y-a[1])>7 or math.dist((p.x,p.y),a)>7 for a in arboles+puestas) and all(math.dist((p.x,p.y),a)>2.5 for a in nodos):
                    puestas.append((p.x,p.y));copas.setdefault(celda(p.x,p.y),[]).append([R(p.x),R(p.y),round(3.4+3.4*azar(n*3+z0),1),[2,3,4,1][int(azar(n*7+z0)*4)],1])
        z+=paso
# De lejos cada árbol cuesta diez triángulos y la cuadra no puede subir más de 2 %: se reparten los que caben, parejos a lo largo.
pesos=json.load(open(os.path.join(A,'pesos_antes.json')))
for c,l in copas.items():
    m=max(3,int(.019*pesos.get(c,[9999])[0]/10)-(3 if c in canal else 0));l.sort(key=lambda a:a[1])
    if len(l)>m:copas[c]=[l[int(k*len(l)/m)] for k in range(m)]
# Por dónde va la avenida cada 40 m: [centro, medio ancho hasta el borde de afuera].
medio=[]
for z in range(N0,N1+40,40):
    xs=cruza(z);medio.append([round((xs[0]+xs[-1])/2,1),round((xs[-1]-xs[0])/2+5,1)] if len(xs)>1 else 0)
for k,v in enumerate(medio):
    if v==0:
        a=next((q for q in medio[k::-1] if q),None);b=next((q for q in medio[k:] if q),None);medio[k]=[round((a[0]+b[0])/2,1),max(a[1],b[1])] if a and b else a or b
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'avenidaBoyacaSeparador.js'),'w').write(f"""// Lo escribe source/boyaca/separador.py: no editar aquí.
// Separadores en tajadas de 90 m: [1 pasto, -1 concreto, 2 canal, contorno crecido 1,2 m: la losa del borde pregunta a 1,1 m de su orilla].
export const islas={J(islas)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
// La avenida cada 40 m desde z = {N0}: [x del centro, medio ancho].
export const inicio={N0},eje={J(medio)}
// Canal Boyacá por celda: tramos [perfil, perfil, abre, cierra] con perfil [x, z, normal x, normal z].
export const canal={J(canal)}
// Tramos [z, z] donde el canal va abierto; en los demás el separador del centro es una losa: su relleno, por celda.
export const abiertos={J(abiertos)}
export const losa={J(losa)}
// Pasto que no cubre la franja del borde, por celda, y árboles que faltaban [x, z, alto, tipo, tono].
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
tipos={k:sum(i[0]==k for i in islas) for k in (1,-1,2)}
print(len(bloques),'separadores',tipos,round(area),'m2;',sum(map(len,pasto.values())),'tajadas;',sum(map(len,copas.values())),'árboles; canal',round(largo),'m; retazos',sum(map(len,sueltos.values())),'; celdas',len(set(pasto)|set(copas)|set(canal)))
if __import__('sys').argv[1:]:
    for g in bloques:print([round(v) for v in g.bounds],round(g.area),round(ancho(g),1),'C' if central(g) else '')
