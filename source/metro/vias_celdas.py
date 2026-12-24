"""Calzada sur de la Avenida Calle 43 Sur (Av. Villavicencio) junto al viaducto, de Gibraltar a la Av. Ciudad de Cali.

  uv run -q --with shapely python source/metro/vias_celdas.py     idempotente; escribe dist/ciudad/urbana

OSM la trae como obra (highway=construction, surface=asphalt; vías 1490887369, 1078130502 y 1300630979, extracto
del 19-dic-2026) y red.py sólo toma las vías abiertas: por eso faltaba en las celdas, en el mapa y en la calle.
El eje se guarda como distancia al eje del metro, para que libre los edificios de las estaciones 1 y 2, que
en OSM quedan encima. Después: node source/al_dia.mjs (o atlas_mapa.py y versionar_celdas.mjs).
"""
import gzip,json,math
from pathlib import Path
import shapely.geometry as sh
from shapely.ops import substring,unary_union
D=Path(__file__).resolve().parents[2]/'dist'
def datos(nombre):
    t=(D/'metroDatos.js').read_text();return json.JSONDecoder().raw_decode(t[t.index('[',t.index('export const '+nombre)):])[0]
eje=sh.LineString(datos('ejeSurMetro')+datos('ejeMetro'))
def punto(s,l):
    a=eje.interpolate(s-1);b=eje.interpolate(s+1);p=eje.interpolate(s);d=a.distance(b)
    return p.x-(b.y-a.y)/d*l,p.y+(b.x-a.x)/d*l
# [nombre, clase, semiancho en cm (la regla de sectores.py: carriles*158+44), [avance, distancia al eje] ...]
NUEVAS=[
 ['Avenida Calle 43 Sur',1,238,[(1604.3,-40.4),(1640,-27),(1690,-18.6),(1750,-17.8),(2763.8,-18)]],
 # Dos carriles de 3 m: es lo que cabe entre la estación 2 y la calzada norte, que va a 27 m del eje.
 ['Avenida Calle 43 Sur',1,300,[(2763.8,-18),(2900,-19),(3380,-20.6),(3650,-20.6),(3700,-18.2),(3726.2,-16.8)]],
]
def linea(control):
    p=[]
    for (s,l),(S,L) in zip(control,control[1:]):
        n=max(1,math.ceil((S-s)/12))
        p+=[punto(s+(S-s)*k/n,l+(L-l)*k/n) for k in range(n)]
    return sh.LineString(p+[punto(*control[-1])]).simplify(.2)
nuevas=[(n,c,w,linea(k)) for n,c,w,k in NUEVAS]
def dm(g):
    r=[]
    for x,z in g.coords:
        q=[round(x*10),round(z*10)]
        if not r or q!=r[-1]:r.append(q)
    return r
def partes(g):
    if g.geom_type=='LineString':yield g
    for q in getattr(g,'geoms',()):yield from partes(q)
metros=lambda p:sh.LineString([(x/10,z/10) for x,z in p])
losa=unary_union([g.buffer(w/100,quad_segs=3) for _,_,w,g in nuevas])
celdas={(math.floor((x+128)/256),math.floor((z+243)/256)) for *_,g in nuevas for x,z in g.segmentize(8).coords}
leer=lambda f:json.loads(gzip.decompress(f.read_bytes()))
ruta=lambda i,j:D/f'ciudad/urbana/{i}_{j}.bin'
propia=lambda v:v[4]==1 and any(v[2]==n and v[0]==w and metros(v[3]).within(g.buffer(.4)) for n,_,w,g in nuevas)
# Los bordillos de una celda dependen de las calzadas vecinas, no sólo de las propias.
otras=[]
for i,j in {(i+a,j+b) for i,j in celdas for a in(-1,0,1) for b in(-1,0,1)}:
    if ruta(i,j).exists():otras+=[metros(v[3]).buffer(v[0]/100,quad_segs=3) for v in leer(ruta(i,j))[0] if len(v[3])>1 and not propia(v)]
otras=unary_union(otras)
orilla=losa.boundary.buffer(.12);adentro=losa.buffer(-.1)
total=0
for i,j in sorted(celdas):
    f=ruta(i,j);antes=leer(f);d=json.loads(json.dumps(antes));caja=sh.box(i*256-128,j*256-243,i*256+128,j*256+13)
    d[0]=[v for v in d[0] if not propia(v)]
    for n,c,w,g in nuevas:
        for q in partes(g.intersection(caja)):
            if q.length>.5:d[0].append([w,c,n,dm(q),1]);total+=q.length
    bordes=[]
    for p in d[4]:
        g=metros(p) if len(p)>1 else None
        if g is not None and g.within(orilla):continue # puesto por este guion en una pasada anterior
        # Lo que apenas roza la losa se deja: recortarlo otra vez movería la punta en cada pasada.
        if g is None or g.intersection(adentro).length<.4:bordes.append(p);continue
        bordes+=[dm(q) for q in partes(g.difference(adentro)) if q.length>.6]
    d[4]=bordes+[dm(q) for q in partes(losa.boundary.intersection(caja).difference(otras)) if q.length>.6]
    tala=losa.buffer(.6)
    d[3]=[a for a in d[3] if not tala.contains(sh.Point(a[0]/10,a[1]/10))]
    choca=[b[0] for b in d[1] if sh.Polygon([(x/10,z/10) for x,z in b[3]]).buffer(0).intersection(losa).area>.5]
    if choca:print('Ojo: predios sobre la calzada en',i,j,choca)
    if d!=antes:f.write_bytes(gzip.compress(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=9,mtime=0));print('Celda',i,j)
print(round(total),'m de calzada en',len(celdas),'celdas; a otra calzada',round(otras.distance(losa),1),'m')
