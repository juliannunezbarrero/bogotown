"""Relieve MDT 2025 de IDECA para la ladera y la cumbre de Monserrate, ya en la retícula de 8 m del juego.
   uv run --with numpy,scipy,pillow python source/monserrate/bajar.py CARPETA_DE_TRABAJO
Escribe source/monserrate/mdt2025.json.gz, la entrada de terreno.py. Sólo hace falta repetirlo si IDECA publica otro.
Datos: © UAECD/IDECA, MDT 2025, CC BY 4.0."""
import gzip,json,math,pathlib,subprocess,sys,urllib.parse
import numpy as np
from PIL import Image
from scipy import ndimage as nd
W=pathlib.Path(sys.argv[1]);W.mkdir(parents=True,exist_ok=True)
URL='https://serviciosgis.catastrobogota.gov.co/image/rest/services/Imagenes/modelodigitalterreno2025funcion/ImageServer/exportImage?'
# Nodos (gx,gz): x=8*gx, z=8*gz-115. Páginas 4_8 a 5_10 con 40 nodos de margen.
G0,G1,H0,H1=4*96-51-40,5*96+51+40,8*96-51-40,10*96+51+40
P=.000018;D=.889**2+.4579**2
ll=lambda x,z:(-74.0526848+(.889*x-.4579*z)/(110954*D),4.6771797+(-.4579*x-.889*z)/(110585*D))
c=[ll(8*x,8*z-115) for x in(G0-4,G1+4) for z in(H0-4,H1+4)]
l0,l1=min(p[0] for p in c),max(p[0] for p in c);b0,b1=min(p[1] for p in c),max(p[1] for p in c)
w,h=math.ceil((l1-l0)/P),math.ceil((b1-b0)/P);A=np.zeros((h,w),'f8')
for j in range(0,h,1200):
    for i in range(0,w,1200):
        n,m=min(1200,w-i),min(1200,h-j);f=W/f'monserrate_{i}_{j}.tif'
        if not f.exists():
            q=dict(bbox=f'{l0+i*P:.9f},{b0+j*P:.9f},{l0+(i+n)*P:.9f},{b0+(j+m)*P:.9f}',bboxSR=4326,imageSR=4326,size=f'{n},{m}',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',renderingRule='{"rasterFunction":"None"}',f='image')
            subprocess.run(['curl','-fsSL','--max-time','200','--retry','3',URL+urllib.parse.urlencode(q),'-o',f],check=True)
        A[j:j+m,i:i+n]=np.array(Image.open(f))[::-1]
ok=(A>2300)&(A<4000);print('píxeles',A.shape,'sin dato',(~ok).sum())
# El servicio entrega 0 donde no hay dato: se pesa por validez, no se mezcla.
g=lambda a:nd.gaussian_filter(a,1.5)
peso=g(ok.astype('f8'));A=g(np.where(ok,A,0))/np.maximum(peso,1e-6)
z,x=np.mgrid[H0:H1+1,G0:G1+1].astype(float);x*=8;z=z*8-115
lo,la=ll(x,z);uv=[(la-b0)/P-.5,(lo-l0)/P-.5]
v=nd.map_coordinates(A,uv,order=1);cubre=nd.map_coordinates(peso,uv,order=1)
print('cotas',v.min(),v.max(),'peso mínimo',cubre.min());assert cubre.min()>.5
q=np.rint((v-2550)*40).astype(int)
sal=pathlib.Path(__file__).with_name('mdt2025.json.gz')
sal.write_bytes(gzip.compress(json.dumps(dict(g0=G0,h0=H0,ancho=G1-G0+1,q=q.ravel().tolist()),separators=(',',':')).encode(),9,mtime=0));print(sal.stat().st_size)
