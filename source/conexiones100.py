"""Añade las calzadas a ras de la calle 100 al regenerar los sectores."""
import gzip,json,sys
from pathlib import Path
from shapely.geometry import LineString,box
from shapely import get_parts
vias=json.loads(Path(sys.argv[1]).read_text())[0]
base=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
for i in [4,5]:
 for j in [-4,-3]:
  archivo=base/f'{i}_{j}.bin'
  datos=json.loads(gzip.decompress(archivo.read_bytes()))
  rect=box(i*256-128,j*256-243,i*256+128,j*256+13)
  cambio=False
  for k in [264,5152,39035]:
   t,eje=vias[k]
   assert t['name']=='Avenida Calle 100'
   for parte in get_parts(LineString(eje).intersection(rect)):
    if parte.length<.2:continue
    p=[[round(x*10),round(y*10)] for x,y in parte.coords]
    via=[360,2,t['name'],p,1]
    if via not in datos[0]:
     datos[0].append(via)
     cambio=True
  if cambio:archivo.write_bytes(gzip.compress(json.dumps(datos,separators=(',',':'),ensure_ascii=False).encode(),mtime=0))
