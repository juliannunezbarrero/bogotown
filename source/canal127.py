"""Inventario Callejas: agua.json (base) y líneas OSM de celdas norte.

Ejecutar desde la raíz con Python y Shapely 2. Los tramos de agua.json ya
están recortados en vías a nivel; los de las celdas norte no tienen recorte.
"""
import gzip,json,math
from pathlib import Path
from shapely.geometry import LineString,box
from shapely import union_all

cells={p.stem:json.loads(gzip.decompress(p.read_bytes())) for p in Path('dist/ciudad/norte').glob('*.bin')}
def line(r):return LineString([(x/10,z/10) for x,z in r])
axis=union_all([line(v[3]) for d in cells.values() for v in d[0] if v[2]=='Avenida Calle 127' and len(v[3])>1])
out={}
def put(k,w,pts,origen):out.setdefault(k,[]).append({'ancho':w,'puntos':pts,'origen':origen})
for k,d in sorted(cells.items()):
 for t,r,*_ in d[2]:
  if t!=10 or len(r)<2:continue
  g=line(r);c=g.centroid
  if g.distance(axis)>25 or not (-6500<c.x<1250 and -3900<c.y<-2950):continue
  put(k,7,[[round(x,1),round(z,1)] for x,z in g.coords],'norte_sin_recorte')
for row in json.loads(Path('source/agua.json').read_text())['water']:
 if row['name']!='Río Callejas' or row['closed']:continue
 g=LineString(row['points']);x0,z0,x1,z1=g.bounds
 for i in range(math.floor((x0+128)/256),math.floor((x1+128)/256)+1):
  for j in range(math.floor((z0+243)/256),math.floor((z1+243)/256)+1):
   p=g.intersection(box(i*256-128,j*256-243,i*256+128,j*256+13))
   for q in ([p] if p.geom_type=='LineString' else getattr(p,'geoms',[])):
    if q.geom_type=='LineString' and q.length>.2:put(f'{i}_{j}',row['width'],[[round(x,2),round(z,2)] for x,z in q.coords],'agua_json_recortada')
Path('dist/canal127Datos.js').write_text('// Generado por source/canal127.py; coordenadas en metros.\nexport const canal127='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
print(len(out),'sectores',sum(map(len,out.values())),'tramos', ' '.join(out))

# Preparar la sección libre fuera del juego. En el mapa cm es semiancho.
# No inventar un tramo abierto bajo conectores, cruces ni calzadas.
from shapely import line_merge
from shapely.geometry import Point
for i in range(-11,-1):
 for j in range(-11,-8):
  path=Path(f'dist/ciudad/{i}_{j}.bin')
  if path.exists():cells[path.stem]=json.loads(gzip.decompress(path.read_bytes()))
north=line_merge(union_all([LineString(t['puntos']) for ts in out.values() for t in ts]))
roads=union_all([line(v[3]).buffer(v[0]/100) for key in sorted(cells) for v in cells[key][0]
                 if len(v[3])>1 and line(v[3]).distance(north)<35])
free=north.difference(roads.buffer(4.6))
fragments=[g for g in getattr(free,'geoms',[free]) if g.length>12]

def widths(x,z,nx,nz):
 def side(s):
  cut=LineString([(x,z),(x+s*nx*16,z+s*nz*16)]).intersection(roads)
  return 8.5 if cut.is_empty else max(4.3,Point(x,z).distance(cut)-.18)
 return [round(side(s),2) for s in (-1,1)]

# Cada pareja de perfiles se envía una sola vez, por el centro de su eje.
# El vector bisector es el mismo en ambos sectores de una curva.
sections={}
for g in fragments:
 chain=list(g.segmentize(7).coords)
 profile=[]
 for j,(x,z) in enumerate(chain):
  a,b=chain[max(0,j-1)],chain[min(len(chain)-1,j+1)]
  length=math.dist(a,b)
  nx,nz=(a[1]-b[1])/length,(b[0]-a[0])/length
  profile.append([round(x,2),round(z,2),round(nx,4),round(nz,4),*widths(x,z,nx,nz)])
 last=None
 phase=0.0
 for j,(a,b) in enumerate(zip(profile,profile[1:])):
  key=f'{math.floor(((a[0]+b[0])/2+128)/256)}_{math.floor(((a[1]+b[1])/2+243)/256)}'
  if key!=last:
   row={'fase':round(phase,5),'inicio':j==0,'fin':False,'perfiles':[a]}
   sections.setdefault(key,[]).append(row)
  phase+=math.dist(a[:2],b[:2])
  row['perfiles'].append(b)
  row['fin']=j==len(profile)-2
  last=key
with Path('dist/canal127Datos.js').open('a') as f:
 f.write('// [x,z,normalX,normalZ,anchoIzquierdo,anchoDerecho]\n')
 f.write('export const secciones='+json.dumps(sections,separators=(',',':'))+'\n')
print(round(sum(g.length for g in fragments)), 'm abiertos en',len(fragments),'tramos',list(sections))
