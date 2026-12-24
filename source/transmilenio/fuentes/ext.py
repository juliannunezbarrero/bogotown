import osmium,json,sys
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))))
out={'busway':[],'plat':[],'stop':[],'peat':[],'est':[],'torn':[]}
def xy(lon,lat):
    a=(lon+74.0526848)*110954; b=(lat-4.6771797)*110585
    return round(.889*a-.4579*b,2), round(-.4579*a-.889*b,2)
class H(osmium.SimpleHandler):
    def node(s,n):
        t=n.tags
        if t.get('public_transport') in('stop_position','station','platform') or t.get('amenity')=='bus_station' or t.get('highway')=='elevator':
            out['stop'].append([n.id,dict(t),*xy(n.location.lon,n.location.lat)])
        if t.get('barrier')=='turnstile' or t.get('highway')=='crossing' and False: out['torn'].append([n.id,dict(t),*xy(n.location.lon,n.location.lat)])
    def way(s,w):
        t=w.tags; h=t.get('highway')
        k=None
        if h=='busway' or h=='service' and 'transmilenio' in t.get('name','').lower() or t.get('construction')=='busway' or t.get('proposed')=='busway': k='busway'
        elif t.get('public_transport') in('platform','station') or h=='platform' or t.get('railway')=='platform' or t.get('amenity')=='bus_station' or t.get('building') in('transportation','train_station','bus_station') or 'transmilenio' in (t.get('operator','')+t.get('network','')+t.get('name','')).lower(): k='plat'
        elif h in('footway','steps','path','pedestrian','cycleway','corridor'): k='peat'
        if k:
            out[k].append([w.id,dict(t),[[n.ref,*xy(n.lon,n.lat)] for n in w.nodes if n.location.valid()]])
H().apply_file('osm/bogota.osm.pbf',locations=True,idx='flex_mem')
print({k:len(v) for k,v in out.items()})
json.dump(out,open('osm/extracto.json','w'),ensure_ascii=False)
from collections import Counter
print(Counter((v[1].get('highway'),v[1].get('construction')) for v in out['busway']))
print([ (v[1].get('name'),v[1].get('public_transport'),v[1].get('building')) for v in out['plat']][:60])
print(osmium.io.Reader('osm/bogota.osm.pbf').header().get('osmosis_replication_timestamp'))
