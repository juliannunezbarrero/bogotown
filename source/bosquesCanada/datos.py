"""Bosques de la Cañada, Rincón y La Reserva (punto 30b): escribe dist/bosquesCanadaDatos.js y source/predios/cerramientos/bosquesCanada.json.
Las celdas del mapa sólo se leen.  uv run -q --with shapely python -I source/bosquesCanada/datos.py   (idempotente; después de celdas.py)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas'),A];D0=os.path.join(A,'..','..','dist')
from celdas import abrir
from fichas import *
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union,substring,nearest_points
from shapely.strtree import STRtree
from shapely.prepared import prep
from shapely import affinity
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
MIAS=['1_-20','1_-21','2_-20','2_-21','3_-21','3_-20'];LLENA='2_-20'
D={c:abrir(c) for c in MIAS};P={};donde={}
for c,d in D.items():
    for e in d[1]:P[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c
J=json.load(open(A+'/vias.json'));H=json.load(open(A+'/huellas.json'));internas=[(n,cm/100,LineString(p)) for n,cm,_,p in J['vias']]
vias=[(v[2],v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]
franja=lambda w,l,m=0:l.buffer(w+m,cap_style='flat' if w>5 and l.length<60 else 'round')
calzada=unary_union([franja(w,l) for _,w,l in vias]);mio=prep(unary_union([Polygon(r).buffer(.5) for r in H['lotes'].values()]))
def anillo(g,t):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);yield i,x,z,L,(X-x)/L if L else 0,(Z-z)/L if L else 0
azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
# --- Volúmenes: [número de ficha, pisos, polígono] ---
U=[];originales={}
for k,(lote,pisos,r) in enumerate(H['construcciones']):
    g=Polygon(r).buffer(0);originales[k]=g
    if k in CON_FOTO:continue
    # La huella que pisa el andén se corre lo justo.
    for _ in range(12):
        d=g.distance(calzada)
        if d>=2.8:break
        a,b=nearest_points(calzada,g);c=g.centroid;u,v=(b.x-a.x,b.y-a.y) if d>.05 else (c.x-a.x,c.y-a.y);n=math.hypot(u,v);g=affinity.translate(g,u/n*(2.9-d),v/n*(2.9-d))
    if g.distance(originales[k])>0 or g.centroid.distance(originales[k].centroid)>.05:print('corrida',k,lote,round(g.centroid.distance(originales[k].centroid),1),'m')
    if k in ESCALONES:
        (x,z),t=ESCALONES[k];c,s=math.cos(t),math.sin(t);resto=g
        for s0,s1,d0,d1,n in CORTES:
            q=Polygon([(x+c*a+s*b,z+s*a-c*b) for a,b in((s0,d0),(s1,d0),(s1,d1),(s0,d1))]);h=resto.intersection(q);resto=resto.difference(q)
            U+=[[k,n,p] for p in getattr(h,'geoms',[h]) if p.geom_type=='Polygon' and p.area>12]
    else:U.append([k,pisos,g])
mios=[i for i,g in P.items() if any(g.intersection(q).area>.3*min(g.area,q.area) for k,q in originales.items() if k not in CON_FOTO)]
todos=[q[2] for q in U]+[P[i] for i in P if i not in mios];pis=[q[1] for q in U]+[99]*len(todos);arbol=STRtree(todos)
def fachadas(r,yo):
    """Por lado: 0 pegado a otro volumen, 1 interior, 2 mira a una vía a menos de 40 m, 10 + antejardín si da a la calle."""
    f=[]
    for i,x,z,L,u,v in lados(r):
        if L<.8:f.append(0);continue
        q=[Point(x+u*L*t+v*.5,z+v*L*t-u*.5) for t in(.2,.5,.8)]
        if sum(any(j!=yo and todos[j].contains(p) for j in arbol.query(p)) for p in q)>1:f.append(0);continue
        if L<1.6:f.append(1);continue
        rayo=LineString([(x+u*L/2+v*.3,z+v*L/2-u*.3),(x+u*L/2+v*40,z+v*L/2-u*40)]);choca=[rayo.project(Point(rayo.intersection(todos[j]).representative_point())) for j in arbol.query(rayo) if j!=yo and rayo.intersects(todos[j])]
        via=rayo.intersection(calzada);d=min([99]+[rayo.project(Point(c)) for g in (getattr(via,'geoms',[via]) if not via.is_empty else []) for c in g.coords])+.3
        f.append(1 if d>min([99]+choca) else R(10+min(9,max(0,d-2.75))) if d<11 else 2 if d<40 else 1)
    return f
E={};resumen={}
for j,(k,pisos,g) in enumerate(U):
    if k in BAJOS:fam,op=BAJOS[k]
    elif k in TONOS:fam,op='apto',TONOS[k]
    elif k<14:fam,op='apto',{**BLOQUES[k%3],**({'c':'#ad5840'} if k in ROJOS else {})}
    else:fam,op='apto',TORRE
    op=dict(op);c=g.representative_point();o=originales[k].centroid;casa=celda(o.x,o.y);r=anillo(g,.7 if pisos>10 else .5)
    cod=fachadas(r,j)
    # Las partes de un edificio escalonado comparten la cota del primer piso.
    if k in ESCALONES:q=originales[k].centroid;op['q']=[R(q.x),R(q.y)]
    E.setdefault(casa,[]).append([fam,op,pisos,[R(v) for p in r for v in p],cod]);resumen[fam]=resumen.get(fam,0)+1
# --- Islas de las porterías: una sola losa que sigue el suelo, con su bordillo ---
from shapely import constrained_delaunay_triangles as triangular
def triangulos(g,paso):
    """Triángulos de un polígono, cortado antes en cuadros de `paso` metros; los de adentro miran hacia arriba."""
    r=[];x0,z0,x1,z1=g.bounds
    for i in range(int((x1-x0)/paso)+1):
        for j in range(int((z1-z0)/paso)+1):
            h=g.intersection(box(x0+paso*i,z0+paso*j,x0+paso*(i+1),z0+paso*(j+1)))
            for p in getattr(h,'geoms',[h]):
                if p.geom_type!='Polygon' or p.area<.002:continue
                for t in triangular(p).geoms:
                    v=list(t.exterior.coords)[:3];a=(v[1][0]-v[0][0])*(v[2][1]-v[0][1])-(v[1][1]-v[0][1])*(v[2][0]-v[0][0]);r+=[R(w) for q_ in (v if a<0 else v[::-1]) for w in q_]
    return r
islas={}
for q in [Polygon(r) for g in getattr(calzada,'geoms',[calzada]) for r in g.interiors]:
    c=q.centroid
    if q.area>240 or not(350<c.x<400 and -5480<c.y<-5250):continue
    q=q.simplify(.04);losa=q.buffer(-.2,join_style='mitre');anillo_=[R(v) for p in anillo(Polygon(LineString(q.exterior.coords).segmentize(2)),0) for v in p]
    # Losa en cuadros de dos metros, para que no se despegue del suelo; canto; y faldón de asfalto por debajo de la calzada, que en las puntas no llega.
    partes=[triangulos(losa,2),triangulos(q.difference(losa),2),triangulos(q.buffer(1.2,join_style='mitre',mitre_limit=2).difference(q),4)]
    islas.setdefault(celda(c.x,c.y),[]).append([*partes,anillo_]);print('isla',round(q.area),'m²',celda(c.x,c.y),[len(t)//6 for t in partes],'triángulos')
# --- Berma: el pasto sube hasta el respaldo del andén, que en la ladera quedaba con el canto al aire ---
atras=unary_union([franja(w,l) for _,w,l in internas]).buffer(2.5,join_style='mitre',mitre_limit=1.6).boundary.difference(calzada.buffer(2.45));bermas={}
from shapely.ops import linemerge
atras=linemerge(atras) if atras.geom_type=='MultiLineString' else atras
for l in getattr(atras,'geoms',[atras]):
    if l.length<1:continue
    r=l.simplify(.05).segmentize(3).coords
    for a,b in zip(r,r[1:]):
        L=math.dist(a,b)
        if L<.15:continue
        u,v=(b[0]-a[0])/L,(b[1]-a[1])/L;m=((a[0]+b[0])/2,(a[1]+b[1])/2)
        if calzada.distance(Point(m[0]+v*.4,m[1]-u*.4))<calzada.distance(Point(m[0]-v*.4,m[1]+u*.4)):a,b,u,v=b,a,-u,-v
        bermas.setdefault(celda(*m),[]).append([R(w) for w in(*a,*b,v,-u)])
# Relleno: donde el bordillo gira cerrado, las losas del mapa se abren en abanico y dejaban ver el pasto entre una y otra.
relleno={}
for x,z,r in GIROS:
    g=calzada.buffer(3.05,join_style='mitre',mitre_limit=1.6).difference(calzada.buffer(.05)).intersection(Point(x,z).buffer(r));t=triangulos(g,2);relleno.setdefault(celda(x,z),[]).extend(t)
# Y asfalto donde la calzada termina o gira: el mapa dibuja cada tramo recto y la punta redonda del bordillo quedaba en pasto.
asfalto={}
hueco=unary_union([franja(w,l) for _,w,l in internas]).difference(unary_union([l.buffer(w,cap_style='flat',join_style='mitre') for _,w,l in vias]))
for g in getattr(hueco,'geoms',[hueco]):
    if g.area>.08:c=g.centroid;asfalto.setdefault(celda(c.x,c.y),[]).extend(triangulos(g.buffer(.25,join_style='mitre'),3))
print('asfalto',{c:len(t)//6 for c,t in asfalto.items()})
print('relleno',{c:len(t)//6 for c,t in relleno.items()})
print('berma',{c:len(x) for c,x in bermas.items()})
# --- Porterías ---
casas=unary_union(todos);puertas=unary_union([Point(p[:2]).buffer(9) for p in(PORTERIA_142,PORTERIA_RESERVA)])
# --- Faroles de la vía principal y bosque. En 2_-20 no va nada: esa celda ya está en su tope ---
viejos=[(x[0]/10,x[1]/10) for d in D.values() for x in d[3]];T={};F={};puestos=[];faroles=[];k=0
malo=prep(unary_union([casas.buffer(2.4),calzada.buffer(.9),puertas]))
for nombre,w,l in internas:
    for s in range(6,int(l.length)-4,9):
        a,b=l.interpolate(s),l.interpolate(s+.6);n=a.distance(b);u,v=(b.x-a.x)/n,(b.y-a.y)/n
        for lado in(-1,1):
            k+=1;x,z=a.x-v*lado*(w+1.05),a.y+u*lado*(w+1.05);c=celda(x,z)
            if c in('2_-21','3_-21') and not malo.contains(Point(x,z)) and all(math.dist((x,z),q)>30 for q in faroles):faroles.append((x,z));F.setdefault(c,[]).append([R(x),R(z)]);puestos.append((x,z))
ALTOS=[(4,2,20,26.5),(7,14,17.5,23),(7,13,16.5,21),(5,4,13.5,18)];META={'2_-21':28,'3_-21':9}
aire=prep(unary_union([casas.buffer(4.5),calzada.buffer(3.6),puertas,Point(JARDIN[:2]).buffer(15)]))
for c,meta in META.items():
    i,j=map(int,c.split('_'));n=t=0
    while n<meta and t<9000:
        t+=1;x,z=i*256-128+256*azar(t,i+.3),j*256-243+256*azar(t,j+.7);p=Point(x,z)
        if aire.contains(p) or not mio.contains(p) or any(abs(x-a)<5 and abs(z-b)<5 and math.dist((x,z),(a,b))<4.4 for a,b in viejos+puestos):continue
        q=ALTOS[int(azar(t,9)**1.3*4)];puestos.append((x,z));n+=1;T.setdefault(c,[]).append([R(x),R(z),R(q[2]+(q[3]-q[2])*azar(t,11)),q[0],q[1],'ladera'])
    print(c,'árboles de bosque',n,'sobre',len(D[c][3]))
# --- Borde de la Séptima, arrimado al andén del juego ---
sept=unary_union([franja(w,l,2.95) for n,w,l in vias if l.distance(Point(372,-5380))<160]);sept=max(getattr(sept,'geoms',[sept]),key=lambda g:g.area);orillas=[LineString(r.coords) for r in(sept.exterior,*sept.interiors)]
def orilla(p,q):
    a,b=Point(p),Point(q);o=min(orillas,key=lambda l:l.distance(a)+l.distance(b));i,j=o.project(a),o.project(b);l=substring(o,min(i,j),max(i,j))
    if l.length>o.length/2:l=substring(o,max(i,j),o.length);l=LineString(list(l.coords)+list(substring(o,0,min(i,j)).coords)[1:])
    if Point(l.coords[0]).distance(a)>Point(l.coords[-1]).distance(a):l=LineString(l.coords[::-1])
    return [[R(x),R(z)] for x,z in l.simplify(.12).coords]
piedra=dict(tipo='reja-zocalo',color='#1b1d1e',zocalo=PIEDRA,piedra=True);gris=dict(tipo='reja-zocalo',alto=2.1,color='#8b9094',zocalo='#b9b5aa',altoZocalo=.35)
tramos=[dict(nombre='Séptima, del lindero de Montearroyo a la Calle 142: muro de piedra y reja negra',**piedra,alto=2.7,altoZocalo=1.35,puntos=orilla((354.5,-5238.5),(392,-5308))),
 dict(nombre='Rincón de la Cañada, esquina de la Séptima con 142: piedra y reja negra',**piedra,alto=2.2,altoZocalo=.85,puntos=orilla((370,-5378),(385.5,-5335))),
 dict(nombre='La Reserva, Séptima al sur de la portería: reja gris',**gris,puntos=orilla((370,-5381),(391,-5447))),
 dict(nombre='La Reserva, Séptima al norte de la portería: reja gris',**gris,puntos=orilla((377.5,-5474),(371,-5517)))]
for t in tramos:print(t['nombre'],round(LineString(t['puntos']).length),'m',t['puntos'][0],t['puntos'][-1])
f=A+'/../predios/cerramientos/bosquesCanada.json'
d={'predio':'Bosques de la Cañada, Rincón de la Cañada y La Reserva, borde de la Avenida Séptima','fuente':'Linderos: lotes 008536090002, 090006 y 012001 de Catastro Distrital (IDECA, CC BY 4.0). Muro de piedra, reja negra y reja gris: fotos de calle de la Séptima, 142 a 145, feb-2025.','dentro':[420,-5400],'tramos':tramos}
open(f,'w').write('{'+',\n'.join(f'{json.dumps(k,ensure_ascii=False)}:'+(('[\n'+',\n'.join(json.dumps(t,ensure_ascii=False) for t in v)+']') if k=='tramos' else json.dumps(v,ensure_ascii=False)) for k,v in d.items())+'}\n')
# Seto alto detrás del muro de la entrada (la misma foto), un metro adentro.
S={};l=LineString(tramos[0]['puntos']);g=l.parallel_offset(1,'left' if Point(l.parallel_offset(1,'left').centroid).distance(calzada)>l.centroid.distance(calzada) else 'right');g=g if g.geom_type=='LineString' else max(g.geoms,key=lambda q:q.length)
n=8;m=g.length;tabu=prep(calzada.buffer(2.7))
for i in range(n):
    a,b=g.interpolate(m*(.42+.55*i/n)),g.interpolate(m*(.42+.55*(i+1)/n));c=celda((a.x+b.x)/2,(a.y+b.y)/2)
    if c!=LLENA and not tabu.intersects(LineString([a,b]).buffer(.5)):S.setdefault(c,[]).append([R(a.x),R(a.y),R(b.x),R(b.y),1,2])
# Jardín en media luna entre los dos edificios de arriba del Rincón: setos en arcos concéntricos (aérea).
x,z,radios,a0,a1=JARDIN;edif=prep(casas.buffer(.6))
for r,h in radios:
    n=max(4,round(r*math.radians(a1-a0)/3.4));q=[(x+r*math.cos(math.radians(a0+(a1-a0)*i/n)),z+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
    for a,b in zip(q,q[1:]):
        if not tabu.intersects(LineString([a,b])) and not edif.intersects(LineString([a,b])):S.setdefault(celda((a[0]+b[0])/2,(a[1]+b[1])/2),[]).append([R(v) for v in(*a,*b,.8,h)])
Q={}
for i in mios:Q.setdefault(donde[i],[]).append(i)
porcelda=lambda l:(lambda o:[o.setdefault(celda(*q[:2]),[]).append(q) for q in l] and o)({})
J_=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(D0,'bosquesCanadaDatos.js')
open(f,'w').write(f"""// Lo escribe source/bosquesCanada/datos.py: no editar a mano.
// celda -> [familia, opciones, pisos, contorno, lado -> 0 pegado, 1 interior, 2 mira a una vía, 10 + antejardín si da a la calle]
export const edificios={J_(dict(sorted(E.items())))}
export const reemplazos={J_({c:sorted(v) for c,v in sorted(Q.items())})}
export const arboles={J_(T)}
export const faroles={J_(F)}
export const setos={J_(S)}
export const talanqueras={J_(porcelda([list(q) for q in TALANQUERAS]))}
// Porterías: x, z, giro, frente, fondo.
export const porterias={J_(dict(calle142=PORTERIA_142,reserva=PORTERIA_RESERVA))}
// Islas de las porterías: triángulos de la losa, del canto y del faldón de asfalto, y la orilla; todo en x, z.
export const islas={J_(islas)}
// Berma: dos puntos del respaldo del andén y hacia dónde baja.
export const bermas={J_(bermas)}
export const relleno={J_(relleno)}
export const asfalto={J_(asfalto)}
export const pasto={J_({c:0x688967 for c in('2_-20','2_-21','3_-21')})}
""")
print(resumen,{c:len(v) for c,v in E.items()},'faroles',{c:len(v) for c,v in F.items()},'setos',{c:len(v) for c,v in S.items()},'predios',Q)
print('sin ficha adentro:',[(i,donde[i]) for i in P if i not in mios and mio.contains(P[i].centroid)])
