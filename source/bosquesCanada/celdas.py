"""Vías internas de Bosques de la Cañada en las celdas del mapa.
  uv run -q --with shapely python -I source/bosquesCanada/celdas.py           (idempotente)
  uv run -q --with shapely python -I source/bosquesCanada/celdas.py quitar    deja las celdas sin lo de este barrio

Las celdas son compartidas con Montearroyo, Bosque del Marqués y Sierras del Moral. Aquí no se restaura ninguna: huella.json guarda qué puso y
qué quitó este guion, y al repetirse deshace sólo eso. Va después de los relieve.sh y celdas.py de los demás, que sí restauran las suyas."""
import gzip,json,sys
from pathlib import Path
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union,linemerge
sys.path.insert(0,str(Path(__file__).resolve().parents[1]));from ladera_orden import ordenar
A=Path(__file__).resolve().parent;D=A.parents[1]/'dist/ciudad';F=json.loads((A/'vias.json').read_text());f=A/'huella.json';H=json.loads(f.read_text()) if f.exists() else {}
ruta=lambda c:next(q for e in('urbana/','','norte/') if (q:=D/f'{e}{c}.bin').exists())
abrir=lambda c:json.loads(gzip.decompress(ruta(c).read_bytes()))
def dm(g):
 r=[]
 for x,z in g.coords:
  q=[round(x*10),round(z*10)]
  if not r or q!=r[-1]:r.append(q)
 return r
def islas(calzada):
 """Huecos de la calzada en las dos porterías, de menos de 200 m²."""
 r=[Polygon(q) for g in getattr(calzada,'geoms',[calzada]) for q in g.interiors];return [q for q in r if q.area<240 and 350<q.centroid.x<400 and -5480<q.centroid.y<-5250]
def lineas(g):
 if g.is_empty:return []
 return [g] if g.geom_type=='LineString' else [q for p in getattr(g,'geoms',[]) for q in lineas(p)]
celdas={c:abrir(c) for c in F['celdas']}
for c,d in celdas.items():
 for k,v in H.get(c,{}).items():
  k=int(k)
  for q in v['puso']:
   if q in d[k]:d[k].remove(q)
  for i,q in v['quito']:
   if q not in d[k]:d[k].insert(i,q)
def cambiar(c,k,nueva):
 """Guarda la lista nueva y anota la diferencia, con el puesto de lo que sale."""
 v=celdas[c][k];celdas[c][k]=nueva;H.setdefault(c,{})[k]={'puso':[q for q in nueva if q not in v],'quito':[[i,q] for i,q in enumerate(v) if q not in nueva]}
H={}
if 'quitar' not in sys.argv:
 ejes=[(n,cm,s,LineString(p)) for n,cm,s,p in F['vias']];nuevo=unary_union([l.buffer(cm/100,quad_segs=6,cap_style='flat' if cm>500 else 'round') for _,cm,_,l in ejes])
 # Tramos del mapa que OSM traía por otro lado: se borran segmento por segmento y la vía queda partida ahí.
 vias={c:list(d[0]) for c,d in celdas.items()}
 idas=[]
 for c,a,b in F['recorta']:
  a,b=([round(v*10) for v in q] for q in(a,b));l=[]
  for v in vias[c]:
   k=next((i for i in range(1,len(v[3])) if v[3][i-1:i+1]==[a,b]),0)
   if k:idas.append(LineString([(x/10,z/10) for x,z in(a,b)]).buffer(v[0]/100+.6))
   l+=[[*v[:3],r,*v[4:]] for r in(v[3][:k],v[3][k:]) if len(r)>1] if k else [v]
  if l==vias[c]:sys.exit(f'no está el tramo {a} {b} en {c}')
  vias[c]=l
 viejo=unary_union([LineString([(x/10,z/10) for x,z in v[3]]).buffer(v[0]/100,quad_segs=3) for l in vias.values() for v in l])
 # El bordillo de esos tramos se va con ellos, salvo donde también es orilla de una vía que queda.
 todo=nuevo.union(viejo);sobra=unary_union(idas).difference(todo.boundary.buffer(.35)) if idas else unary_union([])
 isla=unary_union([r.buffer(.5) for r in islas(todo)])
 for c,d in celdas.items():
  i,j=map(int,c.split('_'));lim=box(i*256-128,j*256-243,i*256+128,j*256+13);n=len(vias[c])
  for nombre,cm,s,l in ejes:vias[c]+=[[cm,0,nombre,dm(q),s] for q in lineas(l.intersection(lim)) if q.length>.3]
  b=[]
  for r in d[4]:
   l=LineString([(x/10,z/10) for x,z in r]);b+=[dm(q) for q in lineas(l.difference(nuevo.buffer(-.02)).difference(sobra)) if q.length>(2.5 if l.intersects(sobra) else .4)] if l.intersects(nuevo) or l.intersects(sobra) else [r]
  linde=nuevo.boundary.intersection(lim).difference(viejo.buffer(-.02));linde=linemerge(linde) if linde.geom_type=='MultiLineString' else linde
  b+=[dm(q.simplify(.06)) for q in lineas(linde) if q.length>.4]
  # Donde se fue un tramo viejo quedan huecos en la orilla de lo que sí está: se cierran.
  if idas:
   ya=unary_union([LineString([(x/10,z/10) for x,z in r]).buffer(.35) for r in b if len(r)>1]);falta=todo.boundary.intersection(lim).intersection(unary_union(idas).buffer(4)).difference(ya);falta=linemerge(falta) if falta.geom_type=='MultiLineString' else falta
   b+=[dm(q.simplify(.06)) for q in lineas(falta) if q.length>.6]
  # En las islas angostas de las porterías, el andén de cada orilla se montaba en el de enfrente: van en una sola pieza (`islas` de datos.py).
  b=[r for r in b if not isla.contains(LineString([(x/10,z/10) for x,z in r]).interpolate(.5,normalized=True))]
  libre=nuevo.buffer(1.2);t=[a for a in d[3] if not libre.contains(Point(a[0]/10,a[1]/10))]
  print(c,'tramos',len(vias[c])-n,'bordillos',len(b)-len(d[4]),'árboles quitados',len(d[3])-len(t));cambiar(c,0,vias[c]);cambiar(c,3,t);cambiar(c,4,b)
f.write_text(json.dumps(H,separators=(',',':'),ensure_ascii=False))
for c,d in celdas.items():
 ordenar(c,d,canada=H);s=json.dumps(d,separators=(',',':'),ensure_ascii=False).encode()
 if gzip.decompress(ruta(c).read_bytes())!=s:ruta(c).write_bytes(gzip.compress(s,9,mtime=0))
