"""Rejas y muros de la Autopista Sur (punto 37): escribe source/predios/cerramientos/autopistaSur.json; luego corre source/predios/cerramientos.mjs.
uv run -q --with shapely python source/autopistaSur/cierres.py && node source/predios/cerramientos.mjs
El tipo se vio en la calle; la línea se midió sobre la aérea enderezada: metros a lo largo y al lado del eje."""
from traza import *
negra='#1c1f21';M=lambda **q:q
muroBloque=M(tipo='muro-concreto',alto=2.8,color='#a39b8d',grafiti=True)
obra=M(tipo='lamina-obra',alto=2.4,color='#c9cdcc',colorPoste='#7d8386')
verde=M(tipo='polisombra',alto=2.3,color='#2f7270',colorPoste='#8a5f3f')
FILAS=[
 ('Fondo Rotatorio',981,1030,32.4,M(tipo='reja-zocalo',alto=2.2,color=negra,zocalo='#c9c6bc',altoZocalo=.5,columnas=dict(cada=6.5,color='#c2bfb5',ancho=1.1,material='cement'))),
 ('Obra de Venecia',1460,1580,31.5,verde),('Obra de Venecia, segunda cuadra',1586,1702,31.5,verde),
 ('Team',2162,2242,38,M(tipo='muro-ladrillo',alto=2.6,color='#5f3b34',zocalo='#5f3b34',columnas=dict(cada=4,color='#8a7468',ancho=.35,material='cement'))),
 ('Tubos Colmena',2352,2412,32,muroBloque),
 ('Nave de la 45',2452,2540,-34,M(tipo='muro-concreto',alto=2.6,color='#b9b3a6',grafiti=True)),
 ('Postobón',2556,2648,-34,M(tipo='reja-zocalo',alto=2.6,color='#d6d8d6',zocalo='#8f4a3a',altoZocalo=.9)),('Postobón, occidente',2672,2762,-34,M(tipo='reja-zocalo',alto=2.6,color='#d6d8d6',zocalo='#8f4a3a',altoZocalo=.9)),
 ('Portal de Madelena',3126,3284,40.5,M(tipo='reja-zocalo',alto=1.8,color=negra,zocalo='#9a9385',altoZocalo=.2,seto=dict(alto=1.3,fondo=.9))),
 ('Ankara',3738,3868,30.5,obra),
 ('Fábrica de la 67',3882,3988,39,M(tipo='muro-concreto',alto=2.7,color='#978f82',grafiti=True,concertina=True)),
 ('Pavco',4392,4548,33.5,M(tipo='malla-eslabonada',alto=2.4,color='#7f8684',colorPoste='#a8a69d',zocalo='#a39c8e',altoZocalo=.2)),
 ('Bonavento',4606,4736,33.5,M(tipo='reja-zocalo',alto=2.5,color=negra,zocalo='#a39c8e',altoZocalo=.3)),
 ('Patio de camiones',4762,4838,31,M(tipo='muro-concreto',alto=2.5,color='#c9c4b6',grafiti=True)),
 ('Compensar',5366,5428,33,M(tipo='reja-zocalo',alto=2.3,color='#dfe1df',zocalo='#c9c7bd',altoZocalo=.3,seto=dict(alto=1.2,fondo=.8))),
 ('Cementerio del Apogeo',5432,5556,-29.5,M(tipo='malla-eslabonada',alto=2,color='#5b6a5a',seto=dict(alto=1.7,fondo=1))),
 ('Almagrario',5862,5946,33.5,M(tipo='muro-concreto',alto=2.8,color='#b3ab9b',grafiti=True)),
 ('Bodegas de Soacha',6644,6735,25,M(tipo='muro-concreto',alto=2.6,color='#a99f90',grafiti=True)),
]
from shapely.geometry import LineString,Polygon
from shapely.ops import unary_union
# Lo que un cierre no puede cruzar: calzada con su andén, ciclorrutas, senderos y edificios que siguen en pie.
fuera={int(k) for k in re.findall(r'(\d{10}):null',open(os.path.join(RAIZ,'autopistaSurDatos.js')).read())}
eje=LineString(E).buffer(70);estorbos=[]
for i in range(-37,-10):
    for j in range(45,60):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read());L10=lambda r:[(x/10,z/10) for x,z in r]
        estorbos+=[LineString(L10(v[3])).buffer(v[0]/100+2.75) for v in d[0]]+[LineString(L10(z[1])).buffer(1.35) for z in d[2] if z[0] in(6,7,8) and len(z[1])>1]
        estorbos+=[Polygon(L10(q[3])).buffer(.9) for q in d[1] if q[0] not in fuera]
# Por debajo de los tableros altos sí pasa; en las rampas, no.
estorbos+=[LineString([q[:2] for q in t]).buffer(a/2+.6) for a,l in pasarelas() for t in zip(l,l[1:]) if min(q[2] for q in t)<.6]
estorbos=unary_union([g for g in estorbos if eje.intersects(g)])
tramos=[]
def poner(nombre,c,dentro,linea,corridas):
    # Se corre hacia adentro del lote lo menos que deje libre casi toda la línea, y se parte donde algo la cruza.
    libres=[(k,linea(k).difference(estorbos)) for k in corridas];tope=max(g.length for _,g in libres);k,g=next(q for q in libres if q[1].length>.9*tope)
    for t in getattr(g,'geoms',[g]):
        if t.length<5:continue
        tramos.append(dict(nombre=nombre,puntos=[[round(v,1) for v in q] for q in t.simplify(.1).coords],**c,dentro=dentro))
    print(nombre,'corrido',k,'m,',round(g.length),'de',round(linea(k).length))
for nombre,s0,s1,d,c in FILAS:
    n=max(2,round((s1-s0)/20)+1);u=1 if d>0 else -1
    poner(nombre,c,[round(v,1) for v in juego((s0+s1)/2,d+22*u)],lambda k:LineString([juego(s0+(s1-s0)*i/(n-1),d+k*u) for i in range(n)]),[q/2 for q in range(17)])
# Polisombra de los puentes de la Avenida Bosa, por el borde de los dos lotes (OSM 1300996429 y 1300996430).
for nombre,p,den in [('Puentes de la Avenida Bosa, sur',[[-8279,14290],[-8340,14322],[-8404,14356]],[-8330,14390]),('Puentes de la Avenida Bosa, norte',[[-8305,14212],[-8319,14232],[-8352,14252]],[-8340,14180])]:
    poner(nombre,verde,den,lambda k:LineString([[x,z+k*(1 if den[1]>14300 else -1)] for x,z in p]),[q/2 for q in range(17)])
json.dump(dict(predio='Autopista Sur',fuente='Tipo visto en fotos de calle, dic-2021 a mar-2026; línea medida sobre la aérea por source/autopistaSur/cierres.py.',dentro=tramos[0]['dentro'],tramos=tramos),open(os.path.join(A,'..','predios','cerramientos','autopistaSur.json'),'w'),ensure_ascii=False,indent=1)
print(len(tramos),'tramos')
