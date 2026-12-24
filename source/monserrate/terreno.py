"""Relieve de la ladera y la cumbre de Monserrate: páginas 4_9, 5_9 y 5_10, y el oriente de la 4_10.
   uv run --with numpy,scipy python source/monserrate/terreno.py
Entrada: mdt2025.json.gz (bajar.py). Idempotente: sólo reemplaza lo suyo y lo empata con lo que ya había; si cambian
las páginas vecinas o horizonte.bin, se corre otra vez.
De paso ajusta la malla lejana de 48 m entre x 2976 y 4080, z 6384 y 7776: con el nodo tomado en el punto, el filo
visto desde la ciudad quedaba hasta 10 m por debajo del real y la iglesia flotaba.
El juego interpola con un spline que suaviza; aquí se buscan los nodos que, ya suavizados, dan la cota de IDECA:
sin eso el filo del cerro perdía hasta varios metros."""
import gzip,json,pathlib,re
import numpy as np
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import lsqr
R=pathlib.Path(__file__).resolve().parents[2];C=R/'dist/ciudad'
NUEVAS=[(4,9),(5,9),(5,10)]
d=json.loads(gzip.decompress(pathlib.Path(__file__).with_name('mdt2025.json.gz').read_bytes()))
G0,H0,W=d['g0'],d['h0'],d['ancho'];meta=np.array(d['q'],float).reshape(-1,W)/40;H=len(meta)
def ruta(u,v):
    f=C/'mdt'/f'{u}_{v}.bin'
    return f if f.exists() else C/'urbana/mdt'/f'{u}_{v}.bin'
def leer(f):return np.frombuffer(gzip.decompress(f.read_bytes()),'<i2').reshape(103,103).astype(int).cumsum(0).cumsum(1)
def escribir(f,q):
    a=np.diff(np.diff(q,axis=0,prepend=0),axis=1,prepend=0);assert abs(a).max()<32768
    b=a.astype('<i2').tobytes()
    if f.exists() and gzip.decompress(f.read_bytes())==b:return 0
    f.write_bytes(gzip.compress(b,9,mtime=0));return 1
def corte(u,v):
    a,b=u*96-51-G0,v*96-51-H0
    x0,x1,y0,y1=max(0,a),min(W,a+103),max(0,b),min(H,b+103)
    return (slice(y0,y1),slice(x0,x1)),(slice(y0-b,y1-b),slice(x0-a,x1-a)) if x1>x0 and y1>y0 else None
gz,gx=np.mgrid[H0:H0+H,G0:G0+W];X,Z=gx*8.,gz*8.-115
# --- Malla lejana: los nodos que mejor reproducen el cerro, con más peso en el filo que se ve desde la ciudad.
rh=C/'urbana/horizonte.bin';hz=np.frombuffer(gzip.decompress(rh.read_bytes()),'<i2').reshape(1056,701).astype(int).cumsum(0).cumsum(1)
def lejana(x,z,m):
    a,b=x/48+400,z/48+432;i=np.floor(a).astype(int);j=np.floor(b).astype(int);t,u=a-i,b-j
    return ((m[j,i]*(1-t)+m[j,i+1]*t)*(1-u)+(m[j+1,i]*(1-t)+m[j+1,i+1]*t)*u)/2
MIRAS=[(1512,6882),(1758,8908),(-2600,6900),(-9850,2500),(-330,360),(-6330,-4726),(-7027,10951),(-1700,13000),(796,17607)]
zona=(X>2976)&(X<4080)&(Z>6384)&(Z<7776)
def filo(h,vx,vz):
    """Muestra más alta sobre el horizonte en cada rumbo, vista desde la calle en (vx,vz)."""
    r=np.hypot(X-vx,Z-vz);e=((h-12)/r)[zona]
    k=np.floor(np.arctan2(Z-vz,X-vx)[zona]*np.median(r[zona])/12).astype(int);k-=k.min();o=np.argsort(e,kind='stable')
    mejor=np.full(k.max()+1,-1);mejor[k[o]]=o
    return k,e,mejor
I=np.arange(462,486);J=np.arange(565,595);idx={(j,i):n for n,(j,i) in enumerate((j,i) for j in J for i in I)}
m=(X>=461*48-19200)&(X<486*48-19200)&(Z>=564*48-20736)&(Z<595*48-20736)
peso=np.ones(X.size);dentro=np.flatnonzero(zona)
for v in MIRAS:
    k=filo(meta,*v)[2];peso[dentro[k[k>=0]]]=25
# Donde hay atrio, casas y puestos, la malla lejana va dos metros por debajo: si asoma, los tapa vistos desde 215 m.
EJE=[(3420,6945),(3417,7000),(3408,7034),(3374,7068),(3371,7127),(3365,7170),(3350,7215),(3385,7255),(3421,7299),(3440,7335)]
aEje=np.min([np.hypot(X-(a[0]+(c[0]-a[0])*k/8),Z-(a[1]+(c[1]-a[1])*k/8)) for a,c in zip(EJE,EJE[1:]) for k in range(9)],axis=0)
peso=np.maximum(peso,np.where(aEje<18,40,1).ravel());metaLejos=np.where(aEje<18,meta-2,meta)
xs,zs,b,p=X[m],Z[m],metaLejos[m]*2,np.sqrt(peso.reshape(X.shape)[m])
a_,b_=xs/48+400,zs/48+432;i0=np.floor(a_).astype(int);j0=np.floor(b_).astype(int);t,u=a_-i0,b_-j0
fil,col,val=[],[],[];r=b*p
for dj,di,w in ((0,0,(1-t)*(1-u)),(0,1,t*(1-u)),(1,0,(1-t)*u),(1,1,t*u)):
    n=np.array([idx.get((j,i),-1) for j,i in zip(j0+dj,i0+di)]);d_=n>=0
    fil.append(np.flatnonzero(d_));col.append(n[d_]);val.append((w*p)[d_]);r=r-np.where(d_,0,w*p*hz[j0+dj,i0+di])
sol=lsqr(coo_matrix((np.concatenate(val),(np.concatenate(fil),np.concatenate(col))),shape=(len(r),len(idx))).tocsr(),r,atol=1e-10,btol=1e-10)[0]
antes=hz.copy();hz=hz.copy()
for (j,i),n in idx.items():hz[j,i]=round(sol[n])
for v in MIRAS:
    k,e,mejor=filo(meta,*v);d0=np.median(np.hypot(X-v[0],Z-v[1])[zona]);t_=[]
    for q in (antes,hz):
        _,e2,m2=filo(lejana(X,Z,q),*v);ok=(mejor>=0)&(m2>=0);D=(e2[m2[ok]]-e[mejor[ok]])*d0;t_.append(f'{abs(D).mean():.1f} (peor {D[abs(D).argmax()]:.1f})')
    print('filo visto desde',v,'antes',t_[0],'m; ahora',t_[1],'m')
b=np.diff(np.diff(hz,axis=0,prepend=0),axis=1,prepend=0).astype('<i2').tobytes()
if gzip.decompress(rh.read_bytes())!=b:rh.write_bytes(gzip.compress(b,9,mtime=0));print('horizonte reescrito')
# --- Páginas. Donde no hay vecina la cota llega a la malla lejana.
# Lo mismo en el borde del mapa, donde se acaba el suelo de cerca. Las celdas son las del disco y las de celdas.mjs.
hay={tuple(map(int,p.stem.split('_'))) for c in ('','norte','urbana') for p in (C/c).glob('*_*.bin') if re.fullmatch(r'-?\d+_-?\d+',p.stem)}
hay|={tuple(map(int,c.split('_'))) for c in re.findall(r"'(\d+_\d+)'",re.search(r'NUEVAS=\[(.*?)\]',pathlib.Path(__file__).with_name('celdas.mjs').read_text(),re.S)[1])}
ci,cj=np.floor((X+128)/256).astype(int),np.floor((Z+243)/256).astype(int)
falta=np.array([[(i,j) not in hay for i,j in zip(a,b)] for a,b in zip(ci,cj)])
original=meta;tb=np.clip((nd.distance_transform_edt(~falta)*8-12)/80,0,1);tb=tb*tb*(3-2*tb)
meta=meta*tb+lejana(X,Z,hz)*(1-tb)
fijo=np.full((H,W),np.nan);otras=np.zeros((H,W),bool)
for u in range(2,8):
    for v in range(6,13):
        f=ruta(u,v)
        if (u,v) in NUEVAS or (u,v) in ((5,11),(6,11)) or not f.exists():continue # las dos últimas son de source/guadalupe
        g,p=corte(u,v)
        if p is None or g[0].stop<=g[0].start:continue
        fijo[g]=leer(f)[p]/40
        if (u,v)!=(4,10):otras[g]=True
# El oriente de la 4_10 (la cumbre misma) venía de una rejilla de 9 m: se rehace, lejos de la Circunvalar.
fijo[(X>3080)&(Z<7600)&~otras]=np.nan
libre=np.isnan(fijo)
dist,ix=nd.distance_transform_edt(libre,return_indices=True)
salto=np.where(libre,0,fijo-meta)[tuple(ix)];salto=np.where(libre,nd.gaussian_filter(salto,2),salto)
w=np.clip(1-dist/12,0,1);obj=np.where(libre,meta+salto*w*w*(3-2*w),fijo)
s=np.array([1,4,1])/6
B=lambda a:nd.convolve1d(nd.convolve1d(a,s,axis=0,mode='nearest'),s,axis=1,mode='nearest')
q=obj.copy()
for _ in range(40):q=np.where(libre,q+(obj-B(q))*np.clip(dist/3,0,1),fijo)
q=np.where(libre,np.rint(q*40)/40,fijo)
e=(B(q)-original)[libre&(dist>14)&(tb>.999)];print('contra IDECA, m: media',abs(e).mean().round(3),'máx',abs(e).max().round(2))
n=0
for u,v in NUEVAS+[(4,10)]:
    a,b=u*96-51-G0,v*96-51-H0;pag=q[b:b+103,a:a+103];assert pag.shape==(103,103) and np.isfinite(pag).all()
    n+=escribir(C/('mdt' if (u,v)==(4,10) else 'urbana/mdt')/f'{u}_{v}.bin',np.rint(pag*40).astype(int))
print('páginas escritas',n)
f=R/'dist/urbana.js';t=f.read_text()
m=re.search(r'const terreno=(\{.*?\})',t);filas=json.loads(m[1])
for u,v in NUEVAS:
    r=filas.get(str(u),[]);l=sorted({v}|{k for a,b in zip(r[::2],r[1::2]) for k in range(a,b+1)});o=[]
    for k in l:
        if o and o[-1]==k-1:o[-1]=k
        else:o+=[k,k]
    filas[str(u)]=o
f.write_text(t.replace(m[1],json.dumps(dict(sorted(filas.items(),key=lambda e:int(e[0]))),separators=(',',':')),1))
