"""Cresta de los cerros entre las calles 85 y 100 en la malla lejana (x 2930 a 3700, z -290 a 960): iba hasta 120 m por debajo de IDECA 2025.
  python3 source/laCalera/cresta.py                                  pone los nodos de cresta.json en horizonte.bin; repetible
  uv run -q --with numpy,scipy python source/laCalera/cresta.py --calcular ~/bogotown-t-datos/tanda3/33     los vuelve a calcular
  python3 source/laCalera/cresta.py --quitar                         vuelve a los nodos de antes
Cambia la silueta que se ve desde el norte: va en su propio commit para poder quitarla sola. Sólo escribe los nodos de su caja y dos más alrededor
(96 m); no toca los de loma.py, monserrate/terreno.py ni guadalupe/terreno.mjs, y corre en cualquier orden con ellos.
Donde el Distrito no tiene medida (x mayor de 3600, z de 50 a 340), Copernicus GLO-30 menos 4,5 m."""
import gzip,json,pathlib,sys
A=pathlib.Path(__file__).resolve().parent;F=A.parents[1]/'dist/ciudad/urbana/horizonte.bin';J=A/'cresta.json'
I0,I1,J0,J1,B=461,477,426,452,2 # nodos: x=48*(i-400), z=48*(j-432)
def leer():
    from array import array
    d=array('h');d.frombytes(gzip.decompress(F.read_bytes()));q=[0]*len(d)
    for j in range(1056):
        s=0
        for i in range(701):
            k=j*701+i;s+=d[k];q[k]=s+(q[k-701] if j else 0)
    return q
def escribir(q):
    from array import array
    d=array('h',[0])*len(q)
    for j in range(1056):
        for i in range(701):
            k=j*701+i;d[k]=q[k]-(q[k-1] if i else 0)-(q[k-701] if j else 0)+(q[k-702] if i and j else 0)
    b=d.tobytes()
    if gzip.decompress(F.read_bytes())==b:return False
    F.write_bytes(gzip.compress(b,9,mtime=0));return True
if '--calcular' in sys.argv:
    import numpy as np
    from scipy import ndimage as nd
    W=pathlib.Path(sys.argv[sys.argv.index('--calcular')+1]).expanduser();Z=np.load(W/'mdt/mosaico.npz');M=Z['A'].astype('f8');l0,b0,P=float(Z['l0']),float(Z['b0']),float(Z['P']);ok=(M>2300)&(M<4000);p=nd.gaussian_filter(ok*1.,6);M=nd.gaussian_filter(np.where(ok,M,0),6)/np.maximum(p,1e-6);D=.889**2+.4579**2;K=np.load(W/'copernicus.npz')
    antes=json.loads(J.read_text())['antes'] if J.exists() else None;q=leer();w=I1-I0+1+2*B;h=J1-J0+1+2*B
    if antes is None:antes=[q[(J0-B+b)*701+I0-B+a] for b in range(h) for a in range(w)]
    nuevo=[];sin=[];nada=[]
    for b in range(h):
        for a in range(w):
            x,z=48.*(I0-B+a-400),48.*(J0-B+b-432);lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
            uv=[[(la-b0)/P-.5],[(lo-l0)/P-.5]];hay=nd.map_coordinates(p,uv,order=1,cval=0)[0];v=2*(nd.map_coordinates(M,uv,order=1)[0]-2550)
            if hay<.6:v=2*(nd.map_coordinates(K['A'].astype('f8'),[[(float(K['y0'])-la)/float(K['p'])-.5],[(lo-float(K['x0']))/float(K['p'])-.5]],order=1,cval=0)[0]-2554.5);sin.append((round(x),round(z)))
            if v<-400:v=antes[b*w+a];nada.append((round(x),round(z))) # ni IDECA ni el recorte de Copernicus
            f=max(0,B-a,a-(w-1-B),B-b,b-(h-1-B));t=1-f/(B+1);t=t*t*(3-2*t);nuevo.append(round(antes[b*w+a]*(1-t)+v*t))
    J.write_text(json.dumps(dict(i0=I0-B,j0=J0-B,ancho=w,antes=antes,nuevo=nuevo),separators=(',',':'))+'\n')
    e=[abs(a-b)/2 for a,b in zip(antes,nuevo)];print('nodos',len(nuevo),'cambio medio',round(sum(e)/len(e),1),'mayor',max(e),'de Copernicus',len(sin),'sin fuente, como estaban',nada)
N=json.loads(J.read_text());q=leer()
for k,v in enumerate(N['antes' if '--quitar' in sys.argv else 'nuevo']):q[(N['j0']+k//N['ancho'])*701+N['i0']+k%N['ancho']]=v
print('horizonte.bin','reescrito' if escribir(q) else 'ya estaba')
