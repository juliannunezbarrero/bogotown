"""Andenes de la Calle 63 (punto 13a): escribe dist/calle63Anden.js.
uv run -q --with shapely python source/calle63/anden.py
Por dónde camina la gente a los dos lados, de la Caracas a la 30 y frente a La Futbolera, y los antejardines de arriba de la Quinta.
Todo sale de las calzadas, las huellas y los árboles de las celdas: nada pisa calzada ni predio."""
import gzip,json,math,os
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist');R=lambda v:round(v,1)
vias=[];P={};nodos=[];arboles=[]
for i in range(-7,6):
    for j in range(12,17):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        for p in d[1]:P[p[0]]=Polygon([(x/10,z/10) for x,z in p[3]]).buffer(0)
        nodos+=[(q[1]/10,q[2]/10) for q in d[5]];arboles+=[(a[0]/10,a[1]/10) for a in d[3]]
calzada=unary_union([l.buffer(w) for _,l,w in vias]);casas=unary_union(list(P.values()))
cuerpo=unary_union([l.buffer(w) for n,l,w in vias if n=='Avenida Calle 63'])
estorbos=unary_union([Point(q).buffer(.55) for q in nodos+arboles])
rutas=[]
for x0,x1 in [(98,-1062),(-1352,-1500)]:
    for lado in (-1,1):  # -1 norte, 1 sur
        tramo=[]
        def cerrar():
            if len(tramo)>6:
                q=[tramo[0]];k=0
                # Se alarga cada tramo mientras la recta no roce calzada, predio, árbol ni poste.
                for m in range(1,len(tramo)):
                    l=LineString([q[-1][:2],tramo[m][:2]])
                    if l.length>26 or casas.distance(l)<.5 or calzada.distance(l)<.55 or estorbos.intersects(l):
                        if tramo[m-1][:2]!=q[-1][:2]:q.append(tramo[m-1])
                q.append(tramo[-1])
                ok=[LineString([a[:2],b[:2]]) for a,b in zip(q,q[1:])]
                if all(casas.distance(l)>.35 and calzada.distance(l)>.4 for l in ok):rutas.append([[R(a),R(b),R(c)] for a,b,c in q])
            tramo.clear()
        x=x0
        while x>x1:
            u=cuerpo.intersection(LineString([(x,3200),(x,4000)]));x-=3
            if u.is_empty:cerrar();continue
            z=u.bounds[1] if lado<0 else u.bounds[3];f=0
            while f<9 and not casas.contains(Point(x+3,z+lado*(f+.25))):f+=.25
            if f<2.4:cerrar();continue
            for d in (min(f*.55,3.2),f*.4,f*.7):
                q=Point(x+3,z+lado*d)
                if calzada.distance(q)>.75 and casas.distance(q)>.6 and not estorbos.contains(q):tramo.append((q.x,q.y,min(1.3,(f-1.6)*.3)));break
            else:
                if calzada.distance(Point(x+3,z+lado*min(f*.55,3.2)))<.75:cerrar()
        cerrar()
SUR=[2220082764,2220082763,2220082762,2220082761,2220082760,2220082759,2219800160,2219800159,2219800158,2219800157,2219800156]
jardines={}
for id in SUR:
    r=list(P[id].exterior.coords)[:-1]
    if Polygon(r).exterior.is_ccw:pass
    for a,b in zip(r,r[1:]+r[:1]):
        L=math.dist(a,b)
        if L<4:continue
        u=((b[0]-a[0])/L,(b[1]-a[1])/L);n=(u[1],-u[0]);m=((a[0]+b[0])/2,(a[1]+b[1])/2)
        if P[id].contains(Point(m[0]+n[0]*.5,m[1]+n[1]*.5)):n=(-n[0],-n[1])
        if n[1]>-.8:continue
        q=Polygon([a,b,(b[0]+n[0]*3.2,b[1]+n[1]*3.2),(a[0]+n[0]*3.2,a[1]+n[1]*3.2)])
        if calzada.distance(q)<2.2 or casas.intersection(q).area>.6:continue
        c=f'{math.floor((m[0]+128)/256)}_{math.floor((m[1]+243)/256)}'
        jardines.setdefault(c,[]).append([round(v,2) for v in (*a,*b,*n)])
J=lambda v:json.dumps(v,separators=(',',':'))
open(os.path.join(RAIZ,'calle63Anden.js'),'w').write(f"""// Lo escribe source/calle63/anden.py: no editar aquí.
// Caminos por el andén: [x, z, medio ancho libre] por tramo entre bocacalles.
export const rutas63={J(rutas)}
// Antejardines arriba de la Quinta, por celda: frente a → b y hacia dónde sale [ax, az, bx, bz, nx, nz].
export const jardines={J(jardines)}
""")
print(len(rutas),'tramos',round(sum(math.dist(a[:2],b[:2]) for r in rutas for a,b in zip(r,r[1:]))),'m;',{c:len(v) for c,v in jardines.items()},'antejardines')
