"""Genera dist/accesosTM.js: puentes peatonales y cruces a nivel de las estaciones.

Uso: accesos.py referencia.json vias.json previas.json [id ...]   (ver README.md)
 referencia.json trae los polígonos de puentes del IDU y vias.json (source/transmilenio/vias_accesos.py)
 los ejes peatonales y vehiculares de OSM con sus nodos. previas.json son las pasarelas
 que ya tenía el juego (previas_accesos.mjs). La planta sale de dist/plantaTM.js.
Cada red se arma con los ejes OSM, se une a las bocas y se resuelve su perfil:
meseta sobre calzadas y cubiertas, andén de la calle y cota de la estación como
apoyos, y rampas y escaleras repartidas entre ellos (sistema lineal).
"""
import json,subprocess,sys,shutil
from collections import defaultdict
from heapq import heappush,heappop
from itertools import count
from math import atan2,ceil,cos,dist,hypot,inf,pi,sin
from pathlib import Path
import numpy as np
from shapely import STRtree
from shapely.geometry import LineString,Point,Polygon
sys.path.insert(0,str(Path(__file__).parent))
from entorno_accesos import ACERA,ROOT,altura,calzadas,plantas
from casos_accesos import BAJADAS,CASOS,RAMALES
import cruces_accesos
NODE=next((str(p) for p in sorted(Path.home().glob('.nvm/versions/node/v2[4-9]*/bin/node'),reverse=True)),None) or shutil.which('node')
PEATONAL={'footway','steps','path','pedestrian','corridor','cycleway'}
ALTO=5.9; CUBIERTA=4.3+.56; CUBIERTA_PORTAL=6.5+.56
RAMPA=.125; ESCALERA=.64

def proyecta(p,a,b):
    dx,dz=b[0]-a[0],b[1]-a[1]; l=dx*dx+dz*dz
    t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l)) if l else 0
    q=(a[0]+dx*t,a[1]+dz*t); return dist(p,q),t,q
def cruce(a,b,c,d):
    ux,uz=b[0]-a[0],b[1]-a[1]; vx,vz=d[0]-c[0],d[1]-c[1]; det=ux*vz-uz*vx; L=dist(a,b)*dist(c,d)
    if not L or abs(det)/L<.3: return None
    x,z=c[0]-a[0],c[1]-a[1]; t,u=(x*vz-z*vx)/det,(x*uz-z*ux)/det
    return (t,abs(det)/L) if 0<=t<=1 and 0<=u<=1 else None

class Red:
    """Grafo de tramos rectos. Cada arista: [a,b,tipo,ancho,vía]."""
    def __init__(s): s.n={}; s.e=[]; s.id=count(1); s.fijo={}; s.boca={}; s.meseta=set()
    def nodo(s,p,k=None):
        if k is None:
            for i,q in s.n.items():
                if dist(p,q)<.05: return i
            k='n%d'%next(s.id)
        s.n.setdefault(k,(float(p[0]),float(p[1]))); return k
    def une(s,a,b,tipo,w,via=0):
        if a!=b and dist(s.n[a],s.n[b])>.02: s.e.append([a,b,tipo,w,via])
    def grado(s):
        g=defaultdict(list)
        for e in s.e: g[e[0]].append(e); g[e[1]].append(e)
        return g
    def limpia(s):
        v={k for e in s.e for k in e[:2]}; s.n={k:p for k,p in s.n.items() if k in v}
    def cercano(s,p,tope=inf,salvo=()):
        m=(tope,None,None)
        for e in s.e:
            if e[4] in salvo: continue
            d,t,q=proyecta(p,s.n[e[0]],s.n[e[1]])
            if d<m[0]: m=(d,e,q)
        return m
    def empalme(s,p,tope):
        """Nodo de la red en p: uno existente o el corte de la arista más próxima."""
        for k,q in s.n.items():
            if dist(p,q)<min(tope,.9): return k
        d,e,q=s.cercano(p,tope)
        if e is None: return None
        a,b,t,w,v=e
        for k in(a,b):
            if dist(s.n[k],q)<.6: return k
        k=s.nodo(q); s.e.remove(e); s.e+=[[a,k,t,w,v],[k,b,t,w,v]]; return k
    def quita_cola(s,k,dentro):
        """Recorta desde la punta k mientras dentro(punto) sea cierto."""
        while True:
            g=s.grado();
            if len(g[k])!=1 or not dentro(s.n[k]): return k
            e=g[k][0]; o=e[1] if e[0]==k else e[0]
            a,b=s.n[k],s.n[o]; n=max(1,ceil(dist(a,b)/.3)); en=lambda i:(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)
            i=next((i for i in range(n+1) if not dentro(en(i))),None)
            if i is None: s.e.remove(e); k=o; continue
            hi=i/n
            q=s.nodo((a[0]+(b[0]-a[0])*hi,a[1]+(b[1]-a[1])*hi)); s.e.remove(e); s.une(q,o,*e[2:]); return q

def armar(f,vias,nodos_via,caso):
    """Ejes OSM elevados conectados a la estación, más los trazos a mano del caso."""
    R=Red(); bocas=[(i,q) for i,q in enumerate(f['entradas']) if q[4]]
    quitar=caso.get('quitar',[]); solo=caso.get('solo')
    def sirve(v):
        id_,t,p=v; h=t['highway']
        if h not in PEATONAL or t.get('tunnel') or t.get('layer','0').startswith('-') or len(p)<2: return 0
        if any(str(id_).endswith(str(q)) for q in quitar): return 0
        if solo is not None: return 1 if any(str(id_).endswith(str(q)) for q in solo) else 0
        if t.get('bridge','no')!='no' or t.get('layer','0')!='0': return 1
        l=sum(dist(a[1:],b[1:]) for a,b in zip(p,p[1:]))
        return 2 if l<70 and (h=='steps' or t.get('incline') or t.get('layer')=='0' or t.get('ramp')=='yes') else 0
    centro=[q[:2] for _,q in bocas]
    usadas={}; cola=[]
    for k,v in enumerate(vias):
        if sirve(v)==1 and (solo is not None or any(str(v[0]).endswith(str(q)) for q in caso.get('mas',[])) or min(LineString([p[1:] for p in v[2]]).distance(Point(c)) for c in centro)<caso.get('radio',24)): usadas[k]=1; cola.append(k)
    while cola:
        k=cola.pop()
        for i,_,_ in vias[k][2]:
            for m in nodos_via[i]:
                if m in usadas or not sirve(vias[m]): continue
                if sirve(vias[m])==2 and i not in(vias[m][2][0][0],vias[m][2][-1][0]): continue
                if min(dist(p[1:],c) for p in vias[m][2] for c in centro)>200: continue
                usadas[m]=1; cola.append(m)
    for k in usadas:
        id_,t,p=vias[k]; tipo='steps' if t['highway']=='steps' else 'footway'
        for a,b in zip(p,p[1:]): R.une(R.nodo(a[1:],a[0]),R.nodo(b[1:],b[0]),tipo,None,id_)
    R.limpia()
    # Puntas a pocos centímetros de otra vía: el dibujo de OSM no siempre comparte nodo.
    for k in [k for k,v in R.grado().items() if len(v)==1]:
        for m,q in list(R.n.items()):
            if m!=k and k in R.n and dist(R.n[k],q)<.7:
                for e in R.e: e[0]=m if e[0]==k else e[0]; e[1]=m if e[1]==k else e[1]
                R.e=[e for e in R.e if e[0]!=e[1]]; R.limpia()
    # OSM a veces comparte nodo entre el tablero y la rampa que pasa por debajo.
    for v,x,z in caso.get('separar',[]):
        k=min(R.n,key=lambda k:dist(R.n[k],(x,z))); n='x%d'%next(R.id); R.n[n]=R.n[k]
        for e in R.e:
            if str(e[4]).endswith(str(v)): e[0]=n if e[0]==k else e[0]; e[1]=n if e[1]==k else e[1]
    for x,z,dx,dz in caso.get('mueve',[]):
        k=min(R.n,key=lambda k:dist(R.n[k],(x,z))); R.n[k]=(R.n[k][0]+dx,R.n[k][1]+dz)
    for v,x,z,t in caso.get('tipos',[]):
        for e in R.e:
            a,b=R.n[e[0]],R.n[e[1]]
            if str(e[4]).endswith(str(v)) and proyecta((x,z),a,b)[0]<1.5: e[2]=t
    # Colas de menos de 2,5 m que sobran junto a un cruce de ramales.
    g=R.grado()
    for e in list(R.e):
        for a,b in(e[:2],e[1::-1]):
            if len(g[a])==1 and len(g[b])>2 and dist(R.n[a],R.n[b])<2.5 and e in R.e: R.e.remove(e)
    R.limpia()
    return R,bocas

def en_boca(f,p):
    """('b',boca,avance,lateral) son coordenadas de la boca: hacia afuera y hacia la derecha."""
    if p[0]!='b': return p
    x,z,a=f['entradas'][p[1]][:3]; return (x+sin(a)*p[2]+cos(a)*p[3],z-cos(a)*p[2]+sin(a)*p[3])
def borrar(R,rects):
    for x,z,a,l,w in rects:
        c,s=cos(a),sin(a); g=Polygon([(x+u*c-v*s,z+u*s+v*c) for u,v in((-w/2,-l/2),(w/2,-l/2),(w/2,l/2),(-w/2,l/2))])
        for e in list(R.e):
            q=LineString([R.n[e[0]],R.n[e[1]]])
            if not q.intersects(g): continue
            R.e.remove(e); r=q.difference(g)
            for h in getattr(r,'geoms',[r]):
                if h.is_empty or h.length<1.2: continue
                a_,b_=h.coords[0],h.coords[-1]; ks=[next((k for k in e[:2] if dist(R.n[k],p)<.02),None) or R.nodo(p) for p in(a_,b_)]; R.une(*ks,*e[2:])
    R.limpia()
def trazos(R,f,caso):
    for t in caso.get('trazos',[]):
        tipo,w,ps=t[:3]; suelto=[p[0]=='b' and 0<=p[2]<3.6 for p in ps]; ps=[en_boca(f,p) for p in ps]; ks=[]
        for i,p in enumerate(ps):
            k=None
            if i in(0,len(ps)-1) and not suelto[i]: k=R.empalme(p,t[3] if len(t)>3 else 1.6)
            ks.append(k or R.nodo(p))
        for a,b in zip(ks,ks[1:]): R.une(a,b,tipo,w,'mano')

def unir_bocas(R,f,bocas,caso,piezas):
    for i,q in bocas:
        x,z,a,w,_,pz=q; u,v=sin(a),-cos(a); en=lambda s,l=0:(x+u*s-v*l,z+v*s+u*l)
        s_=lambda p:(p[0]-x)*u+(p[1]-z)*v; l_=lambda p:-(p[0]-x)*v+(p[1]-z)*u
        # Lo que OSM sigue dibujando dentro del acceso ya es piso de la estación.
        def dentro(p):
            if -9<s_(p)<2.9 and abs(l_(p))<w/2+2.2: return True
            c=Point(p)
            # Eje corrido unos metros que sigue a lo largo del acceso, por detrás de la boca.
            if s_(p)<2.9 and abs(l_(p))<w/2+3.2 and dist(p,(x,z))<45 and any(g.distance(c)<3 for g in piezas): return True
            return any(g.contains(c) for g in piezas) and dist(p,(x,z))<caso.get('dentro',45)
        G=R.grado(); puntas=[k for k in G if len(G[k])==1 and k not in R.boca and k not in R.junta]
        for k in puntas:
            if k in R.n and dentro(R.n[k]): R.quita_cola(k,dentro)
        R.limpia()
        W=min(caso.get('ancho',{}).get(i,3.0),w-.25)
        I,M,L=(R.nodo(en(s)) for s in(-.45,0,1.3))
        for k,s in((I,0),(M,1),(L,2)): R.boca[k]=(i,s)
        G=R.grado(); cand=[]
        for k in G:
            if len(G[k])==1 and k not in R.boca and k not in R.junta:
                d=dist(R.n[k],en(1.3))
                tramo=LineString([R.n[k],en(1.3)])
                if d<caso.get('alcance',35) and s_(R.n[k])>-1 and not any(g.intersection(tramo).length>.5 for g in piezas): cand.append((d,k))
        cand.sort()
        if not cand:
            d,e,p=R.cercano(en(1.3),caso.get('alcance',35))
            if e is None: print('  boca sin red',f['id'],f['nombre'],i);
            else: cand=[(d,R.empalme(p,1))]
        R.une(I,M,'footway',W,'boca'); R.une(M,L,'footway',W,'boca')
        for d,k in cand[:1]+[c for c in cand[1:] if c[0]<min(9,cand[0][0]+6)]:
            e=R.grado()[k][0]; R.une(L,k,'footway',min(W,e[3] or 9),'enlace')

def anchos(R,idu):
    """Ancho útil de cada tramo según el polígono del IDU; carriles vecinos se reparten."""
    P=[Polygon(q).buffer(0) for q in idu]
    for e in R.e:
        if e[3]: continue
        a,b=R.n[e[0]],R.n[e[1]]; l=dist(a,b); nx,nz=(b[1]-a[1])/l,-(b[0]-a[0])/l; ws=[]
        for t in(.25,.5,.75):
            m=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t); r=LineString([(m[0]-nx*7,m[1]-nz*7),(m[0]+nx*7,m[1]+nz*7)])
            for g in P:
                c=g.intersection(r)
                for h in getattr(c,'geoms',[c]):
                    if h.length>1.2 and h.distance(Point(m))<4.2: ws.append((h.distance(Point(m)),h.length))
        w=sorted(h for _,h in ws)[len(ws)//2] if ws else 2.6
        if w>4.1: w=w/2
        e[3]=round(max(2.4,min(3.4,w))-(.3 if e[2]=='steps' else 0),2)
    for i,e in enumerate(R.e):
        a,b=R.n[e[0]],R.n[e[1]]; l=dist(a,b)
        if l<2.5: continue
        for o in R.e[:i]:
            c,d=R.n[o[0]],R.n[o[1]]; m=dist(c,d)
            if m<2.5 or set(e[:2])&set(o[:2]): continue
            if abs((b[0]-a[0])*(d[0]-c[0])+(b[1]-a[1])*(d[1]-c[1]))/(l*m)<.96: continue
            t=[((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/l for q in(c,d)]
            solape=min(l,max(t))-max(0,min(t))
            if solape<1.5: continue
            h=min(proyecta((a[0]+(b[0]-a[0])*s/l,a[1]+(b[1]-a[1])*s/l),c,d)[0] for s in(max(0,min(t)),min(l,max(t))))
            if h<(e[3]+o[3])/2+.05:
                k=max(1.45,h-.06); e[3]=round(min(e[3],k),2); o[3]=round(min(o[3],k),2)

def subdividir(R,paso=2.4):
    for e in list(R.e):
        a,b=R.n[e[0]],R.n[e[1]]; n=ceil(dist(a,b)/paso)
        if n<2: continue
        R.e.remove(e); k=e[0]
        for i in range(1,n+1):
            m=e[1] if i==n else R.nodo((a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n),'s%d'%next(R.id)); R.e.append([k,m,*e[2:]]); k=m

def distancias(R,origen):
    g=R.grado(); d=dict(origen); cola=[(v,str(k),k) for k,v in origen.items()]; cola.sort()
    while cola:
        v,_,k=heappop(cola)
        if v>d[k]: continue
        for e in g[k]:
            o=e[1] if e[0]==k else e[0]; n=v+dist(R.n[k],R.n[o])
            if n<d.get(o,inf): d[o]=n; heappush(cola,(n,str(o),o))
    return d

class Mundo:
    def __init__(s,ref,fichas,cotas,cajas):
        s.cal=[(a,b,w,n,c) for a,b,w,n,c in calzadas(cajas)]
        s.cal+= [(a,b,1.75*max(1,int(v[1]) if v[1].isdigit() else 1),9 if v[0]==1 else -2 if v[0]==2 else 0,9) for v in ref['vias'] for a,b in zip(v[4],v[4][1:]) if dist(a,b)>.05]
        s.cal=[c for c in s.cal if c[3]!=-2]
        s.T=STRtree([LineString(c[:2]) for c in s.cal])
        s.pz=[(Polygon(p[1]),p[0],f['id'],k) for f in fichas for k,p in enumerate(f['piezas'])]; s.P=STRtree([p[0] for p in s.pz]); s.cotas=cotas
        s.R=STRtree([LineString(r) for r in s.rieles]) if s.rieles else None
    rieles=[]
    def riel(s,p,m): return s.R is not None and len(s.R.query(Point(p).buffer(m),predicate='intersects'))>0
    def cruces(s,a,b):
        for i in s.T.query(LineString([a,b]),predicate='intersects'):
            c=s.cal[i]; r=cruce(a,b,c[0],c[1])
            if r and c[3]<=0: yield c,r
    def calzada(s,p,margen):
        """Distancia al borde de la calzada más cercana que quede por debajo, menos el margen."""
        return min((proyecta(p,s.cal[i][0],s.cal[i][1])[0]-s.cal[i][2] for i in s.T.query(Point(p).buffer(12))),default=99)-margen
    def cubierta(s,p):
        r=0
        for i in s.P.query(Point(p),predicate='intersects'):
            g,t,id_,k=s.pz[i]; r=max(r,s.cotas[str(id_)]['piezas'][k]+(CUBIERTA_PORTAL if t==5 else CUBIERTA))
        return r

def perfil(R,M,f,caso,refs0=None):
    """Cotas absolutas de todos los nodos."""
    cotas=M.cotas[str(f['id'])]['bocas']; g=R.grado(); pide={}
    def exige(k,h):
        if k not in R.boca: pide[k]=max(h,pide.get(k,-inf))
    # Mínimos: calzadas que cruza la red y cubiertas de estación bajo el tablero.
    for a,b,*_ in R.e:
        if a in R.boca or b in R.boca: continue
        for c,(t,seno) in M.cruces(R.n[a],R.n[b]):
            d0=dist(R.n[a],R.n[b]); r=(c[2]+.6)/seno
            for k,v in distancias(R,{a:t*d0,b:(1-t)*d0}).items():
                if v<=r+1.2 and proyecta(R.n[k],c[0],c[1])[0]<c[2]+1.3: exige(k,altura(*R.n[k])+ALTO)
    for k,p in R.n.items():
        c=M.cubierta(p)
        if c: exige(k,c)
    for p,h in caso.get('minimo',[]): exige(min(R.n,key=lambda k:dist(R.n[k],p)),altura(*p)+h)
    if not pide and not refs0:
        k=max((k for k in R.n if k not in R.boca),key=lambda k:altura(*R.n[k])); exige(k,altura(*R.n[k])+ALTO); print('  sin cruces',f['id'])
    # Terreno casi plano: tablero a nivel.
    if pide and max(pide.values())-min(pide.values())<.55: pide=dict.fromkeys(pide,max(pide.values()))
    fijo={k:cotas[i][s] for k,(i,s) in R.boca.items()}
    if refs0:
        techo=max(altura(x,z)+(r[0] if r else ALTO) for x,z,*r in refs0)
        for k in R.junta: fijo[k]=techo
        pide={k:min(v,techo) for k,v in pide.items()}
    R.calle=[k for k,v in g.items() if len(v)==1 and k not in fijo and k not in pide]
    for k in R.calle: fijo[k]=altura(*R.n[k])+ACERA
    for p,h in caso.get('cotas',[]):
        k=min(R.n,key=lambda k:dist(R.n[k],p)); fijo[k]=altura(*R.n[k])+h
    if pide and not refs0: k=max(pide,key=pide.get); fijo[k]=pide[k]
    base=set(fijo); peso=[1 if e[2]=='steps' else 30 for e in R.e]; largo=[dist(R.n[e[0]],R.n[e[1]]) for e in R.e]
    for vuelta in range(70):
        libre=[k for k in R.n if k not in fijo]; ix={k:i for i,k in enumerate(libre)}
        A=np.zeros((len(libre),)*2); B=np.zeros(len(libre))
        for (a,b,*_r),c,l in zip(R.e,peso,largo):
            for p,q in((a,b),(b,a)):
                if p in ix:
                    A[ix[p],ix[p]]+=c/l
                    if q in ix: A[ix[p],ix[q]]-=c/l
                    else: B[ix[p]]+=c/l*fijo[q]
        h=dict(fijo); h.update(zip(libre,np.linalg.solve(A,B) if libre else []))
        cambia=False
        falta=[(max(pide.get(k,-inf),altura(*R.n[k])+ACERA)-h[k],k) for k in libre]
        d,k=max(falta,key=lambda t:t[0],default=(0,None))
        if d>.012: fijo[k]=h[k]+d; cambia=True
        for i,e in enumerate(R.e):
            m=abs(h[e[0]]-h[e[1]])/largo[i]; lim=.54 if e[2]=='steps' else .115
            if m>lim*1.03: peso[i]*=min(3,(m/lim)**1.3); cambia=True
        if not cambia: break
    R.h={k:float(v) for k,v in h.items()}; R.alto=max(R.h.values()); R.meseta={k for k in fijo if k in pide}
    if refs0: R.refs=refs0; R.alto=techo
    else:
        k=max(R.h,key=R.h.get); p=[round(v,2) for v in R.n[k]]; R.refs=[[*p,round(R.h[k]-altura(*p),3),1]]; R.alto=altura(*p)+R.refs[0][2]
    escaleras(R)

def rama(R,k):
    """Desde una punta de calle hasta el primer nudo o apoyo: nodos y largos de rampa y escalera."""
    g=R.grado(); c=[k]; r=e_=0; e=g[k][0]
    while True:
        k=e[1] if e[0]==c[-1] else e[0]; l=dist(R.n[c[-1]],R.n[k])
        if e[2]=='steps': e_+=l
        else: r+=l
        c.append(k)
        if len(g[k])!=2 or k in R.meseta or k in R.junta or k in R.boca: return c,r,e_
        e=next(o for o in g[k] if c[-2] not in o[:2] or o is not e)
        if c[-2] in e[:2] and len(g[k])==2: e=[o for o in g[k] if o is not e][0]
def alargar(R,M):
    """Rampas de calle más empinadas que RAMPA: se prolongan, dan la vuelta o terminan en escalera."""
    n=0
    for k in list(R.calle):
        c,l,esc=rama(R,k)
        h=lambda q:R.h[q]
        dh=h(c[-1])-(altura(*R.n[k])+ACERA)
        if dh<=l*.135+esc*ESCALERA*.95: continue
        e=R.grado()[k][0]; w=e[3]; a=R.n[c[1]]; b=R.n[k]; L=dist(a,b); u=((b[0]-a[0])/L,(b[1]-a[1])/L)
        tipo=e[2]; falta=(dh-.118*l)/.52-esc if tipo=='steps' else (dh-.52*esc)/.118-l
        def ruta(ps):
            q=LineString(ps)
            if q.length<.1: return True
            for i in range(int(q.length/1.2)+2):
                p=q.interpolate(min(q.length,i*1.2)).coords[0]
                if M.calzada(p,w/2)<.1 or M.P.query(Point(p).buffer(w/2),predicate='intersects').size: return False
            z=q.buffer(w/2-.1)
            return not any(z.intersects(LineString([R.n[o[0]],R.n[o[1]]]).buffer(o[3]/2-.1)) for o in R.e if k not in o[:2] and o[0] not in c[:3] and o[1] not in c[:3])
        fin=(b[0]+u[0]*falta,b[1]+u[1]*falta); nuevo=None
        if ruta([(b[0]+u[0]*.3,b[1]+u[1]*.3),fin]): nuevo=[fin]
        else:
            o=w+.12
            for lado in(1,-1):
                v=(-u[1]*lado*o,u[0]*lado*o); q=(b[0]+v[0],b[1]+v[1]); f_=max(.5,falta-o); r=(q[0]-u[0]*f_,q[1]-u[1]*f_)
                if ruta([(q[0]+v[0]*.05,q[1]+v[1]*.05),(r[0]+v[0]*.05,r[1]+v[1]*.05)]): nuevo=[q,r]; break
        if nuevo:
            m=k
            for p in nuevo: j=R.nodo(p); R.une(m,j,tipo,w,'alargue'); m=j
            n+=1; print('   alargada',[round(v) for v in b],tipo,'+%.1f m'%falta,'vuelta' if len(nuevo)>1 else 'recta')
        else:
            if tipo=='steps': print('   escalera corta sin sitio',[round(v) for v in b]); continue
            t=(dh-.118*l-.52*esc)/(.52-.118)+.3; s=0; i=0
            while s<t and i<len(c)-1:
                o=next(o for o in R.e if set(o[:2])=={c[i],c[i+1]}); o[2]='steps'; s+=dist(R.n[c[i]],R.n[c[i+1]]); i+=1
            n+=1; print('   escalera al final',[round(v) for v in b],round(s,1),'m')
    return n
def tramo_escalera(R):
    """Bajadas a la estación sin largo suficiente para rampa: la parte alta pasa a escalera."""
    n=0
    for e,c in cadenas(R,lambda e:e[2]):
        if e[2]=='steps' or e[4]=='boca': continue
        l=sum(dist(R.n[a],R.n[b]) for a,b in zip(c,c[1:]));
        m=max((abs(R.h[a]-R.h[b])/dist(R.n[a],R.n[b]) for a,b in zip(c,c[1:]) if dist(R.n[a],R.n[b])>.3),default=0)
        if m<=.152: continue
        # Solo la porción inclinada, desde arriba.
        if R.h[c[0]]<R.h[c[-1]]: c=c[::-1]
        while len(c)>2 and abs(R.h[c[0]]-R.h[c[1]])<.01: c=c[1:]
        while len(c)>2 and abs(R.h[c[-1]]-R.h[c[-2]])<.01: c=c[:-1]
        l=sum(dist(R.n[a],R.n[b]) for a,b in zip(c,c[1:])); dh=R.h[c[0]]-R.h[c[-1]]; t=(dh-.118*l)/(.52-.118)+.3; s=0; i=0
        while s<t and i<len(c)-1:
            o=next(o for o in R.e if set(o[:2])=={c[i],c[i+1]}); o[2]='steps'; s+=dist(R.n[c[i]],R.n[c[i+1]]); i+=1
        n+=s>0; print('   tramo en escalera',[round(v) for v in R.n[c[0]]],round(m,3),round(s,1),'de',round(l,1),'m')
        if s: return 1
    return n
def cadenas(R,clave):
    """Recorre el grafo en tramos sin ramales y con la misma clave de arista."""
    g=R.grado(); vistas=set(); r=[]
    def nudo(k): return len(g[k])!=2 or clave(g[k][0])!=clave(g[k][1])
    def sigue(k,e):
        c=[k]
        while True:
            vistas.add(id(e)); k=e[1] if e[0]==k else e[0]; c.append(k)
            if nudo(k) or k==c[0]: return c
            e=g[k][0] if id(g[k][0]) not in vistas else g[k][1]
            if id(e) in vistas: return c
    for k in list(g):
        if nudo(k):
            for e in g[k]:
                if id(e) not in vistas: r.append((e,sigue(k,e)))
    for e in R.e:
        if id(e) not in vistas: r.append((e,sigue(e[0],e)))
    return r

def escaleras(R):
    """Las escaleras largas y tendidas pasan a un tiro de ~29° con descanso y el resto a nivel."""
    for e,c in cadenas(R,lambda e:e[2]=='steps'):
        if e[2]!='steps': continue
        if R.h[c[0]]<R.h[c[-1]]: c=c[::-1]
        s=[0]
        for a,b in zip(c,c[1:]): s.append(s[-1]+dist(R.n[a],R.n[b]))
        dh=R.h[c[0]]-R.h[c[-1]]; L=s[-1]; desc=1.3 if dh>3.3 else 0; tiro=dh/.56
        if dh<.3 or tiro+desc+.6>L: continue
        ini=L-tiro-desc-.3 if L-tiro-desc<4 else L-tiro-desc-(.3 if R.h[c[-1]] else 0)
        y0=R.h[c[0]]; m=ini+tiro/2
        def y(q):
            if q<=ini: return y0
            if q<=m: return y0-(q-ini)*.56
            if q<=m+desc: return y0-dh/2
            return max(y0-dh,y0-dh/2-(q-m-desc)*.56)
        # Nodos exactos en los quiebres.
        for q in(ini,m,m+desc,m+desc+tiro/2):
            i=max(i for i in range(len(s)) if s[i]<=q+1e-6)
            if i==len(s)-1 or min(q-s[i],s[i+1]-q)<.05: continue
            a,b=c[i],c[i+1]; t=(q-s[i])/(s[i+1]-s[i]); k=R.nodo((R.n[a][0]+(R.n[b][0]-R.n[a][0])*t,R.n[a][1]+(R.n[b][1]-R.n[a][1])*t),'e%d'%next(R.id))
            o=next(o for o in R.e if set(o[:2])=={a,b}); R.e.remove(o); R.e+=[[a,k,*o[2:]],[k,b,*o[2:]]]; c.insert(i+1,k); s.insert(i+1,q)
        for k,q in list(zip(c,s))[1:-1]: R.h[k]=y(q)

def revisar(R,M,f):
    r=[]
    for e,c in cadenas(R,lambda e:e[2]):
        for a,b in zip(c,c[1:]):
            l=dist(R.n[a],R.n[b]); m=abs(R.h[a]-R.h[b])/l if l>.3 else 0
            if m>(ESCALERA if e[2]=='steps' else RAMPA+.025)+.005: r.append((round(m,3),e[2],[round(v) for v in R.n[a]],e[4]))
    return r

def salida(R,M,nombre):
    """Convierte la red al formato de datosPasarelas, con pilares fuera de calzadas y piezas."""
    piezas=[]; puestos=[]; g=R.grado()
    def f_(k):
        y=altura(*R.n[k])+ACERA; return max(0,min(1,round((R.h[k]-y)/(R.alto-y),4))) if R.alto-y>.01 else 1
    def pto(k):
        p=[round(v,2) for v in R.n[k]]; b=R.boca.get(k)
        return [*p,max(.02,min(.98,f_(k))),R.id_] if b else [*p,1 if abs(R.h[k]-R.alto)<.004 else f_(k),0]
    seg=[(R.n[a],R.n[b],w,R.h[a],R.h[b],{a,b}) for a,b,_,w,_ in R.e]
    def apoyo(k,w):
        p=R.n[k]; h=R.h[k]-altura(*p)
        if h<2.5 or f_(k)<.42 or k in R.boca: return False
        if M.calzada(p,0)<1.0 or M.riel(p,2.1) or any(M.pz[i][0].distance(Point(p))<.75 for i in M.P.query(Point(p).buffer(1))): return False
        for a,b,o,ha,hb,ks in seg:
            d,t,_=proyecta(p,a,b)
            if d<o/2+.7 and ha+(hb-ha)*t<R.h[k]-.6: return False
        return all(dist(p,q)>9 for q in puestos)
    orden=sorted(cadenas(R,lambda e:(e[2],e[3])),key=lambda c:-len(c[1]))
    for e,c in orden:
        s=[0]
        for a,b in zip(c,c[1:]): s.append(s[-1]+dist(R.n[a],R.n[b]))
        ult=-inf; pil=set()
        for i in range(1,len(c)-1):
            if s[i]-ult>=(16 if ult>-inf else 0) and apoyo(c[i],e[3]): pil.add(c[i]); puestos.append(R.n[c[i]]); ult=s[i]
        # Solo quedan quiebres en planta, quiebres de rasante, pilares y un punto cada 14 m.
        q=[0]
        for i in range(1,len(c)-1):
            a,b=q[-1],i+1; l=s[b]-s[a]; t=lambda j:(s[j]-s[a])/l
            recto=all(proyecta(R.n[c[j]],R.n[c[a]],R.n[c[b]])[0]<.03 and abs(R.h[c[a]]+(R.h[c[b]]-R.h[c[a]])*t(j)-R.h[c[j]])<.012 for j in range(a+1,b))
            suelo=min(R.h[c[j]]-altura(*R.n[c[j]]) for j in range(a,b+1))<.8
            if not recto or c[i] in pil or c[i] in R.boca or l>(5 if suelo else 14): q.append(i)
        q.append(len(c)-1); ps=[pto(c[i]) for i in q]; ii=[j for j,i in enumerate(q) if c[i] in pil]
        lim=[ps[0]]
        for j in range(1,len(ps)):
            lim.append(ps[j])
        piezas.append([e[2],e[3],lim,ii])
    return [nombre,False,R.refs,piezas]

def resolver(f,ref,vias,nodos_via,M,caso,vieja=None):
    piezas=[Polygon(p[1]) for p in f['piezas']]
    R,bocas=armar(f,vias,nodos_via,caso) if not vieja else (Red(),[(vieja['boca'],f['entradas'][vieja['boca']])]); R.junta=set(); R.id_=f['id']
    if vieja:
        t,w,ps,_=vieja['pieza']
        if ps[0][2]<ps[-1][2]: ps=ps[::-1]
        ks=[R.nodo(p[:2]) for p in ps]
        for a,b in zip(ks,ks[1:]): R.une(a,b,t,w,'vieja')
        R.junta={k for k,p in zip(ks,ps) if p[2]==1 and k==ks[0]}
    borrar(R,caso.get('borrar',[])); trazos(R,f,caso)
    unir_bocas(R,f,bocas,caso,piezas); R.limpia()
    refs0=vieja['refs'] if vieja else None
    if caso.get('junta'):
        refs0,_=caso['junta']; R.junta={min(R.n,key=lambda k:dist(R.n[k],p)) for p in caso['junta_en']}
    anchos(R,ref['idu']); subdividir(R)
    if not R.e: return []
    # Solo lo que quede unido a una boca.
    d=distancias(R,{k:0 for k in R.boca}); suelto=[k for k in R.n if k not in d]
    if suelto: print('  sin unir',f['id'],len(suelto),[round(v) for v in R.n[suelto[0]]]); R.e=[e for e in R.e if e[0] in d]; R.limpia()
    if not R.boca or not any(e[4]!='boca' for e in R.e): print('  SIN PUENTE',f['id'],f['nombre']); return []
    # Una malla por puente: las redes que no se tocan se resuelven aparte.
    r=[]; falta=set(R.n); nombre=vieja['nombre'] if vieja else caso.get('nombre','Estación '+f['nombre'])
    while falta:
        k=min(falta,key=str); c=set(R.n) if caso.get('junto') else set(distancias(R,{k:0})); falta-=c
        S=Red(); S.id=R.id; S.id_=R.id_; S.n={k:R.n[k] for k in R.n if k in c}; S.e=[e for e in R.e if e[0] in c]; S.boca={k:v for k,v in R.boca.items() if k in c}; S.junta=R.junta&c
        r.append((S,resuelve(S,M,f,caso,refs0,nombre+(f' · {len(r)+1}' if r else ''))))
    return r
def resuelve(R,M,f,caso,refs0,nombre):
    for _ in range(3):
        perfil(R,M,f,caso,refs0)
        if caso.get('sin_alargue') or not alargar(R,M): break
        subdividir(R)
    else: perfil(R,M,f,caso,refs0)
    for _ in range(4):
        if not tramo_escalera(R): break
        perfil(R,M,f,caso,refs0)
    return salida(R,M,nombre)

def principal():
    ref_=json.loads(Path(sys.argv[1]).read_text()); O=json.loads(Path(sys.argv[2]).read_text()); previas=json.loads(Path(sys.argv[3]).read_text()); viejas=previas['pasarelas']; Mundo.rieles=[r for r in previas['rieles'] if len(r)>1]
    ref={f['id']:f for f in ref_['estaciones']}; fichas=plantas(); vias=O['vias']
    nodos_via=defaultdict(list)
    for k,v in enumerate(vias):
        if v[1]['highway'] in PEATONAL:
            for p in v[2]: nodos_via[p[0]].append(k)
    cotas=json.loads(subprocess.run([NODE,str(Path(__file__).parent/'cotas_accesos.mjs')],capture_output=True,text=True,check=True).stdout)
    con=[f for f in fichas if f['estado']==0 and any(q[4] for q in f['entradas'])]
    cajas=[(q[0]-230,q[1]-230,q[0]+230,q[1]+230) for f in con for q in f['entradas'] if q[4]]
    M=Mundo(ref_,fichas,cotas,cajas); nuevas=[]; ramales=[]; redes={}
    por_nombre={p[0]:p for p in viejas}
    solo=[int(a) for a in sys.argv[4:] if a.isdigit()]
    for f in con:
        if solo and f['id'] not in solo: continue
        caso=dict(CASOS.get(f['id'],{}))
        if f['id'] in RAMALES:
            nombre,k,i=RAMALES[f['id']]; v=por_nombre[nombre]
            rs=resolver(f,ref[f['id']],vias,nodos_via,M,caso,dict(nombre=nombre,pieza=v[3][k],refs=v[2],boca=i))
            ramales.append([nombre,k,[p for _,s in rs for p in s[3]]])
        else:
            if isinstance(caso.get('junta'),str): v=por_nombre[caso['junta']]; caso['junta']=(v[2],[p[:2] for p in v[3][0][2]])
            rs=resolver(f,ref[f['id']],vias,nodos_via,M,caso)
            if caso.get('junta'): ramales+=[[v[0],-1,s[3]] for _,s in rs]
            else: nuevas+=[s for _,s in rs]
        for i,(R,s) in enumerate(rs):
          redes[f['id'],i]=R; mal=revisar(R,M,f)
          print(f['id'],f['nombre'],'nodos',len(R.n),'calle',len(R.calle),'alto',round(R.alto-min(altura(*p) for p in R.n.values()),1),'MAL '+str(sorted(mal,reverse=True)[:4])+f' ({len(mal)})' if mal else '')
    for nombre,k,partes in BAJADAS:
        q=por_nombre[nombre][3][k]; ps=[]
        for t,w,pts in partes:
            s=[0]
            for a,b in zip(pts,pts[1:]): s.append(s[-1]+dist(a[:2],b[:2]))
            fs=[p[2] if len(p)>2 else 1-d/s[-1] for p,d in zip(pts,s)]; pts=[[*p[:2],round(v,4)] for p,v in zip(pts,fs)]
            viejos=[q[2][i][:2] for i in q[3]]; ps.append([t,w,pts,[i for i,p in enumerate(pts) if p[:2] in viejos and 0<i<len(pts)-1 and p[2]>.45]])
        ramales.append([nombre,k,ps])
    filas=[]
    if not solo:
        cz=[(q[0]-75,q[1]-75,q[0]+75,q[1]+75) for f in fichas if f['estado']==0 for q in f['entradas'] if not q[4]]
        filas,aviso=cruces_accesos.generar(Mundo(ref_,fichas,cotas,cz),fichas,vias,cz); print('cruces',len(filas),'sin andén a la vista',aviso)
    return redes,nuevas,ramales,M,ref,fichas,viejas,filas

DIBUJO='''// Edificios genéricos que en la realidad son el vestíbulo elevado que ahora traza la red.
export const edificiosAccesosTM={'-6_6':[1704514638],'-6_8':[662153438]}
// Árboles y mobiliario que quedarían dentro de una rampa, una escalera o un tablero.
let ocupadas=null
export function estorbaAccesoTM(x,z,r=1.2){
 const {floor,hypot,max,min}=Math
 if(!ocupadas){
  ocupadas=new Map()
  for(const [,ancho,q] of [...pasarelasTM.flatMap(p=>p[3]),...ramalesTM.flatMap(p=>p[2])])for(let k=1;k<q.length;k++){
   const [a,b]=[q[k-1],q[k]],w=ancho/2+3
   for(let i=floor((min(a[0],b[0])-w)/32);i<=floor((max(a[0],b[0])+w)/32);i++)for(let j=floor((min(a[1],b[1])-w)/32);j<=floor((max(a[1],b[1])+w)/32);j++){
    const c=i+','+j
    if(!ocupadas.has(c))ocupadas.set(c,[])
    ocupadas.get(c).push([a[0],a[1],b[0]-a[0],b[1]-a[1],ancho/2])
   }
  }
 }
 for(const [a,b,u,v,w] of ocupadas.get(floor(x/32)+','+floor(z/32))??[]){
  const t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  if(hypot(x-a-t*u,z-b-t*v)<w+r)return true
 }
 return false
}
// Cebras sobre la calzada de TransMilenio y las mixtas, en una malla por bloque de 160 m.
export function crucesPeatonalesTM(T,scene,altura){
 const {ceil,floor,hypot}=Math,lado=160,bloques=new Map()
 for(const c of crucesTM)if(c[5].length){
  const k=floor(c[0]/lado)+','+floor(c[1]/lado)
  if(!bloques.has(k))bloques.set(k,{filas:[],x:(floor(c[0]/lado)+.5)*lado,z:(floor(c[1]/lado)+.5)*lado,malla:null})
  bloques.get(k).filas.push(c)
 }
 const material=new T.MeshStandardMaterial({color:0xc5c3b4,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 function dibujar(b){
  const p=[],n=[],idx=[]
  for(const [x,z,X,Z,ancho,tramos,id] of b.filas){
   const suelo=sueloDe({id},altura)
   const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
   for(let i=0;i<tramos.length;i+=2){
    const largo=tramos[i+1]-tramos[i],m=Math.max(1,floor((largo+.38)/.88)),margen=(largo-(m-1)*.88-.5)/2
    // Franjas paralelas al tráfico, como las de ciudad.js, 3 cm sobre la losa.
    for(let j=0;j<m;j++){
     const s=tramos[i]+margen+j*.88,k=p.length/3,partes=ceil(ancho/2.4)
     for(let q=0;q<=partes;q++)for(const a of [s,s+.5]){
      const w=(q/partes-.5)*ancho,X=x+u*a-v*w,Z=z+v*a+u*w
      p.push(X,suelo(X,Z)+.222,Z);n.push(0,1,0)
     }
     for(let q=0;q<partes;q++){const e=k+q*2;idx.push(e,e+3,e+1,e,e+2,e+3)}
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(idx);g.computeBoundingSphere()
  const m=new T.Mesh(g,material);m.name='Cruces TransMilenio';m.receiveShadow=true;m.matrixAutoUpdate=false
  return m
 }
 let previoX=Infinity,previoZ=Infinity,cota=0
 return {material,actualizar(x,z){
  // El MDT llega por páginas: volver a asentar cuando cambia la cota local.
  const y=altura(x,z)
  if(hypot(x-previoX,z-previoZ)<14&&Math.abs(y-cota)<3)return
  previoX=x;previoZ=z;cota=y
  for(const b of bloques.values()){
   const d=Math.max(Math.abs(b.x-x),Math.abs(b.z-z))-lado/2
   if(d<190){
    const suelo=altura(b.filas[0][0],b.filas[0][1])
    if(b.malla&&Math.abs(b.suelo-suelo)<.04)continue
    if(b.malla){scene.remove(b.malla);b.malla.geometry.dispose()}
    b.suelo=suelo;b.malla=dibujar(b);scene.add(b.malla)
   }else if(d>250&&b.malla){scene.remove(b.malla);b.malla.geometry.dispose();b.malla=null}
  }
 }}
}
'''
def escribir(nuevas,ramales,viejas,filas):
    # Pasarelas previas que la red nueva vuelve a trazar.
    T=STRtree([LineString([p[:2] for p in ps]) for s in nuevas for _,_,ps,_ in s[3]]); fuera=[]
    for v in viejas:
        l=[LineString([p[:2] for p in ps]) for _,_,ps,_ in v[3]]; m=[g.interpolate(d) for g in l for d in np.arange(.5,g.length,2)]
        c=sum(len(T.query(p.buffer(3.2),predicate='intersects'))>0 for p in m)/max(1,len(m))
        if c>.5 and not any(v[0]==r[0] for r in ramales) and v[0]!='Boyacá · Titán Plaza': fuera.append((v[0],v[3][0][2][0][:2],round(c,2)))
        elif c>.12: print('solape parcial',v[0],round(c,2))
    j=lambda v:json.dumps(v,separators=(',',':'),ensure_ascii=False)
    t='// Generado por source/transmilenio/accesos.py. © colaboradores de OpenStreetMap (ODbL) e inventario de puentes del IDU.\n'
    t+='// Mismo formato de datosPasarelas. Cuarto valor del punto: 0 fija la cota del punto; un id la toma del andén de esa estación.\n'
    t+="import {sueloDe} from './pisoTM.js'\n"
    t+='export const pasarelasTM=[\n'+',\n'.join(map(j,nuevas))+'\n]\n'
    t+='// Ramales que bajan a la estación desde pasarelas previas: nombre, pieza que se reemplaza y piezas nuevas.\nexport const ramalesTM=[\n'+',\n'.join(map(j,ramales))+'\n]\n'
    t+='// Pasarelas previas que la red de arriba vuelve a trazar completas: nombre y primer punto.\nexport const reemplazadasTM=[\n'+',\n'.join(j([n,*p]) for n,p,_ in fuera)+'\n]\n'
    t+='// Cruces a nivel entre las bocas a ras y el andén: x, z, X, Z, ancho, tramos pintados [desde,hasta,...] en metros y estación.\nexport const crucesTM=[\n'+',\n'.join(map(j,filas))+'\n]\n'
    t+=DIBUJO
    print('reemplazadas',len(fuera),fuera)
    return t
if __name__=='__main__':
    redes,nuevas,ramales,M,ref,fichas,viejas,filas=principal()
    t=escribir(nuevas,ramales,viejas,filas); (ROOT/'dist/accesosTM.js').write_text(t); print(len(nuevas),'puentes',len(ramales),'ramales',len(t)//1024,'KB')
