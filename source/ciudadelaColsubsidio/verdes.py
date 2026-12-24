"""Zonas verdes y copas de la Ciudadela, leídas de una aérea que NO queda en el repositorio. Escribe verdes.json:
{"pasto":[anillo,...],"copas":[[x,z,alto],...]}. Se corre una vez; datos.py sólo lee verdes.json.
Uso: uv run -q --with pillow,numpy,shapely python -I verdes.py <aerea.jpg> [<aerea2.jpg> ...]   (con su .json al lado, de source/vacios/aerea.mjs)"""
import json,os,sys,math
import numpy as np
from PIL import Image
from shapely.geometry import box,Polygon,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
Image.MAX_IMAGE_PIXELS=None
A=os.path.dirname(os.path.abspath(__file__));P=1.0
X0,Z0,X1,Z1=-9080,-2080,-7780,-640
xs=np.arange(X0+.5*P,X1,P);zs=np.arange(Z0+.5*P,Z1,P);gx,gz=np.meshgrid(xs,zs)
suma=np.zeros(gx.shape+(3,));veces=np.zeros(gx.shape)
for f in sys.argv[1:]:
    im=np.asarray(Image.open(f).convert('RGB')).astype(float);c=json.load(open(f+'.json'))['cajaLonLat'];h,w,_=im.shape
    for dx in(-.3,.3):
        for dz in(-.3,.3):
            x,z=gx+dx,gz+dz;a=.889*x-.4579*z;b=-.4579*x-.889*z
            u=((a/110954-74.0526848-c[0])/(c[2]-c[0])*w).astype(int);v=((c[3]-(b/110585+4.6771797))/(c[3]-c[1])*h).astype(int)
            ok=(u>=0)&(u<w)&(v>=0)&(v<h);suma[ok]+=im[v[ok],u[ok]];veces[ok]+=1
m=suma/np.maximum(veces,1)[...,None];r,g,b=m[...,0],m[...,1],m[...,2];luz=m.mean(-1)
verde=(veces>0)&(2*g-r-b>.13*(luz+12))&(g>r*1.03)&(luz>14)&(luz<165)
def vecinos(q,n):
    k=2*n+1;p=np.pad(q.astype(float),((n+1,n),(n+1,n))).cumsum(0).cumsum(1);H,W=q.shape
    return (p[k:k+H,k:k+W]-p[:H,k:k+W]-p[k:k+H,:W]+p[:H,:W])/k/k
firme=vecinos(verde,1)>.55
# Por filas: tiras de celdas verdes, unidas y suavizadas.
tiras=[]
for i in range(firme.shape[0]):
    f=np.flatnonzero(np.diff(np.concatenate([[0],firme[i].astype(int),[0]])))
    for a,b2 in zip(f[::2],f[1::2]):tiras.append(box(X0+a*P,Z0+i*P,X0+b2*P,Z0+(i+1)*P))
u=unary_union(tiras).buffer(1.2).buffer(-2.2).buffer(1).simplify(1.1)
limpio=lambda c:[[round(x,1),round(z,1)] for x,z in c.coords[:-1]]
pasto=[[limpio(q.exterior)]+[limpio(h) for h in q.interiors if Polygon(h).area>25] for q in u.geoms if q.area>30]
# Copas: manchas verdes oscuras y con textura.
var=np.sqrt(np.maximum(vecinos(luz*luz,3)-vecinos(luz,3)**2,0));dens=vecinos(verde&(luz<58),2)*(var>9);copas=[];usado=np.zeros(dens.shape,bool)
for k in np.argsort(-dens,axis=None)[:200000]:
    i,j=divmod(int(k),dens.shape[1])
    if dens[i,j]<.72:break
    if usado[i,j]:continue
    usado[max(0,i-7):i+8,max(0,j-7):j+8]=True
    ancho=vecinos(verde[max(0,i-8):i+9,max(0,j-8):j+9],2).mean();copas.append([round(X0+(j+.5)*P,1),round(Z0+(i+.5)*P,1),round(6.5+6*float(ancho)+((i*7+j*13)%10)*.25,1)])
json.dump(dict(pasto=pasto,copas=copas),open(A+'/verdes.json','w'),separators=(',',':'))
print(len(pasto),round(u.area),len(copas),os.path.getsize(A+'/verdes.json'))
