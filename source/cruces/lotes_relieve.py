"""Relieve 2025 de IDECA (CC BY 4.0) para lotes sueltos cuyo suelo de SRTM es una loma falsa.

  uv run -q --with numpy,scipy python source/cruces/lotes_relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz <zona> ...

Lee datos/franja_<zona>.json con `cajas`, `puro`, `orilla` y `respeta`, como relieve_ideca.py. Usa las muestras de
8 m ya bajadas y se queda con la forma general: la mediana de 72 m quita los bultos que IDECA deja bajo los
edificios y las zanjas de canales y pasos, que en el juego no tienen puente. Escribe relieve_<zona>.json.gz, que
aplica relieve_ideca.mjs."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
datos=Path(__file__).resolve().parent/'datos'
Zp=np.load(sys.argv[1]);G0=int(Zp['u0'])*96-51;H0=int(Zp['v0'])*96-51;crudo=Zp['crudo']
for zona in sys.argv[2:]:
 f=json.loads((datos/f'franja_{zona}.json').read_text());cajas=f['cajas'];puro,orilla=f['puro'],f['orilla'];M=12
 a,b=[min(q[k] for q in cajas) for k in(0,1)];c,d=[max(q[k] for q in cajas) for k in(2,3)]
 g0,g1=math.floor((a-orilla)/8)-M,math.ceil((c+orilla)/8)+M;h0,h1=math.floor((b-orilla+115)/8)-M,math.ceil((d+orilla+115)/8)+M
 n=crudo[h0-H0:h1-H0,g0-G0:g1-G0].astype(float);assert np.isfinite(n).all(),'hay muestras sin dato'
 n=nd.gaussian_filter(nd.median_filter(n,9),2)
 X,Z=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
 lejos=lambda q:np.hypot(np.maximum(0,np.maximum(q[0]-X,X-q[2])),np.maximum(0,np.maximum(q[1]-Z,Z-q[3])))
 suave=lambda t:(lambda t:t*t*(3-2*t))(np.clip(t,0,1))
 w=255*suave((orilla-np.min([lejos(q) for q in cajas],0))/(orilla-puro))
 for q in f.get('respeta',[]):w=w*suave(lejos(q)/q[4])
 w=np.round(w).astype(int);r=[]
 for j in range(len(w)):
  k=np.nonzero(w[j])[0]
  if len(k):r.append([h0+j,int(g0+k[0]),[int(round(v*40)) for v in n[j,k[0]:k[-1]+1]],[int(v) for v in w[j,k[0]:k[-1]+1]]])
 s=datos/f'relieve_{zona}.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0))
 print(zona,'muestras',sum(len(q[2]) for q in r),'bytes',s.stat().st_size)
