"""Separadores de la Avenida Ciudad de Cali (punto 13h): escribe dist/caliSeparador.js. Mismo método que source/calle80/separador.py.
uv run -q --with shapely python source/cali/separador.py
De Suba a la 26 y de ahí a las Américas el separador es de pasto con árboles; frente a Plaza Imperial, de ladrillo; de la 90 a la 66A, un
muro de concreto (New Jersey) de menos de un metro; y donde va TransMilenio, de concreto. Visto en la aérea y en fotos de calle (oct 2025 y
mar 2025). El corredor de TransMilenio no se toca. Todo sale de las calzadas de las celdas y de carriles.mjs."""
import gzip,json,math,os,subprocess
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely import prepare,constrained_delaunay_triangles
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
E=json.load(open(os.path.join(A,'eje.json')));LE=LineString(E);faja=LE.buffer(48);prepare(faja);cerca=LE.buffer(95);prepare(cerca)
T=json.loads(subprocess.run(['node',os.path.join(A,'carriles.mjs')],capture_output=True,text=True,check=True).stdout)
ES={'Avenida Carrera 104','Avenida Calle 127','Transversal 86','Avenida Carrera 86','Transversal 85','Avenida Carrera 84C','Avenida Carrera 84','Transversal 83','Avenida Carrera 82','Avenida Calle 75 Sur'}
ids=set()
for x,z in E:
    for a in (-95,0,95):
        for b in (-95,0,95):ids.add(celda(x+a,z+b))
vias=[];arboles=[];nodos=[];anillos=[]
for k in sorted(ids):
    f=next((p for p in (os.path.join(RAIZ,'ciudad',c,k+'.bin') for c in ('urbana','','norte')) if os.path.exists(p)),None)
    if not f:continue
    d=json.loads(gzip.open(f).read())
    for v in d[0]:
        l=LineString([(x/10,z/10) for x,z in v[3]])
        if cerca.intersects(l):vias.append((v[2] or '',l,v[0]/100))
    for b in d[4]:
        if len(b)>3 and b[0]==b[-1]:
            g=Polygon([(x/10,z/10) for x,z in b])
            if g.area<6 and cerca.contains(g):anillos.append((k,b[0],g))
    nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
arboles=[a for a in arboles if cerca.contains(Point(a))];nodos=[a for a in nodos if cerca.contains(Point(a))]
es=lambda n,l:n in ES and faja.contains(l)
ejes=unary_union([l for n,l,w in vias if es(n,l)])
mixta=unary_union([l.buffer(w,cap_style=2,join_style=1) for n,l,w in vias if es(n,l)])
servicio=unary_union([l.buffer(w,cap_style=2) for n,l,w in vias if n in ('Vía de servicio','Conector') and ejes.distance(l)<18] or [Point(0,0)])
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
tm=unary_union([LineString(p).buffer(w+.38,cap_style=2,join_style=2) for p,w in T['tm'] if len(p)>1])
obra=unary_union([LineString(p).buffer(w+4,cap_style=2) for p,w in T['losas'] if len(p)>1]+[Point(q).buffer(5) for q in T['zanjas']])
# Un separador es el vacío entre las dos calzadas de la avenida (hasta 24 m), o entre calzada y carril o calzada de servicio (hasta 11 m).
def cierre(g,m):return g.buffer(m/2,join_style=2,mitre_limit=2).buffer(-m/2,join_style=2,mitre_limit=2)
bordes=unary_union([mixta,servicio,tm]);hueco=unary_union([cierre(bordes,11.2),cierre(mixta,24)])
hueco=hueco.difference(calzada).difference(tm).difference(obra.buffer(.01)).buffer(-.3,join_style=2).buffer(.3,join_style=2)
bloques=[];junto=unary_union([tm,servicio]);mixta2=mixta.buffer(.06);junto2=junto.buffer(.06)
for g in getattr(hueco,'geoms',[hueco]):
    g=g.difference(calzada).difference(tm)
    for g in getattr(g,'geoms',[g]):
        if g.geom_type!='Polygon' or g.area<9:continue
        lado=g.exterior.intersection(mixta2.intersection(g.envelope.buffer(1))).length
        if lado<4:continue
        frente=g.exterior.intersection(junto2.intersection(g.envelope.buffer(1))).length
        # Entre dos calzadas mixtas toca por los dos lados; si no, del otro lado está el carril o la de servicio.
        if frente<.25*lado and lado<.62*g.length:continue
        bloques.append((g,frente>.25*lado and g.distance(tm)<.1))
sueltos={}
for c,p,g in anillos:
    if ejes.distance(g)<22 and calzada.buffer(1.2).contains(g.boundary):sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
def rebanar(g,ancho):
    """Tajadas de lado a lado del separador, a través de su lado largo y sin cruzar de celda."""
    x0,z0,x1,z1=g.bounds;ejeX=x1-x0>z1-z0;a,b=(x0,x1) if ejeX else (z0,z1);o=-128 if ejeX else -243
    k=math.floor((a-o)/ancho)
    while o+k*ancho<b:
        s=o+k*ancho;k+=1
        yield s,g.intersection(box(s,z0-1,s+ancho,z1+1) if ejeX else box(x0-1,s,x1+1,s+ancho)),ejeX
# Tipo por tramo, en metros desde el inicio de eje.json: 0 pasto, 1 concreto, 3 muro New Jersey. El ladrillo de Plaza Imperial va por metros.
def aqui(p):return min(range(len(E)),key=lambda i:(E[i][0]-p.x)**2+(E[i][1]-p.y)**2)*20
def tipo(g):
    s=aqui(g.centroid);w=2*g.area/g.length
    return 1 if s>16650 else 3 if 5750<s<8700 and w<2.2 else 0
clases=[];clasesB=[];muros=[];contornos=[];bandas=[];pasto={};rojo={};copas={};puestas=[];area=0;tajadas=0
def sobra(h,q,cal,tml):return h.intersection(tml).area+h.intersection(cal).area>.25 or h.area-q.area>1.5
for g,banda in sorted(bloques,key=lambda q:q[0].centroid.y):
    s=g.buffer(.5,join_style=2).simplify(.1);(bandas if banda else contornos).append([R(v) for p in list(s.exterior.coords)[:-1] for v in p]);area+=g.area;K=tipo(g);(clasesB if banda else clases).append(K)
    x0,z0,x1,z1=g.bounds;marco=box(x0-9,z0-9,x1+9,z1+9);cal=calzada.intersection(marco);tml=tm.intersection(marco);resto=g.difference(cal.buffer(2.5))
    if K==3:
        continue
    if not resto.is_empty and K!=1:
        for _,t,_ in rebanar(resto,8):
            for q in getattr(t,'geoms',[t]):
                if q.is_empty or q.geom_type!='Polygon' or q.area<.5:continue
                h=q.convex_hull.simplify(.08);partes=[h] if not sobra(h,q,cal,tml) else list(constrained_delaunay_triangles(q.simplify(.08)).geoms)
                for p in partes:
                    # Una tajada puede cruzar de celda por el lado corto: se parte ahí.
                    for i in range(math.floor((p.bounds[0]+128)/256),math.floor((p.bounds[2]+128)/256)+1):
                        for j in range(math.floor((p.bounds[1]+243)/256),math.floor((p.bounds[3]+243)/256)+1):
                            e=p.intersection(box(i*256-128,j*256-243,i*256+128,j*256+13))
                            if e.geom_type!='Polygon' or e.area<.05:continue
                            (rojo if 860<aqui(p.centroid)<1250 else pasto).setdefault(f'{i}_{j}',[]).append([R(v) for c in list(e.exterior.coords)[:-1] for v in c]);tajadas+=1
    # Un árbol cada quince metros, más o menos, donde el censo no trae uno; en los anchos, en dos filas.
    if K==1:continue
    vecinos=[a for a in arboles+puestas if x0-9<a[0]<x1+9 and z0-9<a[1]<z1+9];postes=[a for a in nodos if x0-4<a[0]<x1+4 and z0-4<a[1]<z1+4]
    n=0;sig=-1e9
    for s,t,ejeX in rebanar(g,1):
        if s<sig:continue
        n+=1
        c=s+.5;t=g.intersection(LineString([(c,z0-1),(c,z1+1)]) if ejeX else LineString([(x0-1,c),(x1+1,c)]))
        puso=False
        for q in getattr(t,'geoms',[t]):
            if q.geom_type!='LineString' or q.length<1.3:continue
            for f in ((.3,.7) if q.length>10 else (.5,)):
                p=q.interpolate(f+(azar(n*5+s)-.5)*.12,normalized=True)
                if cal.distance(p)>.6 and (tml.is_empty or tml.distance(p)>.5) and all(math.dist((p.x,p.y),a)>6.5 for a in vecinos) and all(math.dist((p.x,p.y),a)>2.5 for a in postes):
                    puestas.append((p.x,p.y));vecinos.append((p.x,p.y));copas.setdefault(celda(p.x,p.y),[]).append([R(p.x),R(p.y),round(3.6+3.6*azar(n*3+s),1),[2,3,4,1][int(azar(n*7+s)*4)],1]);puso=True
        sig=s+(12+6*azar(n+s) if puso else 2)
# Muro New Jersey: por el centro del vacío entre las dos calzadas, también donde queda de menos de 60 cm; se corta en cruces y puentes.
otras=unary_union([l.buffer(w+.6,cap_style=2) for n,l,w in vias if not es(n,l) and ejes.distance(l)<30] or [Point(0,0)]);prepare(otras);prepare(obra)
propias=[(l,w) for n,l,w in vias if es(n,l)];q=[]
def cierra():
    global q
    if len(q)>2:muros.append(q)
    q=[]
for k in range(5760//4,8700//4):
    s0=k*4;i=int(s0//20);t=s0/20-i;a,b=E[i],E[i+1];l=math.dist(a,b);n=(-(b[1]-a[1])/l,(b[0]-a[0])/l);x,z=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t
    r=LineString([(x-n[0]*20,z-n[1]*20),(x+n[0]*20,z+n[1]*20)]);c=[]
    for g,w in propias:
        h=r.intersection(g)
        for e in getattr(h,'geoms',[h]):
            if e.geom_type=='Point':c.append(((e.x-x)*n[0]+(e.y-z)*n[1],w))
    c=sorted(set((round(o,1),w) for o,w in c));m=None
    for (o,w),(p,v) in zip(c,c[1:]):
        if p-o>4 and -.3<p-v-o-w<2.4:m=(o+w+p-v)/2
    if m is None:cierra();continue
    e=(x+n[0]*m,z+n[1]*m)
    if otras.intersects(Point(e)) or obra.intersects(Point(e)):cierra();continue
    if q and math.dist(q[-1],e)>6:cierra()
    q.append(e)
cierra()
# Por dónde va la avenida cada 20 m: centro y medio ancho hasta el andén de afuera.
medio=[]
for i,(x,z) in enumerate(E):
    a,b=E[max(0,i-1)],E[min(len(E)-1,i+1)];l=math.dist(a,b);u=((b[0]-a[0])/l,(b[1]-a[1])/l);n=(-u[1],u[0])
    t=LineString([(x-n[0]*40,z-n[1]*40),(x+n[0]*40,z+n[1]*40)]).intersection(ejes);s=[(q.x-x)*n[0]+(q.y-z)*n[1] for q in getattr(t,'geoms',[t]) if q.geom_type=='Point']
    if s:c=(min(s)+max(s))/2;medio.append([round(x+n[0]*c,1),round(z+n[1]*c,1),round((max(s)-min(s))/2+9.5,1)])
    else:medio.append(None)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'caliSeparador.js'),'w').write(f"""// Lo escribe source/cali/separador.py: no editar aquí.
// Separadores de pasto entre dos calzadas, y bandas entre calzada y carril de TransMilenio (contornos crecidos 0,5 m).
export const contornos={J(contornos)}
export const bandas={J(bandas)}
// Clase de cada uno: 0 pasto (o ladrillo, de 860 a 1.250 m: lo decide cali.js), 1 concreto, 3 muro New Jersey, y los ejes de los muros.
export const clases={J(clases+clasesB)}
export const muros={J([[[R(x),R(z)] for x,z in (LineString(q).simplify(.05).coords)] for q in muros])}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
// La avenida cada 20 m: [x, z del centro, medio ancho].
export const eje={J(medio)}
// Pasto que no cubre la franja del borde, por celda, y árboles que faltaban [x, z, alto, tipo, tono].
export const pasto={J(pasto)}
export const rojo={J(rojo)}
export const copas={J(copas)}
""")
print(len(contornos),'separadores',len(bandas),'bandas',round(area),'m2;',tajadas,'tajadas;',sum(map(len,copas.values())),'árboles; retazos',{c:len(v) for c,v in sueltos.items()},'sin eje',medio.count(None))
if __import__('sys').argv[1:]:
    for g,b in bloques:print([round(v) for v in g.bounds],round(g.area),round(2*g.area/g.length,1),'banda' if b else '')
