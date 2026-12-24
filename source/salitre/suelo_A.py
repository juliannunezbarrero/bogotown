"""Andenes, plazoletas, prados y patios de la zona A de Salitre (Gran Estación a la Carrera 50).
Escribe dist/salitreASuelo.js: triángulos por celda, en centímetros, más las zonas de andén y los árboles.
  uv run -q --with shapely,mapbox_earcut,numpy python -I source/salitre/suelo_A.py
Idempotente: lee las calles y prados de dist/ciudad/urbana y los contornos dibujados aquí a mano sobre la aérea
de Esri y las fotos de la calle (marzo de 2025). Los linderos son de OpenStreetMap (ODbL)."""
import gzip,json,math,os,random
import numpy as np,mapbox_earcut as earcut
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely import affinity
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
I,J=range(-15,-8),range(20,26)
celdas={}
for i in I:
 for j in J:
  f=f'{R}/dist/ciudad/urbana/{i}_{j}.bin'
  if os.path.exists(f):celdas[f'{i}_{j}']=json.loads(gzip.open(f).read())
m=lambda r:[(x/10,z/10) for x,z in r]
poli=lambda r:Polygon(r).buffer(0)
calzadas=unary_union([LineString(m(v[3])).buffer(v[0]/100,quad_segs=8) for d in celdas.values() for v in d[0] if len(v[3])>1])
prados=unary_union([poli(m(z[1])) for d in celdas.values() for z in d[2] if z[0] in(1,2) and len(z[1])>2])
casas={e[0]:poli(m(e[3])) for d in celdas.values() for e in d[1]}
edificios=unary_union(list(casas.values()))
def marco(x,z,a,b):
 L=math.hypot(a,b);c,s=a/L,b/L
 return lambda u,n:(x+u*c+n*s,z+u*s-n*c)
# Los mismos marcos de dist/granEstacion.js.
A=marco(-3465,5400,.8575,.5145);E=marco(-3441.2,5537.5,114.2,67);M=marco(-3382.1,5503.7,77.7,44.9)
rect=lambda f,a,b,c,d:poli([f(a,c),f(b,c),f(b,d),f(a,d)])
px=lambda ox,oz,l:Polygon([(ox+.3375*u,oz+.3375*v) for u,v in l])
este=lambda l:px(-3270,5480,l)
gob=lambda l:px(-2890,5610,l)
oeste=lambda l:px(-3950,5110,l)

# --- Gran Estación -------------------------------------------------------------------------------
alfiles=unary_union([rect(A,*q) for q in [(2,68,0,78),(34.7,46,78,81.6),(68,78.6,0,76),(78.6,122,1.2,81.8),(122,145,50,107),(100,133.8,10,50),(133.8,189,-1,107),(189,205.4,10,115),(114.5,205.4,107,174)]])
plaza=unary_union([rect(A,*q) for q in [(15.2,92.1,99.45,177),(70.3,102.77,89,110),(102.77,121.9,82,107),(102.77,114.4,107,110),(100,114.4,110,174)]])
jardinesGE=unary_union([rect(A,*q) for q in [(205.4,213.5,8,82),(205.4,213.5,107,160),(134,186,-11,-1)]])
entradaGE=rect(A,205.4,214,82,107);rampasGE=rect(A,101,133.4,-12,10)
patios=[Polygon([(-3474,5371),(-3466,5351),(-3452,5341),(-3441,5351),(-3463,5389),(-3470,5385)]),Polygon([(-3457,5425),(-3447,5411),(-3404,5437),(-3407,5452),(-3430,5440)])]
esfera=unary_union([rect(E,0,132.5,-49.7,0),poli([E(24,-49),*[E(66.5+42.5*t/5,-58.5-6.5*(1-(t/5)**2)) for t in range(-5,6)],E(109,-49)])])
torre=rect(M,0,89.7,-25.9,0)
# Jardín de Salitre +24 hacia la Carrera 60, con los abetos, y prado de atrás.
jardinTorre=unary_union([rect(M,91.5,113,-30,2),rect(M,30,88,-38,-27.5)])
jardinEsfera=unary_union([rect(E,133.8,137.2,-47,-34),rect(E,133.8,137.2,-14,-2)])
fuente=Point(-3467.9,5596.6).buffer(11.6)

# --- Linderos de OpenStreetMap ----------------------------------------------------------------------
navarra=Polygon([(-3458.7,5516.6),(-3501.4,5591.7),(-3615.4,5544.4),(-3547.6,5464.3)])
loteNavarra=Polygon([(-3548.6,5457.1),(-3454.3,5513.1),(-3434.9,5478.1),(-3434.2,5473.8),(-3436.5,5469.5),(-3502.3,5434.5),(-3509.5,5433),(-3516.9,5433.2),(-3523.7,5435.1),(-3529.5,5438.6)])
poniente=Polygon([(-3139.8,5722),(-3135,5724.9),(-3114.5,5694),(-3096.1,5662.6),(-3127,5645.3),(-3143.1,5635.9),(-3223.7,5588.4),(-3246,5625.9),(-3258.6,5670),(-3236.8,5711),(-3220.2,5720.1),(-3203.2,5690.6),(-3155.6,5717.7)]).buffer(0)
lumiere=Polygon([(-3172.7,5747.4),(-3220.2,5720.1),(-3203.2,5690.6),(-3155.6,5717.7),(-3159,5723.7)])
obelisco=Polygon([(-3137.8,5768),(-3076.3,5672.8),(-3030.9,5699.1),(-3007.2,5712.8),(-3064.2,5806.7)])
parque=Polygon([(-3061.2,5812.4),(-2986.5,5849),(-2932.4,5757.9),(-3001.9,5718.6)])
oriente=Polygon([(-2839.4,5812.7),(-2886.5,5891.5),(-2964.5,5849.9),(-2916.6,5769.3)])
loteOriente=Polygon([(-2835,5815),(-2882,5893.5),(-2806,5933),(-2757,5852)])
tribunales=Polygon([(-2688,5984.2),(-2646,5921.7),(-2706.7,5886.7),(-2734.5,5889),(-2768,5949),(-2699,5992)])
parqueadero=Polygon([(-2595.8,5998.5),(-2573.6,5964.3),(-2641.3,5925.2),(-2662.4,5961.8),(-2631.5,5978.9)])
dislicores=Polygon([(-2687,5990),(-2652,5971),(-2637,5997),(-2653,6017)])
crepes=Polygon([(-2650,6018),(-2634,5997),(-2598,5999),(-2604,6028),(-2611,6037)])
lote26=Polygon([(-2800.8,5568.6),(-2637,5661.6),(-2724.2,5813),(-2888,5720)])
gobernacion=Polygon([(-2687.1,5833.6),(-2600.5,5683.9),(-2580.7,5695),(-2547.2,5713.9),(-2538.6,5718.7),(-2499.7,5740.5),(-2443.9,5772.2),(-2431.2,5780.2),(-2423.7,5795.5),(-2412.8,5887.5),(-2459.5,5967.1),(-2524,5927.4),(-2546.5,5917.8),(-2625.8,5869.1),(-2665.1,5846.2)])
privados=unary_union([navarra,loteNavarra,poniente,lumiere,obelisco,parque,oriente,loteOriente,tribunales,parqueadero,dislicores,crepes,lote26,gobernacion])

# --- Manzanas públicas: [clase del andén, puntos por donde se busca la manzana] -----------------------
# 1: franja de ladrillo contra el bordillo y adoquín gris; 2: losas de concreto con juntas de ladrillo.
tope=box(-3990,5000,-2390,6200)
manzanas=[g for g in tope.difference(calzadas).geoms if g.area>150]
def manzana(*q):
 s=[g for p in q for g in manzanas if g.contains(Point(p))]
 assert len(s)>=1,q
 return unary_union(s)
gris=manzana((-3336,5400),(-3400,5615),(-3380,5545),(-2700,5940),(-2560,6030))
placas=manzana((-3500,5500),(-3180,5660),(-3060,5740),(-2900,5830),(-2540,5830))
isletas=unary_union([g for g in manzanas if g.area<1500 and g.intersects(box(-3500,5380,-3280,5670)) and not g.intersects(gris) and not g.intersects(placas)])
lineas=[]
for d in celdas.values():
 for r in d[4]:
  r=m(r)
  for a,b in zip(r,r[1:]):
   l=math.dist(a,b)
   if l>1:lineas.append((a,(b[0]-a[0])/l,(b[1]-a[1])/l,l))
dentro=lambda g,d:g.buffer(-d,join_style=2)
# La franja de 2,57 m junto al bordillo ya la dibuja ciudad.js (andenPropio le da el acabado).
libre=lambda g:dentro(g,2.5)
noAdoquin=unary_union([prados,jardinesGE,plaza,alfiles,entradaGE,rampasGE,esfera,torre,jardinTorre,jardinEsfera,fuente,*patios])
franja26=box(-3990,4900,-2390,6200)
adoquin=libre(gris).difference(noAdoquin).difference(privados)
isla=isletas.buffer(-2.5,join_style=2).difference(prados)
# Hacia afuera de los linderos el andén de losas llega hasta 9 m del bordillo; más allá manda lo que ya había.
losas=libre(placas).difference(privados.buffer(.05)).difference(prados)
losas=losas.intersection(unary_union([navarra,loteNavarra,poniente,lumiere,obelisco,oriente,parque]).buffer(16).union(unary_union([gobernacion.exterior]).buffer(14)))
# Plazoleta de ladrillo del parque del obelisco, con los prados de la aérea por fuera.
ladrillo=este([(795,750),(860,765),(935,800),(912,870),(880,950),(850,962),(800,960),(782,998),(715,975),(640,950),(700,915),(745,868),(765,810)]).intersection(parque)
ladrillo=ladrillo.difference(unary_union([este([(805,805),(862,832),(850,846),(800,822)]),este([(700,850),(735,865),(705,935),(672,928)]),este([(770,812),(800,822),(780,866),(757,860)])]))
base=Point(-2997.3,5779.7)
# Interiores: prado, caminos de ladrillo y patios.
camino=lambda l,w:LineString(l).buffer(w/2,cap_style=2,join_style=1)
ovalo=affinity.rotate(affinity.scale(Point(-3172,5662).buffer(1,quad_segs=10),22,10),30.5)
caminos=unary_union([
 ovalo.difference(affinity.scale(ovalo,.86,.72)),camino([(-3222,5640),(-3196,5649),(-3172,5662),(-3148,5676),(-3141,5684)],2.2),camino([(-3211,5668),(-3208,5656),(-3192,5652)],1.8),
 camino([(-3143,5636),(-3139,5641),(-3131,5676),(-3146,5685)],5),
 camino([(-3498,5545),(-3516,5541),(-3538,5532),(-3560,5520),(-3566,5500)],3.2),camino([(-3538,5532),(-3534,5516)],2.6),camino([(-3516,5541),(-3514,5551)],2.6),camino([(-3560,5520),(-3576,5522)],2.6),
 este([(505,665),(585,682),(570,725),(500,700)]),este([(690,665),(765,690),(725,760),(655,705)]),
])
patiosAdoquin=oriente.buffer(-6)
# Gobernación: parqueadero y plaza de ladrillo; el resto es jardín.
ladrilloGob=unary_union([gob([(905,275),(1012,328),(960,430),(975,505),(850,690),(760,740),(632,655),(700,540)]),gob([(1040,340),(1078,362),(1062,430),(1090,440),(1070,520),(1210,590),(1290,650),(1220,760),(1150,850),(1140,905),(1060,885),(990,880),(860,820),(840,690),(960,520),(1015,520)]),gob([(1240,470),(1310,500),(1230,600),(1180,570)])]).intersection(gobernacion)
cancha=Polygon([(-2487.4,5947.6),(-2472.3,5939.9),(-2486.2,5912.7),(-2501.3,5920.4)])
frenteTribunales=Polygon([(-2734.5,5889),(-2768,5949),(-2699,5992),(-2688,5984.2),(-2646,5921.7),(-2706.7,5886.7)])
# El lote junto a Navarra es potrero con una franja de placas viejas.
placasViejas=oeste([(1320,985),(1370,972),(1500,1095),(1470,1112)])
prado=unary_union([navarra,loteNavarra.difference(placasViejas),poniente,obelisco,jardinTorre,jardinEsfera,dislicores,crepes]).difference(caminos)
prado=prado.union(oriente.difference(patiosAdoquin)).union(gobernacion.difference(ladrilloGob).difference(cancha))
prado=prado.difference(prados)
# tipo: 0 adoquín gris, 1 ladrillo, 2 losa de concreto, 3 pasto, 4 asfalto, 5 junta de ladrillo
capas={0:unary_union([adoquin,isla,patiosAdoquin,frenteTribunales.difference(prados),lumiere.difference(prados)]),
 1:unary_union([ladrillo,caminos.intersection(unary_union([navarra,poniente,obelisco])),ladrilloGob]),2:losas,3:prado,4:unary_union([*patios,parqueadero])}
usado=calzadas.buffer(2.4)
for t in (4,1,0,2,3):
 g=capas[t].difference(usado).buffer(0);capas[t]=g
 if t!=3:usado=usado.union(g)
 # Dentro de una casa el piso no se ve.
 capas[t]=capas[t].difference(edificios.difference(casas[2214843905]).buffer(-.6))
juntas=[]
for (x,z),u,v,l in lineas:
 if not capas[2].intersects(Point(x+u*l/2-v*3.2,z+v*l/2+u*3.2)):continue
 t0=x*u+z*v
 for k in range(math.ceil((t0+.3)/3),math.floor((t0+l-.3)/3)+1):
  s=k*3-t0;P=lambda s,w:(x+s*u-w*v,z+s*v+w*u)
  g=Polygon([P(s-.12,2.5),P(s+.12,2.5),P(s+.12,11),P(s-.12,11)]).intersection(capas[2])
  # Sólo el pedazo que arranca en la franja del bordillo.
  g=[q for q in getattr(g,'geoms',[g]) if q.area>.1 and q.distance(Point(P(s,2.5)))<.3]
  juntas+=g
capas[5]=unary_union(juntas)
paso={0:12,1:12,2:12,3:16,4:12,5:24}
def triangulos(g):
 for q in getattr(g,'geoms',[g]):
  if q.geom_type!='Polygon' or q.area<.04:continue
  an=[list(q.exterior.coords)[:-1]]+[list(r.coords)[:-1] for r in q.interiors]
  p=np.array([c for a in an for c in a],dtype=np.float64);fin=np.cumsum([len(a) for a in an]).astype(np.uint32)
  t=earcut.triangulate_float64(p-p[0],fin).reshape(-1,3)
  for a,b,c in t:
   A0,B0,C0=p[a],p[b],p[c];s=(B0[0]-A0[0])*(C0[1]-A0[1])-(B0[1]-A0[1])*(C0[0]-A0[0])
   if abs(s)<.01:continue
   # Cara hacia arriba: con z hacia el sur, el giro va al revés.
   yield (A0,C0,B0) if s>0 else (A0,B0,C0)
salida={};cuenta={}
for t,g in capas.items():
 g=g.simplify(.02 if t==5 else .1)
 for id in celdas:
  i,j=map(int,id.split('_'));X,Z=i*256-128,j*256-243
  c=g.intersection(box(X,Z,X+256,Z+256))
  if c.is_empty:continue
  l=[]
  p=paso[t]
  a0,b0,a1,b1=c.bounds
  for a in range(math.floor((a0-X)/p),math.ceil((a1-X)/p)):
   for b in range(math.floor((b0-Z)/p),math.ceil((b1-Z)/p)):
    q=c.intersection(box(X+a*p,Z+b*p,min(X+256,X+a*p+p),min(Z+256,Z+b*p+p)))
    if not q.is_empty:
     for tri in triangulos(q):l+=[round((k-o)*100) for v in tri for k,o in zip(v,(X,Z))]
  if l:salida.setdefault(id,{})[t]=l;cuenta[t]=cuenta.get(t,0)+len(l)//6
# Árboles de los jardines interiores, sin pisar caminos ni edificios. La densidad sale de contar copas en la aérea.
random.seed(8);arboles={}
nuevas=unary_union([poli([(-2585.2,5845.9),(-2599.6,5838.2),(-2570.8,5784.8),(-2556.4,5792.5)]),poli([(-2589.8,5878.7),(-2582.7,5859),(-2559.8,5867.4),(-2537.9,5879.8),(-2549.4,5901.7)])])
for g,n,tipo,(h0,h1) in [(navarra,26,3,(5,9)),(poniente,30,3,(4,8)),(obelisco,16,3,(4,7)),(oriente,14,3,(3.5,6)),(jardinTorre,9,1,(7,12)),(tribunales,10,3,(5,9)),(dislicores.union(crepes),8,3,(4,7)),(gobernacion.difference(ladrilloGob).difference(cancha.buffer(3)),70,3,(6,12))]:
 zona=g.buffer(-2.2).difference(unary_union([edificios,nuevas]).buffer(3.4)).difference(unary_union([capas[1],capas[4]]).buffer(1)).difference(calzadas.buffer(5));puestos=[]
 a,b,c,d=zona.bounds;q=0
 while len(puestos)<n and q<6000:
  q+=1;x,z=random.uniform(a,c),random.uniform(b,d)
  if zona.contains(Point(x,z)) and all(math.dist((x,z),o)>5.5 for o in puestos):
   puestos.append((x,z));id=f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
   arboles.setdefault(id,[]).append([round(x,1),round(z,1),round(random.uniform(h0,h1),1),tipo])
def anillos(g):return [[[round(x,1),round(z,1)] for x,z in q.simplify(.4).exterior.coords[:-1]] for q in getattr(g,'geoms',[g])]
bandas=[[1,r] for r in anillos(gris.buffer(.5).union(isletas.buffer(.5)))]+[[2,r] for r in anillos(placas.buffer(.5))]
def js(o):return json.dumps(o,separators=(',',':'))
texto='// Generado por source/salitre/suelo_A.py. No editar a mano.\n'
texto+='// Triángulos en centímetros desde la esquina de la celda, por tipo: 0 adoquín gris, 1 ladrillo, 2 losa, 3 pasto, 4 asfalto, 5 junta.\n'
texto+='export const suelos='+js({k:salida[k] for k in sorted(salida)})+'\n'
texto+='// Manzanas con andén propio: [acabado, contorno].\nexport const manzanas='+js(bandas)+'\n'
texto+='export const arboles='+js({k:arboles[k] for k in sorted(arboles)})+'\n'
open(f'{R}/dist/salitreASuelo.js','w').write(texto)
print('triángulos por tipo',cuenta,'áreas',{t:round(g.area) for t,g in capas.items()},'árboles',sum(map(len,arboles.values())),'KB',len(texto)//1024,'celdas',sorted(salida))
if os.environ.get('MAPA'):
 from shapely.geometry import mapping
 json.dump({'capas':{t:mapping(g) for t,g in capas.items()},'arboles':arboles},open(os.environ['MAPA'],'w'))
