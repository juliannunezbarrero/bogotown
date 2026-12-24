"""Relieve MDT 2025 de IDECA de la cima de Guadalupe, en la retícula de 8 m del juego.
   uv run --with numpy,scipy,pillow python source/guadalupe/bajar.py CARPETA_DE_BALDOSAS
Lee las baldosas de 2 m ya bajadas (<u>_<v>.tif del servicio modelodigitalterreno2025funcion) y escribe
source/guadalupe/mdt2025.json.gz, la entrada de terreno.mjs. Donde no cubren queda -1. Sólo hace falta repetirlo
si IDECA publica otro. Datos: © UAECD/IDECA, MDT 2025, CC BY 4.0."""
import gzip,json,pathlib,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=pathlib.Path(sys.argv[1])
G0,G1,H0,H1=5*96-51,6*96+51,11*96-51,11*96+91
D=.889**2+.4579**2
z,x=np.mgrid[H0:H1+1,G0:G1+1].astype(float);x*=8;z=z*8-115
lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
sal=np.full(x.shape,np.nan)
for n in ('5_11','6_11','5_12','6_12','4_12'):
    f=R/(n+'.tif')
    if not f.exists():continue
    im=Image.open(f);s,t=im.tag_v2[33550],im.tag_v2[33922];a=np.array(im).astype('f8');ok=(a>2300)&(a<4000)
    g=lambda q:nd.gaussian_filter(q,1.2);w=g(ok.astype('f8'));a=g(np.where(ok,a,0))/np.maximum(w,1e-6)
    uv=[(t[4]-la)/s[1]-.5,(lo-t[3])/s[0]-.5]
    v=nd.map_coordinates(a,uv,order=1,cval=np.nan);p=nd.map_coordinates(w,uv,order=1,cval=0)
    sal=np.where(np.isnan(sal)&(p>.9),v,sal)
print('cotas',np.nanmin(sal),np.nanmax(sal),'nodos sin dato',int(np.isnan(sal).sum()),'de',sal.size)
q=np.where(np.isnan(sal),-1,np.rint((np.nan_to_num(sal)-2550)*40)).astype(int)
f=pathlib.Path(__file__).with_name('mdt2025.json.gz')
f.write_bytes(gzip.compress(json.dumps(dict(g0=G0,h0=H0,ancho=G1-G0+1,q=q.ravel().tolist()),separators=(',',':')).encode(),9,mtime=0));print(f.stat().st_size,'bytes')
