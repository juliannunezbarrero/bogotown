"""Eje de la vía a La Calera, de la Carrera 6 con 88 al Alto de Patios, con su cota y su peralte. Se corre sólo si cambia el trazo.
  uv run -q --with numpy,scipy,shapely python source/laCalera/ejes.py ~/bogotown-t-datos/tanda3/33
La carpeta trae osm.json, catastro_vias.json (calzada, Mapa de Referencia de IDECA) y mdt/mosaico.npz (MDT 2025 a 2 m).
Escribe eje.json: {"eje":[[x,z,cota sobre 2550,peralte en %]...] cada 4 m}. Peralte positivo: sube el borde derecho.
Eje: centro de la calzada de Catastro; donde no la hay, el trazo de OSM. Cota: IDECA en el eje, sin tocarla más que para quitar el ruido."""
import json,math,pathlib,sys
import numpy as np
from scipy import ndimage as nd,sparse
from scipy.sparse.linalg import spsolve
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
W=pathlib.Path(sys.argv[1]).expanduser();A=pathlib.Path(__file__).resolve().parent
D=.889**2+.4579**2
O={v[0]:v[2] for v in json.loads((W/'osm.json').read_text())['vias']};C=json.loads((W/'catastro_vias.json').read_text())
IDS=[857615125,1010340161,741972924,741972926,741972928,741972929,741972930,741972931,741972932,741972934,1164694142,741972935,1164694132,741972936,741972937,77372779,1483523147,1022168852,1483523148,1483523912,77372743]
FIN=(4984,-711) # Alto de Patios, pasado el peaje: ahí va el retorno.
ruta=[];act=(1260.5,425.21)
for i in IDS:
    p=O[i]
    if math.dist(p[-1],act)<math.dist(p[0],act):p=p[::-1]
    assert math.dist(p[0],act)<6,(i,act,p[0])
    ruta+=p[1:] if ruta else p;act=p[-1]
def recorrer(p,paso):
    P=np.array(p,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];k=np.r_[True,np.diff(L)>1e-6];P,L=P[k],L[k]
    s=np.linspace(0,L[-1],int(round(L[-1]/paso))+1);return np.c_[np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1])],s
P,s=recorrer(ruta,2.);corte=np.argmin(np.hypot(P[:,0]-FIN[0],P[:,1]-FIN[1]));P,s=P[:corte+1],s[:corte+1]
U=unary_union([Polygon(e['g'][0],e['g'][1:]).buffer(0) for e in C['calzada']])
def suavizar(P,peso,rig):
    n=len(P);d=sparse.diags([1,-2,1],[0,1,2],shape=(n-2,n));Q=sparse.diags(peso)+rig*(d.T@d);return np.c_[[spsolve(Q.tocsc(),peso*P[:,k]) for k in range(P.shape[1])]].T
def normal(P):
    t=np.gradient(P,axis=0);t/=np.hypot(*t.T)[:,None];return t,np.c_[-t[:,1],t[:,0]] # derecha del avance, en el juego
base=P
for vuelta in range(3):
    t,n=normal(suavizar(P,np.ones(len(P)),4.));q=P.copy();w=np.full(len(P),.05);an=np.zeros(len(P))
    for k,(p,m) in enumerate(zip(P,n)):
        # Junto a la Carrera 6 hay dos calzadas pegadas y la de al lado confunde: ahí manda el trazo que ya dibuja el mapa.
        if s[k]<232:q[k]=base[k];w[k]=1;continue
        c=LineString([p-m*11,p+m*11]).intersection(U);g=[] if c.is_empty else [c] if c.geom_type=='LineString' else [h for h in c.geoms if h.length>3]
        if not g:continue
        h=min(g,key=lambda h:h.distance(Point(p)));an[k]=h.length
        if 5<h.length<11.5:m_=h.interpolate(h.length/2);q[k]=(m_.x,m_.y);w[k]=1
    w[0]=w[-1]=1;P=suavizar(q,w,6.)
print('corrido respecto a OSM: media',np.hypot(*(P-base).T).mean().round(2),'máx',np.hypot(*(P-base).T).max().round(1),'ancho mediana',np.median(an[an>0]).round(2))
E,s=recorrer(P,4.);t,n=normal(E)
Z=np.load(W/'mdt/mosaico.npz');M=Z['A'].astype('f8');l0,b0,R=float(Z['l0']),float(Z['b0']),float(Z['P']);ok=(M>2300)&(M<4000)
M=nd.gaussian_filter(np.where(ok,M,0),1)/np.maximum(nd.gaussian_filter(ok*1.,1),1e-6);M[~ok]=np.nan
def ideca(x,z):
    lo=-74.0526848+(.889*x-.4579*z)/(110954*D);la=4.6771797+(-.4579*x-.889*z)/(110585*D);return nd.map_coordinates(M,[(la-b0)/R-.5,(lo-l0)/R-.5],order=1,cval=np.nan)-2550
crudo=np.nanmean([ideca(*(E+n*o).T) for o in(-2,-1,0,1,2)],axis=0);falta=~np.isfinite(crudo)
print('puntos',len(E),'largo',s[-1].round(),'sin IDECA',falta.sum(),'desde',s[falta][:1])
# Pasado el límite del Distrito no hay medida: los últimos metros siguen con 3 % de bajada.
if falta.any():k=np.flatnonzero(falta)[0];crudo[falta]=crudo[k-1]-(s[falta]-s[k-1])*.03
h=suavizar(crudo[:,None],np.ones(len(E)),9.)[:,0]
# Curvatura con signo (positiva: gira a la derecha). El borde de afuera sube.
rumbo=np.unwrap(np.arctan2(t[:,1],t[:,0]));k=nd.gaussian_filter1d(np.gradient(rumbo,s),2.);per=-np.clip(k*180,-7,7);per[abs(per)<1]*=.5
per=nd.gaussian_filter1d(per,3.)
g=np.gradient(h,s)*100;print('cota - IDECA: media',np.mean(abs(h-crudo)).round(3),'máx',abs(h-crudo).max().round(2),'pendiente mediana',np.median(g).round(1),'máx',g.max().round(1),'mín',g.min().round(1),'radio mínimo',(1/abs(k).max()).round(1),'peralte máx',abs(per).max().round(1))
# Vuelta de un solo sentido, por la derecha del que llega: 9,5 m de radio.
f=E[-1];u=t[-1];m=n[-1];vuelta=[f]+[f+u*(9.5-9.5*math.cos(a))+m*9.5*math.sin(a) for a in np.linspace(0,2*math.pi,15)[1:-1]]+[f]
(A/'eje.json').write_text('{"fuente":"Calzada de Catastro Distrital (Mapa de Referencia, IDECA) y trazo de OpenStreetMap (ODbL); cota del MDT 2025 de IDECA (CC BY 4.0). Consulta del 24-dic-2026.","sinMedidaDesde":%s,\n"retorno":%s,\n"eje":%s}\n'%(json.dumps(float(s[falta][0].round()) if falta.any() else None),json.dumps([[round(float(v),2) for v in p] for p in vuelta],separators=(',',':')),json.dumps([[round(float(v),d) for v,d in zip(r,(2,2,3,2))] for r in np.c_[E,h,per]],separators=(',',':'))))
