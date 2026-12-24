"""Teselas de la ortoimagen 2025 para ver la ciudad desde el aire: dist/ciudad/orto/.

uv run --with numpy,pillow python source/orto/aerea.py CARPETA_DE_TRABAJO
Descarga reanudable. Licencia y créditos en meta.json (CC BY 4.0, SDP, SIGLA S.A.S., IDECA).
Cada tesela cubre 1280 m con 1024 px. global.webp cubre toda la ciudad a 10 m por píxel.
"""
import hashlib,json,math,pathlib,re,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlencode
import numpy as np
from PIL import Image,ImageFilter
Image.MAX_IMAGE_PIXELS=None
R=pathlib.Path(__file__).resolve().parents[2];W=pathlib.Path(sys.argv[1]);W.mkdir(parents=True,exist_ok=True)
API=json.loads((R/'source/orto/meta.json').read_text())['api']
LA0,LO0,KA,KO=4.6771797,-74.0526848,110585,110954
LADO,PX=1280,1024
# Bloques de descarga de 0,0144 grados (unos 1,6 km) con 1700 px: 0,94 m por píxel.
PASO,T=.0144,1700
OE,NO=-74.2248,4.8378
def celdas():
    c=set()
    for d in('','norte/','urbana/'):
        for f in (R/'dist/ciudad'/d).glob('*_*.bin'):
            if re.fullmatch(r'-?\d+_-?\d+',f.stem):c.add(tuple(map(int,f.stem.split('_'))))
    return c
def teselas():
    s=set()
    for i,j in celdas():
        x,z=i*256,j*256-115
        for a in(-600,0,600):
            for b in(-600,0,600):s.add((math.floor((x+a)/LADO),math.floor((z+b)/LADO)))
    return sorted(s)
def lonlat(x,z):return LO0+(.889*x-.4579*z)/KO,LA0+(-.4579*x-.889*z)/KA
def bajar(b):
    f=W/f'{b[0]}_{b[1]}.jpg'
    if f.exists():return
    x,y=OE+b[0]*PASO,NO-b[1]*PASO
    u=API+'?'+urlencode(dict(bbox=f'{x:.6f},{y-PASO:.6f},{x+PASO:.6f},{y:.6f}',bboxSR=4326,imageSR=4326,size=f'{T},{T}',format='jpg',pixelType='U8',interpolation='RSP_BilinearInterpolation',renderingRule='{"rasterFunction":"None"}',f='image',bandIds='0,1,2',compressionQuality=88))
    p=f.with_suffix('.part')
    for k in range(4):
        if subprocess.run(['curl','-fsSL','--max-time','160',u,'-o',str(p)]).returncode==0:
            try:Image.open(p).verify();p.replace(f);return
            except Exception:pass
    print('falló',b,flush=True)
V=teselas();B=set()
for i,j in V:
    e=[lonlat(x,z) for x in(i*LADO,(i+1)*LADO) for z in(j*LADO,(j+1)*LADO)]
    for a in range(math.floor((min(p[0] for p in e)-OE)/PASO),math.floor((max(p[0] for p in e)-OE)/PASO)+1):
        for b in range(math.floor((NO-max(p[1] for p in e))/PASO),math.floor((NO-min(p[1] for p in e))/PASO)+1):
            if 0<=a<=14 and 0<=b<=24:B.add((a,b))
print(len(V),'teselas;',len(B),'descargas',flush=True)
if '--contar' in sys.argv:sys.exit()
with ThreadPoolExecutor(3) as ex:list(ex.map(bajar,sorted(B)))
print('descargado',flush=True)

D=R/'dist/ciudad/orto';D.mkdir(parents=True,exist_ok=True)
memoria={}
def bloque(a,b):
    if (a,b) not in memoria:
        if len(memoria)>40:memoria.pop(next(iter(memoria)))
        f=W/f'{a}_{b}.jpg';memoria[a,b]=np.asarray(Image.open(f).convert('RGB')) if f.exists() else None
    return memoria[a,b]
def muestra(gx,gz):
    """RGB en coordenadas del juego, bilineal. NaN donde no hay foto."""
    lo=LO0+(.889*gx-.4579*gz)/KO;la=LA0+(-.4579*gx-.889*gz)/KA
    u=(lo-OE)/PASO*T-.5;v=(NO-la)/PASO*T-.5;s=np.full((*gx.shape,3),np.nan,np.float32)
    a,b=np.floor(u).astype(int),np.floor(v).astype(int);ba,bb=a//T,b//T
    for A in np.unique(ba):
        for B_ in np.unique(bb):
            m=(ba==A)&(bb==B_)
            if not m.any():continue
            t=bloque(int(A),int(B_))
            if t is None:continue
            x,y=a[m]-A*T,b[m]-B_*T;x1,y1=np.minimum(x+1,T-1),np.minimum(y+1,T-1);p=(u[m]-a[m])[:,None];q=(v[m]-b[m])[:,None]
            s[m]=(t[y,x]*(1-p)+t[y,x1]*p)*(1-q)+(t[y1,x]*(1-p)+t[y1,x1]*p)*q
    # Fuera de la zona urbana el servicio entrega blanco o negro parejo.
    n=(s.min(-1)>=253)|(s.max(-1)<=2);return s,n|np.isnan(s[...,0])
# Mapa general, y de él la exposición: el mosaico cambia de brillo entre vuelos.
CAJA=[-14464,-15859,21000,40200];GP=10
gw,gh=CAJA[2]//GP,CAJA[3]//GP
G=np.zeros((gh,gw,3),np.float32);nada=np.ones((gh,gw),bool)
for y in range(0,gh,256):
    for x in range(0,gw,256):
        yy,xx=np.meshgrid(np.arange(y,min(gh,y+256)),np.arange(x,min(gw,x+256)),indexing='ij')
        suma=np.zeros((*yy.shape,3));cuenta=np.zeros(yy.shape)
        for a in(.17,.5,.83):
            for b in(.17,.5,.83):
                c,n=muestra(CAJA[0]+(xx+a)*GP,CAJA[1]+(yy+b)*GP);suma+=np.where(n[...,None],0,np.nan_to_num(c));cuenta+=~n
        nada[y:y+256,x:x+256]=cuenta<5;G[y:y+256,x:x+256]=suma/np.maximum(cuenta,1)[...,None]
def borroso(a,s):
    k=np.exp(-.5*(np.arange(-3*s,3*s+1)/s)**2);k/=k.sum()
    for e in(0,1):a=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),e,a)
    return a
lum=G@[.2126,.7152,.0722];peso=(~nada).astype(float);med=borroso(lum*peso,40)/np.maximum(borroso(peso,40),1e-3)
meta=np.median(lum[~nada]);ganancia=np.clip((meta/np.maximum(med,1))**.75,.7,1.45)
def ajuste(c,g):
    c=c*g[...,None];y=c@np.array([.2126,.7152,.0722],np.float32);c=y[...,None]+(c-y[...,None])*1.18
    # Quitar el velo del aire: el negro de la foto queda en negro.
    return np.clip((c-14)*1.06,0,255)
fin=np.dstack([ajuste(G,ganancia),np.where(nada,0,255)]).astype(np.uint8)
Image.fromarray(fin).save(D/'global.webp',quality=70,method=5)
from concurrent.futures import ProcessPoolExecutor
def hacer(t):
    i,j=t;k=(np.arange(PX)+.5)*LADO/PX;gx,gz=np.meshgrid(i*LADO+k,j*LADO+k)
    # Cuatro muestras por píxel: la descarga es más fina que la tesela.
    s=0
    for a in(-.3,.3):
        for b in(-.3,.3):
            c,n=muestra(gx+a,gz+b);s=s+np.nan_to_num(c)
    if n.mean()>.35:return None
    s=s/4;gi=np.clip(((gx-CAJA[0])/GP).astype(int),0,gw-1);gj=np.clip(((gz-CAJA[1])/GP).astype(int),0,gh-1)
    if n.any():s[n]=G[gj[n],gi[n]]
    f=D/f'{i}_{j}.webp';Image.fromarray(ajuste(s,ganancia[gj,gi].astype(np.float32)).astype(np.uint8)).save(f,quality=62,method=5)
    return [i,j,hashlib.sha256(f.read_bytes()).hexdigest()[:6]]
import multiprocessing as mp
with ProcessPoolExecutor(8,mp_context=mp.get_context('fork')) as ex:L=[x for x in ex.map(hacer,V,chunksize=4) if x]
vivos={f'{i}_{j}.webp' for i,j,_ in L}|{'global.webp'}
for f in D.iterdir():
    if f.name not in vivos:f.unlink()
(R/'dist/ortoIndice.js').write_text('// Teselas de la ortoimagen 2025: columna, fila y versión. Generado por source/orto/aerea.py.\nexport const ortoGlobal='+json.dumps(dict(version=hashlib.sha256((D/'global.webp').read_bytes()).hexdigest()[:6],caja=CAJA)).replace(' ','')+'\nexport const ortoIndice='+json.dumps(L,separators=(',',':'))+'\n')
print(len(L),'teselas',sum(f.stat().st_size for f in D.iterdir())//1000,'kB, general',(D/'global.webp').stat().st_size//1000,'kB')
