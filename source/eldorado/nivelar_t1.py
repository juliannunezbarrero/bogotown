"""Nivela el lote de la Terminal 1 y su calzada de acceso.
   python3 source/eldorado/nivelar_t1.py      (requiere numpy y scipy)
Va después de aplanar.py y una sola vez: repetirlo ensancha el empalme. Para rehacerlo,
partir de git checkout de dist/ciudad/urbana/mdt. Con --horizonte sólo reaplica el
lote al relieve lejano, si otra rama lo regeneró.
El MDT distrital sube y baja 4 m bajo el edificio, y con él subían el piso de
Llegadas y el tablero de Salidas, que se apoya en el terreno. Aquí el lote queda
a -1,2 y el empalme se reparte en 70 m, bajo el parqueadero y la plataforma."""
import numpy as np,gzip,os,sys
from scipy.ndimage import distance_transform_edt
D=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/dist/ciudad/urbana/mdt/'
COTA,EMPALME,PASO=-1.2,70.,8.
# Ejes de la terminal: u hacia el oriente del ala norte, v hacia el ala sur.
OX,OZ,GIRO=-9847.,2443.9,.1642
LOTE=[(-88,-120,226,10),(-88,-120,26,104)]
u0,u1,v0,v1=-14,-11,2,5
def leer(f):
    b=open(f,'rb').read();b=gzip.decompress(b) if b[0]==31 else b
    return np.cumsum(np.cumsum(np.frombuffer(b,'<i2').reshape(103,103).astype(np.int64),1),0)
def guardar(f,q):
    d=np.diff(np.diff(q.astype(np.int64),axis=0,prepend=0),axis=1,prepend=0);assert abs(d).max()<32768
    open(f,'wb').write(gzip.compress(d.astype('<i2').tobytes(),9,mtime=0))
W,H=(u1-u0+1)*96+7,(v1-v0+1)*96+7;G=np.full((H,W),np.nan);P=[]
for u in range(u0,u1+1):
    for v in range(v0,v1+1):
        f=D+f'{u}_{v}.bin'
        if os.path.exists(f):P.append((u,v));a,b=(u-u0)*96,(v-v0)*96;G[b:b+103,a:a+103]=leer(f)/40
X,Z=np.meshgrid((np.arange(W)-51+96*u0)*PASO,(np.arange(H)-51+96*v0)*PASO-115)
c,s=np.cos(GIRO),np.sin(GIRO);U=(X-OX)*c+(Z-OZ)*s;V=-(X-OX)*s+(Z-OZ)*c
lote=np.zeros_like(U,bool)
for a,b,A,B in LOTE:lote|=(U>=a)&(U<=A)&(V>=b)&(V<=B)
t=np.clip(distance_transform_edt(~lote)*PASO/EMPALME,0,1);w=1-t*t*(3-2*t)
N=G*(1-w)+COTA*w
print('lote: de %.2f a %.2f m; cambio máximo %.2f'%(np.nanmin(G[lote]),np.nanmax(G[lote]),np.nanmax(abs(N-G))))
n=0
for u,v in P:
    a,b=(u-u0)*96,(v-v0)*96
    if '--horizonte' in sys.argv or not (w[b:b+103,a:a+103]>0).any():continue
    q=np.round(N[b:b+103,a:a+103]*40);assert not np.isnan(q).any(),(u,v)
    if (q!=np.round(G[b:b+103,a:a+103]*40)).any():guardar(D+f'{u}_{v}.bin',q);n+=1
print('páginas',n)
# El horizonte de 48 m es el relieve provisional mientras llega la página fina.
f=D+'../horizonte.bin';b=open(f,'rb').read();b=gzip.decompress(b) if b[0]==31 else b
h=np.cumsum(np.cumsum(np.frombuffer(b,'<i2').reshape(1056,701).astype(np.int64),1),0)
hx,hz=np.meshgrid((np.arange(701)-400)*48.,(np.arange(1056)-432)*48.)
i=np.round(hx/8+51-96*u0).astype(int);j=np.round((hz+115)/8+51-96*v0).astype(int)
ok=(i>=0)&(i<W)&(j>=0)&(j<H);p=np.zeros_like(hx);p[ok]=w[j[ok],i[ok]]
guardar(f,np.round(h*(1-p)+COTA*2*p))
