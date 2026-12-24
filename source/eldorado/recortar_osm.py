"""Reduce la respuesta de Overpass a lo que usa construir.py.
   python3 source/eldorado/recortar_osm.py respuesta.json
Datos © colaboradores de OpenStreetMap, ODbL 1.0."""
import json,sys,os
els=json.load(open(sys.argv[1]))['elements'];sal=[]
quita={'aeroway','amenity','name','ref','parking','highway','width','building'}
for e in els:
    t=e.get('tags',{})
    if not('aeroway' in t or t.get('amenity')=='parking' or t.get('highway') in('service','unclassified','track')):continue
    o={'id':e['id'],'t':{k:v for k,v in t.items() if k in quita}}
    if e['type']=='node':o['g']=[[e['lon'],e['lat']]]
    elif e['type']=='way':o['g']=[[p['lon'],p['lat']] for p in e.get('geometry',[])]
    else:o['m']=[[m.get('role'),[[p['lon'],p['lat']] for p in m['geometry'] if p]] for m in e['members'] if m.get('geometry')]
    sal.append(o)
f=os.path.join(os.path.dirname(__file__),'osm.json')
json.dump(sal,open(f,'w'),ensure_ascii=False,separators=(',',':'))
print(len(sal),os.path.getsize(f))
