"""Genera dist/estructurasTM.js: puentes y pasos inferiores de la troncal.

Uso: estructuras.py carpeta-de-datos   (después de recorridos.py)
Los ejes son los de recorridosTM.js. La rasante sale del MDT del juego: en un
puente, la envolvente superior con 7 % de pendiente que libra 4,8 m sobre cada
vía que cruza; en un paso inferior, la envolvente inferior. Donde el MDT ya
trae la zanja no se excava otra vez. Lo que no cabe se informa y queda a ras.
"""
import gzip,json,re,sys
from collections import defaultdict
from heapq import heappop,heappush
from math import atan2,ceil,cos,dist,floor,hypot,sin
from pathlib import Path
import numpy as np
from shapely import STRtree,union_all
from shapely.geometry import LineString,Point,Polygon,box

ROOT=Path(__file__).resolve().parents[2]
DATOS=Path(sys.argv[1] if len(sys.argv)>1 else Path.home()/'bogotown-tm-datos')
GALIBO,LOSA,HONDO=4.85,.95,5.35
PENDIENTE,ALCANCE=.066,260
# Puente curvo de la 26 con la 68: 5,70 m libres sobre la 68, 7,00 m sobre la 26 y sin bajar entre las dos
# (Alcaldía de Bogotá, 29-oct-2025). Caja x0,z0,x1,z1 del tramo alto.
CURVO=(-3862,4935,-3738,5172)
en_curvo=lambda x,z:CURVO[0]<x<CURVO[2] and CURVO[1]<z<CURVO[3]
# Carril de TransMilenio de la 68 que pasa por debajo; OSM todavía lo trae en construcción.
OBRA={1072920557}
def lista(archivo,nombre):
    return json.loads(re.search(nombre+r' ?= ?(\[.*?\n\])',(ROOT/'dist'/archivo).read_text(),re.S).group(1))

# ---------------------------------------------------------------- terreno
paginas={}
def pagina(i,j):
    if (i,j) not in paginas:
        d=None
        for c in('urbana/mdt','mdt'):
            f=ROOT/'dist/ciudad'/c/f'{i}_{j}.bin'
            if f.exists():
                b=f.read_bytes();b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
                d=np.cumsum(np.cumsum(np.frombuffer(b,'<i2').reshape(103,103).astype(np.int64),1),0)/40;break
        paginas[i,j]=d
    return paginas[i,j]
def altura(x,z):
    u,v=floor(x/768+.5),floor((z+115)/768+.5);d=pagina(u,v)
    if d is None: return 0.
    X,Z=x/8+51-u*96,(z+115)/8+51-v*96;i,j=int(X),int(Z)
    m=lambda a,b,c,d,t:(a+4*b+c+t*(3*(c-a)+t*(3*(a-2*b+c)+t*(-a+3*b-3*c+d))))/6
    return float(m(*(m(*d[j+k,i-1:i+3],X-i) for k in(-1,0,1,2)),Z-j))

# ---------------------------------------------------------------- red de buses
TRAMOS=[]
for clase,c,v in lista('recorridosTM.js','const T'):
    x,z=v[:2];p=[(x/100,z/100)]
    for i in range(2,len(v),2): x+=v[i];z+=v[i+1];p.append((x/100,z/100))
    q=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,ceil(dist(a,b)/4));q+=[(round(a[0]+(b[0]-a[0])*k/n,2),round(a[1]+(b[1]-a[1])*k/n,2)) for k in range(1,n+1)]
    TRAMOS.append((clase,c,q))
VEC=defaultdict(dict);CLASE={};CARR={}
for clase,c,p in TRAMOS:
    for a,b in zip(p,p[1:]):
        if a==b: continue
        VEC[a][b]=VEC[b][a]=dist(a,b);CLASE[a,b]=CLASE[b,a]=clase;CARR[a,b]=CARR[b,a]=c
G={n:altura(*n) for n in VEC if any(CLASE[n,m] in(1,2) for m in VEC[n])}
TABLERO={}                # cota extra de los nodos que ya van sobre un puente
def suelo(n):
    if n not in G: G[n]=altura(*n)
    return G[n]+TABLERO.get(n,0)
def cercanos(origen,tope):
    d={n:0 for n in origen};c=[(0,n) for n in origen]
    while c:
        s,n=heappop(c)
        if s>d[n]: continue
        for m,l in VEC[n].items():
            if s+l<tope and s+l<d.get(m,1e9): d[m]=s+l;heappush(c,(s+l,m))
    return d
def componentes(clase):
    vistos=set();r=[]
    for a in list(VEC):
        if a in vistos or not any(CLASE[a,b]==clase for b in VEC[a]): continue
        pila=[a];g=set()
        while pila:
            n=pila.pop()
            if n in g: continue
            g.add(n);pila+=[m for m in VEC[n] if CLASE[n,m]==clase and m not in g]
        vistos|=g;r.append(g)
    return r

# ---------------------------------------------------------------- lo que cruza
VIAL=set('motorway trunk primary secondary tertiary residential unclassified living_street service busway road'.split())
def cruces():
    import osmium
    from inventario import xy
    r=[];zona=STRtree([Point(n).buffer(60) for g in componentes(1)+componentes(2) for n in list(g)[::6]])
    class H(osmium.SimpleHandler):
        def way(self,w):
            t=w.tags;h=(t.get('highway') or '').removesuffix('_link');tren=t.get('railway') in('rail','light_rail')
            if w.id in OBRA: h='service'
            if h not in VIAL and not tren: return
            p=[xy(n.lon,n.lat) for n in w.nodes if n.location.valid()]
            if len(p)<2: return
            l=LineString(p)
            if not len(zona.query(l,predicate='intersects')): return
            capa=t.get('layer');capa=int(capa) if capa and capa.lstrip('-').isdigit() else 1 if t.get('bridge') not in(None,'no') else -1 if t.get('tunnel') not in(None,'no') else 0
            n=t.get('lanes');n=int(n) if n and n.isdigit() else 2 if h in('trunk','primary','secondary') else 1
            r.append(dict(id=w.id,l=l,capa=capa,tm='ransmilenio' in t.get('name','').lower() or h=='busway',nombre=t.get('name') or h or 'tren',medio=max(2.2,n*1.65),puente=t.get('bridge') not in(None,'no'),tunel=t.get('tunnel') not in(None,'no')))
    H().apply_file(str(DATOS/'osm/bogota.osm.pbf'),locations=True,idx='flex_mem');return r
OTRAS=cruces();AO=STRtree([o['l'] for o in OTRAS])
def capa_de(a,b,clase):
    """Capa OSM del tramo propio, por cercanía y rumbo."""
    m=Point((a[0]+b[0])/2,(a[1]+b[1])/2);mejor=(9,1 if clase==1 else -1)
    for i in AO.query(m.buffer(5),predicate='intersects'):
        o=OTRAS[i]
        if o['tm'] and (o['puente'] if clase==1 else o['tunel']): mejor=min(mejor,(o['l'].distance(m),o['capa']))
    return mejor[1]

EST=lista('plantaTM.js','plantasTM')
PIEZAS=[Polygon(p[1]).buffer(0) for e in EST for p in e['piezas']];NOMP=[e['nombre'] for e in EST for p in e['piezas']]
AP=STRtree(PIEZAS)
def propios():
    """Tableros y pasos de bus que el juego ya tiene."""
    import os,shutil,subprocess
    node=os.environ.get('NODE') or next(iter(sorted(Path.home().glob('.nvm/versions/node/*/bin/node'))),None) or shutil.which('node')
    t=subprocess.run([str(node),'-e',f"import('{ROOT}/dist/viaductos.js').then(m=>console.log(JSON.stringify(m.tableros.filter(t=>t[5]&&t[0]!=='Troncal').map(t=>t[7]))))"],capture_output=True,text=True,check=True).stdout
    r=[LineString([(q[0],q[1]) for q in e]) for e in json.loads(t)]
    d=re.search(r'export const pasosInferiores=(\[.*?\])\n',(ROOT/'dist/desnivelesDatos.js').read_text(),re.S).group(1)
    p=[LineString([(q[0],q[1]) for q in f[5]]) for _,rs in json.loads(d) for f in rs if f[2]]
    return r,p
YA1,YA2=propios()
def hecho(g,ya):
    n=list(g);return sum(min((l.distance(Point(p)) for l in ya),default=99)<2.5 for p in n)>.5*len(n)

def lugar(g):
    x=sum(n[0] for n in g)/len(g);z=sum(n[1] for n in g)/len(g)
    e=min(EST,key=lambda e:hypot(e['ancla'][0]-x,e['ancla'][1]-z))
    return f"{e['nombre'].split(' - ')[0]} ({x:.0f},{z:.0f})"
def andenes(d):
    """Nodos junto a una estación: ahí la calzada tiene que ir a ras."""
    return {n for n in d if len(AP.query(Point(n).buffer(3.4),predicate='intersects'))}
def soldaduras(d,g):
    """Pares de nodos de dos carriles que se separan o se juntan: misma cota.

    Se casan de costado, paralelos y a menos de 140 m por la red; así un anillo
    que pasa por encima de otra calzada no queda soldado a ella."""
    ns=list(d);ar=STRtree([Point(n) for n in ns]);r=defaultdict(list)
    for i,n in enumerate(ns):
        v=[m for m in VEC[n] if m in d]
        if not v: continue
        u=(v[0][0]-n[0],v[0][1]-n[1]);l=hypot(*u) or 1;cam=None
        for j in ar.query(Point(n).buffer(5.2),predicate='intersects'):
            m=ns[j];e=dist(n,m)
            # Un carril a ras encima de un túnel no se suelda con él.
            if m==n or m in VEC[n] or e<.02 or (n in g)!=(m in g) or (al:=abs((m[0]-n[0])*u[0]+(m[1]-n[1])*u[1])/l)>max(.6,.75*e): continue
            q=[k for k in VEC[m] if k in d]
            if not q: continue
            t=(q[0][0]-m[0],q[0][1]-m[1])
            c=abs(t[0]*u[0]+t[1]*u[1])/(l*(hypot(*t) or 1))
            if cam is None: cam=cercanos([n],140)
            # En la horquilla misma los ejes todavía se abren en ángulo.
            if m in cam and (c>.93 and al<=max(.6,.45*e) or c>.6 and cam[m]<26): r[n].append(m)
    return r
def vecinos_a_ras(d,g):
    """Nodos con otro carril a ras a menos de 3,35 m: la rampa abierta de un paso
    inferior no puede empezar hasta que los dos se separen."""
    ns=[n for n in VEC if any(CLASE[n,m]==0 for m in VEC[n]) and n not in g];ar=STRtree([Point(n) for n in ns]);r=set()
    for n in d:
        v=[m for m in VEC[n] if m in d]
        if not v: continue
        u=(v[0][0]-n[0],v[0][1]-n[1]);l=hypot(*u) or 1
        for j in ar.query(Point(n).buffer(4.2),predicate='intersects'):
            m=ns[j];e=(m[0]-n[0],m[1]-n[1]);lat=abs(e[0]*u[1]-e[1]*u[0])/l
            if m!=n and .12<lat<3.35: r.add(n);break
    return r
def rasante(g,signo,req,d,fijos,pend,ALCANCE):
    """Envolvente con pendiente limitada; signo 1 sube, -1 baja."""
    z={n:signo*suelo(n) for n in d}
    for n,v in req.items(): z[n]=max(z.get(n,-1e9),signo*v)
    cola=[(-v,n) for n,v in z.items()];cola.sort()
    from heapq import heapify
    heapify(cola)
    while cola:
        v,n=heappop(cola);v=-v
        if v<z[n]-1e-9: continue
        for m,l in VEC[n].items():
            if m in z and v-pend*l>z[m]+1e-6: z[m]=v-pend*l;heappush(cola,(-z[m],m))
    base={n:signo*suelo(n) for n in d};lado=soldaduras(d,g) if signo>0 else {}
    # El andén manda: si la envolvente ya lo levanta, no cabe; si no, queda fijo.
    dudosos={n for n in fijos if z[n]-base[n]>.25}
    choque=[n for n in dudosos if z[n]-base[n]>(.25 if signo>0 or n in andenes([n]) else .6)];fijos=fijos-dudosos
    ns=list(z);ix={n:i for i,n in enumerate(ns)};N=len(ns)
    def tabla(de):
        k=max([len(v) for v in de]+[1]);J=np.zeros((N,k),int);W=np.zeros((N,k))
        for i,v in enumerate(de):
            for c,(j,w) in enumerate(v): J[i,c]=j;W[i,c]=w
        return J,W
    J,W=tabla([[(ix[m],1/max(.5,l)) for m,l in VEC[n].items() if m in ix] for n in ns]);S=W.sum(1);punta=(W>0).sum(1)<2
    K,V=tabla([[(ix[m],1) for m in lado.get(n,())] for n in ns]);U=V.sum(1)
    Z=np.array([z[n] for n in ns]);B=np.array([base[n] for n in ns]);R=np.array([signo*req[n]-.22 if n in req else -1e9 for n in ns]);F=np.array([n in fijos for n in ns])
    # Redondear sin comerse la rampa: a lo sumo 0,3 m por debajo de la envolvente.
    P=np.where(F,B,np.maximum(B,Z-.3))
    for _ in range(150):
        Y=np.maximum.reduce([P,.4*Z+.6*(W*Z[J]).sum(1)/np.maximum(S,1e-9),R]);Y[punta]=Z[punta]
        Y=np.where(U>0,np.maximum(B,(Y+(V*Z[K]).sum(1))/(1+U)),Y);Y[F]=B[F];Z=Y
    z=dict(zip(ns,map(float,Z)))
    h={n:z[n]-base[n] for n in z}
    # Una ladera más empinada que la rampa también separa la envolvente del
    # suelo: solo cuenta lo que está unido a la estructura.
    unidos=set();pila=[n for n in g if h[n]>.03]
    while pila:
        n=pila.pop()
        if n in unidos: continue
        unidos.add(n);pila+=[m for m in VEC[n] if m in h and h[m]>.03 and m not in unidos]
    h={n:v if n in unidos else 0 for n,v in h.items()};z={n:base[n]+h[n] for n in h}
    # Vuelve a cero en el borde del alcance y en los andenes.
    borde=[n for n in h if d[n]>ALCANCE-8 and h[n]>.25]
    p=max((abs(z[a]-z[b])/l for a in z for b,l in VEC[a].items() if b in z and l>1.5 and max(h[a],h[b])>.3),default=0)
    return {n:signo*v for n,v in h.items()},choque,borde,p
def exigencias(g,clase,todo=False,fijos=()):
    """Cotas obligadas en los puntos donde otra vía cruza por debajo (o por encima)."""
    req={};cruza=set()
    for a in g:
        for b in VEC[a]:
            if a>b or CLASE[a,b]!=clase or b not in g: continue
            s=LineString([a,b]);mia=capa_de(a,b,clase)
            for i in AO.query(s,predicate='intersects'):
                o=OTRAS[i];x=s.intersection(o['l'])
                if x.geom_type!='Point': continue
                if min(x.distance(Point(o['l'].coords[0])),x.distance(Point(o['l'].coords[-1])))<.3 and o['tm']: continue
                if clase==1 and (o['capa']>=mia or o['tunel']): continue
                if clase==2 and (o['capa']<=mia or o['puente']): continue
                q=altura(x.x,x.y)+(5.8*max(0,o['capa']) if clase==1 else 0)
                libre=(7. if x.y<5000 else 5.7) if clase==1 and en_curvo(x.x,x.y) else GALIBO
                v=q+libre+LOSA if clase==1 else q-HONDO
                cruza.add(o['nombre'])
                for n in(a,b): req[n]=(max if clase==1 else min)(req.get(n,v),v)
    if clase==1:
        for n in g:
            if en_curvo(*n): req[n]=max(req.get(n,-1e9),suelo(n)+5.7+LOSA)
        # Un anillo en segundo nivel va a una sola cota, sin toboganes entre ramales.
        alto={n for n in g for m in VEC[n] if m in g and CLASE[n,m]==1 and capa_de(n,m,1)>1}
        nivel=max((req[n] for n in alto if n in req),default=None)
        if nivel is not None:
            # Las rampas que bajan del anillo también son capa 2 en OSM: sólo cuenta lo que está junto a un cruce.
            for n in alto&set(cercanos([n for n in alto if n in req],40)): req[n]=max(req.get(n,-1e9),nivel)
    if todo:
        # 'dentro': la rampa arranca ya dentro de lo que OSM marca como túnel,
        # cuando antes de la boca no hay dónde bajar sin cortar otro carril.
        a=cercanos(list(fijos),500) if todo=='dentro' and fijos else {}
        for n in g:
            if a.get(n,1e9)<HONDO/.07+14: continue
            v=suelo(n)-HONDO;req[n]=min(req.get(n,v),v)
    return req,cruza
def zanja(g):
    """El MDT ya trae la excavación si el eje va muy por debajo de sus costados."""
    r=[]
    for a in g:
        for b in VEC[a]:
            if CLASE[a,b]!=2: continue
            l=VEC[a][b];u,v=-(b[1]-a[1])/l,(b[0]-a[0])/l
            r.append(max(altura(a[0]+u*k,a[1]+v*k) for k in(-22,-15,15,22))-suelo(a));break
    return float(np.median(r)) if r else 0

informe=[]
def resolver(clase):
    r=[]
    for g in sorted(componentes(clase),key=lambda g:-len(g)):
        largo=sum(VEC[a][b] for a in g for b in VEC[a] if a<b and CLASE[a,b]==clase)
        for alcance in(ALCANCE,350):
            r0=len(r);n0=len(informe);intentar(g,clase,largo,alcance,r)
            if len(r)>r0 or 'no termina' not in informe[-1][3] or alcance>ALCANCE: break
            del informe[n0:]
    # Dos puentes seguidos cuyas rampas se pisan se resuelven como uno solo.
    unido=True
    while unido:
        unido=False
        for i in range(len(r)):
            for j in range(i):
                a,b=({n for n,v in r[k][1].items() if abs(v)>.02} for k in(i,j))
                if len(a&b)<2: continue
                g=r[i][0]|r[j][0];viejos=(r[i],r[j]);r=[q for q in r if q not in viejos];n=len(r)
                intentar(g,clase,sum(VEC[u][v] for u in g for v in VEC[u] if u<v and CLASE[u,v]==clase),ALCANCE,r);unido=True;break
            if unido: break
    return r
# Pegados a los tableros de source/cruces/30.mjs: misma rampa y misma meseta (franja en x o en z). En la
# Autopista Sur con 68 es una sola losa: el costado que da a la calzada mixta (2, el derecho) va sin baranda.
JUNTO={'Ricaurte':(.08,1,8130,8236,0),'General Santander':(.08,0,-3124,-3031,2)}
def intentar(g,clase,largo,ALCANCE,r):
    if hecho(g,YA1 if clase==1 else YA2): informe.append((clase,round(largo),lugar(g),'ya existe'));return
    if clase==2 and zanja(g)>3: informe.append((clase,round(largo),lugar(g),'el MDT ya trae la zanja'));return
    d=cercanos(g,ALCANCE);fijos=andenes(d)|(vecinos_a_ras(d,g) if clase==2 else set());mejor=None
    ops=[(False,PENDIENTE),(False,.075),(False,.08)] if clase==1 else [(True,PENDIENTE),(True,.075),('dentro',.07),('dentro',.078),(False,PENDIENTE),(False,.075),(False,.08)]
    junto=JUNTO.get(lugar(g).split(' (')[0]) if clase==1 else None
    if junto: ops=[(False,junto[0])]
    for todo,p in ops:
        req,cruza=exigencias(g,clase,todo,fijos)
        if junto:
            tope=max(req.values())
            for n in g:
                if junto[2]<n[junto[1]]<junto[3]: req[n]=tope
        if clase==2 and not req: continue
        h,ch,bo,pe=rasante(g,1 if clase==1 else -1,req,d,fijos,p,ALCANCE)
        nota=(len(ch)+len(bo)+(pe>.085),pe)
        if mejor is None or nota<mejor[0]: mejor=(nota,h,ch,bo,pe,cruza,todo)
        if not nota[0]: break
    if mejor is None: informe.append((clase,round(largo),lugar(g),'nada cruza: queda a ras'));return
    _,h,ch,bo,pe,cruza,todo=mejor;m=max(map(abs,h.values()))
    txt=f"|h| máx {m:.1f} m, pendiente {pe*100:.1f} %, cruza {', '.join(sorted(cruza)) or 'solo cauce o zanja'}"
    pz=[NOMP[i] for n in ch for i in AP.query(Point(n).buffer(3.4),predicate='intersects')]
    # Hasta 4 nodos (unos 14 m) junto al carril que se separa: el pretil roza su borde.
    if bo or pz or len(ch)>4:
        q=ch or bo
        informe.append((clase,round(largo),lugar(g),f"NO CABE: {('choca con el andén de '+pz[0] if pz else 'la rampa empezaría pegada a otro carril a ras') if ch else 'la rampa no termina'} ({len(q)} nodos); {txt}"));return
    alto=sum(l for a in h for b,l in VEC[a].items() if b in h and a<b and min(h[a],h[b])>3.1)
    if clase==1 and alto>max(largo+150,1.35*largo): informe.append((clase,round(largo),lugar(g),f'NO CABE: en la ladera quedaría un viaducto de {alto:.0f} m; '+txt));return
    if m<.12: informe.append((clase,round(largo),lugar(g),'queda a ras; '+txt));return
    informe.append((clase,round(largo),lugar(g),'hecho; '+txt));r.append((g,h,lugar(g)))

# ---------------------------------------------------------------- mallas
ANCHO=lambda c:1.95 if c<2 else 3.3
def cadenas(h):
    """Tramos sin bifurcación donde la rasante se separa del terreno."""
    E=defaultdict(set)
    for a in h:
        for b in VEC[a]:
            if b in h and max(abs(h[a]),abs(h[b]))>.03: E[a].add(b);E[b].add(a)
    orden={}
    for _,_,p in TRAMOS:
        for a,b in zip(p,p[1:]): orden[a,b]=1
    usadas=set();r=[]
    def seguir(a,b):
        c=[a,b];usadas.add(frozenset((a,b)))
        while len(E[c[-1]])==2:
            n=next(m for m in E[c[-1]] if m!=c[-2])
            if frozenset((c[-1],n)) in usadas: break
            usadas.add(frozenset((c[-1],n)));c.append(n)
        return c
    for a in [n for n in E if len(E[n])!=2]+list(E):
        for b in list(E[a]):
            if frozenset((a,b)) in usadas: continue
            c=seguir(a,b)
            if (c[1],c[0]) in orden and (c[0],c[1]) not in orden: c.reverse()
            q=[c[0]]
            for n in c[1:-1]:
                if dist(n,q[-1])>2.2 and dist(n,c[-1])>1.2: q.append(n)
            r.append(q+[c[-1]])
    return r
def abiertos(cs,h):
    """Costados sin baranda ni muro donde el tablero vecino está a la misma cota."""
    ejes=[(LineString(c),ANCHO(CARR.get((c[0],c[1]),1) if (c[0],c[1]) in CARR else 1)) for c in cs];ar=STRtree([l for l,_ in ejes]);sal=[]
    for k,c in enumerate(cs):
        f=[]
        for i,n in enumerate(c):
            a,b=c[max(0,i-1)],c[min(len(c)-1,i+1)];l=dist(a,b) or 1;u,v=-(b[1]-a[1])/l,(b[0]-a[0])/l;m=0
            for bit,s in((1,-1),(2,1)):
                p=Point(n[0]+u*s*(ejes[k][1]-.05),n[1]+v*s*(ejes[k][1]-.05))
                for j in ar.query(p.buffer(3.4),predicate='intersects'):
                    if j==k or ejes[j][0].distance(p)>ejes[j][1]-.02: continue
                    q=min(cs[j],key=lambda q:dist(q,(p.x,p.y)))
                    if abs(suelo(q)+h[q]-suelo(n)-h[n])<1.3: m|=bit;break
            f.append(m)
        sal.append(f)
    return sal
def pilares(c,h,w,mio):
    """Pilas cada 26 m donde haya altura, fuera de calzadas y carriles exclusivos."""
    r=[];s=0;ult=-14;ac=[0]
    for a,b in zip(c,c[1:]): ac.append(ac[-1]+dist(a,b))
    def libre(k):
        a,b=c[max(0,k-1)],c[min(len(c)-1,k+1)];l=dist(a,b) or 1;u,v=-(b[1]-a[1])/l,(b[0]-a[0])/l;m=0
        for bit,sg in((1,-1),(2,1)):
            d=max(.65,w-.9)*sg;p=Point(c[k][0]+u*d,c[k][1]+v*d);ok=True
            for i in AO.query(p.buffer(9),predicate='intersects'):
                o=OTRAS[i]
                if o['tunel'] or o['tm'] and o['puente']: continue
                if o['l'].distance(p)<(1.75 if o['tm'] else o['medio'])+.95: ok=False
            if ok and len(AP.query(p.buffer(1.4),predicate='intersects')): ok=False
            if ok: m|=bit
        return m
    k=0
    while k<len(c):
        if h[c[k]]>3.1 and ac[k]-ult>=26:
            for j in range(k,min(len(c),k+9)):
                m=libre(j) if h[c[j]]>3.1 else 0
                if m: r.append([j,m]);ult=ac[j];k=j;break
            else: k+=8
        k+=1
    return r,max([b-a for a,b in zip([next((ac[i] for i in range(len(c)) if h[c[i]]>3.1),0)]+[ac[j] for j,_ in r],[ac[j] for j,_ in r]+[next((ac[i] for i in range(len(c)-1,-1,-1) if h[c[i]]>3.1),0)])],default=0)
def exportar(P1,P2):
    tab=[];ras={};luz=0
    todos=[(c,h,n) for g,h,n in P1 for c in cadenas(h)]
    H={k:v for _,h,_ in P1 for k,v in h.items() if v>0};ceros=defaultdict(float,H)
    ab=abiertos([c for c,_,_ in todos],ceros) if todos else []
    for (c,h,nombre),f in zip(todos,ab):
        n=CARR.get((c[0],c[1]),1);n=max(CARR.get((a,b),1) for a,b in zip(c,c[1:]));w=ANCHO(n);n=min(2,n)
        eje=[[x,z,round(h[x,z],3) if h[x,z]>.012 else 0]+([w,m] if m else []) for (x,z),m in zip(c,f)]
        abre=JUNTO.get(nombre.split(' (')[0],(0,)*5)[4]
        if abre: eje=[[*q[:3],w,(q[4] if len(q)>4 else 0)|abre] for q in eje]
        pil,vano=pilares(c,h,w,None);luz=max(luz,vano)
        a=b=-1
        if eje[0][2]<.3:
            a=0
            while a+1<len(eje) and eje[a+1][2]<2.3: a+=1
        if eje[-1][2]<.3:
            b=len(eje)-1
            while b>0 and eje[b-1][2]<2.3: b-=1
        t=['Troncal',nombre,n,w,1,True,True,eje,pil];tab.append(t)
        ras[f'Troncal|{nombre}|{eje[0][0]:g},{eje[0][1]:g}']=[[q[2] for q in eje],a,b]
        for i in range(1,len(c)):
            m=min(h[c[i-1]],h[c[i]])
            if .35<m<4.2:
                for k in AO.query(LineString([c[i-1],c[i]]),predicate='intersects'):
                    o=OTRAS[k]
                    if o['capa']==0 and not o['tm'] and not o['tunel']: informe.append((1,0,nombre,f"la rampa ({m:.1f} m) corta {o['nombre']} en ({c[i][0]:.0f},{c[i][1]:.0f})"))
        if vano>62: informe.append((1,round(vano),nombre,'vano largo sin pila posible'))
    pasos=[];huecos=defaultdict(list)
    for g,h,nombre in P2:
        cs=cadenas(h);f=abiertos(cs,h);rutas=[]
        for c,m in zip(cs,f):
            n=max(CARR.get((a,b),1) for a,b in zip(c,c[1:]));w=ANCHO(n)
            cub=[i for i in range(1,len(c)) if CLASE.get((c[i-1],c[i]),2)==2 and min(-h[c[i-1]],-h[c[i]])>4.7]
            e,s=(cub[0]-1,cub[-1]) if cub else (0,0)
            eje=[[x,z,round(h[x,z],3) if h[x,z]<-.012 else 0]+([k] if k else []) for (x,z),k in zip(c,m)]
            rutas.append([w,min(2,n),True,e,s,eje])
            for i in range(1,len(c)):
                if e<i<=s or min(h[c[i-1]],h[c[i]])>-.07: continue
                p=LineString([c[i-1],c[i]]).buffer(w+.12,cap_style='flat',join_style='mitre')
                for u in range(floor((p.bounds[0]+128)/256),floor((p.bounds[2]+128)/256)+1):
                    for v in range(floor((p.bounds[1]+243)/256),floor((p.bounds[3]+243)/256)+1): huecos[u,v].append(p.union(Point(c[i]).buffer(w+.1)))
                l=LineString([c[i-1],c[i]])
                for k in AO.query(l,predicate='intersects'):
                    o=OTRAS[k]
                    if o['capa']==0 and not o['tm'] and not o['puente'] and min(h[c[i-1]],h[c[i]])<-.6: informe.append((2,0,nombre,f"la rampa abierta corta {o['nombre']} en ({c[i][0]:.0f},{c[i][1]:.0f})"))
        pasos.append(['TransMilenio · '+nombre.split(' (')[0],rutas])
    mascaras={}
    for (u,v),ps in sorted(huecos.items()):
        x0,z0=u*256-128,v*256-243;q=union_all(ps).intersection(box(x0,z0,x0+256,z0+256))
        if q.is_empty: continue
        a,b,c,d=q.bounds;i,j=floor((a-x0)*4),floor((b-z0)*4);w,h=ceil((c-x0)*4)-i,ceil((d-z0)*4)-j;ray=[]
        for k in range(h):
            y=z0+(k+j+.5)/4;fila=q.intersection(LineString([(a-1,y),(c+1,y)]))
            for l in getattr(fila,'geoms',[fila]):
                if l.geom_type!='LineString' or l.is_empty: continue
                ini=max(0,ceil((l.bounds[0]-x0)*4-i-.5));fin=min(w,ceil((l.bounds[2]-x0)*4-i-.5))
                if fin>ini: ray+=[k*w+ini,fin-ini]
        mascaras[f'{u}_{v}']=[x0+i/4,z0+j/4,w,h,ray]
    # Puentes y túneles de OSM que aquí van a ras: necesitan losa como cualquier tramo.
    alto=defaultdict(float)
    for _,h,_ in P1+P2:
        for n,v in h.items(): alto[n]=v if abs(v)>abs(alto[n]) else alto[n]
    ras_=[]
    for clase,c,p in TRAMOS:
        if clase not in(1,2): continue
        ya=[l.buffer(2.6) for l in (YA1 if clase==1 else YA2) if l.distance(LineString(p))<3];ya=union_all(ya) if ya else None;act=[]
        for a,b in zip(p,p[1:]):
            bien=max(abs(alto[a]),abs(alto[b]))<.12 and a!=b and not (ya and ya.contains(LineString([a,b])))
            if bien: act=act+[b] if act else [a,b]
            if (not bien or b==p[-1]) and act:
                l=LineString(act).simplify(.02)
                if l.length>1: ras_.append([[[round(x,2),round(z,2)] for x,z in l.coords],min(2,c)])
                act=[]
    j=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
    (ROOT/'dist/estructurasTM.js').write_text(
'// Puentes y pasos inferiores de la troncal. Ejes © colaboradores de OpenStreetMap (ODbL).\n'
'// Generado por source/transmilenio/estructuras.py. Rasante estimada sobre el MDT, no levantada.\n'
'// Mismo formato de tableros.js: [grupo,nombre,carriles,semiancho,capa,bus,sentido,eje [x,z,h,borde,lados abiertos],pilas].\n'
'export const tablerosTM=[\n'+',\n'.join(map(j,tab))+'\n]\n'
'// [cotas, último punto del terraplén de entrada, primero del de salida], como rasantesTableros.js.\n'
'export const rasantesTM='+j(ras)+'\n'
'// Mismo formato de pasosInferiores: [nombre,[[semiancho,carriles,bus,entrada,salida,eje [x,z,h,lados abiertos]]]].\n'
'export const pasosTM=[\n'+',\n'.join(map(j,pasos))+'\n]\n'
'export const excavacionesTM='+j(mascaras)+'\n'
'// Tramos que en OSM son puente o túnel y aquí van a ras: [puntos, carriles].\n'
'export const calzadasRas=[\n'+',\n'.join(map(j,ras_))+'\n]\n')
    print('a ras',round(sum(LineString(q[0]).length for q in ras_)),'m')
    print('estructurasTM.js',(ROOT/'dist/estructurasTM.js').stat().st_size//1024,'KB;',len(tab),'tableros,',len(pasos),'pasos,',len(mascaras),'celdas; vano máximo',round(luz))
if __name__=='__main__':
    P1=resolver(1);TABLERO.update({n:v for _,h,_ in P1 for n,v in h.items() if v>.05});P2=resolver(2);TABLERO.clear();exportar(P1,P2)
    for i in informe: print('PT'[i[0]-1],*i[1:])
