"""Deja de la respuesta de Overpass lo que usan celdas.py y construir.py.
   python3 source/guaymaral/recortar_osm.py respuesta.json
© colaboradores de OpenStreetMap, ODbL 1.0."""
import gzip,json,os,sys
CLAVES={'aeroway','building','building:levels','highway','landuse','natural','leisure','amenity','waterway','barrier','name','ref','width','oneway','lanes','service','access','tunnel','bridge','junction','water'}
s=[]
for e in json.load(open(sys.argv[1]))['elements']:
    g=[[p['lon'],p['lat']] for p in e['geometry'] if p] if 'geometry' in e else [[e['lon'],e['lat']]]
    s.append({'id':e['id'],'t':{k:v for k,v in e.get('tags',{}).items() if k in CLAVES},'g':g})
s.sort(key=lambda e:e['id'])
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'osm.json.gz')
open(f,'wb').write(gzip.compress(json.dumps(s,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0))
print(len(s),'elementos',os.path.getsize(f),'bytes')
