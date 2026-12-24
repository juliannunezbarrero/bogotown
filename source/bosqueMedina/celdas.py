"""Vías internas de Bosque Medina, o de la carpeta que se diga, en las celdas del mapa. El mapa se armó con OSM y dejó fuera las de acceso privado.
  uv run -q --with shapely python -I source/bosqueMedina/celdas.py [source/montearroyo]     (idempotente)
Agrega las de vias.json, rehace los bordillos de esas vías y quita los árboles que quedaron encima. Lo que había en cada celda
(vías, bordillos y árboles) queda en base.json: si se corre otra vez, parte de ahí."""
import gzip,json,math,os,sys
from pathlib import Path
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union,linemerge
A=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parent;D=A.parents[1]/'dist/ciudad'
F=json.loads((A/'vias.json').read_text());f=A/'base.json';base=json.loads(f.read_text()) if f.exists() else {}
ruta=lambda c:next(q for e in('urbana/','','norte/') if (q:=D/f'{e}{c}.bin').exists())
abrir=lambda c:json.loads(gzip.decompress(ruta(c).read_bytes()))
def lineas(g):
 if g.is_empty:return []
 if g.geom_type=='LineString':return [g]
 return [q for p in getattr(g,'geoms',[]) for q in lineas(p)]
def dm(g):
 r=[]
 for x,z in g.coords:
  q=[round(x*10),round(z*10)]
  if not r or q!=r[-1]:r.append(q)
 return r
ejes=[(n,cm,s,LineString(p)) for n,cm,s,p in F['vias']];nuevo=unary_union([l.buffer(cm/100,quad_segs=6) for _,cm,_,l in ejes])
celdas={c:abrir(c) for c in F['celdas']}
for c,d in celdas.items():
 if c not in base:base[c]={'vias':d[0],'bordes':d[4],'arboles':d[3]}
 d[0],d[4],d[3]=[json.loads(json.dumps(base[c][k])) for k in('vias','bordes','arboles')]
f.write_text(json.dumps(base,separators=(',',':'),ensure_ascii=False))
# Los dos ramales cortos de la Calle 132 ya estaban: su bordillo se une con el nuevo en la portería.
viejo=unary_union([LineString([(x/10,z/10) for x,z in v[3]]).buffer(v[0]/100,quad_segs=3) for d in celdas.values() for v in d[0]])
todo=nuevo.union(viejo)
for c,d in celdas.items():
 i,j=map(int,c.split('_'));lim=box(i*256-128,j*256-243,i*256+128,j*256+13);n=0
 for nombre,cm,s,l in ejes:
  for q in lineas(l.intersection(lim)):
   if q.length>.3:d[0].append([cm,0,nombre,dm(q),s]);n+=1
 # Del bordillo viejo se quita lo que cae dentro de la calzada nueva; del nuevo, lo que cae dentro de la vieja.
 b=[]
 for r in d[4]:
  l=LineString([(x/10,z/10) for x,z in r]);b+=[dm(q) for q in lineas(l.difference(nuevo.buffer(-.02))) if q.length>.4] if l.intersects(nuevo) else [r]
 linde=nuevo.boundary.intersection(lim).difference(viejo.buffer(-.02));linde=linemerge(linde) if linde.geom_type=='MultiLineString' else linde
 d[4]=b+[dm(q.simplify(.06)) for q in lineas(linde) if q.length>.4]
 antes=len(d[3]);libre=nuevo.buffer(1.2);d[3]=[a for a in d[3] if not libre.contains(Point(a[0]/10,a[1]/10))]
 ruta(c).write_bytes(gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0));print(c,'tramos',n,'bordillos',len(d[4]),'árboles quitados',antes-len(d[3]))
