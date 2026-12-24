"""Recorta de OpenStreetMap lo que usa la Ciudadela y lo deja en osm.json (coordenadas del juego, metros).
Uso: python3 osm.py <osm-b50.json>   (la descarga completa vive fuera del repositorio)
© colaboradores de OpenStreetMap, ODbL."""
import json,os,sys
A=os.path.dirname(os.path.abspath(__file__));O=json.load(open(sys.argv[1]))
CAJA=(-9080,-2080,-7780,-640)
def cerca(l):return any(CAJA[0]<x<CAJA[2] and CAJA[1]<z<CAJA[3] for x,z in l)
conj=[];vias=[];sitios=[]
for i,t,l in O['vias']:
    if not cerca(l):continue
    if t.get('landuse')=='residential' and t.get('name'):conj.append([i,t['name'],l])
    elif t.get('highway') in('service','footway','pedestrian','path','cycleway','steps','living_street'):vias.append([i,t['highway'],t.get('area')=='yes' or l[0]==l[-1],l])
    elif l[0]==l[-1] and (t.get('leisure') or t.get('amenity') or t.get('building')):sitios.append([i,t.get('leisure') or t.get('amenity') or 'building',t.get('sport','') or t.get('shop',''),t.get('name',''),l])
json.dump(dict(conjuntos=conj,vias=vias,sitios=sitios),open(A+'/osm.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(conj),len(vias),len(sitios),os.path.getsize(A+'/osm.json'))
