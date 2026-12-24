"""Calles planas de lado a lado en las franjas `calle13` y `puenteAranda`.

  uv run -q --with numpy,scipy python -I source/calle13/plano.py

Va entre `relieve_ideca.py calle13|puenteAranda` y `relieve_ideca.mjs`, y reescribe los dos relieve_<zona>.json.gz. La rejilla
es de 8 m: un sardinel alto, un montón de la obra o la loma vieja que queda en la orilla ladeaban la calzada. Aquí la
mezcla con el suelo de antes ya va hecha y escrita con peso completo; donde manda otra zona, ésta no escribe nada.
Repetible: el suelo de antes se arma con base_<zona>.json.gz y las demás zonas. Si otra zona cambia cerca de la
Carrera 30 o de la 68, se vuelve a correr relieve_ideca.py de las dos y después éste."""
import gzip,json
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
R=Path(__file__).resolve().parents[2];D=R/'source/cruces/datos';ZONAS=['calle13','puenteAranda'];N=103
lee=lambda p:json.loads(gzip.decompress(p.read_bytes()))
F={z:lee(D/f'relieve_{z}.json.gz') for z in ZONAS}
assert any(0<w<255 for f in F.values() for r in f for w in r[3]),'ya está aplanado: correr antes relieve_ideca.py de las dos zonas'
todas=[r for f in F.values() for r in f]
g0=min(r[1] for r in todas)-6;g1=max(r[1]+len(r[2]) for r in todas)+6;h0=min(r[0] for r in todas)-6;h1=max(r[0] for r in todas)+7
H,W=h1-h0,g1-g0
def rejilla(filas,k):
    A=np.full((H,W),np.nan)
    for r in filas:
        a,b=max(r[1],g0),min(r[1]+len(r[k]),g1)
        if h0<=r[0]<h1 and a<b:A[r[0]-h0,a-g0:b-g0]=[np.nan if v is None else v for v in r[k][a-r[1]:b-r[1]]]
    return A
# Suelo que hay en las páginas, en las unidades del juego (1/40 m sobre 2550).
hoy=np.full((H,W),np.nan)
for v in range((h0-51)//96,(h1+51)//96+1):
    for u in range((g0-51)//96,(g1+51)//96+1):
        p=next((q for q in(R/f'dist/ciudad/urbana/mdt/{u}_{v}.bin',R/f'dist/ciudad/mdt/{u}_{v}.bin') if q.exists()),None)
        if not p:continue
        b=p.read_bytes();b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
        q=np.frombuffer(b,'<i2').astype(np.int64).reshape(N,N).cumsum(0).cumsum(1)
        x=np.arange(N)+u*96-51-g0;z=np.arange(N)+v*96-51-h0;i=(x>=0)&(x<W);j=(z>=0)&(z<H)
        hoy[np.ix_(z[j],x[i])]=q[np.ix_(j,i)]
# De la página al suelo original, y encima las demás zonas: así da lo mismo si la franja ya estaba aplicada o no.
original=hoy.copy();puesto=np.zeros((H,W),bool)
for p in sorted(D.glob('base_*.json.gz')):
    b=lee(p);B=rejilla(b,3)
    if not np.isfinite(B).any():continue
    A=rejilla(b,2);m=np.isfinite(A)&(B==hoy)&~puesto;original[m]=A[m];puesto|=m
OC=np.zeros((H,W));OP=np.zeros((H,W))
for p in sorted(D.glob('relieve_*.json.gz')):
    if p.name[8:-8] in ZONAS:continue
    o=lee(p);w=np.nan_to_num(rejilla(o,3))/255
    if w.any():c=np.nan_to_num(rejilla(o,2));m=w>OP;OC[m]=c[m];OP[m]=w[m]
hoy=np.where(OP>0,np.round(original+(OC-original)*OP),original)
C=np.zeros((H,W));P=np.zeros((H,W))
for z in ZONAS:
    c,w=np.nan_to_num(rejilla(F[z],2)),np.nan_to_num(rejilla(F[z],3))/255;m=w>P;C[m]=c[m];P[m]=w[m]
# Lo que ya tiene relieve propio de otra zona se respeta, con transición.
P*=1-np.clip(nd.maximum_filter(OP,3),0,1)
Y=(np.where(np.isfinite(hoy),hoy,C)*(1-P)+C*P)/40;P0=P.copy()
ejes=[]
for i in range(int((g0*8+128)//256),int((g1*8+128)//256)+1):
    for j in range(int((h0*8+128)//256),int((h1*8+128)//256)+1):
        p=R/f'dist/ciudad/urbana/{i}_{j}.bin'
        if not p.exists():continue
        for v in lee(p)[0]:
            if len(v)>6 and v[6] and abs(v[6])>=2:continue
            q=np.array(v[3],float)/10;L=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
            if L[-1]<4:continue
            d=np.linspace(0,L[-1],max(2,int(L[-1]/3)+1));gx,gz=np.interp(d,L,q[:,0])/8-g0,(np.interp(d,L,q[:,1])+115)/8-h0
            ok=(gx>3)&(gx<W-4)&(gz>3)&(gz<H-4)
            if ok.sum()>1:ejes.append((gx[ok],gz[ok],min(v[0]/100,8),{3:12,2:12,1:4}.get(v[1],1)))
def ladeo(A):
    r=[]
    for gx,gz,w,_ in ejes:
        if len(gx)<3:continue
        dx,dz=np.gradient(gx),np.gradient(gz);l=np.hypot(dx,dz)+1e-9;a,b=-dz/l*w/8,dx/l*w/8
        s=nd.map_coordinates(P0,[gz,gx],order=1)>.02;f=lambda s:nd.map_coordinates(A,[gz+s*b,gx+s*a],order=1)
        r.append((np.abs(f(1)-f(-1))/(2*w))[s])
    r=np.concatenate(r);return f'{100*(r>.05).mean():.1f} % de los puntos, máximo {100*r.max():.0f} %'
print(len(ejes),'calles. Más de 5 % de lado a lado, antes:',ladeo(hoy/40),'| mezcla:',ladeo(Y),end=' ')
antes=Y.copy();suave=np.clip(P0/.03,0,1)
for _ in range(5):
    S=np.zeros_like(Y);Q=np.zeros_like(Y);M=np.zeros_like(Y)
    for gx,gz,w,mando in ejes:
        y=nd.gaussian_filter1d(nd.map_coordinates(Y,[gz,gx],order=1),3,mode='nearest');r=(w+14)/8;k=int(np.ceil(r));i0,j0=np.floor(gx).astype(int),np.floor(gz).astype(int)
        for a in range(-k,k+2):
            for b in range(-k,k+2):
                i,j=i0+a,j0+b;d=np.hypot(i-gx,j-gz)*8;v=(d<w+14)&(i>=0)&(i<W)&(j>=0)&(j<H)
                if not v.any():continue
                q=mando*np.exp(-(np.maximum(0,d[v]-w*.6)/4.5)**2);np.add.at(S,(j[v],i[v]),q*y[v]);np.add.at(Q,(j[v],i[v]),q)
                t=np.clip((w+14-d[v])/7,0,1);np.maximum.at(M,(j[v],i[v]),t*t*(3-2*t))
    Y=np.where(Q>1e-9,Y+(S/np.maximum(Q,1e-9)-Y)*M*suave,Y)
print('| al final:',ladeo(Y),'| mayor retoque %.1f m'%np.abs(Y-antes)[P0>0].max())
for z in ZONAS:
    s=[]
    for gz,gx,c,w in F[z]:
        y=Y[gz-h0,gx-g0:gx-g0+len(c)];p=P0[gz-h0,gx-g0:gx-g0+len(c)];q=np.isfinite(hoy[gz-h0,gx-g0:gx-g0+len(c)])
        s.append([gz,gx,[int(round(v*40)) for v in y],[255 if a>0 and b else 0 for a,b in zip(p,q)]])
    (D/f'relieve_{z}.json.gz').write_bytes(gzip.compress(json.dumps(s,separators=(',',':')).encode(),9,mtime=0))
