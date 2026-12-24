"""Remolques, contenedores y camiones quietos en los patios de carga de la 13 -> dist/calle13Patios.js

  uv run -q --with shapely,numpy python -I source/calle13/patios.py

Los patios son lotes de OpenStreetMap
(osm.json, ODbL) que en la aérea tienen tractomulas y camiones; el lugar de cada remolque es supuesto. Topes por celda: 12 remolques, 2
contenedores y 2 camiones."""
import gzip,json,math
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
A=Path(__file__).resolve().parent;R=A.parents[1]
OSM=json.loads((A/'osm.json').read_text())['patios'];PATIOS={k:v[0] for k,v in OSM.items()};V={k:v[1] for k,v in OSM.items()}
SUELO=json.loads((R/'dist/calle13Suelo.js').read_text().split('export const suelo=')[1]);rnd=np.random.default_rng(13)
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
memo={}
def estorbos(c):
    if c not in memo:
        f=R/f'dist/ciudad/urbana/{c[0]}_{c[1]}.bin';l=[]
        if f.exists():
            d=json.loads(gzip.decompress(f.read_bytes()))
            l+=[LineString(np.array(v[3],float)/10).buffer(v[0]/100+4.6) for v in d[0] if len(v[3])>1]
            l+=[Polygon(np.array(p[3],float)/10).buffer(1.6) for p in d[1] if len(p[3])>2]
            l+=[Polygon(np.array(z[1],float)/10).buffer(1) if z[0]<=5 else LineString(np.array(z[1],float)/10).buffer(2.5) for z in d[2] if z[0] not in(5,) and len(z[1])>2]
            l+=[Point(p[0]/10,p[1]/10).buffer(2) for p in d[3]]
        memo[c]=l
    return memo[c]
sale={};cuenta={}
def rect(x,z,a,l,w):
    c,s=math.cos(a),math.sin(a);f=lambda u,v:(x+c*u-s*v,z+s*u+c*v);return Polygon([f(-l/2,-w/2),f(l/2,-w/2),f(l/2,w/2),f(-l/2,w/2)])
for id,lleno in PATIOS.items():
    P=Polygon(V[id]).buffer(0);x0,z0,x1,z1=P.bounds;cs=[(i,j) for i in range(celda(x0,z0)[0],celda(x1,z1)[0]+1) for j in range(celda(x0,z0)[1],celda(x1,z1)[1]+1)]
    M=unary_union([g for c in cs for g in estorbos(c)]);L=P.buffer(-2.5).difference(M)
    m=P.minimum_rotated_rectangle.exterior.coords;a=max(((math.dist(p,q),math.atan2(q[1]-p[1],q[0]-p[0])) for p,q in zip(m,m[1:])))[1]
    # Filas a lo largo del lote: los remolques van atravesados, de a 3,9 m, y entre fila y fila queda patio de maniobra.
    u,v=(math.cos(a),math.sin(a)),(-math.sin(a),math.cos(a));o=P.centroid;D=math.hypot(x1-x0,z1-z0)/2+20;puestos=0
    for fila in np.arange(-D,D,27.):
        racha=0
        for s in np.arange(-D,D,3.9):
            racha=racha-1 if racha>0 else (int(rnd.integers(3,8)) if rnd.random()<lleno*.42 else 0)
            if racha<=0:continue
            x,z=o.x+u[0]*s+v[0]*fila,o.y+u[1]*s+v[1]*fila;c=celda(x,z);n=cuenta.setdefault(c,[0,0,0]);g=a+math.pi/2+(0 if fila%2 else math.pi)+float(rnd.normal(0,.02))
            t=rnd.random();tipo='nhr' if t<.1 else 'c' if t<.17 else 'f' if t<.62 else 'p' if t<.9 else 't';k=2 if tipo=='nhr' else 1 if tipo=='c' else 0
            if n[k]>=(12,2,2)[k]:continue
            r=rect(x,z,g,*{'nhr':(6,2.3),'c':(12.2,2.44)}.get(tipo,(13.6,2.6)))
            if not L.contains(r):continue
            # Nada de remolques sobre el pasto que se ve en la ortoimagen.
            p0=Point((x-c[0]*256+128)*2,(z-c[1]*256+243)*2)
            if any(q[0]==0 and Polygon(np.array(q[1]).reshape(-1,2),[np.array(h).reshape(-1,2) for h in q[2:]]).buffer(0).contains(p0) for q in SUELO.get(f'{c[0]}_{c[1]}',[])):continue
            n[k]+=1;puestos+=1;sale.setdefault(f'{c[0]}_{c[1]}',[]).append([tipo,round(x,1),round(z,1),round(g%(2*math.pi),3),int(rnd.integers(0,8))])
    print(id,round(P.area),'m²:',puestos)
T=[q for l in sale.values() for q in l]
# Tapias y cercas de OSM: se abren donde cruza una vía y no entran a los edificios.
cercas=[]
for tipo,p in json.loads((A/'osm.json').read_text())['cercas']:
    l=LineString(p);cs={celda(*q) for q in p};cs|={(i+a,j+b) for i,j in cs for a in(-1,0,1) for b in(-1,0,1)};malo=[]
    for c in cs:
        f=R/f'dist/ciudad/urbana/{c[0]}_{c[1]}.bin'
        if not f.exists():continue
        d=json.loads(gzip.decompress(f.read_bytes()));malo+=[LineString(np.array(v[3],float)/10).buffer(v[0]/100+1.1) for v in d[0] if len(v[3])>1]+[Polygon(np.array(q[3],float)/10).buffer(.3) for q in d[1] if len(q[3])>2]
    g=l.difference(unary_union(malo))
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        if q.length>6:cercas.append([int(tipo=='wall')]+[round(v,1) for w in q.simplify(.3).coords for v in w])
print(len(cercas),'tramos de cerca',round(sum(LineString(np.array(q[1:]).reshape(-1,2)).length for q in cercas)),'m')
(R/'dist/calle13Patios.js').write_text('// Lo escribe source/calle13/patios.py. Lotes: © colaboradores de OpenStreetMap (ODbL). No editar a mano.\n// [f furgón, p plataforma con contenedor, t cisterna, c contenedor en el piso, nhr camión; x, z, rumbo del largo, color]\nexport const patios='+json.dumps(sale,separators=(',',':')).replace(']],"',']],\n"')+'\n// [1 si es tapia y 0 si es malla, x, z, ...]\nexport const cercas='+json.dumps(cercas,separators=(',',':'))+'\n')
print(len(sale),'celdas',{k:sum(q[0]==k for q in T) for k in('f','p','t','c','nhr')})
