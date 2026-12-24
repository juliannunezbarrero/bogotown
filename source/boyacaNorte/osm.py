"""Recorta de Overpass lo que usa la Boyacá al norte de la Calle 183 y lo deja en osm.json, en metros del juego.

  python3 source/boyacaNorte/osm.py <respuesta de Overpass con `out meta geom`>

OpenStreetMap, ODbL. La vía aparece con access=no (todavía no se inaugura); por eso source/urbana/red.py la dejó por fuera."""
import json,sys
from pathlib import Path
# clave: calzada, enlace, calle, muñón (se pinta y no lleva tráfico), ciclorruta o andén que acompaña la vía.
USO={'avenida':[1351245758,1317735057,1327658329,1424916524,1338366695],'retorno':[1483154315,1495610593],'ramal':[1338384171],'enlace':[1238545397],
 'calle183':[1569136692],'calle191':[1460374446,1460374444,1460374443,1460374442],'munon':[1548467776,1548467777],
 'acompana':[1497828240,1497828241,1424916525,1363019800,1495624646,1497830460,1363019801,1497830462,1497830463,1497831012],
 'cruce':[1569136667,1569136669,1569136685,1569136686,1569136700,1569136696],'vallado':[1497382254,1497382255,1497382257,1497382258,1569136672,1569136673,1569136674,1569136675,1569136676,1569136679,1569136680]}
def xy(p):
 a=(p['lon']+74.0526848)*110954;b=(p['lat']-4.6771797)*110585;return [round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)]
d=json.load(open(sys.argv[1]));W={w['id']:w for w in d['elements'] if w['type']=='way'}
r={'fuente':'OpenStreetMap, ODbL','base':d['osm3s']['timestamp_osm_base'],'vias':[]}
for uso,ids in USO.items():
 for i in ids:
  w=W[i];r['vias'].append({'id':i,'uso':uso,'fecha':w['timestamp'][:10],'etiquetas':{k:v for k,v in w['tags'].items() if k in('name','lanes','oneway','highway','surface','tunnel','access')},'r':[xy(p) for p in w['geometry']]})
Path(__file__).with_name('osm.json').write_text(json.dumps(r,ensure_ascii=False,separators=(',',':')).replace('{"id"','\n{"id"')+'\n');print(len(r['vias']),'vías')
