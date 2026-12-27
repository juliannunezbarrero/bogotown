from pathlib import Path
from urllib.request import Request,urlopen
from urllib.parse import urlencode
import json,sys
if len(sys.argv)!=2:
 raise SystemExit('Uso: python source/consultar_sitios.py CARPETA')
Path(sys.argv[1]).mkdir(exist_ok=True,parents=True)
zona='(4.45,-74.24,4.84,-73.98)'
tipos={'tourism':'museum|viewpoint|attraction|gallery','amenity':'hospital|clinic|university|theatre|cinema|library|police|fire_station|fuel|marketplace|bus_station','shop':'mall','leisure':'stadium|sports_centre|park','railway':'station','aeroway':'aerodrome'}
for i,grupo in enumerate([['tourism','shop','railway','aeroway'],['amenity'],['leisure']]):
 q='[out:json][timeout:90];('+''.join(f'nwr["{k}"~"^({tipos[k]})$"]["name"]{zona};' for k in grupo)+');out center;'
 for host in ['overpass-api.de','overpass.private.coffee']:
  try:
   url='https://'+host+'/api/interpreter?'+urlencode({'data':q})
   datos=json.load(urlopen(Request(url,headers={'User-Agent':'Bogotown-map/1.0'}),timeout=95))
   if 'remark' in datos:raise Exception(datos['remark'])
   Path(sys.argv[1],f'sitios{i}.json').write_text(json.dumps(datos),encoding='utf8')
   print(i,len(datos['elements']),datos['osm3s']['timestamp_osm_base'],flush=True)
   break
  except Exception as e:print(host,e,flush=True)
 else:
  raise SystemExit(f'No se pudo actualizar el grupo {i}')
