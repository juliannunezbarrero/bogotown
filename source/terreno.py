"""MDT 2025 IDECA/UAECD, CC BY 4.0. Ejecutar desde la caché. Coordenadas de píxel al centro."""
import numpy as np, subprocess, urllib.parse, concurrent.futures, json, gzip
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
D=Path(__file__).resolve().parents[1]/'dist'/'ciudad'
url='https://serviciosgis.catastrobogota.gov.co/image/rest/services/Imagenes/modelodigitalterreno2025funcion/ImageServer/exportImage?'
lon,lat=-74.0526848,4.6771797
def ll(x,z):
 return lon+(.889*x-.4579*z)/(110954*(.889**2+.4579**2)),lat+(-.4579*x-.889*z)/(110585*(.889**2+.4579**2))
def parte(name,i,j,n,s):
 p=Path(f'{name}_{i}_{j}.tif')
 l=lon+n*s*i;b=lat+n*s*j
 if not p.exists():
  params=dict(bbox=','.join(f'{x:.9f}' for x in [l,b,l+n*s,b+n*s]),bboxSR=4326,imageSR=4326,size=f'{n},{n}',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',renderingRule='{"rasterFunction":"None"}',f='image')
  tmp=p.with_suffix('.part')
  subprocess.run(['curl','-fsSL','--max-time','200','--retry','3',url+urllib.parse.urlencode(params),'-o',tmp],check=True)
  with Image.open(tmp) as im:
   assert im.size==(n,n) and im.mode=='F'
   print(p, im.tag_v2.get(33922), im.tag_v2.get(33550), im.getextrema(),flush=True)
  tmp.rename(p)
 return np.array(Image.open(p))[::-1]
def mosaico(name,n,s):
 k=4 if name=='urbana' else 1;n//=k
 with concurrent.futures.ThreadPoolExecutor(2) as ex:
  a=list(ex.map(lambda u:parte(name,u%(2*k)-k,u//(2*k)-k,n,s),range(4*k*k)))
 return np.block([a[i:i+2*k] for i in range(0,len(a),2*k)])
# Tamaño de celda entre 1,04 y 1,06 m en el plano urbano, 9 m en el horizonte
N=4000; S=.0000095
M=1460; R=.000081


def toma(a,n,s,x,z):
 """Interpolación bilineal; NaN si toca un píxel sin dato o cae fuera del mosaico.
 El servicio entrega 0 en los vacíos. Mezclado con el suelo vecino (2568 m) daba cotas
 de 2300 a 2560 m que sano() aceptaba: así salió el hueco de -143 m de la Carrera 13
 con Calle 63. Fuera del mosaico se repetía el borde (esquinas orientales del núcleo)."""
 l,b=ll(x,z)
 c=[(b-lat)/s+n-.5,(l-lon)/s+n-.5]
 ok=sano(a)
 v=nd.map_coordinates(np.where(ok,a,0),c,order=1,mode='constant',cval=0)
 return np.where(nd.map_coordinates(ok.astype('f4'),c,order=1,mode='constant',cval=0)>.9999,v,np.nan)
def sano(a):
 return np.isfinite(a)&(a>2300)&(a<4000)
def rellenar(v,ok,maximo=40000):
 """Membrana de Laplace en los vacíos interiores de hasta 'maximo' muestras.
 Los que llegan al borde de la matriz, o son mayores, toman la cota válida más cercana.
 Devuelve también las muestras resueltas con membrana."""
 v=v[tuple(nd.distance_transform_edt(~ok,return_distances=False,return_indices=True))]
 hecho=np.zeros(v.shape,bool)
 vacios,_=nd.label(~ok)
 for k,(f,c) in enumerate(nd.find_objects(vacios),1):
  if f.start==0 or c.start==0 or f.stop==v.shape[0] or c.stop==v.shape[1]:continue
  caja=np.s_[f.start-1:f.stop+1,c.start-1:c.stop+1]
  m=vacios[caja]==k
  if m.sum()>maximo:continue
  w=v[caja].astype('f8')
  for _ in range(20000):
   n=(np.roll(w,1,0)+np.roll(w,-1,0)+np.roll(w,1,1)+np.roll(w,-1,1))/4
   cambio=abs(n-w)[m].max();w[m]=n[m]
   if cambio<1e-4:break
  v[caja]=np.where(m,w,v[caja]);hecho[caja]|=m
 return v,hecho
def guardar(filename,data):
 filename.parent.mkdir(exist_ok=True)
 filename.write_bytes(gzip.compress(data,9,mtime=0))
def matriz(filename,a,escala):
 q=np.round((a-2550)*escala).astype('i4')
 # Predictor bidimensional. El primer registro de cada fila depende sólo de la anterior.
 d=np.diff(np.diff(q,axis=0,prepend=0),axis=1,prepend=0)
 assert d.min()>=-32768 and d.max()<=32767
 guardar(filename,d.astype('<i2').tobytes())
 return 2550+q.astype('f8')/escala
def fondo():
 a=mosaico('horizonte',M,R)
 z,x=np.mgrid[-9984:9985:48,-4032:7537:48]
 v=toma(a,M,R,x,z)
 ok=sano(v)
 v,interior=rellenar(v,ok)
 ok|=interior
 # No se inventa un segundo cordón en el borde del distrito. Prolongar la última ladera hacia abajo.
 dist,idx=nd.distance_transform_edt(~ok,return_indices=True)
 v=np.maximum(2520,v[tuple(idx)]-dist*9)
 v=nd.median_filter(v,size=3)*.21+.79*v
 matriz(D/'relieve.bin',v,2)
 print('horizonte',v.shape,ok.mean(),(D/'relieve.bin').stat().st_size)
 perfiles()
def perfiles():
 import siluetas
 siluetas.generar()
def generar():
 h=mosaico('horizonte',M,R)
 a=mosaico('urbana',N,S)
 # Malla continua de muestras suavizadas. Filtrado gaussiano de unos 4 m con ponderación por validez.
 z,x=np.mgrid[-3595:3366:2,-3480:3481:2]
 v=toma(a,N,S,x,z)
 ok=sano(v)
 print('muestras válidas zona jugable',ok[(abs(x)<2900)&(abs(z+115)<2900)].mean())
 den=nd.gaussian_filter(ok.astype('f4'),2.1)
 hg=nd.gaussian_filter(np.where(ok,v,0),2.1)/np.maximum(.001,den)
 otros=den<.3
 hg[otros]=toma(h,M,R,x[otros],z[otros])
 ok=sano(hg)
 if not ok.all():hg,_=rellenar(hg,ok)
 # No se duplica la geometría de torres ni se suman cotas DSM. Limitar artefactos aislados.
 grid=hg[::4,::4]
 med=nd.median_filter(grid,size=3)
 grid=med+np.clip(grid-med,-1.85,1.85)
 # Encajar el eje de vía a la rasante observada. Se muestrea cada 2,5 m y se omiten
 # extremos puntuales. La comprobación posterior interpola en posiciones diferentes.
 ajuste=[]
 for file in sorted(D.glob('*_*.bin')):
  for ancho,clase,nombre,path,*_ in json.loads(gzip.decompress(file.read_bytes()))[0]:
   for (u,w),(r,t) in zip(path,path[1:]):
    L=np.hypot(r-u,t-w)/10
    if L<1:continue
    for f in np.arange(1,L,2.5)/L:ajuste.append(((u+(r-u)*f)/10,(w+(t-w)*f)/10,ancho,(r-u)/10/L,(t-w)/10/L))
 px,pz,ancho,du,dv=np.array(ajuste).T
 ref=toma(a,N,S,px,pz)
 coord=[(pz+115)/8+435,px/8+435]
 ix=np.rint(coord).astype(int)
 cnt=np.zeros(grid.shape)
 peso=np.clip(ancho/380,.42,1.6)*sano(ref)
 ref=np.where(sano(ref),ref,2550) # sin peso, pero un NaN contagiaría el ajuste
 np.add.at(cnt,tuple(ix),peso)
 norm=nd.gaussian_filter(cnt,.74)+.08
 for _ in range(3):
  res=ref-nd.map_coordinates(grid,coord,order=3,prefilter=False)
  err=np.zeros(grid.shape)
  np.add.at(err,tuple(ix),np.clip(res,-.41,.41)*peso)
  grid+=nd.gaussian_filter(err,.74)/norm*.84
 # Donde una única superficie no puede reproducir puente y paso inferior a la vez,
 # suavizar el salto de cota sólo junto a tramos anómalos del casco urbano.
 base=grid.copy()
 limite=np.where(px<1000,.122,np.where(px<2080,.208,.35))
 for _ in range(6):
  perfil=np.array([nd.map_coordinates(grid,[coord[0]+dz,coord[1]+dx],order=3,prefilter=False) for dz,dx in [(0,-.65),(0,.65),(-.65,0),(.65,0)]])
  grad=np.abs(du*(perfil[0]-perfil[1])+dv*(perfil[2]-perfil[3]))/10.4
  puntos=np.zeros_like(grid)
  np.maximum.at(puntos,tuple(ix),np.clip((grad-limite)*7.5,0,1))
  mascara=nd.maximum_filter(puntos,size=5)
  cambio=(nd.gaussian_filter(grid,1.25)-grid)*nd.gaussian_filter(mascara,1.1)*.86
  maximo=np.where(np.arange(grid.shape[1])*8-3480<1050,4,1.1)
  grid=base+np.clip(grid+cambio-base,-maximo,maximo)
 print('Ajustes locales',np.count_nonzero(abs(grid-base)>.15))
 for j in range(-4,5):
  for i in range(-4,5):
   cx=435+96*i;cz=435+96*j
   matriz(D/'mdt'/f'{i}_{j}.bin',grid[cz-51:cz+52,cx-51:cx+52],40)
 print('bytes',sum(p.stat().st_size for p in (D/'mdt').glob('*.bin')))
 # Control continuo a lo largo de tramos viales, no sólo en nodos de la malla comprimida.
 def sim(x,z):
  return nd.map_coordinates(np.round((grid-2550)*40)/40+2550,[(z+115)/8+435,x/8+435],order=3,prefilter=False)
 pts=[]
 for file in sorted(D.glob('*_*.bin')):
  if not file.stem.split('_')[0].lstrip('-').isdigit():continue
  for _,_,nombre,path,*_ in json.loads(gzip.decompress(file.read_bytes()))[0]:
   for (u,w),(r,t) in zip(path,path[1:]):
    L=np.hypot(r-u,t-w)/10
    if L<8:continue
    for f in np.arange(3.72,L,9.5)/L:pts.append(((u+(r-u)*f)/10,(w+(t-w)*f)/10,(r-u)/10/L,(t-w)/10/L,L))
 x,z,u,w,L=np.array(pts).T
 raw=toma(a,N,S,x,z)
 jug=sim(x,z)
 rx=toma(a,N,S,x+10*u,z+10*w);ry=toma(a,N,S,x-10*u,z-10*w)
 grade=(sim(x+10*u,z+10*w)-sim(x-10*u,z-10*w))*5
 delta=abs((rx-ry)*5-grade)
 for titulo,ok in [('total',sano(raw)),('occidente',sano(raw)&(x<0)),('ladera',sano(raw)&(x>1050)),('núcleo',sano(raw)&(abs(x)<130)&(abs(z+115)<150))]:
  d=abs(raw-jug)[ok]
  print(titulo,len(d),'MAE',d.mean(),'P50/90/95/99',np.percentile(d,[50,90,95,99]),'pendiente desviación',np.percentile(delta[ok&sano(rx)&sano(ry)&(L>20)],[50,90]))
 for X,Z in [(0,0),(5,-140),(-92,-220),(393,-139),(944,-76),(1318,2379),(2760,-1670)]:
  print(X,Z,sim(np.array([X]),np.array([Z]))[0],toma(a,N,S,np.array([X]),np.array([Z]))[0])
 print('pendientes',np.percentile(grade,[0,1,50,99,100]))
if __name__=='__main__':
 fondo()
 generar()

