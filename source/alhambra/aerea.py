"""Lee en la aérea el color de cubierta de cada predio (cubiertas.json) y las copas grandes de árbol (copas.json).
Las imágenes no se guardan en el repo: carpeta con las de source/vacios/aerea.mjs y su .json.
Uso: uv run -q --with shapely,numpy,pillow,scipy python -I source/alhambra/aerea.py <carpeta>"""
import sys,os,json,glob,math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from shapely import contains_xy
from shapely.geometry import Polygon
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from zona import BARRIO,CELDAS
geo=lambda x,z:((.889*x-.4579*z)/110954-74.0526848,(-.4579*x-.889*z)/110585+4.6771797)
def juego(lo,la):
    a=(lo+74.0526848)*110954;b=(la-4.6771797)*110585;return .889*a-.4579*b,-.4579*a-.889*b
H=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.jpg')):
    j=json.load(open(f+'.json'));H.append((os.path.basename(f).split('_')[0],j['cajaLonLat'],np.asarray(Image.open(f).convert('RGB')).astype(float)))
def clase(px):
    """Color típico de la cubierta, sin la sombra."""
    if len(px)<12:return None
    v=px.max(1);px=px[v>=np.percentile(v,25)];R,G,B=np.median(px,0);M=max(R,G,B);s=(M-min(R,G,B))/max(M,1);t=np.mean((px[:,0]>px[:,2]*1.28)&(px[:,0]>px[:,1]*1.1))
    if t>.5:return 'roja' if R>G*1.7 and R>130 else 'teja'
    if G>R*1.08 and G>B*1.05 and s>.14:return 'verde'
    if M<92:return 'oscura'
    if M>178:return 'blanca'
    return 'gris'
O={}
for c in CELDAS:
    d=abrir(c)
    for e in d[1] if d else []:
        g=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0)
        if not BARRIO.contains(g.centroid):continue
        q=g.buffer(-.5);q=g if q.is_empty else q;x0,z0,x1,z1=q.bounds;X,Z=np.meshgrid(np.arange(x0,x1,.5),np.arange(z0,z1,.5));k=contains_xy(q,X,Z);X=X[k];Z=Z[k];voto={}
        for fuente,(a,b,p,r),im in H:
            lo,la=geo(X,Z);n=im.shape[0];u=(lo-a)/(p-a)*n;v=(r-la)/(r-b)*n
            if len(u)==0 or u.min()<0 or v.min()<0 or u.max()>=n or v.max()>=n:continue
            k=clase(im[v.astype(int),u.astype(int)])
            if k:voto.setdefault(fuente,k)
        a,b=voto.get('esri'),voto.get('catastro');O[e[0]]=(b if b in('teja','oscura') and a in('gris','roja',None) else a) or b or 'gris'
json.dump(O,open(A+'/cubiertas.json','w'),indent=0,sort_keys=True)
import collections;print(collections.Counter(O.values()))
C=[]
for fuente,(a,b,p,r),im in H:
    if fuente!='esri':continue
    R,G,B=[nd.gaussian_filter(im[...,i],2) for i in range(3)];n=im.shape[0];m=(G>R*1.03)&(G>B*1.12)&(G<125)
    m=nd.binary_opening(m,iterations=3);t=nd.distance_transform_edt(m)*(p-a)*110954/n;t=nd.gaussian_filter(t,3);pico=(t==nd.maximum_filter(t,13))&(t>1.3)
    for v,u in zip(*np.nonzero(pico)):
        x,z=juego(a+(u+.5)/n*(p-a),r-(v+.5)/n*(r-b));C.append((round(x,1),round(z,1),round(min(4,t[v,u]),1)))
from shapely.geometry import Point
C.sort(key=lambda c:-c[2]);P=[]
for c in C:
    if BARRIO.buffer(15).contains(Point(c[:2])) and all(math.dist(c[:2],q[:2])>4.5 for q in P):P.append(c)
json.dump(sorted(P),open(A+'/copas.json','w'),separators=(',',':'));print('copas',len(P))
