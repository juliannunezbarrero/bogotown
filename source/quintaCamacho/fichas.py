"""Ficha por predio de Quinta Camacho: familia de casa, frentes a la calle con su antejardín y medianeras tapadas.
Uso: uv run -q --with shapely python source/quintaCamacho/fichas.py [lista]
Lee las celdas del mapa, la calificación de Catastro (<celda>.json, UAECD, CC BY 4.0) y miradas.json, lo que se vio
en la calle: escribe dist/quintaCamachoDatos.js. Repetirlo da el mismo archivo."""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));R=os.path.join(A,'..','..');sys.path.insert(0,os.path.join(A,'..','casas'))
from celdas import abrir
from respetar import nombrados
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
CELDAS=['0_10','0_11','1_9','1_10','1_11','1_12','2_9','2_10','2_11','2_12','3_9','3_10','3_11','3_12']
PROPIAS=['1_10','1_11','2_10','2_11','3_10','3_11']
ANDEN=2.62;TOPE=8.
AJENOS={2007614826,97890019,1580202860,61110407} # Teatros de la 71: teatrosChapinero.js
mirar=json.load(open(A+'/miradas.json'))
propio=os.path.join(R,'dist','quintaCamachoDatos.js')
previo=set()
if os.path.exists(propio):
    # Lo que ya escribió este guion no cuenta como predio de otro módulo.
    import re
    previo=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(propio).read())))
otros=set()
import glob,re
for f in glob.glob(R+'/dist/*.js'):
    b=os.path.basename(f)
    if b.startswith(('casas','cerramientosDatos','patioMercado','quintaCamacho')):continue
    otros|=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(f,encoding='utf8').read())))
otros|=nombrados()-previo
C={c:abrir(c) for c in CELDAS};C={c:d for c,d in C.items() if d}
def ambito(x,z):
    """Entre la 67 y la 72, y de la Trece a la Séptima; las avenidas ya tienen sus frentes hechos."""
    if z>2812+(x-300)*.088 or z<2318+(x-200)*.02:return False
    oeste=75+(z-2370)*.27 if z<2500 else 110+(z-2500)*.46 if z<2620 else 165+(z-2620)*.6
    return oeste<x<855
casas=[];G=[]
for c,d in C.items():
    for e in d[1]:
        r=[(x/10,y/10) for x,y in e[3]];p=Polygon(r).buffer(0)
        if p.is_empty:continue
        casas.append((c,e,r));G.append(p)
arbol=STRtree(G)
sard=[];
for d in C.values():
    for m in d[4]:
        for a,b in zip(m,m[1:]):
            if a!=b:sard.append(LineString([(a[0]/10,a[1]/10),(b[0]/10,b[1]/10)]))
vias=[(v[2],v[0]/100,LineString([(x/10,y/10) for x,y in v[3]])) for d in C.values() for v in d[0]]
AS=STRtree(sard)
def rayo(x,z,n,largo):
    l=LineString([(x,z),(x+n[0]*largo,z+n[1]*largo)]);D=99.
    for k in AS.query(l):
        q=l.intersection(sard[k])
        if not q.is_empty:D=min(D,q.distance(Point(x,z)))
    nombre=None
    for t,w,g in vias:
        q=l.intersection(g)
        if not q.is_empty:
            s=q.distance(Point(x,z))
            if s-w<D:D=min(D,s-w)
            if nombre is None or s<nombre[0]:nombre=(s,t)
    return D,nombre[1] if nombre else ''
def azar(i,k=0):
    h=(i*2654435761+k*40503)&0xffffffff;h^=h>>15;h=h*2246822519&0xffffffff;h^=h>>13;return h/2**32
def peso(v,l):
    s=v*sum(p for _,p in l)
    for e,p in l:
        s-=p
        if s<0:return e
    return l[0][0]
MEZCLA=mirar['calles']
sal={c:{} for c in PROPIAS};lista=[];cuenta={}
for n,(c,e,r) in enumerate(casas):
    if c not in PROPIAS or e[0] in otros or e[0] in AJENOS:continue
    cx,cz=G[n].centroid.x,G[n].centroid.y
    if not ambito(cx,cz):continue
    F=json.load(open(f'{A}/{c}.json')).get(str(e[0]),[0]*5);pisos=max(1,round(e[1]));N=len(r);area=G[n].area
    if area<14:continue
    locales=[(q[0]/10,q[1]/10,q[3]/10) for q in (C[c][6] if len(C[c])>6 else [])]
    frentes=[];tapado='';mejor=None
    for i in range(N):
        a=r[i];b=r[(i+1)%N];L=math.dist(a,b)
        if L<.05:tapado+='0';continue
        u=((b[0]-a[0])/L,(b[1]-a[1])/L);v=(u[1],-u[0]);m=((a[0]+b[0])/2,(a[1]+b[1])/2)
        def vecino(t,o):
            q=Point(a[0]+u[0]*t+v[0]*o,a[1]+u[1]*t+v[1]*o)
            for k in arbol.query(q):
                if k!=n and G[k].contains(q):return k
        # Tapada: el vecino pegado cubre los tres puntos; queda la altura del más bajo.
        p=[vecino(L*f,.3) for f in(.12,.5,.88)]
        tapado+=str(min(9,min(round(casas[k][1][1]) for k in p))) if all(k is not None for k in p) else '0'
        if L<2.2 or any(vecino(L*f,o) is not None for f in(.15,.5,.85) for o in(.4,2.2)):continue
        D=99.;via='';pasos=max(3,math.ceil(L/1.2));w,via=rayo(*m,v,18)
        # Da a la calle si el rayo del medio llega al sardinel sin toparse con otro predio; si no, es un patio.
        if w>17 or any(vecino(L/2,k*.6) is not None for k in range(1,int(w/.6))):continue
        for t in range(pasos+1):
            s=.15+(L-.3)*t/pasos;x=a[0]+u[0]*s;z=a[1]+u[1]*s;w,_=rayo(x,z,v,18)
            D=min(D,w-ANDEN)
            for o in [k*.5 for k in range(1,14)]:
                if vecino(s,o) is not None:D=min(D,o/2-.3);break
        D=max(0,min(TOPE,D));loc=[]
        # En las esquinas manda también la calle de al lado: se recoge hasta que ningún punto pise su andén.
        def pisa(o):
            for t in range(pasos+1):
                q=Point(a[0]+u[0]*L*t/pasos+v[0]*o,a[1]+u[1]*L*t/pasos+v[1]*o)
                if any(q.distance(g)-w<2.6 for _,w,g in vias):return True
        while D>0 and pisa(D):D=max(0,D-.25)
        for x,z,w in locales:
            s=(x-a[0])*u[0]+(z-a[1])*u[1];o=abs((x-a[0])*v[0]+(z-a[1])*v[1])
            if o<1.3 and -.5<s<L+.5:loc+=[round(max(0,s-w/2)*10),round(min(L,s+w/2)*10)]
        frentes.append([i,round(D*10),loc,L,via])
    if not frentes:
        # Interior de manzana: sólo volumen con su techo.
        pass
    P=max(frentes,key=lambda f:f[3]*(1.4 if f[1]>6 else 1),default=None);via=P[4] if P else ''
    teja=F[1]==4 or F[1]==0;ficha=mirar['predios'].get(str(e[0]),{})
    if 'via' in ficha:P=next((f for f in frentes if f[4]==ficha['via']),P);via=P[4]
    if ficha.get('fuera') or area>700 and not ficha and pisos<4:continue
    if pisos>=4 or (area>520 and pisos>2):fam='A'
    else:
        mez=MEZCLA.get(via,MEZCLA['*']);fam=peso(azar(e[0]),[(k,w) for k,w in mez['casas'].items()])
        if not teja and fam in 'HMBFTQ' and azar(e[0],3)<.6:fam='L'
        if area<60 and fam in 'MF':fam='B'
        if F[3]>=1980 and azar(e[0],4)<.5:fam='L'
    fam=ficha.get('casa',fam)
    jar=peso(azar(e[0],7),[(k,w) for k,w in MEZCLA.get(via,MEZCLA['*'])['jardin'].items()])
    if F[4] and P and P[2] and P[1]>=18 and azar(e[0],9)<.62:jar='t'
    if fam=='A':jar=['s','d'][azar(e[0],7)<.35]
    jar=ficha.get('jardin',jar)
    k=frentes.index(P) if P else 0
    fr=[]
    for f in ([P]+[q for q in frentes if q is not P] if P else []):fr.append([f[0],f[1],*f[2]])
    sal[c][e[0]]=[fam+jar,tapado,fr];cuenta[fam]=cuenta.get(fam,0)+1
    lista.append((via,round(cx),round(cz),e[0],fam+jar,pisos,round(area),F,P and round(P[3],1),P and P[1]/10))
with open(propio,'w') as f:
    f.write('// Lo escribe source/quintaCamacho/fichas.py: celda -> predio -> [familia y jardín, pisos del vecino que tapa cada lado, frentes].\n// Cada frente es [lado, antejardín en decímetros, ...tramos con local]; el primero es el principal.\nexport const fichas={\n')
    for c in PROPIAS:f.write(f" '{c}':{{\n"+''.join(f'  {i}:{json.dumps(v,separators=(",",":"))},\n' for i,v in sal[c].items())+' },\n')
    f.write('}\n')
print(sum(map(len,sal.values())),'predios',cuenta)
if 'lista' in sys.argv:
    for l in sorted(lista):print(*l)
