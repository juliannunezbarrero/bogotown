"""Celdas de la vía a La Calera: calzada de Catastro, calles de San Luis, casas, quebradas, senderos y bosque.
  uv run -q --with numpy,shapely python source/laCalera/celdas.py      (idempotente; va después de terreno.py y relieve_ideca.mjs)
En las celdas que ya existían cambia el eje de esta vía por el de eje.json, quita el andén de ciudad que llevaba a los lados (la berma y la cuneta
las dibuja dist/laCalera.js) y espesa el bosque junto a la calzada. Lo que había queda en base.json: si se corre otra vez, parte de ahí.
Las celdas nuevas son las de celdas.json. Escribe también dist/urbana.js: qué celdas hay y desde qué distancia se carga cada una."""
import gzip,json,math,random,re,zlib
from pathlib import Path
import numpy as np
from shapely import STRtree
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import linemerge,unary_union
A=Path(__file__).resolve().parent;R=A.parents[1];D=R/'dist/ciudad'
C=json.loads((A/'celdas.json').read_text());NUEVAS=C['celdas'];T=json.loads(gzip.decompress((A/'entorno.json.gz').read_bytes()));E=np.array(json.loads((A/'eje.json').read_text())['eje'])
DESDE=226;URBANO=700;MEDIA=4.;MARCA='laCalera';CASAS=C['casas'];ARBOLES=C['arboles']
s=np.r_[0,np.cumsum(np.hypot(*np.diff(E[:,:2],axis=0).T))]
caja=lambda c:(lambda i,j:box(i*256-128,j*256-243,i*256+128,j*256+13))(*map(int,c.split('_')))
def ruta(c):return next((q for e in('urbana/','','norte/') if (q:=D/f'{e}{c}.bin').exists()),None)
abrir=lambda c:json.loads(gzip.decompress(ruta(c).read_bytes()))
def lineas(g):return [] if g.is_empty else [g] if g.geom_type=='LineString' else [q for p in getattr(g,'geoms',[]) for q in lineas(p)]
def dm(g):
    r=[]
    for x,z in g.coords:
        q=[round(x*10),round(z*10)]
        if not r or q!=r[-1]:r.append(q)
    return r
# --- El eje, partido por nombre de calle. Empata con el trazo viejo en DESDE.
NOMBRES=[('Transversal 5',0),('Calle 91',283),('Carrera 2',718),('Calle 102',2246),('Carrera 1',2562),('Calle 101B',2690),('Carrera 1G Este',3003),('Calle 102',3146),('Carrera 2A Este',3435),('Calle 103',3531),('Diagonal 102A',4480),('Carrera 16 Este',5170),('Calle 102B',5494),('*Calle 102B',5936),('Vía Bogotá - La Calera',6100)] # *: hacia Bogotá, un solo sentido; por el otro se pasa por el peaje
base=json.loads((A/'base.json').read_text()) if (A/'base.json').exists() else {}
todas={c for c in (f'{i}_{j}' for i in range(5,12) for j in range(-6,3)) if ruta(c)}
eje=LineString(E[s>=0][:,:2]);viejas=sorted(c for c in todas if caja(c).intersects(eje.buffer(12)))
celdas={c:abrir(c) for c in viejas}
for c,d in celdas.items():
    base.setdefault(c,{'vias':d[0],'zonas':d[2],'arboles':d[3],'bordes':d[4]})
    d[0],d[2],d[3],d[4]=[json.loads(json.dumps(base[c][k])) for k in('vias','zonas','arboles','bordes')]
(A/'base.json').write_text(json.dumps(base,separators=(',',':'),ensure_ascii=False)+'\n')
de=lambda v:LineString([(x/10,z/10) for x,z in v])
P=E[:,:2].copy();viejo=unary_union([de(v[3]) for d in celdas.values() for v in d[0] if v[2] in('Carrera 6','Transversal 5','Calle 91') and v[1]==2])
# Los primeros 40 m pasan poco a poco del trazo viejo al nuevo.
for k in np.flatnonzero((s>=DESDE-2)&(s<DESDE+40)):
    q=viejo.interpolate(viejo.project(Point(P[k])));t=max(0,(s[k]-DESDE)/40);P[k]=np.array([q.x,q.y])*(1-t)+P[k]*t
def tramo(a,b):
    # Extremos exactos: dos tramos seguidos comparten el punto.
    k=(s>a+.6)&(s<b-.6);p=np.vstack([[np.interp(a,s,P[:,0]),np.interp(a,s,P[:,1])],P[k],[np.interp(b,s,P[:,0]),np.interp(b,s,P[:,1])]])
    return LineString(p).simplify(.05)
fin=[b for _,b in NOMBRES[1:]]+[s[-1]];mios=[(n,tramo(max(a,DESDE),b)) for (n,a),b in zip(NOMBRES,fin) if b>DESDE]
# Retorno del Alto de Patios: vuelta de un solo sentido al final, para que el tráfico no se quede sin salida.
RETORNO=LineString([mios[-1][1].coords[-1]]+[tuple(p) for p in json.loads((A/'eje.json').read_text())['retorno'][1:-1]]+[mios[-1][1].coords[-1]])
mio=unary_union([l for _,l in mios]);pista=mio.buffer(MEDIA+1.6)
empalme=Point(np.interp(DESDE,s,P[:,0]),np.interp(DESDE,s,P[:,1]))
calle=tramo(DESDE,URBANO);otra=unary_union([de(v[3]).buffer(v[0]/100+.1) for c in viejas for v in base[c]['vias'] if de(v[3]).distance(calle)>3 or not re.match(r'(Transversal 5|Calle 91|Carrera 2)$',v[2])])
calle=unary_union([tramo(DESDE,URBANO).parallel_offset(MEDIA,g) for g in('left','right')]).difference(otra)
# Donde llega una calle, el eje lleva un vértice: sin él la red de tráfico no las une.
SENTIDO=False
empates=[]
def Q(a,o):
    k=min(len(P)-2,int(np.searchsorted(s,a))-1);t=P[k+1]-P[k];t=t/np.hypot(*t);p=P[k]+t*(a-s[k]);return (p[0]-t[1]*o,p[1]+t[0]*o)
# Plaza del peaje: cinco carriles a la derecha del que sube, como en dist/laCaleraSitios.js.
CARRILES=[LineString([Q(5936,0)]+[Q(5936+48*f,o*f*f*(3-2*f)) for f in(.25,.5,.75)]+[Q(a,o) for a in range(5984,6057,12)]+[Q(6100-44*f,o*f*f*(3-2*f)) for f in(.75,.5,.25)]+[Q(6100,0)]) for o in(6.6,10.4,14.2,18,21.8)]
PLAZA=Polygon([Q(5944,3.9),Q(5958,8),Q(5972,16),Q(5984,24.6)]+[Q(a,24.6) for a in range(5996,6057,12)]+[Q(6070,16),Q(6084,8),Q(6097,3.9)]+[Q(a,3.9) for a in range(6084,5944,-20)])
# Orilla del segundo mirador: el piso lo dibuja el módulo, en piezas de 2 m; una zona entera quedaba bajo el pasto.
MIRADOR=[Polygon([Q(a,-3.9),Q(a+3,f+.4)]+[Q(a+(b-a)*k/4,f) for k in(1,2,3)]+[Q(b-3,f+.4),Q(b,-3.9)]+[Q(a+(b-a)*k/4,-3.9) for k in(3,2,1)]) for a,b,f in((3479,3493,-12),)]
def empatar(x,z,r):
    x,z=float(x),float(z);p=Point(x,z);d=mio.distance(p)
    if d>r:return None
    q=mio.interpolate(mio.project(p)) if mio.geom_type=='LineString' else min((l.interpolate(l.project(p)) for _,l in mios),key=p.distance);q=(round(q.x,1),round(q.y,1));empates.append(q);return q
def con_vertices(l):
    L_=l.length;mias=[(l.project(Point(q)),q) for q in dict.fromkeys(empates) if l.distance(Point(q))<.2];mias=[k for k in mias if .06<k[0]<L_-.06]
    c=[(l.project(Point(p)),tuple(p)) for p in l.coords[1:-1]];c=[k for k in c if all(abs(k[0]-m[0])>.8 for m in mias)]
    return LineString([l.coords[0]]+[p for _,p in sorted(c+mias)]+[l.coords[-1]])
def anillo(g):
    # El juego sólo dibuja la cara de arriba: el anillo va siempre en el mismo sentido.
    p=dm(LineString(g.exterior.coords))[:-1];return p if (sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1]))>0)==SENTIDO else p[::-1]
def recortar(l,c):return [q for q in lineas(l.intersection(caja(c))) if q.length>.3]
azar=lambda c:random.Random(zlib.crc32(c.encode()))
def con_bordillo(d,c):
    """Franjas de antejardín que siguen a 2,68 m de su bordillo: las de los bordillos rehechos se quitan."""
    i,j=map(int,c.split('_'));T=[(a[0]/10,a[1]/10,(b[0]-a[0])/10,(b[1]-a[1])/10) for r in d[4] for a,b in zip(r,r[1:]) if a!=b]
    def en(x,z,t):
        p,q,u,v=t;l=math.hypot(u,v);k=((x-p)*u+(z-q)*v)/l
        return -.01<=k<=l+.01 and abs(((z-q)*u-(x-p)*v)/l-2.68)<=.009
    return [f for f in d[8] if any(en(i*256+f[0]*.01,j*256-115+f[1]*.01,t) and en(i*256+(f[0]+f[2])*.01,j*256-115+(f[1]+f[3])*.01,t) for t in T)]
# Dos cuerpos del mismo lote pueden empezar en la misma esquina: el segundo lleva otro número.
dados=set()
def numero(c):
    n=zlib.crc32(c.encode())
    while n in dados:c+='b';n=zlib.crc32(c.encode())
    dados.add(n);return n
for c,d in celdas.items():
    v2=[]
    for v in d[0]:
        l=de(v[3])
        if v[1]==2 and re.match(r'(Transversal 5|Calle 91|Carrera 2|Calle 102|Carrera 1|Calle 101B|Carrera 1G Este|Carrera 2A Este)$',v[2]):
            # Se queda sólo lo que va antes del empalme.
            for q in lineas(l.difference(mio.buffer(9))):
                if q.length>1:v2.append([*v[:3],dm(q),*v[4:]])
            continue
        for e in(0,-1):
            g=empatar(v[3][e][0]/10,v[3][e][1]/10,5)
            if g:v[3][e]=[round(g[0]*10),round(g[1]*10)]
        v2.append(v)
    # Lo de antes del empalme llega justo hasta él.
    d[0]=v2
    for v in d[0]:
        if v[1]==2 and v[2] in('Transversal 5','Carrera 6'):
            for e in(0,-1):
                if math.dist((v[3][e][0]/10,v[3][e][1]/10),(empalme.x,empalme.y))<13:
                    g=[round(empalme.x*10),round(empalme.y*10)];v[3].insert(0,g) if e==0 else v[3].append(g)
    # Sin andén de ciudad en esta vía; el de las calles que llegan se corta en la berma.
    libre=mio.buffer(8.2);b=[]
    for r in d[4]:
        l=de(r);b+=[dm(q) for q in lineas(l.difference(libre)) if q.length>1.5] if l.intersects(libre) else [r]
    # El andén que le quedaba a esta vía, más arriba en el talud, salía como una losa en el aire: sólo queda el que tiene otra calle al lado.
    resto=[de(v[3]).buffer(v[0]/100+1.2) for v in d[0] if v[2]!='Vía local'];franja=mio.buffer(30);b=[q for r in b for q in ([r] if not de(r).intersects(franja) else [dm(k) for g in (de(r).difference(franja),de(r).intersection(franja).intersection(unary_union(resto) if resto else Point(0,0))) for k in lineas(linemerge(g) if g.geom_type=='MultiLineString' else g) if k.length>1.5])]
    # De la Transversal 5 a la Carrera 2 es calle: su andén va pegado a la calzada real.
    for q in recortar(calle,c):b+=[dm(q)]
    d[4]=b
    if len(d)>8:d[8]=con_bordillo(d,c)
# --- Celdas nuevas.
nuevas={c:[[],[],[],[],[],[]] for c in NUEVAS};zona=unary_union([caja(c) for c in NUEVAS])
calles=[]
for i,w,cl,n,p in T['vias']:
    l=LineString(p)
    # Al oriente del retorno el suelo sube a buscar la malla lejana (terreno.py): ahí no van calles.
    l=l.intersection(box(0,-9e3,E[-1,0]+4,9e3));l=max(lineas(l),key=lambda q:q.length,default=LineString())
    if l.length<2:continue
    # Nada de tramos que se montan sobre la vía principal: llegan hasta su eje y ahí paran.
    l=l.difference(PLAZA.buffer(1))
    q=l.difference(mio.buffer(3.2)) if l.distance(mio)<3.2 else l
    for t in lineas(q):
        if t.length<4:continue
        t=list(t.coords)
        for e in(0,-1):
            x=Point(t[e]);o=mio.distance(x)
            if o<3.6:t[e]=empatar(x.x,x.y,3.6)
        calles.append((n,w,cl,LineString(t)))
mios=[(n,con_vertices(l)) for n,l in mios]
for c,d in celdas.items():
    for n,l in mios:
        for q in recortar(l,c):d[0].append([MEDIA*100,2,n,dm(q),0])
for c,d in nuevas.items():
    for q in recortar(RETORNO,c):d[0].append([300,1,'Retorno Alto de Patios',dm(q),1])
    for n,l in mios:
        for q in recortar(l,c):d[0].append([MEDIA*100,2,n.strip('*'),dm(q)[::-1] if n[0]=='*' else dm(q),int(n[0]=='*')])
    for l in CARRILES:d[0]+=[[150,1,'Calle 102B',dm(q),1] for q in recortar(l,c)]
    d[2]+=[[5,anillo(g),'asfalto'] for g in [PLAZA.intersection(caja(c))] if g.geom_type=='Polygon' and g.area>1]
    for n,w,cl,l in calles:d[0]+=[[w,cl,n,dm(q),0] for q in recortar(l,c)]
    for i,p in T['agua']:
        # La quebrada pasa por debajo de la calzada, en alcantarilla.
        d[2]+=[[9,dm(q)] for q in recortar(LineString(p).difference(mio.buffer(7.5)),c) if q.length>3]
    for i,h,p in T['sendas']:d[2]+=[[6,dm(q)] for q in recortar(LineString(p).difference(mio.buffer(5)),c) if q.length>3]
PASO=unary_union([LineString([(3925.5,-1184.1),(3937.7,-1187.5),(3931,-1223.1),(3928.3,-1237.7)]).buffer(2.2)]);RESERVA=unary_union([PLAZA.buffer(1.5),PASO]+[m.buffer(.5) for m in MIRADOR])
losas=RESERVA.union(RETORNO.buffer(4.5)).union(unary_union([l.buffer(w/100+.5) for _,w,_,l in calles]).union(mio.buffer(MEDIA+1.3)));arbolv=[l for *_,l in calles]+[l for _,l in mios]+[RETORNO];indice=STRtree(arbolv)
puestas=[];quitadas=0
for lote,pisos,r in sorted(T['casas'],key=lambda q:Polygon(q[2]).distance(mio)):
    q=Polygon(r).buffer(0)
    if q.intersects(losas):q=q.difference(losas)
    if q.geom_type!='Polygon':q=max(getattr(q,'geoms',[q]),key=lambda g:g.area)
    q=q.simplify(.3) if not q.is_empty else q
    if q.is_empty or q.area<18 or len(q.exterior.coords)>14:quitadas+=1;continue
    m=q.representative_point();c=f'{math.floor((m.x+128)/256)}_{math.floor((m.y+243)/256)}'
    if c not in nuevas or not caja(c).buffer(4).contains(q) or len(nuevas[c][1])>=CASAS.get(c,CASAS['*']):quitadas+=1;continue
    p=[(round(x*10),round(z*10)) for x,z in q.exterior.coords[:-1]]
    if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1]))<0:p=p[::-1]
    f=[]
    for k,(a,b) in enumerate(zip(p,p[1:]+p[:1])):
        u,v=(b[0]-a[0])/10,(b[1]-a[1])/10;l=math.hypot(u,v)
        if l<2.4:continue
        x,z=(a[0]+b[0])/20,(a[1]+b[1])/20;g=LineString([(x,z),(x+v/l*13,z-u/l*13)])
        if any(arbolv[o].distance(Point(x,z))<13 and arbolv[o].intersects(g) for o in indice.query(g)):f.append(k)
    nuevas[c][1].append([numero(f'{lote}{p[0]}'),max(1,min(6,pisos)),5,[list(t) for t in p],f]);puestas.append(q)
# --- Bosque. Copas de la ortofoto; matas al pie y árboles de las especies que ya usa el juego.
K=T['copas'];copa=np.array(list(K['q']),int).reshape(-1,K['ancho'])
def monte(x,z):
    i,j=int((x-K['x']+4)//8),int((z-K['z']+4)//8);return copa[j,i]==1 if 0<=j<copa.shape[0] and 0<=i<copa.shape[1] else True
ESPECIES=dict(eucalipto=[2,4,15,26],pino=[14,7,12,21],cipres=[13,7,10,17],acacia=[6,5,7,13],aliso=[12,3,8,14],sangregado=[11,3,7,12],roble=[4,5,8,14])
RODAL=[['eucalipto','eucalipto','acacia'],['sangregado','aliso','acacia'],['pino','cipres','eucalipto'],['roble','sangregado','aliso']]
casas=STRtree(puestas) if puestas else None;otras=unary_union([l.buffer(w/100+1.6) for _,w,_,l in calles]+[de(v[3]).buffer(v[0]/100+3) for c in viejas for v in celdas[c][0] if de(v[3]).distance(mio)>.5 or not mio.buffer(1).contains(de(v[3]))]+[de(r).buffer(3.2) for c in viejas for r in celdas[c][4]]+[RETORNO.buffer(6),RESERVA.buffer(1.5)]);agua=unary_union([LineString(p).buffer(2.4) for _,p in T['agua']])
# Ladera abajo de los dos miradores sólo van matas bajas: los árboles tapaban la ciudad.
MIRADORES=unary_union([Polygon([Q(a-6,f),Q(b+6,f),Q(b+26,f-75),Q(a-26,f-75)]) for a,b,f in((3098,3128,-5.8),(3479,3493,-12))])
def sembrar(c,d,tope,mascara,previos):
    a=azar(c);b=caja(c).bounds;pone=[];grilla={}
    ocupado=[Polygon([(x/10,z/10) for x,z in e[3]]) for e in d[1]];ix=STRtree(ocupado) if ocupado else None
    def libre(x,z,r):
        for u in range(int(x//8)-2,int(x//8)+3):
            for v in range(int(z//8)-2,int(z//8)+3):
                if any((x-p)**2+(z-q)**2<r*r for p,q in grilla.get((u,v),())):return False
        return True
    def anotar(x,z):grilla.setdefault((int(x//8),int(z//8)),[]).append((x,z))
    for t in previos:anotar(t[0]/10,t[1]/10)
    lados=[(k,g) for k in range(len(E)) if b[0]<=E[k,0]<=b[2] and b[1]<=E[k,1]<=b[3] and s[k]>=URBANO for g in(-1,1)];a.shuffle(lados)
    for n in range(9000 if mascara else len(lados)*2):
        if len(pone)>=tope:break
        if n<len(lados) or not mascara:
            # Primero lo que va junto a la calzada, que es lo que se ve al subir.
            k,g=lados[n%len(lados)];t=(E[min(k+1,len(E)-1),:2]-E[max(k-1,0),:2]);t=t/np.hypot(*t);o=g*(8.2+a.random()**1.4*20);x,z=E[k,0]-t[1]*o,E[k,1]+t[0]*o;junto=True
        else:x,z,junto=a.uniform(b[0]+2,b[2]-2),a.uniform(b[1]+2,b[3]-2),False
        if not(b[0]+1<x<b[2]-1 and b[1]+1<z<b[3]-1):continue
        p=Point(x,z);m=mio.distance(p)
        if m<7.4 or mascara and not monte(x,z) and a.random()>.05 or otras.contains(p) or agua.contains(p):continue
        if ix is not None and any(ocupado[o].distance(p)<2.2 for o in ix.query(p.buffer(2.4))):continue
        baja=MIRADORES.contains(p);mata=baja or a.random()<(.62 if m<22 else .42)
        if not libre(x,z,(4.2 if mata else 6.2) if m<30 else 9.5):continue
        if baja:h,v,q=a.uniform(1,1.9) if m<40 else a.uniform(1.6,3),8,a.choice((12,23))
        elif mata:h,v,q=a.uniform(2.4,4.6) if m<13 else a.uniform(5,9.5),8,a.choice((12,23))
        else:
            q,v,h0,h1=ESPECIES[a.choice(RODAL[int(x//90*7+z//90*13)%4])];h=h0+(h1-h0)*a.random()**.8;h=min(h,m*1.7) if m<12 else h
        anotar(x,z);pone.append([round(x*10),round(z*10),round(h*2)/2,v,q,MARCA])
    return pone
for c,d in celdas.items():
    cerca=unary_union([tramo(0,DESDE).buffer(4.3),tramo(DESDE,URBANO).buffer(4.9),tramo(URBANO,s[-1]).buffer(7.2)]);d[3]=[t for t in d[3] if not cerca.contains(Point(t[0]/10,t[1]/10)) and not MIRADORES.contains(Point(t[0]/10,t[1]/10))]
    d[3]+=sembrar(c,d,max(0,min(ARBOLES['junto'],258-len(d[3]))),False,d[3]) # 258: tope de source/prueba_laderas.mjs
for c,d in nuevas.items():d[3]=sembrar(c,d,ARBOLES['*'],True,[])
pesa=0
for c,d in {**celdas,**nuevas}.items():
    f=ruta(c) or D/f'urbana/{c}.bin';b=json.dumps(d,separators=(',',':'),ensure_ascii=False).encode()
    if not f.exists() or gzip.decompress(f.read_bytes())!=b:f.write_bytes(gzip.compress(b,9,mtime=0))
    if c in nuevas:pesa+=f.stat().st_size
f=R/'dist/urbana.js';t=f.read_text();m=re.search(r'const ciudad=(\{.*?\})',t);F=json.loads(m[1])
for c in NUEVAS:
    i,j=map(int,c.split('_'));r=F.get(str(i),[]);l=sorted({j}|{k for a,b in zip(r[::2],r[1::2]) for k in range(a,b+1)});o=[]
    for k in l:
        if o and o[-1]==k-1:o[-1]=k
        else:o+=[k,k]
    F[str(i)]=o
t=t.replace(m[1],json.dumps(F,separators=(',',':')),1)
al='const alcances='+json.dumps({c:C['alcance'][c] for c in NUEVAS},separators=(',',':'))
if 'const alcances=' in t:t=re.sub(r'const alcances=\{.*?\}',al,t)
else:t=t.replace('function incluir(filas,i,j){','// Celdas que se cargan desde más cerca que las demás, en metros: las tapa el cerro (source/laCalera/celdas.py). Volando no cuenta.\n'+al+'\nfunction incluir(filas,i,j){',1).replace('export const paginaUrbana','export const alcanceCelda=id=>alcances[id]??Infinity\nexport const paginaUrbana',1)
f.write_text(t)
print('viejas',len(celdas),'nuevas',len(nuevas),'kB',round(pesa/1000),'casas',len(puestas),'fuera',quitadas,'árboles',sum(len(d[3]) for d in nuevas.values()),'junto a la vía',sum(1 for d in celdas.values() for t in d[3] if len(t)>5 and t[5]==MARCA))
print({c:[len(d[0]),len(d[1]),len(d[3])] for c,d in nuevas.items()})
