"""Cajas de los edificios bajos que no están en siluetas.bin, siluetasMedias.bin ni perfil.bin.
   uv run --with shapely,numpy python source/lejania/volumenes.py [--todo]
Sólo rehace los bloques cuyos edificios cambiaron: source/lejania/bloques.json guarda la huella de cada uno.
Escribe dist/ciudad/lejos/<a>_<b>.bin (bloques de 2048 m) y dist/lejosIndice.js. dist/cerros.js los pide
sólo desde los cerros. Las casas pegadas de altura parecida van en una sola caja mientras el rectángulo
común no invente más de un 14 % de techo; siempre dentro de una celda, para poder ocultarla con ella."""
import gzip,json,math,re,struct,pathlib,hashlib
from collections import defaultdict
from multiprocessing import Pool
import numpy as np,shapely,shapely.geometry as sh
from shapely.ops import unary_union
RAIZ=pathlib.Path(__file__).resolve().parents[2];D=RAIZ/'dist/ciudad'
ALTO=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
leer=lambda f:(lambda b:gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)(f.read_bytes())
ya=set()
for n in ('siluetas','siluetasMedias','urbana/perfil'):
    b=leer(D/(n+'.bin'));ya|={struct.unpack_from('<I',b,k+9)[0] for k in range(0,len(b),13)}
def celda(f):
    G=[]
    for id,pisos,uso,r,*_ in json.loads(leer(f))[1]:
        if id&0xffffffff in ya or len(r)<3:continue
        p=sh.Polygon(np.asarray(r)/10).buffer(0)
        if p.area<25 or p.geom_type!='Polygon':continue
        G.append([p,pisos*ALTO[uso],uso,id&0xffffffff,p.area])
    vivo=[True]*len(G);n0=len(G)
    if G:
        for vuelta in range(3):
            idx=[k for k,v in enumerate(vivo) if v];arbol=shapely.STRtree([G[k][0] for k in idx]);hubo=False
            for k in idx:
                if not vivo[k]:continue
                for q in arbol.query(G[k][0].buffer(.6)):
                    m=idx[q]
                    if m==k or not vivo[m] or not vivo[k]:continue
                    a,b=G[k],G[m]
                    if abs(a[1]-b[1])>3.3 or a[0].distance(b[0])>.5:continue
                    u=sh.MultiPoint([*a[0].exterior.coords,*b[0].exterior.coords]).minimum_rotated_rectangle
                    s=a[4]+b[4]
                    if u.geom_type!='Polygon' or u.area>1.14*s:continue
                    c=u.exterior.coords
                    if max(math.dist(c[0],c[1]),math.dist(c[1],c[2]))>46:continue
                    mayor=a if a[4]>=b[4] else b
                    G[k]=[u,(a[1]*a[4]+b[1]*b[4])/s,mayor[2],mayor[3],s];vivo[m]=False;hubo=True
            if not hubo:break
    sal=[]
    for k,v in enumerate(vivo):
        if not v:continue
        p,h,uso,id,s=G[k];q=p.minimum_rotated_rectangle
        if q.geom_type!='Polygon':continue
        o,a,b,*_=q.exterior.coords;x,z=q.centroid.coords[0];e=.97*math.sqrt(min(1,s/q.area))
        w,l=(min(255,max(2,round(d*e))) for d in (math.dist(o,a),math.dist(a,b)))
        sal.append((math.floor(x/2048),math.floor(z/2048),struct.pack('<hhBBBBBI',round(x),round(z),w,l,
            round(math.atan2(a[1]-o[1],a[0]-o[0])*128/math.pi)%256,min(255,max(3,round(h))),uso,id)))
    return n0,sal
def leer_edificios(f):
    """Edificios de la celda, como texto canónico para la huella."""
    e=json.loads(leer(f))[1]
    return json.dumps([[*q[:4],(q[0]&0xffffffff) in ya] for q in e],separators=(',',':')) if e else ''
if __name__=='__main__':
    import sys
    celdas={}
    for dir in (D,D/'norte',D/'urbana'):
        for f in dir.glob('*_*.bin'):
            if re.fullmatch(r'-?\d+_-?\d+',f.stem):celdas[f.stem]=f   # manda urbana, luego norte
    # Un edificio cae en el bloque de su centro, que puede quedar algo fuera de su celda.
    texto={k:leer_edificios(celdas[k]) for k in sorted(celdas)};de=defaultdict(list)
    for k,t in texto.items():
        if not t:continue
        i,j=map(int,k.split('_'));x,z=i*256,j*256-115
        for b in {(math.floor((x+u)/2048),math.floor((z+v)/2048)) for u in (-256,0,256) for v in (-256,0,256)}:de[b].append(k)
    guion=hashlib.sha1(pathlib.Path(__file__).read_bytes().split(b'def leer_edificios')[0]).hexdigest()
    huella={f'{i}_{j}':hashlib.sha1((guion+''.join(k+texto[k] for k in ks)).encode()).hexdigest()[:12] for (i,j),ks in de.items()}
    registro=RAIZ/'source/lejania/bloques.json';dest=D/'lejos';dest.mkdir(exist_ok=True)
    antes={} if '--todo' in sys.argv or not registro.exists() else json.loads(registro.read_text())
    # [huella de los edificios, huella del archivo]; sin archivo cuando ningún edificio cae en el bloque.
    sello=lambda b:hashlib.sha1((dest/(b+'.bin')).read_bytes()).hexdigest()[:6] if (dest/(b+'.bin')).exists() else ''
    viejos={b for b,h in huella.items() if antes.get(b)!=[h,sello(b)]}
    grupos=defaultdict(bytearray);n=0
    trabajo=sorted({k for b in viejos for k in de[tuple(map(int,b.split('_')))]})
    if trabajo:
        with Pool(min(6,1+len(trabajo)//60)) as pool:
            for n0,sal in pool.imap(celda,[celdas[k] for k in trabajo],chunksize=8):
                n+=n0
                for i,j,b in sal:grupos[f'{i}_{j}']+=b
    for b in viejos:
        f=dest/(b+'.bin')
        if grupos.get(b):f.write_bytes(gzip.compress(bytes(grupos[b]),mtime=0))
        elif f.exists():f.unlink()
    for f in dest.glob('*_*.bin'):
        if f.stem not in huella:f.unlink()
    orden=sorted(huella,key=lambda b:tuple(map(int,b.split('_'))))
    registro.write_text('{\n'+',\n'.join(f'"{b}":{json.dumps([huella[b],sello(b)])}' for b in orden)+'\n}\n')
    indice=[[*map(int,b.split('_')),sello(b)] for b in orden if sello(b)]
    # suelo.mjs escribe la otra línea del índice.
    f=RAIZ/'dist/lejosIndice.js';suelo=re.search(r'export const sueloLejos=.*\n',f.read_text()) if f.exists() else None
    f.write_text('// Bloques de 2048 m con las casas lejanas y su versión. Generado por source/lejania/volumenes.py.\nexport const lejosIndice='+json.dumps(indice,separators=(',',':'))+'\n'+(suelo[0] if suelo else ''))
    print('bloques',len(indice),'· rehechos',len(viejos),'· celdas leídas de nuevo',len(trabajo),'· edificios',n)
