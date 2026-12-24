"""Vías internas de Cerros de los Alpes y Reserva de la Sierra en las celdas del mapa. El mapa se armó con OSM y dejó fuera las de acceso privado.
  uv run -q --with shapely python -I source/cerrosAlpes/celdas.py      (idempotente)
Agrega las de vias.json, rehace los bordillos de las que tienen andén y quita los árboles que quedaron encima. Lo que había en cada celda
(vías, bordillos y árboles) queda en base.json: si se corre otra vez, parte de ahí."""
import gzip,json,math,os,sys
from pathlib import Path
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union,linemerge
A=Path(__file__).resolve().parent;D=A.parents[1]/'dist/ciudad'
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
ejes=[(n,cm,s,LineString(p)) for n,cm,s,p in F['vias']]
# El sardinel de la 121 se ensancha y se angosta parejo al entrar y al llegar a la portería; la calzada, que va por tramos rectos, queda debajo.
def ensanche(p,q,a,b):
 L=math.dist(p,q);u,v=(q[0]-p[0])/L,(q[1]-p[1])/L;return Polygon([(p[0]-v*a,p[1]+u*a),(q[0]-v*b,q[1]+u*b),(q[0]+v*b,q[1]-u*b),(p[0]+v*a,p[1]-u*a)])
P=[v[3] for v in F['vias']];plano=lambda p,w:LineString(p).buffer(w,quad_segs=6,cap_style='flat')
forma={k:l.buffer(cm/100,quad_segs=6) for k,(_,cm,_,l) in enumerate(ejes)}
E,A1,B1,Q=P[0][-1],P[1][-2],P[2][1],P[0][-2];m=[(A1[0]+B1[0])/2-E[0],(A1[1]+B1[1])/2-E[1]];lado=lambda q:[q[0]-m[0],q[1]-m[1]]
medio=math.dist(A1,B1)/2+2.7
forma[0]=unary_union([plano(P[0][:-1],4.5),ensanche(Q,E,4.5,medio),Point(Q).buffer(4.4)]);forma[19]=ensanche(P[19][0],P[20][-1],3.6,4.5);forma[20]=forma[19]
forma[1]=plano(P[1][:-1]+[lado(A1)],2.7);forma[2]=plano([lado(B1)]+P[2][1:],2.7)
for k in(1,2):forma[k]=forma[k].union(Point(P[k][0 if k==1 else -1]).buffer(2.7))
nuevo=unary_union(list(forma.values())).buffer(.05).buffer(-.05)
# Las vías de adoquín de adentro no tienen andén ni sardinel (aérea): sólo la 121 hasta la portería y la entrada de Reserva de la Sierra.
conAnden=unary_union([forma[k] for k in F['conAnden']]).buffer(.05).buffer(-.05)
celdas={c:abrir(c) for c in F['celdas']}
for c,d in celdas.items():
 if c not in base:base[c]={'vias':d[0],'bordes':d[4],'arboles':d[3]}
 d[0],d[4],d[3]=[json.loads(json.dumps(base[c][k])) for k in('vias','bordes','arboles')]
f.write_text(json.dumps(base,separators=(',',':'),ensure_ascii=False))
# Donde una vía nueva entra a una que ya estaba, los dos bordillos se unen.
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
 linde=conAnden.boundary.intersection(lim).difference(viejo.buffer(-.02)).difference(nuevo.buffer(-.02));linde=linemerge(linde) if linde.geom_type=='MultiLineString' else linde
 d[4]=b+[dm(q.simplify(.06)) for q in lineas(linde) if q.length>.4]
 antes=len(d[3]);libre=nuevo.buffer(1.2);d[3]=[a for a in d[3] if not libre.contains(Point(a[0]/10,a[1]/10))]
 ruta(c).write_bytes(gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0));print(c,'tramos',n,'bordillos',len(d[4]),'árboles quitados',antes-len(d[3]))
