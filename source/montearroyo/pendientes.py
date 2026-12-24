"""Pendiente en 24 m de las calles que ya estaban, en la orilla del relieve: antes, ahora e IDECA 2025, punto por punto.
  uv run -q --with numpy,scipy python -I source/montearroyo/pendientes.py ~/bogotown-t-datos/relieve2025/resultado.npz [todo]"""
import sys,runpy,io,contextlib
import numpy as np
from pathlib import Path
A=Path(__file__).resolve().parent;todo='todo' in sys.argv;sys.argv=[str(A/'relieve.py'),sys.argv[1],'--medir']
with contextlib.redirect_stdout(io.StringIO()):g=runpy.run_path(str(A/'relieve.py'))
en,recorrer,celda=g['en'],g['recorrer'],g['celda'];C={}
for i in range(-1,5):
 for j in range(-30,-17):
  for v in celda(i,j)[0]:
   x,z,s=recorrer(np.array(v[3])/10,4)
   H=[en(q,x,z) for q in (g['hoy'],g['final'],g['natural'])]
   for k in range(len(s)-6):
    p=[100*abs(h[k+6]-h[k])/(s[k+6]-s[k]) for h in H]
    if np.isfinite(p).all() and abs(H[0]-H[1])[k:k+7].max()>.03:C.setdefault((v[2],i,j),[]).append((p[1]-p[0],*p,x[k],z[k]))
for (n,i,j),l in sorted(C.items(),key=lambda q:-max(p[0] for p in q[1])):
 m=max(l);malo=[p for p in l if p[2]>10 and p[2]>p[1]+2 and (todo or p[2]>p[3]+1)]
 if malo or todo:
  p=max(malo or l,key=lambda p:p[2]-p[1]);print(f'{n:18}{i}_{j}  {len(malo):3} puntos; peor en {p[4]:.0f},{p[5]:.0f}: antes {p[1]:.0f} ahora {p[2]:.0f} IDECA {p[3]:.0f};  máximo de la calle: antes {max(q[1] for q in l):.0f} ahora {max(q[2] for q in l):.0f} IDECA {max(q[3] for q in l):.0f}')
