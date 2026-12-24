"""Mesa de las vías privadas de Cerros de los Alpes y Reserva de la Sierra sobre el relieve IDECA 2025, que aquí ya es el del juego.

  uv run -q --with numpy,scipy python -I source/cerrosAlpes/relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz
  node source/cerrosAlpes/relieve.mjs

Sólo cambia el suelo a unos 10 m de cada vía: el perfil del eje, suavizado, va a todo lo ancho para que el carro no suba de lado. La muestra del
relieve es de 8 m y en la ladera promediaba la calzada con el talud. Escribe relieve_fijas.json: [gz, gx, cota en 1/40 m], cotas absolutas."""
import json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd,sparse as sp
from scipy.sparse.linalg import lsqr
AQUI=Path(__file__).resolve().parent
Z=np.load(sys.argv[1]);G0=int(Z['u0'])*96-51;H0=int(Z['v0'])*96-51
g0,g1,h0,h1=1100//8,1880//8,(-3780+115)//8,(-3060+115)//8
corte=np.s_[h0-H0:h1-H0,g0-G0:g1-G0];hoy=Z['hoy'][corte].astype(float);assert np.isfinite(hoy).all()
X,Y=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
en=lambda q,x,z:nd.map_coordinates(q,[(np.asarray(z)+115)/8-h0,np.asarray(x)/8-g0],order=1,mode='nearest')
F=json.loads((AQUI/'vias.json').read_text());V=F['vias']
def recorrer(p,paso=2.):
 P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],max(2,int(L[-1]/paso)+1));return np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1]),s
# Un solo perfil para toda la red: pegado al terreno, sin quiebres a lo largo, con la misma cota donde dos vías se encuentran y fijo en la
# calle que ya estaba.
px,pz,ph,ancho,A,B=[],[],[],[],[],[];RIGIDEZ=150
def fila(ij,v,b,w):A.append((ij,v,w));B.append(b*w)
for c in F['cadenas']:
 q=sum([V[k][3][k!=c[0]:] for k in c],[]);x,z,s=recorrer(q);o=len(px);h=en(hoy,x,z);px+=list(x);pz+=list(z);ph+=list(h);ancho+=[V[c[-1] if c[0]>18 else c[0]][1]/100+3.5]*len(x)
 for k in range(len(x)):fila([o+k],[1],h[k],1)
 for k in range(1,len(x)-1):fila([o+k-1,o+k,o+k+1],[1,-2,1],0,RIGIDEZ)
for i in range(len(px)):
 for q in((1366.7,-3124.6),(1183,-3571),(1166.7,-3607.4)):
  if math.hypot(px[i]-q[0],pz[i]-q[1])<5:fila([i],[1],ph[i],10)
 for j in range(i+12,len(px)):
  if math.hypot(px[i]-px[j],pz[i]-pz[j])<2.2:fila([i,j],[1,-1],0,8)
M=np.zeros((len(A),len(px)))
for k,(ij,v,w) in enumerate(A):M[k,ij]=np.array(v)*w
ph=np.linalg.lstsq(M,np.array(B),rcond=None)[0];px,pz,ancho=map(np.array,(px,pz,ancho))
d=np.hypot(X[...,None]-px,Y[...,None]-pz);cerca=d.min(-1);w=np.exp(-((d-cerca[...,None])/3.)**2)*np.exp(-(d/18)**2);mesa=(w*ph).sum(-1)/np.maximum(w.sum(-1),1e-12)
t=np.clip((9-(d-ancho).min(-1))/7.5,0,1);t=t*t*(3-2*t)
# Junto a la Séptima y a la 121 pública el suelo ya está bien: no se toca.
for x,z,r in((1166.7,-3607.4,16),(1183,-3571,16),(1353.5,-3128.5,14)):t=t*np.clip((np.hypot(X-x,Y-z)-r)/12,0,1)
final=np.where(t>0,hoy+(mesa-hoy)*t,hoy)
# El juego pasa un spline cúbico por las muestras y en el talud eso ladeaba la calzada: se buscan las muestras que dejan plana cada vía de
# borde a borde, sin alejarse de la mesa más de lo necesario.
suelo=lambda q:nd.convolve1d(nd.convolve1d(q,[1/6,4/6,1/6],0,mode='nearest'),[1/6,4/6,1/6],1,mode='nearest')
base=lambda t:np.array([(1-t)**3,3*t**3-6*t*t+4,-3*t**3+3*t*t+3*t+1,t**3])/6
libres=np.flatnonzero(t.ravel()>.02);donde=np.full(t.size,-1);donde[libres]=np.arange(len(libres));I,J,K,C=[],[],[],[]
def ecuacion(x,z,h,w):
 u,v=x/8-g0,(z+115)/8-h0;i,j=int(u),int(v);fila=len(C);r=h;hay=False
 for b,p in enumerate(base(v-j)):
  for a,q in enumerate(base(u-i)):
   k=(j-1+b)*X.shape[1]+i-1+a
   if donde[k]>=0:I.append(fila);J.append(donde[k]);K.append(p*q*w);hay=True
   else:r-=p*q*final.ravel()[k]
 if hay:C.append(r*w)
o=0
for c in F['cadenas']:
 q=sum([V[k][3][k!=c[0]:] for k in c],[]);x,z,_=recorrer(q);u,v=np.gradient(x),np.gradient(z);l=np.hypot(u,v);w=V[c[-1] if c[0]>18 else c[0]][1]/100
 for k in range(len(x)):
  for a in(-1,-.5,0,.5,1):ecuacion(x[k]-v[k]/l[k]*w*a,z[k]+u[k]/l[k]*w*a,ph[o+k],1)
 o+=len(x)
n=len(C);SUAVE=.12;S=sp.csr_matrix((K+[SUAVE]*len(libres),(I+list(range(n,n+len(libres))),J+list(range(len(libres))))));sal=lsqr(S,np.r_[C,SUAVE*final.ravel()[libres]],iter_lim=2000)[0]
final=final.copy();final.ravel()[libres]=sal
r=[[int(h0+j),int(g0+i),int(round(final[j,i]*40))] for j in range(X.shape[0]) for i in range(X.shape[1]) if abs(final[j,i]-hoy[j,i])>.02]
(AQUI/'relieve_fijas.json').write_text(json.dumps(r,separators=(',',':')));D=final-hoy;print('muestras',len(r),'cambio medio',round(float(np.abs(D[D!=0]).mean()),2),'mayor',round(float(D.max()),1),round(float(D.min()),1))
for nombre,cm,_,p in V:
 x,z,s=recorrer(p,8);u,v=np.gradient(x),np.gradient(z);l=np.hypot(u,v);w=cm/100
 q1=suelo(final);de=lambda q:(round(100*np.abs(np.diff(en(q,x,z))/np.diff(s)).max()),round(100*np.abs(en(q,x-v/l*w,z+u/l*w)-en(q,x+v/l*w,z-u/l*w)).max()/(2*w)))
 print(f'{nombre:12}{s[-1]:5.0f} m  cota {en(hoy,x[:1],z[:1])[0]:.0f}-{en(hoy,x[-1:],z[-1:])[0]:.0f} -> {en(final,x[:1],z[:1])[0]:.0f}-{en(final,x[-1:],z[-1:])[0]:.0f}  pendiente, lado %: antes {de(suelo(hoy))} ahora {de(q1)}')
