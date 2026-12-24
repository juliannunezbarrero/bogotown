"""Reconstruye la franja entre el andén y el predio a partir de la calle completa.
Uso: python3.12 source/antejardines.py CACHE [--ortos RUTA] [--guardar]
CACHE contiene las huellas de los accesos y los rebajes que genera la ciudad.
No se sirven fotos, coordenadas de catastro externas ni servicios bajo demanda.
"""
from pathlib import Path
import argparse, gzip, json, csv, math, sys
from collections import Counter
import numpy as np
import shapely as sh
from shapely.geometry import Polygon, LineString, Point, box
parser=argparse.ArgumentParser()
parser.add_argument('cache',type=Path)
parser.add_argument('--guardar',action='store_true')
parser.add_argument('--ortos',type=Path)
args=parser.parse_args()
if args.ortos:
 sys.path.insert(0,str(args.ortos.resolve()))
 from ortos import muestra
root=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
def abrir(name):return json.loads((args.cache/(name+'.json')).read_text())
def mundo(r):return [(a*.1,b*.1) for a,b in r]
def area(r):return sh.make_valid(Polygon(r))
def franja(x,z,u,v,l,fondo):
 return Polygon([(x+u*s-v*w,z+v*s+u*w) for s,w in [(0,0),(l,0),(l,fondo),(0,fondo)]])
def ocupada(obst):
 for x,z,u,v,w,l,g,_ in abrir('accesos'):
  r=[(x+s*u+d*v,z+s*v-d*u) for s,d in [(-w,0),(w,0),(w,l+w*g),(-w,l-w*g)]]
  obst.append(area(r).buffer(.19,quad_segs=1))
 for t in ['rampas','garajes','tactiles']:
  obst.extend(area(p).buffer(.24,quad_segs=1) for p in abrir(t))
 for x,z,r in abrir('postes'):obst.append(Point(x,z).buffer(.15+r,quad_segs=2))
 for x,z,w,f,a in abrir('bancos'):obst.append(Point(x,z).buffer(math.hypot(w,f)*.55+.25,quad_segs=2))
def leer():
 obs=[box(-123,-248,180,23),box(341,-253,564,-111),box(934,-184,1176,92),
      box(390,1067,452,1120),box(35,1410,98,1560),box(-660,-760,-345,-507)]
 pred=[];perfiles=[];arboles=[];bordes=[];sitios=[]
 for i in range(-11,12):
  for j in range(-11,12):
   d=json.loads(gzip.decompress((root/f'{i}_{j}.bin').read_bytes()))
   for w,k,n,r,*_ in d[0]:
    obs.append(LineString(mundo(r)).buffer(w*.01+2.58,quad_segs=3))
   for id,h,t,r,_ in d[1]:
    pred.append(area(mundo(r)));perfiles.append((id,h,t))
   for t,r in d[2]:
    if t<=5 and len(r)>2:obs.append(area(mundo(r)))
    elif len(r)>1:obs.append(LineString(mundo(r)).buffer(1.46 if t in [7,8] else 1.05,quad_segs=2))
   for x,z,*_ in d[3]:arboles.append((x*.1,z*.1))
   for r in d[4]:
    m=mundo(r)
    for (x,z),(a,b) in zip(m,m[1:]):
     L=math.hypot(a-x,b-z)
     if L<3.9:continue
     u=(a-x)/L;v=(b-z)/L
     # Trabajar por muestras de 1,3 m a lo largo del bordillo.
     n=max(2,round((L-1.8)/1.3))
     paso=(L-1.8)/n
     for q in range(n):
      s=.9+paso*q
      sitios.append([i,j,len(bordes),x+u*s-v*2.68,z+v*s+u*2.68,u,v,paso])
     bordes.append(L)
   for x,z,a,w,*_ in d[6]:
    obs.append(Point(x*.1,z*.1).buffer(min(10,w*.05+1),quad_segs=3))
 ocupada(obs)
 print('Predios, exclusiones, puntos',len(pred),len(obs),len(sitios),flush=True)
 return sh.STRtree(pred),np.array(perfiles),sh.STRtree(obs),sh.STRtree(sh.points(arboles)),np.asarray(sitios)
pred,perfiles,obs,arboles,A=leer()
def buscar():
 # Primer predio que enfrenta el punto, incluyendo huellas de otras teselas.
 profundo=np.full(len(A),np.inf);dueño=np.full(len(A),-1)
 orig=np.stack([A[:,3]+A[:,5]*A[:,7]*.5,A[:,4]+A[:,6]*A[:,7]*.5],axis=1)
 fin=orig+np.stack([-A[:,6],A[:,5]],axis=1)*12
 for n in range(0,len(A),16000):
  o=orig[n:n+16000];rayos=sh.linestrings(np.stack([o,fin[n:n+16000]],axis=1))
  a,b=pred.query(rayos,predicate='intersects')
  d=sh.distance(sh.points(o[a]),sh.intersection(pred.geometries[b],rayos[a]))
  np.minimum.at(profundo,n+a,d)
  m=d==profundo[n+a]
  dueño[n+a[m]]=b[m]
 return dueño,profundo
ids,ds=buscar()
# Comprobar la huella completa con un margen, no sólo el centro.
ancho=np.minimum(4.3,np.floor((ds-.57)*10)*.1)
valido=(ids>=0)&(ancho>=.74)
def cajas(k):
 x,z,u,v,p=A[k,3:].T
 P=np.stack([x,z],axis=1)
 Q=P+np.stack([u*p,v*p],axis=1)
 H=np.stack([-v*ancho[k],u*ancho[k]],axis=1)
 return sh.polygons(np.stack([P,Q,Q+H,P+H],axis=1))
for turno in range(2):
 ix=np.flatnonzero(valido)
 malas=[]
 for j in range(0,len(ix),24000):
  k=ix[j:j+24000];r=cajas(k)
  for tree in [obs,pred]:
   a,b=tree.query(r,predicate='intersects');malas.extend(k[a])
 malas=np.unique(np.asarray(malas,int))
 if not turno:
  ancho[malas]=np.floor(ancho[malas]*5)*.1
  valido&=ancho>=.74
 else:valido[malas]=False
print('Muestras aptas',int(valido.sum()),flush=True)
def propuestas():
 # Las losas de un mismo frente se agrupan por retiro y parcela.
 k=0
 while k<len(A):
  if not valido[k]:k+=1;continue
  i,j,l,x,z,u,v,p=A[k]
  a=k;h=ancho[k];id=ids[k]
  while k<len(A) and valido[k] and A[k,2]==l and ids[k]==id and abs(ancho[k]-h)<1.75 and (k-a+1)*p<12.4:
   h=min(h,ancho[k]);k+=1
  largo=(k-a)*p
  if largo<2.05:continue
  # Dos extremos centimétricos, un ancho en decímetros y una clase.
  X=x+u*.09;Z=z+v*.09
  B=x+u*(largo-.09);D=z+v*(largo-.09)
  abcd=[round(q*100) for q in [X,Z,B,D]]
  X,Z,B,D=[q*.01 for q in abcd]
  largo=math.hypot(B-X,D-Z);u=(B-X)/largo;v=(D-Z)/largo
  h=round(h*10)*.1
  pol=franja(X,Z,u,v,largo,h)
  if not box(-2900,-3015,2900,2785).contains(pol):continue
  yield int(i),int(j),abcd,h,pol,perfiles[id]
pro=list(propuestas())
polys=np.asarray([p[4] for p in pro],object)
elegido=np.ones(len(pro),bool)
for tree in [pred,obs]:
 a,b=tree.query(polys,predicate='intersects');elegido[a]=False
# Evitar solapamiento entre jardines vecinos en chaflanes y curvas.
a,b=sh.STRtree(polys).query(polys,predicate='intersects')
for x,y in zip(a,b):
 if x<y and elegido[x] and elegido[y]:elegido[y if polys[x].area>=polys[y].area else x]=False
def tapiz(abcd,h):
 if not args.ortos:return -1
 x,z,b,d=[t*.01 for t in abcd];l=math.hypot(b-x,d-z)
 u,v=(b-x)/l,(d-z)/l;verde=0;n=0
 for t in [.14,.32,.5,.68,.86]:
  for f in [.22,.53,.84]:
   rgb=muestra(x+u*l*t-v*h*f,z+v*l*t+u*h*f)
   if rgb is None:continue
   r,g,b0,nir=map(float,rgb)
   if nir+r<35:continue
   n+=1
   ndvi=(nir-r)/(nir+r)
   verde+=int(ndvi>.14 or (ndvi>.035 and g>r*1.045 and g>b0*1.04 and 2*g-r-b0>10))
 return verde/n if n>=5 else -1
salida={};res=Counter();rows=[]
for k in np.flatnonzero(elegido):
 i,j,co,h,P,(id,plantas,uso)=pro[k]
 arbol=bool(len(arboles.query(P,predicate='dwithin',distance=.4)))
 v=tapiz(co,h)
 # Si sólo hay indicios catastrales se distinguen retiros residenciales,
 # comerciales e institucionales. Un acceso o vitrina no recibe setos.
 jardin=v>=.34 or (v<0 and uso in (0,1,5) and h>=1.1)
 tipo=(1 if arbol else 2 if h>1.55 and v>.53 and uso in (0,1,4,5,7) else 1) if jardin else (3 if uso in (2,3,4,7) else 0)
 if arbol:tipo=1
 a,b,c,d=co
 ox=i*25600;oz=j*25600-11500
 salida.setdefault((i,j),[]).append([a-ox,b-oz,c-a,d-b,round(h*10),tipo])
 res[tipo]+=1;res['muestras de orto']+=int(v>=0)
 rows.append([round(P.centroid.x,2),round(P.centroid.y,2),['losas','cesped','jardin','adoquin'][tipo]])
print(len(rows),len(salida),res,round(sh.area(polys[elegido]).sum()),flush=True)
with (args.cache/'detalles.csv').open('w') as f:
 w=csv.writer(f);w.writerow(['x','z','tipo']);w.writerows(rows)
crece=0
for i in range(-11,12):
 for j in range(-11,12):
  file=root/f'{i}_{j}.bin'
  data=json.loads(gzip.decompress(file.read_bytes()))[:8]
  nuevas=salida.get((i,j),[])
  if nuevas:data.append(nuevas)
  elif len(json.loads(gzip.decompress(file.read_bytes())))==8:continue
  bruto=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
  blob=gzip.compress(bruto,compresslevel=9,mtime=0);crece+=len(blob)-file.stat().st_size
  if args.guardar:file.write_bytes(blob)
print('Incremento en bytes',crece)
