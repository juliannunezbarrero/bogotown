"""Piso de los lotes a los lados de la 13, de la Avenida 68 al río, con su contorno real -> dist/calle13Suelo.js

  uv run -q --with numpy,scipy,pillow,shapely,rasterio python -I source/calle13/suelo.py [vista.png] [carpeta de aéreas]

Calcado por programa de la ortoimagen de Bogotá 2025 (SDP, SIGLA S.A.S. e IDECA, CC BY 4.0) que el juego ya trae en dist/ciudad/orto,
a 1,25 m por píxel. La ortoimagen no cubre la salida a Mosquera, al occidente de x -11520: ahí se miran las aéreas de Esri de la
carpeta, y si no se pasan, esas celdas se dejan como estén en el archivo. De ninguna imagen queda copia: sólo contornos. Se toman manzanas completas, de vía a vía o hasta el río: así ningún piso se corta en línea recta donde se
acaba la franja. Bajo vías y edificios sigue el piso de al lado, y los contornos vecinos comparten borde.
Clases: 0 pasto, 1 pasto seco, 2 recebo, 3 tierra oscura, 4 asfalto. Lo demás queda en el concreto de siempre."""
import gzip,json,math,sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
import shapely
from shapely.geometry import LineString,Polygon,box,shape
from shapely.ops import unary_union
import rasterio.features as rf
from rasterio import Affine
A=Path(__file__).resolve().parent;R=A.parents[1];O=R/'dist/ciudad/orto';P=2.5
X0,Z0,X1,Z1=-12800,3600,-4096,7680 # caja de trabajo, en múltiplos de P
W,H=int((X1-X0)/P),int((Z1-Z0)/P)
def celdas_de(a,b,c,d):return [(i,j) for i in range(math.floor((a+128)/256),math.floor((c+128)/256)+1) for j in range(math.floor((b+243)/256),math.floor((d+243)/256)+1)]
# ---------- Lo que ya hay: vías, edificios, zonas ----------
via=Image.new('L',(W,H));casa=Image.new('L',(W,H));zona=Image.new('L',(W,H));agua=Image.new('L',(W,H));existe=np.zeros((H,W),bool);eje=[]
D=[ImageDraw.Draw(q) for q in(via,casa,zona,agua)];f=lambda q:[((x/10-X0)/P,(z/10-Z0)/P) for x,z in q]
for i,j in celdas_de(X0,Z0,X1,Z1):
    p=R/f'dist/ciudad/urbana/{i}_{j}.bin'
    if not p.exists():continue
    d=json.loads(gzip.decompress(p.read_bytes()));a,b=int((i*256-128-X0)/P),int((j*256-243-Z0)/P);existe[max(0,b):max(0,b+103),max(0,a):max(0,a+103)]=True
    for v in d[0]:
        if len(v[3])>1:
            D[0].line(f(v[3]),fill=1,width=max(1,round(2*(v[0]/100+1.6)/P)),joint='curve')
            if v[2] in('Avenida Calle 13','Avenida Calle 17','Diagonal 13','Diagonal 16') and v[1]>1:eje.append(LineString(np.array(v[3],float)/10))
    for q in d[1]:
        if len(q[3])>2:D[1].polygon(f(q[3]),fill=1)
    for q in d[2]:
        if len(q[1])>2 and q[0]<=5:D[2 if q[0]!=3 else 3].polygon(f(q[1]),fill=1)
        elif q[0]==10 and len(q[1])>1:D[3].line(f(q[1]),fill=1,width=round(16/P))
via,casa,zona,agua=[np.asarray(q)>0 for q in(via,casa,zona,agua)];eje=unary_union(eje)
xs=X0+(np.arange(W)+.5)*P;zs=Z0+(np.arange(H)+.5)*P
E=Image.new('L',(W,H),1);L=ImageDraw.Draw(E)
for g in (eje.geoms if hasattr(eje,'geoms') else [eje]):L.line([((x-X0)/P,(z-Z0)/P) for x,z in g.coords],fill=0,width=2)
lejos=nd.distance_transform_edt(np.asarray(E))*P
# ---------- Manzanas completas que tocan la avenida ----------
abierto=existe&~via&~agua;M,n=nd.label(nd.binary_erosion(abierto,iterations=1));r=np.arange(1,n+1)
total=nd.sum(np.ones_like(M),M,r);junto=nd.minimum(lejos,M,r);cerca=nd.sum(lejos<330,M,r);techo=nd.sum(casa,M,r);hondo=nd.maximum(lejos,M,r)
sirve=(junto<70)|((cerca>.45*total)&(junto<260))
sirve&=(total*P*P>500)&(techo<.55*total);sirve&=(hondo<900)
elegida=np.isin(M,r[sirve]);elegida=nd.binary_dilation(elegida,iterations=2)&abierto
# ---------- Clases por color ----------
im=np.zeros((H*2,W*2,3),np.uint8)
for i in range(X0//1280,X1//1280+1):
    for j in range(Z0//1280,Z1//1280+1):
        p=O/f'{i}_{j}.webp'
        if not p.exists():continue
        t=np.asarray(Image.open(p).convert('RGB'));a,b=int((i*1280-X0)/1.25),int((j*1280-Z0)/1.25);u0,v0=max(0,a),max(0,b);u1,v1=min(W*2,a+1024),min(H*2,b+1024)
        if u1>u0 and v1>v0:im[v0:v1,u0:u1]=t[v0-b:v1-b,u0-a:u1-a]
c=im.astype(np.float32).reshape(H,2,W,2,3).mean((1,3));AEREAS=Path(sys.argv[2]) if len(sys.argv)>2 else None;esri=np.zeros((H,W),bool)
X,Z=np.meshgrid(xs,zs)
for q in sorted(AEREAS.glob('[0-9][0-9].jpg')) if AEREAS else []:
    m=json.loads(Path(str(q)+'.json').read_text());(cx,cz),(lo0,la0,lo1,la1)=m['centroJuego'],m['cajaLonLat']
    if cx>-11000:continue
    t=np.asarray(Image.open(q).convert('RGB').resize((264,264),Image.BOX),np.float32);a_,b_=.889*X-.4579*Z,-.4579*X-.889*Z
    u=((a_/110954-74.0526848-lo0)/(lo1-lo0)*264).astype(int);v=((la1-(b_/110585+4.6771797))/(la1-la0)*264).astype(int);s=(u>=0)&(u<264)&(v>=0)&(v<264)&(c.sum(-1)<3)&~esri
    c[s]=t[v[s],u[s]];esri|=s
rr,g,b=c[...,0],c[...,1],c[...,2];luz=c.mean(-1);verde=2*g-rr-b;calido=rr-b;visto=~casa&~via&~agua&(luz>3);hay=nd.binary_dilation(luz>3,iterations=2)
pasto=(verde>11)|((verde>5)&(luz<62));seco=~pasto&(calido>30)&(verde>4)&(luz<96);recebo=~pasto&~seco&(calido>19)&(luz>84);tierra=~pasto&~seco&~recebo&(calido>13)&(luz<84);asfalto=~pasto&~seco&~recebo&~tierra&(calido<13)&(luz<112)
# La de Esri es más clara y más verde: sus propios umbrales.
v=(g>rr+3)&(g>b+14);seco=np.where(esri,~v&(rr-b>34)&(luz<112)&(g>b+16),seco);recebo=np.where(esri,~v&~seco&(rr-b>17)&(luz>=104),recebo);tierra=np.where(esri,~v&~seco&~recebo&(rr-b>14)&(luz<104),tierra);asfalto=np.where(esri,~v&~seco&~recebo&~tierra&(luz<112),asfalto);pasto=np.where(esri,v,pasto)
V=[]
for m,k in((pasto,1.),(seco,1.),(recebo,1.75),(tierra,1.05),(asfalto,.8)):V.append(k*nd.gaussian_filter((m&visto).astype(np.float32),2.6))
peso=nd.gaussian_filter(visto.astype(np.float32),2.6);V.append(.36*peso);T=np.argmax(np.stack(V),0)
# En un lote abierto, lo que no se define (escombro, carros, techos de lámina) toma la segunda clase; el concreto queda para lo construido.
suelta=np.isin(M,np.nonzero(techo<.22*total)[0]+1);T=np.where((T==5)&suelta,np.argmax(np.stack(V[:5]),0),T)
# Lo que casi no se ve (bajo techos y vías) toma lo del lugar visto más cercano.
ciego=(peso<.22);k=nd.distance_transform_edt(ciego,return_indices=True)[1];T=T[k[0],k[1]]
def limpiar(T,minimo):
    for _ in range(4):
        cambio=False
        for v in range(6):
            q,n=nd.label((T==v)&abierto)
            if not n:continue
            a=nd.sum(np.ones_like(q),q,np.arange(1,n+1))*P*P;ch=np.isin(q,np.nonzero(a<minimo[v])[0]+1)
            if ch.any():
                k=nd.distance_transform_edt(ch|~abierto,return_indices=True)[1];T=np.where(ch,T[k[0],k[1]],T);cambio=True
        if not cambio:break
    return T
MIN=[500,900,900,1500,1500,900];T=nd.median_filter(limpiar(T,MIN),size=5);T=limpiar(T,MIN)
# De los lotes muy hondos (potreros, humedal) va cada mancha que toca la franja, con su propio contorno.
for v in range(5):
    q,n=nd.label((T==v)&abierto&~elegida&(lejos<(1300 if v==0 else 620)));r=np.arange(1,n+1)
    if n:elegida|=np.isin(q,r[(nd.minimum(lejos,q,r)<190)&(nd.sum(np.ones_like(q),q,r)*P*P>900)])
# En manzanas muy construidas el asfalto de los patios no se distingue del concreto: no vale lo que pesa.
densa=np.isin(M,np.nonzero(techo>.33*total)[0]+1);elegida&=~((T==4)&nd.binary_dilation(densa,iterations=2))
elegida&=hay;T=np.where(elegida,T,-1)
# El piso entra 8 m por debajo de vías y agua: así el contorno simplificado no deja un filo de concreto en la orilla.
d,k=nd.distance_transform_edt(~elegida,return_indices=True);T=np.where((d*P<=8)&~elegida&(via|agua),T[k[0],k[1]],T)
print('manzanas',int(sirve.sum()),'ha',round(elegida.sum()*P*P/1e4,1),'por clase',[round(float((T==v).sum()*P*P/1e4),1) for v in range(6)])
# ---------- Contornos con bordes compartidos ----------
gs,cl=[],[]
for g,v in rf.shapes(T.astype(np.int16),mask=T>=0,connectivity=4,transform=Affine(P,0,X0,0,P,Z0)):gs.append(shape(g));cl.append(int(v))
gs=shapely.coverage_simplify(np.array(gs),5);print(len(gs),'contornos',sum(shapely.get_num_coordinates(gs)),'puntos')
sale={}
for g,v in zip(gs,cl):
    if v==5 or g.is_empty:continue
    for i,j in celdas_de(*g.bounds):
        q=g.intersection(box(i*256-128,j*256-243,i*256+128,j*256+13))
        for h in (q.geoms if hasattr(q,'geoms') else [q]):
            if h.geom_type!='Polygon' or h.area<6 or not (R/f'dist/ciudad/urbana/{i}_{j}.bin').exists():continue
            an=[[int(round(t)) for x,z in a.coords[:-1] for t in((x-i*256+128)*2,(z-j*256+243)*2)] for a in (h.exterior,*h.interiors) if Polygon(a).area>6]
            sale.setdefault(f'{i}_{j}',[]).append([v,*an])
if not AEREAS: # sin las aéreas, la salida a Mosquera se conserva
    previo=json.loads((R/'dist/calle13Suelo.js').read_text().split('export const suelo=')[1]);sale.update({k:v for k,v in previo.items() if int(k.split('_')[0])<=-46})
(R/'dist/calle13Suelo.js').write_text('''// Lo escribe source/calle13/suelo.py. No editar a mano. Calcado de la ortoimagen de Bogotá 2025, SDP, SIGLA S.A.S. e IDECA (CC BY 4.0).
// Por celda: [clase, contorno, huecos...] en medios metros desde su esquina noroccidental. 0 pasto, 1 pasto seco, 2 recebo, 3 tierra, 4 asfalto.
export const suelo='''+json.dumps(dict(sorted(sale.items())),separators=(',',':')).replace(']],"',']],\n"')+'\n')
print('ha con piso',round((T>=0).sum()*P*P/1e4,1));print(len(sale),'celdas',(R/'dist/calle13Suelo.js').stat().st_size,'bytes')
if len(sys.argv)>1:
    pal=np.array([[60,170,60],[190,180,70],[245,215,150],[120,80,50],[70,70,90],[200,60,200]]);v=c.copy();m=T>=0;v[m]=.45*v[m]+.55*pal[T[m]]
    Image.fromarray(np.clip(v,0,255).astype(np.uint8)).save(sys.argv[1])
