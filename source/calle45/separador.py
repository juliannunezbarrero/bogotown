"""Separador de la Calle 45 (punto 13c): escribe dist/calle45Separador.js.
uv run -q --with shapely python source/calle45/separador.py [lista]
De la Caracas a la 30 el separador real es de pasto con árboles grandes; de la Séptima a la 13 es de losa gris con árboles
en cuadro (fotos de calle jul 2024 a feb 2025 y ortofoto). Mismo método de source/calle63/separador.py, con otra regla para
escoger las islas: aquí hay calzadas laterales y el eje se tuerce. Todo sale de las calzadas de las celdas."""
import gzip,json,math,os,sys
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
R=lambda v:round(v,2)
vias=[];arboles=[];nodos=[];casas=[];anillos=[]
for i in range(-3,7):
    for j in range(19,24):
        f=os.path.join(RAIZ,'ciudad','norte' if i>4 else 'urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:anillos.append((f'{i}_{j}',b[0],Polygon([(x/10,z/10) for x,z in b])))
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        casas+=[Polygon([(x/10,z/10) for x,z in p[3]]).buffer(0) for p in d[1]]
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
eje=unary_union([l for n,l,_ in vias if n=='Avenida Calle 45'])
ejes=unary_union([l for n,l,_ in vias if n in ('Avenida Calle 45','Conector')])
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias]);casas=unary_union(casas)
# El cruce de la Caracas (x 745 a 812) y la rampa del puente de la 30 (al occidente de -345) quedan como están.
zona=unary_union([box(-345,4990,745,5560),box(812,4990,1382,5560)]).intersection(eje.buffer(24)).difference(calzada)
bloques=[]
for g in [q for g in zona.geoms for q in ([g] if not(g.bounds[0]<-285<g.bounds[2]) else [q for p in (box(-900,4000,-285,6500),box(-285,4000,2000,6500)) for i in [g.intersection(p)] for q in (i.geoms if hasattr(i,'geoms') else [i])])]:
    if g.area<14 or g.distance(eje.buffer(24).boundary)<.5 or g.intersection(casas).area>1:continue
    # Una isla tiene un eje de la 45 al norte y otro al sur, a menos de 16 m: así no entra la esquina de una manzana.
    c=g.representative_point()
    if any(ejes.distance(LineString([(c.x,c.y+k),(c.x,c.y+k*16)]))>.01 for k in (-1,1)):continue
    if 2*g.area/g.length<16:bloques.append(g)
# Retazos de andén en medio de los cruces de la 17 y la 19, que en la calle son asfalto: se quitan del borde y el hueco se tapa,
# como en la Calle 63.
sueltos={}
for c,p,g in anillos:
    if g.area<32 and ejes.distance(g)<8 and 300<g.centroid.x<500:
        sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]]);bloques=[b for b in bloques if b.distance(g)>.5]
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
contornos=[];duros=[];pasto={};copas={};puestas=[];metros=0
for g in sorted(bloques,key=lambda g:-g.centroid.x):
    s=g.buffer(1.2).simplify(.12);cx=g.centroid.x
    # De losa: de la 13 a la Séptima, el separador norte de la 27 a la 28 (con el paradero) y las islas chicas.
    duro=905<cx<1200 or cx<-285 and g.centroid.y<5497 or g.area<60
    if 'lista' in sys.argv:print('losa ' if duro else 'pasto',[round(v) for v in g.bounds],round(g.area),'m2, ancho',round(2*g.area/g.length,1))
    (duros if duro else contornos).append([R(v) for p in list(s.exterior.coords)[:-1] for v in p])
    if duro:continue
    x0,_,x1,_=g.bounds;metros+=x1-x0
    # El centro va hasta 60 cm del sardinel, por debajo de las franjas de ciudad.js: en las puntas sesgadas éstas no se alcanzan a tocar.
    dentro=g.buffer(-.6)
    if not dentro.is_empty:
        k=math.floor(x0/8)
        while k*8<x1:
            t=dentro.intersection(box(k*8,4000,k*8+8,6500));k+=1
            for q in (t.geoms if hasattr(t,'geoms') else [t]):
                if q.is_empty or q.geom_type!='Polygon' or q.area<.15:continue
                r=list(q.convex_hull.simplify(.1).exterior.coords)[:-1];c=q.centroid
                pasto.setdefault(celda(c.x,c.y),[]).append([R(v) for p in r for v in p])
    # Árboles al centro cada quince metros, donde el censo no trae uno. Los reales son altos y de copa ancha.
    x=x0+6;n=0
    while x<x1-6:
        t=g.intersection(LineString([(x,4000),(x,6500)]));n+=1;paso=13+6*azar(n+x0)
        if not t.is_empty and t.geom_type=='LineString' and t.length>1.4:
            p=t.interpolate(.5,normalized=True)
            if calzada.distance(p)>.6 and all(math.dist((p.x,p.y),q)>7 for q in arboles+puestas) and all(math.dist((p.x,p.y),q)>2.5 for q in nodos):
                puestas.append((p.x,p.y));h=round(5.5+4.5*azar(n*3+x0),1)
                copas.setdefault(celda(p.x,p.y),[]).append([R(p.x),R(p.y),h,[2,3,4,1][int(azar(n*7+x0)*4)],1])
        x+=paso
medio=[]
for x in range(1400,-441,-40):
    t=LineString([(x,4990),(x,5560)]).intersection(eje)
    zs=[q.y for q in (t.geoms if hasattr(t,'geoms') else [t]) if q.geom_type=='Point']
    medio.append([x,round((min(zs)+max(zs))/2,1),round((max(zs)-min(zs))/2+5.2,1)] if zs else 0)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'calle45Separador.js'),'w').write(f"""// Lo escribe source/calle45/separador.py: no editar aquí.
// Contornos del separador de pasto y del de losa (crecidos 1,2 m), su interior por celda en tajadas de ocho metros y los árboles que faltaban [x, z, alto, tipo, tono].
export const contornos={J(contornos)}
export const duros={J(duros)}
// Punto medio entre las dos calzadas cada cuarenta metros, de los cerros a la 30.
export const eje={J(medio)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
print(len(contornos),'separadores de pasto,',round(metros),'m;',len(duros),'de losa;',sum(map(len,pasto.values())),'tajadas;',sueltos,{c:len(v) for c,v in copas.items()})
