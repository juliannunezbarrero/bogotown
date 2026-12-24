"""Une las fuentes en referencia.json: una ficha por estación con su planta real."""
import json,sys
from math import atan2,cos,sin,hypot,pi
from collections import defaultdict,Counter
from shapely import union_all
from shapely.geometry import Point,Polygon,LineString,shape
from shapely.ops import nearest_points
import planta as P
from planta import *
from inventario import cobertura,normalizar
G=json.load(open('gtfs/resumen.json'))['estaciones']
E2=[(f['properties'],local(f)) for f in json.load(open('oficial/est2.json'))['features']]
mapa=cobertura()
fichas={}
ALIAS={'90004':9000,'90007':3011,'90008':9005,'90009':5010,'90010':5009,'90011':5008,'90012':9118,'90013':11007,'90014':11006,'90015':11008,'90016':11009,'4004':4100}
for k,v in G.items():
    if 50000<int(k)<90000: continue
    id_=ALIAS.get(k,int(k)); fichas[id_]=dict(id=id_,nombre=' '.join(v['nombre'].split()),estado='opera',xz=v['xz'],rutas=v['rutas'],viajes=sum(v['rutas'].values()))
for p,g in E2:
    n=int(p['numero_estacion'])
    if n not in fichas: fichas[n]=dict(id=n,nombre=p['nombre_estacion'],estado='obra' if n>=11000 and n<11100 else 'cerrada',xz=[round(g.x,2),round(g.y,2)],rutas={},viajes=0)
    fichas[n].update(tipo=p['tipo_estacion'],troncal=p['id_trazado_troncal'])
# 14003 y 12003 comparten nodo con 9110 y 7111: operan bajo el nombre del intercambiador.
for a,b in((14003,9110),(12003,7111)): fichas[a].update(estado='opera',rutas=fichas[b]['rutas'],viajes=fichas[b]['viajes'],comparte=b)
fichas[9118].update(tipo=4,troncal='TZ001')
FIX={'Mandaly':'Mandalay','Country sur':'Country Sur','NQS CENTRAL':'La Castellana'}
gr=defaultdict(list)
for p,g in ESQ:
    if tipo(p)=='Externa' or g.is_empty: continue
    e=FIX.get(p['estacion'],p['estacion']); t=p['troncal'].upper()
    gr[t,e].append((tipo(p),g.buffer(0)))
MAN={('CARACAS','AV. Jiménez'):9110,('AMERICAS','AV. Jiménez'):14003,('AMERICAS','Ricaurte'):12003,('NQS CENTRAL','Ricaurte'):7111,('CARACAS','Marly'):9118,('CARACAS','Profamilia'):9115,('CARACAS','Calle 22'):9113,('SUBA','Suba - Calle 100'):3011,('AUTONORTE','Cardio Infantil'):2102,('CARACAS','Calle 57'):9119}
usadas={}
for k,v in gr.items():
    u=union_all([g for _,g in v])
    n=MAN.get(k) or min((f for f in fichas.values() if f['id']<11000 or f['id']>11100),key=lambda f:u.distance(Point(f['xz'])))['id']
    d=u.distance(Point(fichas[n]['xz']));
    if n in usadas: print('CHOQUE',k,usadas[n],n)
    usadas[n]=k
    if d>20 or normalizar(k[1])[:5]!=normalizar(fichas[n]['nombre'])[:5]: print(k,'->',n,fichas[n]['nombre'],round(d))
    fichas[n]['piezas']=[[t,[[round(x,2),round(z,2)] for x,z in q.exterior.coords[:-1]]] for t,g in v for q in partes(g,'Polygon')]
def cerca(f,r):
    c=union_all([Polygon(q) for _,q in f['piezas']]) if f.get('piezas') else Point(f['xz']).buffer(75)
    return c.buffer(r)
sp=[(n,Point(x,z)) for n,x,z in STOP if n]
buses=[(t,LineString(l)) for t,l in BUS]
def rumbo(p):
    t,l=min(((t,l) for t,l in buses),key=lambda b:b[1].distance(p)); d=l.project(p); a=l.interpolate(max(0,d-4)); b=l.interpolate(min(l.length,d+4)); return round(atan2(b.x-a.x,a.y-b.y),4),l.distance(p),t
for f in fichas.values():
    f['dentro']=mapa.covers(Point(f['xz'])); z=cerca(f,9)
    if f['estado']=='opera':
        f['paradas']=[[round(p.x,2),round(p.y,2),rumbo(p)[0]] for n,p in sp if z.contains(p) and rumbo(p)[1]<1]
    f['peatonal']=[]
for f in fichas.values():
    if f['estado']!='opera': f['paradas']=[]
# Estaciones temporales y reconstruidas por el metro: mandan las paradas de OSM.
for n,nom in {9110:'Temportal Avenida Jiménez',9113:'Temporal Calle 22',9116:'Temporal Avenida 39',9119:'Temporal Calle 57',9121:'Temporal Flores',9118:'Calle 53',3011:'Suba - Calle 100'}.items():
    f=fichas[n]; f['anterior']=f.pop('piezas'); q=[p for m,p in sp if m==nom]
    f['paradas']=[[round(p.x,2),round(p.y,2),rumbo(p)[0]] for p in q]; f['xz']=[round(sum(p.x for p in q)/len(q),2),round(sum(p.y for p in q)/len(q),2)]
json.dump(sorted(fichas.values(),key=lambda f:f['id']),open('referencia.json','w'),ensure_ascii=False)
o=[f for f in fichas.values()]
print(Counter((f['estado'],f['dentro']) for f in o)); print('operan sin piezas',[(f['id'],f['nombre'],len(f['paradas'])) for f in o if f['estado']=='opera' and not f.get('piezas')])
print('sin paradas',[(f['id'],f['nombre']) for f in o if f['estado']=='opera' and not f['paradas']]); print('cerradas',[(f['id'],f['nombre'],bool(f.get('piezas'))) for f in o if f['estado']=='cerrada'])
# Vías exclusivas y accesos peatonales alrededor de cada estación.
fs=json.load(open('referencia.json'))
from shapely import STRtree
pe=[(t,LineString(l)) for t,l in PEA if t.get('bridge') or t.get('tunnel') or t.get('layer')]
T1=STRtree([g for _,g in pe]); T2=STRtree([g for _,g in PUE])
for f in fs:
    z=cerca(f,14); f['puentes']=[]; f['tuneles']=[]
    ids=set(T1.query(z,predicate='intersects').tolist());
    # Seguir los tramos conectados del mismo puente (hasta 5 pasos y 220 m).
    for _ in range(6):
        u=union_all([pe[i][1] for i in ids]).buffer(.6) if ids else None
        if u is None: break
        n=ids|{i for i in T1.query(u,predicate='intersects').tolist() if pe[i][1].distance(Point(f['xz']))<240}
        if n==ids: break
        ids=n
    for i in ids:
        t,g=pe[i]; (f['tuneles'] if t.get('tunnel') else f['puentes']).append([t.get('highway'),t.get('layer'),t.get('incline'),[[round(x,2),round(y,2)] for x,y in g.coords]])
    f['idu']=[[[round(x,2),round(y,2)] for x,y in q.exterior.coords[:-1]] for i in T2.query(z,predicate='intersects') for q in partes(PUE[i][1],'Polygon')]
    f['acceso']='puente' if f['idu'] or any(p[1] not in(None,'0') for p in f['puentes']) else 'túnel' if f['tuneles'] else 'a nivel'
vias=[[1 if t.get('bridge') else 2 if t.get('tunnel') else 0,t.get('lanes','1'),t.get('name',''),t.get('oneway',''),[[round(x,2),round(y,2)] for x,y in l]] for t,l in BUS if not t.get('construction')]
json.dump(dict(estaciones=fs,vias=vias),open('referencia.json','w'),ensure_ascii=False,separators=(',',':'))
print(Counter(f['acceso'] for f in fs if f['estado']=='opera' and f['dentro']))
