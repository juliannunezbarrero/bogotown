"""Tres manzanas de Suba (Rincón, junto a la Cali) que salían sin casas: la celda -29_-11 venía cortada al norte de z -2963.
uv run -q --with shapely python source/cali/faltantes.py [--bajar]
Con --bajar consulta la capa Construcción de Catastro (UAECD, CC BY 4.0) y guarda faltantes.json; sin eso usa el guardado. Idempotente."""
import gzip,json,math,os,sys,subprocess,urllib.parse
from collections import defaultdict
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));D=os.path.join(A,'faltantes.json');C=os.path.join(A,'..','..','dist','ciudad','norte','-29_-11.bin');BASE=990140000
if '--bajar' in sys.argv:
    def ll(x,z):
        a=.889*x-.4579*z;b=-.4579*x-.889*z;return a/110954-74.0526848,b/110585+4.6771797
    P=[ll(x,z) for x,z in [(-7556,-3066),(-7292,-3066),(-7292,-2955),(-7556,-2955),(-7556,-3066)]]
    q=dict(geometry=json.dumps({'rings':[P],'spatialReference':{'wkid':4326}}),geometryType='esriGeometryPolygon',inSR=4326,spatialRel='esriSpatialRelIntersects',where='CONNPISOS>0',outFields='LOTECODIGO,CONNPISOS',outSR=4326,geometryPrecision=7,returnGeometry='true',f='geojson',resultRecordCount=2000)
    d=json.loads(subprocess.check_output(['curl','-sfLS','--compressed','--max-time','120','https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/construccion/MapServer/0/query?'+urllib.parse.urlencode(q)]))
    lotes=defaultdict(list)
    for f in d['features']:
        g=f['geometry']
        for p in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
            r=[((lon+74.0526848)*110954,(lat-4.6771797)*110585) for lon,lat,*_ in p[0]];k=Polygon([(.889*a-.4579*b,-.4579*a-.889*b) for a,b in r]).buffer(0)
            if k.area>3:lotes[f['properties']['LOTECODIGO']].append((f['properties']['CONNPISOS'],k))
    o=[]
    for l in sorted(lotes):
        u=unary_union([k for _,k in lotes[l]]);t=u.area*.25;h=1
        for h,k in sorted(lotes[l],key=lambda q:-q[0]):
            t-=k.area
            if t<=0:break
        for g in getattr(u,'geoms',[u]):
            g=g.simplify(.52)
            if g.geom_type=='Polygon' and g.area>19:o.append([min(65,h),[[round(x*10),round(z*10)] for x,z in list(g.exterior.coords)[:-1]]])
    json.dump(o,open(D,'w'),separators=(',',':'));print('bajados',len(o))
d=json.loads(gzip.open(C).read());d[1]=[p for p in d[1] if not BASE<=p[0]<BASE+9999]
m=lambda r:[(x/10,z/10) for x,z in r]
hay=unary_union([Polygon(m(p[3])).buffer(0) for p in d[1]]);vias=unary_union([LineString(m(v[3])).buffer(v[0]/100) for v in d[0]]);puestos=[]
for h,r in json.load(open(D)):
    g=Polygon(m(r));c=g.centroid
    if not(-7552<c.x<-7296 and -3059<c.y<-2955) or not g.is_valid or g.intersection(hay).area>.15*g.area or g.intersection(vias).area>.1*g.area:continue
    if not g.exterior.is_ccw:pass
    puestos.append((h,r,g))
# Mismo sentido de giro que los demás predios de la celda, y los lados que dan a la calle.
giro=sum(1 if Polygon(m(p[3])).exterior.is_ccw else -1 for p in d[1])>0;todo=unary_union([g for _,_,g in puestos]+[hay]);n=0
for h,r,g in puestos:
    if g.exterior.is_ccw!=giro:r=r[::-1]
    q=m(r);f=[]
    for i,(a,b) in enumerate(zip(q,q[1:]+q[:1])):
        L=math.dist(a,b)
        if L<1.5:continue
        s=1 if giro else -1;x,z=(a[0]+b[0])/2+s*(b[1]-a[1])/L,(a[1]+b[1])/2-s*(b[0]-a[0])/L
        if not todo.contains(Point(x,z)) and vias.distance(Point(x,z))<9 and LineString([(x,z),(x+s*(b[1]-a[1])/L*7,z-s*(b[0]-a[0])/L*7)]).intersection(todo).length<.5:f.append(i)
    d[1].append([BASE+n,h,0 if h>2 else 5,r,f]);n+=1
open(C,'wb').write(gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0));print(n,'predios puestos en',os.path.basename(C),'de',len(d[1]))
