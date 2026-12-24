"""Andenes de la Calle 53 (punto 13b): escribe dist/calle53Anden.js.
uv run -q --with shapely python source/calle53/anden.py
Por dónde camina la gente a los dos lados, de la Carrera 13 a la 28 y en Normandía. Mismo cálculo de source/calle63/anden.py:
sale de las calzadas, las huellas y los árboles de las celdas, y nada pisa calzada ni predio. En el costado norte de la 13 a
la 24 va del lado de las fachadas, para dejar libre la ciclorruta."""
import gzip,json,math,os
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist');R=lambda v:round(v,1)
vias=[];casas=[];estorbos=[];ciclo=[]
for i in range(-21,4):
    for j in range(12,20):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        for v in d[0]:vias.append((v[2] or '',LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
        casas+=[Polygon([(x/10,z/10) for x,z in p[3]]).buffer(0) for p in d[1]]
        ciclo+=[LineString([(x/10,z/10) for x,z in z[1]]) for z in d[2] if z[0]==7]
        estorbos+=[Point(q[1]/10,q[2]/10).buffer(.55) for q in d[5]]+[Point(a[0]/10,a[1]/10).buffer(.55) for a in d[3]]
calzada=unary_union([l.buffer(w) for _,l,w in vias]);casas=unary_union(casas);estorbos=unary_union(estorbos);ciclo=unary_union(ciclo).buffer(1.2)
cuerpo=unary_union([l.buffer(w) for n,l,w in vias if n=='Avenida Calle 53'])
rutas=[]
for x0,x1 in [(640,-650),(-4620,-4960)]:
    for lado in (-1,1):  # -1 norte, 1 sur
        tramo=[]
        def cerrar():
            if len(tramo)>6:
                q=[tramo[0]]
                # Se alarga cada tramo mientras la recta no roce calzada, predio, árbol ni poste.
                for m in range(1,len(tramo)):
                    l=LineString([q[-1][:2],tramo[m][:2]])
                    if l.length>26 or casas.distance(l)<.5 or calzada.distance(l)<.55 or estorbos.intersects(l):
                        if tramo[m-1][:2]!=q[-1][:2]:q.append(tramo[m-1])
                q.append(tramo[-1]);ok=[LineString([a[:2],b[:2]]) for a,b in zip(q,q[1:])]
                if all(casas.distance(l)>.35 and calzada.distance(l)>.4 for l in ok):rutas.append([[R(a),R(b),R(c)] for a,b,c in q])
            tramo.clear()
        x=x0
        while x>x1:
            u=cuerpo.intersection(LineString([(x,3000),(x,5000)]));x-=3
            if u.is_empty:cerrar();continue
            z=u.bounds[1] if lado<0 else u.bounds[3];f=0
            while f<9 and not casas.contains(Point(x+3,z+lado*(f+.25))):f+=.25
            if f<2.4:cerrar();continue
            for d in (min(f*.55,3.2),f*.7,f*.8,f*.4):
                q=Point(x+3,z+lado*d)
                if calzada.distance(q)>.75 and casas.distance(q)>.6 and not estorbos.contains(q) and not ciclo.contains(q):tramo.append((q.x,q.y,min(1.3,max(.2,(f-1.6)*.3 if ciclo.distance(q)>1.5 else ciclo.distance(q)))));break
            else:
                if calzada.distance(Point(x+3,z+lado*min(f*.55,3.2)))<.75:cerrar()
        cerrar()
open(os.path.join(RAIZ,'calle53Anden.js'),'w').write(f"""// Lo escribe source/calle53/anden.py: no editar aquí.
// Caminos por el andén: [x, z, medio ancho libre] por tramo entre bocacalles.
export const rutas53={json.dumps(rutas,separators=(',',':'))}
""")
print(len(rutas),'tramos',round(sum(math.dist(a[:2],b[:2]) for r in rutas for a,b in zip(r,r[1:]))),'m')
