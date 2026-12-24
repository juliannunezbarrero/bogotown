"""Relieve 2025 de IDECA (CC BY 4.0) para Bosque Medina, con la mesa de cada vía cortada en la ladera.

  uv run -q --with numpy,scipy python -I source/bosqueMedina/relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz [--medir]
  node source/cruces/relieve_ideca.mjs

El suelo SRTM del año 2000 estaba entre 5 y 25 m por encima del real. Escribe source/cruces/datos/relieve_bosqueMedina.json.gz, que aplica
relieve_ideca.mjs. Manda IDECA dentro de la caja y se funde con lo de antes en ORILLA metros; la muestra es de 8 m, así que las vías del barrio
llevan su propio perfil: el del eje, suavizado, a todo lo ancho, para que el carro no suba de lado."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
AQUI=Path(__file__).resolve().parent;RAIZ=AQUI.parents[1]
Z=np.load(sys.argv[1]);G0=int(Z['u0'])*96-51;H0=int(Z['v0'])*96-51
CAJA=(585,-4850,1160,-4330);ORILLA=200
g0,g1,h0,h1=(CAJA[0]-ORILLA)//8-2,(CAJA[2]+ORILLA)//8+3,(CAJA[1]-ORILLA+115)//8-2,(CAJA[3]+ORILLA+115)//8+3
corte=np.s_[h0-H0:h1-H0,g0-G0:g1-G0];hoy=Z['hoy'][corte].astype(float);n=Z['crudo'][corte].astype(float)
assert np.isfinite(n).all()
X,Y=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
en=lambda q,x,z:nd.map_coordinates(q,[(np.asarray(z)+115)/8-h0,np.asarray(x)/8-g0],order=1,mode='nearest')
V=json.loads((AQUI/'vias.json').read_text())['vias']
# Las calzadas de la Séptima que ya están en el mapa, dentro de la caja: también quedan planas de lado a lado.
def celda(i,j):
 q=next((q for e in('urbana/','','norte/') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None);return json.loads(gzip.decompress(q.read_bytes())) if q else [[]]
grandes=[[[a/10,b/10] for a,b in v[3]] for i in range(1,5) for j in range(-20,-15) for v in celda(i,j)[0] if v[1]>1 and v[2]=='Avenida Carrera 7']
grandes=[p for p in grandes if any(CAJA[0]-150<x<CAJA[2] and CAJA[1]-60<z<CAJA[3]+20 for x,z in p)]
def recorrer(p,paso=2.):
 P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],max(2,int(L[-1]/paso)+1));return np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1]),s
# Un solo perfil para toda la red: pegado a IDECA, sin quiebres a lo largo y con la misma cota donde dos vías se encuentran.
px,pz,ph,F,B,pr=[],[],[],[],[],[];RIGIDEZ=60
cadenas=[[0],[1],[2,3,4],[5],[6,7],[8,9,10],[11]]
def fila(ij,v,b,w):F.append((ij,v,w));B.append(b*w)
lineas=[(sum([V[k][3][k!=c[0]:] for k in c],[]),7.5) for c in cadenas]+[(p,11.) for p in grandes]
for q,r in lineas:
 x,z,s=recorrer(q,2. if r<8 else 4.);pr+=[r]*len(x);o=len(px);px+=list(x);pz+=list(z);ph+=list(en(n,x,z))
 for k in range(len(x)):fila([o+k],[1],ph[o+k],1)
 for k in range(1,len(x)-1):fila([o+k-1,o+k,o+k+1],[1,-2,1],0,RIGIDEZ)
for i in range(len(px)):
 for j in range(i+12,len(px)):
  l=math.hypot(px[i]-px[j],pz[i]-pz[j])
  if l<(2.2 if min(pr[i],pr[j])<8 else 4):fila([i,j],[1,-1],0,8)
M=np.zeros((len(F),len(px)))
for k,(ij,v,w) in enumerate(F):M[k,ij]=np.array(v)*w
ph=np.linalg.lstsq(M,np.array(B),rcond=None)[0]
px,pz=np.array(px),np.array(pz);natural=n.copy()
d=np.hypot(X[...,None]-px,Y[...,None]-pz);cerca=d.min(-1);w=np.exp(-((d-cerca[...,None])/3.)**2)*np.exp(-(d/18)**2);mesa=(w*ph).sum(-1)/np.maximum(w.sum(-1),1e-12)
pr=np.array(pr);cerca=(d-pr).min(-1);t=np.clip((7.5-cerca)/7.5,0,1);t=t*t*(3-2*t);n=np.where(t>0,natural+(mesa-natural)*t,natural)
D=np.hypot(np.maximum(0,np.maximum(CAJA[0]-X,X-CAJA[2])),np.maximum(0,np.maximum(CAJA[1]-Y,Y-CAJA[3])));t=np.clip((ORILLA-D)/ORILLA,0,1);peso=np.round(255*t*t*(3-2*t)).astype(int)
final=hoy+(n-hoy)*peso/255
# En la orilla fundida la calzada grande heredaba parte de la caída del suelo viejo: se aplana sobre la superficie ya fundida.
qx,qz,qh=[],[],[]
for p in grandes:
 x,z,s=recorrer(p,4.);h=en(final,x,z);qx+=list(x);qz+=list(z);qh+=list(nd.gaussian_filter1d(h,3,mode='nearest') if len(x)>8 else h)
d=np.hypot(X[...,None]-np.array(qx),Y[...,None]-np.array(qz));c=d.min(-1);w=np.exp(-((d-c[...,None])/2.5)**2)*np.exp(-(d/18)**2);m=(w*np.array(qh)).sum(-1)/np.maximum(w.sum(-1),1e-12)
t=np.clip((21-c)/9,0,1);t=t*t*(3-2*t)*np.clip(peso/110,0,1);final=final+(m-final)*t;n=np.where(t>0,final,n);peso=np.where(t>0,255,peso)
if '--medir' not in sys.argv:
 r=[]
 for j in range(X.shape[0]):
  k=np.nonzero(peso[j])[0]
  if len(k):r.append([int(h0+j),int(g0+k[0]),[int(round(v*40)) for v in n[j,k[0]:k[-1]+1]],[int(v) for v in peso[j,k[0]:k[-1]+1]]])
 s=RAIZ/'source/cruces/datos/relieve_bosqueMedina.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));print('muestras',sum(len(q[2]) for q in r),'bytes',s.stat().st_size)
# Antes y después. Vías nuevas: pendiente en 8 m y caída de lado a lado; calles de siempre: rampa en 24 m y hondonada en 56 m.
for nombre,cm,_,p in V:
 x,z,s=recorrer(p,8);u=np.gradient(x);v=np.gradient(z);l=np.hypot(u,v);w=cm/100
 de=lambda q:(round(100*np.abs(np.diff(en(q,x,z))/np.diff(s)).max()),round(100*np.abs(en(q,x-v/l*w,z+u/l*w)-en(q,x+v/l*w,z-u/l*w)).max()/(2*w)))
 print(f'{nombre:11}{s[-1]:5.0f} m  cota {en(hoy,x[:1],z[:1])[0]:.0f}-{en(hoy,x[-1:],z[-1:])[0]:.0f} -> {en(final,x[:1],z[:1])[0]:.0f}-{en(final,x[-1:],z[-1:])[0]:.0f}  pendiente, lado %: antes {de(hoy)} IDECA {de(natural)} ahora {de(final)}')
cuenta=dict(rampa8=[0,0],hondonada=[0,0]);malas=[]
for i in range((CAJA[0]-ORILLA)//256,(CAJA[2]+ORILLA)//256+2):
 for j in range((CAJA[1]-ORILLA)//256,(CAJA[3]+ORILLA)//256+2):
  q=next((q for e in('urbana/','','norte/') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None)
  if not q:continue
  for v in json.loads(gzip.decompress(q.read_bytes()))[0]:
   if v[2] in {k[0] for k in V} and v[3][0][0]>7300:continue
   x,z,s=recorrer(np.array(v[3])/10,4)
   A,B=en(hoy,x,z),en(final,x,z)
   for k in range(len(s)-6):
    a,b=abs(A[k+6]-A[k])/(s[k+6]-s[k]),abs(B[k+6]-B[k])/(s[k+6]-s[k]);cuenta['rampa8'][0]+=a>.08;cuenta['rampa8'][1]+=b>.08
    if b>.10 and b>a+.02:malas.append((round(100*b),round(100*a),v[2],round(x[k]),round(z[k])))
   for k in range(7,len(s)-7):
    a,b=(A[k-7]+A[k+7])/2-A[k],(B[k-7]+B[k+7])/2-B[k];cuenta['hondonada'][0]+=a>1.2;cuenta['hondonada'][1]+=b>1.2
print('calles de siempre, puntos antes y ahora',cuenta);malas.sort(reverse=True)
vistas=[]
for m in malas:
 if all(math.hypot(m[3]-o[3],m[4]-o[4])>40 for o in vistas):vistas.append(m)
print('rampas nuevas de más de 10 %:',vistas[:14])
