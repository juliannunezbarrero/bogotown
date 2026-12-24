"""Abre las calzadas paralelas al metro para que las pilas queden en el separador, y agrega las que faltan.

  uv run -q --with shapely python source/metro/vias_pilas.py     idempotente; va después de vias_celdas.py

OSM dibuja las dos calzadas de la 26 Sur, la 8 Sur y la Calle 1 corridas de 1,5 a 3 m respecto al eje oficial del metro:
el separador, que mide 2 o 3 m, no caía bajo el viaducto y la pila quedaba en el carril interior. Aquí cada calzada
paralela se aparta hasta dejar libre el eje, con el mismo ancho y con empalmes suaves; las calles que llegan a ella
se mueven con su nudo. Donde la calzada cruza el eje en diagonal se le da un cruce más corto y la pila la esquiva
dist/metro.js con dist/metroCalzadas.js, que también escribe este guion.
"""
import gzip,json,math,sys
from collections import defaultdict
from pathlib import Path
import shapely,shapely.geometry as sh
from shapely.ops import linemerge,unary_union,substring
AQUI=Path(__file__).resolve().parent;D=AQUI.parents[1]/'dist'
def datos(nombre):
    t=(D/'metroDatos.js').read_text();return json.JSONDecoder().raw_decode(t[t.index('[',t.index('export const '+nombre)):])[0]
eje=sh.LineString(datos('ejeSurMetro')+datos('ejeMetro'))
TRAMOS=[(3760,4330),(5330,5570),(7540,7790),(8060,8960),(11690,12000),(12600,14760)]
LIBRE=1.75      # medio separador: la base de la pila (1,14 m) y 60 cm
CRUCE=.25       # inclinación con la que cruza el eje una calzada que venía más tendida
RAMPA=40        # entrada y salida de cada tramo
# Donde un predio aprieta de un lado, el separador se corre hacia el otro: [desde, hasta, metros].
CENTRO=[(14388,14470,-1.2)]
# La calzada norte de la 8 Sur va 5,2 m más cerca del eje que en OSM: donde OSM la pone, pisa tres predios.
ACERCAR={'1299531745':(12620,13075,5.2)}
leer=lambda f:json.loads(gzip.decompress(f.read_bytes()))
def ruta(i,j):
    for s in('','norte/','urbana/'):
        f=D/f'ciudad/{s}{i}_{j}.bin'
        if f.exists():return f
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
caja=lambda i,j:sh.box(i*256-128,j*256-243,i*256+128,j*256+13)
zona=unary_union([substring(eje,a,b).buffer(60) for a,b in TRAMOS])
celdas={}
a,b,c,d=zona.bounds
for i in range(celda(a,b)[0]-1,celda(c,d)[0]+2):
    for j in range(celda(a,b)[1]-1,celda(c,d)[1]+2):
        if zona.intersects(caja(i,j)) and ruta(i,j):celdas[i,j]=leer(ruta(i,j))
antes={k:json.dumps(d) for k,d in celdas.items()}
nivel=lambda v:any(v[5:7])
m=lambda p:[(x/10,z/10) for x,z in p]
def dm(p):
    r=[]
    for x,z in p:
        q=[round(x*10),round(z*10)]
        if not r or q!=r[-1]:r.append(q)
    return r
partes=lambda g:[g] if g.geom_type=='LineString' else [q for h in getattr(g,'geoms',()) for q in partes(h)]
asfalto=lambda:unary_union([sh.LineString(m(v[3])).buffer(v[0]/100,quad_segs=3) for d in celdas.values() for v in d[0] if len(v[3])>1 and not nivel(v)])
viejo=asfalto()
def lateral(x,z):
    s=eje.project(sh.Point(x,z));p=eje.interpolate(max(0,s-1));q=eje.interpolate(min(eje.length,s+1));l=p.distance(q);u,v=(q.x-p.x)/l,(q.y-p.y)/l;c=eje.interpolate(s)
    return s,(x-c.x)*-v+(z-c.y)*u,-v,u,u,v
# --- 1. Calzadas que faltan, con un nudo en cada calle que cruzan
plan=json.loads((AQUI/'calzadas_osm.json').read_text())['calzadas'];nuevas=0
def curva(s,a,b,v):
    t=max(0,min(1,(s-a)/RAMPA,(b-s)/RAMPA));return v*t*t*(3-2*t)
for osm,nombre,clase,w,p in plan:
    if osm in ACERCAR:
        q=[]
        for c in sh.LineString(p).segmentize(12).coords:
            s,_,nx,nz,*_r=lateral(*c);e=curva(s,*ACERCAR[osm]);q.append((c[0]+nx*e,c[1]+nz*e))
        p=q
    l=sh.LineString(p);ya=[sh.LineString(m(v[3])) for d in celdas.values() for v in d[0] if v[2]==nombre and v[0]==w and v[4]==1 and len(v[3])>1]
    # Ya puesta en una pasada anterior: su línea, corrida o no, sigue a menos de 6 m en el mismo sentido.
    q=l.interpolate(.5,normalized=True);t=l.interpolate(l.length/2+3)
    def misma(g):
        e=g.project(q)
        if g.distance(q)>6:return False
        u=g.interpolate(max(0,e-3));o=g.interpolate(min(g.length,e+3));return (o.x-u.x)*(t.x-q.x)+(o.y-u.y)*(t.y-q.y)>0
    if any(misma(g) for g in ya):continue
    nudos={0.,l.length}
    for d in celdas.values():
        for v in d[0]:
            g=sh.LineString(m(v[3]))
            if nivel(v) or not g.intersects(l):continue
            for x in getattr(g.intersection(l),'geoms',[g.intersection(l)]):
                if x.geom_type!='Point':continue
                nudos.add(l.project(x))
                e=[round(x.x*10),round(x.y*10)];k=min(range(1,len(v[3])),key=lambda k:sh.LineString(m(v[3][k-1:k+1])).distance(x))
                if e not in v[3]:v[3].insert(k,e)
    puntos=sorted({*nudos,*[l.project(sh.Point(c)) for c in l.coords]});linea=sh.LineString([l.interpolate(s) for s in puntos])
    # Las puntas se amarran al vértice de la calle a la que llegan.
    cs=[list(c) for c in linea.coords];todos=[c for d in celdas.values() for v in d[0] for c in m(v[3])]
    for k in(0,-1):
        c=min(todos,key=lambda c:math.dist(c,cs[k]))
        if math.dist(c,cs[k])<2.5:cs[k]=list(c)
    linea=sh.LineString(cs)
    for k,d in celdas.items():
        for g in partes(linea.intersection(caja(*k))):
            if g.length>.3:d[0].append([w,clase,nombre,dm(g.coords),1])
    nuevas+=1
# --- 2. Perfil de cada calzada paralela
entrada=lambda s:max([0]+[min(1,(s-a)/RAMPA,(b-s)/RAMPA) for a,b in TRAMOS if a<s<b])
grupos=defaultdict(list)
for k,d in celdas.items():
    for v in d[0]:
        if nivel(v) or len(v[3])<2:continue
        g=sh.LineString(m(v[3]));f=g.interpolate(.5,normalized=True)
        if g.distance(eje)>LIBRE+v[0]/100+4 or not zona.contains(f):continue
        n=max(2,int(g.length/6));bien=0
        for i in range(n):
            p,q=g.interpolate(i/n,normalized=True),g.interpolate((i+1)/n,normalized=True);*_,u,w=lateral(p.x,p.y);l=p.distance(q) or 1
            bien+=abs((q.x-p.x)*u+(q.y-p.y)*w)/l>.8
        if bien/n>.6:grupos[v[0]].append(g)
largas=[]
for w,gs in grupos.items():
    u=linemerge(gs);largas+=[(g,w/100) for g in partes(u)]
perfiles=[]
for g,w in largas:
    L=LIBRE+w;n=max(2,math.ceil(g.length/3));P=[g.interpolate(i/n,normalized=True) for i in range(n+1)];Q=[lateral(p.x,p.y) for p in P]
    Q=[(s,l-sum(curva(s,*c) for c in CENTRO),*r) for s,l,*r in Q]
    ceros=[Q[i-1][0]+(Q[i][0]-Q[i-1][0])*Q[i-1][1]/(Q[i-1][1]-Q[i][1]) for i in range(1,n+1) if Q[i-1][1]*Q[i][1]<0]
    # Una punta que llega cerca del eje viene de cruzarlo, o de una esquina: se abre desde donde está.
    for k,o in((0,1),(-1,-2)):
        s,l=Q[k][:2]
        if abs(l)<L-.2:ceros.append(s-math.copysign(abs(l)/CRUCE,Q[o][0]-s))
    dif=[]
    for s,l,*_ in Q:
        tope=min([L]+[CRUCE*abs(s-c) for c in ceros]);dif.append((math.copysign(max(abs(l),tope),l)-l)*entrada(s))
    # En el empalme y en el cruce el suavizado deja hasta un metro menos: eso ya está bien.
    if all(abs(x)<(1.1 if any(abs(q[0]-c)<L/CRUCE+16 for c in ceros) or entrada(q[0])<1 else .2) for x,q in zip(dif,Q)):continue
    r=max(1,round(12/(g.length/n)));suave=[sum(dif[max(0,i-r):i+r+1])/len(dif[max(0,i-r):i+r+1]) for i in range(n+1)]
    # El promedio no puede quitarle espacio a la pila donde la calzada va paralela.
    suave=[x if ceros and min(abs(Q[i][0]-c) for c in ceros)<L/CRUCE+12 else max((x,dif[i]),key=abs) for i,x in enumerate(suave)]
    perfiles.append((g,w,suave))
    if '-v' in sys.argv:k=max(range(n+1),key=lambda i:abs(suave[i]));print('  ',round(w,2),'de',round(Q[0][0]),round(Q[0][1],1),'a',round(Q[-1][0]),round(Q[-1][1],1),'máx',round(suave[k],2),'en',round(Q[k][0]),round(Q[k][1],1),'cruces',[round(c) for c in ceros])
def correr(x,z,propio=False):
    """Desplazamiento del nudo que esté sobre una calzada que se corre."""
    p=sh.Point(x,z)
    for g,w,f in perfiles:
        if g.distance(p)<.3:
            t=g.project(p)/g.length*(len(f)-1);i=min(len(f)-2,int(t));e=f[i]+(f[i+1]-f[i])*(t-i);_,_,nx,nz,*_ =lateral(x,z);return x+nx*e,z+nz*e
    return None
movidas=0
for k,d in celdas.items():
    for v in d[0]:
        if nivel(v) or len(v[3])<2:continue
        g=sh.LineString(m(v[3]))
        if not any(g.distance(h)<.3 for h,*_ in perfiles):continue
        propia=any(all(h.distance(sh.Point(c))<.3 for c in g.coords) and h.distance(g.interpolate(.5,normalized=True))<.3 for h,*_ in perfiles)
        cs=list(g.coords)
        if propia:
            ss=sorted({round(g.project(sh.Point(c)),2) for c in cs}|{round(g.length*i/max(1,math.ceil(g.length/9)),2) for i in range(math.ceil(g.length/9)+1)})
            fijos=[(g.project(sh.Point(c)),c) for c in cs];cs=[]
            for s in ss:
                c=next((c for t,c in fijos if abs(t-s)<.02),None)
                if c is None:
                    if any(abs(t-s)<3 for t,_ in fijos):continue
                    c=g.interpolate(s).coords[0]
                cs.append(c)
        r=dm([correr(*c) or c for c in cs])
        if r!=v[3] and any(math.dist(a,b)>1 for a,b in zip(dm([correr(*c) or c for c in g.coords]),v[3])):v[3]=r;movidas+=1
# --- 3. Bordillos y árboles donde cambió el asfalto
if movidas or nuevas:
    nuevo=asfalto();cambio=nuevo.symmetric_difference(viejo).buffer(-.05).buffer(1.2)
    for k,d in celdas.items():
        c=caja(*k)
        if not cambio.intersects(c):continue
        quedan=[]
        for p in d[4]:
            g=sh.LineString(m(p)) if len(p)>1 else None
            if g is None or not g.intersects(cambio):quedan.append(p);continue
            quedan+=[dm(q.coords) for q in partes(g.difference(cambio)) if q.length>.4]
        d[4]=quedan+[dm(q.coords) for q in partes(nuevo.boundary.intersection(cambio).intersection(c)) if q.length>.4]
        tala=nuevo.intersection(cambio).buffer(.5);d[3]=[a for a in d[3] if not tala.contains(sh.Point(a[0]/10,a[1]/10))]
cambiadas=[k for k,d in celdas.items() if json.dumps(d)!=antes[k]]
for k in cambiadas:ruta(*k).write_bytes(gzip.compress(json.dumps(celdas[k],ensure_ascii=False,separators=(',',':')).encode(),compresslevel=9,mtime=0))
# --- 4. Todas las calzadas que pasan por debajo o al lado, para que planearPila las esquive
cerca=eje.buffer(12);salida=[]
for w in sorted({v[0] for d in celdas.values() for v in d[0]}|set()):pass
todas=defaultdict(list)
a,b,c,d=eje.bounds;faltan=[]
for i in range(celda(a,b)[0],celda(c,d)[0]+1):
    for j in range(celda(a,b)[1],celda(c,d)[1]+1):
        if not cerca.intersects(caja(i,j)) or not ruta(i,j):continue
        for v in (celdas.get((i,j)) or leer(ruta(i,j)))[0]:
            if len(v[3])<2 or nivel(v):continue
            g=sh.LineString(m(v[3])).intersection(eje.buffer(v[0]/100+4.7))
            todas[v[0]]+=[q for q in partes(g) if q.length>.3]
for w,gs in sorted(todas.items()):
    for g in partes(linemerge(gs)):salida.append([w,*[round(x,1) for c in g.simplify(.15).coords for x in c]])
salida.sort(key=lambda r:eje.project(sh.Point(r[1],r[2])))
(D/'metroCalzadas.js').write_text('// Generado por source/metro/vias_pilas.py. Calzadas a menos de 4,7 m del eje: [semiancho en cm, x, z, x, z, ...].\nexport const calzadasMetro=[\n'+',\n'.join(json.dumps(r,separators=(',',':')) for r in salida)+'\n]\n')
print(nuevas,'calzadas nuevas;',len(perfiles),'calzadas corridas, hasta',round(max([0]+[max(map(abs,f)) for *_,f in perfiles]),2),'m;',movidas,'tramos movidos;',len(cambiadas),'celdas;',len(salida),'calzadas junto al eje')
