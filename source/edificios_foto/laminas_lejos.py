"""Fachadas de los edificios hechos desde fotos para verlos desde el aire: dist/edificios/lejos/.

uv run --with numpy,pillow python source/edificios_foto/laminas_lejos.py
Proyecta cada modelo compilado sobre sus cuatro caras y su techo, a 85 cm por píxel, y reúne
los de cada bloque de 2048 m en una lámina. El juego dibuja una o dos cajas por edificio.
"""
import gzip,hashlib,json,math,pathlib,re,shutil,struct,sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parents[2];E=R/'dist/edificios';S=E/'lejos'
P=85;ANCHO=2048;BLOQUE=2048
# Vidrio: lo que devuelve de lejos, casi todo cielo, sobre el color del modelo.
def lineal(c):c=np.asarray(c)/255.;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(v):v=np.clip(v,0,1);return np.where(v<=.0031308,v*12.92,1.055*v**(1/2.4)-.055)
FACTOR=[.62,.62,.72,1,.6]
def tinte(m,c):
    v=lineal([c>>16&255,c>>8&255,c&255])*FACTOR[m]
    if m==3:v=v*.30+np.array([.060,.078,.098])
    return srgb(v)*255
def filas(e):
    if 'columnas' in e and e['columnas']:
        c=e['columnas'];a=b=0
        for i in range(len(c[0])):
            q=[c[j][i] for j in range(8)]
            if q[0]>=6:
                q+=[c[j][a] for j in range(8,15)];a+=1
                if q[0]==7:q+=[c[j][b] for j in range(15,18)];b+=1
            yield q
    else:yield from e['caras']
def edificio(e):
    F=[q for q in filas(e)]
    if not F:return None
    X=[1e9,-1e9];Y=[1e9,-1e9];Z=[1e9,-1e9];caras=[]
    def ext(A,*v):A[0]=min(A[0],*v);A[1]=max(A[1],*v)
    for q in F:
        k,m,c=q[:3]
        if k<6:
            a0,a1,b0,b1,p=q[3:8]
            v=((p,p),(a0,a1),(b0,b1)) if k<2 else ((a0,a1),(p,p),(b0,b1)) if k<4 else ((a0,a1),(b0,b1),(p,p))
            caras.append((k,m,c,v,None))
        else:
            t=[q[3+3*i:6+3*i] for i in range(4)];v=tuple((min(r[j] for r in t),max(r[j] for r in t)) for j in range(3));caras.append((k,m,c,v,t))
        ext(X,*v[0]);ext(Y,*v[1]);ext(Z,*v[2])
    X[0],Z[0]=math.floor(X[0]),math.floor(Z[0]);Y[0]=0
    W,H,D=(max(2,math.ceil((A[1]-A[0])/P)) for A in(X,Y,Z))
    if W>600 or D>600 or H>500:return None
    # Orden en la lámina: frente, derecha, fondo, izquierda, techo.
    caja={4:(0,H,W),1:(0,H,D),5:(0,H,W),0:(0,H,D),3:(0,D,W)};im={k:[np.zeros((h,w,4),np.float32),np.full((h,w),-1e9)] for k,(_,h,w) in caja.items()}
    def pinta(k,u0,u1,w0,w1,prof,col,poli=None):
        A,B=im[k];h,w=B.shape
        x0,x1=max(0,round(u0)),min(w,max(round(u0)+1,round(u1)));y0,y1=max(0,round(w0)),min(h,max(round(w0)+1,round(w1)))
        if x0>=x1 or y0>=y1:return
        # Lo más angosto que un píxel se mezcla según lo que ocupa.
        parte=min(1,(u1-u0))*min(1,(w1-w0))
        if parte<.2:return
        z=B[y0:y1,x0:x1];m=z<=prof
        if poli is not None:
            g=Image.new('L',(x1-x0,y1-y0));ImageDraw.Draw(g).polygon([(a-x0,b-y0) for a,b in poli],fill=1);m&=np.asarray(g)>0
        if not m.any():return
        t=A[y0:y1,x0:x1]
        if parte<.95:
            v=m&(t[...,3]>0);t[v,:3]=t[v,:3]*(1-parte)+col*parte
        else:t[m]=(*col,255);z[m]=prof
    for k,m,c,((x0,x1),(y0,y1),(z0,z1)),t in caras:
        col=tinte(m,c)
        def lado(s,pol=None):
            if s in(4,5):pinta(s,(x0-X[0])/P,(x1-X[0])/P,(Y[1]-y1)/P,(Y[1]-y0)/P,-z0 if s==4 else z1,col,pol and [((a-X[0])/P,(Y[1]-b)/P) for a,b,_ in t])
            elif s in(0,1):pinta(s,(z0-Z[0])/P,(z1-Z[0])/P,(Y[1]-y1)/P,(Y[1]-y0)/P,-x0 if s==0 else x1,col,pol and [((d-Z[0])/P,(Y[1]-b)/P) for _,b,d in t])
            elif s==3:pinta(3,(x0-X[0])/P,(x1-X[0])/P,(z0-Z[0])/P,(z1-Z[0])/P,y1,col,pol and [((a-X[0])/P,(d-Z[0])/P) for a,_,d in t])
        if t is None:
            if k!=2:lado(k)
        else:
            a,b,d=(np.array(v,float) for v in(t[0],t[1],t[2]));n=np.cross(b-a,d-a);l=np.linalg.norm(n)
            if l<1:continue
            n/=l;ejes=[(abs(n[0]),(0,1)),(abs(n[1]),(3,)),(abs(n[2]),(4,5))]
            for peso,s in ejes:
                if peso>.35:
                    for r in s:lado(r,True)
    # Uno o dos volúmenes según las alturas vistas desde arriba.
    alto=im[3][1];lleno=im[3][0][...,3]>0
    if not lleno.any():return None
    a=alto[lleno];tope=float(np.percentile(a,97));H0=float(Y[1]);cajas=[]
    def rect(m):
        f=np.where(m.mean(1)>.08)[0];c=np.where(m.mean(0)>.08)[0]
        return (c[0]*P,(c[-1]+1)*P,f[0]*P,(f[-1]+1)*P) if len(f) and len(c) else None
    arriba=lleno&(alto>tope*.62);abajo=lleno&~arriba
    if abajo.sum()>.12*lleno.sum() and tope>700:
        r=rect(arriba);b=float(np.percentile(alto[abajo],80))
        if r and b>200 and r[0]<r[1]:cajas=[(0,W*P,0,b,0,D*P),(r[0],r[1],0,tope,r[2],r[3])]
    if not cajas:cajas=[(0,W*P,0,tope,0,D*P)]
    # Extender el color a lo vacío: los niveles pequeños no se ensucian de negro.
    def lleno_(t):
        q=t[...,3]>0
        if q.any():t[~q,:3]=t[q,:3].mean(0)
        return t.astype(np.uint8)
    return dict(X=X[0],Z=Z[0],W=W,D=D,H=H,Y=Y[1],cajas=cajas,tira=lleno_(np.concatenate([im[k][0] for k in(4,1,5,0)],1)),techo=lleno_(im[3][0]))
def sector(f):
    d=json.loads(gzip.open(f).read());s=[]
    for id,e in (d.get('edificios') or d.get('fachadas')).items():
        try:r=edificio(e)
        except Exception as x:print('sin lámina',id,repr(x)[:80]);continue
        if r:r.update(id=int(id),o=e['o'],d=e['d'],f=e['f']);s.append(r)
    return s
if __name__=='__main__':
    todo=[]
    with ProcessPoolExecutor(8) as ex:
        for s in ex.map(sector,sorted(E.glob('*.bin')),chunksize=4):todo+=s
    bloques={}
    for r in todo:
        # Las celdas del mapa miden 256 m y empiezan en (-128,-243).
        cx=r['o'][0]+(r['d'][0]*r['W']+r['f'][0]*r['D'])*P/200;cz=r['o'][1]+(r['d'][1]*r['W']+r['f'][1]*r['D'])*P/200
        bloques.setdefault((math.floor(cx/BLOQUE),math.floor(cz/BLOQUE)),[]).append(r)
    S.mkdir(exist_ok=True);indice=[];px=0;vivos=set()
    for (i,j),L in sorted(bloques.items()):
        L.sort(key=lambda r:r['id']);M=sorted([(r[k],n,k) for n,r in enumerate(L) for k in('tira','techo')],key=lambda t:(-t[0].shape[0],t[1],t[2]));x=y=alto=0;pos={}
        for t,n,k in M:
            h,w=t.shape[:2]
            if x+w+2>ANCHO:x=0;y+=alto;alto=0
            pos[n,k]=(x+1,y+1);x+=w+2;alto=max(alto,h+2)
        T=np.zeros((-(-(y+alto)//64)*64,ANCHO,4),np.uint8);b=bytearray()
        for t,n,k in M:
            (u,v),(h,w)=pos[n,k],t.shape[:2];T[v-1:v+h+1,u-1:u+w+1]=np.pad(t,((1,1),(1,1),(0,0)),'edge')
        for n,r in enumerate(L):
            (u,v),(ut,vt)=pos[n,'tira'],pos[n,'techo']
            for c in r['cajas']:
                b+=struct.pack('<I19f',r['id'],r['o'][0]+(r['d'][0]*r['X']+r['f'][0]*r['Z'])*.01,r['o'][1]+(r['d'][1]*r['X']+r['f'][1]*r['Z'])*.01,*r['d'],*r['f'],*[v/100 for v in c],u,v,r['W'],r['D'],r['Y']/100,ut,vt)
        n=f'{i}_{j}';Image.fromarray(T).save(S/(n+'.webp'),quality=74,method=5,alpha_quality=60);(S/(n+'.bin')).write_bytes(gzip.compress(bytes(b),9,mtime=0))
        v=hashlib.sha256((S/(n+'.webp')).read_bytes()+(S/(n+'.bin')).read_bytes()).hexdigest()[:6];indice.append([i,j,v,T.shape[0]]);px+=T.shape[0]*ANCHO;vivos|={n+'.webp',n+'.bin'}
    for f in S.iterdir():
        if f.name not in vivos:f.unlink()
    (R/'dist/fachadasIndice.js').write_text('// Bloques de 2048 m con láminas de fachada: columna, fila, versión y alto en píxeles. Generado por source/edificios_foto/laminas_lejos.py.\nexport const fachadasIndice='+json.dumps(indice,separators=(',',':'))+'\n')
    print(len(todo),'edificios',sum(len(r['cajas']) for r in todo),'cajas',len(bloques),'bloques',round(px/1e6,1),'Mpx',sum(f.stat().st_size for f in S.iterdir())//1000,'kB')
