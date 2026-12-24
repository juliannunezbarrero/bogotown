"""Suelo del centro occidental con el MDT 2025 de IDECA: escribe source/cruces/datos/relieve_centro.json.gz.

  uv run -q --with numpy,scipy,pillow python source/relieveCentro/relieve.py <carpeta con las baldosas de 2 m, <u>_<v>.tif>

Lo aplica `node source/cruces/relieve_ideca.mjs centro`. No lee el relieve del juego en las páginas que cambia: es repetible.
El SRTM tomó los techos por suelo y el centro quedaba de 4 a 17 m alto. La zona va de la Carrera 30 a la Sexta A y de la 26 a
la Sexta. Por tres lados toca suelo que ya es de 2025 y empata con él; sólo al sur de la Sexta hay orilla.

1. Se quitan las obras que el juego no tiene o dibuja aparte (RELLENOS) y lo que en 80 m se sale 1,6 m de la mediana: fosos del
   metro en la Caracas, excavaciones de edificios, muros. Se rellena con lo de alrededor.
2. Cada calle queda de lado a lado con 3,5 % como máximo alrededor de la cota de su eje; a lo largo conserva la de IDECA.
3. Junto al suelo que no cambia, la diferencia se reparte en 80 m para que no quede escalón."""
import gzip,json,subprocess,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
R=Path(__file__).resolve().parents[2];DATOS=R/'source/cruces/datos';C=Path(sys.argv[1])
ZONA=[[-400,6950],[300,6950],[520,6770],[780,6905],[995,7010],[1160,7100],[1290,7165],[1420,7260],[1520,7315],[1960,7315],[1960,9485],
 [1950,9620],[-975,9620],[-945,9500],[-905,9300],[-870,9100],[-830,8900],[-785,8700],[-740,8500],[-665,8200],[-600,7900],[-530,7600],[-480,7300],[-430,7100]]
ORILLA=330
# [semiancho, eje]: lo que IDECA trae y aquí se rellena.
RELLENOS=[
 # Trinchera de TransMilenio de la Décima bajo la glorieta de la Sexta y su rampa al occidente: en el juego el carril va a nivel.
 [17,[[1366,9372],[1361,9440],[1356,9500],[1347,9535],[1343,9600],[1337,9660],[1328,9730]]],[36,[[1346,9535],[1346,9536]]],
 [15,[[1215,9519],[1260,9517],[1300,9524],[1330,9534]]],
 # Canal Comuneros: lo abre dist/calle6Canal.js.
 [15,[[-299.9,9349.2],[-487.7,9319.5],[-525.2,9312.8],[-690,9279]]],
 # Talud del Parque Tercer Milenio: lo dibuja dist/tercerMilenio.js.
 [26,[[1060,9190],[1138,9225],[1138,9345],[1080,9372]]]]
P=2.;X0,Z0,X1,Z1=-1200,6600,2480,10160            # ráster de 2 m
E=8;gx0,gx1=int(np.ceil((X0+100)/8)),int((X1-100)/8);gz0,gz1=int(np.ceil((Z0+215)/8)),int((Z1+15)/8)
D=.889**2+.4579**2
def baldosas(x,z):
 r=np.full(x.shape,np.nan);u,v=np.floor(x/768).astype(int),np.floor((z+115)/768).astype(int)
 lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
 for U in range(u.min(),u.max()+1):
  for V in range(v.min(),v.max()+1):
   p=C/f'{U}_{V}.tif';m=(u==U)&(v==V)
   if not p.exists() or not m.any():continue
   im=Image.open(p);a=np.array(im,'f8');o,s=im.tag_v2[33922],im.tag_v2[33550];ok=(a>2300)&(a<4000)
   c=[(o[4]-la[m])/s[1]-.5,(lo[m]-o[3])/s[0]-.5];h=nd.map_coordinates(np.where(ok,a,2550)-2550,c,order=1,mode='nearest')
   h[nd.map_coordinates(ok.astype('f4'),c,order=1,mode='nearest')<.999]=np.nan;r[m]=h
 return r
def mascara(w,eje):
 im=Image.new('L',(x.size,z.size));d=ImageDraw.Draw(im);q=[((a-X0)/P,(b-Z0)/P) for a,b in eje]
 d.line(q,fill=255,width=int(2*w/P))
 for a,b in q:d.ellipse([a-w/P,b-w/P,a+w/P,b+w/P],fill=255)
 return np.array(im)>0
def rellenar(Y,malo):
 """Los huecos toman el promedio de su alrededor, de la escala menor que los alcance, y quedan suaves."""
 m=(~malo&np.isfinite(Y)).astype(float);V=np.where(m>0,Y,0);r=np.where(m>0,Y,np.nan)
 for s in (3,6,12,24,48,96):
  if not np.isnan(r).any():break
  d=nd.gaussian_filter(m,s);r=np.where(np.isnan(r)&(d>.12),nd.gaussian_filter(V,s)/np.maximum(d,1e-9),r)
 r=np.where(np.isnan(r),np.nanmedian(r),r);b=nd.binary_dilation(malo,iterations=2)&malo
 for _ in range(400):
  f=(np.roll(r,1,0)+np.roll(r,-1,0)+np.roll(r,1,1)+np.roll(r,-1,1))/4;r=np.where(b,f,r)
 return r
x,z=np.arange(X0,X1,P)+0.,np.arange(Z0,Z1,P)+0.;X,Z=np.meshgrid(x,z);Y=baldosas(X,Z)
fijo=np.zeros(Y.shape,bool)
for w,e in RELLENOS:fijo|=mascara(w,e)
Y1=rellenar(Y,fijo);res=Y1-nd.zoom(nd.median_filter(Y1[::4,::4],size=11,mode='nearest'),4,order=1)[:Y.shape[0],:Y.shape[1]]
raro=nd.binary_dilation(np.abs(res)>1.6,iterations=3);Y2=rellenar(Y,fijo|raro)
print('relieve centro: relleno a mano',int(fijo.sum()*P*P),'m2; fuera de la mediana',int((raro&~fijo).sum()*P*P),'m2')
# A la rejilla del juego: x = 8·gx, z = 8·gz - 115.
gx,gz=np.arange(gx0,gx1),np.arange(gz0,gz1);GX,GZ=np.meshgrid(gx*8.,gz*8.-115)
G=nd.map_coordinates(nd.gaussian_filter(Y2,3),[(GZ-Z0)/P,(GX-X0)/P],order=1);H,W=G.shape
# ---- 2. calles planas de lado a lado
vias=json.loads(subprocess.run(['node',str(Path(__file__).with_name('vias.mjs'))],check=True,capture_output=True).stdout)
ejes=[]
for semi,clase,p in vias:
 q=np.array(p);L=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
 if L[-1]<3:continue
 d=np.linspace(0,L[-1],max(3,int(L[-1]/3)+1));a,b=np.interp(d,L,q[:,0])/8-gx0,(np.interp(d,L,q[:,1])+115)/8-gz0;ok=(a>2)&(a<W-3)&(b>2)&(b<H-3)
 if ok.sum()>2:ejes.append((a[ok],b[ok],min(semi,8),{2:8,1:3,3:3}.get(clase,1)))
def spline(A,b,a):
 """La misma superficie que dibuja el juego (B-spline cúbico sobre las muestras)."""
 return nd.map_coordinates(A,[b,a],order=3,prefilter=False,mode='nearest')
def ladeo(A):
 r=[]
 for a,b,w,_ in ejes:
  da,db=np.gradient(a),np.gradient(b);l=np.hypot(da,db)+1e-9;u,v=-db/l*w/8,da/l*w/8;r.append(np.abs(spline(A,b+v,a+u)-spline(A,b-v,a-u))/(2*w))
 r=np.concatenate(r);return round(float((r>.05).mean()*100),2),round(float(r.max()*100),1)
print('calles',len(ejes),'más de 5 % de lado (% de puntos, máximo)',ladeo(G),end=' -> ')
eje=[nd.gaussian_filter1d(spline(G,b,a),3,mode='nearest') for a,b,_,_ in ejes]
G0=G.copy()
for vuelta in range(6):
 S=np.zeros_like(G);Q=np.zeros_like(G);M=np.zeros_like(G)
 for (a,b,w,manda),y0 in zip(ejes,eje):
  # Se corrige lo que falta para que la superficie dibujada, no la muestra, quede en la cota del eje.
  falta=y0-spline(G,b,a);da,db=np.gradient(a),np.gradient(b);k=int(np.ceil((w+13)/8))
  i0,j0=np.floor(a).astype(int),np.floor(b).astype(int)
  for u in range(-k,k+2):
   for v in range(-k,k+2):
    i,j=i0+u,j0+v;d=np.hypot(i-a,j-b)*8;s=(i>=0)&(i<W)&(j>=0)&(j<H)&(d<w+13)
    if not s.any():continue
    q=manda*np.exp(-(np.maximum(0,d[s]-w*.6)/4.5)**2);libre=np.clip(G0[j[s],i[s]]-y0[s],-.035*d[s],.035*d[s]);np.add.at(S,(j[s],i[s]),q*(y0[s]+libre+.6*falta[s]));np.add.at(Q,(j[s],i[s]),q)
    t=np.clip((w+13-d[s])/7,0,1);np.maximum.at(M,(j[s],i[s]),t*t*(3-2*t))
 G=np.where(Q>1e-9,G+(S/np.maximum(Q,1e-9)-G)*M,G)
print(ladeo(G))
# ---- 3. empate con lo que ya es de 2025
F=np.full(G.shape,np.nan);suyas=np.zeros(G.shape,bool)
def pon(filas,desde=0):
 for g,a0,c,*p in filas:
  if not 0<=g-gz0<H:continue
  for k,v in enumerate(c):
   if 0<=a0+k-gx0<W and (not p or p[0][k]>=desde):F[g-gz0,a0+k-gx0]=v/40
leer=lambda f:json.loads(gzip.decompress((DATOS/f).read_bytes()))
for f in ('relieve_30.json.gz','relieve_26.json.gz'):pon(leer(f),250)
pon(leer('suelo_26.json.gz'))
for p in (R/'dist/ciudad/mdt').glob('*.bin'):       # páginas que siempre fueron de IDECA
 u,v=map(int,p.stem.split('_'));b=p.read_bytes();q=np.frombuffer(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b,'<i2').astype(int).reshape(103,103).cumsum(0).cumsum(1)
 pon([(v*96-51+j,u*96-51,q[j]) for j in range(103)]);suyas[max(0,v*96-51-gz0):max(0,v*96+52-gz0),max(0,u*96-51-gx0):max(0,u*96+52-gx0)]=True
hay=np.isfinite(F);d,(jj,ii)=nd.distance_transform_edt(~hay,return_indices=True);dif=np.where(hay,F-G,0)
# Lo rellenado no cuenta: un sótano de la franja vecina arrastraba hacia abajo todo lo de su lado.
malo=nd.map_coordinates((fijo|raro).astype(float),[(GZ-Z0)/P,(GX-X0)/P],order=1)>.02;vale=(hay&~nd.binary_dilation(malo,iterations=2)).astype(float)
# Un hueco que la franja vecina sí trae sigue hasta 40 m adentro, en vez de cortarse a pico en el límite.
crudo=nd.map_coordinates(nd.gaussian_filter(rellenar(Y,np.isnan(Y)),2.1),[(GZ-Z0)/P,(GX-X0)/P],order=1);m=nd.gaussian_filter((malo&(d<=5)&nd.binary_dilation(malo&hay,iterations=6)).astype(float),.8);G=G+(crudo-G)*np.clip(1.6*m-.1,0,1)
s=nd.gaussian_filter(dif*vale,2)/np.maximum(nd.gaussian_filter(vale,2),1e-3)
cerca=nd.gaussian_filter(s[jj,ii],1.5);t=np.clip(1-d*8/80,0,1);G=np.where(hay,F,G+cerca*t*t*(3-2*t))
print('empate: diferencia media',round(float(np.abs(dif[hay&(nd.distance_transform_edt(hay)<2)]).mean()),2),'m, mayor',round(float(np.abs(dif[hay&(nd.distance_transform_edt(hay)<2)]).max()),2),'m;',ladeo(G))
# ---- peso
im=Image.new('L',(W,H));ImageDraw.Draw(im).polygon([(a/8-gx0,(b+115)/8-gz0) for a,b in ZONA],fill=1);dentro=np.array(im)>0
t=np.clip(1-nd.distance_transform_edt(~dentro)*8/ORILLA,0,1);w=np.where(suyas,0,np.round(255*t*t*(3-2*t))).astype(int)
filas=[]
for j in range(H):
 k=np.nonzero(w[j])[0]
 for tramo in np.split(k,np.nonzero(np.diff(k)>1)[0]+1) if len(k) else []:
  filas.append([int(gz0+j),int(gx0+tramo[0]),[int(round(v*40)) for v in G[j,tramo]],[int(v) for v in w[j,tramo]]])
s=DATOS/'relieve_centro.json.gz';s.write_bytes(gzip.compress(json.dumps(filas,separators=(',',':')).encode(),9,mtime=0));print('muestras',sum(len(f[2]) for f in filas),s.stat().st_size,'bytes')
