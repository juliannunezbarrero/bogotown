# Lista de parqueaderos por hacer: contornos de OpenStreetMap (ODbL) que hoy caen en el concreto
# por defecto del mapa. No toca los que ya tienen cajones hechos a mano ni los techados.
#
#   uv run --with shapely python source/parqueaderos/contornos.py osm.json cruce.json hechos.json
#
# osm.json es la respuesta de Overpass (amenity=parking); cruce.json, la parte de cada uno que es
# vía, andén, edificio, verde o concreto (raster de source/vacios); hechos.json, los cajones que ya
# existen. Conserva los lotes sin contorno de OSM ("hueco") y agrega los nuevos a lotes.json.
import json,math,os,sys
from shapely.geometry import Polygon,Point
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
# Centro y radio de cada zona, en metros del juego.
ZONAS={'Chicó, la 93 y la 85':(150,0,1300),'Salitre':(-3300,5900,1500)}
osm={e['id']:e for e in json.load(open(sys.argv[1]))['elements'] if e['type']=='way'}
cruce=json.load(open(sys.argv[2]));hechos=[Point(p) for p in json.load(open(sys.argv[3]))]
def xz(p):
    a=(p['lon']+74.0526848)*110954;b=(p['lat']-4.6771797)*110585;return round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)
f=RAIZ+'source/parqueaderos/lotes.json';lotes={l['id']:l for l in json.load(open(f))} if os.path.exists(f) else {};n=0
for c in cruce:
    zona=next((z for z,(x,y,r) in ZONAS.items() if math.hypot(c['x']-x,c['z']-y)<r),None)
    if not zona or c['clases'][8]+c['clases'][7]<.45 or c['area']<160:continue
    g=Polygon([xz(p) for p in osm[c['id']]['geometry']]).buffer(0);k='osm.%d'%c['id']
    if k in lotes:lotes[k]['zona']=zona;continue
    if any(g.contains(p) for p in hechos):continue
    g=max(getattr(g,'geoms',[g]),key=lambda q:q.area);l={'id':k,'zona':zona,'contorno':[list(p) for p in g.exterior.coords[:-1]]}
    if c.get('nombre'):l['nombre']=c['nombre']
    lotes[k]=l;n+=1
for l in lotes.values():l.setdefault('zona','Chicó, la 93 y la 85')
json.dump(sorted(lotes.values(),key=lambda l:(l['zona'],l['id'])),open(f,'w'),ensure_ascii=False,indent=1)
print('nuevos',n,'total',len(lotes),{z:sum(l['zona']==z for l in lotes.values()) for z in ZONAS})
