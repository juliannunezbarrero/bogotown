"""Copas del norte oriental medidas sobre la aérea de Esri: posición y radio, nada de la imagen entra al repositorio.
  uv run -q --with numpy,scipy,pillow python source/norteOriental/arboles.py <carpeta de trabajo>
Escribe source/norteOriental/arboles.json: [x, z, radio] en metros del juego. Sólo hace falta para renovarlo."""
import json,subprocess,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
AQUI=Path(__file__).resolve().parent;W=Path(sys.argv[1]);W.mkdir(parents=True,exist_ok=True)
x0,z0,x1,z1=-4112,-11510,-3196,-10226;cx,cz=(x0+x1)/2,(z0+z1)/2;H=900;px=2048
f=W/'copas.jpg'
if not f.exists():subprocess.run(['node',str(AQUI.parent/'vacios/aerea.mjs'),str(cx),str(cz),str(H),str(f),'esri',str(px)],check=True)
im=np.asarray(Image.open(f)).astype('f4');X,Z=np.meshgrid(np.arange(x0,x1)+.5,np.arange(z0,z1)+.5);dx,dz=X-cx,Z-cz
u=px/2+(.889*dx-.4579*dz)*px/2/H;v=px/2-(-.4579*dx-.889*dz)*px/2/H
g=np.stack([nd.map_coordinates(im[...,k],[v,u],order=1,mode='nearest') for k in range(3)],-1)
luz=g.mean(-1);verde=g[...,1]-(g[...,0]+g[...,2])/2
# Copa: más oscura que el prado de alrededor. La sombra cae al noroccidente y es más negra y azulada.
osc=nd.gaussian_filter(luz,1.6);fondo=nd.gaussian_filter(luz,14)
m=(osc<56)&(osc<fondo-13)|(osc<44)
m=nd.binary_opening(m,iterations=1);d=nd.distance_transform_edt(m)
pico=(d==nd.maximum_filter(d,size=7))&(d>=1.9);P=sorted(((float(d[j,i]),i,j) for j,i in zip(*np.nonzero(pico))),reverse=True)
r=[]
for c,i,j in P:
    R=min(6.5,max(2.2,c+.8))
    if all((i-a)**2+(j-b)**2>(max(4.4,.95*max(R,q)))**2 for a,b,q in r):r.append((i,j,R))
sal=[[round(float(x0+i+.5),1),round(float(z0+j+.5),1),round(q,1)] for i,j,q in r]
(AQUI/'arboles.json').write_text('[\n'+',\n'.join(json.dumps(q) for q in sorted(sal))+'\n]\n')
v=Image.fromarray(g.clip(0,255).astype('u1'));D=ImageDraw.Draw(v)
for i,j,q in r:D.ellipse([i-q,j-q,i+q,j+q],outline='#ff0')
v.save(W/'copas_ver.jpg');print(len(sal),'copas')
