"""Ejes de las vías internas de Montearroyo y de sus vecinos. Se corre sólo si cambia un trazo; el resultado es vias.json.
  uv run -q --with numpy,scipy python -I source/montearroyo/ejes.py <dtm.npy, IDECA 2025 a 1 m desde x 280, z -5780>

Catastro no levantó calzada dentro del barrio: sólo el eje de la Calle 140 y los lotes de vía. El punto de partida es OSM (o el centro del lote de
vía) y cada eje se corre hasta 8 m a lo ancho para caer en la mesa de la vía, que bajo los árboles sólo se ve en el relieve."""
import json,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
E=nd.gaussian_filter(np.load(sys.argv[1]).astype(float),1.)
alto=lambda x,z:nd.map_coordinates(E,[np.asarray(z)+5780,np.asarray(x)-280],order=1,mode='nearest')
# nombre, semiancho en cm, un solo sentido, holgura en m, trazo de partida. Los que terminan en otra vía repiten su punto.
MIAS=[
 # Empieza donde el mapa ya traía el ramal que sale de la Séptima.
 ['Calle 140',330,8,[[394.1,-5108.1],[392,-5130],[391,-5148],[384,-5180],[382,-5192],[385,-5200],[391,-5203],[398,-5200],[412,-5186],[433,-5160],[450,-5138],[464,-5120],[473,-5114],[481,-5115],[486,-5122],[487,-5150],[488,-5168],[492,-5179],[506,-5196],[522,-5208],[537,-5215],[551,-5218],[593,-5217],[612,-5220],[650,-5233],[700,-5256],[735,-5280],[762,-5305],[788,-5332],[803,-5355],[830,-5380],[857,-5400],[880,-5402],[903,-5398],[928,-5383],[943,-5380],[975,-5385],[997,-5386]]],
 ['Calle 140',300,6,[[997,-5386],[1009,-5371],[1019,-5357],[1025,-5340],[1023,-5326],[1008,-5311],[990,-5298],[978,-5282],[966,-5268],[949,-5257],[913,-5238],[906,-5229],[905,-5219],[911,-5205],[930,-5191],[955,-5170],[968,-5155],[978,-5149]]],
 ['Vía de servicio',260,5,[[978,-5149],[988,-5138],[997,-5120],[1005,-5100],[1011,-5084]]],
 ['Vía de servicio',260,5,[[978,-5149],[986,-5154],[989,-5162],[987,-5174],[975,-5206],[973,-5218],[978,-5227],[993,-5234],[1040,-5245],[1085,-5254]]],
 ['Vía de servicio',260,5,[[997,-5386],[1009,-5391],[1018,-5402],[1028,-5408],[1042,-5407],[1052,-5400],[1083,-5344],[1089,-5340],[1096,-5341],[1114,-5354],[1127,-5359],[1167,-5364],[1204,-5386],[1208,-5393],[1204,-5401],[1179,-5441],[1182,-5453],[1190,-5460],[1226,-5466]]],
 ['Vía de servicio',230,1,[[735,-5280],[735,-5290],[734,-5300],[733,-5312],[731,-5322],[726,-5331]]],
 ['Vía de servicio',240,4,[[551,-5218],[548,-5235],[548,-5252],[551,-5261]]],
 ['Vía de servicio',230,1,[[903,-5398],[909,-5410],[915,-5419],[923,-5422],[935,-5423],[958,-5422],[970,-5419],[974,-5413],[975,-5385]]],
]
# Sólo para el relieve: los barrios del punto 30 que se harán después comparten la ladera.
o={w[0]:w[2] for w in json.loads(Path(sys.argv[2]).read_text())['vias']} if len(sys.argv)>2 else {}
VECINAS=[['Calle 142',330,3,109743253],['Calle 142, interior',300,3,584989032],['Calle 138 Bis',350,3,109743327],['Bosque del Marqués, alta',280,3,165346952],['Bosque del Marqués, baja',280,3,165346954],['La Reserva',300,3,352371176]]
def recorrer(p,paso):
 P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],max(2,round(L[-1]/paso)+1));return np.c_[np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1])]
def ajustar(p,w,holgura,fijo):
 q=recorrer(p,4);q[1:-1]=nd.gaussian_filter1d(q,1.2,axis=0,mode='nearest')[1:-1];t=np.gradient(q,axis=0);t/=np.hypot(*t.T)[:,None];n=np.c_[-t[:,1],t[:,0]];o=np.arange(-holgura,holgura+.01,1.);a=np.arange(-w-.5,w+.51,1.)
 X=q[:,None,None,:]+n[:,None,None,:]*(o[None,:,None]+a[None,None,:])[...,None];H=alto(X[...,0],X[...,1]);c=np.abs(np.diff(H,axis=2)).mean(2)*100+.12*np.abs(o)
 if fijo[0]:c[0]+=1e3*(np.abs(o)>.1)
 if fijo[1]:c[-1]+=1e3*(np.abs(o)>.1)
 G=c[0];B=[];salto=9.*(o[:,None]-o[None])**2
 for k in range(1,len(q)):m=G[None]+salto;b=m.argmin(1);B.append(b);G=m[np.arange(len(o)),b]+c[k]
 i=[G.argmin()]
 for b in B[::-1]:i.append(b[i[-1]])
 d=nd.gaussian_filter1d(o[i[::-1]],1.5,mode='nearest')
 if fijo[0]:d*=np.minimum(1,np.arange(len(d))/3)
 if fijo[1]:d*=np.minimum(1,np.arange(len(d))[::-1]/3)
 r=q+n*d[:,None];return r,c[np.arange(len(q)),i[::-1]].mean(),c[:,holgura].mean(),np.abs(d).max()
def simple(r,t=.25):
 if len(r)<3:return r
 a,b=r[0],r[-1];u=(b-a)/max(1e-9,np.hypot(*(b-a)));d=np.abs((r[1:-1]-a)@np.array([-u[1],u[0]])) if np.hypot(*(b-a))>1 else np.hypot(*(r[1:-1]-a).T);k=d.argmax()
 return np.array([a,b]) if d[k]<t else np.r_[simple(r[:k+2],t)[:-1],simple(r[k+1:],t)]
nudos={};salida=[];hechas=[]
def cercano(p):
 # Punta que cae sobre una vía ya ajustada: se pega a su eje.
 if not hechas:return None
 q=min(hechas,key=lambda q:np.hypot(*(q-p).T).min());i=np.hypot(*(q-p).T).argmin();return q[i] if np.hypot(*(q[i]-p))<13 else None
def poner(nombre,w,h,p,lista):
 p=[list(q) for q in p];a,b=cercano(np.array(p[0])),cercano(np.array(p[-1]))
 if a is not None:p[0]=list(a)
 if b is not None:p[-1]=list(b)
 r,c,c0,m=ajustar(p,w/100,h,(a is not None or not hechas,b is not None));hechas.append(recorrer(r,1));l=[[round(float(x),1),round(float(z),1)] for x,z in simple(r)];lista.append([nombre,w,0,l])
 z=alto(*recorrer(r,8).T);print(f'{nombre:26}{len(l):4} puntos, corrido hasta {m:.0f} m; caída de lado {c0:.0f} -> {c:.0f} %; cota {z[0]-2550:.0f} a {z[-1]-2550:.0f}, pendiente máx {np.abs(np.diff(z)).max()/8*100:.0f} %')
for n,w,h,p in MIAS:poner(n,w,h,p,salida)
v=Path(__file__).with_name('vias.json');vecinas=[];hechas.clear()
if o:
 for n,w,h,i in VECINAS:poner(n,w,h,o[i],vecinas)
antes=json.loads(v.read_text())['vecinas']
# Los trazos que mandaron los agentes vecinos (30e) no salen de OSM: se conservan como están.
vecinas+=[q for q in antes if not o or q[0] not in [n for n,*_ in VECINAS]]
L=lambda q:',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in q)
v.write_text('{"fuente":"Trazo de OSM y lotes de vía de Catastro Distrital, consulta del 24-dic-2026, ajustado a la mesa de la vía en el MDT 2025 de IDECA (CC BY 4.0). Anchos medidos en la aérea.",\n"celdas":["2_-20","2_-19","3_-20","3_-21","4_-21","4_-20","4_-19","5_-21","5_-20"],\n"vias":[\n'+L(salida)+'],\n"vecinas":[\n'+L(vecinas)+']}\n')
