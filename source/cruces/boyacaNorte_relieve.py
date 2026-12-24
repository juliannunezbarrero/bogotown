"""Relieve 2025 de IDECA (CC BY 4.0) para la Avenida Boyacá entre las calles 183 y 201, con la vía en su terraplén.

  uv run -q --with numpy,scipy python source/cruces/boyacaNorte_relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz [--medir]

El suelo venía de SRTM, del año 2000: lomas de hasta 10 m donde hay potrero plano. Dentro de `caja` manda IDECA y de ahí a
`orilla` se funde con lo que había. Encima va la vía: IDECA se voló antes de la obra y sólo alcanzó el remate de la 183, que
está 2 m sobre el potrero; el resto se alza `terraplen` metros (supuesto), con rasante suave, calzada sin peralte y separador
un poco más bajo. Escribe relieve_boyacaNorte.json.gz, que aplica relieve_ideca.mjs. No toca las muestras de la zona suba."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
AQUI=Path(__file__).resolve().parent;datos=AQUI/'datos'
f=json.loads((datos/'franja_boyacaNorte.json').read_text());osm=json.loads((AQUI.parent/'boyacaNorte/osm.json').read_text())
Zp=np.load(sys.argv[1]);G0=int(Zp['u0'])*96-51;H0=int(Zp['v0'])*96-51;(a,b,c,d),orilla=f['caja'],f['orilla'];M=8
g0,g1=math.floor((a-orilla)/8)-M,math.ceil((c+orilla)/8)+M;h0,h1=math.floor((b-orilla+115)/8)-M,math.ceil((d+orilla+115)/8)+M
corte=np.s_[h0-H0:h1-H0,g0-G0:g1-G0];hoy=Zp['hoy'][corte].astype(float);ide=Zp['crudo'][corte].astype(float)
X,Z=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
ajena=np.zeros(X.shape,bool)
for gz,gx,cotas,pesos in json.loads(gzip.decompress((datos/'relieve_suba.json.gz').read_bytes())):
 for k,(q,p) in enumerate(zip(cotas,pesos)):
  i,j=gz-h0,gx+k-g0
  if p and 0<=i<X.shape[0] and 0<=j<X.shape[1]:hoy[i,j]+=(q/40-hoy[i,j])*p/255;ajena[i,j]=True
suave=lambda t:t*t*(3-2*t)
def caja(q):return np.hypot(np.maximum(0,np.maximum(q[0]-X,X-q[2])),np.maximum(0,np.maximum(q[1]-Z,Z-q[3])))
w=suave(np.clip((orilla-caja(f['caja']))/orilla,0,1))
for *q,m in f['respeta']:w=w*suave(np.clip(caja(q)/m,0,1))
w[ajena]=0;base=hoy+(ide-hoy)*w
en=lambda q,x,z:nd.map_coordinates(q,[(np.asarray(z)+115)/8-h0,np.asarray(x)/8-g0],order=1,mode='nearest')
V={};[V.setdefault(v['uso'],[]).append(v['r']) for v in osm['vias']]
def unir(l):
 r=list(l[0])
 for q in l[1:]:r+=q[1:]
 return r
def pasos(r,p=4.):
 P=np.array(r,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],max(2,round(L[-1]/p)+1));return np.c_[np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1])],s
norte,sN=pasos(unir(V['avenida'][:3]));sur,_=pasos(unir(V['avenida'][3:])[::-1]);n=len(norte)
sur=sur[np.linspace(0,len(sur)-1,n).round().astype(int)]
# La cota de cada tramo se pide al eje entre las dos calzadas: quedan a nivel una con otra.
eje=(norte+sur)/2;L=sN[-1];z0=np.minimum(en(base,*norte.T),en(ide,*norte.T)*0+en(base,*sur.T))
cota=(en(base,*norte.T)+en(base,*sur.T))/2
k=np.clip(sN/f['arranque'],0,1);q=np.clip((L-sN)/f['remate'],0,1)
liso=lambda v,s:nd.gaussian_filter1d(v,s/4,mode='nearest')
H=liso(cota,f['suaviza'])+f['terraplen']*suave(k)*suave(q)
t=suave(np.clip(sN/90,0,1))*suave(np.clip((L-sN)/90,0,1));H=liso(cota,12)*(1-t)+H*t
ejes=[(norte,H),(sur,H)]
def cercana(P,x,z):
 return np.argmin((P[:,0]-x)**2+(P[:,1]-z)**2)
for uso in('retorno','ramal','enlace','calle183','calle191','munon'):
 for r in V[uso]:
  P,s=pasos(r);c0=liso(en(base,*P.T),25);fin=[]
  for p in(P[0],P[-1]):
   m=min(((np.hypot(*(Q-p).T).min(),h[cercana(Q,*p)]) for Q,h in ejes[:2]));fin.append(m[1] if m[0]<9 else None)
  A,B=fin;l=s[-1]
  if A is not None and B is not None:h=A+(B-A)*s/l
  else:
   h=c0.copy()
   if A is not None:h+=(A-c0[0])*suave(np.clip(1-s/max(60,l*.7),0,1))
   if B is not None:h+=(B-c0[-1])*suave(np.clip(1-(l-s)/max(60,l*.7),0,1))
  ejes.append((P,h))
# Las calles que ya estaban no se mueven: la 183, la 201 y la Boyacá al sur de la 183.
num=np.zeros(X.shape);den=np.zeros(X.shape);lejos=np.full(X.shape,1e9)
for P,h in ejes:
 D=(X[...,None]-P[:,0])**2+(Z[...,None]-P[:,1])**2;i=D.argmin(-1);e=np.sqrt(np.take_along_axis(D,i[...,None],-1)[...,0])
 p=1/(e**4+30);num+=p*h[i];den+=p;lejos=np.minimum(lejos,e)
# Entre las dos calzadas el separador recoge el agua: allí el terraplén baja antes.
Dn=np.sqrt(((X[...,None]-eje[:,0])**2+(Z[...,None]-eje[:,1])**2).min(-1));ancho=np.hypot(*(norte-sur).T)[((X[...,None]-eje[:,0])**2+(Z[...,None]-eje[:,1])**2).argmin(-1)]
plano=np.where(Dn<ancho/2-4,f['plano'][0],f['plano'][1])
B=suave(np.clip((plano+f['talud']-lejos)/f['talud'],0,1))*(~ajena)
for *q,m in f['respeta']:B=B*suave(np.clip(caja(q)/m,0,1))
final=base+(num/den-base)*B;toca=(w>0)|(B>0)
# Al norte de z -9750, fuera de la vía y su terraplén, cede ante relieve_guaymaral: la misma fuente, sin mezclar.
peso=np.where((Z<-9750)&(B==0),254,255)
filas=[]
for j in range(X.shape[0]):
 k=np.nonzero(toca[j])[0];i=0
 while i<len(k):
  m=i
  while m+1<len(k) and k[m+1]==k[m]+1:m+=1
  filas.append([h0+j,int(g0+k[i]),[int(round(v*40)) for v in final[j,k[i]:k[m]+1]],[int(q) for q in peso[j,k[i]:k[m]+1]]]);i=m+1
if '--medir' not in sys.argv:(datos/'relieve_boyacaNorte.json.gz').write_bytes(gzip.compress(json.dumps(filas,separators=(',',':')).encode(),9,mtime=0))
for nombre,q in(('hoy',hoy),('IDECA',ide),('final',final)):
 for lado,P in(('norte',norte),('sur',sur)):
  y=en(q,*P.T);T=np.gradient(P,axis=0);T/=np.hypot(*T.T)[:,None];izq=en(q,P[:,0]-3.6*T[:,1],P[:,1]+3.6*T[:,0]);der=en(q,P[:,0]+3.6*T[:,1],P[:,1]-3.6*T[:,0])
  print(f"{nombre:6} {lado:6} cota {y.min():.1f} a {y.max():.1f}  largo {np.abs(y[6:]-y[:-6]).max()/24*100:.1f} %  de lado {np.abs(izq-der).max()/7.2*100:.1f} %")
print('muestras',int(toca.sum()),'mayor cambio',round(float(np.abs(final-hoy).max()),1),'m')
