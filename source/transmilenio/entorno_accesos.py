"""Lectura del mundo para accesos.py: MDT, calzadas dibujadas y rasante de las estaciones.

Las cotas repiten las fórmulas de dist/relieve.js y dist/pisoTM.js para que el
perfil que se calcula aquí sea el mismo que se pisa en el juego.
"""
import gzip,json
from functools import lru_cache
from math import ceil,cos,floor,hypot,sin
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]; CIUDAD=ROOT/'dist/ciudad'
ANDEN=1.258; ACERA=.32
def binario(p):
    b=p.read_bytes(); return gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
def redondeo(v): return floor(v+.5)  # Math.round de JS
@lru_cache(None)
def pagina(i,j):
    for d in ('urbana/mdt','mdt'):
        p=CIUDAD/d/f'{i}_{j}.bin'
        if p.exists():
            a=np.frombuffer(binario(p),'<i2').reshape(103,103).astype(float)
            return (np.cumsum(np.cumsum(a,1),0)/40).tolist()
    return None
@lru_cache(None)
def fondo():
    a=np.frombuffer(binario(CIUDAD/'urbana/horizonte.bin'),'<i2').reshape(1056,701).astype(float)
    return (np.cumsum(np.cumsum(a,1),0)/2).tolist()
def _mezcla(a,b,c,d,t): return (a+4*b+c+t*(3*(c-a)+t*(3*(a-2*b+c)+t*(-a+3*b-3*c+d))))/6
@lru_cache(400000)
def altura(x,z):
    u,v=redondeo(x/768),redondeo((z+115)/768); d=pagina(u,v)
    if d is None:
        f=fondo(); X=min(699.999,max(0,x/48+400)); Z=min(1054.999,max(0,z/48+432)); i,j=int(X),int(Z); t=X-i
        return (f[j][i]*(1-t)+f[j][i+1]*t)*(1-Z+j)+(f[j+1][i]*(1-t)+f[j+1][i+1]*t)*(Z-j)
    X=x/8+51-u*96; Z=(z+115)/8+51-v*96; i,j=int(X),int(Z); t=X-i
    return _mezcla(*(_mezcla(*d[j+k][i-1:i+3],t) for k in(-1,0,1,2)),Z-j)
class Estacion:
    def __init__(s,e): s.e=e; s.r={}
    def grupo(s,g,x,z):
        if g not in s.r:
            X,Z,a,desde,hasta=s.e['grupos'][g]; n=max(1,ceil((hasta-desde)/6)); u,v=sin(a),-cos(a)
            b=[altura(X+u*q,Z+v*q) for q in (desde+(hasta-desde)*i/n for i in range(-3,n+4))]; w=[1,2,3,4,3,2,1]
            s.r[g]=(X,Z,u,v,desde,hasta-desde,n,[sum(w[k]*b[i+k] for k in range(7))/16 for i in range(n+1)])
        X,Z,u,v,desde,largo,n,ys=s.r[g]; t=max(0,min(n,((x-X)*u+(z-Z)*v-desde)/largo*n)); i=min(n-1,floor(t))
        return ys[i]+(ys[i+1]-ys[i])*(t-i)
    def piso(s,pieza,x,z): return s.grupo(s.e['piezas'][pieza][2],x,z)+ANDEN
def plantas():
    return json.JSONDecoder().raw_decode((ROOT/'dist/plantaTM.js').read_text().split('plantasTM=')[1])[0]
def calzadas(cajas):
    """Tramos de calzada que dibuja el juego: [a,b,semiancho,nivel], sin repetidos."""
    celdas=set()
    for a,b,c,d in cajas:
        for i in range(floor((a+128)/256)-1,floor((c+128)/256)+2):
            for j in range(floor((b+243)/256)-1,floor((d+243)/256)+2): celdas.add((i,j))
    r=[]
    for i,j in celdas:
        for d in ('','norte/','urbana/'):
            p=CIUDAD/f'{d}{i}_{j}.bin'
            if not p.exists(): continue
            for f in json.loads(binario(p))[0]:
                q=[(x[0]/10,x[1]/10) for x in f[3]]; nivel=f[6] if len(f)>6 and f[6] else 0
                r+=[(a,b,f[0]/100,nivel,f[1]) for a,b in zip(q,q[1:]) if hypot(a[0]-b[0],a[1]-b[1])>.02]
    return r
