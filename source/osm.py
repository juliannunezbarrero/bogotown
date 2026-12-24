"""Prepare a local OSM city extract. Usage: python source/osm.py path/to/Bogota.osm.pbf"""
import osmium,math,json,sys
from pathlib import Path
from collections import Counter
src=Path(sys.argv[1])
norte=sys.argv[2:3]==['--norte']
destino=Path(sys.argv[3]) if norte else src.parent
def xy(lon,lat):
 a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
 return (round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2))
def dentro(x,z):
 if norte:
  return (-8350<x<1750 and -4250<z<50 or 650<x<3910 and 2350<z<9950) and (x< -2710 or z< -2800 or z>2560)
 return abs(x)<3500 and abs(z+115)<3500
def local(t):
 return {k:v for k,v in t if k in ['name','highway','lanes','oneway','junction','access','landuse','leisure','amenity','building','building:levels','natural','waterway','bridge','tunnel','railway','aeroway','footway','surface','width','layer','bus','service','shop','tourism','office','place','public_transport','man_made','sport','height','barrier']}
ways=[];pts=[]
class Data(osmium.SimpleHandler):
 def node(self,n):
  l=n.location
  if norte:
   if not (4.55<l.lat<4.83 and -74.2<l.lon< -73.95):return
  elif not (4.63<l.lat<4.73 and -74.101<l.lon< -74.004):return
  if not (n.tags.get('name') or n.tags.get('natural')=='tree' or n.tags.get('highway') in ('traffic_signals','bus_stop')):return
  p=xy(l.lon,l.lat)
  if dentro(*p):pts.append([local(n.tags),p])
 def way(self,w):
  if len(w.nodes)<2:return
  n=w.nodes[0]
  if not n.location.valid():return
  if norte:
   if not (4.55<n.lat<4.83 and -74.2<n.lon< -73.95):return
  elif not (4.607<n.lat<4.75 and -74.134<n.lon< -73.97):return
  t=local(w.tags)
  if not t:return
  l=[xy(n.lon,n.lat) for n in w.nodes if n.location.valid()]
  if any(dentro(*p) for p in l):ways.append([t,l])
Data().apply_file(str(src),locations=True,idx='flex_mem')
(destino/'osm.json').write_text(json.dumps([ways,pts],ensure_ascii=False,separators=(',',':')))
print(len(ways),len(pts))
print(Counter(t['highway'] for t,p in ways if 'highway'in t))
print(Counter(t['building'] for t,p in ways if 'building'in t).most_common(12))
