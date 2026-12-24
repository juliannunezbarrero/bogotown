"""Escribe datos/franja_cordoba.json: dónde manda el MDT 2025 junto al canal Córdoba y qué se aplana. Idempotente.

  uv run -q --with numpy,scipy,pillow python source/cruces/franja_cordoba.py CARPETA   (baldosas de ~2 m, <u>_<v>.tif)

Calles y edificios al borde de la zanja quedan a la cota que IDECA da en su eje: con una muestra cada 8 m la zanja
se metía bajo ellos y los ladeaba. El cauce va de último, para que siga abierto. No baja nada: sólo lee."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from PIL import Image
AQUI=Path(__file__).resolve().parent;C=Path(sys.argv[1]);D=.889**2+.4579**2
tejas=[]
for u in (-5,-4,-3):
 for v in (-6,-5,-4):
  p=C/f'{u}_{v}.tif'
  if p.exists():
   im=Image.open(p);a=np.array(im,float);tejas.append((a,im.tag_v2[33922],im.tag_v2[33550]))
def cota(x,z):
 lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
 for a,t,s in tejas:
  i,j=int((lo-t[3])/s[0]),int((t[4]-la)/s[1])
  if 1<i<a.shape[1]-2 and 1<j<a.shape[0]-2:
   q=a[j-1:j+2,i-1:i+2];q=q[(q>2300)&(q<4000)]
   if q.size:return float(np.median(q))-2550
# Trazo del canal en OpenStreetMap (ODbL), ways 24446138 y 28280170, y el del canal que le llega por la Calle 129B.
canal=json.loads((AQUI/'datos/canal_cordoba.json').read_text());canal.pop('nota')
def pasos(r,d):
 for a,b in zip(r,r[1:]):
  l=math.dist(a,b);n=max(1,math.ceil(l/d))
  for k in range(n):yield [[a[i]+(b[i]-a[i])*t for i in (0,1)] for t in (k/n,(k+1)/n)]
lejos=lambda p,r:min(math.dist(p,[a[i]+(b[i]-a[i])*min(1,max(0,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(math.dist(a,b)**2 or 1))) for i in (0,1)]) for a,b in zip(r,r[1:]))
dentro=lambda x,z:-3230<x<-2770 and -3880<z<-3190
cerca=lambda p,m:min(lejos(p,r) for r in canal.values())<m
# Bajo la calzada y 9 m más: la muestra de 8 m del juego no alcanza a bajar antes del bordillo.
ANCHO=9;calles,casas=[],[]
for i in range(-14,-9):
 for j in range(-16,-11):
  p=next((q for d in ('urbana/','','norte/') if (q:=AQUI.parents[1]/f'dist/ciudad/{d}{i}_{j}.bin').exists()),None)
  if not p:continue
  d=json.loads(gzip.decompress(p.read_bytes()))
  for via in d[0]:
   r=[[v/10 for v in q] for q in via[3]]
   for a,b in pasos(r,12):
    m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
    if not dentro(*m) or not cerca(m,45):continue
    h=sorted(c for q in (a,m,b) if (c:=cota(*q)) is not None)
    # Sobre el puente IDECA ya trae la calle; si por algo diera el fondo, se toma la calle vecina.
    if h and h[-1]>-1.5:calles.append([round(via[0]/100+ANCHO+(6 if cerca(m,16) else 0),1),[[round(v,1) for v in q] for q in (a,b)],round(h[-1],2)])
  for e in d[1]:
   r=np.array(e[3],float)/10;c=r.mean(0)
   if len(r)<3 or not dentro(*c) or not cerca(c,30):continue
   u,s,vt=np.linalg.svd(r-c,full_matrices=False);t=(r-c)@vt.T;w=(t[:,1].max()-t[:,1].min())/2;L=(t[:,0].max()-t[:,0].min())/2
   a,b=c-vt[0]*max(0,L-w/2),c+vt[0]*max(0,L-w/2);h=[q for x,z in (a,c,b) if (q:=cota(x,z)) is not None]
   if h and max(h)>-1.5:casas.append([round(w+2,1),[[round(float(v),1) for v in q] for q in (a,b)],round(float(np.median([q for q in h if q>-1.5])),2)])
cruza=lambda q:cerca([(q[1][0][i]+q[1][1][i])/2 for i in (0,1)],9)
cauce=[]
for n,(r,w,h) in {'cordoba':(canal['cordoba'],4.5,-4.6),'prado':(canal['prado'],2,-2.4)}.items():
 for a,b in pasos(r,12):
  m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  if dentro(*m) and not any(lejos(m,q[1])<q[0]-(2 if cruza(q) else 8) for q in calles):cauce.append([w,[[round(v,1) for v in q] for q in (a,b)],h])
f={'nota':'Lo escribe franja_cordoba.py','cajas':[[-3200,-3900,-2800,-3200]],'puro':0,'orilla':60,'sobreIdeca':True,
 'respeta':[[-3600,-4400,-2400,-3915,130],[-2946,-3915,-2400,-3585,20],[-3500,-3915,-3075,-3585,45]],'alisar':casas+calles+cauce}
(AQUI/'datos/franja_cordoba.json').write_text(json.dumps(f,separators=(',',':'),ensure_ascii=False)+'\n')
print('calles',len(calles),'casas',len(casas),'cauce',len(cauce))
