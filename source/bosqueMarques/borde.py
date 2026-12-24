"""Traza el cerramiento de la Séptima sobre la orilla del andén del juego y escribe source/predios/cerramientos/bosqueMarques.json (idempotente).
  uv run -q --with shapely python -I source/bosqueMarques/borde.py && node source/predios/cerramientos.mjs"""
import json,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas')]
from celdas import abrir
from shapely.geometry import LineString,Point
from shapely.ops import unary_union,substring
V=[(v,LineString([(x/10,z/10) for x,z in v[3]])) for c in('1_-19','2_-19','1_-20','2_-20','1_-18','2_-18') for v in (abrir(c) or [[]])[0]]
via=unary_union([l.buffer(v[0]/100+3.0) for v,l in V]);orillas=[LineString(r.coords) for g in getattr(via,'geoms',[via]) for r in(g.exterior,*g.interiors)]
base=dict(tipo='reja-zocalo',alto=2.6,color='#1b1d1e',zocalo='#9a8f7b',piedra=True,altoZocalo=1.0)
# [nombre, desde, hasta, extra]; de sur a norte.
TRAMOS=[['Séptima, al sur de la portería: muro bajo de piedra y reja negra',(472.5,-4893),(456,-4966),{}],
 ['Séptima, de la portería a la Calle 140: muro bajo de piedra y reja negra',(441.5,-4989),(404.5,-5082),{}]]
t=[]
for n,a,b,e in TRAMOS:
    a,b=Point(a),Point(b);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));p,q=sorted((o.project(a),o.project(b)));l=substring(o,p,q)
    if l.length>o.length/2:l=LineString(list(substring(o,q,o.length).coords)+list(substring(o,0,p).coords)[1:])
    if Point(l.coords[0]).distance(a)>Point(l.coords[-1]).distance(a):l=LineString(l.coords[::-1])
    t.append(dict(nombre=n,**base,puntos=[[round(x,2),round(z,2)] for x,z in l.simplify(.12).coords],**e));print(n,round(l.length),'m',t[-1]['puntos'][0],t[-1]['puntos'][-1])
json.dump(dict(predio='Bosque del Marqués, borde de la Avenida Séptima',fuente='Lindero: lotes de Catastro Distrital 008536002001, 076009 y 076014 (IDECA, CC BY 4.0). Muro bajo de piedra y reja negra: fotos de calle de la Séptima, mar-2024 y feb-2025.',dentro=[500,-4950],tramos=t),open(A+'/../predios/cerramientos/bosqueMarques.json','w'),ensure_ascii=False,indent=1)
