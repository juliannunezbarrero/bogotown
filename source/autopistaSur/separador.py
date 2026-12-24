"""Separadores de la Autopista Sur (punto 37): escribe dist/autopistaSurSeparador.js. Mismo método que source/calle80/separador.py.
uv run -q --with shapely python source/autopistaSur/separador.py
Entre la calzada mixta y el carril de TransMilenio, entre los dos sentidos de TransMilenio y entre las rampas del Portal y de la
Boyacá el suelo es pasto con árboles bajos, como en la aérea y en fotos de calle (dic 2024 a mar 2026). Junto a las estaciones, donde los
buses se adelantan, es losa de concreto y no se toca. Todo sale de las calzadas de las celdas y de carriles.mjs."""
import gzip,json,math,os,subprocess,sys
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely import constrained_delaunay_triangles,prepare
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
T=json.loads(subprocess.run(['node',os.path.join(A,'carriles.mjs')],capture_output=True,text=True,check=True).stdout)
X0,X1=-9095,-2945
vias=[];arboles=[];nodos=[];anillos=[];EJE=LineString(T['eje']);zona=EJE.buffer(110);prepare(zona)
for i in range(-37,-10):
    for j in range(45,60):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:
            l=LineString([(x/10,z/10) for x,z in v[3]])
            if zona.intersects(l):vias.append((v[2] or '',l,v[0]/100))
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:
                g=Polygon([(x/10,z/10) for x,z in b])
                if g.area<6 and EJE.distance(g)<30:anillos.append((f'{i}_{j}',b[0],g))
        nodos+=[q for q in ((q[1]/10,q[2]/10) for q in d[5]) if EJE.distance(Point(q))<60]
        arboles+=[q for q in ((a[0]/10,a[1]/10) for a in d[3]) if EJE.distance(Point(q))<60]
ES={'Avenida Calle 45A Sur','Avenida Calle 57R Sur','Transversal 35','Autopista Sur'}
propias=[(l,w) for n,l,w in vias if (n in ES or n=='Vía local' and w>5) and EJE.distance(l.interpolate(.5,normalized=True))<48]
ejes=unary_union([l for l,w in propias])
mixta=unary_union([l.buffer(w,cap_style=2,join_style=1) for l,w in propias])
servicio=unary_union([l.buffer(w,cap_style=2) for n,l,w in vias if n in('Vía de servicio','Conector') and EJE.distance(l)<45])
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
tm=unary_union([LineString(p).buffer(w+.38,cap_style=3,join_style=2) for p,w in T['tm'] if len(p)>1])
tableros=unary_union([LineString(p).buffer(w+.4,cap_style=2) for p,w in T['losas'] if len(p)>1])
obra=tableros.union(unary_union([Point(q).buffer(2.4) for q in T['zanjas']]).buffer(2).buffer(-2).simplify(.8))
# Pedazos que quedaban fuera de la avenida, entre una bocacalle y su conector: en la aérea son esquinas de andén o patios.
FUERA=[(-7005,13757),(-7045,13778),(-7065,13790),(-7825,14105),(-7850,14115),(-8030,14175),(-8050,14185),(-8705,14520),(-8725,14530),(-6000,13112),(-6015,13120),(-7810,14099),(-8033,14200),(-6976,13808),(-6045,13122),(-8716,14419),(-8388,14269),(-8404,14342),(-8880,14690),(-8910,14720),(-8950,14760)]
paradas=unary_union([Polygon(c).buffer(0) for c in T['estaciones'] if len(c)>2])
# Concreto junto a las estaciones: la plataforma y lo que la rodea hasta 9 m de lado, alargado 26 m a lo largo.
concreto=paradas.buffer(26).intersection(EJE.buffer(24)).buffer(.01)
# Lo que hay entre las dos calzadas de afuera: vacíos de hasta 30 m entre calzadas o carriles.
bordes=unary_union([mixta,servicio,tm,tableros]);hueco=bordes.buffer(15,join_style=1).buffer(-15,join_style=1)
hueco=hueco.difference(calzada).difference(tm).difference(obra).difference(concreto).intersection(EJE.buffer(72)).intersection(box(-9400,11000,-2800,14861)).buffer(-.3,join_style=2).buffer(.3,join_style=2)
mixta2=unary_union([mixta,servicio]).buffer(.06);tm2=unary_union([tm,obra]).buffer(.06);bloques=[]
for g in getattr(hueco,'geoms',[hueco]):
    g=g.difference(calzada).difference(tm)
    for g in getattr(g,'geoms',[g]):
        if g.geom_type!='Polygon' or g.area<9 or not X0<g.centroid.x<X1:continue
        marco=g.envelope.buffer(1);b=g.exterior;enMixta=b.intersection(mixta2.intersection(marco)).length;enTM=b.intersection(tm2.intersection(marco)).length
        # Un separador tiene calzada o carril en más de la mitad de su borde: así no entran esquinas ni plazoletas de afuera.
        if enMixta+enTM<.5*b.length:continue
        if any(g.distance(Point(q))<9 for q in FUERA) and g.distance(tm)>3:continue
        # En una banda el pasto entra desde la calzada hasta el carril. Si al otro lado hay otra calzada, cada una pone su mitad.
        cruza=0;n=0
        for r in [b,*g.interiors]:
            c=list(r.coords)
            for (x0,z0),(x1,z1) in zip(c,c[1:]):
                l=math.dist((x0,z0),(x1,z1));k=max(1,int(l/3))
                for i in range(k):
                    if l<.05:continue
                    x=x0+(x1-x0)*(i+.5)/k;z=z0+(z1-z0)*(i+.5)/k
                    if not mixta2.contains(Point(x,z)):continue
                    s=1 if g.contains(Point(x-(z1-z0)/l*.05,z+(x1-x0)/l*.05)) else -1;rayo=LineString([(x,z),(x-(z1-z0)/l*2.4*s,z+(x1-x0)/l*2.4*s)])
                    n+=l/k;cruza+=l/k*(rayo.difference(g.buffer(.1)).intersection(calzada).length>.05)
        bloques.append((g,enTM>.25*enMixta and cruza<.04*n+2))
sueltos={}
for c,p,g in anillos:sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
contornos=[];bandas=[];pasto={};copas={};puestas=[];area=0
for g,banda in sorted(bloques,key=lambda q:-q[0].centroid.x):
    x0,z0,x1,z1=g.bounds;marco=box(x0-9,z0-9,x1+9,z1+9);cal=calzada.intersection(marco);tml=unary_union([tm,obra]).intersection(marco);area+=g.area
    # Los que no tocan la calzada mixta no llevan franja de borde: sólo el pasto.
    if g.exterior.intersection(mixta2.intersection(marco)).length>3:
        s=Polygon(g.exterior).buffer(.5,join_style=2).simplify(.1);(bandas if banda else contornos).append([R(v) for p in list(s.exterior.coords)[:-1] for v in p])
    resto=g.difference(cal.buffer(2.5));vecinos=[a for a in arboles+puestas if x0-9<a[0]<x1+9 and z0-9<a[1]<z1+9];postes=[a for a in nodos if x0-4<a[0]<x1+4 and z0-4<a[1]<z1+4]
    if not resto.is_empty:
        k=math.floor(x0/8)
        while k*8<x1:
            # En cuadros de 8 m, para que siga el terreno; los cortes caen también en el borde de la celda.
            t=resto.intersection(box(k*8,z0-1,k*8+8,z1+1));k+=1;m0=math.floor((z0-5)/8)
            for q in [w for m in range(m0,math.ceil((z1-5)/8)) for c in [t.intersection(box(x0-9,m*8+5,x1+9,m*8+13))] for w in getattr(c,'geoms',[c])]:
                if q.is_empty or q.geom_type!='Polygon' or q.area<.5:continue
                # El juego dibuja cada tajada en abanico: si no es convexa, va en triángulos.
                h=q.simplify(.06);partes=[h.convex_hull] if h.convex_hull.area-h.area<.03 else [t for t in constrained_delaunay_triangles(h).geoms if t.area>.08]
                for t in partes:
                    r=list(t.exterior.coords)[:-1];c=t.centroid
                    pasto.setdefault(celda(c.x,c.y),[]).append([round(v,1) for p in r for v in p])
    # Un árbol cada dieciséis metros, más o menos, donde el censo no trae uno.
    x=x0+5;n=0
    while x<x1-4:
        t=g.intersection(LineString([(x,z0-1),(x,z1+1)]));n+=1
        for q in getattr(t,'geoms',[t]):
            if q.geom_type!='LineString' or q.length<1.6:continue
            p=q.interpolate(.5,normalized=True)
            if cal.distance(p)>.6 and (tml.is_empty or tml.distance(p)>.6) and all(math.dist((p.x,p.y),a)>8 for a in vecinos) and all(math.dist((p.x,p.y),a)>2.5 for a in postes):
                puestas.append((p.x,p.y));vecinos.append((p.x,p.y));copas.setdefault(celda(p.x,p.y),[]).append([R(p.x),R(p.y),round(2.4+2.2*azar(n*3+x0),1),[2,3,4,1][int(azar(n*7+x0)*4)],1]);break
        x+=14+6*azar(n+x0)
medio=[]
for x in range(-2900,-9101,-40):
    zc=EJE.intersection(LineString([(x,11000),(x,15500)]));t=LineString([(x,zc.centroid.y-60),(x,zc.centroid.y+60)]).intersection(ejes) if not zc.is_empty else None
    zs=[q.y for q in getattr(t,'geoms',[t]) if q is not None and q.geom_type=='Point']
    medio.append([x,round((min(zs)+max(zs))/2,1),round((max(zs)-min(zs))/2+9.5,1)] if zs else 0)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'autopistaSurSeparador.js'),'w').write(f"""// Lo escribe source/autopistaSur/separador.py: no editar aquí.
// Separadores de pasto entre dos calzadas, y bandas entre calzada y carril de TransMilenio (contornos crecidos 0,5 m).
export const contornos={J(contornos)}
export const bandas={J(bandas)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
// La avenida cada 40 m: [x, z del centro, medio ancho hasta el andén de afuera], medidos sobre la vertical.
export const medio={J(medio)}
// Pasto que no cubre la franja del borde, por celda, y árboles que faltaban [x, z, alto, tipo, tono].
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
print(len(contornos),'separadores',len(bandas),'bandas',round(area),'m2;',sum(map(len,pasto.values())),'tajadas;',sum(map(len,copas.values())),'árboles; retazos',{c:len(v) for c,v in sueltos.items()})
if sys.argv[1:]:json.dump([[list(map(list,g.exterior.coords)),bool(b)] for g,b in bloques],open(sys.argv[1],'w'))
