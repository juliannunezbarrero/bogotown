"""Rebuild the extended Chicó district from UAECD Construcción. Requires Shapely >=2.1 and curl.
Usage: python3 source/predios.py path/to/cache. The output predios.json uses the same
local metric axes as map.py. Each page contains up to 2,000 construction volumes.
Source: Unidad Administrativa Especial de Catastro Distrital, Construcción.
https://datosabiertos.bogota.gov.co/dataset/construccion (CC BY 4.0).
The emitted roof level is the area-weighted 75th percentile per connected
footprint. This representation simplifies roof setbacks and interior courts.
"""
from pathlib import Path
import concurrent.futures as cf
import json,sys,time,subprocess,urllib.parse,gzip
root=Path(sys.argv[1]);cache=root/'catastro';cache.mkdir(exist_ok=True,parents=True)
base='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/construccion/MapServer/0/query?'
xmin,xmax,zmin,zmax=map(int,sys.argv[2:6]) if len(sys.argv)==6 else (-3050,3050,-3170,2940)
def ll(x,z):
 d=.889**2+.4579**2
 return [round(-74.0526848+(.889*x-.4579*z)/(d*110954),8),round(4.6771797+(-.4579*x-.889*z)/(d*110585),8)]
def xy(lon,lat,*_):
 a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
 return (round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2))
polygon=[ll(x,z) for x,z in [(xmin,zmin),(xmax,zmin),(xmax,zmax),(xmin,zmax),(xmin,zmin)]]
extent=dict(geometry=json.dumps({'rings':[polygon],'spatialReference':{'wkid':4326}},separators=(',',':')),geometryType='esriGeometryPolygon',inSR=4326,spatialRel='esriSpatialRelIntersects',where='CONNPISOS > 0')
geometry=dict(outFields='OBJECTID,LOTECODIGO,CONNPISOS',outSR=4326,geometryPrecision=7,returnGeometry='true',f='geojson')
def request(name,fields,key):
 path=cache/(name+'.json.gz')
 if path.exists():return json.loads(gzip.decompress(path.read_bytes()))
 url=base+urllib.parse.urlencode(fields,safe=',')
 for i in range(4):
  r=subprocess.run(['curl','-sfLS','--compressed','--connect-timeout','20','--max-time','150',url],capture_output=True)
  try:
   if r.returncode:raise OSError(r.stderr[:230])
   d=json.loads(r.stdout)
   if key not in d:raise ValueError(r.stdout[:230])
   tmp=path.with_suffix('.part')
   tmp.write_bytes(gzip.compress(r.stdout,compresslevel=3,mtime=0));tmp.replace(path)
   print(name,len(d[key]),len(r.stdout),'bytes',flush=True)
   return d
  except (OSError,ValueError) as e:
   print('retry',name,str(e)[:240],flush=True);time.sleep(min(18,1.8*3**i))
 raise RuntimeError(name)
def page(i):
 return request(f'page{i:04}',dict(**extent,**geometry,orderByFields='OBJECTID ASC',resultOffset=i*2000,resultRecordCount=2000),'features')['features']
def ids():
 return sorted(request('ids',dict(**extent,returnIdsOnly='true',f='json'),'objectIds')['objectIds'])
def get():
 # El servidor pagina sobre la caja envolvente antes de intersectar el polígono.
 west,south=map(min,zip(*polygon));east,north=map(max,zip(*polygon))
 env=dict(geometry=','.join(map(str,[west,south,east,north])),geometryType="esriGeometryEnvelope",inSR=4326,spatialRel="esriSpatialRelIntersects",where="CONNPISOS>0",returnCountOnly="true",f="json")
 countfile=cache/'env_count'
 if not countfile.exists():
  result=subprocess.check_output(['curl','-sfLS','--compressed','--retry','2','--max-time','150',base+urllib.parse.urlencode(env,safe=',')])
  if not json.loads(result).get("count"):raise RuntimeError("No envelope count returned")
  countfile.write_bytes(result)
 count=json.loads(countfile.read_bytes())['count']
 expected=set(ids())
 pages=(count+1999)//2000
 print('Coverage',polygon,len(expected),'volumes,',pages,'pages',flush=True)
 with cf.ThreadPoolExecutor(max_workers=4) as pool:
  pending=[pool.submit(page,i) for i in range(pages) if not (cache/f'page{i:04}.json.gz').exists()]
  for f in cf.as_completed(pending):f.result()
 return expected,pages
def features(expected,pages):
 seen=set()
 for i in range(pages):
  for f in page(i):
   ident=f['properties']['OBJECTID']
   if ident in seen or ident not in expected:continue
   seen.add(ident);yield f
 # Handle any omitted records with small direct lookups.
 missing=sorted(expected-seen)
 if missing:print('Omitted by spatial page filter:',len(missing))
 for i in range(0,len(missing),110):
  chunk=missing[i:i+110]
  result=request('repair-'+str(chunk[0]),dict(**geometry,objectIds=','.join(map(str,chunk))),'features')
  for f in result['features']:
   ident=f['properties']['OBJECTID']
   if ident not in seen and ident in expected:
    seen.add(ident);yield f
 if expected!=seen:raise RuntimeError('Incomplete data: '+str(len(expected-seen))+' missing')
 print('Verified',len(seen),'unique volumes',flush=True)
def build(expected,pages):
 from collections import defaultdict,Counter
 from shapely.geometry import Polygon,box
 from shapely import union_all,orient_polygons,make_valid,set_precision
 parcels=defaultdict(list)
 def components(a):
  if a.is_empty:return
  if a.geom_type=='Polygon':yield a
  elif hasattr(a,'geoms'):
   for g in a.geoms:yield from components(g)
 region=box(xmin,zmin,xmax,zmax)
 for f in features(expected,pages):
  q=f['properties'];geo=f.get('geometry')
  if not geo:continue
  polys=geo['coordinates']
  if geo['type']=='Polygon':polys=[polys]
  lote=q['LOTECODIGO'] or ('id'+str(q['OBJECTID']))
  for shape in polys:
   if not shape or len(shape[0])<3:continue
   geom=Polygon([xy(*p) for p in shape[0]],[[xy(*p) for p in hole] for hole in shape[1:]])
   if not geom.is_valid:geom=make_valid(geom)
   for component in components(geom):
    if component.area>1 and component.intersects(region):
     parcels[lote].append((component,q['CONNPISOS']))
 print(len(parcels),'lots',flush=True)
 result=[]
 for j,(lote,pieces) in enumerate(sorted(parcels.items())):
  if len(pieces)==1:footprint=pieces[0][0]
  else:
   # Snap 5 cm cadastral seams to avoid spurious slivers between volumes.
   footprint=union_all([shape for shape,h in pieces],grid_size=.05)
   if footprint.geom_type!='Polygon':
    footprint=footprint.buffer(.09,join_style='mitre').buffer(-.09,join_style='mitre')
  for piece in components(footprint):
   if piece.area<18:continue
   if len(pieces)==1:h=pieces[0][1]
   else:
    # Height at the area-weighted 75th percentile. Roof service rooms and
    # small annexes should not determine the full-building height.
    by_floor=Counter()
    for shape,floors in pieces:
     if footprint.geom_type=='Polygon':a=shape.area
     elif shape.intersects(piece):a=shape.intersection(piece).area
     else:continue
     if a>0:by_floor[floors]+=a
    if not by_floor:continue
    target=sum(by_floor.values())*.25
    for h,a in sorted(by_floor.items(),reverse=True):
     target-=a
     if target<=0:break
   poly=orient_polygons(piece.simplify(.55,preserve_topology=True))
   if poly.is_empty or poly.area<16:continue
   ring=[[round(x,2),round(z,2)] for x,z in poly.exterior.coords[:-1]]
   if len(ring)<3:continue
   # Rounding can merge a pair of nearby corners and invalidate a ring.
   # Rebuild after quantization, split self-touching shapes and omit slivers.
   shell=Polygon(ring)
   if not shell.is_valid:shell=make_valid(shell)
   for part in components(set_precision(shell,.01)):
    if part.area<18:continue
    valid=orient_polygons(Polygon(part.exterior))
    if not valid.is_valid:continue
    ring=[[round(x,2),round(z,2)] for x,z in valid.exterior.coords[:-1]]
    result.append([lote,h,ring])
  if j and j%10000==0:print('processed',j,'lots')
 print(len(result),'building shells',flush=True)
 path=root/'predios.json'
 temp=path.with_suffix('.tmp')
 temp.write_text(json.dumps(result,separators=(',',':')))
 temp.replace(path)
 print('saved',str(path),path.stat().st_size,flush=True)
if __name__=='__main__':
 build(*get())
