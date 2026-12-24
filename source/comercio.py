"""Añade directorios de locales y pasos peatonales a las celdas. Ejecutar después de ciudad.py."""
import math,json,sys,gzip
from pathlib import Path
from collections import Counter
root=Path(sys.argv[1])
dst=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
W,sites=json.loads((root/'osm.json').read_text())
# Los primeros seis campos se conservan para compatibilidad. El último índice
# selecciona una familia de escaparate en locales.js a partir de la ficha OSM.
familias={
 4:'car_repair car_parts tyres car motorcycle motorcycle_repair',
 5:'clothes shoes fabric tailor fashion_accessories leather second_hand',
 6:'furniture bed interior_decoration lighting kitchen carpet curtain antiques',
 7:'bakery pastry confectionery cake chocolate',
 8:'convenience supermarket butcher greengrocer grocery deli seafood beverages cheese dairy general health_food frozen_food',
 9:'hairdresser beauty barber',
 10:'hardware doityourself paint trade tiles building_materials electrical flooring locksmith',
 11:'stationery books copyshop printing',
 12:'bicycle',13:'hotel',14:'mobile_phone computer electronics',
 15:'dry_cleaning laundry',16:'coffee tea cafe',17:'bar pub',18:'fast_food',
 19:'alcohol wine'
}
tipos={k:i for i,valores in familias.items() for k in valores.split()}
def especialidad(t,clase):
 if clase in (2,3):return clase
 if clase==1:return tipos.get(t.get('amenity'),1)
 return tipos.get(t.get('shop') or t.get('tourism'),0)

if '--especialidades' in sys.argv:
 # Amplía las celdas ya colocadas sin rehacer sus cruces, huellas ni árboles.
 por_nombre={}
 for t,p in sites:
  if t.get('shop') in ('no','vacant','weapons','erotic','yes'):continue
  if t.get('shop') or t.get('amenity') in ('cafe','fast_food','bank','restaurant','pub','bar','pharmacy','theatre','cinema') or t.get('tourism') in ('museum','hotel'):
   por_nombre.setdefault(t.get('name','').strip(),[]).append((t,p))
 total=Counter();cambios=[]
 for f in sorted(dst.glob('*_*.bin')):
  antes=gzip.decompress(f.read_bytes())
  d=json.loads(antes)
  if not d[6]:continue
  for r in d[6]:
   x,z,a,w,clase,nombre=r[:6]
   distancia=lambda item:math.hypot(x/10-item[1][0],z/10-item[1][1])
   t,p=min(por_nombre[nombre],key=distancia)
   assert distancia((t,p))<=18.1,(nombre,f)
   r[6:]=[especialidad(t,clase)]
   total[r[6]]+=1
  despues=json.dumps(d,separators=(',',':'),ensure_ascii=False).encode()
  if despues!=antes:cambios.append((f,antes,gzip.compress(despues,9,mtime=0)))
 for f,antes,datos in cambios:
  assert gzip.decompress(f.read_bytes())==antes,f
  f.write_bytes(datos)
 print(len(cambios),'celdas actualizadas',sum(total.values()),'escaparates',total)
 sys.exit()

from shapely import STRtree,LineString,Point,Polygon
tiles={}
lotes=[];frentes=[];dueno=[];ejes=[];espacio=[];pasos=[];usados=[]
for f in sorted(dst.glob('*_*.bin')):
 d=tiles[f]=json.loads(gzip.decompress(f.read_bytes()))[:6]+[[],[]]
 for id,pisos,tipo,r,edges in d[1]:
  ring=[(x/10,z/10) for x,z in r]
  poly=Polygon(ring)
  if not poly.is_valid:continue
  for k in edges:
   l=LineString([ring[k],ring[(k+1)%len(r)]])
   if l.length<3.8:continue
   lotes.append(poly);frentes.append(l);dueno.append(d);usados.append([])
 for w,c,n,r,*extra in d[0]:
  l=LineString([(x/10,z/10) for x,z in r]);ejes.append(l);espacio.append(w/100)
rt=STRtree(ejes);rf=STRtree(frentes)
num=0
for t,pt in sites:
 nombre=t.get('name','').strip()
 if not 2<=len(nombre)<=35 or nombre[0].isdigit() or nombre.startswith(('Banco de Bogotá -','Parqueadero','Cajero','Estación','Consultorio')):continue
 if not t.get('shop') and t.get('amenity') not in ('cafe','fast_food','bank','restaurant','pub','bar','pharmacy','theatre','cinema') and t.get('tourism') not in ('museum','hotel'):continue
 if t.get('shop') in ['no','vacant','weapons','erotic','yes']:continue
 a=Point(pt);opts=[]
 for k in rf.query(a,predicate='dwithin',distance=18):
  l=frentes[k]
  if lotes[k].distance(a)>3:continue
  d=l.distance(a)
  opts.append((d+lotes[k].distance(a)*6,k))
 if not opts:continue
 _,k=min(opts);l=frentes[k]
 w=round(min(6.8,max(2.3,1.05+len(nombre)*.252),l.length-.6),1)
 v=max(.3+w/2,min(l.length-.3-w/2,l.project(a)))
 if any(abs(v-u)<(w+b)/2+.45 for u,b in usados[k]):continue
 x,z=l.interpolate(v).coords[0]
 (x1,z1),(x2,z2)=l.coords
 ang=math.atan2(z2-z1,x2-x1)
 clase=1 if t.get('amenity') in ('cafe','bar','pub','restaurant','fast_food') else 2 if t.get('amenity')=='pharmacy' else 3 if t.get('amenity')=='bank' else 0
 dueno[k][6].append([round(x*10),round(z*10),round(ang*1000),round(w*10),clase,nombre,especialidad(t,clase)])
 usados[k].append([v,w]);num+=1
pasadas=set();n=0
for f,d in tiles.items():
 for w,cat,nombre,r,*extra in d[0]:
  if nombre in ['Vía de servicio','Vía local','Conector']:continue
  via=LineString([(x/10,z/10) for x,z in r])
  if via.length<31:continue
  for extremo in [0,1]:
   p=Point(via.coords[-extremo])
   if abs(p.x)<156 and abs(p.y+115)<160:continue
   opciones=[]
   for k in rt.query(p,predicate='dwithin',distance=.25):
    c=ejes[k]
    a=c.interpolate(max(0,c.project(p)-4));b=c.interpolate(min(c.length,c.project(p)+4))
    l=via.interpolate(via.length-9 if extremo else 9)
    ang=math.atan2(l.y-p.y,l.x-p.x)
    if abs(math.sin(math.atan2(b.y-a.y,b.x-a.x)-ang))<.67:continue
    opciones.append(espacio[k])
   if not opciones or (cat==0 and max(opciones)<5 and (round(p.x+p.y)%3)):continue
   r0=max(opciones)+2.42
   q=via.interpolate(via.length-r0 if extremo else r0)
   clave=round(q.x/4),round(q.y/4)
   if clave in pasadas:continue
   pasadas.add(clave);n+=1
   d[7].append([round(q.x*10),round(q.y*10),round(ang*1000),w])
S=0
for f,d in tiles.items():
 b=gzip.compress(json.dumps(d,separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0)
 f.write_bytes(b);S+=len(b)
print(num,'avisos',n,'cruces',S,'bytes')

