"""Vías internas de Sierras del Moral en las celdas del mapa: calzada, bordillos y árboles que quedaban encima.
  uv run -q --with shapely python -I source/sierrasMoral/celdas.py [quitar]     (idempotente)
Las celdas se comparten con Bosques de la Cañada (30b) y Montearroyo: en base.json queda sólo lo que este guion puso y quitó, y al repetirse
deshace eso y nada más. Nunca restaura una celda entera."""
import gzip,json,sys
from pathlib import Path
from shapely.geometry import LineString,Point,box
from shapely.ops import unary_union,linemerge
sys.path.insert(0,str(Path(__file__).resolve().parents[1]));from ladera_orden import ordenar
A=Path(__file__).resolve().parent;D=A.parents[1]/'dist/ciudad'
F=json.loads((A/'vias.json').read_text());f=A/'base.json';base=json.loads(f.read_text()) if f.exists() else {}
ruta=lambda c:next(q for e in('urbana/','','norte/') if (q:=D/f'{e}{c}.bin').exists())
abrir=lambda c:json.loads(gzip.decompress(ruta(c).read_bytes()))
def lineas(g):
 if g.is_empty:return []
 return [g] if g.geom_type=='LineString' else [q for p in getattr(g,'geoms',[]) for q in lineas(p)]
def dm(g):
 r=[]
 for x,z in g.coords:
  q=[round(x*10),round(z*10)]
  if not r or q!=r[-1]:r.append(q)
 return r
celdas={c:abrir(c) for c in F['celdas']}
for c,d in celdas.items():
 for k,i in (('vias',0),('bordes',4),('arboles',3)):
  b=base.get(c,{});d[i]=[q for q in d[i] if q not in b.get('puso',{}).get(k,[])];d[i]+=[q for q in b.get('quito',{}).get(k,[]) if q not in d[i]]
base={}
if 'quitar' not in sys.argv:
 L=lambda r:LineString([(x/10,z/10) for x,z in r])
 ejes=[(n,cm,s,LineString(p)) for n,cm,s,p in F['vias']];nuevo=unary_union([l.buffer(cm/100,quad_segs=6) for _,cm,_,l in ejes])
 vecinas=[abrir(c) for c in('1_-21','1_-22')];viejo=unary_union([L(v[3]).buffer(v[0]/100,quad_segs=3) for d in [*celdas.values(),*vecinas] for v in d[0]])
 for c,d in celdas.items():
  i,j=map(int,c.split('_'));lim=box(i*256-128,j*256-243,i*256+128,j*256+13);puso=[[cm,0,n,dm(q),s] for n,cm,s,l in ejes for q in lineas(l.intersection(lim)) if q.length>.3]
  sale=[r for r in d[4] if len(r)>1 and L(r).intersects(nuevo)];entra=[dm(q) for r in sale for q in lineas(L(r).difference(nuevo.buffer(-.02))) if q.length>.4]
  linde=nuevo.boundary.intersection(lim).difference(viejo.buffer(-.02));linde=linemerge(linde) if linde.geom_type=='MultiLineString' else linde
  entra+=[dm(q.simplify(.14)) for q in lineas(linde) if q.length>.4];libre=nuevo.buffer(1.2);tala=[a for a in d[3] if libre.contains(Point(a[0]/10,a[1]/10))]
  d[0]+=puso;d[4]=[r for r in d[4] if r not in sale]+entra;d[3]=[a for a in d[3] if a not in tala];base[c]={'puso':{'vias':puso,'bordes':entra},'quito':{'bordes':sale,'arboles':tala}}
  print(c,'tramos',len(puso),'bordillos',len(entra),'árboles quitados',len(tala))
f.write_text(json.dumps(base,separators=(',',':'),ensure_ascii=False))
for c,d in celdas.items():ordenar(c,d,moral=base);ruta(c).write_bytes(gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0))
