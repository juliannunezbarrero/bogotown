"""Suaviza el relieve dentro del lindero de El Dorado.
   python3 source/eldorado/aplanar.py      (requiere numpy, scipy y shapely)
El MDT distrital trae hasta 12 m de ruido sobre las pistas. Adentro se usa la
media en 300 m; en los 70 m junto al lindero se empalma con el valor original,
de modo que las calles y los edificios de afuera conservan su cota."""
import numpy as np,json,gzip,os,re
from scipy.ndimage import gaussian_filter,distance_transform_edt
from shapely.geometry import Polygon
from shapely import contains_xy
from shapely.ops import unary_union
AQUI=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(os.path.dirname(AQUI))+'/dist/ciudad/urbana/'
def xz(p):
    a=(p[0]+74.0526848)*110954;b=(p[1]-4.6771797)*110585
    return .889*a-.4579*b,-.4579*a-.889*b
osm=json.load(open(AQUI+'/osm.json'))
de=lambda k:Polygon([xz(p) for p in next(o['g'] for o in osm if o['id']==k)]).buffer(0)
campo=de(175759487)
dato=re.search(r'muroT1=(\[.*?\])',open(os.path.dirname(os.path.dirname(AQUI))+'/dist/elDoradoDatos.js').read())
t1=json.loads(dato.group(1));t1=Polygon(list(zip(t1[::2],t1[1::2]))).buffer(0)
# El empalme queda debajo de los edificios y no sobre la plataforma.
campo=unary_union([campo,t1,de(24198658),de(65866132)]).buffer(2).buffer(-2)
def leer(f,w,h):
    b=open(f,'rb').read();b=gzip.decompress(b) if b[0]==31 else b
    return np.cumsum(np.cumsum(np.frombuffer(b,'<i2').reshape(h,w).astype(np.int64),1),0)
def guardar(f,q):
    d=np.diff(np.diff(q.astype(np.int64),axis=0,prepend=0),axis=1,prepend=0)
    assert abs(d).max()<32768
    open(f,'wb').write(gzip.compress(d.astype('<i2').tobytes(),9,mtime=0))
u0,u1,v0,v1=-18,-9,1,6 # páginas del mosaico
W,H=(u1-u0+1)*96+7,(v1-v0+1)*96+7
G=np.full((H,W),np.nan)
P=[(u,v) for u in range(u0,u1+1) for v in range(v0,v1+1) if os.path.exists(D+f'mdt/{u}_{v}.bin')]
for u,v in P:
    a,b=(u-u0)*96,(v-v0)*96;G[b:b+103,a:a+103]=leer(D+f'mdt/{u}_{v}.bin',103,103)/40
# Nodo i de la página u: x=(i-51+96u)*8; z=(j-51+96v)*8-115
x=(np.arange(W)-51+96*u0)*8.;z=(np.arange(H)-51+96*v0)*8.-115
X,Z=np.meshgrid(x,z)
adentro=contains_xy(campo,X,Z)
print('nodos',adentro.sum(),'sin relieve',(adentro&np.isnan(G)).sum())
m=(adentro&~np.isnan(G)).astype(float);sigma=300/8
S=gaussian_filter(np.where(m>0,G,0),sigma)/np.maximum(gaussian_filter(m,sigma),1e-6)
# La plataforma de la T1 queda al nivel de Llegadas (cota -1,1 del juego).
c=np.clip((560-distance_transform_edt(~contains_xy(t1,X,Z))*8)/420,0,1);c=c*c*(3-2*c);S=S*(1-c)-1.3*c
d=distance_transform_edt(adentro)*8;t=np.clip((d-6)/64,0,1);w=t*t*(3-2*t)
N=np.where(adentro,G*(1-w)+S*w,G)
print('antes: desv %.2f m, después %.2f; cambio máximo %.1f'%(np.nanstd(G[adentro]-S[adentro]),np.nanstd(N[adentro]-S[adentro]),np.nanmax(abs(N-G))))
for u,v in P:
    a,b=(u-u0)*96,(v-v0)*96
    if not adentro[b:b+103,a:a+103].any():continue
    q=np.round(N[b:b+103,a:a+103]*40)
    if np.isnan(q).any():print('hueco',u,v);continue
    guardar(D+f'mdt/{u}_{v}.bin',q)
# Horizonte de 48 m, que se ve más allá de las celdas cargadas.
h=leer(D+'horizonte.bin',701,1056)
hx,hz=np.meshgrid((np.arange(701)-400)*48.,(np.arange(1056)-432)*48.)
M=contains_xy(campo,hx,hz);i=np.clip(np.round(hx/8+51-96*u0).astype(int),0,W-1);j=np.clip(np.round((hz+115)/8+51-96*v0).astype(int),0,H-1)
n=N[j,i];ok=M&~np.isnan(n);h[ok]=np.round(n[ok]*2);guardar(D+'horizonte.bin',h)
def perfil(a,b):return ' '.join('%.1f'%N[int(round((a[1]+(b[1]-a[1])*k/16+115)/8+51-96*v0)),int(round((a[0]+(b[0]-a[0])*k/16)/8+51-96*u0))] for k in range(17))
print(perfil((-11612,1500),(-7900,2132)));print(perfil((-13152,2644),(-9448,3288)))
