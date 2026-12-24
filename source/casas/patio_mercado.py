"""Patio de Corabastos: piso de asfalto, camiones contra el muelle de cada nave, bahías pintadas y
arrumes de mercancía. Uso: uv run --with shapely python source/casas/patio_mercado.py
Las naves, vías y andenes salen del mapa del juego; qué hay en cada bahía es supuesto. Idempotente."""
import json,gzip,math,os,random
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
celdas=json.load(open(R+'/source/casas/familias/plana_celdas.json'))['planaMercado']
m=lambda p:[(x/10,z/10) for x,z in p]
naves=[];casas=[];vias=[];publicas=[];arboles=[]
for c in sorted({f'{int(c.split("_")[0])+a}_{int(c.split("_")[1])+b}' for c in celdas for a in(-1,0,1) for b in(-1,0,1)}):
    f=f'{R}/dist/ciudad/urbana/{c}.bin'
    if not os.path.exists(f):continue
    d=json.loads(gzip.decompress(open(f,'rb').read()))
    for v in d[0]:
        l=LineString(m(v[3])).buffer(v[0]/100)
        (vias if v[2]=='Vía de servicio' else publicas).append(l)
    for t in d[4]:
        p=m(t)
        for a,b in zip(p,p[1:]):
            l=math.dist(a,b)
            if l>.05:n=(-(b[1]-a[1])/l*2.6,(b[0]-a[0])/l*2.6);vias.append(Polygon([a,b,(b[0]+n[0],b[1]+n[1]),(a[0]+n[0],a[1]+n[1])]).buffer(0))
    for e in d[3]:arboles.append(Point(e[0]/10,e[1]/10).buffer(1.1))
    for e in d[1]:
        p=m(e[3]);q=Polygon(p).buffer(0);casas.append(q)
        if c in celdas and q.area>1200 and len(p)==4 and e[1]<2:naves.append((e[0],p,q))
# Sólo el conjunto de naves de Corabastos: las que tienen otras dos a menos de 130 m.
naves=[n for n in naves if sum(n[2].centroid.distance(o[2].centroid)<130 for o in naves)>2]
patio=unary_union([n[2] for n in naves]).convex_hull.buffer(12)
patio=patio.difference(unary_union([v.buffer(2.8) for v in publicas if v.intersects(patio)]))
patio=max(getattr(patio,'geoms',[patio]),key=lambda p:p.area).simplify(1.5)
fijo=unary_union([g for g in vias+publicas+arboles if g.intersects(patio)]);C=STRtree(casas)
datos={}
def en(x,z):
    k=f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
    return datos.setdefault(k,{'suelo':[],'camiones':[],'pilas':[],'rayas':[]}) if k in celdas else None
puestos=[]
def libre(g):return patio.contains(g) and not g.intersects(fijo) and not any(casas[k].intersects(g) for k in C.query(g)) and not any(p.intersects(g) for p in puestos)
MOD=[('nhr',6.6,2.2)]*7+[('n300',4.4,1.7)]*2+[('hilux8',5.4,1.9)]*2+[('ducato',5.8,2.1)]
for id,p,q in naves:
    A=sum(p[k][0]*p[(k+1)%4][1]-p[(k+1)%4][0]*p[k][1] for k in range(4))
    for k in range(4):
        a,b=p[k],p[(k+1)%4];L=math.dist(a,b)
        if L<40:continue
        u,v=(b[0]-a[0])/L,(b[1]-a[1])/L;r=random.Random(id*8+k);n=int(L/3.6);g=L/n
        N=(v,-u) if not q.contains(Point((a[0]+b[0])/2+v*.3,(a[1]+b[1])/2-u*.3)) else (-v,u)
        P=lambda s,o:(a[0]+u*s+N[0]*o,a[1]+v*s+N[1]*o)
        rect=lambda s,o,w,D:Polygon([P(s-w/2,o),P(s+w/2,o),P(s+w/2,o+D),P(s-w/2,o+D)])
        for j in range(n):
            s=(j+.5)*g;x,z=P(s,4);c=en(x,z)
            if c is None:continue
            if libre(rect(j*g,1.7,.2,5.6)):
                e,f=P(j*g,1.8),P(j*g,7);c['rayas'].append([round(t,2) for t in(*e,*f)])
            t=r.random()
            if t<.46:
                mod,largo,ancho=r.choice(MOD);o=1.75+r.random()*.5;G=rect(s,o,ancho+.35,largo+.2)
                if libre(G):
                    X,Z=P(s+r.uniform(-.12,.12),o+largo/2+.1);puestos.append(G);c['camiones'].append([round(X,2),round(Z,2),round(math.atan2(N[0],-N[1])+r.uniform(-.035,.035),3),mod])
                    continue
            if t<.86:
                for h in range(1+int(r.random()*3)):
                    S=s+(h-1)*1.12;o=1.35 if r.random()<.75 else r.uniform(2.4,4.6);G=rect(S,o,1.02,.8)
                    if libre(G):X,Z=P(S,o);puestos.append(G);c['pilas'].append([round(X,2),round(Z,2),round(u,3),round(v,3),1 if N==(v,-u) else -1,int(r.random()*1000)])
for k in celdas:
    i,j=map(int,k.split('_'));q=patio.intersection(box(i*256-128,j*256-243,i*256+128,j*256+13))
    for g in getattr(q,'geoms',[q]):
        if g.geom_type=='Polygon' and g.area>120:datos.setdefault(k,{'suelo':[],'camiones':[],'pilas':[],'rayas':[]})['suelo'].append([[round(x,1),round(z,1)] for x,z in g.exterior.coords[:-1]])
datos={k:v for k,v in sorted(datos.items()) if v['suelo'] or v['camiones']}
open(R+'/dist/patioMercadoDatos.js','w').write('// Generado por source/casas/patio_mercado.py. No editar a mano.\nexport const patios='+json.dumps(datos,separators=(',',':'))+'\n')
print(sum(q.area<300 and patio.contains(q) for q in casas),'casas chicas dentro');print(len(naves),'naves',round(patio.area/1e4,1),'ha',{k:[len(v[t]) for t in('camiones','pilas','rayas')] for k,v in datos.items()})
