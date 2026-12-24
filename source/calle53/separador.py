"""Separador de la Calle 53 (punto 13b): escribe dist/calle53Separador.js.
uv run -q --with shapely python source/calle53/separador.py
Sale del mismo cálculo de la Calle 63 (source/calle63/separador.py), con el acabado que tiene cada tramo en la calle
(fotos de calle, feb y mar de 2025): pasto con árboles, tablilla de ladrillo con árboles, adoquín gris o bordillo angosto.
Entre las carreras 28 y 36 está el puente de la Carrera 30: ahí no se toca nada."""
import gzip,json,math,os,sys
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist');VIA='Avenida Calle 53'
# [desde, hasta, acabado, árboles]: 1 pasto, 2 ladrillo, 3 adoquín gris, 4 bordillo de concreto.
TRAMOS=[(640,893,1,1),(511,640,3,1),(309,500,1,1),(-303,297,2,1),(-655,-318,4,0),(-1478,-1160,1,1),(-3690,-2745,1,1),(-5700,-4575,1,1),(-6430,-5722,1,1)]
R=lambda v:round(v,2)
vias=[];arboles=[];nodos=[];anillos=[]
for i in range(-26,5):
    for j in range(10,21):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:anillos.append((f'{i}_{j}',b[0],Polygon([(x/10,z/10) for x,z in b])))
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
eje=[l for n,l,w in vias if n==VIA];ejes=unary_union(eje);cerca=ejes.buffer(26)
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
# Retazos de andén de menos de 6 m2 en medio de un cruce, igual que en la 63: se quitan del borde y el hueco se asfalta.
sueltos={}
for c,p,g in anillos:
    if g.area<6 and ejes.distance(g)<22:sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
bloques=[]
for a,b,tipo,arbolado in TRAMOS:
    z=box(a,2400,b,5000).intersection(cerca).difference(calzada)
    for g in (z.geoms if hasattr(z,'geoms') else [z]):
        if g.area<4 or g.length<12 or g.distance(cerca.boundary)<.5:continue
        # Un eje de la 53 al norte y otro al sur, a menos de 16 m: así no entra la esquina de una manzana.
        c=g.representative_point()
        if any(ejes.distance(LineString([(c.x,c.y+k),(c.x,c.y+k*16)]))>.01 for k in (-1,1)):continue
        if 2*g.area/g.length<16:bloques.append((g,tipo,arbolado))
# Bajo el puente peatonal de la 36A no va árbol.
PUENTE=LineString([(-1296.5,4834.9),(-1320.1,4735.9)])
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
CELDA=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
islas=[];pasto={};copas={};puestas=[];metros={}
for g,tipo,arbolado in sorted(bloques,key=lambda q:-q[0].centroid.x):
    s=g.buffer(1.2).simplify(.12);islas.append([tipo,[R(v) for p in list(s.exterior.coords)[:-1] for v in p]])
    x0,_,x1,_=g.bounds;metros[tipo]=metros.get(tipo,0)+round(x1-x0)
    # Lo que queda entre las dos franjas de borde (2,57 m) se cubre a la misma altura, en tajadas de 8 m.
    dentro=g.buffer(-2.5)
    if tipo==1 and not dentro.is_empty:
        k=math.floor(x0/8)
        while k*8<x1:
            t=dentro.intersection(box(k*8,2000,k*8+8,5000));k+=1
            for q in (t.geoms if hasattr(t,'geoms') else [t]):
                if q.is_empty or q.geom_type!='Polygon' or q.area<.4:continue
                r=list(q.convex_hull.simplify(.1).exterior.coords)[:-1];c=q.centroid
                pasto.setdefault(CELDA(c.x,c.y),[]).append([R(v) for p in r for v in p])
    if not arbolado:continue
    # Árboles al centro donde el censo no trae uno, con el tronco a más de 40 cm del carril.
    x=x0+7;n=0
    while x<x1-7:
        t=g.intersection(LineString([(x,2000),(x,5000)]));n+=1;paso=17+6*azar(n+x0)
        if not t.is_empty and t.geom_type=='LineString':
            p=t.interpolate(.5,normalized=True)
            if calzada.distance(p)>.45 and PUENTE.distance(p)>5 and all(math.dist((p.x,p.y),q)>5.5 for q in arboles+puestas) and all(math.dist((p.x,p.y),q)>2.5 for q in nodos):
                puestas.append((p.x,p.y));h=round(4+3.4*azar(n*3+x0),1)
                copas.setdefault(CELDA(p.x,p.y),[]).append([R(p.x),R(p.y),h,[2,3,4,1][int(azar(n*7+x0)*4)],1])
        x+=paso
medio=[]
for x in range(920,-6480,-40):
    t=LineString([(x,2400),(x,5000)]).intersection(ejes)
    zs=[q.y for q in (t.geoms if hasattr(t,'geoms') else [t]) if q.geom_type=='Point']
    medio.append([x,R((min(zs)+max(zs))/2),round((max(zs)-min(zs))/2+5.2,1)] if len(zs)>1 else 0)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'calle53Separador.js'),'w').write(f"""// Lo escribe source/calle53/separador.py: no editar aquí.
// Cada isla: [acabado, contorno crecido 1,2 m]. Acabado: 1 pasto, 2 ladrillo, 3 adoquín gris, 4 bordillo de concreto.
export const islas={J(islas)}
// Punto medio entre las dos calzadas y medio ancho de la avenida, cada cuarenta metros desde x=920.
export const eje={J(medio)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
// Interior de pasto por celda, en tajadas de ocho metros, y los árboles que faltaban [x, z, alto, tipo, tono].
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
print(len(islas),'islas; metros por acabado',metros,';',sum(map(len,pasto.values())),'tajadas;',sueltos,{c:len(v) for c,v in copas.items()})
if sys.argv[1:]:print(*[[t]+[round(v) for v in g.bounds]+[round(2*g.area/g.length,1)] for g,t,_ in bloques],sep='\n')
