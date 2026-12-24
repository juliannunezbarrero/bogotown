"""Canchas planas en los colegios de Suba (source/colegios/suba.py), sin mover las calles.

  uv run -q --with numpy,scipy python source/cruces/suba_relieve.py ~/bogotown-t-datos/relieve2025/resultado.npz

Cada cancha que hoy queda ladeada (más de 1,2 % o de 30 cm de extremo a extremo) pasa a su cota media; las que están a
menos de 14 m comparten cota. El borde plano llega a 17 m, porque altura() interpola con dos muestras a cada lado. De ahí al suelo de hoy hay un talud de hasta 29 m, en una sola superficie, que nunca
toca una muestra a menos de 9 m del borde de una calzada ni sale del lindero. Si el colegio trae `talud` (metros), puede
salir esa distancia por donde no hay predios ni canchas ajenas: es para lomas en que la cancha queda contra el lindero. Escribe relieve_suba.json.gz, que aplica
relieve_ideca.mjs, y suba_fijas.json, que aplica suba_relieve.mjs en las páginas que ya eran de IDECA."""
import gzip,json,math,re,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
AQUI=Path(__file__).resolve().parent;RAIZ=AQUI.parents[1];datos=AQUI/'datos'
Zp=np.load(sys.argv[1]);G0=int(Zp['u0'])*96-51;H0=int(Zp['v0'])*96-51;hoy=Zp['hoy']
campus=[c for c in json.loads(re.search(r'colegios=(\[.*\])',(RAIZ/'dist/colegiosNorteDatos.js').read_text(),re.S)[1]) if c.get('ligero')]
def dentro(r,X,Z):
 s=np.zeros(X.shape,bool)
 for (x,z),(u,w) in zip(r,r[1:]+r[:1]):
  if z!=w:s^=((z>Z)!=(w>Z))&(X<(u-x)*(Z-z)/(w-z)+x)
 return s
def lejos(l,X,Z):
 d=np.full(X.shape,1e9)
 for (x,z),(u,w) in zip(l,l[1:]):
  a,b=u-x,w-z;t=np.clip(((X-x)*a+(Z-z)*b)/(a*a+b*b or 1),0,1);d=np.minimum(d,np.hypot(X-x-t*a,Z-z-t*b))
 return d
def vias(x0,z0,x1,z1):
 r=[]
 for i in range(math.floor((x0+128)/256),math.floor((x1+128)/256)+1):
  for j in range(math.floor((z0+243)/256),math.floor((z1+243)/256)+1):
   p=next((q for e in('urbana/','norte/','') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None)
   if p:r+=[(v[0]/100,[[a/10,b/10] for a,b in v[3]]) for v in json.loads(gzip.decompress(p.read_bytes()))[0] if v[2]!='Vía de servicio']
 return r
def predios(x0,z0,x1,z1):
 r=[]
 for i in range(math.floor((x0+128)/256),math.floor((x1+128)/256)+1):
  for j in range(math.floor((z0+243)/256),math.floor((z1+243)/256)+1):
   p=next((q for e in('urbana/','norte/','') if (q:=RAIZ/f'dist/ciudad/{e}{i}_{j}.bin').exists()),None)
   if not p:continue
   d=json.loads(gzip.decompress(p.read_bytes()));r+=[(5,[[a/10,b/10] for a,b in v[3]]) for v in d[1]]+[(17,[[a/10,b/10] for a,b in v[1]]) for v in d[2] if v[0]==4 and v[1]]
 return r
urbana=lambda i,j:(RAIZ/f'dist/ciudad/urbana/mdt/{i}_{j}.bin').exists()
def deIdeca(g,h):return any(not urbana(i,j) for i in range(math.floor((g+51)/96)-1,math.ceil((g-51)/96)+2) for j in range(math.floor((h+51)/96)-1,math.ceil((h-51)/96)+2) if abs(g-96*i)<=51 and abs(h-96*j)<=51)
filas=[];fijas=[]
for c in campus:
 L=c['lindero'];x=[p[0] for p in L];z=[p[1] for p in L];g0,g1=math.floor(min(x)/8)-4,math.ceil(max(x)/8)+5;h0,h1=math.floor((min(z)+115)/8)-4,math.ceil((max(z)+115)/8)+5
 X,Z=np.meshgrid(np.arange(g0,g1)*8.,np.arange(h0,h1)*8.-115);H=hoy[h0-H0:h1-H0,g0-G0:g1-G0].astype(float)
 en=lambda q,r:(lambda P:nd.map_coordinates(q,[(P[1]+115)/8-h0,P[0]/8-g0],order=1))(np.array([[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t] for a,b in zip(r,r[1:]+r[:1]) for t in(0,.25,.5,.75)]+[[sum(p[k] for p in r)/len(r) for k in(0,1)]]).T)
 calle=np.full(X.shape,1e9)
 for w,l in vias(min(x)-40,min(z)-40,max(x)+40,max(z)+40):calle=np.minimum(calle,lejos(l,X,Z)-w)
 suyo=dentro(L,X,Z)
 if c.get('talud'):
  f=(lejos(L+L[:1],X,Z)<=c['talud'])&~suyo
  for w,p in predios(min(x)-40,min(z)-40,max(x)+40,max(z)+40):
   m=[sum(a[k] for a in p)/len(p) for k in(0,1)]
   if min(x)-60<m[0]<max(x)+60 and min(z)-60<m[1]<max(z)+60 and not dentro(L,np.array([m[0]]),np.array([m[1]]))[0]:f&=~(dentro(p,X,Z)|(lejos(p+p[:1],X,Z)<w))
  suyo|=f
 libre=(calle>9)&suyo
 canchas=[r for _,r in c['canchas']]
 def ladeo(r,q):
  v=en(q,r);return float(np.ptp(v)),100*float(np.ptp(v))/max(math.dist(a,b) for a in r for b in r)
 mal=[k for k,r in enumerate(canchas) if ladeo(r,H)[0]>.3 or ladeo(r,H)[1]>1.2]
 if not mal:print(c['id'],'sin canchas ladeadas');continue
 # Grupos de canchas vecinas a la misma cota; entran también las planas que toquen a una ladeada.
 orla=[np.where(dentro(r,X,Z),0,lejos(r+r[:1],X,Z)) for r in canchas];g=list(range(len(canchas)))
 for a in range(len(canchas)):
  for b in range(a):
   if min(float(lejos(canchas[u]+canchas[u][:1],np.array([p[0]]),np.array([p[1]]))[0]) for u,v in((a,b),(b,a)) for p in canchas[v])<14:g=[g[a] if v==g[b] else v for v in g]
 # Las que ya están planas y solas no se tocan.
 sanas=[i for i in range(len(canchas)) if g[i] not in {g[k] for k in mal}]
 if sanas:libre&=np.min([orla[i] for i in sanas],0)>8
 n=H.copy();plano=np.zeros(X.shape,bool);cerca=np.full(X.shape,1e9)
 for q in sorted({g[k] for k in mal}):
  k=[i for i in range(len(canchas)) if g[i]==q];area=[abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(canchas[i],canchas[i][1:]+canchas[i][:1])))/2 for i in k]
  cota=sum(float(en(H,canchas[i]).mean())*s for i,s in zip(k,area))/sum(area);o=np.min([orla[i] for i in k],0);m=(o<=17)&libre&~plano;n[m]=cota;plano|=m;cerca=np.minimum(cerca,o)
 talud=(cerca<=46)&libre&~plano;n[talud]=n[plano].mean()
 for _ in range(6000):
  s=(np.roll(n,1,0)+np.roll(n,-1,0)+np.roll(n,1,1)+np.roll(n,-1,1))/4;e=np.abs(s-n)[talud].max() if talud.any() else 0;n[talud]=s[talud]
  if e<5e-4:break
 toca=plano|talud;assert not (toca&(calle<=9)).any()
 for i,r in enumerate(canchas):
  a,b=ladeo(r,H),ladeo(r,n);print(f"{c['id']:11s} {c['canchas'][i][0]:10s} {[round(sum(p[k] for p in r)/len(r)) for k in(0,1)]} desnivel {a[0]:.2f} → {b[0]:.2f} m, {a[1]:.1f} → {b[1]:.1f} %")
 for j,i in zip(*np.nonzero(toca)):
  gx,gz,v=g0+int(i),h0+int(j),int(round(n[j,i]*40))
  if deIdeca(gx,gz):fijas.append([gz,gx,v])
  else:filas.append([gz,gx,v])
filas=sorted({(a,b):v for a,b,v in filas}.items());r=[]
for (gz,gx),v in filas:
 if r and r[-1][0]==gz and r[-1][1]+len(r[-1][2])==gx:r[-1][2].append(v);r[-1][3].append(255)
 else:r.append([gz,gx,[v],[255]])
(datos/'relieve_suba.json.gz').write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));(datos/'suba_fijas.json').write_text(json.dumps(sorted(fijas),separators=(',',':')))
print('muestras',len(filas),'en páginas de IDECA',len(fijas))
