"""Genera dist/guaymaralDatos.js (pavimentos, pintura, reja y aeronaves por celda de 256 m).
   uv run --with shapely,numpy python source/guaymaral/construir.py
Va después de celdas.py. Fuentes: AIP Colombia AD 2 SKGY (umbrales, largo y ancho de la pista),
OpenStreetMap (ODbL: rodajes, plataformas, lindero) y trazos.json (lo que OSM no tiene y la posición de
la pintura, a ojo sobre una ortofoto que no entra al juego). Coordenadas en decímetros desde la celda."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
from shapely.geometry import Point,box
from shapely.ops import unary_union,substring
from shapely.prepared import prep
T=json.load(open(AQUI+'/trazos.json'));ANG=math.atan2(U[1],U[0])
rect=lambda s0,s1,t0,t1:Polygon([P(s0,t0),P(s1,t0),P(s1,t1),P(s0,t1)])
def poli(g):return Polygon(g).buffer(0)
# --- Pavimentos --------------------------------------------------------------
pista=rect(0,L,-ANCHO/2,ANCHO/2)
berma=rect(-1.2,L+1.2,-ANCHO/2-1.3,ANCHO/2+1.3).difference(pista) # borde de tierra pisada
ANILLO={41160064,345524802,345524804,70483206} # calle vieja del extremo occidental y lazo
rodajes=[]
for e in de('aeroway','taxiway'):
    g=W[e['id']]
    if len(g)<2 or not campo.buffer(20).contains(LineString(g).centroid):continue
    l=LineString(g);ref=e['t'].get('ref','')
    # Las salidas llegan al eje del AIP, 3 m al sur del de OSM.
    if ref:
        a,b=(g[0],g[-1]) if Point(g[0]).distance(eje)<Point(g[-1]).distance(eje) else (g[-1],g[0])
        d=math.dist(a,b);u=((a[0]-b[0])/d,(a[1]-b[1])/d);k=Point(b).distance(eje)
        l=LineString([b,(b[0]+u[0]*k,b[1]+u[1]*k)])
    paralela=e['id'] in(41160080,)
    ancho=10.5 if ref or paralela else 6.5 if e['id'] in ANILLO or l.length>300 else 7.5
    if e['id'] in (70483205,70483207):ancho=9
    rodajes.append((l,ancho,ref,paralela))
concretoOSM={41403033,41401495}
planchas=[poli(W[e['id']]) for e in de('aeroway','apron') if len(W[e['id']])>3 and campo.contains(Point(W[e['id']][0]).buffer(1)) and e['id'] not in(41402151,)]
ids=[e['id'] for e in de('aeroway','apron') if len(W[e['id']])>3 and campo.contains(Point(W[e['id']][0]).buffer(1)) and e['id'] not in(41402151,)]
uniones=[(LineString(o['p']),o['w'],o['c']) for o in T['uniones']]
losa=unary_union([p for i,p in zip(ids,planchas) if i in concretoOSM or p.area<9000 and i!=70316529]+[poli(o['p']) for o in T['concreto']]+[l.buffer(w/2,cap_style=2,join_style=1) for l,w,c in uniones if c])
negro=unary_union([p for i,p in zip(ids,planchas) if i==70316529]+[poli(o['p']) for o in T['asfalto']])
calles=unary_union([l.buffer(w/2,cap_style=2 if r else 1) for l,w,r,_ in rodajes]+[l.buffer(w/2,cap_style=2) for l,w,c in uniones if not c])
# Radios de giro donde se juntan dos calles o una calle y la pista.
nucleo=unary_union([calles,pista,negro]).buffer(7,join_style=1).buffer(-7,join_style=1)
rodaje=nucleo.difference(unary_union([pista,berma])).intersection(campo.buffer(3))
losa=losa.difference(unary_union([pista,berma])).buffer(.4).buffer(-.4).intersection(campo.buffer(3))
# En el cruce con el rodaje manda el asfalto; en la plataforma, el concreto.
principal=unary_union([l.buffer(w/2,cap_style=2) for l,w,r,p in rodajes if p or r]).intersection(nucleo)
losa=losa.difference(principal);rodaje=rodaje.difference(losa)
berma=berma.difference(rodaje)
hombro=unary_union([rodaje,losa]).buffer(1.1).difference(unary_union([rodaje,losa,pista,berma])).buffer(-.03)
edificios=[];vias=[] # calles que la ciudad ya dibuja, con su andén
for i in range(-37,-26):
    for j in range(-53,-46):
        f=URBANA+f'{i}_{j}.bin'
        if not os.path.exists(f):continue
        d=leer(f);edificios+=[(p[0],Polygon([(a/10,b/10) for a,b in p[3]]).buffer(0)) for p in d[1]]
        vias+=[LineString([(a/10,b/10) for a,b in v[3]]).buffer(v[0]/100+2.6) for v in d[0] if len(v[3])>1]
edificios=[(i,p) for i,p in edificios if campo.buffer(4).contains(p.centroid)]
vias=[v for v in vias if v.intersects(campo)]
print('calles de la ciudad dentro del campo, m²: %.0f; sobre rodaje o losa: %.0f'%(unary_union(vias).intersection(campo).area,unary_union(vias).intersection(unary_union([rodaje,losa])).area))
casas=unary_union([p for _,p in edificios])
servicio=unary_union([LineString(W[e['id']]).buffer(2.7,cap_style=2) for e in OSM if e['t'].get('highway') in('service','residential','unclassified') and len(e['g'])>1]).intersection(campo).difference(unary_union([pista,berma,rodaje,hombro,losa,casas,*vias])).buffer(-.3).buffer(.3)
CLASES=[(0,pista),(1,berma),(2,rodaje),(3,hombro),(4,losa),(5,servicio)]
firme=unary_union([g for _,g in CLASES]);CLASES.append((6,campo.difference(campo.buffer(-6)).difference(firme)))
# --- Pintura ------------------------------------------------------------------
marcas=[] # [tipo,x,z,ángulo,ancho,largo] · 0 blanca 1 caucho 2 parche oscuro 3 parche claro 4 junta 5 amarilla
def R(tipo,s,t,ancho,largo,giro=0):marcas.append([tipo,*P(s,t),ANG+giro,ancho,largo])
N=int(L//40)
for lado in(-1,1):
    for k in range(43):R(0,(k+.5)*L/43,lado*(ANCHO/2-.55),.45,L/43)          # borde
for k in range(200):
    c=78+50*k
    if c>L-70:break
    R(0,c,0,.45,30)                                                            # eje, 30 m y 20 de vacío
numeros=[]
for extremo in(0,1):
    F=(lambda d:L-d) if extremo else (lambda d:d)
    R(0,F(.9),0,ANCHO-1,1.8)                                                  # barra transversal del umbral
    for t in(-7.05,-2.35,2.35,7.05):R(0,F(21),t,1.8,30)                       # franjas: cuatro en 20 m de ancho
    for t in(-1,1):
        R(0,F(160),t*4.8,3,22.5);R(0,F(315),t*4.8,4.2,30)                      # toque y punto de visada
        R(0,F(460),t*4.8,3,22.5);R(0,F(608),t*4.8,3,22.5)
    x,z=P(F(42.5),0);numeros.append(['29' if extremo else '11',x,z,ANG+(math.pi if extremo else 0)])
    # Llantas: aviones livianos, dos huellas a 1,2 m del eje, más densas entre los 90 y los 420 m.
    for k in range(46):
        q=(k*37%101)/101;v=(k*53%97)/97;c=95+330*q*q+60*v;d=(v-.5)*2.6
        for t in(-1.2,1.2):R(1,F(c),d+t,.2+.16*q,16+34*v,(q-.5)*.006)
# Parches y juntas del pavimento: el dibujo es inventado, la pista real los tiene.
for k,(s,t,w,l,o) in enumerate([(236,5.1,9,42,2),(402,-5,9.4,18,3),(655,0,19,26,2),(838,-5,9,60,2),(1010,5.2,8.6,24,3),(1188,5,9.4,37,2),(1330,-5,9.2,52,2),(1475,0,19,19,3),(1588,5,9,33,2)]):R(o,s,t,w,l)
for t in(-6.6,-3.3,3.3,6.6):
    for k in range(43):
        if (k*7+int(t*10))%5:R(4,(k+.5)*L/43+(k*13%7),t,.07,L/43-3)
for k in range(58):w=[5,8,18][k%3];R(4,20+k*29.3+(k*17%11),((k*31%13)-6)/6*(9.2-w/2),.05,w,math.pi/2+((k*23%17)-8)*.02)
lineas=[] # [tipo, línea] · 1 eje amarillo 2 borde doble
from shapely.ops import linemerge
def linea(tipo,g):
    if g.geom_type=='MultiLineString':g=linemerge(g)
    for p in partes(g,'LineString'):
        if p.length>1.5:lineas.append((tipo,p))
for l,w,r,pa in rodajes:linea(1,l.simplify(.1).difference(pista.buffer(-1)))
for l,w,c in uniones:linea(1,l.simplify(.1).difference(unary_union([pista,principal.buffer(-4.6)])))
# Borde doble en el paralelo y las salidas, sólo donde de verdad termina el pavimento.
orilla=unary_union([nucleo,losa,servicio]).buffer(-.55).boundary
linea(2,orilla.intersection(principal.buffer(7).buffer(-7).buffer(.4)).difference(unary_union([pista,berma]).buffer(1.2)).simplify(.05))
# Puntos de espera a 40 m del eje: doble llena y doble a trazos; letrero 11-29 pintado en rojo y letra de la calle.
esperas=[];avisos=[]
for l,w,ref,pa in rodajes+[(uniones[4][0],9,'x',0)]:
    if not ref:continue
    c=list(l.coords)
    if Point(c[0]).distance(eje)<Point(c[-1]).distance(eje):c=c[::-1]
    l=LineString(c)
    q=min((abs(l.interpolate(s).distance(eje)-40),s) for s in [k*.5 for k in range(int(l.length*2))])[1]
    p,a=l.interpolate(q),l.interpolate(q-2);an=math.atan2(p.y-a.y,p.x-a.x)
    esperas.append((p.x,p.y,an,w-1.4))
    v=l.interpolate(q-5.5);avisos.append((v.x,v.y,an,'11-29',0))
    if len(ref)==1 and ref!='x':
        for s in(16,l.length-14.5):v=l.interpolate(s);avisos.append((v.x,v.y,an,ref,1))
# --- Reja y portones ----------------------------------------------------------
reja=campo.exterior.simplify(.4).difference(casas.buffer(1.6));portones=[];hueco=[]
for e in OSM:
    if e['t'].get('highway') not in('service','residential','unclassified') or len(e['g'])<2:continue
    l=LineString(W[e['id']])
    for p in partes(l.intersection(campo.exterior),'Point'):
        if any(math.dist((p.x,p.y),q[:2])<24 for q in portones):hueco.append(p.buffer(3.4));continue
        s=l.project(p);a,b=l.interpolate(max(0,s-3)),l.interpolate(min(l.length,s+3));portones.append((p.x,p.y,math.atan2(b.y-a.y,b.x-a.x)));hueco.append(p.buffer(4.2))
reja=reja.difference(unary_union(hueco+[rodaje.buffer(1),losa.buffer(1)]))
# --- Aeronaves ----------------------------------------------------------------
RADIO=[5.2,4.9,7.5,8.5,5.5];naves=[];tapado=casas.buffer(.6)
def cabe(x,z,t):return Point(x,z).buffer(RADIO[t]).disjoint(tapado) and all(math.dist((x,z),n[:2])>RADIO[t]+RADIO[n[3]]-1.5 for n in naves)
corridas=0
for k,(x,z,an,t) in enumerate(T['aeronaves']):
    if t==0 and k%3==1:t=1
    # Correr lo justo si el trazo quedó encima de un muro o de otra aeronave.
    for r,g in [(0,0)]+[(r,g*math.pi/8) for r in(2,4,6,8,10) for g in range(16)]:
        X,Z=x+r*math.cos(g),z+r*math.sin(g)
        if cabe(X,Z,t) and pista.distance(Point(X,Z))>60:
            corridas+=r>0;naves.append([X,Z,an,t,k]);break
    else:print('aeronave sin sitio',k,round(x),round(z))
# --- Partir por celda -----------------------------------------------------------
zona=unary_union([campo,firme]).buffer(3);Pz=prep(zona);a,b,c,d=zona.bounds;celdas={}
r1=lambda v:int(round(v*10))
def rel(X,Z,pts):return [v for x,z in pts for v in(r1(x-X),r1(z-Z))]
adentro=campo.buffer(-3)
i0,j0=celda(a,b);i1,j1=celda(c,d)
for i in range(i0,i1+1):
    for j in range(j0,j1+1):
        X,Z=i*256-128,j*256-243;q=box(X,Z,X+256,Z+256)
        if not Pz.intersects(q):continue
        assert os.path.exists(URBANA+f'{i}_{j}.bin'),('falta la celda',i,j)
        o={};g=adentro.intersection(q)
        o['c']=1 if g.area>65500 else [rel(X,Z,p.simplify(.4).exterior.coords[:-1]) for p in partes(g,'Polygon') if p.area>40]
        o['p']=[]
        for k,g in CLASES:
            for p in partes(g.intersection(q).simplify(.06),'Polygon'):
                p=p.buffer(0)
                for p in partes(p,'Polygon'):
                    if p.area>.8:o['p'].append([k]+[rel(X,Z,r.coords[:-1]) for r in [p.exterior,*[h for h in p.interiors if Polygon(h).area>1.5]]])
        o['l']=[[t]+rel(X,Z,p.coords) for t,l in lineas if l.intersects(q) for p in partes(l.intersection(q).simplify(.08),'LineString') if p.length>.5]
        o['r']=[rel(X,Z,p.coords) for p in partes(reja.intersection(q),'LineString') if p.length>1.5]
        celdas[i,j]=o
def poner(clave,x,z,fila):
    k=celda(x,z);celdas[k].setdefault(clave,[]).append([r1(x-k[0]*256+128),r1(z-k[1]*256+243)]+fila)
for t,x,z,an,w,l in marcas:poner('m',x,z,[t,round(an,4),round(w*100),r1(l)])
for n,x,z,an in numeros:poner('n',x,z,[n,round(an,4)])
for x,z,an,w in esperas:poner('e',x,z,[round(an,3),r1(w)])
for x,z,an,txt,t in avisos:poner('y',x,z,[round(an,3),txt,t])
for x,z,an in portones:poner('g',x,z,[round(an,3)])
for x,z,an,t,k in naves:poner('a',x,z,[round(an,3),t,k])
for o in celdas.values():
    for k in [k for k,v in o.items() if v==[]]:del o[k]
# Cada cubierta trazada a su edificio, por contención o por cercanía.
cubre={}
for x,z,c,t,h in T['cubiertas']:
    i,p=min(edificios,key=lambda e:e[1].distance(Point(x,z)))
    if p.distance(Point(x,z))<9:cubre[i]=[c,t,h]
    else:print('cubierta sin edificio',round(x),round(z),round(p.distance(Point(x,z))))
r3=lambda v:round(v,3)
js=lambda v:json.dumps(v,separators=(',',':'))
sal='// Generado por source/guaymaral/construir.py. No editar a mano.\n// © colaboradores de OpenStreetMap, ODbL 1.0. Umbrales, largo y ancho: AIP Colombia, AD 2 SKGY.\n// Decímetros desde la esquina de la celda (256i-128, 256j-243).\n'
sal+='export const pista='+js({'a':[r3(v) for v in A],'b':[r3(v) for v in B],'largo':LARGO,'ancho':ANCHO,'rumbo':round(math.atan2(U[0],-U[1]),5),'cota':COTA}).replace('"','')+'\n'
sal+='export const torre='+js(T['torre'])+',manga='+js(T['manga'])+'\n'
sal+='// Predio: color de la cubierta, tipo (0 dos aguas, 1 arco, 2 plana, 4 teja) y alto.\nexport const cubiertas=new Map('+js([[i,v] for i,v in sorted(cubre.items())])+')\n'
sal+='export const celdas={\n'+',\n'.join('"%d_%d":%s'%(i,j,re.sub(r'"([a-z])":',r'\1:',js(o))) for (i,j),o in sorted(celdas.items()))+'\n}\n'
open(RAIZ+'/dist/guaymaralDatos.js','w').write(sal)
print('bytes',len(sal),'celdas',len(celdas),'edificios',len(edificios),'con cubierta',len(cubre),'aeronaves',len(naves),'corridas',corridas,'portones',len(portones),'esperas',len(esperas))
print('m²: '+', '.join('%s %.0f'%(n,g.area) for n,(_,g) in zip(['pista','berma','rodaje','hombro','losa','servicio'],CLASES)),'· reja m %.0f'%reja.length)
q=[(i-0,j) for i,j in sorted(celdas)];print(' '.join('%d_%d'%c for c in q))
