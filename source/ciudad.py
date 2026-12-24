"""Distribución estática de Bogotá por celdas de 256 m.
Usa osm.py, predios.py y relieve.py. Unidades métricas. Los topónimos salen del extracto OSM.
"""
import math,sys,json,random,gzip,zlib,os
from pathlib import Path
from collections import Counter,defaultdict
from shapely.geometry import Polygon,LineString,Point,box,shape
from shapely.geometry.polygon import orient
from shapely import STRtree,union_all
import numpy as np
src=Path(sys.argv[1]);dist=Path(__file__).resolve().parents[1]/'dist'
dst=dist/'ciudad';dst.mkdir(exist_ok=True)
W,sites=json.loads((src/'osm.json').read_text())
R=256;K=11;D=R*(K+.5);Z=-115
mundo=box(-D,-D+Z,D,D+Z)
jugable=box(-2900,-3015,2900,2785)
interior=box(-96,-236,102,6)
centro=box(-120,-245,130,21)
borde=box(-110,-238,105,8)
extension='--norte' in sys.argv
if extension:
 # Generar sólo celdas completas adyacentes al mapa de 23 por 23.
 from norte.extension import celdas
 nuevas=celdas(W)
 K=40;D=R*(K+.5)
 mundo=union_all([box(i*R-128,j*R+Z-128,i*R+128,j*R+Z+128) for i,j in nuevas])
 jugable=mundo.buffer(-6,join_style='mitre')
bloques=defaultdict(lambda:[[],[],[],[],[],[]])
def idx(x,z):return (math.floor((x+128)/R),math.floor((z-Z+128)/R))
def tile(x,z):
 i,j=idx(x,z);return bloques[min(K,max(-K,i)),min(K,max(-K,j))]
def partes(t,n):
 if not t.is_empty:
  if t.geom_type==n:yield t
  elif hasattr(t,'geoms'):
   for z in t.geoms:yield from partes(z,n)
def split(geo,typ):
 if geo.is_empty:return
 l,u,r,d=geo.bounds
 a,c=idx(l,u);b,e=idx(r,d)
 for i in range(max(a,-K),min(K,b)+1):
  for j in range(max(c,-K),min(K,e)+1):
   x=i*R;z=j*R+Z
   g=geo if a==b and c==e else geo.intersection(box(x-128,z-128,x+128,z+128))
   for part in partes(g,typ):yield bloques[i,j],part
def compact(coords,ring=False):
 r=[]
 for x,z in coords:
  pair=[round(x*10),round(z*10)]
  if not r or pair!=r[-1]:r.append(pair)
 if ring and len(r)>2 and r[0]==r[-1]:r.pop()
 return r
def path(l):
 return [[round(x,1),round(z,1)] for x,z in l.coords]
def write(name,o):
 d=gzip.compress(json.dumps(o,separators=(',',':'),ensure_ascii=False).encode(),compresslevel=9,mtime=0)
 (dst/name).write_bytes(d);return len(d)
vias=[];Zonas=[];OSMed=[];etiquetas=[];anchos=[];clases=[];nombres=[];sentido=[]
islas=[];lagos=[];sendas=[];arboles=[];nodos=Counter()
for t,r in W:
 if len(r)<2:continue
 l=LineString(r)
 if not l.intersects(mundo):continue
 h=t.get('highway');n=t.get('name','')
 if h:
  key=h.replace('_link','')
  if key in ['secondary','tertiary','residential','trunk','primary','unclassified','living_street','service','busway']:
   if key=='service' and (t.get('service') in ('driveway','parking_aisle','drive-through') or t.get('access') in ('private','no','customers') or not n and (l.length<75 or l.intersects(centro))):continue
   if t.get('access') in ['no','private']:continue
   if not n and l.within(centro):continue
   cat={'service':0,'trunk':3,'primary':2,'secondary':1,'tertiary':1}.get(key,0)
   lanes=t.get('lanes','')
   lanes=min(6,int(lanes)) if lanes.isdigit() else [2,2,3,3][cat]
   if 'link' in h and 'lanes' not in t:lanes=1
   ancho=max(2.38,min(10.6,lanes*1.58+.44))
   if key=='service':ancho=2.2
   if l.distance(Point(0,-115))<210:
    ancho={'Carrera 16':3.53,'Carrera 17':3.66,'Avenida Carrera 15':5.54,'Calle 93':3.84,'Calle 93B':3.84,'Calle 93A':3.65}.get(n,ancho)
   via=n or ('Conector' if 'link' in h else 'Vía de servicio' if key=='service' else 'Vía local')
   g=l.simplify(.45)
   if g.length<.15:continue
   vias.append(g);anchos.append(ancho);clases.append(cat);nombres.append(via);sentido.append(1 if t.get("oneway") in ("yes","true","1") or t.get("junction") in ("roundabout","circular") else 0)
   nodos[tuple(r[0])]+=1;nodos[tuple(r[-1])]+=1
  elif h in ('footway','steps','path','pedestrian','cycleway','track') and not t.get('footway')=='crossing' and not t.get('access')=='private' and not l.intersects(interior):
   if l.length>8:sendas.append((l.simplify(.66),{'cycleway':7,'track':6,'pedestrian':8}.get(h,6)))
  continue
 if t.get('waterway') in ['stream','river','canal','ditch']:sendas.append((l.simplify(.9),9 if t['waterway']!='river' else 10))
 if len(r)<4 or r[0]!=r[-1]:continue
 p=Polygon(r)
 if not p.is_valid:p=p.buffer(0)
 if p.area<8:continue
 if t.get('building') and t['building'] not in ('roof','no','construction'):
  OSMed.append(p);etiquetas.append(t)
  continue
 tipo=0
 if t.get('leisure') in ['park','garden','playground','recreation_ground','nature_reserve','dog_park','golf_course'] or t.get('landuse') in ('grass','recreation_ground','meadow','village_green','cemetery') or t.get('natural') in ('grassland','scrub'):tipo=1
 if t.get('natural')=='wood' or t.get('landuse')=='forest':tipo=2
 if t.get('natural')=='water' or t.get('waterway')=='riverbank' or t.get('landuse') in ('reservoir','basin'):tipo=3
 if t.get('leisure') in ('pitch','stadium','track'):tipo=4
 if t.get('place')=='square' or t.get('amenity')=='marketplace':tipo=5
 if tipo:
  for poly in partes(p.intersection(mundo),'Polygon'):
   if poly.area>16:Zonas.append((tipo,poly.simplify(.69)))
print('Ejes, senderos y zonas',len(vias),len(sendas),len(Zonas))
rv=STRtree(vias);ro=STRtree(OSMed)
aceras=union_all([v.buffer(w,quad_segs=3) for v,w in zip(vias,anchos)]).simplify(.16)
print('Unión de calzadas',round(aceras.area))
# No se reproducen los segmentos del circuito central que tienen geometría a medida.
via93a=box(94,-142.55,176,-134.65)
special=union_all([box(-97,-235,102,6),via93a,box(-41,0,-33,18)])
V=[];G=[];L=[]
for h,(v,n,w,k) in enumerate(zip(vias,nombres,anchos,clases)):
 for l in partes(v.intersection(jugable),'LineString'):
  if l.length>.3:V.append([k,n,[[round(x),round(z)] for x,z in l.simplify(1.3).coords]])
 for t,g in split(v,'LineString'):
  p=compact(g.coords)
  if len(p)>=2:t[0].append([round(w*100),k,n,p,sentido[h]])
# Bordillos recortados sobre el perímetro de la unión, sin cierres en los cruces.
for poly in partes(aceras,'Polygon'):
 for loop in [poly.exterior,*poly.interiors]:
  geo=LineString(loop.coords)
  if geo.intersects(special):geo=geo.difference(special)
  for t,g in split(geo,'LineString'):
   if g.length<.21:continue
   p=compact(g.coords)
   if len(p)>1:t[4].append(p)
for l,k in sendas:
 for t,g in split(l,'LineString'):
  if g.length<.5:continue
  p=compact(g.coords)
  if len(p)>=2:t[2].append([k,p])
for k,geo in Zonas:
 if geo.area>340:
  for p in partes(geo.intersection(jugable),'Polygon'):
   if p.area>220:G.append([k,[[round(x),round(z)] for x,z in p.simplify(2).exterior.coords][:-1]])
 for t,g in split(geo,'Polygon'):
  if g.area<12:continue
  p=compact(g.exterior.coords,True)
  if len(p)>2:t[2].append([k,p])
# Anclas de orientación. Coordenadas aproximadas que se proyectan a un eje verificado del extracto.
destinos=[('Chicó',0,-140),('Parque de la 93',393,-168),('Parque El Virrey',75,432),('Museo del Chicó',1010,-76),('Zona T',468,986),('Unilago',32,1410),('Quinta Camacho',466,2520),('Usaquén',1200,-2880),('Santa Ana',1140,-2240),('San Patricio',-640,-1880),('Córdoba',-2520,-2370),('Alcázares',-900,2250),('José Joaquín Vargas',-2740,2260),('Quebrada La Vieja',1320,2370)]
for nombre,x,z in destinos:
 p=Point(x,z);opt=[]
 for k in rv.query(p.buffer(172)):
  if clases[k]>1 or nombres[k]=='Vía de servicio':continue
  r=vias[k];d=r.project(p)
  if r.length<10:continue
  q=r.interpolate(max(4,min(d,r.length-4)))
  if not q.within(jugable):continue
  opt.append((p.distance(q)+10*clases[k]+(26 if nombres[k] in ['Vía local','Conector'] else 0),k,q))
 if opt:
  _,k,q=min(opt,key=lambda j:j[0]);v=vias[k];d=v.project(q)
  a=v.interpolate(d-2);b=v.interpolate(d+2)
  yaw=math.atan2(b.x-a.x,a.y-b.y)
  if nombre=='Chicó':L.append(['Chicó','Carrera 16',5.45,-140.25,-1.45,.13])
  else:L.append([nombre,nombres[k],round(q.x,1),round(q.y,1),round(yaw,3),.078])
if extension:
 write('atlasNorte.bin',[V,G,[]])
else:print('Atlas',write('atlas.bin',[V,G,L]),L)
(src/'paradas.json').write_text(json.dumps(L,ensure_ascii=False))
print('Preparación de edificios')
if not (src/'predios.json').exists():raise SystemExit('pendiente catastro')
raw=json.load(open(src/'predios.json'))
core=json.load(open(dist/'barrio.json'))[0]
# Oficinas enfrente de Centro 93 incluidas en el mismo conjunto de reservas.
frentes_93a={16001,16002,19008,19009}
huellas_93a=union_all([Polygon(r) for i,l,h,r in core if i in frentes_93a])
central=set(i for i,l,h,r in core if i in frentes_93a or Polygon(r).intersects(centro))
if not extension:(dst/'nucleo.json').write_text(json.dumps(sorted(central)))
buildings=[];seeds=[];fall=0;reparados=0
reservados_93a=[]
for rec in raw:
 lote,n,r=rec
 p=Polygon(r)
 if p.is_empty or not p.is_valid or not p.intersects(mundo):continue
 if p.intersects(centro.buffer(74)) and int(lote[-6:]) in central:
  if int(lote[-6:]) in frentes_93a:reservados_93a.append(p)
  continue
 if p.within(interior):continue
 if p.area<20:continue
 buildings.append(p);seeds.append((lote,n))
rb=STRtree(buildings)
# Solo suplir huecos donde no existe construcción distrital.
for t,p in zip(etiquetas,OSMed):
 if p.area<45 or p.intersects(centro) or not p.within(mundo):continue
 # La fachada de la 93A se construye con las huellas de Catastro del núcleo.
 if huellas_93a.covers(p.representative_point()):continue
 if len(rb.query(p,predicate='intersects')):continue
 fl=t.get('building:levels','2')
 try:n=int(float(fl))
 except:n=2
 if not 1<=n<=55:n=2
 for g in partes(p,'Polygon'):
  if g.area<45:continue
  buildings.append(g);seeds.append(('osm',n));fall+=1
rb=STRtree(buildings)
from shapely.prepared import prep
calle=prep(aceras)
def perfil(t,n,x,z,area,key,major):
 uso=t.get('building','')
 if uso in ('college','school','hospital','university','kindergarten','public') or t.get('amenity') in ('school','college','university','hospital','clinic'):return 4
 if uso in ('church','cathedral','chapel','temple','museum','stadium') or t.get('tourism')=='museum':return 7
 if uso in ('industrial','warehouse','hangar','factory','garages') or (area>1500 and n<4 and x< -1550):return 6
 if uso in ('office','commercial','hotel') or t.get('office') or (n>7 and major and key%7<5):return 2
 if uso in ('retail','supermarket','mall') or 'shop'in t or (major and n<=4 and key%5<3):return 3
 if n<=2:return 5
 return 1 if n>=5 else 0
for id0,(p,(lote,n)) in enumerate(zip(buildings,seeds)):
 x,z=p.centroid.coords[0]
 if not (-D<=x<=D and -D+Z<=z<=D+Z):continue
 seed=zlib.crc32((lote+str(round(x,1))+'/'+str(round(z,1))).encode())&0x7fffffff
 near=rv.query(p.buffer(32,quad_segs=2))
 local=[(vias[j],anchos[j],clases[j]) for j in near]
 # El eje de una vía no puede quedar obstruido por un voladizo o un desfase entre fuentes.
 if calle.intersects(p):
  q=p.difference(aceras)
  if q.is_empty or q.area<21:continue
  p=max(partes(q,'Polygon'),key=lambda g:g.area,default=None)
  if p is None or p.area<19:continue
  reparados+=1
 p=orient(p.simplify(.47))
 coords=list(p.exterior.coords)
 if len(coords)<4:continue
 t={}
 for j in ro.query(p.representative_point(),predicate='within'):
  t=etiquetas[j];break
 frente=[];major=False
 for i,((x0,z0),(x1,z1)) in enumerate(zip(coords,coords[1:])):
  dx=x1-x0;dz=z1-z0;l=math.hypot(dx,dz)
  if l<3.4:continue
  px=(x0+x1)/2;pz=(z0+z1)/2
  ray=LineString([(px,pz),(px+dz/l*33,pz-dx/l*33)])
  for line,w,c in local:
   if not line.intersects(ray):continue
   if c:major=True
   frente.append(i);break
 r=compact(coords,True)
 if len(r)<3:continue
 tile(x,z)[1].append([seed,int(max(1,min(65,n))),perfil(t,n,x,z,p.area,seed,major),r,frente])
print('Edificios',len(buildings),fall,reparados,flush=True)
# Las copas conservan el descarte contra los edificios delegados al núcleo.
rb=STRtree(buildings+reservados_93a)
rng=random.Random(2647);locales=set()
arb=0
def addTree(x,z,h,kind,real=False):
 global arb
 if not (-D<x<D and -D+Z<z<D+Z) or (-126<x<133 and -264<z<29):return
 p=Point(x,z);key=(int(x/4),int(z/4))
 if key in locales or calle.contains(p) or len(rb.query(p,predicate='within')):return
 locales.add(key);tile(x,z)[3].append([round(x*10),round(z*10),round(h),kind]);arb+=int(real)
for t,(x,z) in sites:
 if t.get('natural')=='tree':addTree(x,z,rng.uniform(5,10.5),rng.randrange(3),True)
 if t.get('highway') in ['traffic_signals','bus_stop'] and not centro.contains(Point(x,z)):
  tile(x,z)[5].append([1 if t['highway']=='traffic_signals' else 2,round(x*10),round(z*10)])
for n,(line,w,c) in enumerate(zip(vias,anchos,clases)):
 if line.within(centro):continue
 for k in [1,-1]:
  d=rng.uniform(6,22)
  while d<line.length-5:
   a=line.interpolate(d-1);b=line.interpolate(d+1);q=line.interpolate(d)
   l=max(.1,a.distance(b));off=(w+1.1+rng.uniform(0,.77))*k
   x=q.x+(b.y-a.y)/l*off;z=q.y-(b.x-a.x)/l*off
   if rng.random()<.78:addTree(x,z,rng.uniform(4.8,10.6),rng.randrange(3))
   d+=rng.uniform(12,25)
for tipo,p in Zonas:
 if tipo not in (1,2) or p.area<160:continue
 a,b,c,d=p.bounds
 for _ in range(min(13000,int(p.area/(94 if tipo==1 else 132)))):
  x=rng.uniform(a,c);z=rng.uniform(b,d)
  if p.contains(Point(x,z)):addTree(x,z,rng.uniform(6,14),rng.randrange(3))
print('Arbolado directo OSM',arb)
sizes=[]
if extension:
 from norte.extension import guardar
 sizes=guardar(nuevas,bloques,write,dst)
else:
 for i in range(-K,K+1):
  for j in range(-K,K+1):
   sizes.append(write(f'{i}_{j}.bin',bloques[i,j]))
print('Totales',np.sum([[len(q) for q in d[:6]] for d in bloques.values()],axis=0),sum(sizes),max(sizes))

