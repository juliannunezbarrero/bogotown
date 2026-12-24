"""Bosque del Marqués (punto 30e): escribe dist/bosqueMarquesDatos.js. Las celdas del mapa sólo se leen.
Uso: uv run -q --with shapely python -I source/bosqueMarques/datos.py   (idempotente, unos segundos; después de celdas.py)"""
import json,math,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(A,'..','casas'),A];DIST=os.path.join(A,'..','..','dist')
from celdas import abrir
from plan import *
from extras import *
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union,nearest_points
from shapely.prepared import prep
from shapely.affinity import rotate
R=lambda v:round(v,2)
celda=lambda x,z:f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
D={c:d for i in range(1,5) for j in range(-21,-17) if (d:=abrir(c:=f'{i}_{j}'))}
P0={};donde={}
for c,d in D.items():
    for e in d[1]:P0[e[0]]=Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0);donde[e[0]]=c
internas=[(n,cm/100,LineString(p)) for n,cm,_,p in json.load(open(A+'/vias.json'))['vias']]
vias=[(v[2],v[0]/100,LineString([(x/10,z/10) for x,z in v[3]])) for d in D.values() for v in d[0]]
calzada=unary_union([l.buffer(w) for _,w,l in vias])
azar=lambda k,s=0:(math.sin(k*12.9898+s*78.233)*43758.5453)%1
def anillo(g,t=.05):
    if hasattr(g,'geoms'):g=max(g.geoms,key=lambda q:q.area)
    r=list(g.simplify(t).exterior.coords)[:-1];a=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1]));return r if a>0 else r[::-1]
def lados(r):
    for i in range(len(r)):
        (x,z),(X,Z)=r[i],r[(i+1)%len(r)];L=math.hypot(X-x,Z-z);yield i,x,z,L,(X-x)/L if L else 0,(Z-z)/L if L else 0
class Marco:
    """s a lo ancho del frente, d hacia atrás (alejándose de la calle)."""
    def __init__(m,o,u,b):m.o,m.u,m.b=o,u,b
    def __call__(m,s,d):return (m.o[0]+m.u[0]*s+m.b[0]*d,m.o[1]+m.u[1]*s+m.b[1]*d)
# --- Volúmenes de cada edificio: [polígono, alto, techo, punto alto del faldón] ---
def volumenes(M,plantilla,esc=(1,1),espejo=0):
    ancho=max(q[1] for q in plantilla if q[0]!='o');V=[]
    for q in plantilla:
        if q[0]=='o':
            _,s,d,r,h,t=q;s=ancho-s if espejo else s;c=M(s*esc[0],d*esc[1]);V.append([Point(c).buffer(r,quad_segs=3 if r>2 else 2),h,t,None]);continue
        s0,s1,d0,d1,h,t=q[:6]
        if espejo:s0,s1=ancho-s1,ancho-s0
        s0,s1,d0,d1=s0*esc[0],s1*esc[0],d0*esc[1],d1*esc[1];p=Polygon([M(s0,d0),M(s1,d0),M(s1,d1),M(s0,d1)])
        alto=None if t!=2 else M((s0+s1)/2,d1 if q[6]=='d' else d0)
        V.append([p,h,t,alto])
    return V
def marco_de(g,via):
    """Marco del rectángulo de una huella, con el frente hacia su vía."""
    m=g.minimum_rotated_rectangle;c=list(m.exterior.coords)[:4];v=nearest_points(via,g)[0];mejor=None
    for i in range(4):
        a,b=c[i],c[(i+1)%4];d=LineString([a,b]);k=d.interpolate(.5,normalized=True).distance(v)
        # El frente es el lado que mira a la vía, no el más próximo a una esquina.
        n=via.interpolate(via.project(m.centroid));L=math.dist(a,b);u=((b[0]-a[0])/L,(b[1]-a[1])/L);f=(d.centroid.x-m.centroid.x,d.centroid.y-m.centroid.y);q=(f[0]*(n.x-m.centroid.x)+f[1]*(n.y-m.centroid.y))/math.hypot(*f)
        if mejor is None or q>mejor[0]:mejor=(q,a,b,u,L,math.dist(b,c[(i+2)%4]))
    _,a,b,u,L,F=mejor;w=(m.centroid.x-(a[0]+b[0])/2,m.centroid.y-(a[1]+b[1])/2);n=math.hypot(*w);w=(w[0]/n,w[1]/n)
    if u[0]<0:a,u=b,(-u[0],-u[1])
    return Marco(a,u,w),L,F
OBRAS=[];quita=set()
def obra(predio,V,q,tipo,col,k,F=None):OBRAS.append(dict(id=predio,V=V,F=F,q=q,tipo=tipo,c=col,k=k));quita.add(predio)
via=lambda n:next(l for m,_,l in internas if m.endswith(n))
for k,(i,pl,v) in enumerate(CASAS):
    M,L,F=marco_de(P0[i],via(v));w=max(q[1] for q in pl if q[0]!='o');p=max(q[3] for q in pl if q[0]!='o')
    if i in FRENTES:M.o=M(*FRENTES[i])
    e=min(1.12,max(.84,L/w)),min(1.05,max(.84,F/p));V=volumenes(M,pl,e,k%2 and v!='sur')
    # Si el frente queda a menos de metro y medio de la calzada, la casa se corre hacia atrás.
    while unary_union([q[0] for q in V]).distance(calzada)<1.75:M.o=M(0,.25);V=volumenes(M,pl,e,k%2 and v!='sur')
    f=via(v).interpolate(via(v).project(Point(M(L/2,0))));g=nearest_points(unary_union([q[0] for q in V]),f)[0]
    obra(i,V,(g.x,g.y),'casa',LADRILLO[k%3],k,volumenes(M,lejos('casa',pl),e))
for k,(i,pl) in enumerate(GRADAS):
    M,L,F=marco_de(P0[i],via('Calle 138 Bis'));w=max(q[1] for q in pl if q[0]!='o');obra(i,volumenes(M,pl,(L/w,F/27.5)),M(L/2,-3),'grada','#bb7857',k,volumenes(M,lejos('grada',pl,2-k),(L/w,F/27.5)))
for k,(i,o,t,q) in enumerate(TORRES):
    t=math.radians(t);u=(math.cos(t),math.sin(t));obra(i,volumenes(Marco(o,u,(u[1],-u[0])),TORRE,espejo=k),q,'torre','#c07a58',k,volumenes(Marco(o,u,(u[1],-u[0])),lejos('torre',TORRE)))
for k,(i,n,t,q) in enumerate(ARRIBA):
    g=P0[i].simplify(.5);h=g.buffer(-1.7,join_style=2);h=max(getattr(h,'geoms',[h]),key=lambda e:e.area).simplify(.5);obra(i,[[h,n*P,t,None],[g,(n-1)*P,0,None]],q,'alto',ARRIBA_COLOR[k],k)
obra(2219456000,[[P0[2219456000].simplify(.4),3.3,3,None]],(676,-5062),'casa','#b8694a',3)
# Los caracoles son volúmenes sueltos, con la cota de la calle.
for k,(x,z,r) in enumerate(CARACOLES):
    v=via('Calle 138 Bis');p=v.interpolate(v.project(Point(x,z)));OBRAS.append(dict(id=0,V=[[Point(x,z).buffer(r,quad_segs=3),2.2,1,None]],q=(p.x,p.y),tipo='caracol',c='#b8694a',k=k))
# --- El volumen más alto manda; de los demás queda lo que no cubre. Cada lado se parte donde cambia el vecino ---
suelo=[(o,q) for o in OBRAS for q in o['V']]
ajenos=[g for i,g in P0.items() if i not in quita]
def despejado(o,x,z,u,w,D=40):
    """Distancia a la calzada mirando hacia afuera, si no la tapa otro edificio."""
    r=LineString([(x+w*.3,z-u*.3),(x+w*D,z-u*D)]);v=r.intersection(calzada)
    if v.is_empty:return 99
    d=r.project(nearest_points(v,Point(r.coords[0]))[0])+.3
    for g in [q[0] for p in OBRAS if p is not o for q in p['V']]+ajenos:
        c=r.intersection(g)
        if not c.is_empty and r.project(nearest_points(c,Point(r.coords[0]))[0])<d:return 99
    return d
def partir(o,V0):
    """Muros y techos visibles de un juego de volúmenes."""
    V=sorted(V0,key=lambda q:-q[1]);vols=[];cub=None;partes=[]
    for g,h,t,alto in V:
        r=g if cub is None else g.difference(cub.buffer(.02,join_style=2));cub=g if cub is None else cub.union(g)
        for p in getattr(r,'geoms',[r]):
            if p.area>2.5 and not p.interiors:partes.append([p,h,t,alto if p.area>.97*g.area else None])
            elif p.interiors:
                # Un aro se abre en dos por su centro.
                x0,y0,x1,y1=p.bounds;m=Point(p.interiors[0].coords[0]);m=LineString(p.interiors[0].coords).centroid;c=Polygon([(x0-1,y0-1),(m.x,y0-1),(m.x,y1+1),(x0-1,y1+1)])
                for z in (p.intersection(c),p.difference(c)):partes+=[[w,h,t,None] for w in getattr(z,'geoms',[z]) if w.area>2.5]
    todas=[p for p in partes]
    for g,h,t,alto in partes:
        r=anillo(g,.12);segs=[];sube=-1
        if t==2 and alto and len(r)==4:sube=min(range(4),key=lambda i:math.dist(alto,((r[i][0]+r[(i+1)%4][0])/2,(r[i][1]+r[(i+1)%4][1])/2)))
        for i,x,z,L,u,w in lados(r):
            if L<.12:continue
            borde=LineString([(x+w*.12,z-u*.12),(x+u*L+w*.12,z+w*L-u*.12)]);cortes={0,L};vec=[]
            for g2,h2,_,_ in todas:
                if g2 is g:continue
                c=borde.intersection(g2.buffer(.03))
                for q in getattr(c,'geoms',[c]):
                    if q.geom_type=='LineString' and q.length>.15:
                        a,b=sorted(borde.project(Point(q.coords[k])) for k in(0,-1));vec.append((a,b,h2));cortes|={a,b}
            cc=sorted(cortes);cc=[c for k,c in enumerate(cc) if not k or c-cc[k-1]>.2 or c==L]
            tramo=[]
            for a,b in zip(cc,cc[1:]):
                m=(a+b)/2;y=max([q[2] for q in vec if q[0]-.1<m<q[1]+.1],default=-99)
                if tramo and tramo[-1][2]==y:tramo[-1][1]=b
                else:tramo.append([a,b,y])
            for a,b,y in tramo:
                if y>=h-.05 or b-a<.1:continue
                m=(a+b)/2;d=despejado(o,x+u*m,z+w*m,u,w) if b-a>1.4 else 99
                cod=(2 if o['tipo']=='grada' and u<-.6 or o['tipo']=='torre' and w>-.3 and u<.2 else 1) if d>40 else 3 if d<13 and y==-99 else 2
                segs.append([i,R(a),R(b),R(y),cod,R(min(d,99))])
        vols.append([[R(v) for p in r for v in p],R(h),t,sube,segs])
    return vols,V
E={};H={};cuenta={}
for n,o in enumerate(OBRAS):
    vols,V=partir(o,o['V']);lej=partir(o,o['F'])[0] if o.get('F') else None
    # La entrada: el lado más ancho a ras del suelo que da a la calle.
    if o['tipo'] in('casa','torre','alto'):
        c=[s for v in vols for s in v[4] if s[4]==3 and s[2]-s[1]>3]
        c.sort(key=lambda s:s[1]-s[2])
        for s in c[:2 if o['tipo']=='casa' else 1]:s[4]=4
    for v in vols+(lej or []):
        for s in v[4]:
            if s[4]!=4 or v in (lej or []):s.pop()
    p=unary_union([q[0] for q in V]);c=p.centroid;op=dict(c=o['c'],q=[R(v) for v in o['q']],t=o['tipo'])
    if o['tipo']=='casa':op['v']=VERDE[(o['k']*3)%5];op['w']=VERDE[(o['k']*3+2)%5]
    k=donde.get(o['id'],celda(c.x,c.y));E.setdefault(k,[]).append([op,vols]+([[v[:4]+[[s[:4] for s in v[4]]] for v in lej]] if lej else []));cuenta[o['tipo']]=cuenta.get(o['tipo'],0)+1
    if o['id']:H[o['id']]=[[[R(a),R(b)] for a,b in anillo(q,.2)] for q in getattr(p.buffer(.05),'geoms',[p.buffer(.05)])]
Q={}
for i in quita:Q.setdefault(donde[i],[]).append(i)
exec(open(A+'/jardin.py').read())
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False);f=os.path.join(DIST,'bosqueMarquesDatos.js')
open(f,'w').write(f"""// Lo escribe source/bosqueMarques/datos.py: no editar a mano.
// celda -> [opciones, volúmenes]; cada volumen: [contorno, alto sobre la calle, techo, lado alto, tramos de muro]
// El tercer elemento, si lo hay, son los volúmenes de lejos.
// tramo: [lado, desde, hasta, cota donde empieza (-99, el suelo), 1 sin vista, 2 mira a una vía, 3 a ras de la calle, 4 entrada, distancia a la calzada]
export const obras={J(dict(sorted(E.items())))}
export const reemplazos={J({c:sorted(v) for c,v in sorted(Q.items())})}
export const huellas={J(H)}
export const arboles={J(dict(sorted(T.items())))}
export const faroles={J(Fa)}
export const setos={J(S)}
export const muros={J(W)}
export const talanqueras={J(B)}
export const pisos={J(Pi)}
export const talados={J(X_)}
""")
print(cuenta,'volúmenes',sum(len(o[1]) for l in E.values() for o in l),'árboles',{c:len(v) for c,v in T.items()},'muros',{c:len(v) for c,v in W.items()},os.path.getsize(f))
