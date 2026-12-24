"""Arrima el cerramiento de la Séptima al borde del andén del juego, que va algo al oriente del lindero de Catastro.
  uv run -q --with shapely python -I source/bosqueMedina/borde.py && node source/predios/cerramientos.mjs     (idempotente)
Cada tramo va entre dos puntos aproximados: se proyectan sobre la orilla de calzada + andén y se toma la línea entre ellos."""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas')]
from celdas import abrir
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union,substring
V=[(v,LineString([(x/10,z/10) for x,z in v[3]])) for c in('2_-17','3_-17','2_-18','3_-18','2_-16','3_-16') for v in abrir(c)[0]]
via=unary_union([l.buffer(v[0]/100+2.95) for v,l in V]);via=max(getattr(via,'geoms',[via]),key=lambda g:g.area)
orillas=[LineString(r.coords) for r in (via.exterior,*via.interiors)]
# [nombre, desde, hasta]; de sur a norte.
TRAMOS={'Séptima, al sur de la portería: machones, reja y enredadera':[[755,-4399],[739.6,-4421.5]],
 'Séptima, de la portería a la entrada de garajes':[[717.8,-4459.6],[671.5,-4511.8]],
 'Séptima, después de los garajes':[[658.5,-4527],[638,-4550.5]],
 'Séptima hasta la 134: seto alto sobre muro de piedra':[[638,-4550.5],[586.5,-4609]]}
f=A+'/../predios/cerramientos/bosqueMedina.json';d=json.load(open(f))
for t in d['tramos']:
    a,b=map(Point,TRAMOS[t['nombre']]);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));p,q=o.project(a),o.project(b);l=substring(o,min(p,q),max(p,q))
    if l.length>o.length/2:
        c=list(o.coords);l=substring(o,max(p,q),o.length);l=LineString(list(l.coords)+list(substring(o,0,min(p,q)).coords)[1:])
    if Point(l.coords[0]).distance(a)>Point(l.coords[-1]).distance(a):l=LineString(l.coords[::-1])
    t['puntos']=[[round(x,2),round(z,2)] for x,z in l.simplify(.12).coords];print(t['nombre'],round(l.length),'m',len(t['puntos']))
s='{'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}:'+(('[\n'+',\n'.join(json.dumps(t,ensure_ascii=False) for t in v)+']') if k=='tramos' else json.dumps(v,ensure_ascii=False)) for k,v in d.items())+'}\n';open(f,'w').write(s)
