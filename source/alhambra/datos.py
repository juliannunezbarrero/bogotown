"""La Alhambra, Malibú y El Batán (punto 51): escribe dist/alhambraDatos.js con la ficha de cada casa, el cierre de cada
antejardín y los árboles que faltan. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely,numpy python -I source/alhambra/datos.py   (idempotente, menos de un minuto)"""
import json,math,os,sys,random,re,glob,gzip
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[A,os.path.join(A,'..','casas')]
from celdas import abrir
from respetar import nombrados
from zona import BARRIO,CELDAS,barrio
from fichas import CASAS,EDIFICIOS,CIERRES,AJENOS_FIJOS,COMO_ESTAN,SORTEO,TOPE,PORTERIAS
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
DIST=os.path.join(A,'..','..','dist');SALIDA=os.path.join(DIST,'alhambraDatos.js')
R=lambda v:round(v,1)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for c in CELDAS if (d:=abrir(c))}
predios={};donde={}
for c,d in D.items():
    for e in d[1]:predios[e[0]]=e;donde[e[0]]=c
P={k:Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for k,e in predios.items()}
llaves=list(P);arbol=STRtree([P[k] for k in llaves])
def tocan(g,propio=None):return [llaves[i] for i in arbol.query(g) if llaves[i]!=propio and P[llaves[i]].intersects(g)]
vias=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for d in D.values() for v in d[0]]
zona=BARRIO.buffer(60);calzada=unary_union([l.buffer(w) for _,l,w in vias if l.distance(zona)<20])
manzanas=[g for g in zona.difference(calzada).geoms if not g.buffer(-9).is_empty]
privado=unary_union([g.buffer(-3) for g in manzanas])
def ajenos():
    """Predios que ya modela otro módulo, sin contar lo que escribe este mismo guion."""
    s=nombrados()
    if not os.path.exists(SALIDA):return s
    otro=set()
    for f in glob.glob(DIST+'/*.js'):
        if os.path.basename(f).startswith(('casas','cerramientosDatos','patioMercado','alhambraDatos')):continue
        otro|=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(f,encoding='utf8').read())))
    for f in glob.glob(DIST+'/edificios/*.bin'):
        b=open(f,'rb').read();b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b;otro|=set(map(int,re.findall(rb'(?<!\d)\d{6,10}(?!\d)',b)))
    return otro
AJENOS=ajenos()|AJENOS_FIJOS
cubiertas=json.load(open(A+'/cubiertas.json'))
catastro={}
for f in glob.glob(DIST+'/ciudad/casas/*.json'):
    for c,o in json.load(open(f)).items():
        if c in D:catastro.update({int(k):v for k,v in o.items()})
def anillo(g,t=.22):
    if isinstance(g,MultiPolygon):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]))
    return r if a>0 else r[::-1]
def codigos(r,id):
    """Lado -> 0 pegado, 1 a 3 según el aire, o 10 + fondo del antejardín si da a la calle."""
    n=len(r);o=[]
    for i in range(n):
        (x,z),(X,Z)=r[i],r[(i+1)%n];L=math.hypot(X-x,Z-z)
        if L<.8:o.append(0);continue
        u,v=(X-x)/L,(Z-z)/L;libre=0
        for t in(.7,3.2,6.5):
            if sum(bool(tocan(Point(x+u*L*k+v*t,z+v*L*k-u*t),id)) for k in(.2,.5,.8))>1:break
            libre+=1
        if libre==3 and L>1.3:
            for t in range(1,57):
                if any(not privado.contains(Point(x+u*L*k+v*t/4,z+v*L*k-u*t/4)) for k in(.05,.5,.95)):libre=10+R(max(0,t/4-.25));break
        o.append(libre)
    return o
def elegir(r,l):
    s=r.random()*sum(p for _,p in l)
    for e,p in l:
        s-=p
        if s<0:return e
    return l[0][0]
corto=lambda id:str(id%100000)
F={};B={};nB=0
for id,g in sorted(P.items()):
    if id in AJENOS or not BARRIO.contains(g.centroid):continue
    k=corto(id);pisos=predios[id][1]
    if k not in COMO_ESTAN and k not in CASAS and (k in EDIFICIOS or 3<pisos<8 and g.area>150 or pisos==3 and g.area>300 and catastro.get(id,[0]*4)[3]>1979):
        r=random.Random(id);ring=anillo(g,.3);cod=[R(q) if q>=10 else max(0,q) for q in codigos(ring,id)]
        fam,op=EDIFICIOS.get(k) or (lambda e:(e[0],dict(c=e[1],ch=r.choice([0,0,1,1,2]))))(elegir(r,SORTEO));i,j=map(int,donde[id].split('_'))
        B.setdefault(donde[id],{})[id]=[fam,op,[[0,pisos,[R(v) for p in ring for v in p]]],cod];nB+=1;continue
    if g.area<22 or (pisos>3 or g.area>(1000 if pisos==2 and catastro.get(id,[0]*4)[3]<1985 else 430) or pisos==3 and g.area>300 or k in COMO_ESTAN) and k not in CASAS:continue
    ring=anillo(g);cod=codigos(ring,id);n=len(ring);F[id]=dict(g=g,ring=ring,cod=cod,p=min(3,pisos),largo=[math.dist(ring[i],ring[(i+1)%n]) for i in range(n)],b=barrio(g.centroid.x,g.centroid.y),r=random.Random(id),k=k)
def rumbo(f,i):
    a,b=f['ring'][i],f['ring'][(i+1)%len(f['ring'])];return (b[0]-a[0])/f['largo'][i],(b[1]-a[1])/f['largo'][i]
# El frente: el lado a la calle. En la esquina manda el rumbo de la vecina de al lado, para que la hilera siga derecha.
dudas=[]
for id,f in F.items():
    c=[i for i,q in enumerate(f['cod']) if q>=10 and f['largo'][i]>1.8]
    if not c:f['f']=max(range(len(f['ring'])),key=lambda i:(f['cod'][i]>=2)*100+f['largo'][i]);f['calle']=False;continue
    f['calle']=True;f['f']=max(c,key=lambda i:f['largo'][i])
    if any(abs(sum(a*b for a,b in zip(rumbo(f,i),rumbo(f,f['f']))))<.6 for i in c):dudas.append((id,c))
esquinas={id for id,_ in dudas}
for id,c in dudas:
    f=F[id];v=[F[q] for q in tocan(f['g'].buffer(.6),id) if q in F and q not in esquinas and F[q]['calle']]
    for q in v:
        m=[i for i in c if sum(a*b for a,b in zip(rumbo(f,i),rumbo(q,q['f'])))>.9]
        if m:f['f']=max(m,key=lambda i:f['largo'][i]);break
# Hileras: vecinas pegadas, con el mismo frente y la misma cubierta, comparten diseño casi siempre.
grupo={id:id for id in F}
def raiz(i):
    while grupo[i]!=i:i=grupo[i]
    return i
clase=lambda id:{'roja':'teja','verde':'gris','blanca':'gris'}.get(cubiertas.get(str(id),'gris'),cubiertas.get(str(id),'gris'))
for id,f in F.items():
    for q in tocan(f['g'].buffer(.4),id):
        if q in F and F[q]['p']==f['p'] and clase(q)==clase(id) and f['calle'] and F[q]['calle'] and sum(a*b for a,b in zip(rumbo(f,f['f']),rumbo(F[q],F[q]['f'])))>.96 and F[q]['b']==f['b']:
            a,b=sorted((raiz(id),raiz(q)));grupo[b]=a
blanco,crema,gris='#ece9e0','#e8dfca','#b4b6b4'
for id,f in F.items():
    r=random.Random(raiz(id)*3+1);s=f['r'];b=f['b'];cub=cubiertas.get(str(id),'gris');cat=catastro.get(id,[2,0,3,1975,0]);p=f['p']
    # Cara: panete, ladrillo o mixta (segundo piso blanco sobre ladrillo). La comparte la hilera.
    mat=elegir(r,dict(alhambra=[('ladrillo',6),('panete',4),('mixta',1.5)],malibu=[('panete',8),('ladrillo',1.6),('mixta',1)],batan=[('panete',5),('ladrillo',3.4),('mixta',2)])[b])
    if cub=='oscura' and b!='alhambra':mat=elegir(r,[('ladrillo',5),('mixta',3),('panete',2)])
    color=blanco if s.random()<.72 else elegir(s,[(crema,4),('#d9c9a8',1.5),(gris,1.6),('#ddd3c6',2)])
    diseno=r.randrange(4)
    if cub=='oscura' and b=='batan' and r.random()<.8:mat='ladrillo'
    elif s.random()<.22:mat=elegir(s,[('panete',4),('ladrillo',2)]);diseno=s.randrange(4)
    fam='placa'
    if cub in('teja','roja','oscura') or cub=='gris' and s.random()<.3 or cub=='verde':
        fam='culata' if cub=='oscura' and p>1 and s.random()<.6 else 'escalon' if b=='alhambra' and p>1 and r.random()<.8 else 'hilera'
    f.update(fam=fam,cub=cub,mat=mat,color=color,dis=diseno,lado=s.random()<.5,com=1 if cat[4] else 0)
    f['z']=elegir(s,CIERRES['comercio' if f['com'] else 'frailes' if b=='batan' and cub=='oscura' else b])
    f['t0']=0
    if f['k'] in CASAS:f.update(CASAS[f['k']])
# Medianera entre dos casas iguales y alineadas: no se ve nunca y no se dibuja.
def frente0(f):
    x,z=f['ring'][f['f']];u,v=rumbo(f,f['f']);return x,z,u,v
for id,f in F.items():
    n=len(f['ring']);x,z,u,v=frente0(f);cod=f['cod']
    for i in range(n):
        if cod[i] or f['largo'][i]<1.5:continue
        a=f['ring'][i];e=f['ring'][(i+1)%n];U,V=rumbo(f,i);igual=1
        for t in(.15,.5,.85):
            q=Point(a[0]+(e[0]-a[0])*t+V*.5,a[1]+(e[1]-a[1])*t-U*.5);m=[k for k in tocan(q,id)]
            if not m:igual=0;break
            if m[0] not in F:
                if predios[m[0]][1]<=f['p']+1:igual=0;break
                continue
            h=F[m[0]];X,Z,w,y=frente0(h)
            if not(h['p']==f['p'] and h['fam']==f['fam'] and h['dis']==f['dis'] and u*w+v*y>.97 and abs((X-x)*v-(Z-z)*u)<.7):igual=0;break
        if igual:cod[i]=-1
E={}
FAM=['hilera','escalon','culata','placa'];MAT=['panete','ladrillo','mixta'];CUB=['teja','roja','oscura','gris','blanca','verde']
for id,f in F.items():
    c=donde[id];i,j=map(int,c.split('_'));plano=[round((v-(i*256 if k%2==0 else j*256-115))*10) for p in f['ring'] for k,v in enumerate(p)]
    E.setdefault(c,{})[id]=[FAM.index(f['fam']),f['p'],MAT.index(f['mat']),f['color'],CUB.index(f['cub']),f['dis'],int(f['lado']),f['com'],f['f'],[round((q-10)*10)+100 if q>=10 else int(q) for q in f['cod']],plano]
# --- Cierres: el borde interior del andén, repartido entre las casas que dan a él ---
C={};entradas=0
for g in manzanas:
    h=g.buffer(-3.25)
    for h in (h.geoms if isinstance(h,MultiPolygon) else [h]):
        l=h.exterior;N=int(l.length);dueno=[]
        for t in range(N):
            p=l.interpolate(t+.5);m=None;d0=9
            for i in arbol.query(p.buffer(9)):
                d=P[llaves[i]].distance(p)
                if d<d0:d0=d;m=llaves[i]
            dueno.append(m if m in F and d0>.9 else None)
        if not any(dueno):continue
        s=next((i for i in range(N) if dueno[i]!=dueno[i-1]),0);dueno=dueno[s:]+dueno[:s];i=0;corr=[]
        while i<N:
            j=i
            while j<N and dueno[j]==dueno[i]:j+=1
            if dueno[i] is not None and j-i>=2:corr.append((dueno[i],(i+s)%N,j-i))
            i=j
        for id,a,n in corr:
            pts=[l.interpolate((a+t)%l.length) for t in range(0,n+1)];q=list(LineString(pts).simplify(.2).coords);f=F[id];u,v=rumbo(f,f['f'])
            for x,y in zip(q,q[1:]):
                L=math.dist(x,y)
                if L<.9:continue
                U,V=(y[0]-x[0])/L,(y[1]-x[1])/L
                if h.contains(Point((x[0]+y[0])/2+V*1.5,(x[1]+y[1])/2-U*1.5)):x,y=y,x;U,V=-U,-V
                m=((x[0]+y[0])/2,(x[1]+y[1])/2);fondo=R(P[id].distance(Point(m)));frente=U*u+V*v>.8 and L>3.2
                z=f['z']
                # El garaje techado necesita fondo; el costado de una esquina lleva muro o seto.
                if z=='garaje' and not 1.8<fondo<6.5:z='teja' if f['b']=='malibu' else 'rejas'
                if not frente:z='abierto' if z in('abierto','comercio') else 'seto' if z=='seto' else 'baja' if z=='baja' else 'muro'
                if L<2.4 and z=='garaje':z='muro'
                entradas+=frente
                # Un vecino que no es del barrio, o un árbol grande, no quedan dentro del cierre: el cierre sigue el borde.
                w='ladrillo' if f['mat']!='panete' and f['r'].random()<.7 else f['color'] if f['r'].random()<.75 else blanco;va=f['r'].randrange(3)
                # Una hilera entera en un solo predio lleva un cierre por casa.
                c=round(L/7.6) if frente and L>14.5 else 1
                for q in range(c):
                    a,b=((x[0]+(y[0]-x[0])*(q+e)/c,x[1]+(y[1]-x[1])*(q+e)/c) for e in(0,1));C.setdefault(celda(*m),[]).append([z,w,va,int(frente),q%2 if c>1 else int(f['lado']),R(a[0]),R(a[1]),R(b[0]),R(b[1]),fondo])
# Las porterías abren el cierre del lote donde van.
garitas=unary_union([Point(x,z).buffer(1.75) for _,x,z,_,_ in PORTERIAS])
for c,l in C.items():
    o=[]
    for t in l:
        g=LineString([(t[5],t[6]),(t[7],t[8])])
        if not g.intersects(garitas):o.append(t);continue
        for q in getattr(g.difference(garitas),'geoms',[g.difference(garitas)]):
            if q.length<.6:continue
            a,b=q.coords[0],q.coords[-1]
            if (b[0]-a[0])*(t[7]-t[5])+(b[1]-a[1])*(t[8]-t[6])<0:a,b=b,a
            o.append([*t[:3],t[3] if q.length>3.2 else 0,t[4],R(a[0]),R(a[1]),R(b[0]),R(b[1]),t[9]])
    C[c]=o
# --- Árboles: copas de la aérea que el mapa no traía ---
viejos=[(a[0]/10,a[1]/10) for d in D.values() for a in d[3]];T={};puestos=[]
lin=STRtree([LineString([(t[5],t[6]),(t[7],t[8])]) for l in C.values() for t in l]);lineas=lin.geometries
if os.path.exists(A+'/copas.json'):
    for x,z,q in json.load(open(A+'/copas.json')):
        p=Point(x,z)
        if not BARRIO.contains(p) or calzada.distance(p)<.7 or tocan(p.buffer(1.5)):continue
        if any(lineas[i].distance(p)<.7 for i in lin.query(p.buffer(1))) or any(math.dist((x,z),o)<5.5 for o in viejos+puestos):continue
        verde=privado.contains(p)
        puestos.append((x,z));k=int(x*7+z*13)%97;T.setdefault(celda(x,z),[]).append([R(x),R(z),R(min(13,3.6+q*2.4+k%3*.6)) if verde else R(min(8,3.4+q*1.6+k%3*.4)),3+k%2,1+k%3])
# Las celdas ya cargadas de edificios sólo reciben las copas más grandes.
for c,l in T.items():
    l.sort(key=lambda a:-a[2]);del l[TOPE.get(c,24):]
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('.0,',',').replace('.0]',']')
# Los cierres usan pocos tipos y colores: van por índice.
tipos=['rejas','teja','garaje','muro','baja','seto','abierto','comercio'];col=sorted({t[1] for l in C.values() for t in l})
for l in C.values():
    for t in l:
        if not t[3] and t[0] in('rejas','garaje','comercio'):t[0]='muro'
        t[0]=tipos.index(t[0]);t[1]=col.index(t[1])
open(SALIDA,'w').write(f"""// Lo escribe source/alhambra/datos.py: no editar a mano.
// celda -> predio -> [familia, pisos, muro, color, cubierta, diseño, lado del garaje, comercio, frente, lados (100 + antejardín en dm si da a la calle), contorno en dm desde el centro de la celda]
export const casas={J(E)}
// Edificios de apartamentos, con la ficha de laCabrera.js.
export const edificios={J(B)}
export const familias={J(FAM)},muros={J(MAT)},cubiertas={J(CUB)}
// celda -> [cierre, material o color, variante, con entrada, lado del garaje, x, z, X, Z, fondo hasta la casa]; la calle queda a la derecha de ir de x a X.
export const tiposCierre={J(tipos)},tonos={J(col)}
export const cierres={J(C)}
// celda, x, z, giro, blanca.
export const porterias={J(PORTERIAS)}
export const arboles={J(T)}
""")
import collections
print(nB,'edificios',len(F),'casas',collections.Counter((f['b'],f['fam']) for f in F.values()),collections.Counter(f['p'] for f in F.values()),'comercio',sum(f['com'] for f in F.values()),'sin calle',sum(not f['calle'] for f in F.values()))
print('cierres',sum(map(len,C.values())),collections.Counter(tipos[t[0]] for l in C.values() for t in l),'entradas',entradas,'árboles',sum(map(len,T.values())),os.path.getsize(SALIDA),'ocultas',sum(q==-1 for f in F.values() for q in f['cod']))
print('fichas sin predio',[k for k in CASAS if k not in {f['k'] for f in F.values()}])
print('celdas',' '.join(sorted(set(E)|set(C)|set(T))))
if '--grandes' in sys.argv:
    for id,g in sorted(P.items()):
        if id not in AJENOS and BARRIO.contains(g.centroid) and id not in F and g.area>120:m=g.minimum_rotated_rectangle.exterior.coords;print(corto(id),id,predios[id][1],round(g.area),'x'.join(str(round(math.dist(m[i],m[i+1]))) for i in(0,1)),(round(g.centroid.x),round(g.centroid.y)),cubiertas.get(str(id)),catastro.get(id))
