"""Extrae del PBF las vías a menos de ~240 m de las estaciones.

Uso: vias_accesos.py referencia.json bogota.osm.pbf vias.json
"""
import json,sys
from pathlib import Path
import osmium
sys.path.insert(0,str(Path(__file__).parent))
from inventario import xy
R=json.load(open(sys.argv[1]))['estaciones']
C=set()
for f in R:
    P=[f['xz']]+[p for _,q in f.get('piezas',[]) for p in q]+[p for q in f['idu'] for p in q]
    for x,z in P:
        for i in range(-4,5):
            for j in range(-4,5): C.add((int((x+i*60)//60),int((z+j*60)//60)))
S='highway bridge tunnel layer incline width lanes oneway name footway ramp area access crossing surface bus psv step_count covered indoor foot segregated service'.split()
out=[];cr=[]
class H(osmium.SimpleHandler):
    def node(s,n):
        t=n.tags
        if t.get('highway')=='crossing' or 'crossing' in t:
            x,z=xy(n.location.lon,n.location.lat)
            if (int(x//60),int(z//60)) in C: cr.append([n.id,round(x,2),round(z,2),t.get('crossing','')])
    def way(s,w):
        t=w.tags
        if 'highway' not in t: return
        try: P=[(n.ref,*xy(n.location.lon,n.location.lat)) for n in w.nodes]
        except Exception: return
        if any((int(x//60),int(z//60)) in C for _,x,z in P): out.append([w.id,{k:t[k] for k in S if k in t},[[i,round(x,3),round(z,3)] for i,x,z in P]])
H().apply_file(sys.argv[2],locations=True,idx='flex_mem')
json.dump(dict(vias=out,cruces=cr),open(sys.argv[3],'w')); print(len(out),len(cr))
