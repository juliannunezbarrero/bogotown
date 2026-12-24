"""Relieve del aeródromo: páginas que faltaban al occidente y campo a nivel.
   git checkout <commit base> -- dist/ciudad/urbana/mdt dist/ciudad/urbana/horizonte.bin   (sólo para repetirlo)
   uv run --with shapely,numpy,scipy python source/guaymaral/relieve.py
El relieve distrital trae hasta 5 m de ruido sobre la pista: lomas que no existen. El AIP da la misma
cota, 8.389 ft, a los dos umbrales, así que el campo entero queda en una sola cota (COTA, en comun.py).
Afuera se empalma con el relieve original en unos 55 m; calles y casas de afuera siguen al terreno."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
import re
import numpy as np
from scipy.ndimage import gaussian_filter,distance_transform_edt,map_coordinates
from shapely import contains_xy
from shapely.ops import unary_union
def leer(f,w,h):
    b=open(f,'rb').read();b=gzip.decompress(b) if b[0]==31 else b
    return np.cumsum(np.cumsum(np.frombuffer(b,'<i2').reshape(h,w).astype(np.int64),1),0)
def guardar(f,q):
    d=np.diff(np.diff(q.astype(np.int64),axis=0,prepend=0),axis=1,prepend=0)
    assert abs(d).max()<32768
    open(f,'wb').write(gzip.compress(d.astype('<i2').tobytes(),9,mtime=0))
u0,u1,v0,v1=-14,-8,-18,-14
W_,H_=(u1-u0+1)*96+7,(v1-v0+1)*96+7
G=np.full((H_,W_),np.nan);ruta=lambda u,v:URBANA+f'mdt/{u}_{v}.bin'
hay=[(u,v) for u in range(u0,u1+1) for v in range(v0,v1+1) if os.path.exists(ruta(u,v))]
for u,v in hay:
    a,b=(u-u0)*96,(v-v0)*96;G[b:b+103,a:a+103]=leer(ruta(u,v),103,103)/40
nuevas=sorted({(round(i*256/768),round(j*256/768)) for i,j in NUEVAS}-set(hay))
x=(np.arange(W_)-51+96*u0)*8.;z=(np.arange(H_)-51+96*v0)*8.-115
X,Z=np.meshgrid(x,z)
h=leer(URBANA+'horizonte.bin',701,1056)
# Donde no hay página se parte del horizonte de 48 m, suavizado, y se reparte la diferencia con el borde conocido.
S=gaussian_filter(map_coordinates(h/2,[Z/48+432,X/48+400],order=1,mode='nearest'),7)
falta=np.isnan(G);d,ix=distance_transform_edt(falta,return_indices=True)
dif=(np.where(falta,0,G)-S)[tuple(ix)];suave=gaussian_filter(dif,5);w=np.clip(1-d/60,0,1);w=w*w*(3-2*w)
G=np.where(falta,S+w*(suave+(dif-suave)*np.clip(1-d/8,0,1)),G)
# Distancia con signo al lindero: positiva adentro.
# La franja publicada (1.840 x 80 m) se sale un poco del lindero de OSM en la cabecera 29.
dentro=contains_xy(unary_union([campo,Polygon([P(-90,-45),P(L+90,-45),P(L+90,45),P(-90,45)])]),X,Z)
s=(distance_transform_edt(dentro)-distance_transform_edt(~dentro))*8
t=np.clip((s+56)/64,0,1);t=t*t*(3-2*t)
m=dentro&~falta
print('campo: media %.2f, desviación %.2f, de %.1f a %.1f m; queda en %.2f'%(G[m].mean(),G[m].std(),G[m].min(),G[m].max(),COTA))
N=G*(1-t)+COTA*t
franja=[P(s_,t_) for s_ in np.arange(-60,L+61,4) for t_ in(-25,0,25)]
n=[N[int(round((c+115)/8+51-96*v0)),int(round(a/8+51-96*u0))] for a,c in franja]
assert max(abs(np.array(n)-COTA))<1e-9,'la franja de la pista no quedó plana'
escritas=[]
for u in range(u0,u1+1):
    for v in range(v0,v1+1):
        a,b=(u-u0)*96,(v-v0)*96
        if (u,v) not in nuevas and ((u,v) not in hay or not (t[b:b+103,a:a+103]>0).any()):continue
        guardar(ruta(u,v),np.round(N[b:b+103,a:a+103]*40));escritas.append((u,v))
# Horizonte de 48 m: el terreno que se ve más allá de las cuadras cargadas.
hx,hz=np.meshgrid((np.arange(701)-400)*48.,(np.arange(1056)-432)*48.)
i=np.round(hx/8+51-96*u0).astype(int);j=np.round((hz+115)/8+51-96*v0).astype(int)
ok=(i>0)&(i<W_)&(j>0)&(j<H_);k=np.argwhere(ok);c=0
for q in k:
    q=tuple(q);T=t[j[q],i[q]]
    if T>0:
        n=int(np.floor(2*N[j[q],i[q]]+1e-6));c+=n!=h[q];h[q]=n
guardar(URBANA+'horizonte.bin',h)
print('páginas',escritas,'nuevas',nuevas,'nodos del horizonte',c)
f=RAIZ+'/dist/urbana.js';txt=open(f).read()
def cambiar(m):
    o=json.loads(m.group(1))
    for a,b in nuevas:
        r=o.get(str(a),[]);fi=sorted({b}|{e for k in range(0,len(r),2) for e in range(r[k],r[k+1]+1)});n=[]
        for e in fi:
            if n and n[-1]==e-1:n[-1]=e
            else:n+=[e,e]
        o[str(a)]=n
    return 'const terreno='+json.dumps(o,separators=(',',':'))
open(f,'w').write(re.sub(r'const terreno=(\{.*?\})',cambiar,txt,count=1))
