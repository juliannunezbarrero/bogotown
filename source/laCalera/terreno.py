"""Relieve de la vía a La Calera: páginas nuevas al oriente y franja aplanada a lo ancho en las que ya existían.
  uv run -q --with numpy,scipy python source/laCalera/terreno.py [--medir]
  node source/cruces/relieve_ideca.mjs laCalera
Entradas: mdt2025.json.gz (mdt.py), eje.json (ejes.py) y celdas.json. Idempotente.
La cota del eje es la de IDECA y no se mueve. La calzada copiaba la ladera (20 % de lado en la mediana, 56 % en lo peor): aquí se buscan los cambios
más pequeños de las muestras que dejan calzada y berma con su peralte. El suelo del juego es un B-spline cúbico de esas muestras cada 8 m, y por eso
se ajusta la curva y no la muestra. Sólo se mueven muestras a menos de LIBRE metros del eje.
Páginas nuevas: urbana/mdt/ de NUEVAS. Páginas de antes: zona relieve_laCalera.json.gz, que aplica source/cruces/relieve_ideca.mjs."""
import gzip,json,pathlib,re,sys
import numpy as np
from scipy import ndimage as nd,sparse
from scipy.sparse.linalg import spsolve
from scipy.spatial import cKDTree
A=pathlib.Path(__file__).resolve().parent;R=A.parents[1];C=R/'dist/ciudad';DATOS=R/'source/cruces/datos'
NUEVAS=[(5,-2),(5,-1),(6,-2),(6,-1),(7,-1)];LIBRE=21;MEDIA=5.2
ya=json.loads;leer=lambda f:np.frombuffer(gzip.decompress(f.read_bytes()),'<i2').reshape(103,103).astype(int).cumsum(0).cumsum(1)
G0,G1,H0,H1=1*96-51,7*96+51,-2*96-51,1*96+51;W=G1-G0+1;H=H1-H0+1
corte=lambda u,v:np.s_[v*96-51-H0:v*96+52-H0,u*96-51-G0:u*96+52-G0]
viejo=np.full((H,W),np.nan)
for f in (C/'mdt').glob('*.bin'):
    if re.fullmatch(r'-?\d+_-?\d+',f.stem):
        u,v=map(int,f.stem.split('_'))
        if 1<=u<=7 and -2<=v<=1:viejo[corte(u,v)]=leer(f)/40
# Si la zona ya se aplicó, se parte de lo que había antes.
base=DATOS/'base_laCalera.json.gz'
previas=np.zeros((H,W),bool)
if base.exists():
    for gz,gx,a,b in ya(gzip.decompress(base.read_bytes())):
        for k,(p,q) in enumerate(zip(a,b)):
            if p is not None:previas[gz-H0,gx+k-G0]=True
            if p is not None and round(viejo[gz-H0,gx+k-G0]*40)==q:viejo[gz-H0,gx+k-G0]=p/40
gz,gx=np.mgrid[H0:H1+1,G0:G1+1];X,Z=gx*8.,gz*8.-115
hz=np.frombuffer(gzip.decompress((C/'urbana/horizonte.bin').read_bytes()),'<i2').reshape(1056,701).astype(int).cumsum(0).cumsum(1)/2
lej=nd.map_coordinates(hz,[Z/48+432,X/48+400],order=1)
m=ya(gzip.decompress((A/'mdt2025.json.gz').read_bytes()));q=np.array([np.nan if v is None else v/40 for v in m['q']]).reshape(-1,m['ancho'])
ide=np.full((H,W),np.nan);a,b=m['h0']-H0,m['g0']-G0;ide[a:a+q.shape[0],b:b+q.shape[1]]=q
def seguir(v,alcance):
    """Donde falta v, la malla lejana corrida para empalmar con el borde de v, y suelta del todo a `alcance` metros."""
    d,ix=nd.distance_transform_edt(np.isnan(v),return_indices=True);s=nd.gaussian_filter(np.where(np.isnan(v),0,v-lej)[tuple(ix)],2);t=np.clip(1-d*8/alcance,0,1)
    return np.where(np.isnan(v),lej+s*t*t*(3-2*t),v)
suelo=seguir(ide,200)
# A más de 260 m el juego disuelve el suelo alto y deja la malla de los cerros, que entre 215 y 380 m se hunde hasta 16 m. Si la malla va más arriba que
# eso, en medio queda cielo: pasa al oriente del peaje, donde va 20 a 50 m por encima. Lejos de la vía el suelo no baja de 9 m por debajo de ella.
J=ya((A/'eje.json').read_text());RET=np.array(J['retorno']);centro=RET[:-1].mean(0)
cerca=np.minimum(cKDTree(np.array(J['eje'])[:,:2]).query(np.c_[X.ravel(),Z.ravel()])[0].reshape(X.shape),np.maximum(0,np.hypot(X-centro[0],Z-centro[1])-9.5));t=np.clip((cerca-8)/22,0,1)
suelo=np.maximum(suelo,suelo+(lej-9-suelo)*t*t*(3-2*t))
# En el borde del mapa el suelo baja a la malla lejana, como en Monserrate.
celdas=ya((A/'celdas.json').read_text())['celdas'];hay={tuple(map(int,p.stem.split('_'))) for c in('','norte','urbana') for p in(C/c).glob('*_*.bin') if re.fullmatch(r'-?\d+_-?\d+',p.stem)}|{tuple(map(int,c.split('_'))) for c in celdas}
ci,cj=np.floor((X+128)/256).astype(int),np.floor((Z+243)/256).astype(int);falta=np.array([[(i,j) not in hay for i,j in zip(p,o)] for p,o in zip(ci,cj)])
t=np.clip((nd.distance_transform_edt(~falta)*8-12)/80,0,1);t=t*t*(3-2*t);meta=suelo*t+lej*(1-t)
s=np.array([1,4,1])/6;B=lambda a:nd.convolve1d(nd.convolve1d(a,s,axis=0,mode='nearest'),s,axis=1,mode='nearest')
libre=np.isnan(viejo);d,ix=nd.distance_transform_edt(libre,return_indices=True)
# Contra las páginas de antes manda lo que había: el salto se reparte en 12 muestras.
salto=np.where(libre,0,viejo-meta)[tuple(ix)];w=np.clip(1-d/12,0,1);obj=np.where(libre,meta+nd.gaussian_filter(salto,1)*w*w*(3-2*w),viejo);p=obj.copy()
for _ in range(40):p=np.where(libre,p+(obj-B(p))*np.clip(d/3,0,1),viejo)
# --- Franja de la vía.
E=np.array(ya((A/'eje.json').read_text())['eje']);largo=np.r_[0,np.cumsum(np.hypot(*np.diff(E[:,:2],axis=0).T))]
t=np.gradient(E[:,:2],axis=0);t/=np.hypot(*t.T)[:,None];n=np.c_[-t[:,1],t[:,0]];arbol=cKDTree(E[:,:2])
def filas(x,z):
    u,v=np.asarray(x)/8-G0,(np.asarray(z)+115)/8-H0;i,j=np.floor(u).astype(int),np.floor(v).astype(int);f=lambda t:np.stack([(1-t)**3,3*t**3-6*t*t+4,-3*t**3+3*t*t+3*t+1,t**3],-1)/6;a,b=f(u-i),f(v-j)
    col=(j[:,None,None]-1+np.arange(4)[None,:,None])*W+i[:,None,None]-1+np.arange(4)[None,None,:];return sparse.csr_matrix(((a[:,None,:]*b[:,:,None]).ravel(),(np.repeat(np.arange(len(u)),16),col.ravel())),shape=(len(u),H*W))
ver=lambda q,x,z:filas(x,z)@q.ravel()
# Entrada: junto al paso de la Carrera 6 el suelo se queda como está; de 85 a 135 m pasa al perfil, y antes no se mueve ni una
# muestra: ahí está la boca del paso inferior de la Avenida Carrera 6.
entra=np.clip((largo-85)/50,0,1)
O=np.arange(-MEDIA,MEDIA+.1,1.3);px=(E[:,0,None]+n[:,0,None]*O).ravel();pz=(E[:,1,None]+n[:,1,None]*O).ravel();ph=(E[:,2,None]+np.clip(O,-4,4)*E[:,3,None]/100).ravel();pw=np.repeat(np.where(entra<1,entra*5,5.),len(O))
# Lejos de un tramo de ida y vuelta: sólo cuenta lo que tiene a ese punto como el más cercano.
_,k=arbol.query(np.c_[px,pz]);vale=abs(largo[k]-np.repeat(largo,len(O)))<14;px,pz,ph,pw=px[vale],pz[vale],ph[vale],pw[vale]
# El retorno va plano, a la cota del final.
rx,rz=np.meshgrid(np.arange(-14,14.1,2),np.arange(-14,14.1,2));k=np.hypot(rx,rz)<14.2;rx,rz=centro[0]+rx[k],centro[1]+rz[k];k=arbol.query(np.c_[rx,rz])[0]>5.4;rx,rz=rx[k],rz[k]
px,pz,ph,pw=np.r_[px,rx],np.r_[pz,rz],np.r_[ph,np.full(len(rx),E[-1,2])],np.r_[pw,np.full(len(rx),2.)]
dn=np.minimum(arbol.query(np.c_[X.ravel(),Z.ravel()])[0],np.maximum(0,np.hypot(X-centro[0],Z-centro[1])-10).ravel());cual=arbol.query(np.c_[X.ravel(),Z.ravel()])[1];
# La Avenida Carrera 6 baja a su paso inferior pegada a los primeros metros: sus muestras tampoco.
c6=[]
for c in('5_1','5_2'):
    for v in ya(gzip.decompress((C/f'{c}.bin').read_bytes()))[0]:
        if v[2]!='Avenida Carrera 6':continue
        r=np.array(v[3])/10;l=np.r_[0,np.cumsum(np.hypot(*np.diff(r,axis=0).T))];u=np.linspace(0,l[-1],int(l[-1]/3)+2);c6+=[(a,b) for a,b in zip(np.interp(u,l,r[:,0]),np.interp(u,l,r[:,1])) if b>255]
lejos6=cKDTree(np.array(c6)).query(np.c_[X.ravel(),Z.ravel()])[0]>13
mueve=np.flatnonzero((dn<LIBRE)&(largo[cual]>78)&lejos6);r0=p.ravel()
M1=filas(px,pz);e1=ph-M1@r0
ox,oz=[],[]
for o in np.r_[np.arange(8,31,3.),-np.arange(8,31,3.)]:ox.append(E[:,0]+n[:,0]*o);oz.append(E[:,1]+n[:,1]*o)
ox,oz=np.concatenate(ox),np.concatenate(oz);dd=np.minimum(arbol.query(np.c_[ox,oz])[0],np.maximum(0,np.hypot(ox-centro[0],oz-centro[1])-8));k=dd>7.5;ox,oz,dd=ox[k],oz[k],dd[k];M2=filas(ox,oz);w2=np.interp(dd,[7.5,12,20,30],[.02,.12,.5,1])
# Las casas de al lado conservan su suelo y las demás calles también, salvo en el empate mismo.
fx,fz,fw=[],[],[]
for f in (C).glob('*_*.bin'):
    if not re.fullmatch(r'\d+_-?\d+',f.stem):continue
    i,j=map(int,f.stem.split('_'))
    if not(4<=i<=11 and -6<=j<=2):continue
    c=ya(gzip.decompress(f.read_bytes()))
    for e in c[1]:
        r=np.array(e[3])/10
        if arbol.query(r)[0].min()>30:continue
        a,b=r.min(0),r.max(0);r=np.r_[r,[r.mean(0)],(r+np.roll(r,1,0))/2];d_=arbol.query(r)[0];fx+=list(r[:,0]);fz+=list(r[:,1]);fw+=list(np.interp(d_,[5,7.5],[0,5]))
    for v in c[0]:
        r=np.array(v[3])/10;l=np.r_[0,np.cumsum(np.hypot(*np.diff(r,axis=0).T))]
        if l[-1]<2:continue
        u=np.linspace(0,l[-1],int(l[-1]/3)+2);r=np.c_[np.interp(u,l,r[:,0]),np.interp(u,l,r[:,1])];d_=arbol.query(r)[0]
        if np.median(d_)<4 or d_.min()>30:continue
        fx+=list(r[:,0]);fz+=list(r[:,1]);fw+=list(np.interp(d_,[5.5,11],[0,6]))
M3=filas(fx,fz)
M=sparse.vstack([sparse.diags(pw)@M1[:,mueve],sparse.diags(w2)@M2[:,mueve],sparse.diags(fw)@M3[:,mueve],.03*sparse.eye(len(mueve))]).tocsr();y=np.r_[pw*e1,np.zeros(len(ox)+len(fx)+len(mueve))]
de=spsolve((M.T@M).tocsc(),M.T@y);q=p.copy();q.ravel()[mueve]+=de;q=np.where(np.isnan(viejo)|(abs(q-p)>.012),np.rint(q*40)/40,p)
# --- Medidas, por tramo de 500 m.
def lado(c,a=3.):return (ver(c,*(E[:,:2]+n*a).T)-ver(c,*(E[:,:2]-n*a).T))/(2*a)*100
antes,ahora,eje=lado(p),lado(q),ver(q,*E[:,:2].T);print('eje - IDECA: media',abs(eje-E[:,2])[34:].mean().round(3),'máx',abs(eje-E[:,2])[34:].max().round(2))
for i in range(0,int(largo[-1]),500):
    k=(largo>=max(135,i))&(largo<i+500);g=np.gradient(eje,largo)*100
    print(f'{i:5} m  lado % mediana y peor: antes {np.median(abs(antes[k])):4.1f} {abs(antes[k]).max():4.1f}  ahora {np.median(abs(ahora[k])):4.1f} {abs(ahora[k]).max():4.1f}  fuera de su peralte {abs(ahora-E[:,3])[k].max():4.1f}  cuesta {g[k].min():.1f} a {g[k].max():.1f}')
print('mayor cambio de una muestra',abs(q-p).max().round(1),'muestras',int((abs(q-p)>.012).sum()))
np.savez_compressed('/tmp/campo.npz',p=p,q=q,G0=G0,H0=H0) if '--guardar' in sys.argv else None
if '--medir' in sys.argv:sys.exit()
def escribir(f,v):
    b=np.diff(np.diff(v,axis=0,prepend=0),axis=1,prepend=0);assert abs(b).max()<32768;b=b.astype('<i2').tobytes()
    if not f.exists() or gzip.decompress(f.read_bytes())!=b:f.write_bytes(gzip.compress(b,9,mtime=0));print('escrita',f.name,f.stat().st_size)
for u,v in NUEVAS:escribir(C/'urbana/mdt'/f'{u}_{v}.bin',np.rint(q[corte(u,v)]*40).astype(int))
r=[];toca=~np.isnan(viejo)&(abs(q-p)>.012);toca|=previas # Lo que salió de la franja va con peso 0: relieve_ideca.mjs lo devuelve a su cota.
for j in range(H):
    # Tramos seguidos, para no llevar muestras que no cambian.
    k=np.flatnonzero(toca[j])
    for g in np.split(k,np.flatnonzero(np.diff(k)>1)+1) if len(k) else []:r.append([int(j+H0),int(g[0]+G0),[int(round(v*40)) for v in q[j,g]],[255 if abs(q[j,i]-p[j,i])>.012 else 0 for i in g]])
(DATOS/'relieve_laCalera.json.gz').write_bytes(gzip.compress(json.dumps(r,separators=(',',':')).encode(),9,mtime=0));(DATOS/'franja_laCalera.json').write_text('{"sobreIdeca":true}\n')
f=R/'dist/urbana.js';t=f.read_text();m=re.search(r'const terreno=(\{.*?\})',t);F=ya(m[1])
for u,v in NUEVAS:
    r=F.get(str(u),[]);l=sorted({v}|{k for a,b in zip(r[::2],r[1::2]) for k in range(a,b+1)});o=[]
    for k in l:
        if o and o[-1]==k-1:o[-1]=k
        else:o+=[k,k]
    F[str(u)]=o
f.write_text(t.replace(m[1],json.dumps(dict(sorted(F.items(),key=lambda e:int(e[0]))),separators=(',',':')),1))
