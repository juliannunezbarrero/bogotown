"""Relieve 2025 de IDECA (CC BY 4.0) para la ladera de la 137 a la 147: Montearroyo y, de una vez, los barrios vecinos del punto 30
(Bosque del Marqués, Bosques de la Cañada, Rincón de la Cañada, La Reserva y Sierras del Moral).

  uv run -q --with numpy,scipy python -I source/montearroyo/relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz [--medir]
  node source/cruces/relieve_ideca.mjs

El suelo SRTM del año 2000 estaba hasta 42 m por encima del real. Igual que en source/bosqueMedina/relieve.py: manda IDECA dentro de la caja, se
funde con lo de antes en ORILLA metros y cada vía lleva el perfil de su eje a todo lo ancho. «Lo de antes» ya trae el relieve de Bosque Medina, que
queda pegado al sur; por eso aquí se escribe el suelo ya fundido, con peso entero, y la zona se llama `altosSeptima`: relieve_ideca.mjs las
toma en orden alfabético y, a igual peso, manda la primera."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd,sparse
from scipy.sparse.linalg import spsolve
from scipy.spatial import cKDTree
AQUI=Path(__file__).resolve().parent;RAIZ=AQUI.parents[1]
Z=np.load(sys.argv[1]);G0=int(Z['u0'])*96-51;H0=int(Z['v0'])*96-51
CAJA=(330,-5720,1250,-4850);ORILLA=200
# La Séptima sigue con IDECA hasta aquí: más cerca, la orilla caía sobre una loma falsa del SRTM y subía al 16 %.
NORTE=-6100
# Los Cedros, de la 147 a la 153: con la orilla encima, sus calles quedaban más empinadas que antes y que en la realidad.
CEDROS=(290,-6320,820,-5720)
g0,g1,h0,h1=(CAJA[0]-ORILLA)//8-2,(CAJA[2]+ORILLA)//8+3,(min(NORTE,CEDROS[1])-ORILLA+115)//8-2,(CAJA[3]+ORILLA+115)//8+3
corte=np.s_[h0-H0:h1-H0,g0-G0:g1-G0];srtm=Z['hoy'][corte].astype(float);n=Z['crudo'][corte].astype(float);hoy=srtm.copy()
for gz,gx,c,w in json.loads(gzip.decompress((RAIZ/'source/cruces/datos/relieve_bosqueMedina.json.gz').read_bytes())):
 for k,(a,b) in enumerate(zip(c,w)):
  if h0<=gz<h1 and g0<=gx+k<g1:hoy[gz-h0,gx+k-g0]+=(a/40-hoy[gz-h0,gx+k-g0])*b/255
# Al oriente del mapa no hay medida: ahí se queda lo que había.
sin=~np.isfinite(n);n=np.where(sin,hoy,n)
X,Y=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115)
en=lambda q,x,z:nd.map_coordinates(q,[(np.asarray(z)+115)/8-h0,np.asarray(x)/8-g0],order=1,mode='nearest')
J=json.loads((AQUI/'vias.json').read_text());V=J['vias'];W=J['vecinas']
def celda(i,j):
 q=next((q for e in('urbana/','','norte/') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None);return json.loads(gzip.decompress(q.read_bytes())) if q else [[]]
grandes=[[[a/10,b/10] for a,b in v[3]] for i in range(0,4) for j in range(-28,-16) for v in celda(i,j)[0] if v[1]>1 and v[2]=='Avenida Carrera 7']
grandes=[p for p in grandes if any(CAJA[0]-ORILLA<x<CAJA[2] and min(NORTE,CEDROS[1])-ORILLA<z<CAJA[3]+ORILLA for x,z in p)]
# El ramal de la entrada, de la Séptima a la portería, ya estaba en el mapa.
RAMAL=[[[394.1,-5108.1],[398.8,-5078.6],[398.6,-5074.2],[398.1,-5071],[396.8,-5067.9],[393.8,-5064.3],[390.4,-5061.9]]]
def recorrer(p,paso=2.):
 P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],max(2,int(L[-1]/paso)+1));return np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1]),s
# Un solo perfil para toda la red: pegado a IDECA, sin quiebres a lo largo y con la misma cota donde dos vías se encuentran.
px,pz,ph,pr,pw=[],[],[],[],[];F,C,D,B=[],[],[],[];RIGIDEZ=60;filas=0
def fila(ij,v,b,w):
 global filas
 for i,a in zip(ij,v):F.append(filas);C.append(i);D.append(a*w)
 B.append(b*w);filas+=1
for p,r in [(p,cm/100+6.4) for _,cm,_,p in V+W]+[(p,9.5) for p in RAMAL]+[(p,11. if min(q[1] for q in p)>-5880 else 8.) for p in grandes]:
 x,z,s=recorrer(p,2. if r not in(11,8) else 4.);o=len(px);h=en(n,x,z);px+=list(x);pz+=list(z);ph+=list(h);pr+=[r]*len(x)
 for k in range(len(x)):fila([o+k],[1],h[k],1)
 for k in range(1,len(x)-1):fila([o+k-1,o+k,o+k+1],[1,-2,1],0,RIGIDEZ)
px,pz,pr=np.array(px),np.array(pz),np.array(pr);A=cKDTree(np.c_[px,pz])
for i,j in A.query_pairs(4.):
 if j>i+11 and math.hypot(px[i]-px[j],pz[i]-pz[j])<(2.2 if min(pr[i],pr[j])<10.5 else 4):fila([i,j],[1,-1],0,8)
M=sparse.csr_matrix((D,(F,C)),shape=(filas,len(px)));ph=spsolve((M.T@M).tocsc(),M.T@np.array(B));natural=n.copy()
d,q=A.query(np.c_[X.ravel(),Y.ravel()],k=24,distance_upper_bound=40);falta=~np.isfinite(d);q=np.where(falta,0,q);d=np.where(falta,1e3,d)
w=np.exp(-((d-d.min(1,keepdims=True))/3.)**2)*np.exp(-(d/18)**2);mesa=((w*ph[q]).sum(1)/np.maximum(w.sum(1),1e-12)).reshape(X.shape)
t=np.clip((7.5-(d-pr[q]).min(1).reshape(X.shape))/7.5,0,1);t=t*t*(3-2*t);n=np.where(t>0,natural+(mesa-natural)*t,natural)
# Las canchas van en una mesa plana, que con muestras de 8 m se perdía. La vía manda donde se toquen.
sys.path.insert(0,str(AQUI));from fichas import CANCHAS,MESAS,MESAS_COTA,FIJOS
for x,z,a,an,la,_ in CANCHAS+MESAS:
 s=(X-x)*math.cos(a)+(Y-z)*math.sin(a);o=-(X-x)*math.sin(a)+(Y-z)*math.cos(a);l=np.hypot(np.maximum(0,abs(s)-an/2-5),np.maximum(0,abs(o)-la/2-5));q=np.clip((9-l)/9,0,1);q=q*q*(3-2*q)*(1-t);dentro=(abs(s)<an/2)&(abs(o)<la/2);n=n+(natural[dentro].mean()-n)*q
D_=np.hypot(np.maximum(0,np.maximum(CAJA[0]-X,X-CAJA[2])),np.maximum(0,np.maximum(CAJA[1]-Y,Y-CAJA[3])));eje=np.array([q for p in grandes for q in zip(*recorrer(p,4.)[:2]) if NORTE<q[1]<CAJA[1]+50])
D_=np.minimum(D_,np.maximum(0,cKDTree(eje).query(np.c_[X.ravel(),Y.ravel()])[0].reshape(X.shape)-25));D_=np.minimum(D_,np.hypot(np.maximum(0,np.maximum(CEDROS[0]-X,X-CEDROS[2])),np.maximum(0,np.maximum(CEDROS[1]-Y,Y-CEDROS[3]))));t=np.clip((ORILLA-D_)/ORILLA,0,1);peso=t*t*(3-2*t)
# Dentro de Bosque Medina ya manda IDECA, con las mesas de sus vías: ahí no se vuelve a tocar.
t=np.clip(np.minimum(np.minimum(X-585,1160-X),Y+4850)/40,0,1);peso*=1-t*t*(3-2*t)
final=hoy+(n-hoy)*peso
# En la orilla fundida la Séptima heredaba parte de la caída del suelo viejo: se aplana de lado a lado sobre la superficie ya fundida.
qx,qz,qh=[],[],[]
for p in grandes:
 x,z,s=recorrer(p,4.);h=en(final,x,z);qx+=list(x);qz+=list(z);qh+=list(nd.gaussian_filter1d(h,4,mode='nearest') if len(x)>8 else h)
A=cKDTree(np.c_[qx,qz]);d,q=A.query(np.c_[X.ravel(),Y.ravel()],k=24);w=np.exp(-((d-d[:,:1])/2.5)**2)*np.exp(-(d/18)**2);m=((w*np.array(qh)[q]).sum(1)/np.maximum(w.sum(1),1e-12)).reshape(X.shape)
t=np.clip((np.where(Y<-5900,19,23.5)-d[:,0].reshape(X.shape))/9,0,1);t=t*t*(3-2*t)*np.clip(peso*2.3,0,1)
# Los ramales de portería de `vecinas` («…, entrada», «…, salida», «…, ramal») suben justo al lado de la Séptima, y este aplanado los dejaba hundidos
# hasta 2,4 m y con el 40 %. Donde pasan del 20 % manda su perfil, desde 13 m del eje: más cerca, con muestras de 8 m, se inclinaría la Séptima.
cuesta=lambda q,p:(lambda x,z,s:np.abs(en(q,x[8:],z[8:])-en(q,x[:-8],z[:-8])).max()/(s[8]-s[0]))(*recorrer(p,1.))
plano=final+(m-final)*t;ramales=[v for v in W if any(k in v[0] for k in(', entrada',', salida',', ramal')) and cuesta(plano,v[3])>max(.2,cuesta(final,v[3]))]
print('ramales que conservan su perfil',[v[0] for v in ramales],{v[0]:round(float(cuesta(plano,v[3])),2) for v in W if any(k in v[0] for k in(', entrada',', salida',', ramal'))})
ramal=cKDTree(np.array([q for v in ramales for q in zip(*recorrer(v[3])[:2])])).query(np.c_[X.ravel(),Y.ravel()])[0].reshape(X.shape)
t*=1-np.clip((13-ramal)/6,0,1)*np.clip((d[:,0].reshape(X.shape)-13)/5,0,1)*np.clip(np.abs(m-final)*2-1,0,1);final=final+(m-final)*t
# Canchas con cota propia: el suelo del juego es un B-spline cúbico de las muestras, así que se buscan los cambios más pequeños que dejan la cancha plana
# sin mover la calzada, el andén ni los edificios de al lado.
def filas_b(x,z):
 u,v=x/8-g0,(z+115)/8-h0;i,j=int(u),int(v);f=lambda t:np.array([(1-t)**3,3*t**3-6*t*t+4,-3*t**3+3*t*t+3*t+1,t**3])/6;a,b=f(u-i),f(v-j);return [((j-1+q,i-1+p),a[p]*b[q]) for q in range(4) for p in range(4)]
pide=[]
for i,(x,z,a,an,la,cota) in enumerate(MESAS_COTA):
 pide+=[(x+s*math.cos(a)-o*math.sin(a),z+s*math.sin(a)+o*math.cos(a),cota,60.,i) for s in np.linspace(-an/2,an/2,7) for o in np.linspace(-la/2,la/2,13)]
cerca=lambda x,z:min(math.hypot(x-m[0],z-m[1]) for m in MESAS_COTA)<44
for _,cm,_,p in V+W:
 ex,ez,_=recorrer(p);ux,uz=np.gradient(ex),np.gradient(ez);l=np.hypot(ux,uz)
 pide+=[(ex[k]-uz[k]/l[k]*o,ez[k]+ux[k]/l[k]*o,None,15.,-1) for k in range(len(ex)) if cerca(ex[k],ez[k]) for o in np.linspace(-cm/100-2.7,cm/100+2.7,7)]
pide+=[(p+i,q+j,c,3.,-2) for p,q,r,c in FIJOS for i in(-r,0,r) for j in(-r,0,r)]
nudo={};F_=[filas_b(q[0],q[1]) for q in pide]
for f in F_:
 for k,_ in f:nudo.setdefault(k,len(nudo))
M_=np.zeros((len(F_),len(nudo)));hay=np.array([sum(final[k]*v for k,v in f) for f in F_]);w_=np.array([q[3] for q in pide]);B_=np.array([0 if q[2] is None else q[2]-h for q,h in zip(pide,hay)])
for i,f in enumerate(F_):
 for k,v in f:M_[i,nudo[k]]+=v
e=np.linalg.solve((M_*w_[:,None]**2).T@M_+.4*np.eye(len(nudo)),(M_*w_[:,None]**2).T@B_);u=M_@e;g=np.array([q[4] for q in pide])
print('canchas, caída',[round(float(np.ptp((hay+u)[g==i])),2) for i in range(len(MESAS_COTA))],'vía',round(float(abs(u[g==-1]).max()),2),'edificios',round(float(abs((u-B_)[g==-2]).max()),2),'mayor cambio',round(float(abs(e).max()),1))
for k,i in nudo.items():final[k]+=e[i];peso[k]=max(peso[k],1e-6)
toca=(peso>0)&(np.abs(final-hoy)>.012);vale=np.nan_to_num(final)
if '--medir' not in sys.argv:
 r=[]
 for j in range(X.shape[0]):
  k=np.nonzero(peso[j])[0]
  if len(k):r.append([int(h0+j),int(g0+k[0]),[int(round(v*40)) for v in vale[j,k[0]:k[-1]+1]],[255*int(v) for v in toca[j,k[0]:k[-1]+1]]])
 s=RAIZ/'source/cruces/datos/relieve_altosSeptima.json.gz';s.write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));print('muestras',sum(len(q[2]) for q in r),'bytes',s.stat().st_size)
k=(D_==0)&~sin;e=(srtm-natural)[k];print(f'SRTM sobre IDECA en la caja: mediana {np.median(e):.1f} m, de {np.percentile(e,2):.0f} a {np.percentile(e,98):.0f}, máximo {e.max():.0f}; sin medida {int((sin&(peso>0)).sum())} muestras')
for nombre,cm,_,p in V+W:
 x,z,s=recorrer(p,8);u=np.gradient(x);v=np.gradient(z);l=np.hypot(u,v);w=cm/100
 de=lambda q:(round(100*np.abs(np.diff(en(q,x,z))/np.diff(s)).max()),round(100*np.abs(en(q,x-v/l*w,z+u/l*w)-en(q,x+v/l*w,z-u/l*w)).max()/(2*w)))
 print(f'{nombre:26}{s[-1]:5.0f} m  cota {en(srtm,x[:1],z[:1])[0]:.0f}-{en(srtm,x[-1:],z[-1:])[0]:.0f} -> {en(final,x[:1],z[:1])[0]:.0f}-{en(final,x[-1:],z[-1:])[0]:.0f}  pendiente, lado %: antes {de(srtm)} IDECA {de(natural)} ahora {de(final)}')
cuenta=dict(rampa8=[0,0],hondonada=[0,0]);malas=[];sep=[0]*4
for i in range((CAJA[0]-ORILLA)//256,(CAJA[2]+ORILLA)//256+2):
 for j in range((min(NORTE,CEDROS[1])-ORILLA)//256,(CAJA[3]+ORILLA)//256+2):
  for v in celda(i,j)[0]:
   if v[3][0][0]>3850 and v[2] in('Calle 140','Vía de servicio') and v[3][0][1]<-50750:continue
   x,z,s=recorrer(np.array(v[3])/10,4);A_,B_=en(hoy,x,z),en(final,x,z)
   if v[2]=='Avenida Carrera 7' and v[1]>1:
    u=np.gradient(x);y=np.gradient(z);l=np.hypot(u,y);r=v[0]/100
    for q,o in ((hoy,0),(final,1)):
     h=en(q,x,z);sep[o]=max(sep[o],max([abs(h[k+6]-h[k])/(s[k+6]-s[k])*100 for k in range(len(s)-6)],default=0));sep[2+o]=max(sep[2+o],(np.abs(en(q,x-y/l*r,z+u/l*r)-en(q,x+y/l*r,z-u/l*r))/(2*r)*100).max())
   for k in range(len(s)-6):
    a,b=abs(A_[k+6]-A_[k])/(s[k+6]-s[k]),abs(B_[k+6]-B_[k])/(s[k+6]-s[k]);cuenta['rampa8'][0]+=a>.08;cuenta['rampa8'][1]+=b>.08
    if b>.10 and b>a+.02:malas.append((round(100*b),round(100*a),v[2],round(x[k]),round(z[k])))
   for k in range(7,len(s)-7):
    a,b=(A_[k-7]+A_[k+7])/2-A_[k],(B_[k-7]+B_[k+7])/2-B_[k];cuenta['hondonada'][0]+=a>1.2;cuenta['hondonada'][1]+=b>1.2
print('Séptima, % a lo largo antes y ahora',[round(v,1) for v in sep[:2]],'de lado',[round(v,1) for v in sep[2:]])
print('calles de siempre, puntos antes y ahora',cuenta);malas.sort(reverse=True);vistas=[]
for m in malas:
 if all(math.hypot(m[3]-o[3],m[4]-o[4])>40 for o in vistas):vistas.append(m)
print('rampas nuevas de más de 10 %:',vistas[:14])
if '--tramos' in sys.argv:
 T={}
 for i in range(0,4):
  for j in range(-26,-16):
   for v in celda(i,j)[0]:
    if v[2]!='Avenida Carrera 7' or v[1]<2:continue
    x,z,s=recorrer(np.array(v[3])/10,4);u=np.gradient(x);y=np.gradient(z);l=np.hypot(u,y);r=v[0]/100
    for o,q in enumerate((hoy,final,natural)):
     h=en(q,x,z);b=np.abs(en(q,x-y/l*r,z+u/l*r)-en(q,x+y/l*r,z-u/l*r))/(2*r)*100
     for k in range(len(s)):
      t=T.setdefault(int(z[k]//50*50),[0]*6);t[3+o]=max(t[3+o],b[k])
      if k<len(s)-6:t[o]=max(t[o],abs(h[k+6]-h[k])/(s[k+6]-s[k])*100)
 for z in sorted(T):print(z,'largo: antes, ahora, IDECA',*[f'{v:5.1f}' for v in T[z][:3]],' lado',*[f'{v:5.1f}' for v in T[z][3:]])
