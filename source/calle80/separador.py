"""Separadores de la Calle 80 (punto 35): escribe dist/calle80Separador.js. Mismo método que source/calle63/separador.py.
uv run -q --with shapely python source/calle80/separador.py
Los separadores laterales van en pasto con árboles, como en la aérea y en fotos de calle (nov 2024 a mar 2026): entre la calzada mixta y
el carril de TransMilenio de Héroes al Portal, y entre las cuatro calzadas del Portal a la 119. El corredor de TransMilenio no se toca:
ni sus losas ni lo que queda entre sus dos sentidos. Todo sale de las calzadas de las celdas y de carriles.mjs."""
import gzip,json,math,os,subprocess
from shapely.geometry import LineString,MultiPoint,Point,Polygon,box
from shapely.ops import unary_union
from shapely import prepare
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
# Sin puentes, deprimidos ni glorietas: la 30, la 68, la Boyacá y la Cali quedan por fuera con sus tableros.
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
T=json.loads(subprocess.run(['node',os.path.join(A,'carriles.mjs')],capture_output=True,text=True,check=True).stdout)
vias=[];arboles=[];nodos=[];anillos=[]
import time;t0=time.time()
for i in range(-39,1):
    for j in range(-6,8):
        f=next((p for p in (os.path.join(RAIZ,'ciudad',c,f'{i}_{j}.bin') for c in ('urbana','','norte')) if os.path.exists(p)),None)
        if not f:continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:anillos.append((f'{i}_{j}',b[0],Polygon([(x/10,z/10) for x,z in b])))
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
ES={'Avenida Calle 80','Autopista Medellín'}
dentro80=lambda l:l.bounds[2]<-255 and l.bounds[0]>-9760
ejes=unary_union([l for n,l,w in vias if n in ES and dentro80(l)])
mixta=unary_union([l.buffer(w,cap_style=2,join_style=1) for n,l,w in vias if n in ES and dentro80(l)])
# Las calzadas de servicio del occidente también limitan separadores.
servicio=unary_union([l.buffer(w,cap_style=2) for n,l,w in vias if n in ('Vía de servicio','Conector') and ejes.distance(l)<18 and l.bounds[2]<-7450] or [Point(0,0)])
cerca=ejes.simplify(2).buffer(75);prepare(cerca)
vias=[v for v in vias if cerca.intersects(v[1])];arboles=[a for a in arboles if cerca.contains(Point(a))];nodos=[a for a in nodos if cerca.contains(Point(a))]
anillos=[q for q in anillos if q[2].area<6 and cerca.contains(q[2])]
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
tm=unary_union([LineString(p).buffer(w+.38,cap_style=2,join_style=2) for p,w in T['tm'] if len(p)>1])
obra=unary_union([LineString(p).buffer(w+4,cap_style=2) for p,w in T['losas'] if len(p)>1]+[Point(q).buffer(5) for q in T['zanjas']])
# Rellenar los vacíos de hasta 11 m entre calzadas, o entre calzada y carril: eso es un separador lateral.
bordes=unary_union([mixta,servicio,tm]);hueco=bordes.buffer(5.6,join_style=2,mitre_limit=2).buffer(-5.6,join_style=2,mitre_limit=2)
hueco=hueco.difference(calzada).difference(tm).difference(obra.buffer(.01)).buffer(-.3,join_style=2).buffer(.3,join_style=2)
print('hueco',round(time.time()-t0));bloques=[];junto=unary_union([tm,servicio]);mixta2=mixta.buffer(.06);junto2=junto.buffer(.06)
for g in getattr(hueco,'geoms',[hueco]):
    g=g.difference(calzada).difference(tm)
    for g in getattr(g,'geoms',[g]):
        if g.geom_type!='Polygon' or g.area<9:continue
        # Tiene que tocar la calzada mixta: lo que queda entre los dos sentidos de TransMilenio no entra.
        lado=g.exterior.intersection(mixta2.intersection(g.envelope.buffer(1))).length
        if lado<4 or g.centroid.x>-335 or g.centroid.x<-9690:continue
        frente=g.exterior.intersection(junto2.intersection(g.envelope.buffer(1))).length
        # Entre dos calzadas mixtas toca por los dos lados; si no, del otro lado está el carril o la de servicio.
        if frente<.25*lado and lado<.62*g.length:continue
        bloques.append((g,frente>.25*lado and g.distance(tm)<.1))
sueltos={}
for c,p,g in anillos:
    if g.area<6 and ejes.distance(g)<22 and dentro80(g):sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
contornos=[];bandas=[];pasto={};copas={};puestas=[];area=0
for g,banda in sorted(bloques,key=lambda q:-q[0].centroid.x):
    s=g.buffer(.5,join_style=2).simplify(.1);(bandas if banda else contornos).append([R(v) for p in list(s.exterior.coords)[:-1] for v in p]);area+=g.area
    # Lo que no cubre la franja de 2,57 m del borde de la calzada, en tajadas de 8 m y sin cruzar de celda.
    x0,z0,x1,z1=g.bounds;marco=box(x0-9,z0-9,x1+9,z1+9);cal=calzada.intersection(marco);tml=tm.intersection(marco);resto=g.difference(cal.buffer(2.5))
    vecinos=[a for a in arboles+puestas if x0-9<a[0]<x1+9 and z0-9<a[1]<z1+9];postes=[a for a in nodos if x0-4<a[0]<x1+4 and z0-4<a[1]<z1+4]
    if not resto.is_empty:
        k=math.floor(x0/8)
        while k*8<x1:
            t=resto.intersection(box(k*8,z0-1,k*8+8,z1+1));k+=1
            for q in getattr(t,'geoms',[t]):
                if q.is_empty or q.geom_type!='Polygon' or q.area<.5:continue
                h=q.convex_hull
                if h.intersection(tml).area+h.intersection(cal).area>.25:h=q
                r=list(h.simplify(.08).exterior.coords)[:-1];c=q.centroid
                if len(r)>2:pasto.setdefault(celda(c.x,c.y),[]).append([R(v) for p in r for v in p])
    # Un árbol cada quince metros, más o menos, donde el censo no trae uno.
    x=x0+5;n=0
    while x<x1-4:
        t=g.intersection(LineString([(x,z0-1),(x,z1+1)]));n+=1
        for q in getattr(t,'geoms',[t]):
            if q.geom_type!='LineString' or q.length<1.3:continue
            p=q.interpolate(.5,normalized=True)
            if cal.distance(p)>.6 and (tml.is_empty or tml.distance(p)>.5) and all(math.dist((p.x,p.y),a)>7 for a in vecinos) and all(math.dist((p.x,p.y),a)>2.5 for a in postes):
                puestas.append((p.x,p.y));vecinos.append((p.x,p.y));copas.setdefault(celda(p.x,p.y),[]).append([R(p.x),R(p.y),round(3.4+3*azar(n*3+x0),1),[2,3,4,1][int(azar(n*7+x0)*4)],1]);break
        x+=13+5*azar(n+x0)
# Por dónde va la avenida cada 40 m: centro y medio ancho hasta el andén de afuera.
medio=[]
for x in range(-240,-9720,-40):
    t=LineString([(x,-1500),(x,1700)]).intersection(ejes);zs=[q.y for q in getattr(t,'geoms',[t]) if q.geom_type=='Point']
    zs=[z for z in zs if abs(z-sorted(zs)[len(zs)//2])<60]
    medio.append([x,round((min(zs)+max(zs))/2,1),round((max(zs)-min(zs))/2+9.5,1)] if zs else 0)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'calle80Separador.js'),'w').write(f"""// Lo escribe source/calle80/separador.py: no editar aquí.
// Separadores de pasto entre dos calzadas, y bandas entre calzada y carril de TransMilenio (contornos crecidos 0,5 m).
export const contornos={J(contornos)}
export const bandas={J(bandas)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
// La avenida cada 40 m: [x, z del centro, medio ancho].
export const eje={J(medio)}
// Pasto que no cubre la franja del borde, por celda, y árboles que faltaban [x, z, alto, tipo, tono].
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
print(len(contornos),'separadores',len(bandas),'bandas',round(area),'m2;',sum(map(len,pasto.values())),'tajadas;',sum(map(len,copas.values())),'árboles; retazos',{c:len(v) for c,v in sueltos.items()})
if __import__('sys').argv[1:]:
    for g,b in bloques:print([round(v) for v in g.bounds],round(g.area),round(2*g.area/g.length,1),'banda' if b else '')
