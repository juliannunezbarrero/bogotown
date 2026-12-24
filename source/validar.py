"""Integrity and streaming regression checks for the city. Python standard library."""
from pathlib import Path
from collections import Counter
import math,gzip,json
base=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
def leer(p):return json.loads(gzip.decompress(p.read_bytes()))
tam={}
totales=Counter()
for i in range(-11,12):
 for j in range(-11,12):
  f=base/f'{i}_{j}.bin'
  datos=leer(f)
  assert len(datos) in (8,9),f
  if len(datos)==9:
   for x,z,dx,dz,w,tipo in datos[8]:
    assert all(type(v)==int for v in [x,z,dx,dz,w,tipo]),f
    assert abs(x)<=13100 and abs(z)<=13100 and 180<=math.hypot(dx,dz)<=1230 and 8<=w<=43 and 0<=tipo<=3,f
    totales['retiros']+=1
  tam[i,j]=f.stat().st_size
  for tipo,d in zip(['vias','predios','zonas','arboles','bordes','nodos','avisos','pasos'],datos):
   totales[tipo]+=len(d)
  for ancho,clase,nombre,r,sentido in datos[0]:
   assert len(r)>=2 and sentido in (0,1) and ancho>0 and 0<=clase<=3 and nombre
   assert all(abs(x-2560*i)<=1281 and abs(z+1150-2560*j)<=1281 for x,z in r)
  for id,n,t,r,e in datos[1]:
   assert 1<=n<=65 and 0<=t<=7 and len(r)>=3 and all(0<=a<len(r) for a in e)
  for j0,(x,z,a,w,k,nombre,*giro) in enumerate(datos[6]):
   assert 0<=k<=3 and w>0 and len(nombre)<=35
   assert not giro or len(giro)==1 and isinstance(giro[0],int) and 0<=giro[0]<20
   for X,Z,A,W,*_ in datos[6][:j0]:
    if math.cos((A-a)*.001)<.95:continue
    u,v=math.cos(a*.001),math.sin(a*.001)
    assert abs(v*(X-x)-u*(Z-z))>=5 or abs(u*(X-x)+v*(Z-z))>=(w+W)/2,(f,nombre)
def descomprimir(ruta):return gzip.decompress(ruta.read_bytes())
assert len(descomprimir(base/'relieve.bin'))==242*417*2
for archivo in ['siluetas.bin','siluetasMedias.bin']:
 assert len(descomprimir(base/archivo))%13==0
for i in range(-4,5):
 for j in range(-4,5): assert len(descomprimir(base/'mdt'/f'{i}_{j}.bin'))==103**2*2
v,g,lugares=leer(base/'atlas.bin')
assert len(lugares)==14
print(totales,sum(tam.values()))
for nombre,via,x,z,a,pitch in lugares:
 assert abs(x)<2900 and abs(z+115)<2900
 for radio in [406,530]:
  piezas=[v for (i,j),v in tam.items() if math.hypot(max(0,abs(x-256*i)-128),max(0,abs(z+115-256*j)-128))<=radio]
  assert 0<len(piezas)<35
  print(nombre,radio,len(piezas),sum(piezas))

