"""Build from the district's open data. Run with python source/map.py <cache>.
Requires shapely, numpy, Pillow, scipy and requests. Output x,z in metres.
Origin: OSM crossing Cra 16 / Calle 93. Grid north rotated 27.25° east."""
from pathlib import Path
import sys, json,math,xml.etree.ElementTree as ET
import requests
from shapely.geometry import Polygon,box
from shapely import union_all
from shapely.geometry.polygon import orient
from collections import defaultdict
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
root=Path(sys.argv[1]);root.mkdir(exist_ok=True)
def get(name,url):
 path=root/name
 if not path.exists():
  resp=requests.get(url,timeout=100);resp.raise_for_status();path.write_bytes(resp.content)
 return path
def query(url,extent):return url+'/query?geometry='+extent+'&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&outSR=4326&f=geojson'
zones=json.loads(get('cat',query('https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/construccion/MapServer/0','-74.055,4.675,-74.049,4.682')).read_text())['features']
inventory=json.loads(get('arb2',query('https://geoportal.jbb.gov.co/agc/rest/services/IDECA/CensoArbol/FeatureServer/0','-74.05465,4.676,-74.0502,4.6806')).read_text())['features']
D=ET.parse(get('osm2','https://api.openstreetmap.org/api/0.6/map?bbox=-74.056,4.675,-74.048,4.682'))
def xy(lon,lat,*rest):
 a=(float(lon)+74.0526848)*110954;b=(float(lat)-4.6771797)*110585
 return (round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2))
def tags(w):return {i.get('k'):i.get('v') for i in w.findall('tag')}
nodes={n.get('id'):xy(n.get('lon'),n.get('lat')) for n in D.findall('node')}
roads=[]
for w in D.findall('way'):
 t=tags(w);id=t.get('name','')
 if id not in ['Carrera 16','Carrera 17','Calle 93','Calle 93B','Calle 93A','Avenida Carrera 15','Carrera 16 Bis']:continue
 pts=[nodes[n.get('ref')] for n in w.findall('nd')]
 if any(-205<x<200 and -315<z<83 for x,z in pts):roads.append([id,pts])
Path('dist/vias.json').write_text(json.dumps(roads))
region=box(-231,-364,231,123)
parcels=defaultdict(list)
for f in zones:
 h=f['properties']['CONNPISOS'] or 0
 if h<=0:continue
 ps=f['geometry']['coordinates']
 if f['geometry']['type']=='Polygon':ps=[ps]
 for poly in ps:
  p=Polygon([xy(*i) for i in poly[0]]).buffer(0)
  if p.is_empty or not p.intersects(region) or p.area<4:continue
  parcels[f['properties']['LOTECODIGO']].append((p,h))
buildings=[]
def polys(p):
 return [p] if p.geom_type=='Polygon' else [q for q in p.geoms if q.geom_type=='Polygon']
for id,L in parcels.items():
 for shape in polys(union_all([p for p,h in L]).buffer(.15).buffer(-.15)):
  if shape.area<24:continue
  parts=[(p,h) for p,h in L if p.intersection(shape).area>5]
  if not parts:continue
  prev=0
  for lev in sorted(set(h for p,h in parts)):
   if lev<max(h for p,h in parts) and sum(p.area for p,h in parts if h==lev)<.09*shape.area:continue
   shell=union_all([p for p,h in parts if h>=lev]).buffer(.2,join_style=2).buffer(-.2,join_style=2)
   for poly in polys(shell):
    if poly.area<22:continue
    p=orient(poly.simplify(.6))
    ring=[[round(x,2),round(z,2)] for x,z in p.exterior.coords[:-1]]
    if len(ring)>2:buildings.append([int(id[-6:]),prev,lev,ring])
   prev=lev
trees=[]
for i in inventory:
 x,z=xy(*i['geometry']['coordinates']);p=i['properties']
 if abs(x)>166 or z<-305 or z>62:continue
 trees.append([x,z,round(p['Altura_Total'] or 4,1),p['Nombre_Esp']])
Path('dist/barrio.json').write_text(json.dumps([buildings,trees],separators=(',',':')))
print(len(buildings),len(parcels),len(trees),len(roads))
# Multi-scale sky occlusion and contact darkening baked for the pedestrian surface.
im=Image.new('L',(1536,1536),0);d=ImageDraw.Draw(im)
for id,a,h,ring in sorted(buildings,key=lambda r:r[2]):
 d.polygon([(768+x*3,1110+z*3) for x,z in ring],fill=min(255,55+26*h))
oc=np.ones((1536,1536))
for size,amt in [(1.2,.55),(5,.43),(20,.47),(45,.34)]:
 oc-=amt*np.array(im.filter(ImageFilter.GaussianBlur(size)))/255
for x,z,h,n in trees:
 a,b=round(768+x*3),round(1110+z*3);r=round(h*2.5)
 if a-r<0 or b-r<0 or a+r>=1536 or b+r>=1536:continue
 j,k=np.ogrid[-r:r+1,-r:r+1]
 oc[b-r:b+r+1,a-r:a+r+1]*=1-.39*np.exp(-5*(j*j+k*k)/(r*r+.1))
Image.fromarray(np.uint8(np.clip(oc,.19,1)*255)).save('dist/ao.png')
