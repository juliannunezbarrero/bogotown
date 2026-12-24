"""Separador de la Calle 63 (punto 13a): escribe dist/calle63Separador.js.
uv run -q --with shapely python source/calle63/separador.py
El separador real es de pasto con árboles desde la Carrera 17 hacia el occidente (fotos de calle feb a nov 2025 y aérea);
entre la Caracas y la 17 es de concreto angosto y se queda como está. Todo sale de las calzadas de las celdas."""
import gzip,json,math,os
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
# Tramos sin puentes ni glorietas: del oriente al occidente.
TRAMOS=[(-131,132),(-1140,-132),(-1790,-1462),(-2590,-1945),(-3385,-2705),(-4440,-3560),(-5700,-5230)]
R=lambda v:round(v,2)
vias=[];arboles=[];nodos=[];anillos=[]
for i in range(-23,2):
    for j in range(8,18):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        for b in d[4]:
            if len(b)>3 and b[0]==b[-1]:anillos.append((f'{i}_{j}',b[0],Polygon([(x/10,z/10) for x,z in b])))
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]]
        arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
eje=[(l,w) for n,l,w in vias if n=='Avenida Calle 63']
calzada=unary_union([l.buffer(w,cap_style=1) for _,l,w in vias])
ejes=unary_union([l for l,_ in eje]);cerca63=ejes.buffer(26)
bloques=[]
# Retazos de andén que quedan entre las cuatro calzadas de un cruce: islas de menos de 6 m2. La franja de 2,57 m de cada
# lado las volvía losas cruzadas en plena vía. Se quitan del borde y el hueco se tapa con asfalto.
sueltos={}
for c,p,g in anillos:
    if g.area<6 and ejes.distance(g)<22:sueltos.setdefault(c,[]).append([*p,[R(v) for q in list(g.convex_hull.buffer(.3,join_style=2).exterior.coords)[:-1] for v in q]])
for a,b in TRAMOS:
    z=box(a,2400,b,4100).intersection(cerca63).difference(calzada)
    for g in (z.geoms if hasattr(z,'geoms') else [z]):
        if g.area<30 and g.length<40 or g.area<4:continue
        # Un separador tiene calzada de la 63 a los dos lados: ninguna orilla queda en el borde de la franja.
        if g.distance(cerca63.boundary)<.5:continue
        # Y un eje de la 63 al norte y otro al sur, a menos de 16 m: así no entra la esquina de una manzana.
        c=g.representative_point()
        if any(ejes.distance(LineString([(c.x,c.y+k*1),(c.x,c.y+k*16)]))>.01 for k in (-1,1)):continue
        if 2*g.area/g.length<16:bloques.append(g)
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
contornos=[];duros=[];pasto={};copas={};puestas=[];metros=0
for g in sorted(bloques,key=lambda g:-g.centroid.x):
    s=g.buffer(1.2).simplify(.12)
    duro=g.centroid.x>-131;(duros if duro else contornos).append([R(v) for p in list(s.exterior.coords)[:-1] for v in p])
    if duro:continue
    x0,_,x1,_=g.bounds;metros+=x1-x0
    # Lo que queda entre las dos franjas de borde (2,57 m) se cubre a la misma altura, en tajadas de 8 m.
    dentro=g.buffer(-2.5)
    if not dentro.is_empty:
        k=math.floor(x0/8)
        while k*8<x1:
            t=dentro.intersection(box(k*8,2000,k*8+8,4500));k+=1
            for q in (t.geoms if hasattr(t,'geoms') else [t]):
                if q.is_empty or q.geom_type!='Polygon' or q.area<.4:continue
                r=list(q.convex_hull.simplify(.1).exterior.coords)[:-1]
                c=q.centroid;pasto.setdefault(f'{math.floor((c.x+128)/256)}_{math.floor((c.y+243)/256)}',[]).append([R(v) for p in r for v in p])
    # Árboles al centro, cada veinte metros más o menos, donde el censo no trae uno.
    linea=[]
    x=x0+7
    n=0
    while x<x1-7:
        t=g.intersection(LineString([(x,2000),(x,4500)]));n+=1
        paso=19+6*azar(n+x0)
        if not t.is_empty and t.geom_type=='LineString' and t.length>1:
            p=t.interpolate(.5,normalized=True)
            if calzada.distance(p)>.45 and all(math.dist((p.x,p.y),q)>5.5 for q in arboles+puestas) and all(math.dist((p.x,p.y),q)>2.5 for q in nodos):
                puestas.append((p.x,p.y));h=round(3.6+3.6*azar(n*3+x0),1)
                copas.setdefault(f'{math.floor((p.x+128)/256)}_{math.floor((p.y+243)/256)}',[]).append([R(p.x),R(p.y),h,[2,3,4,1][int(azar(n*7+x0)*4)],1])
        x+=paso
medio=[]
for x in range(200,-5720,-40):
    t=LineString([(x,2400),(x,4100)]).intersection(ejes)
    zs=[q.y for q in (t.geoms if hasattr(t,'geoms') else [t]) if q.geom_type=='Point']
    medio.append([x,round((min(zs)+max(zs))/2,1),round((max(zs)-min(zs))/2+5.2,1)] if zs else 0)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'calle63Separador.js'),'w').write(f"""// Lo escribe source/calle63/separador.py: no editar aquí.
// Contornos del separador de pasto y del de concreto (crecidos 1,2 m), su interior por celda en tajadas de ocho metros y los árboles que faltaban [x, z, alto, tipo, tono].
export const contornos={J(contornos)}
export const duros={J(duros)}
// Retazos de andén en medio de un cruce, por celda: primer punto del borde, en decímetros, y el hueco que se asfalta, en metros.
export const sueltos={J(sueltos)}
export const eje={J(medio)}
export const pasto={J(pasto)}
export const copas={J(copas)}
""")
print(len(contornos),'separadores',round(metros),'m;',sum(map(len,pasto.values())),'tajadas;',sueltos,{c:len(v) for c,v in copas.items()})
if __import__('sys').argv[1:]:print(*[[round(v) for v in g.bounds]+[round(2*g.area/g.length,1)] for g in bloques],sep='\n')
