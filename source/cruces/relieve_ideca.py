"""Muestras del MDT 2025 de IDECA (CC BY 4.0) para la franja de una zona de source/cruces.

  uv run -q --with numpy,scipy,pillow python source/cruces/relieve_ideca.py <zona> [carpeta de baldosas]

Lee source/cruces/datos/franja_<zona>.json:
  {"puro":110,"orilla":300,"ejes":[[[x,z],...],...],"cajas":[[x0,z0,x1,z1],...],"alisar":[[semiancho,[[x,z],...]],...]}
Hasta `puro` metros de un eje o de una caja (0 dentro de ella) manda IDECA; de ahí a `orilla` se funde con
lo que había. `ejes`, `cajas` y `alisar` son opcionales. En `alisar` van
los tableros bajo los que IDECA dejó una loma o un surco: esa huella se rellena desde sus lados o, con un
tercer dato, a esa cota sobre 2550.
`respeta` ([[x0,z0,x1,z1,m],...], opcional): cajas con relieve propio, que no se toca. El peso baja a cero en los m
metros antes de cada una, para que no quede un escalón en su orilla.
`sobreIdeca` (opcional): también cambia páginas que ya eran de IDECA. Sólo el canal Córdoba, donde quedaron corridas.
Escribe relieve_<zona>.json.gz: [gz, gx inicial, cotas en 1/40 m sobre 2550, pesos de 0 a 255].
Lo aplica source/cruces/relieve_ideca.mjs. Mismo filtro de source/terreno.py: gaussiana de unos 4 m
sobre píxeles de 2 m y una muestra cada 8 m; los vacíos (cota 0) no cuentan."""
import gzip,json,subprocess,sys,urllib.parse
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
zona=sys.argv[1];datos=Path(__file__).resolve().parent/'datos'
cache=Path(sys.argv[2] if len(sys.argv)>2 else '/tmp/ideca');cache.mkdir(parents=True,exist_ok=True)
f=json.loads((datos/f'franja_{zona}.json').read_text());puro,orilla=f['puro'],f['orilla']
URL='https://serviciosgis.catastrobogota.gov.co/image/rest/services/Imagenes/modelodigitalterreno2025funcion/ImageServer/exportImage?'
D=.889**2+.4579**2;S=.000018
def ll(x,z):return -74.0526848+(.889*x-.4579*z)/(110954*D),4.6771797+(-.4579*x-.889*z)/(110585*D)
def lejos(X,Z,seg,tope):
 d=np.full(X.shape,1e9)
 for (x,z),(a,b) in seg:
  if max(x,a)<X[0,0]-tope or min(x,a)>X[0,-1]+tope or max(z,b)<Z[0,0]-tope or min(z,b)>Z[-1,0]+tope:continue
  dx,dz=a-x,b-z;t=np.clip(((X-x)*dx+(Z-z)*dz)/(dx*dx+dz*dz or 1),0,1);d=np.minimum(d,np.hypot(X-x-t*dx,Z-z-t*dz))
 return d
tramos=lambda e:list(zip(e,e[1:]))
def baldosa(u,v):
 """Cota cada 2 m de la baldosa de 96 x 96 muestras, con 80 m de margen para alisar."""
 M=40;x=np.arange(-M,96*4+M)*2+u*768;z=np.arange(-M,96*4+M)*2+v*768-115
 X,Z=np.meshgrid(x,z);lo,la=ll(X,Z)
 l0,b0=lo.min()-4*S,la.min()-4*S;w,h=int((lo.max()-l0)/S)+6,int((la.max()-b0)/S)+6
 p=cache/f'{u}_{v}_m80.tif'
 if not p.exists():
  q=dict(bbox=f'{l0:.9f},{b0:.9f},{l0+w*S:.9f},{b0+h*S:.9f}',bboxSR=4326,imageSR=4326,size=f'{w},{h}',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',renderingRule='{"rasterFunction":"None"}',f='image')
  t=p.with_suffix('.part');subprocess.run(['curl','-fsSL','--max-time','120','--retry','3',URL+urllib.parse.urlencode(q),'-o',str(t)],check=True);t.rename(p)
 a=np.array(Image.open(p))[::-1];assert a.shape==(h,w),a.shape
 ok=np.isfinite(a)&(a>2300)&(a<4000);c=[(la-b0)/S-.5,(lo-l0)/S-.5]
 m=np.where(nd.map_coordinates(ok.astype('f4'),c,order=1)>.999,1.,0.)
 e=nd.map_coordinates(np.where(ok,a,2550)-2550,c,order=1)
 tapa=np.zeros(m.shape,bool)
 for w2,eje,*cota in f.get('alisar',[]):
  if not cota:tapa|=lejos(X,Z,tramos(eje),w2+20)<=w2
 m[tapa]=0
 for w2,eje,*cota in f.get('alisar',[]):
  if cota:q=lejos(X,Z,tramos(eje),w2+20)<=w2;e[q]=cota[0];m[q]=1
 # Los huecos chicos y las huellas de `alisar` toman el promedio de su borde a una escala mayor.
 den=nd.gaussian_filter(m,2.1);r=nd.gaussian_filter(e*m,2.1)/np.maximum(den,1e-6)
 for s in (6,12,20):
  d2=nd.gaussian_filter(m,s);r=np.where(den<.5,nd.gaussian_filter(e*m,s)/np.maximum(d2,1e-6),r);den=np.where(den<.5,d2*2,den)
 return r[M:-M:4,M:-M:4],den[M:-M:4,M:-M:4]>.1
seg=[s for e in f.get('ejes',[]) for s in tramos(e)];cajas=f.get('cajas',[])
P=np.array([p for e in f.get('ejes',[]) for p in e]+[q for a,b,c,d in cajas for q in ((a,b),(c,d))],float);U=lambda x:int(np.floor(x/768))
filas={};vacias=0
for v in range(U(P[:,1].min()-orilla+115),U(P[:,1].max()+orilla+115)+1):
 for u in range(U(P[:,0].min()-orilla),U(P[:,0].max()+orilla)+1):
  X,Z=np.meshgrid(np.arange(96)*8+u*768,np.arange(96)*8+v*768-115)
  d=lejos(X,Z,seg,orilla)
  for a,b,c,e in cajas:d=np.minimum(d,np.hypot(np.maximum(0,np.maximum(a-X,X-c)),np.maximum(0,np.maximum(b-Z,Z-e))))
  t=np.clip((orilla-d)/(orilla-puro),0,1);w=255*t*t*(3-2*t)
  for a,b,c,e,m in f.get('respeta',[]):
   t=np.clip(np.hypot(np.maximum(0,np.maximum(a-X,X-c)),np.maximum(0,np.maximum(b-Z,Z-e)))/m,0,1);w=w*t*t*(3-2*t)
  w=np.round(w).astype(int)
  if not w.any():continue
  c,ok=baldosa(u,v);vacias+=int((~ok&(w>0)).sum());w=np.where(ok,w,0)
  for j in range(96):
   for i in np.nonzero(w[j])[0]:filas.setdefault(v*96+j,{})[int(u*96+i)]=(int(round(float(c[j,i])*40)),int(w[j,i]))
r=[]
for gz in sorted(filas):
 k=sorted(filas[gz]);i=0
 while i<len(k):
  n=i
  while n+1<len(k) and k[n+1]==k[n]+1:n+=1
  r.append([gz,k[i],[filas[gz][q][0] for q in k[i:n+1]],[filas[gz][q][1] for q in k[i:n+1]]]);i=n+1
s=datos/f'relieve_{zona}.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0))
print(zona,'muestras',sum(len(q[2]) for q in r),'sin dato en IDECA',vacias,'bytes',s.stat().st_size)
