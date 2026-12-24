"""Patio del Terminal de Transporte: asfalto entre edificios y prados, buses parqueados y taxis.
Lee source/salitre/datos/terminal_osm.json y las celdas del juego; escribe dist/salitreDPatio.js.
Idempotente:  uv run -q --with shapely,numpy python -I source/salitre/terminal.py
Las filas de buses se trazaron sobre la ortofoto; se descarta todo bus que pise una vía de la red, un
edificio, un prado u otro bus."""
import gzip,json,math,os,sys
import numpy as np
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union,triangulate
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
O=json.load(open(R+'source/salitre/datos/terminal_osm.json'))
CELDAS=[(i,j) for i in range(-22,-17) for j in range(19,24)]
edif={};vias=[];zonas=[];arboles=[]
for i,j in CELDAS:
    f=R+f'dist/ciudad/urbana/{i}_{j}.bin'
    if not os.path.exists(f):continue
    d=json.loads(gzip.open(f).read())
    for e in d[1]:edif[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0)
    for v in d[0]:
        if len(v[3])>1 and not abs(v[6] if len(v)>6 and v[6] else 0)>=1:vias.append((v[0]/100,v[2],LineString([(x/10,z/10) for x,z in v[3]])))
    arboles+=[(x/10,z/10) for x,z,*_ in d[3]]
TERMINAL=2210764288
lote=Polygon(O['lote']).buffer(0)
plaza=Polygon(O['plaza']).buffer(0)
verde=unary_union([Polygon(p).buffer(0) for _,p in O['verde']])
casas=unary_union(list(edif.values()))
calzada=unary_union([l.buffer(w+.35) for w,_,l in vias])
# El patio: lo que queda al occidente y al sur del edificio, hasta la vía que bordea el canal.
patio=Polygon([(-5122,5262),(-5098,5268),(-5085,5282),(-5139.9,5330.7),(-5092.8,5488.3),(-5000,5508),(-4990,5501),(-4948,5566),(-4864,5512),
 (-4830,5519),(-4858,5650),(-4834,5658.4),(-4800,5522),(-4785,5512),(-4768,5515.6),(-4757.7,5532.4),(-4793.6,5697.6),(-4760,5737),(-4763,5746),
 (-5000,5667),(-5105,5632),(-5228,5590),(-5216,5548),(-5199,5480),(-5184,5405),(-5186,5380),(-5160,5376),(-5170,5320),(-5160,5290)]).buffer(0)
patio=patio.intersection(lote.buffer(.5)).difference(casas.buffer(-.05)).difference(verde).difference(plaza)
# Bahía de taxis, entre el andén de ladrillo del módulo 5 y la Carrera 68D.
# Contorno medido sobre la ortofoto, con la vía de entrada desde la Diagonal 23.
taxis=Polygon([(-4747.5,5551),(-4737,5549.5),(-4727,5542.5),(-4713,5536.8),(-4698,5531.3),(-4690,5529),(-4686,5530),(-4674,5537),(-4667,5546),(-4662,5558),(-4660.5,5572),(-4664,5592),(-4670,5612),
 (-4677,5627),(-4687,5638),(-4700,5643),(-4716,5641),(-4735,5640.5),(-4752,5641.5),(-4764.5,5640)])
# Las curvas se redondean: primero los rincones, luego las puntas.
boca=LineString([(-4700,5533.5),(-4686,5532.5),(-4661,5535.5),(-4652,5537)]).buffer(3.6,cap_style=2)
taxis=unary_union([taxis,boca]).buffer(5).buffer(-8).buffer(3)
# El peaje: dos calzadas rectas de 6 m con separador, desde el patio hasta donde siguen las vías de OSM. La
# punta del patio se corta en la malla, que en la aérea va a lo largo de las calzadas y no las cruza.
CALZADAS=[[(-4815,5727.4,3),(-4762,5745.3,3),(-4757,5747,3),(-4744,5751.2,3),(-4737,5753.6,2.25)],[(-4803.5,5719.5,3),(-4797,5724.6,3),(-4790,5728,3),(-4760,5738,3),(-4755,5739.8,3),(-4744,5743.4,3),(-4737,5745.7,2.25)]]
def calzada_de(q):
    """Cinta de ancho variable: q = [x, z, medio ancho]."""
    P=np.array(q,float);d=np.gradient(P[:,:2],axis=0);d/=np.linalg.norm(d,axis=1)[:,None];n=np.stack([-d[:,1],d[:,0]],1)*P[:,2:3]
    return Polygon([*map(tuple,P[:,:2]+n),*map(tuple,(P[:,:2]-n)[::-1])])
peaje=unary_union([calzada_de(q) for q in CALZADAS])
punta=Polygon([(-4781.2,5690),(-4785.2,5723.6),(-4798,5719),(-4812,5727),(-4818,5733),(-4700,5775),(-4700,5690)])
verde=verde.difference(peaje)
patio=unary_union([patio.difference(punta),taxis.difference(casas.buffer(.1)).difference(verde).difference(plaza),peaje])
print('árboles sobre lo nuevo',[a for a in arboles if unary_union([taxis,peaje]).buffer(.3).contains(Point(a))])
patio=unary_union([p for p in (patio.geoms if patio.geom_type=='MultiPolygon' else [patio]) if p.area>25]).simplify(.15)
def celda(x,z):return f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
def trozos(g):
    """Triángulos con lados de menos de 26 m, partidos por celda. El corte por cuadros da triángulos sanos."""
    r={}
    x0,z0,x1,z1=g.bounds
    X=sorted({*range(math.floor(x0/24)*24,math.ceil(x1/24)*24+1,24)}|{i*256-128 for i in range(-23,-16)})
    Z=sorted({*range(math.floor(z0/24)*24,math.ceil(z1/24)*24+1,24)}|{j*256-243 for j in range(19,25)})
    for a,b in zip(X,X[1:]):
        for c,d in zip(Z,Z[1:]):
            q=g.intersection(box(a,c,b,d))
            if q.is_empty:continue
            for p in getattr(q,'geoms',[q]):
                if p.geom_type!='Polygon' or p.area<.2:continue
                m=[list(p.exterior.coords)[:-1]]+[list(h.coords)[:-1] for h in p.interiors]
                r.setdefault(celda((a+b)/2,(c+d)/2),[]).append([[[round(x,2),round(z,2)] for x,z in w] for w in m])
    return r
# [desde, hasta, rumbo del bus (x,z), paso, llenado, clase]. Clase: b bus, m microbús, t taxi.
FILAS=[
 [(-5123,5525.5),(-5068,5538),None,3.35,.92,'b'],[(-5164,5546.5),(-5058,5570),None,3.35,.94,'b'],
 [(-5184,5521),(-5159,5527),None,3.3,.9,'m'],
 [(-5168,5432),(-5155,5497),(.5,.87),5.0,.85,'b'],[(-5148,5423),(-5160,5470),(.5,.87),5.0,.85,'b'],[(-5131,5441),(-5147,5500),(.5,.87),4.2,.9,'b'],
 [(-5160,5390),(-5136,5399),None,3.5,.8,'b'],
 [(-5011,5551),(-4989,5586),(.87,.5),3.45,.94,'b'],[(-5026,5591),(-5004,5625),(.87,.5),3.45,.94,'b'],
 [(-4987,5623),(-4921,5637),None,3.45,.94,'b'],[(-4974,5606),(-4936,5612),None,3.3,.85,'m'],
 [(-4996,5652),(-4975,5659),None,3.3,.8,'m'],
 [(-5214,5556),(-5205,5580),(1,.25),3.6,.7,'b'],[(-5193,5583),(-5172,5589),None,3.5,.8,'b'],[(-5166,5559),(-5160,5577),(1,.1),3.4,.75,'m'],
 [(-5135,5590),(-5131,5607),(1,.15),3.5,.7,'b'],[(-5084,5618),(-5066,5624),None,3.5,.7,'b'],
 # Buses arrimados a los andenes de los módulos, en espina de pescado.
 [(-5122,5316),(-5080,5287),(.45,-.9),5.6,.45,'b'],[(-5137,5342),(-5099,5403),(.95,.05),6.4,.4,'b'],
 [(-5077,5498.2),(-5010,5513.5),(-.75,-.66),8.2,1,'b'],[(-5089,5420),(-5099,5482),(.9,-.42),6.2,.5,'b'],
 [(-4996.5,5513),(-4957.5,5567),(.35,.94),7.4,.8,'b'],[(-4939,5566),(-4871,5521.5),(.97,.05),7.6,.75,'b'],
 [(-4848,5532),(-4866,5640),(1,.2),4.6,.5,'m'],
 # Bahía de taxis entre el módulo 5 y la Diagonal 23: carriles de fila que van y vienen, como en la ortofoto.
 [(-4737,5561),(-4749.5,5622),(-.2,.98),6.7,.95,'t'],[(-4728,5559),(-4740.5,5620),(.2,-.98),6.7,.95,'t'],
 [(-4717,5561),(-4726,5622),(-.15,.99),6.7,.9,'t'],[(-4705.5,5563),(-4712.5,5622),(.12,-.99),6.7,.9,'t'],
 [(-4693,5556),(-4700,5617),(-.12,.99),6.7,.85,'t'],[(-4680,5552),(-4688,5613),(.13,-.99),6.7,.5,'t'],
]
MED={'b':(2.85,12.9),'m':(2.2,7.05),'t':(1.65,3.7)}
# Puestos de los que un bus de 12,8 m no logra salir (source/salitre/salidas_terminal.mjs).
ENCAJONADOS=[(-5163.1,5456.5),(-5077,5498.2),(-5069,5500),(-5021,5511)]
def azar(k):
    h=math.sin(k*12.9898+3.7)*43758.5453;return h-math.floor(h)
prohibido=unary_union([calzada,casas.buffer(.35),verde.buffer(-.1),plaza])
puestos=[];fuera=0;k=0
for (ax,az),(bx,bz),rumbo,paso,lleno,clase in FILAS:
    L=math.hypot(bx-ax,bz-az);w,l=MED[clase];ux,uz=(bx-ax)/L,(bz-az)/L
    if rumbo is None:rumbo=(-uz,ux)
    m=math.hypot(*rumbo);rx,rz=rumbo[0]/m,rumbo[1]/m
    for s in range(int(L/paso)+1):
        k+=1
        if azar(k)>lleno:continue
        x,z=ax+ux*(s*paso),az+uz*(s*paso)
        if any(math.hypot(x-a,z-b)<1 for a,b in ENCAJONADOS):continue
        P=lambda a,b:(x-rz*a+rx*b,z+rx*a+rz*b)
        q=Polygon([P(-w/2,-l/2),P(w/2,-l/2),P(w/2,l/2),P(-w/2,l/2)])
        if q.intersects(prohibido) or any(q.buffer(.12).intersects(o) for o in [p[1] for p in puestos]) or any(q.buffer(.4).contains(Point(t)) for t in arboles):fuera+=1;continue
        giro=0 if azar(k+500)<.8 else math.pi
        puestos.append(((x,z,math.atan2(rx,-rz)+giro,clase,math.floor(azar(k+900)*100)),q))
# Líneas claras de la losa, atravesadas al eje de la marquesina, y el paso gris del centro.
A,B=(-5012.78,5356.97),(-4944.2,5462.22);L=math.dist(A,B);u=((B[0]-A[0])/L,(B[1]-A[1])/L);n=(-u[1],u[0])
F=lambda s,v:(A[0]+u[0]*s-n[0]*v,A[1]+u[1]*s-n[1]*v)
if not plaza.contains(Point(F(42,-14))):F=lambda s,v,F0=F:F0(s,-v)
libre=plaza.buffer(-.4);franjas=[]
for i in range(-6,30):
    g=LineString([F(i*5.6,-60),F(i*5.6,6)]).intersection(libre)
    for q in getattr(g,'geoms',[g]):
        if q.length>1.5:franjas.append([[round(c,2) for c in q.coords[0]],[round(c,2) for c in q.coords[-1]],.32])
g=LineString([F(42,-60),F(42,6)]).intersection(libre)
franjas.append([[round(c,2) for c in g.coords[0]],[round(c,2) for c in g.coords[-1]],6])
apoyos=[q for q in [[-4764.3,5751.4],[-4759.4,5752.9],[-4754.8,5738.7],[-4759.3,5737.4]] if not calzada.intersects(Point(q).buffer(.4))]
# Bordillo de todo el contorno, menos donde sigue una vía, un muro o la plazoleta; y el andén del peaje: el
# separador y una franja a cada lado, hasta la malla.
borde=patio.boundary.difference(unary_union([unary_union([l.buffer(w+.25) for w,_,l in vias]).difference(peaje.buffer(-.4)),casas.buffer(.45),plaza.buffer(.3)]))
anden=peaje.buffer(1.7,join_style=2).buffer(1).buffer(-1).difference(patio.buffer(.02)).difference(calzada).intersection(box(-4800,5700,-4738.5,5775))
anden=unary_union([p for p in getattr(anden,'geoms',[anden]) if p.area>2])
def por_celda(lineas):
    r={}
    for g in lineas:
        for a,b in zip(g,g[1:]):
            L=math.dist(a,b)
            if L<.15:continue
            for k in range(max(1,math.ceil(L/9))):
                n=max(1,math.ceil(L/9));p=lambda t:[round(a[0]+(b[0]-a[0])*t,2),round(a[1]+(b[1]-a[1])*t,2)];q=p((k+.5)/n);r.setdefault(celda(*q),[]).append(p(k/n)+p((k+1)/n))
    return r
bordillos=por_celda([list(g.coords) for g in getattr(borde.simplify(.08),'geoms',[borde]) if g.length>.6])
# Las vías de adentro del lote son de asfalto aunque el barrio las lleve en losas (ciudad.js).
adentro=lote.union(peaje.buffer(1)).union(box(-4770,5725,-4690,5775))
datos={'interior':[[round(x,1),round(z,1)] for x,z in adentro.buffer(.5).simplify(1).exterior.coords[:-1]],'plaza':[list(q) for q in O['plaza'][:-1]],'marquesina':[list(q) for q in O['marquesina'][:-1]],'franjas':franjas,'apoyosPeaje':apoyos,
 'sinArbol':json.load(open(R+'source/salitre/datos/arboles_patio.json'))['quitar'],'patio':[[[round(x,1),round(z,1)] for x,z in p.simplify(1).exterior.coords[:-1]] for p in getattr(patio,'geoms',[patio])]}
buses={}
for (x,z,a,c,t),_ in puestos:buses.setdefault(celda(x,z),[]).append([round(x,2),round(z,2),round(a,3),c,t])
pisos=trozos(patio);andenes=trozos(anden)
s='// Generado por source/salitre/terminal.py. No editar a mano. Contornos: OpenStreetMap (ODbL).\n'
s+='// Asfalto del patio por celda (contorno y huecos) y vehículos [x, z, rumbo, clase, color].\n'
s+='export const planta='+json.dumps(datos,separators=(',',':'))+'\n'
s+='export const patio='+json.dumps(dict(sorted(pisos.items())),separators=(',',':')).replace('],"','],\n"')+'\n'
s+='export const parqueados='+json.dumps(dict(sorted(buses.items())),separators=(',',':')).replace('],"','],\n"')+'\n'
s+='// Bordillos [x, z, x, z] y andén del peaje.\nexport const bordillos='+json.dumps(dict(sorted(bordillos.items())),separators=(',',':'))+'\nexport const andenes='+json.dumps(dict(sorted(andenes.items())),separators=(',',':'))+'\n'
f=R+'dist/salitreDPatio.js'
if not os.path.exists(f) or open(f).read()!=s:open(f,'w').write(s)
from collections import Counter
print('bordillo',round(borde.length),'m; andén del peaje',round(anden.area),'m2');print('franjas',len(franjas),'apoyos del peaje',len(apoyos));print('patio',round(patio.area),'m2; piezas',{k:len(v) for k,v in pisos.items()},'vehículos',Counter(p[0][3] for p in puestos),'descartados',fuera,'| bytes',len(s))
if '--plano' in sys.argv:json.dump([list(p[1].exterior.coords) for p in puestos],open(sys.argv[-1],'w'))
