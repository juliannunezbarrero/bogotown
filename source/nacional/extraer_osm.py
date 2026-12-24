"""Recorta de un extracto de OSM (metros del juego) lo que usa el campus: edificios, canchas,
parqueaderos, rejas y entradas. Uso: python3 source/nacional/extraer_osm.py <osm.json>
Escribe source/nacional/osm.json. Datos © colaboradores de OpenStreetMap, ODbL 1.0."""
import json,sys,os
d=json.load(open(sys.argv[1]));cajas=[(-2000,-500,4760,6060),(-1290,-740,6490,6920)]
def en(x,z):return any(a<x<b and c<z<e for a,b,c,e in cajas)
vias={}
for i,t,p in d['vias']:
    x=sum(q[0] for q in p)/len(p);z=sum(q[1] for q in p)/len(p)
    if not en(x,z):continue
    c={k:t[k] for k in('name','ref','building','building:levels','leisure','sport','amenity','barrier','natural') if k in t}
    if {'building','leisure','barrier'}&set(c) or c.get('amenity')=='parking' or i==1328681703:
        vias[i]=[c,[[round(a,1),round(b,1)] for a,b in p]]
nodos=[[t['entrance'],round(x,1),round(z,1)] for i,t,x,z in d['nodos'] if 'entrance' in t and en(x,z)]
s=os.path.join(os.path.dirname(os.path.abspath(__file__)),'osm.json')
with open(s,'w') as f:
    f.write('{"licencia":"© colaboradores de OpenStreetMap, ODbL 1.0","vias":{\n'+',\n'.join('"%d":%s'%(k,json.dumps(v,ensure_ascii=False,separators=(',',':'))) for k,v in sorted(vias.items()))+'\n},"entradas":'+json.dumps(nodos,separators=(',',':'))+'}\n')
print(len(vias),len(nodos),os.path.getsize(s))
