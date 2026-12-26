"""Dibuja una malla de dist/autos con el procesador, sin navegador ni GPU.
Uso: uv run -q --with numba,numpy,pillow python -I source/autos/mirar.py <salida.jpg> <clave> [lejos] [tono=rrggbb[,rrggbb]] [giro,altura,distancia[,mira_y[,mira_z]]] ...
giro en grados: 0 de frente, 90 costado derecho, 180 cola, 270 costado izquierdo. dentro=x,y,z,rumbo,inclinación (grados) mira desde un punto del vehículo."""
import sys,os,json,math,gzip,subprocess
import numpy as np
from numba import njit
from PIL import Image
aqui=os.path.dirname(os.path.abspath(__file__));D=os.path.join(aqui,'..','..','dist','autos')
W,H=1000,560
@njit(cache=False,fastmath=True)
def pintar(P,N,C,al,zb,im):
    h,w=zb.shape
    for t in range(P.shape[0]):
        a=P[t]
        if min(a[0,2],a[1,2],a[2,2])<.02:continue
        A=(a[1,0]-a[0,0])*(a[2,1]-a[0,1])-(a[1,1]-a[0,1])*(a[2,0]-a[0,0])
        if abs(A)<1e-9:continue
        for y in range(max(0,int(min(a[0,1],a[1,1],a[2,1]))),min(h-1,int(max(a[0,1],a[1,1],a[2,1])+1))+1):
            for x in range(max(0,int(min(a[0,0],a[1,0],a[2,0]))),min(w-1,int(max(a[0,0],a[1,0],a[2,0])+1))+1):
                X=x+.5;Y=y+.5
                l1=((X-a[0,0])*(a[2,1]-a[0,1])-(Y-a[0,1])*(a[2,0]-a[0,0]))/A;l2=((a[1,0]-a[0,0])*(Y-a[0,1])-(a[1,1]-a[0,1])*(X-a[0,0]))/A;l0=1-l1-l2
                if l0<0 or l1<0 or l2<0:continue
                i0=l0/a[0,2];i1=l1/a[1,2];i2=l2/a[2,2];iz=i0+i1+i2
                if iz<=zb[y,x]:continue
                if al[t]>=1:zb[y,x]=iz
                for k in range(3):
                    v=(i0*C[t,0,k]+i1*C[t,1,k]+i2*C[t,2,k])/iz;im[y,x,k]=im[y,x,k]*(1-al[t])+v*al[t]
CERCA=.085
def partir(p,col,al,Z):
    """Corta en el plano cercano del juego, como la GPU: botar el triángulo entero esconde lo que de verdad se ve."""
    d=Z<CERCA;n=d.sum(1);P=[p[n==0]];C=[col[n==0]];A=[al[n==0]]
    for t in np.nonzero((n>0)&(n<3))[0]:
        o=[]
        for i in range(3):
            j=(i+1)%3
            if not d[t,i]:o.append((p[t,i],col[t,i]))
            if d[t,i]!=d[t,j]:
                k=(CERCA+1e-5-Z[t,i])/(Z[t,j]-Z[t,i]);o.append((p[t,i]+(p[t,j]-p[t,i])*k,col[t,i]+(col[t,j]-col[t,i])*k))
        for i in range(1,len(o)-1):P.append(np.array([[o[0][0],o[i][0],o[i+1][0]]]));C.append(np.array([[o[0][1],o[i][1],o[i+1][1]]]));A.append(al[t:t+1])
    return np.concatenate(P),np.concatenate(C),np.concatenate(A)
def leer(clave,lejos):
    if clave.endswith('.json'):
        # Volcado de ver_cabina.mjs: color lineal y transparencia por vértice.
        q=json.load(open(clave));f=lambda k,n:np.array(q[k],float).reshape(-1,3,n);p=f('V',3);a=f('A',1)[...,0]
        g=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-12);n=f('N',3);n=np.where((np.abs((n*g[:,None]).sum(-1,keepdims=True))<.3),g[:,None],n)
        return {'cabina':(p,n,f('C',3),a)}
    m=json.load(open(os.path.join(aqui,'meta',clave+'.json')));b=open(os.path.join(aqui,'lejos',clave+'.bin'),'rb').read() if lejos else subprocess.run(['node',os.path.join(aqui,'apretar.mjs'),'--abrir',clave],stdout=subprocess.PIPE,check=True).stdout;r={}
    if b[:2]==b'\x1f\x8b':b=gzip.decompress(b)
    for k,(d,nv,ni) in m['lejos' if lejos else 'cerca'].items():
        q=np.frombuffer(b,np.dtype([('p','<i2',3),('n','i1',3),('x','i1'),('c','u1',3),('u','u1'),('v','u1'),('y','u1')]),nv,d);i=np.frombuffer(b,'<u2',ni,d+nv*16).reshape(-1,3).astype(int)
        r[k]=(q['p'][i]/m['escala'],q['n'][i]/127.,q['c'][i]/255.,q['u'][i]/32.)
    return r
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def tono(h):return lin(np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]))
def vista(piezas,tonos,g,alto,dist,my=1.8,mz=.4,dentro=None):
    S=2;w,h=W*S,H*S;t=math.radians(g);ojo=np.array([math.sin(t)*dist,alto,-math.cos(t)*dist+mz]);mira=np.array([0,my,mz]);f=mira-ojo;f/=np.linalg.norm(f);d=np.cross(f,[0,1,0]);d/=np.linalg.norm(d);u=np.cross(d,f);foc=w/2/math.tan(math.radians(21))
    if dentro:
        x,y,z,r,i=dentro;r,i=math.radians(r),math.radians(i);ojo=np.array([x,y,z]);f=np.array([math.sin(r)*math.cos(i),math.sin(i),-math.cos(r)*math.cos(i)]);d=np.cross(f,[0,1,0]);d/=np.linalg.norm(d);u=np.cross(d,f);foc=h/2/math.tan(math.radians(35.5))
    im=np.zeros((h,w,3));im[:]=np.linspace(.62,.86,h)[:,None,None]*np.array([.80,.88,1.]);zb=np.zeros((h,w));sol=np.array([.45,.75,-.48]);sol/=np.linalg.norm(sol)
    T=[];piso=np.array([[-30,0,-30],[30,0,-30],[30,0,30],[-30,0,30]],float)
    s=np.array([[-1.4,.005,-6.1],[1.4,.005,-6.1],[1.4,.005,6.9],[-1.4,.005,6.9]])
    for q,c in((piso,.16),(s,.05)):
        g0=[q[0]+(q[1]-q[0])*i/12+(q[3]-q[0])*j/12 for j in range(13) for i in range(13)];ix=[(j*13+i,j*13+i+1,j*13+i+14,j*13+i+13) for j in range(12) for i in range(12)]
        p=np.array([[g0[a],g0[b],g0[e]] for q4 in ix for a,b,e in((q4[0],q4[1],q4[2]),(q4[0],q4[2],q4[3]))]);T.append((p,np.full(p.shape,c),np.ones(len(p))))
    for k in sorted(piezas,key=lambda k:k=='luna'):
        p,n,c,uv=piezas[k];c=lin(c) if k!='cabina' else c
        if k=='chapa':
            v=np.clip((c[...,1:2]-.503)/.497,0,1);c=tonos[0]*v+tonos[1]*(1-v)
        e=ojo-p;e/=np.linalg.norm(e,axis=-1,keepdims=True);n=np.where((n*e).sum(-1,keepdims=True)<0,-n,n);l=np.clip(n@sol,0,1)[...,None];cielo=(n[...,1:2]*.5+.5)
        borde=(1-np.clip((n*e).sum(-1,keepdims=True),0,1))**4;col=c*(1.55*l+.35+.45*cielo)
        if k=='faro':col=c*.9
        if k in('chapa','luna'):
            r=2*(n*e).sum(-1,keepdims=True)*n-e;amb=np.where(r[...,1:2]>0,.75,.18);col=col*(1-(.05+.5*borde))+amb*(.05+.5*borde)
            if k=='luna':col=col*.6+amb*.10
        if k=='cabina':col=c*(.55*l+.55+.75*cielo);T.append((p,col,uv.mean(1)));continue
        T.append((p,col,np.full(len(p),.62 if k=='luna' and uv.max()<3.6 and len(piezas)>3 else 1.)))
    for p,col,al in T:
        o=np.argsort(-np.linalg.norm(p.mean(1)-ojo,axis=1));p,col,al=p[o],col[o],al[o];p,col,al=partir(p,col,al,(p-ojo)@f);q=p-ojo;Z=q@f;pant=np.stack([w/2+q@d/Z*foc,h/2-q@u/Z*foc,Z],-1);pintar(pant,pant,np.ascontiguousarray(col),al,zb,im)
    im=np.clip(im,0,1.6);im=np.clip((im*(2.51*im+.03))/(im*(2.43*im+.59)+.14),0,1)**(1/2.2);return Image.fromarray((im*255).astype('uint8')).resize((W,H),Image.LANCZOS)
arg=sys.argv[3:];lejos='lejos' in arg;tn=next((a[5:] for a in arg if a.startswith('tono=')),'f0f0ec,2458a6').split(',');tn=[tono(tn[0]),tono(tn[-1])]
vistas=[[0,2,9,1.8,0,[float(v) for v in a[7:].split(',')]] if a.startswith('dentro=') else [float(v) for v in a.split(',')] for a in arg if a!='lejos' and not a.startswith('tono=')];piezas=leer(sys.argv[2],lejos)
if 'cabina' in piezas:W,H=1280,633
o=Image.new('RGB',(W*(2 if len(vistas)>1 else 1),H*((len(vistas)+1)//2)))
for i,v in enumerate(vistas):o.paste(vista(piezas,tn,*v),(W*(i%2),H*(i//2)))
o.save(sys.argv[1],quality=90)
