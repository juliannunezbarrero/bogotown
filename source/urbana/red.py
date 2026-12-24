"""Extraer vías, senderos, dotaciones y láminas de agua del PBF de Colombia."""
from base import *
import osmium as o,pickle
from collections import defaultdict
keys='highway name lanes oneway junction access landuse natural leisure service footway waterway amenity aeroway place bridge tunnel railway'.split()
def zona(n):
    return n.location.valid() and 4.39<n.lat<4.89 and -74.32<n.lon<-73.95
def extraer():
    archivo=str(cache/'colombia.osm.pbf')
    fp=o.FileProcessor(archivo,o.osm.NODE|o.osm.WAY).with_locations('flex_mem').with_filter(o.filter.KeyFilter('highway','landuse','natural','leisure','waterway','aeroway','place','railway'))
    for w in fp:
        if w.is_node():
            if zona(w) and (w.tags.get('highway') in ('bus_stop','traffic_signals') or w.tags.get('natural')=='tree' or w.tags.get('place') in ('suburb','neighbourhood','quarter')):
                yield ({k:v for k,v in w.tags if k in keys},[xy(w.lon,w.lat)])
        elif len(w.nodes)>1 and zona(w.nodes[0]):
            t={k:v for k,v in w.tags if k in keys}
            if not t:continue
            t['@id']=f'w{w.id}'
            r=[xy(n.lon,n.lat) for n in w.nodes if n.location.valid()]
            if len(r)>=2:yield (t,r)
    # Humedales, bosques y parques grandes suelen ser relaciones multipolígono, no vías cerradas.
    fp=o.FileProcessor(archivo).with_areas(o.filter.TagFilter(('type','multipolygon'))).with_filter(o.filter.KeyFilter('landuse','natural','leisure','waterway','place'))
    for a in fp:
        if not a.is_area() or a.from_way():continue
        t={k:v for k,v in a.tags if k in keys and k not in ('highway','railway')}
        t['@id']=f'r{a.orig_id()}'
        for ext in a.outer_rings():
            if any(zona(n) for n in ext):
                yield (t,[xy(n.lon,n.lat) for n in ext],*([xy(n.lon,n.lat) for n in h] for h in a.inner_rings(ext)))
n=nuevas()
bloques=defaultdict(list)
def repartir(t,r,*huecos):
    if len(r)==1:
        k=celda(*r[0])
        if k in n:bloques[k].append((t,r))
        return
    X,Z=zip(*r)
    i,j=celda(min(X)-15,min(Z)-15);u,v=celda(max(X)+15,max(Z)+15)
    largo=(u-i+1)*(v-j+1)>12
    if largo:
        p=sh.LineString(r) if r[0]!=r[-1] or len(r)<4 else sh.Polygon(r)
        sh.prepare(p)
    for x in range(i,u+1):
        for z in range(j,v+1):
            if (x,z) in n and (not largo or p.intersects(caja(x,z,15))):bloques[x,z].append((t,r,*huecos))
path=cache/'red';path.mkdir(exist_ok=True)
for idx,area in enumerate(extraer()):
    repartir(*area)
    if idx%50000==0:print(idx,len(bloques),flush=True)
for k,items in bloques.items():(path/(nombre(*k)+'.pkl')).write_bytes(pickle.dumps(items))
print('Red',len(bloques),idx)
