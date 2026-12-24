"""Franjas de piso a los lados de la Avenida Ciudad de Cali (punto 13h): escribe dist/caliFranjas.js.
uv run -q --with shapely python source/cali/franjas.py [dibujo.json]
Toma la tabla de lo visto (tabla.py) y le recorta calzadas con su andén, edificios, ciclorrutas, senderos y lo que la cuadra ya pinta. Así
el borde sigue los edificios y no sale en escalera. También pone las hileras de árboles donde el censo no las trae."""
import gzip,json,math,os,sys,subprocess
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union,split
from shapely import set_precision
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist');sys.path.insert(0,A)
from tabla import F
from franjas_base import E,punto,lee,celda,m
R=lambda v:round(v,1)
def cuadro(i,j):return box(i*256-128,j*256-243,i*256+128,j*256+13)
T=json.loads(subprocess.run(['node',os.path.join(A,'carriles.mjs')],capture_output=True,text=True,check=True).stdout)
def pol(r):
    if len(r)<3:return Polygon()
    return Polygon(m(r)).buffer(0)
# Celdas que ya pintan sus alrededores en otro módulo: no se tocan.
AJENAS={'-28_21','-28_22','-28_23','-28_24','-29_24'}
def entorno(k):
    i,j=k;q=[];cal=[];arb=[];ed=[];aguas=[]
    for a in (-1,0,1):
        for b in (-1,0,1):
            d=lee(f'{i+a}_{j+b}')
            if not d:continue
            for v in d[0]:
                if len(v[3])>1:cal.append(LineString(m(v[3])).buffer(v[0]/100,cap_style=1))
            for p in d[1]:ed.append(pol(p[3]))
            for z in d[2]:
                if z[0]<=5:q.append(pol(z[1]))
                elif z[0]==7:q.append(LineString(m(z[1])).buffer(1.3,cap_style=2))
                elif z[0] in (6,8):q.append(LineString(m(z[1])).buffer(.95 if z[0]==6 else 2.5,cap_style=2))
                elif len(z[1])>1:aguas.append(LineString(m(z[1])).buffer(1.6 if z[0]==9 else 3.6,cap_style=2))
            arb+=[(t[0]/10,t[1]/10) for t in d[3]]
            ed+=[Point(n[1]/10,n[2]/10).buffer(1.2) for n in d[5]]
    return q,cal,ed,arb,aguas
tm=unary_union([LineString(p).buffer(w+.5,cap_style=2) for p,w in T['tm'] if len(p)>1]);losas=unary_union([LineString(p).buffer(w+1.2,cap_style=2) for p,w in T['losas'] if len(p)>1]+[Point(q).buffer(2.2) for q in T['zanjas']])
ANT={'L':0,'A':1,'R':2,'P':3} # si dos franjas se cruzan manda la primera
polis=[]
for s0,s1,l,o0,o1,p,h in F:
    n=max(1,math.ceil((s1-s0)/10));S=[s0+(s1-s0)*k/n for k in range(n+1)]
    g=Polygon([punto(s,l*o0) for s in S]+[punto(s,l*o1) for s in S[::-1]]);polis.append((ANT[p],p,g.buffer(0),(s0,s1,l,o0,o1,h)))
polis.sort(key=lambda t:t[0])
def sinHuecos(g):
    for p in getattr(g,'geoms',[g]):
        if p.geom_type!='Polygon' or p.area<5:continue
        if p.interiors:
            c=p.interiors[0].centroid;x0,z0,x1,z1=p.bounds;corte=LineString([(c.x,z0-1),(c.x,z1+1)]) if x1-x0>z1-z0 else LineString([(x0-1,c.y),(x1+1,c.y)])
            yield from sinHuecos(split(p,corte))
        else:yield p
salida={};copas={};puestas=[];area={}
azar=lambda k:(math.sin(k*12.9898)*43758.5453)%1
ks=set()
for *_,g,_ in polis:
    x0,z0,x1,z1=g.bounds;a,b=celda(x0,z0),celda(x1,z1)
    for i in range(a[0],b[0]+1):
        for j in range(a[1],b[1]+1):ks.add((i,j))
libres={}
for k in sorted(ks):
    id=f'{k[0]}_{k[1]}';C=cuadro(*k)
    if id in AJENAS or not lee(id):continue
    mios=[(t,p,g) for t,p,g,_ in polis if g.intersects(C)]
    if not mios:continue
    q,cal,ed,arb,aguas=entorno(k);via=unary_union(cal);caja=C.buffer(12)
    estorbo=unary_union([via.buffer(2.62),unary_union([e for e in ed if e.intersects(caja)]),unary_union([e for e in q if e.intersects(caja)]),unary_union(aguas or [Point(1e6,0)]),tm,losas]).intersection(caja).buffer(0)
    hecho=estorbo;verde=[]
    for t,p,g in mios:
        h=set_precision(g.intersection(C).buffer(0),.01).difference(set_precision(hecho,.01)).buffer(-.35,join_style=2).buffer(.35,join_style=2).difference(hecho);hecho=unary_union([hecho,g.intersection(C).buffer(0)])
        for r in sinHuecos(h):
            r=r.simplify(.2)
            if r.geom_type!='Polygon' or r.area<5 or 4*r.area/r.length**2<.004:continue
            c=[[R(x),R(z)] for x,z in list(r.exterior.coords)[:-1]]
            if len(c)<3 or not Polygon(c).is_valid:continue
            salida.setdefault(id,[]).append([p,c]);area[p]=area.get(p,0)+r.area
    libres[k]=(via,unary_union([e for e in ed if e.intersects(caja)]),[LineString(m(z[1])).buffer(1.5) for a in (0,) for z in (lee(id)[2]) if z[0]==7 and len(z[1])>1],arb)
# Hileras de árboles: a 4,5 m del borde y, donde hay dos, otra atrás.
for s0,s1,l,o0,o1,p,h in F:
    for fila in range(h):
        o=(o0+1.6 if p=='L' else o0+3) if fila==0 else min(o1-2.5,o0+3+max(7,(o1-o0)*.55))
        if fila and o<o0+8:continue
        s=s0+3+4*azar(s0+fila)
        while s<s1-2:
            hecho=False
            for d in ((0,-1.2,1.5) if p=='L' and o1>30 else (0,-1.2,1.5,3,4.5) if p=='L' else (0,2,4,-1.2,6,8)):
                x,z=punto(s,l*(o+d));k=celda(x,z);t=libres.get(k)
                if not t:break
                via,ed,ciclo,arb=t;c=Point(x,z)
                if via.distance(c)<1.35 or ed.distance(c)<3 or any(q.contains(c) for q in ciclo) or tm.distance(c)<2 or losas.distance(c)<1.5:continue
                if any(math.dist((x,z),a)<6.5 for a in arb) or any(math.dist((x,z),a)<7.5 for a in puestas):break
                puestas.append((x,z));copas.setdefault(f'{k[0]}_{k[1]}',[]).append([R(x),R(z),round(5+4.5*azar(s*3+o),1),[2,3,4,5][int(azar(s*7+o)*4)],1]);hecho=True;break
            s+=13+6*azar(s+o)
# Desde qué nivel sale cada franja: primero las grandes, hasta gastar el cupo de la cuadra (pesos.json: triángulos lejos y a media distancia,
# medidos con el juego para que la cuadra no suba más de 2 %). Una cara se parte en triángulos de unos 100 m2 de lejos y 45 a media distancia.
pesos=json.load(open(os.path.join(A,'pesos.json')))
def gasto(r,k):return max(len(r)-2,Polygon(r).area/k)*1.25
for id,l in salida.items():
    cupo=pesos.get(id,[60,150]);usado=[0,0]
    for f in sorted(l,key=lambda f:-Polygon(f[1]).area):
        a,b=gasto(f[1],100),gasto(f[1],45);d=2
        if usado[1]+b<=cupo[1]:
            usado[1]+=b;d=1
            if usado[0]+a<=cupo[0]:usado[0]+=a;d=0
        f.append(d)
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'caliFranjas.js'),'w').write('// Lo escribe source/cali/franjas.py: no editar aquí. Por celda, [piso, contorno, desde qué nivel de detalle]: P pasto, L ladrillo, A asfalto, R recebo.\nexport const franjas={\n'+',\n'.join(f'"{k}":{J(v)}' for k,v in sorted(salida.items()))+'\n}\n// Hileras de árboles que faltaban junto al andén: [x, z, alto, tipo, tono].\nexport const hileras='+J(copas)+'\n')
print(len(salida),'celdas',sum(map(len,salida.values())),'franjas',{k:round(v) for k,v in area.items()},'m2;',len(puestas),'árboles')
