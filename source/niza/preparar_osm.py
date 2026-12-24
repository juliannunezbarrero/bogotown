"""Recorta de un extracto de OpenStreetMap (ODbL) lo que usa datos.py -> source/niza/osm.json. Uso: preparar_osm.py osm-b48.json"""
import json,os,sys
from shapely.geometry import LineString,Point,Polygon
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from zonas import RACIMO,OCHO
Z=RACIMO.buffer(25).union(OCHO.buffer(10));d=json.load(open(sys.argv[1]));V=[];C=[]
parque=Polygon([(-3185,-2765),(-3090,-2800),(-3085,-2735),(-3165,-2705)])
for i,t,p in d['vias']:
    if len(p)<2:continue
    g=LineString(p);h=t.get('highway')
    if h=='service' and Z.contains(g.centroid) and g.intersection(Z).length>g.length*.6:V.append(['patio',p])
    elif t.get('barrier') in('fence','wall') and parque.contains(g.centroid):C.append(p)
json.dump(dict(vias=V,cercas=C,puertas=[[x,z] for i,t,x,z in d['nodos'] if t.get('barrier') in('gate','lift_gate') and Z.contains(Point(x,z))]),open(os.path.dirname(os.path.abspath(__file__))+'/osm.json','w'),separators=(',',':'))
from collections import Counter;print(Counter(v[0] for v in V),len(C))
