"""Ejes de las vías internas de Sierras del Moral. Se corre sólo si cambia un trazo; el resultado es vias.json.
  uv run -q --with shapely,numpy python -I source/sierrasMoral/ejes.py <catastro.json, capa `calzada`, en metros del juego> <dtm.npy, IDECA 2025 a 1 m desde 280,-5780>
Aquí Catastro sí levantó la calzada de la Calle 146: cada punto se corre al centro de ese contorno. Los callejones de adentro no están en
Catastro: salen de OSM y de la aérea, y los dos últimos se corren hasta 5 m para caer en la mesa plana del relieve de IDECA."""
import json,sys
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
E=np.load(sys.argv[2]).astype(float)
def alto(x,z):
 a=np.clip(np.asarray(x)-280,0,1159);b=np.clip(np.asarray(z)+5780,0,938);i=a.astype(int);j=b.astype(int);a=a-i;b=b-j;return (E[j,i]*(1-a)+E[j,i+1]*a)*(1-b)+(E[j+1,i]*(1-a)+E[j+1,i+1]*a)*b
C=json.loads(Path(sys.argv[1]).read_text());G=[Polygon(e['g'][0]).buffer(0) for e in C['calzada']];U=unary_union([g for g in G if g.representative_point().x>380 and g.representative_point().y<-5420]).buffer(.05)
# nombre, semiancho en cm, tope de ancho para creerle al corte (más ancho es un ensanche o un parqueadero), trazo de partida, puntas fijas
CATASTRO=[
 ['Calle 146',420,10.6,[[404.7,-5636.8],[417,-5653],[426,-5660],[441,-5662],[452,-5659],[460,-5650],[467,-5627],[477,-5576],[483,-5552],[491,-5538],[502,-5535],[514,-5538],[524,-5551],[533,-5595],[543,-5636],[552,-5659],[571,-5685],[583,-5694],[592,-5694]]],
 ['Calle 146',370,8.8,[[592,-5694],[601,-5690],[607,-5679],[607,-5668],[604,-5651],[601,-5637],[599,-5612],[607,-5590],[618,-5579],[647,-5564],[669,-5555],[686,-5552]]],
 ['Calle 146',340,8.4,[[686,-5552],[704,-5553],[716,-5549.5],[728,-5544.5],[765,-5531],[805,-5515],[844,-5501],[871,-5493],[881,-5482],[884,-5466],[880,-5451],[868,-5434],[850,-5424],[832,-5421],[815,-5425]]],
 ['Calle 146',310,7.6,[[713,-5550],[709,-5561],[702,-5575],[690,-5593],[674,-5606],[661,-5622],[659,-5637],[666,-5655],[682,-5664],[694,-5664],[705,-5655],[718,-5630],[730,-5608],[750,-5588],[774,-5571]]],
]
OTRAS=[
 # Casas: callejón de adoquín entre las hileras y su ramal, por la mitad del espacio que dejan garajes y fachadas en Catastro. Después, patio de los
 # apartamentos en gradas y paso de las torres 1 y 2.
 ['Sierras del Moral',190,[[467,-5623],[461,-5614.5],[455,-5608],[447.5,-5603.5],[439,-5600],[430,-5593.7],[421.5,-5584],[417.9,-5576.5],[416.2,-5571.5],[413.4,-5563.5],[412.5,-5557.5],[411.7,-5550],[411.3,-5531]]],
 ['Sierras del Moral',190,[[452,-5606.5],[450.8,-5599],[446.6,-5590],[443.6,-5584.5],[442,-5577],[441.8,-5562],[441.8,-5529]]],
 ['Sierras del Moral',250,[[469,-5615],[475,-5617],[479.5,-5620],[482,-5626],[484.5,-5645],[487,-5664],[489,-5684]]],
 ['Sierras del Moral',250,[[606,-5667],[596,-5656],[590.5,-5645],[588.5,-5630],[589,-5612],[593,-5597],[599,-5580],[607,-5566],[611,-5555]]],
]
def tramo(p,paso=2.):
 P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];s=np.linspace(0,L[-1],round(L[-1]/paso)+1);return np.c_[np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1])]
def suave(q,n):
 for _ in range(n):q[1:-1]=(q[:-2]+2*q[1:-1]+q[2:])/4
 return q
def simple(q,t=.25):return [[round(x,1),round(z,1)] for x,z in LineString(q).simplify(t).coords]
def mesa(q,w):
 # El corrimiento con menos caída de lado, sin saltos entre un punto y el siguiente.
 t=np.gradient(q,axis=0);t/=np.hypot(*t.T)[:,None];n=np.c_[-t[:,1],t[:,0]];o=np.arange(-5,5.1,.5);f=np.minimum(1,np.arange(len(q))/4)[:,None]*o[None]
 P=lambda k:q[:,None]+n[:,None]*(f+k)[...,None];a,b=P(-w),P(w);c=(np.abs(alto(a[...,0],a[...,1])-alto(b[...,0],b[...,1]))/(2*w)*100)**1.5+.4*np.abs(o)
 G=c[0];B=[];s=14.*(o[:,None]-o[None])**2
 for k in range(1,len(q)):m=G[None]+s;b=m.argmin(1);B.append(b);G=m[np.arange(len(o)),b]+c[k]
 i=[G.argmin()]
 for b in B[::-1]:i.append(b[i[-1]])
 return suave(q+n*(o[i[::-1]]*np.minimum(1,np.arange(len(q))/4))[:,None],4)
sale=[];hechas=[]
def pegar(p):
 if not hechas:return p
 l=min(hechas,key=lambda l:l.distance(Point(p)));return list(l.interpolate(l.project(Point(p))).coords[0]) if l.distance(Point(p))<9 else p
for n,cm,tope,p in CATASTRO:
 p[0]=pegar(p[0]);q=suave(tramo(p),6);anchos=[]
 for vuelta in range(4):
  t=np.gradient(q,axis=0);t/=np.hypot(*t.T)[:,None];d=np.full(len(q),np.nan);anchos=[]
  for i,((x,z),(u,v)) in enumerate(zip(q,t)):
   k=LineString([(x+v*13,z-u*13),(x-v*13,z+u*13)]).intersection(U);k=[g for g in getattr(k,'geoms',[k]) if g.length>4 and g.distance(Point(x,z))<3]
   if k and k[0].length<tope:m=k[0].interpolate(.5,normalized=True);d[i]=-(m.x-x)*v+(m.y-z)*u;anchos.append(k[0].length)
  ok=np.isfinite(d);i=np.arange(len(q));d=np.interp(i,i[ok],d[ok]);d[0]=0;f=np.minimum(1,i/4);q=suave(q+np.c_[-t[:,1],t[:,0]]*(d*f)[:,None],4)
 if not hechas:
  # La calzada va en rectángulos: se alarga dos metros hacia los ramales para que no quede un triángulo sin piso en la unión.
  e=q[2]-q[0];q=np.r_[[q[0]-e/np.hypot(*e)*2.2],q]
 l=LineString(q);hechas.append(l);sale.append([n,cm,0,simple(q)]);print(n,round(l.length),'m, ancho de Catastro: mediana',round(float(np.median(anchos)),1),'calzada dibujada',cm/50,'fuera del contorno de Catastro',round(l.buffer(cm/100-.3,cap_style=2).difference(U).area),'m2')
for n,cm,p in OTRAS:
 p[0]=pegar(p[0]);q=suave(tramo(p),5);q=q if cm<=200 else mesa(q,cm/100+1);hechas.append(LineString(q));sale.append([n,cm,0,simple(q)]);print(n,round(hechas[-1].length),'m')
Path(__file__).with_name('vias.json').write_text('{"fuente":"Calle 146: centro y ancho de la calzada de Catastro Distrital (IDECA, CC BY 4.0), consulta del 24-dic-2026. Sierras del Moral: callejones, de OSM y la aérea.",\n"celdas":["2_-21","2_-22","3_-21","3_-22"],\n"vias":[\n'+',\n'.join(json.dumps(v,ensure_ascii=False,separators=(',',':')) for v in sale)+']}\n')
