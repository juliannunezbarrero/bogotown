import json,math,subprocess,concurrent.futures as cf,urllib.parse as up
from pathlib import Path
def xy(lon,lat):
 a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
 return (.889*a-.4579*b,-.4579*a-.889*b)
def ll(x,z):return [-74.0526848+(.889*x-.4579*z)/110954,4.6771797+(-.4579*x-.889*z)/110585]
def get(u,f):
 if not Path(f).exists():subprocess.run(['curl','-sfSL','--max-time','120','--retry','2',u,'-o',f])
 if Path(f).exists():print(f,Path(f).stat().st_size,flush=True)
corners=[ll(x,z) for x,z in [(-2900,-3015),(-2900,2785),(2900,2785),(2900,-3015),(-2900,-3015)]]
def manzanas():
 base='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/manzana/MapServer/0/query?'
 p=dict(geometry=json.dumps({'rings':[corners]},separators=(',',':')),geometryType='esriGeometryPolygon',inSR=4326,spatialRel='esriSpatialRelIntersects',outFields='MANCODIGO,OBJECTID',outSR=4326,f='geojson',orderByFields='OBJECTID ASC')
 for i in range(5):
  p.update(resultRecordCount=1500,resultOffset=1500*i)
  fname='blocks'+str(i)+'.json'
  get(base+up.urlencode(p),fname)
  j=json.load(open(fname))
  print(len(j['features']), j.get('properties'))
  if not j.get('properties',{}).get('exceededTransferLimit'):break
if __name__=='__main__':manzanas()
