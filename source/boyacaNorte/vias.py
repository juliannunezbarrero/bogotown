"""Avenida Boyacá entre las calles 183 y 201: calzadas, bordillos, ciclorruta, andenes, cebras y árboles de las celdas.

  uv run -q --with shapely,numpy python source/boyacaNorte/vias.py [--quitar]

La vía viene de osm.json (ver osm.py) con las mismas reglas de source/urbana/sectores.py: ancho por carriles, cortes en el
borde de la celda y bordillo sobre la unión de calzadas. OSM dibuja la ciclorruta y el andén a menos de 4 m del eje, encima
de la calzada: aquí van a la distancia del perfil de 69 m (V-1) publicado, con 9 m de espacio público por costado.
aplicado.json guarda lo que se puso y lo que se quitó en cada celda: es repetible y no pisa lo de otros guiones."""
import gzip,json,math,random,sys
from pathlib import Path
import numpy as np
import shapely as sh
from shapely.ops import substring
AQUI=Path(__file__).resolve().parent;URB=AQUI.parents[1]/'dist/ciudad/urbana';REG=AQUI/'aplicado.json'
osm=json.loads((AQUI/'osm.json').read_text())['vias'];U={}
for v in osm:U.setdefault(v['uso'],[]).append(v)
clave=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
def leer(k):
 p=URB/f'{k[0]}_{k[1]}.bin';return json.loads(gzip.decompress(p.read_bytes())) if p.exists() else None
caja=lambda i,j,m=0:sh.box(i*256-128-m,j*256-243-m,i*256+128+m,j*256+13+m)
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
def dm(r):
 l=[[round(x*10),round(z*10)] for x,z in r];return [q for k,q in enumerate(l) if not k or q!=l[k-1]]
m=lambda r:[(x/10,z/10) for x,z in r]
def partes(g,t):
 if g.is_empty:return
 if g.geom_type==t:yield g
 elif hasattr(g,'geoms'):
  for q in g.geoms:yield from partes(q,t)
CELDAS=[(i,j) for i in range(-25,-19) for j in range(-40,-32)]
D={k:d for k in CELDAS if (d:=leer(k))}
reg=json.loads(REG.read_text()) if REG.exists() else {}
for n,listas in reg.items():
 d=D[tuple(map(int,n.split('_')))]
 for i,q in listas.items():
  i=int(i);puesto=[clave(o) for o in q['puesto']]
  if i<len(d):
   hay={clave(v) for v in d[i]}
   # Si la celda llegó de otra rama sin lo de aquí, no hay nada que deshacer.
   if not (any(o in hay for o in puesto) if puesto else not any(clave(o) in hay for o in q['quitado'])):continue
   for o in puesto:
    e=next((k for k,v in enumerate(d[i]) if clave(v)==o),None)
    if e is not None:d[i].pop(e)
   d[i]+=q['quitado']
 while len(d)>6 and not d[-1]:d.pop()
antes={k:[[clave(o) for o in l] for l in d] for k,d in D.items()}

# --- Ejes. [ancho en cm, clase, nombre, eje, sentido único], como en sectores.py ---
AV='Avenida Carrera 72'
ficha={'avenida':(360,3,AV),'retorno':(238,3,AV),'ramal':(360,3,'Conector'),'enlace':(238,2,'Conector'),'calle183':(360,0,'Calle 183'),'calle191':(360,0,'Calle 191')}
# El tráfico une los tramos por vértice, al decímetro: se conservan los puntos donde ya llegaba otra calle.
previas={tuple(q) for d in D.values() for v in d[0] for q in v[3]}
def junto(p):
 q=min(((math.dist((p[0]*10,p[1]*10),q),q) for q in previas),default=(9,p));return (q[1][0]/10,q[1][1]/10) if q[0]<2.5 else tuple(p)
nudos={tuple(p) for v in osm if v['uso'] in ficha for p in(v['r'][0],v['r'][-1])}
puntasViejas={tuple(v[3][e]) for d in D.values() for v in d[0] for e in(0,-1)}
nudos|={tuple(p) for v in osm if v['uso'] in ficha for p in v['r'] if any(math.dist((p[0]*10,p[1]*10),q)<2.5 for q in puntasViejas)}
def simple(r):
 """Simplifica 36 cm, pero conserva los puntos donde entra otra vía: el tráfico une los tramos por vértice."""
 o=[];i=0
 for k in range(1,len(r)):
  if k==len(r)-1 or tuple(r[k]) in nudos:o+=list(sh.LineString(r[i:k+1]).simplify(.36).coords)[bool(o):];i=k
 return o
def curva(r):
 """OSM trae un vértice cada 40 m y las curvas salían quebradas: Catmull-Rom centrípeta por los mismos puntos."""
 P=np.array(simple(r),float);n=len(P)
 if n<3:return [tuple(q) for q in P.tolist()]
 E=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[tuple(P[0])]
 for i in range(1,n):
  a,b,c,d=E[i-1:i+3];t=[0]
  for u,v in((a,b),(b,c),(c,d)):t.append(t[-1]+max(.1,math.dist(u,v))**.5)
  m0=max(1,round(math.dist(b,c)/4))
  for q in np.linspace(t[1],t[2],m0+1)[1:]:
   f=lambda u,v,x,y:u*(y-q)/(y-x)+v*(q-x)/(y-x)
   A,B,C=f(a,b,0,t[1]),f(b,c,t[1],t[2]),f(c,d,t[2],t[3]);o.append(tuple(f(f(A,B,0,t[2]),f(B,C,t[1],t[3]),t[1],t[2])))
  o[-1]=tuple(c)
 # Un punto cada 17 m o más: el alumbrado y las señales piden tramos de 15 m.
 r=[];i=0
 for k in range(1,len(o)):
  if k==len(o)-1 or tuple(np.round(o[k],2)) in nudos:r+=list(sh.LineString(o[i:k+1]).simplify(.16).coords)[bool(r):];i=k
 return [tuple(np.round(q,2).tolist()) for q in r]
# La avenida se curva entera, no tramo por tramo de OSM, para que no se quiebre donde uno empalma con otro.
def alisar(l):
 todo=[p for i,v in enumerate(l) for p in v['r'][bool(i):]]
 for v in l:nudos.update((tuple(v['r'][0]),tuple(v['r'][-1])))
 c=curva(todo);b=0
 for v in l:e=c.index(tuple(v['r'][-1]));v['r']=[list(q) for q in c[b:e+1]];b=e
for l in(U['avenida'][:3],U['avenida'][3:],U['ramal'],U['enlace'],U['calle183'],*[[v] for v in U['calle191']],*[[v] for v in U['munon']]):alisar(l)
nuevas=[[cm,clase,nombre,[tuple(p) for p in v['r']],1] for uso,(cm,clase,nombre) in ficha.items() if uso!='retorno' for v in U[uso]]
retornoAqui=sh.union_all([sh.LineString(v['r']) for v in U['retorno']])
cambios={k:{0:[],2:[],3:[],7:[]} for k in D};fuera={k:{0:set(),2:set(),3:set(),4:set()} for k in D}
for n in nuevas:n[3]=[junto(p) for p in n[3]]
puntas=[n[3][e] for n in nuevas for e in(0,-1)]
for k,d in D.items():
 # Las calles que ya estaban reciben el vértice donde llega la vía nueva.
 for q,via in enumerate(d[0]):
  r=m(via[3]);s=list(r)
  for p in puntas:
   if not caja(*k).covers(sh.Point(p)) or any(math.dist(p,a)<.12 for a in s):continue
   for i in range(1,len(s)):
    g=sh.LineString(s[i-1:i+1])
    if g.distance(sh.Point(p))<.45 and .3<g.project(sh.Point(p))<g.length-.3:s.insert(i,p);break
  # Con el nombre de la avenida, el tráfico tomaba el retorno como si fuera seguir derecho y nadie bajaba al sur.
  nombre='Conector' if via[2]==AV and via[0]==238 and retornoAqui.buffer(1).covers(sh.LineString(r)) else via[2]
  if len(s)>len(r) or nombre!=via[2]:fuera[k][0].add(q);cambios[k][0].append([via[0],via[1],nombre,dm(s) if len(s)>len(r) else via[3],*via[4:]])
 for cm,clase,nombre,r,uno in nuevas:
  for g in partes(sh.LineString(r).intersection(caja(*k)),'LineString'):
   p=dm(g.coords)
   if len(p)>1:cambios[k][0].append([cm,clase,nombre,p,uno])
def red(k,todas):
 """Franja de calzada de la celda y sus vecinas, con o sin lo nuevo."""
 f=[]
 for a in(-1,0,1):
  for b in(-1,0,1):
   n=(k[0]+a,k[1]+b)
   if n in D:
    f+=[(v[0],v[3]) for v in D[n][0]]
    if todas:f+=[(v[0],v[3]) for v in cambios[n][0]]
 g=[sh.LineString(m(r)).buffer(cm/100,quad_segs=3) for cm,r in f]
 if todas:g+=[sh.LineString(v['r']).buffer(3.6,quad_segs=3) for v in U['munon']]
 return sh.union_all(g).simplify(.09)
def bordes(k,a):return [dm(l.coords) for l in partes(a.boundary.intersection(caja(*k)),'LineString') if l.length>.26]
obra=sh.union_all([sh.LineString(n[3]).buffer(n[0]/100,quad_segs=3) for n in nuevas]+[sh.LineString(v['r']).buffer(3.6,quad_segs=3) for v in U['munon']])
nuevosBordes={};previos={};narices={}
def redondear(k,a):
 """Donde dos calzadas se separan en punta, el andén de una caía sobre la otra: la nariz se corre hasta donde caben los dos."""
 zona=obra.union(sh.union_all([sh.LineString(v['r']) for v in U['retorno']]).buffer(2.38)).buffer(4)
 extra=[q for q in partes(a.buffer(2.7).buffer(-2.7).difference(a),'Polygon') if q.area>.25 and zona.intersects(q.centroid)]
 narices[k]=extra;return sh.union_all([a,*[q.buffer(.03) for q in extra]]).simplify(.05)
for k in D:
 if obra.intersects(caja(*k,1)):nuevosBordes[k]=bordes(k,redondear(k,red(k,True)));previos[k]=bordes(k,red(k,False)) if '--comparar' in sys.argv else []

# --- Espacio público. Distancias desde el bordillo: franja verde 2,6; ciclorruta 2,4; andén de dos bandas, 3,4 ---
linea=lambda l:sh.LineString([p for i,v in enumerate(l) for p in v['r'][bool(i):]])
norte=linea(U['avenida'][:3]);sur=linea(U['avenida'][3:]);ramal=sh.LineString(U['ramal'][0]['r']);enlace=sh.LineString(U['enlace'][0]['r'])
sale=norte.project(sh.Point(ramal.coords[0]))
porRamal=sh.LineString([*substring(norte,0,sale).coords,*ramal.coords[1:]])
def costado(calzada,eje,d,s0,s1):
 """Paralela por la derecha del sentido de marcha, a d metros del bordillo."""
 anillo=calzada.buffer(d,quad_segs=4).exterior;p=[]
 for s in np.arange(s0,s1+.01,4.):
  a,b=eje.interpolate(max(0,s-.5)),eje.interpolate(min(eje.length,s+.5));u,v=b.x-a.x,b.y-a.y;l=math.hypot(u,v);c=eje.interpolate(s)
  q=sh.LineString([(c.x,c.y),(c.x-v/l*60,c.y+u/l*60)]).intersection(anillo)
  if q.is_empty:continue
  q=min(getattr(q,'geoms',[q]),key=lambda e:e.distance(c));p.append((q.x,q.y))
 return sh.LineString(p).simplify(.15)
ejesNuevos=[(porRamal.buffer(3.6).union(enlace.buffer(2.38)),porRamal,36,porRamal.length-1),(norte.buffer(3.6),norte,sale+66,norte.length-1),(sur.buffer(3.6),sur,1,sur.length-1)]
viejas=sh.union_all([sh.LineString(m(v[3])).buffer(v[0]/100+2.7) for d in D.values() for v in d[0] if v[2]!=AV and v[2]!='Vía de servicio'])
otras=sh.union_all([sh.LineString(v['r']).buffer(3.6) for uso in('calle191','munon') for v in U[uso]]+[ramal.buffer(3.6+8.8)])
ciclo=[];anden=[]
for t,(c,e,a,b) in enumerate(ejesNuevos):
 estorba=viejas if t!=1 else viejas.union(ramal.buffer(3.6+9.6))
 for tipo,d in((7,4.06),(6,6.26),(6,7.98)):
  for g in partes(costado(c,e,d,a,b).difference(estorba),'LineString'):
   if g.length>9:(ciclo if tipo==7 else anden).append(g)
acompana=[sh.LineString(v['r']) for v in U['acompana']]
poligono=lambda p:dm(sh.orient_polygons(p).exterior.coords)[:-1]
publico=sh.union_all([g.buffer(1.18) for g in ciclo]+[g.buffer(.87) for g in anden])
zanja=sh.union_all([sh.LineString(v['r']) for v in U['vallado']]).difference(publico.union(obra.buffer(3)).buffer(.6))
for k,d in D.items():
 lim=caja(*k)
 for q,z in enumerate(d[2]):
  if z[0] in(6,7) and len(z[1])>1:
   g=sh.LineString(m(z[1]))
   if any(o.buffer(.7).covers(g) for o in acompana):fuera[k][2].add(q)
  # El vallado pasa entubado bajo la calzada, la ciclorruta y el andén.
  if z[0]==9:
   g=sh.LineString(m(z[1]));r=g.difference(publico.union(obra.buffer(3)).buffer(.6))
   # 'canal': lo dibuja dist/boyacaNorte.js, con su orilla; la celda lo conserva para el mapa.
   if sh.union_all([sh.LineString(v['r']) for v in U['vallado']]).buffer(1).covers(g):
    fuera[k][2].add(q);cambios[k][2]+=[[9,dm(l.coords),'canal'] for l in partes(r,'LineString') if l.length>2]
  # Los dos espejos que OSM dibuja sobre el mismo vallado, dentro del separador.
  if z[0]==3 and len(z)==2 and sh.Polygon(m(z[1])).area<900 and zanja.intersects(sh.Polygon(m(z[1])).buffer(0)):fuera[k][2].add(q);cambios[k][2].append([3,z[1],'canal'])
 for tipo,l in((7,ciclo),(6,anden)):
  for g in l:
   for s in partes(g.intersection(lim),'LineString'):
    if s.length>.55:cambios[k][2].append([tipo,dm(s.coords)])
 # Bocas de la Carrera 77: pavimentadas hasta donde va la obra, sin tráfico.
 mun=sh.union_all([sh.LineString(v['r']).buffer(3.6,cap_style='flat') for v in U['munon']]).difference(sur.buffer(3.55))
 for p in partes(sh.union_all([mun,*[q.buffer(.12) for q in narices.get(k,())]]).intersection(lim),'Polygon'):
  if p.area>.2:cambios[k][2].append([5,poligono(p.simplify(.1)),'asfalto'])

# --- Cebras: donde OSM cruza la avenida, a escuadra con la calzada. [x, z, rumbo, semiancho] ---
for v in U['cruce']:
 for e in(norte,sur):
  g=sh.LineString(v['r']).intersection(e)
  if g.is_empty:continue
  s=e.project(g if g.geom_type=='Point' else g.geoms[0]);a,b,p=e.interpolate(s-1),e.interpolate(s+1),e.interpolate(s)
  cambios[celda(p.x,p.y)][7].append([round(p.x*10),round(p.y*10),round(math.atan2(b.y-a.y,b.x-a.x)*1000),360])
cebras=[(q[0]/10,q[1]/10) for c in cambios.values() for q in c[7]]

# --- Árboles jóvenes: la vía se siembra ahora. Una hilera por cada orilla del separador y otra detrás del andén ---
retornos=sh.union_all([sh.LineString(v['r']).buffer(2.38) for v in U['retorno']]);calzada=sh.union_all([obra,retornos])
sendas=sh.union_all([sh.LineString(m(z[1])).buffer(3) for k,d in D.items() for q,z in enumerate(d[2]) if z[0] in(6,7,8) and q not in fuera[k][2] and len(z[1])>1])
agua=sh.union_all([sh.LineString(v['r']).buffer(3.4) for v in U['vallado']])
construido=sh.union_all([sh.Polygon(m(e[3])).buffer(2.5) for d in D.values() for e in d[1] if len(e[3])>2])
no=sh.union_all([calzada.buffer(2.9),publico.buffer(1.3),sendas,agua,construido,viejas.buffer(.6)]);sh.prepare(no)
rng=random.Random(183201);puestos=[]
# Especies por tramos de 60 m: [forma, perfil] de dist/arborizacion.js (urapán, roble, guayacán, acacia, cerezo).
ESPECIES=[(4,1),(4,4),(3,8),(4,6),(3,12)]
def sembrar(e,lado,d,paso,fase,alto):
 for s in np.arange(30+fase,e.length-26,paso):
  a,b=e.interpolate(s-1),e.interpolate(s+1);u,v=b.x-a.x,b.y-a.y;l=math.hypot(u,v);c=e.interpolate(s+rng.uniform(-1.2,1.2));w=d+rng.uniform(-.7,.7)
  x,z=c.x-lado*v/l*w,c.y+lado*u/l*w
  if no.intersects(sh.Point(x,z)) or any(math.dist((x,z),q)<7 for q in puestos) or any(math.dist((x,z),q)<12 for q in cebras):continue
  puestos.append((x,z));p,f=ESPECIES[int(s/60)%len(ESPECIES)];k=celda(x,z)
  cambios[k][3].append([round(x*10),round(z*10),round(alto+rng.uniform(-1,1.4)),p,f])
for e in(norte,sur):sembrar(e,-1,10.5,26,0,5)
sembrar(porRamal,1,14.8,28,3,5);sembrar(sur,1,14.8,28,3,5)
tapa=sh.union_all([calzada.buffer(1.4),publico.buffer(.8)]);sh.prepare(tapa);quitados=0
for k,d in D.items():
 for q,a in enumerate(d[3]):
  if tapa.intersects(sh.Point(a[0]/10,a[1]/10)):fuera[k][3].add(q);quitados+=1

# --- Lo que dibuja dist/boyacaNorte.js: ejes con pasto entre bordillo y ciclorruta, cabezales del vallado y barreras ---
r1=lambda l:[round(v,1) for p in l for v in p]
verdes=[[3.6,r1(e.coords)] for e in(norte,sur,ramal)]+[[2.38,r1(v['r'])] for v in U['retorno']+U['enlace']]
bocas=[]
for v in U['vallado']:
 g=sh.LineString(v['r']).difference(publico.union(obra.buffer(3)).buffer(.6))
 for l in partes(g,'LineString'):
  c=list(l.coords)
  if l.length<2:continue
  for p,q in((c[0],c[1]),(c[-1],c[-2])):
   # Sólo donde el agua entra bajo la obra; se mira por la dirección del cauce.
   if publico.union(obra.buffer(3)).buffer(.75).intersects(sh.Point(p)) and all(math.dist(p,b[:2])>2 for b in bocas):bocas.append((round(p[0],1),round(p[1],1),round(math.atan2(q[1]-p[1],q[0]-p[0]),2)))
vallados=[r1(l.simplify(.3).coords) for l in partes(sh.line_merge(zanja) if zanja.geom_type!='LineString' else zanja,'LineString') if l.length>2]
recientes=[[3.6,r1(v['r'])] for uso in('calle183','calle191','munon') for v in U[uso]]
barreras=[]
for v in U['munon']:
 a,b=(v['r'][1],v['r'][0]) if sur.distance(sh.Point(v['r'][-1]))<1 else (v['r'][-2],v['r'][-1])
 barreras.append((round(b[0],1),round(b[1],1),round(math.atan2(b[1]-a[1],b[0]-a[0]),2)))
j=lambda o:json.dumps(o,separators=(',',':'))
# --- Linderos: a 5 m del andén, la franja que la licencia reserva a cada lado. [hasta qué z, tipo, qué hay hoy] ---
OCCIDENTE=[(-8850,{'tipo':'polisombra','alto':2,'color':'#2f9e94'},'Frente de obra en la 183'),(-9010,{'tipo':'postes-puas','alto':1.3},'Potrero al sur de la Carrera 77'),(-9900,{'tipo':'postes-puas','alto':1.3},'Potreros al pie de La Conejera')]
ORIENTE=[(-9000,{'tipo':'lamina-obra','alto':2.4,'color':'#24539c'},'Obras y sala de ventas junto a la 183'),(-9222,{'tipo':'lamina-obra','alto':2.4,'color':'#d9d9d4'},'Obras de Arboré II y Madrigal'),(-9900,{'tipo':'malla-eslabonada','alto':2.2},'Club Los Búhos')]
abierto=sh.union_all([sh.LineString(v['r']).buffer(3.5) for v in U['vallado']]+[otras.buffer(3.4),viejas.buffer(3),construido,sh.union_all([sh.LineString(v['r']) for v in U['calle191']]).buffer(9),sh.box(-5532,-9032,-5478,-8980)]).difference(ramal.buffer(12.5))
tramos=[]
for (c,e,a,b),lista in((ejesNuevos[2],OCCIDENTE),(ejesNuevos[0],ORIENTE)):
 l=costado(c,e,13.8,a,b);z1=-8795
 for z0,como,que in lista:
  for g in partes(l.intersection(sh.box(-6300,z0,-5000,z1)).difference(abierto),'LineString'):
   if g.length>12:tramos.append({**como,'puntos':[[round(x,1),round(z,1)] for x,z in g.simplify(.4).coords],'ligero':True,'amplio':2,'nombre':que})
  z1=z0
# El interior de cada lote queda al otro lado de la vía.
for t in tramos:
 x,z=t['puntos'][len(t['puntos'])//2];q=min((norte,sur),key=lambda e:e.distance(sh.Point(x,z)));c=q.interpolate(q.project(sh.Point(x,z)));l=math.hypot(x-c.x,z-c.y);t['dentro']=[round(x+(x-c.x)/l*8,1),round(z+(z-c.y)/l*8,1)]
(AQUI.parents[1]/'source/predios/cerramientos/boyacaNorte.json').write_text('{\n "predio":"Avenida Boyacá, linderos entre las calles 183 y 201",\n "fuente":"Generado por source/boyacaNorte/vias.py. No editar a mano.",\n "dentro":'+j(tramos[0]['dentro'])+',\n "tramos":[\n  '+',\n  '.join(json.dumps(t,separators=(',',':'),ensure_ascii=False) for t in tramos)+'\n ]\n}\n')
(AQUI.parents[1]/'dist/boyacaNorteDatos.js').write_text('// Generado por source/boyacaNorte/vias.py. Ejes en metros: [semiancho, [x,z,...]]; bocas y barreras: [x,z,rumbo].\n'
 +'export const ejes=['+',\n '.join(map(j,verdes))+']\n// Las demás calles recién pavimentadas y el Vallado Los Búhos, fuera de los tubos.\nexport const recientes='+j(recientes)+'\nexport const vallados='+j(vallados)+'\nexport const bocas='+j(bocas)+'\nexport const barreras='+j(barreras)+'\n')
nuevoReg={};total=[0]*8
if '--quitar' not in sys.argv:
 for k,d in D.items():
  r={}
  for i in(0,2,3,7):
   q=[d[i][e] for e in sorted(fuera[k].get(i,()))] if i<len(d) else []
   if q or cambios[k][i]:r[i]={'puesto':cambios[k][i],'quitado':q}
  if k in nuevosBordes and [clave(o) for o in nuevosBordes[k]]!=[clave(o) for o in d[4]]:r[4]={'puesto':nuevosBordes[k],'quitado':d[4]}
  if r:nuevoReg[f'{k[0]}_{k[1]}']=r
  for i,q in r.items():
   while len(d)<=i:d.append([])
   malos={clave(o) for o in q['quitado']};d[i]=[o for o in d[i] if clave(o) not in malos]+q['puesto'];total[i]+=len(q['puesto'])
escritas=0
for k,d in D.items():
 p=URB/f'{k[0]}_{k[1]}.bin';t=json.dumps(d,separators=(',',':'),ensure_ascii=False).encode()
 if gzip.decompress(p.read_bytes())!=t:p.write_bytes(gzip.compress(t,9,mtime=0));escritas+=1
if nuevoReg:REG.write_text(json.dumps(nuevoReg,separators=(',',':'),ensure_ascii=False).replace('],"','],\n"')+'\n')
elif REG.exists():REG.unlink()
print('celdas escritas',escritas,'| vías',total[0],'zonas',total[2],'árboles',total[3],'(quitados',quitados,') bordes',total[4],'cebras',total[7])
if '--comparar' in sys.argv:
 # El bordillo calculado sin la obra debe ser el que ya estaba.
 for k in nuevosBordes:
  a=sh.union_all([sh.LineString(m(r)) for r in reg.get(f'{k[0]}_{k[1]}',{}).get('4',{}).get('quitado',[])] or [sh.LineString(m(r)) for r in map(json.loads,antes[k][4])]);b=sh.union_all([sh.LineString(m(r)) for r in previos[k]])
  if not a.is_empty and not b.is_empty:print(k,'desvío del bordillo previo',round(sh.hausdorff_distance(a,b),2),'m; largo',round(a.length),round(b.length))
