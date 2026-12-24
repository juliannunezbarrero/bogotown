"""MDT 2025 de IDECA (CC BY 4.0) en la retícula de 8 m del juego, para las páginas nuevas de la vía a La Calera.
  uv run -q --with numpy,scipy python source/laCalera/mdt.py ~/bogotown-t-datos/tanda3/33     (sólo si IDECA publica otro)
Escribe mdt2025.json.gz, la entrada de terreno.py. Fuera del Distrito, unos 100 m después del peaje, IDECA
no tiene medida: sigue Copernicus GLO-30 (superficie, 30 m), corrido para empalmar. Contra IDECA, en 1 km a la redonda: 4,5 m más alto en
promedio (copas) y 3,5 m de error medio ya descontado eso. copernicus.npz es el recorte de esa zona.
Copernicus DEM: © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, provisto por la Unión Europea y la ESA."""
import gzip,json,pathlib,sys
import numpy as np
from scipy import ndimage as nd
W=pathlib.Path(sys.argv[1]).expanduser();D=.889**2+.4579**2
Z=np.load(W/'mdt/mosaico.npz');M=Z['A'].astype('f8');l0,b0,R=float(Z['l0']),float(Z['b0']),float(Z['P']);ok=(M>2300)&(M<4000)
g=lambda a:nd.gaussian_filter(a,1.5);w=g(ok*1.);M=g(np.where(ok,M,0))/np.maximum(w,1e-6)
G0,G1,H0,H1=5*96-51-16,7*96+51,-2*96-51,-1*96+51
z,x=np.mgrid[H0:H1+1,G0:G1+1]*8.;z-=115;lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D)
uv=[(la-b0)/R-.5,(lo-l0)/R-.5];v=nd.map_coordinates(M,uv,order=1,cval=0);c=nd.map_coordinates(w,uv,order=1,cval=0)
K=np.load(W/'copernicus.npz');cop=nd.map_coordinates(K['A'].astype('f8'),[(float(K['y0'])-la)/float(K['p'])-.5,(lo-float(K['x0']))/float(K['p'])-.5],order=1,mode='nearest')
f=c<=.9;d,ix=nd.distance_transform_edt(f,return_indices=True);r=nd.gaussian_filter(np.where(f,0,v-cop)[tuple(ix)],3);t=np.clip(1-d/40,0,1);v=np.where(f,cop-4.5+(r+4.5)*t*t*(3-2*t),v)
s=pathlib.Path(__file__).with_name('mdt2025.json.gz');s.write_bytes(gzip.compress(json.dumps(dict(g0=G0,h0=H0,ancho=G1-G0+1,q=np.rint((v-2550)*40).astype(int).ravel().tolist()),separators=(',',':')).encode(),9,mtime=0));print(v.shape,'con dato',(c>.9).mean().round(2),s.stat().st_size)
