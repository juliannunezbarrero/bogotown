"""Relieve 2025 de IDECA (CC BY 4.0) para el Country Club, el Parque El Country y las calles de alrededor.

  uv run -q --with numpy,scipy python source/cruces/country_relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz [--medir]

Lee datos/franja_country.json, con el formato de relieve_ideca.py y dos diferencias: usa las muestras de 8 m ya
bajadas, y en `alisar` y `agua` cada huella puede llevar cota fija:
  alisar [[semiancho, eje], ...]   la calle sobre un canal se rellena desde sus lados, en una sola superficie
  agua   [[cota, anillo], ...]     lámina plana; null toma la cota baja que IDECA midió en el espejo
Escribe relieve_country.json.gz, que aplica relieve_ideca.mjs, y country_fijas.json, que aplica country_relieve.mjs. Con --medir compara calles antes y después."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
AQUI=Path(__file__).resolve().parent;RAIZ=AQUI.parents[1];datos=AQUI/'datos'
Zp=np.load(sys.argv[1]);G0=int(Zp['u0'])*96-51;H0=int(Zp['v0'])*96-51
f=json.loads((datos/'franja_country.json').read_text());cajas=f['cajas'];a,b=[min(q[k] for q in cajas) for k in(0,1)];c,d=[max(q[k] for q in cajas) for k in(2,3)];puro,orilla=f['puro'],f['orilla'];M=60
g0,g1=math.floor((a-orilla)/8)-M,math.ceil((c+orilla)/8)+M;h0,h1=math.floor((b-orilla+115)/8)-M,math.ceil((d+orilla+115)/8)+M
corte=np.s_[h0-H0:h1-H0,g0-G0:g1-G0];hoy=Zp['hoy'][corte].astype(float);ideca=Zp['crudo'][corte].astype(float)
X,Z=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
def lejos(eje):
 r=np.full(X.shape,1e9)
 for (x,z),(u,w) in zip(eje,eje[1:]):
  dx,dz=u-x,w-z;t=np.clip(((X-x)*dx+(Z-z)*dz)/(dx*dx+dz*dz or 1),0,1);r=np.minimum(r,np.hypot(X-x-t*dx,Z-z-t*dz))
 return r
def dentro(r):
 s=np.zeros(X.shape,bool)
 for (x,z),(u,w) in zip(r,r[1:]+r[:1]):
  if z!=w:s^=((z>Z)!=(w>Z))&(X<(u-x)*(Z-z)/(w-z)+x)
 return s
def membrana(q,m):
 """Superficie única y suave en la huella m, apoyada en su borde."""
 q=q.copy();s=nd.distance_transform_edt(m,return_indices=True)[1];q[m]=q[s[0],s[1]][m]
 for _ in range(4000):
  n=(np.roll(q,1,0)+np.roll(q,-1,0)+np.roll(q,1,1)+np.roll(q,-1,1))/4;e=np.abs(n-q)[m].max();q[m]=n[m]
  if e<5e-4:break
 return q
n=ideca.copy();tapa=np.zeros(X.shape,bool)
for w,eje in f.get('alisar',[]):tapa|=lejos(eje)<=w
if tapa.any():n=membrana(n,tapa)
# El espejo queda plano hasta la orilla; el talud empieza una muestra afuera.
plano=np.zeros(X.shape,bool)
for cota,r in f.get('agua',[]):
 m=dentro(r);v=float(np.percentile(ideca[m],30)) if cota is None else cota
 print('lago',[round(sum(p[k] for p in r)/len(r)) for k in(0,1)],'cota',round(v,2),'IDECA',round(float(ideca[m].min()),2),round(float(ideca[m].max()),2),'antes',round(float(hoy[m].min()),2),round(float(hoy[m].max()),2))
 o=nd.binary_dilation(m,np.ones((3,3)))&~plano;n[o]=v;plano|=o
# El talud, de dos muestras, se hace al final: así el de un lago no levanta el espejo del vecino.
talud=nd.binary_dilation(plano,np.ones((3,3)),2)
if plano.any():n=membrana(n,talud&~plano)
D=np.min([np.hypot(np.maximum(0,np.maximum(p-X,X-r)),np.maximum(0,np.maximum(q-Z,Z-s))) for p,q,r,s in cajas],0);t=np.clip((orilla-D)/(orilla-puro),0,1);w=np.round(255*t*t*(3-2*t)).astype(int)
urbana=lambda i,j:(RAIZ/f'dist/ciudad/urbana/mdt/{i}_{j}.bin').exists()
fijo=np.array([[any(not urbana(i,j) for i in range(math.floor((g+51)/96)-1,math.ceil((g-51)/96)+2) for j in range(math.floor((h+51)/96)-1,math.ceil((h-51)/96)+2) if abs(g-96*i)<=51 and abs(h-96*j)<=51) for g in range(g0,g1)] for h in range(h0,h1)])
final=np.where(fijo&~talud,hoy,np.where(fijo,n,hoy+(n-hoy)*w/255))
r=[]
for j in range(X.shape[0]):
 k=np.nonzero(w[j])[0]
 if len(k):r.append([h0+j,int(g0+k[0]),[int(round(v*40)) for v in n[j,k[0]:k[-1]+1]],[int(v) for v in w[j,k[0]:k[-1]+1]]])
if '--medir' not in sys.argv:
 s=datos/'relieve_country.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));print('muestras',sum(len(q[2]) for q in r),'bytes',s.stat().st_size)
 # La punta sur de un lago cae en páginas que ya eran de IDECA: las aplica country_relieve.mjs.
 (datos/'country_fijas.json').write_text(json.dumps([[h0+int(j),g0+int(k),int(round(n[j,k]*40))] for j,k in zip(*np.nonzero(fijo&talud))],separators=(',',':')))
# --- Calles: hondonada bajo la cuerda de 56 m, rampa en 24 m y pendiente transversal entre bordillos.
en=lambda q,x,z:nd.map_coordinates(q,[(np.asarray(z)+115)/8-h0,np.asarray(x)/8-g0],order=1,mode='nearest')
nuevas={'hondonada':[],'rampa':[],'transversal':[]};cuenta={k:[0,0] for k in nuevas}
for i in range(math.floor((a-orilla)/256),math.ceil((c+orilla)/256)+1):
 for j in range(math.floor((b-orilla)/256),math.ceil((d+orilla)/256)+2):
  p=next((q for e in('urbana/','','norte/') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None)
  if not p:continue
  for v in json.loads(gzip.decompress(p.read_bytes()))[0]:
   P=np.array(v[3],float)/10;L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
   if L[-1]<8:continue
   s=np.arange(0,L[-1],4.);x=np.interp(s,L,P[:,0]);z=np.interp(s,L,P[:,1]);A,B=en(hoy,x,z),en(final,x,z)
   def anota(tipo,k,viejo,nuevo,tope):
    cuenta[tipo][0]+=viejo>tope;cuenta[tipo][1]+=nuevo>tope
    if nuevo>tope and viejo<=tope:nuevas[tipo].append((v[2],round(x[k]),round(z[k]),round(float(viejo),3),round(float(nuevo),3)))
   for k in range(7,len(s)-7):anota('hondonada',k,(A[k-7]+A[k+7])/2-A[k],(B[k-7]+B[k+7])/2-B[k],1.2)
   for k in range(0,len(s)-6,3):anota('rampa',k,abs(A[k+6]-A[k])/24,abs(B[k+6]-B[k])/24,.08)
   for k in range(len(s)-1):
    u,q=x[k+1]-x[k],z[k+1]-z[k];l=math.hypot(u,q) or 1;h=v[0]/100;e=(x[k]-q/l*h,z[k]+u/l*h,x[k]+q/l*h,z[k]-u/l*h)
    anota('transversal',k,abs(en(hoy,[e[0]],[e[1]])[0]-en(hoy,[e[2]],[e[3]])[0])/(2*h),abs(en(final,[e[0]],[e[1]])[0]-en(final,[e[2]],[e[3]])[0])/(2*h),.05)
for t,l in nuevas.items():
 print(t,'puntos antes y después',cuenta[t],'nuevos',len(l));vistos=[]
 for q in sorted(l,key=lambda q:-q[4]):
  if all(math.hypot(q[1]-o[1],q[2]-o[2])>25 for o in vistos):vistos.append(q)
 for q in vistos[:60]:print('  ',*q)
