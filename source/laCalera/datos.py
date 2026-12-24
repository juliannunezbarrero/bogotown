"""Datos de entrada de celdas.py, en metros del juego. Se corre sólo si cambia la fuente.
  uv run -q --with numpy,scipy,pillow,shapely python source/laCalera/datos.py ~/bogotown-t-datos/tanda3/33
Escribe entorno.json.gz: calles de alrededor, quebradas, casas y dónde hay copas.
Calles, senderos y quebradas: © colaboradores de OpenStreetMap (ODbL). Casas: capa Construcción de Catastro Distrital (CC BY 4.0).
Copas: medidas en la ortofoto 2017 de Catastro, una muestra cada 8 m; la imagen no se guarda ni entra al juego."""
import gzip,json,pathlib,sys
import numpy as np
from scipy import ndimage as nd
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
W=pathlib.Path(sys.argv[1]).expanduser();A=pathlib.Path(__file__).resolve().parent;D=.889**2+.4579**2
celdas=json.loads((A/'celdas.json').read_text())['celdas'];caja=lambda c:(lambda i,j:box(i*256-128,j*256-243,i*256+128,j*256+13))(*map(int,c.split('_')));zona=unary_union([caja(c) for c in celdas])
X0,Z0,X1,Z1=zona.bounds
O=json.loads((W/'osm.json').read_text())['vias'];vias=[];agua=[];sendas=[]
ANCHO=dict(tertiary=310,residential=260,unclassified=260,living_street=230,service=200,track=170)
toca=lambda p:any(X0<=x<=X1 and Z0<=z<=Z1 for x,z in p)
for i,t,p in O:
    if not toca(p):continue
    h=t.get('highway');p=[[round(x,1),round(z,1)] for x,z in p]
    if h in ANCHO and t.get('area')!='yes':vias.append([i,ANCHO[h],2 if h=='tertiary' and t.get('oneway')!='yes' else 0,t.get('name') or('Vía de servicio' if h in('service','track') else 'Vía local'),p])
    elif h in('footway','path','pedestrian','steps') and not t.get('bridge'):sendas.append([i,h,p])
    if t.get('waterway')=='stream':agua.append([i,p])
def xy(lo,la):
    a=(lo+74.0526848)*110954;b=(la-4.6771797)*110585;return .889*a-.4579*b,-.4579*a-.889*b
C={f['attributes']['OBJECTID']:f for f in json.loads((W/'construccion.json').read_text())};L={}
for f in C.values():
    q=Polygon([xy(*p) for p in f['geometry']['rings'][0]]).buffer(0);a=f['attributes']
    if q.is_empty or q.area<9 or not zona.contains(q.representative_point()) or a['CONELEVACI'] not in(0,1) and 0:continue
    L.setdefault(a['LOTECODIGO'],[]).append((q,int(a['CONNPISOS'] or 1)))
# Un volumen por lote y altura: Catastro parte cada casa en patios, voladizos y cuerpos.
casas=[]
for l,g in sorted(L.items()):
    puesto=None
    for n in sorted({n for _,n in g},reverse=True):
        u=unary_union([q for q,m in g if m==n]).buffer(.15,join_style=2).buffer(-.15,join_style=2)
        if puesto is not None:u=u.difference(puesto.buffer(.02))
        for q in sorted(getattr(u,'geoms',[u]),key=lambda q:-q.area):
            if q.geom_type!='Polygon' or q.area<16:continue
            q=Polygon(q.exterior).simplify(.35)
            if q.area<16 or len(q.exterior.coords)<4:continue
            casas.append([l,n,[[round(x,1),round(z,1)] for x,z in list(q.exterior.coords)[:-1]]]);puesto=q if puesto is None else puesto.union(q)
Z=np.load(W/'aerea/orto.npz');I=Z['A'].astype(float);l0,b0,P=float(Z['l0']),float(Z['b0']),float(Z['P'])
R,G,B=[nd.uniform_filter(I[...,k],5) for k in range(3)];luz=(R+G+B)/3;var=np.sqrt(np.maximum(0,nd.uniform_filter(I[...,1]**2,7)-nd.uniform_filter(I[...,1],7)**2))
x,z=np.meshgrid(np.arange(X0+4,X1,8.),np.arange(Z0+4,Z1,8.));lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D);u=((lo-l0)/P).astype(int),((la-b0)/P).astype(int);ok=(u[0]>=0)&(u[0]<I.shape[1])&(u[1]>=0)&(u[1]<I.shape[0]);u=[np.clip(u[0],0,I.shape[1]-1),np.clip(u[1],0,I.shape[0]-1)]
lu,ve,va=luz[u[1],u[0]],(G-R)[u[1],u[0]],var[u[1],u[0]];copa=np.where(ok&(lu>3),((lu<82)&(ve>-6)).astype(int),2) # 2: sin foto
print('calles',len(vias),'sendas',len(sendas),'quebradas',len(agua),'casas',len(casas),'copas %',(copa==1).mean().round(2),'sin foto %',(copa==2).mean().round(2))
s=A/'entorno.json.gz';s.write_bytes(gzip.compress(json.dumps(dict(vias=vias,sendas=sendas,agua=agua,casas=casas,copas=dict(x=X0+4,z=Z0+4,ancho=x.shape[1],q=''.join(map(str,copa.ravel())))),separators=(',',':'),ensure_ascii=False).encode(),9,mtime=0));print(s.stat().st_size)
from PIL import Image;Image.fromarray((copa*100).astype('u1')).resize((x.shape[1]*4,x.shape[0]*4),0).save(W/'aerea/copas.png')
