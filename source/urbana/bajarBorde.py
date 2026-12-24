"""Baja de OpenStreetMap lo que usa ampliar.py para las celdas del borde occidental.
   uv run --with shapely,numpy python source/urbana/bajarBorde.py
Overpass, datos ODbL, © colaboradores de OpenStreetMap. Lee datos/borde_celdas.json (la lista de
celdas nuevas) y escribe datos/borde_osm.json.gz: sólo las etiquetas que se usan y la geometría a
7 decimales. Si Overpass falla se conserva el archivo anterior."""
import gzip,json,pathlib,sys,time,urllib.parse,urllib.request
import shapely as sh
from shapely.ops import unary_union
D=pathlib.Path(__file__).resolve().parent/'datos'
celdas=json.loads((D/'borde_celdas.json').read_text())
servidores=['https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter']
def geo(x,z):
    a=.889*x-.4579*z;b=-.4579*x-.889*z
    return b/110585+4.6771797,a/110954-74.0526848
zona=unary_union([sh.box(i*256-168,j*256-283,i*256+168,j*256+53) for i,j in celdas])
claves='highway name lanes oneway junction access landuse natural leisure service waterway water aeroway place bridge tunnel railway building building:levels layer barrier power amenity man_made width'.split()
def consulta(p):
    poly=' '.join('%.5f %.5f'%geo(*c) for c in p.exterior.coords)
    f=f'(poly:"{poly}")'
    s=''.join(f'way["{k}"]{f};' for k in 'highway landuse natural leisure waterway aeroway railway building barrier power man_made amenity'.split())
    s+=''.join(f'relation["type"="multipolygon"]["{k}"]{f};' for k in 'landuse natural leisure building'.split())
    s+=''.join(f'node["{k}"]{f};' for k in 'highway natural place'.split())
    return f'[out:json][timeout:90];({s});out geom;'
def pedir(q):
    espera=8
    for k in range(6):
        try:
            r=urllib.request.Request(servidores[k%2],urllib.parse.urlencode({'data':q}).encode(),{'user-agent':'bogotown-predios/1.0'})
            t=urllib.request.urlopen(r,timeout=100).read()
            if t[:1]==b'{':return json.loads(t)['elements']
        except Exception as e:print(servidores[k%2],e,flush=True)
        time.sleep(espera);espera*=1.6
    sys.exit('Overpass no responde; se conserva el archivo anterior')
def puntos(g):return [[round(p['lon'],7),round(p['lat'],7)] for p in g if p]
vistos={}
for p in (zona.geoms if hasattr(zona,'geoms') else [zona]):
    for e in pedir(consulta(sh.Polygon(p.exterior))):
        t={k:v for k,v in e.get('tags',{}).items() if k in claves}
        if not t:continue
        o={'id':e['id'],'tipo':e['type'][0],'tags':t}
        if e['type']=='node':o['g']=[[e['lon'],e['lat']]]
        elif e['type']=='way':o['g']=puntos(e['geometry'])
        else:o['m']=[[m.get('role',''),puntos(m['geometry'])] for m in e['members'] if m.get('geometry')]
        vistos[o['tipo'],o['id']]=o
s=json.dumps([vistos[k] for k in sorted(vistos)],ensure_ascii=False,separators=(',',':')).encode()
(D/'borde_osm.json.gz').write_bytes(gzip.compress(s,9,mtime=0))
print(len(vistos),'elementos',len(s),'bytes')
