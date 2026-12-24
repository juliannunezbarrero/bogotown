"""Lee en la aérea (Esri, sólo mirada: no entra al juego ni al repositorio) si cada techo es gris (0), de teja (1) o claro (2).
Uso: leer_techos.py aerea1.jpg aerea2.jpg ... (con su .json de source/vacios/aerea.mjs) -> source/niza/techos.json"""
import json,os,sys
import numpy as np
from PIL import Image,ImageDraw
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,A+'/../casas']
from celdas import abrir
from zonas import ANTIGUA,RACIMO,OCHO,NORTE,VILLAS
from shapely.geometry import Polygon
fotos=[(m:=json.load(open(f+'.json')),np.array(Image.open(f).convert('RGB')).astype(int)) for f in sys.argv[1:]];o={};n=[0,0,0]
def pix(m,s,x,z):
    c=m['cajaLonLat'];lon=(.889*x-.4579*z)/110954-74.0526848;lat=(-.4579*x-.889*z)/110585+4.6771797
    return (lon-c[0])/(c[2]-c[0])*s,(c[3]-lat)/(c[3]-c[1])*s
for i in range(-18,-9):
    for j in range(-13,-3):
        for e in (abrir(f'{i}_{j}') or [0,[]])[1]:
            r=[(x/10,z/10) for x,z in e[3]];g=Polygon(r).buffer(0)
            if not any(q.contains(g.centroid) for q in(ANTIGUA,RACIMO,OCHO,NORTE,VILLAS)):continue
            for m,im in sorted(fotos,key=lambda f:f[0]['medioLadoM']):
                s=im.shape[0];p=[pix(m,s,*q) for q in r]
                if not all(4<a<s-4 and 4<b<s-4 for a,b in p):continue
                x0,y0=int(min(a for a,_ in p)),int(min(b for _,b in p));k=Image.new('1',(int(max(a for a,_ in p))-x0+2,int(max(b for _,b in p))-y0+2));ImageDraw.Draw(k).polygon([(a-x0,b-y0) for a,b in p],fill=1);k=np.array(k)
                c=im[y0:y0+k.shape[0],x0:x0+k.shape[1]][k];R,G,B=c.T;rojo=((R-B>38)&(R-G>18)).mean();v=np.median(c.sum(1)/3)
                t=1 if rojo>.4 else 2 if v>178 else 0;o[e[0]]=t;n[t]+=1;break
json.dump(o,open(A+'/techos.json','w'),separators=(',',':'));print('gris, teja, claro',n)
