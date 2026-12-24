"""Loma falsa de la malla lejana junto a la Carrera 2 (x 1860 a 2700, z 140 a 540): iba hasta 130 m por encima de IDECA 2025.
  python3 source/laCalera/loma.py                                    pone los nodos de loma.json en horizonte.bin; repetible
  uv run -q --with numpy,scipy python source/laCalera/loma.py --calcular ~/bogotown-t-datos/tanda3/33     los vuelve a calcular
Sólo escribe los nodos de su caja y de dos nodos más alrededor (96 m), que pasan poco a poco a lo de antes. Los pone fijos, sin mirar los vecinos: puede
correr antes o después de source/monserrate/terreno.py y source/guadalupe/terreno.mjs, que escriben otras cajas del mismo archivo. horizonte.bin es
binario y git no lo une: al juntar ramas se toma una versión y se corren encima los tres guiones."""
import gzip,json,pathlib,sys
A=pathlib.Path(__file__).resolve().parent;F=A.parents[1]/'dist/ciudad/urbana/horizonte.bin';J=A/'loma.json'
I0,I1,J0,J1,B=439,456,435,443,2 # nodos: x=48*(i-400), z=48*(j-432)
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
    W=pathlib.Path(sys.argv[sys.argv.index('--calcular')+1]).expanduser();Z=np.load(W/'mdt/mosaico.npz');M=Z['A'].astype('f8');l0,b0,P=float(Z['l0']),float(Z['b0']),float(Z['P']);M=nd.gaussian_filter(np.where((M>2300)&(M<4000),M,2550),8);D=.889**2+.4579**2
    antes=json.loads(J.read_text())['antes'] if J.exists() else None;q=leer();w=I1-I0+1+2*B;h=J1-J0+1+2*B
    if antes is None:antes=[q[(J0-B+b)*701+I0-B+a] for b in range(h) for a in range(w)]
    nuevo=[]
    for b in range(h):
        for a in range(w):
            x,z=48.*(I0-B+a-400),48.*(J0-B+b-432);lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
            v=2*(nd.map_coordinates(M,[[(la-b0)/P-.5],[(lo-l0)/P-.5]],order=1)[0]-2550);f=max(0,B-a,a-(w-1-B),B-b,b-(h-1-B));t=1-f/(B+1);t=t*t*(3-2*t);nuevo.append(round(antes[b*w+a]*(1-t)+v*t))
    J.write_text(json.dumps(dict(i0=I0-B,j0=J0-B,ancho=w,antes=antes,nuevo=nuevo),separators=(',',':'))+'\n')
    e=[abs(a-b)/2 for a,b in zip(antes,nuevo)];print('nodos',len(nuevo),'cambio medio',round(sum(e)/len(e),1),'mayor',max(e))
N=json.loads(J.read_text());q=leer()
for k,v in enumerate(N['nuevo']):q[(N['j0']+k//N['ancho'])*701+N['i0']+k%N['ancho']]=v
print('horizonte.bin','reescrito' if escribir(q) else 'ya estaba')
