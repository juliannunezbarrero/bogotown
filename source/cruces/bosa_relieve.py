"""Relieve 2025 de IDECA (CC BY 4.0) bajo el Hospital de Bosa nuevo, de las muestras de 8 m ya bajadas.

  uv run -q --with numpy python source/cruces/bosa_relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz

SRTM (año 2000) tenía ahí una loma falsa: el lote iba de -15 a -3,6 m y es plano, a -10 m. Lee datos/franja_bosa.json
con el formato de relieve_ideca.py (cajas, puro, orilla) y escribe relieve_bosa.json.gz, que aplica relieve_ideca.mjs."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
datos=Path(__file__).resolve().parent/'datos';f=json.loads((datos/'franja_bosa.json').read_text());puro,orilla=f['puro'],f['orilla']
Z=np.load(sys.argv[1]);G=int(Z['u0'])*96-51;H=int(Z['v0'])*96-51;q=Z['final'];filas=[]
a,b=[min(c[k] for c in f['cajas']) for k in(0,1)];c,d=[max(e[k] for e in f['cajas']) for k in(2,3)]
for gz in range(math.floor((b-orilla+115)/8),math.ceil((d+orilla+115)/8)+1):
 z=gz*8-115;cotas=[];pesos=[];g0=None
 for gx in range(math.floor((a-orilla)/8),math.ceil((c+orilla)/8)+1):
  x=gx*8;r=min(math.hypot(max(0,x0-x,x-x1),max(0,z0-z,z-z1)) for x0,z0,x1,z1 in f['cajas']);t=min(1,max(0,(orilla-r)/(orilla-puro)));w=round(255*t*t*(3-2*t))
  if not w:continue
  v=float(q[gz-H,gx-G]);assert math.isfinite(v)
  if g0 is None:g0=gx
  cotas.append(round(v*40));pesos.append(w)
 if cotas:filas.append([gz,g0,cotas,pesos])
s=datos/'relieve_bosa.json.gz';s.write_bytes(gzip.compress(json.dumps(filas,separators=(',',':')).encode(),9,mtime=0))
print('muestras',sum(len(r[2]) for r in filas),'bytes',s.stat().st_size)
