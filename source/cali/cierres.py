"""Cierres de los conjuntos y lotes de la Avenida Ciudad de Cali: escribe source/predios/cerramientos/cali.json.
uv run -q --with shapely python source/cali/cierres.py && node source/predios/cerramientos.mjs
El tipo sale de lo visto en la calle; el sitio exacto de la línea y de los portones es supuesto."""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
from franjas_base import punto,lee,celda,m
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
O,E=-1,1
reja=dict(tipo='reja-zocalo',alto=2.2,color='#1c1f21',zocalo='#a7a49b',altoZocalo=.45);seto=lambda a,f=.8:dict(seto=dict(alto=a,fondo=f))
obra=dict(tipo='lamina-obra',alto=2.4)
# [nombre, lado, desde s, hasta s, metros del eje, cierre, metro del portón]
C=[
 ('Colegio Nicolás Buenaventura',E,140,318,24.5,{**reja,'zocalo':'#8e8b83','altoZocalo':.9},232),
 ('Conjuntos frente a Lagartos',O,5248,5342,27,{**reja,**seto(1.3)},None),('Conjuntos frente a Lagartos, sur',O,5372,5500,27,{**reja,**seto(1.3)},5440),
 ('Los Nogales',E,6322,6405,19,{**reja,'color':'#23211f'},6360),
 ('Portales de San Antonio',O,7176,7334,25,{**reja,**seto(1.4)},7250),
 ('Edificio de ventanas azules',E,9700,9925,29,{**reja,'altoZocalo':.2},9800),
 ('Spai-Sons',O,10032,10172,34,{**reja,'alto':1.9},10110),
 ('World Business Center',E,10030,10120,19.5,{**reja,**seto(1.2)},10082),
 ('Villa del Pinar',E,10800,11060,27,{**reja,'alto':1.1,'color':'#33502c','altoZocalo':.12,**seto(2.9,1.1)},10930),('Villa del Pinar, sur',E,11070,11150,27,{**reja,'alto':1.1,'color':'#33502c','altoZocalo':.12,**seto(2.9,1.1)},None),('Villa del Pinar VII',E,11170,11395,27,{**reja,'alto':1.1,'color':'#33502c','altoZocalo':.12,**seto(2.9,1.1)},11290),
 ('Torre de la 24',E,11446,11590,29,{**reja,'alto':1.6,**seto(1.5,1)},11520),
 ('Parques de Modelia',O,11522,11636,29.5,{**reja,**seto(1,.7)},11580),('Matinata',E,11630,11680,20,{**reja,**seto(1.2)},None),
 ('Covadonga Real',O,12632,12770,33,{**reja,'altoZocalo':.3},12700),
 ('Patios de la 15A',O,13655,13800,23,dict(tipo='polisombra',alto=2.2,color='#3f9f8d'),13720),('Lote de la 13A',O,13955,14028,24,dict(tipo='polisombra',alto=2.2,color='#3f9f8d'),None),
 ('Castilla Central',E,14622,14768,34,{**reja,'altoZocalo':.3},14700),
 ('Aralia de Castilla',E,15908,16120,28,{**reja,'color':'#8f9492'},16010),
 ('Alameda de San José',O,18922,19165,26,{**reja,'altoZocalo':.3},19040),
 ('Colegio Jaime Garzón',E,18905,19118,21,dict(tipo='malla-eslabonada',alto=2.6,color='#3d66b5',colorPoste='#2f55a4',zocalo='#a7a59c',altoZocalo=.3),19010),
 ('Torres Panorama',O,19888,19988,33,{**reja,**seto(.9)},19935),
 ('Lote del Tunjuelito',O,21250,21318,19,obra,None),('Torres de Islandia',E,21302,21470,18.5,obra,21350)
]
libres={}
def estorbos(x,z):
    k=celda(x,z)
    if k not in libres:
        v=[]
        for a in (-1,0,1):
            for b in (-1,0,1):
                d=lee(f'{k[0]+a}_{k[1]+b}')
                if not d:continue
                v+=[LineString(m(q[3])).buffer(q[0]/100+2.85) for q in d[0] if len(q[3])>1]
                v+=[LineString(m(q[1])).buffer(2.1 if q[0]==7 else 1.5) for q in d[2] if q[0] in (6,7,8) and len(q[1])>1]
                v+=[Polygon(m(q[3])).buffer(.7) for q in d[1] if len(q[3])>2]
        libres[k]=v
    return libres[k]
tramos=[];puertas=[];metros=0
for nombre,l,s0,s1,o,c,puerta in C:
    n=max(2,round((s1-s0)/7));tira=[]
    def cerrar():
        global metros
        if len(tira)>1:
            tramos.append(dict(nombre=nombre,puntos=[list(p) for p in tira],**c,dentro=dentro));metros+=sum(math.dist(a,b) for a,b in zip(tira,tira[1:]))
        tira.clear()
    ce=punto((s0+s1)/2,l*(o+25));dentro=[round(v,1) for v in ce]
    for i in range(n+1):
        s=s0+(s1-s0)*i/n;hecho=None
        # Si la línea cae en andén, ciclorruta o muro, se corre hacia adentro o hacia afuera hasta 6 m.
        for d in (0,1,2,-1,-2,3,4,-3,5,6):
            p=punto(s,l*(o+d));q=Point(p)
            if not any(g.contains(q) for g in estorbos(*p)):
                p=tuple(round(v,1) for v in p)
                if tira and any(g.intersects(LineString([tira[-1],p])) and LineString([tira[-1],p]).intersection(g).length>.6 for g in estorbos(*p)):continue
                hecho=p;break
        if hecho:tira.append(hecho)
        else:cerrar()
    cerrar()
    if puerta:
        w=[t for t in tramos if t['nombre']==nombre];p=punto(puerta,l*o);b=min((q for t in w for q in t['puntos'][1:-1]),key=lambda q:math.dist(q,p),default=None)
        if b:puertas.append(dict(x=b[0],z=b[1],ancho=5,tipo='porton',color='#2b2e30',caseta=c['tipo']=='reja-zocalo'))
for t in tramos:t['puntos']=[list(p) for p in t['puntos']]
json.dump(dict(predio='Conjuntos de la Avenida Ciudad de Cali',fuente='Tipo de cierre visto en fotos de calle, ene 2025 a mar 2026; línea calculada por source/cali/cierres.py.',dentro=tramos[0]['dentro'],tramos=tramos,porterias=puertas),open(os.path.join(A,'..','predios','cerramientos','cali.json'),'w'),ensure_ascii=False,indent=1)
print(len(tramos),'tramos',round(metros),'m',len(puertas),'portones')
