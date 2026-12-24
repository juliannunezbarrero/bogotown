"""Colegios, universidades y cementerios de Guaymaral: del lindero a edificios, canchas, patios, árboles, cerco y portería.
   uv run -q --with numpy,scipy,shapely,pillow python source/guaymaralZona/campus.py      antes de campo.py; repetible
Escribe dist/guaymaralZonaDatos.js, source/guaymaralZona/linderos.json y source/predios/cerramientos/guaymaralZona-<campus>.json.
Linderos: OpenStreetMap (ODbL), en osm_linderos.json, o los de sitios.py. Huellas: las de Catastro (CC BY 4.0) que ya traen las
celdas, corridas hasta calzar con su cubierta en la ortoimagen 2025 (CC BY 4.0). De esa ortoimagen salen también el color de cada
cubierta, los patios, el tipo de cada cancha y las copas. Lo que decide una persona (alturas, fachadas, porterías, letreros) va en
sitios.py."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
import numpy as np
from scipy import ndimage as nd
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely import contains_xy
E=1.25;poli=lambda r:(lambda p:p if p.is_valid else p.buffer(0))(Polygon(r));m=lambda r:[(a/10,b/10) for a,b in r]
OSM=json.load(open(AQUI+'/osm_linderos.json'));DEF={}
exec(compile(open(AQUI+'/sitios.py').read(),'sitios.py','exec')) # llena SITIOS
class Foto:
    def __init__(s,caja):
        s.x0,s.z0=caja[0],caja[1];A=np.asarray(mosaico(*caja)).astype(np.float32);s.A=A;r,g,b=(A[...,k] for k in range(3));L=.2126*r+.7152*g+.0722*b;s.L=L
        # Verde de pasto o de hoja, o amarillo de pasto seco; lo demás es cubierta, patio o vía.
        s.verde=nd.uniform_filter(((g>r*1.02)&(g>b*1.08)|(g>r*.9)&(g>b*1.28)).astype(np.float32),3)>.5
        loc=nd.uniform_filter(L,49);std=np.sqrt(np.maximum(nd.uniform_filter(L*L,5)-nd.uniform_filter(L,5)**2,0));q=nd.gaussian_filter(L,1.2)
        c=(q<np.minimum(loc*.72,62))&(q>12)&(nd.gaussian_filter(std,2)>7)&(nd.gaussian_filter(g-b,1.5)>4);s.copa=nd.binary_closing(nd.binary_opening(c))
        s.Z,s.X=np.mgrid[0:A.shape[0],0:A.shape[1]];s.X=s.x0+(s.X+.5)*E;s.Z=s.z0+(s.Z+.5)*E
    def m(s,p):
        a,b,c,d=p.bounds;i=np.s_[max(0,int((b-s.z0)/E)-1):int((d-s.z0)/E)+2,max(0,int((a-s.x0)/E)-1):int((c-s.x0)/E)+2];return i,contains_xy(p,s.X[i],s.Z[i])
    def color(s,p):
        if p.is_empty:return np.array([150,150,150.])
        i,q=s.m(p);return np.median(s.A[i][q],axis=0) if q.sum()>2 else np.array([150,150,150.])
def hexa(c,f=1.0,sat=1.0):
    c=np.asarray(c,float);y=c.mean();c=(y+(c-y)*sat)*f;return '#%02x%02x%02x'%tuple(int(max(18,min(244,v))) for v in c)
def calza(f,p,tope=22):
    """Corre una huella hasta donde más se separa lo que cubre de lo que la rodea."""
    if p.area<60:return 0,0
    mejor=(-9,0,0)
    for dx in range(-tope,tope+1,3):
        for dz in range(-tope,tope+1,3):
            q=translate(p,dx,dz);i,a=f.m(q.buffer(-1));j,b=f.m(q.buffer(4).difference(q.buffer(1)))
            if not a.any() or not b.any():continue
            v=(~f.verde[i][a]).mean()+.5*f.verde[j][b].mean()+.004*(f.L[i][a].mean()-f.L[j][b].mean())-.006*math.hypot(dx,dz)
            if v>mejor[0]:mejor=(v,dx,dz)
    return mejor[1:]
r1=lambda q:[[round(x,1),round(z,1)] for x,z in q]
def rect(p):
    q=list(p.minimum_rotated_rectangle.exterior.coords)[:4];return q if math.dist(q[0],q[1])>=math.dist(q[1],q[2]) else q[1:]+q[:1]
DESPEJADA={k for k,v in (json.load(open(AQUI+'/topes.json')) if os.path.exists(AQUI+'/topes.json') else {}).items() if len(v)>2 and v[2]} # celdas al tope (topes.mjs): sus costados van sin seto
VIAS=[];EDIF=[];CANCHAS=[]
for c in CELDAS:
    d=leer(ruta(*c));VIAS+=[(v[0]/100,v[2],LineString(m(v[3]))) for v in d[0] if len(v[3])>1];EDIF+=[(e[0],e[1],poli(m(e[3]))) for e in d[1] if len(e[3])>2];CANCHAS+=[poli(m(z[1])) for z in d[2] if z[0]==4 and len(z[1])>2]
SERV='Vía de servicio'
def armar(n,s):
    lin=s.get('lindero') or OSM[n];P=poli(lin)
    if P.exterior.is_ccw:lin=lin[::-1]
    # Nunca sobre una calzada: el lindero de OSM a veces llega al eje de la calle.
    calle=unary_union([l.buffer(w+(1.9 if N not in('Avenida Carrera 45',) else 3)) for w,N,l in VIAS if N!=SERV and l.intersects(P.buffer(12))])
    Q=P.difference(calle);Q=max(getattr(Q,'geoms',[Q]),key=lambda g:g.area).buffer(-.3).simplify(.8);lin=list(Q.exterior.coords)[:-1];P=Q
    if P.exterior.is_ccw:lin=lin[::-1]
    a,b,c,d=P.bounds;f=Foto((a-60,b-60,c+60,d+60));dato=dict(id=n,lindero=r1(lin),quita=[],calles=[],edificios=[],pisos=[],canchas=[],anillos=[],techos=[],vias=[],bahias=[],buses=[],arboles=[],extras=[],ligero=True,losa=14,puertas=[])
    H=s.get('ed',{});muro=s.get('muro','#b0664a');hechos=[]
    mover=s.get('mover');cerca_=[(i,q,p) for i,q,p in EDIF if P.contains(p.representative_point()) or p.intersection(P).area>.6*p.area]
    for i,q,p in cerca_:
        dato['quita'].append(i);k=str(i)[-4:]
        if s.get('solo_mano') or k in s.get('sin',()):continue
        h=dict(H.get(k,{}));dx,dz=h.pop('mover',None) or mover or calza(f,p,s.get('tope',9))
        p=translate(p,dx,dz).simplify(s.get('simplifica',.5));hechos.append((k,q,p,h))
    for h in s.get('mano',[]):h=dict(h);p=poli(h.pop('p'));hechos.append(('mano',h.get('q',1),p,h))
    puestos=Polygon()
    for k,q,p,h in sorted(hechos,key=lambda t:-t[2].area):
        p=p.intersection(P.buffer(-.4)).difference(puestos.buffer(.25));p=max(getattr(p,'geoms',[p]),key=lambda g:g.area) if not p.is_empty else p
        if p.geom_type!='Polygon' or p.area<9 or p.area<.25*Polygon(p.exterior).minimum_rotated_rectangle.area and p.area<30:continue
        p=Polygon(p.exterior).simplify(max(.4,s.get('simplifica',0)));puestos=puestos.union(p);R=p.minimum_rotated_rectangle;lleno=p.area/R.area;C=f.color(p.buffer(-1.2) if p.area>60 else p);rojo=C[0]>C[2]*1.28 and C[0]>C[1]*1.12;L=float(C.mean())
        o=dict(q=min(q,s.get('pisos',3)));nave=p.area>650 and lleno>.86 and not rojo
        o['q']=1 if p.area<48 else o['q'];o['h']=h.get('h') or (8.6 if nave else 3.25*o['q']+.4);o['q']=h.get('q',1 if nave else o['q'])
        if lleno>.93 and p.area>35:p=Polygon(rect(p)).intersection(P)
        qs=list(p.exterior.coords)[:-1]
        if p.exterior.is_ccw:qs=qs[::-1]
        o['t']=h.get('t') or ('curva' if nave and len(qs)==4 else 'teja' if rojo and len(qs)>4 else 'aguas' if len(qs)==4 and (rojo or p.area<900) else 'plana')
        o['v']=h.get('v') or ('alta' if nave else s.get('v','aulas') if p.area>90 else 'aulas');o['c']=h.get('c',muro);o['tc']=h.get('tc') or hexa(C,1.45 if L<90 else 1.22,1.15)
        o['alcance']=28;o['liso']=1
        o.update({a_:b_ for a_,b_ in h.items() if a_ not in o});dato['edificios'].append(dict(p=r1(qs),**o))
    casas=unary_union([poli(e['p']) for e in dato['edificios']]+[poli(x['p']) for x in s.get('extras',[]) if len(x['p'])>2])
    # Canchas: los pedazos que cortó el borde de celda se vuelven a unir.
    q=unary_union([p.buffer(.35) for p in CANCHAS if p.intersects(P)]);l=[poli(rect(g.buffer(-.35))) for g in getattr(q,'geoms',[q]) if g.area>90 and g.intersection(P).area>.8*g.area and g.intersection(casas).area<.2*g.area] if not s.get('sin_canchas') else []
    l=[(None,g) for g in l]+[(t,poli(g)) for t,g in s.get('canchas',[])]
    ov=[a_ for a_ in s.get('anillos',[])]
    for t,g in l:
        C=f.color(g.buffer(-1.5));R,G,B=C
        t=t or ('futbol' if G>R and G>B*1.15 and g.area>1500 else 'juego' if G>R*1.02 and G>B*1.15 else 'azul' if B>R*1.12 else 'futsalRoja' if R>G*1.3 else 'arcilla' if R>G*1.15 else 'asfalto')
        g=g.intersection(P.buffer(-1.3)).difference(casas.buffer(1));g=max(getattr(g,'geoms',[g]),key=lambda v:v.area)
        q=rect(g.buffer(-.01))
        # El rectángulo girado que quepa entero en el lote y fuera de las casas.
        for _ in range(14):
            Qr=Polygon(q)
            if P.buffer(-1).contains(Qr) and not Qr.intersects(casas):break
            cx,cz=Qr.centroid.coords[0];q=[(cx+(x-cx)*.95,cz+(z-cz)*.95) for x,z in q]
        else:continue
        dato['canchas'].append([t,r1(q)])
    for r,w,col,car in ov:dato['anillos'].append([r1(r),w,col,car])
    duro=unary_union([poli(q) for _,q in dato['canchas']]);pista=unary_union([poli(r).difference(poli(r).buffer(-w)) for r,w,*_ in ov]) if ov else Polygon()
    # Patios y senderos: lo que no es verde ni está construido.
    if not s.get('sin_pisos'):
        i=~f.verde&~f.copa&contains_xy(P.buffer(-1.6),f.X,f.Z)&~contains_xy(unary_union([casas.buffer(1.4),duro.buffer(1),pista.buffer(1)]),f.X,f.Z);i=nd.binary_opening(i,iterations=1);i=nd.binary_closing(i,iterations=2)
        lab,k=nd.label(i);sz=nd.sum(i,lab,range(k+1))
        for t in np.argsort(-sz)[:s.get('patios',7)]:
            if sz[t]*E*E<170:break
            q=lab==t;U=unary_union([box(f.x0+a_*E,f.z0+j*E,f.x0+(b_)*E,f.z0+(j+1)*E) for j in np.nonzero(q.any(1))[0] for a_,b_ in tiras(q[j])]).buffer(1.2,join_style=1).buffer(-1.2,join_style=1).simplify(2)
            U=U.difference(unary_union([casas.buffer(.4),duro.buffer(.6),pista.buffer(.4)])).intersection(P.buffer(-1.6))
            for g in getattr(U,'geoms',[U]):
                if g.geom_type!='Polygon' or g.area<150:continue
                C=f.color(g);rojo=C[0]>C[2]*1.38 and C[0]>C[1]*1.2;mat='paving' if rojo or C.mean()>125 else 'road'
                for h in sin_huecos(g):dato['pisos'].append([mat,r1(list(h.exterior.coords)[:-1]),'#c58168' if rojo and C.mean()<140 else '#cbb596' if rojo else '#c9c4b8' if mat=='paving' else '#b3b1ac'])
    for q in s.get('pisos_mano',[]):dato['pisos'].append([q[0],r1(q[1]),q[2]])
    for k in('techos','vias','bahias','buses'):dato[k]=s.get(k,[])
    # Letreros y porterías que van por delante del cerco: `frente` metros hacia la calle.
    dato['extras']=[]
    for e in s.get('extras',[]):
        e=dict(e);d=e.pop('frente',None)
        if d is not None:
            q=[P.exterior.interpolate(P.exterior.project(Point(*v))) for v in e['p'][:2]];u=math.atan2(q[1].y-q[0].y,q[1].x-q[0].x);k=[(math.sin(u)*t,-math.cos(u)*t) for t in(d,-d)]
            k=k[0] if not P.contains(Point(q[0].x+k[0][0]*2/abs(d)*1,q[0].y+k[0][1]*2/abs(d)*1)) else k[1];e['p']=[[round(v.x+k[0],2),round(v.y+k[1],2)] for v in q]
        dato['extras'].append(e)
    # Buses: [desde, hasta, cuántos, hacia dónde miran (dx,dz), color]
    dato['buses']=[[round(a_[0]+(b_[0]-a_[0])*k/max(1,N-1),1),round(a_[1]+(b_[1]-a_[1])*k/max(1,N-1),1),round(math.atan2(v[1],v[0]),3),col] for a_,b_,N,v,col in s.get('buses',[]) for k in range(N)]
    # Cerco: por la calle, el del sitio; por los demás lados, malla o seto donde hay copas.
    tr=[];G=[(w,N,l_) for w,N,l_ in VIAS if N!=SERV and l_.intersects(P.buffer(18))];N_=len(lin)
    for k in range(N_):
        A,B=lin[k],lin[(k+1)%N_];L_=math.dist(A,B)
        if L_<2:continue
        o=LineString([A,B]);nv=min(((l_.distance(o.interpolate(.5,normalized=True))-w,N) for w,N,l_ in G),default=(99,''));frente=nv[0]<9
        q=dict(s['cerco']) if frente else dict(s.get('lado',dict(tipo='malla-eslabonada',color='#5f7f6c',alto=2.1,amplio=2)),ligero=True);
        if '%d_%d'%celda((A[0]+B[0])/2,(A[1]+B[1])/2) in DESPEJADA and not frente:q.pop('seto',None)
        q.update(puntos=r1([A,B]),nombre=nv[1] if frente else 'costado');
        if frente:dato['calles'].append(r1([A,B]))
        if tr and tr[-1]['nombre']==q['nombre'] and {a_:v for a_,v in tr[-1].items() if a_ not in('puntos','nombre')}=={a_:v for a_,v in q.items() if a_ not in('puntos','nombre')} and tr[-1]['puntos'][-1]==q['puntos'][0]:tr[-1]['puntos'].append(q['puntos'][1])
        else:tr.append(q)
    port=[];ps=list(s.get('puertas',[]))
    if s.get('puerta_auto'):
        # Portería supuesta: el tramo del frente más despejado, cerca del mayor patio.
        pat=max((poli(q_) for _,q_,_ in dato['pisos']),key=lambda v:v.area,default=P).centroid;c_=[]
        for l_ in dato['calles'] or [r1(lin[:2])]:
            o=LineString(l_);u=o.length
            for t_ in np.arange(9,max(9.1,u-9),5):
                v=o.interpolate(t_);
                if v.distance(casas)>10.5 and v.distance(P.exterior)<.5 and (duro.is_empty or v.distance(duro)>9):c_.append((v.distance(pat),v))
        if c_:v=min(c_,key=lambda q_:q_[0])[1];ps.append(dict(x=v.x,z=v.y,ancho=6,color='#33363a',hojas='batientes'))
    for g in ps:
        g=dict(g);p=P.exterior.interpolate(P.exterior.project(Point(g['x'],g['z'])));g['x'],g['z']=round(p.x,1),round(p.y,1);paso=g.pop('paso',True);port.append(g)
        if paso:dato['puertas'].append([g['x'],g['z'],g['ancho']])
    # Árboles de las copas, lejos de lo construido.
    lib=unary_union([casas.buffer(2.6),duro.buffer(1),pista.buffer(1),*[poli(q).buffer(.3) for _,q,_ in dato['pisos'] if len(q)>2],*[LineString(l_).buffer(w/2+1.4) for w,_,l_ in dato['vias']],*[Point(p_[0],p_[1]).buffer(p_[2]/2+4) for p_ in dato['puertas']],*[Point(*b_[:2]).buffer(6.5) for b_ in dato['buses']],*[LineString(b_).buffer(4) for b_ in dato['bahias']]])
    i=f.copa&contains_xy(P.buffer(-2),f.X,f.Z)&~contains_xy(lib,f.X,f.Z);rad=nd.distance_transform_edt(f.copa)*E;az=np.random.default_rng(sum(map(ord,n)));J=np.argwhere(i);J=J[np.argsort(-rad[i]-az.random(len(J))*1.5)];ok=[]
    for j,k in J:
        if len(ok)>=round(.72*s.get('arboles',int(28+P.area/2600))):break
        x,z=f.X[j,k],f.Z[j,k]
        if any((x-u)**2+(z-v)**2<81 for u,v,*_ in ok):continue
        R_=rad[j,k];t=az.random();e,h=(7,9+5*az.random()) if t<s.get('pinos',.3) else (int(az.integers(0,3)),5.5+min(R_,5)*1.5+2*az.random());ok.append((round(float(x),1),round(float(z),1),round(float(h),1),e))
    dato['arboles']=[[*a_,None,'campo'] if i_%5 else list(a_) for i_,a_ in enumerate(ok)]+[[*a_] for a_ in s.get('arboles_mano',[])]
    json.dump(dict(predio=s['nombre'],fuente='Lindero de OpenStreetMap (ODbL). '+s['fuente'],dentro=r1([P.representative_point().coords[0]])[0],tramos=tr,porterias=port),open(f"{RAIZ}/source/predios/cerramientos/guaymaralZona-{n}.json",'w'),ensure_ascii=False)
    print(n,'edificios',len(dato['edificios']),'canchas',[c_[0] for c_ in dato['canchas']],'patios',len(dato['pisos']),'árboles',len(ok),'puertas',len(dato['puertas']))
    return dato
def tiras(v):
    k=np.nonzero(np.diff(np.r_[0,v.astype(np.int8),0]))[0];return list(zip(k[::2],k[1::2]))
def sin_huecos(g):
    """Parte un polígono con huecos en piezas simples, a lado y lado de cada hueco."""
    if not [h for h in g.interiors if Polygon(h).area>25]:return [Polygon(g.exterior)]
    h=max(g.interiors,key=lambda h:Polygon(h).area);x=Polygon(h).centroid.x;a,b,c,d=g.bounds;r=[]
    for q in(box(a-1,b-1,x,d+1),box(x,b-1,c+1,d+1)):
        t=g.intersection(q)
        for p in getattr(t,'geoms',[t]):
            if p.geom_type=='Polygon' and p.area>25:r+=sin_huecos(p)
    return r
solo=sys.argv[1:]
D=[armar(n,s) for n,s in SITIOS.items() if not solo or n in solo]
# Cementerios: conservan las vías y los árboles de la celda; aquí van el lindero, las capillas y el cerco.
CEM=[]
for n,s in CEMENTERIOS.items():
    P=poli(OSM[n]).difference(unary_union([l.buffer(w+(2 if N!='Avenida Carrera 45' else 5)) for w,N,l in VIAS if N!=SERV]));P=max(getattr(P,'geoms',[P]),key=lambda g:g.area).buffer(-.4).simplify(1);lin=list(P.exterior.coords)[:-1]
    if P.exterior.is_ccw:lin=lin[::-1]
    a,b,c,d=P.bounds;f=Foto((a-20,b-20,c+20,d+20));ed=[];quita=[]
    for i,q,p in EDIF:
        h=s['ed'].get(str(i)[-4:])
        if h and P.buffer(2).contains(p.centroid):
            quita.append(i);qs=list(p.simplify(.6).exterior.coords)[:-1];qs=qs[::-1] if p.exterior.is_ccw else qs
            ed.append(dict(dict(p=r1(qs),h=4,q=1,t='plana',v='aulas',c=s['muro'],tc=hexa(f.color(p),1.2),alcance=28),**h))
    port=[]
    for g in s['puertas']:
        g=dict(g);g.pop('paso',0);p=P.exterior.interpolate(P.exterior.project(Point(g['x'],g['z'])));g.update(x=round(p.x,1),z=round(p.y,1));port.append(g)
    CEM.append(dict(id=n,lindero=r1(lin),quita=quita,edificios=ed,f=s['f'],paso=s['paso'],placa=s['placa'],puertas=[[g['x'],g['z'],g['ancho']] for g in port],ligero=True,calles=[],**{k:[] for k in('pisos','canchas','anillos','techos','vias','bahias','buses','arboles','extras')}))
    json.dump(dict(predio=s['nombre'],fuente='Lindero de OpenStreetMap (ODbL). Setos y pinos del borde: fotos de calle de la Calle 209, jul-2024, y de la Autopista, feb-2026.',dentro=r1([P.representative_point().coords[0]])[0],tramos=[dict(tipo='malla-eslabonada',color='#5f7f6c',alto=2.1,amplio=2,ligero=True,cerrado=True,nombre='lindero',puntos=r1(lin+[lin[0]]))],porterias=port),open(f"{RAIZ}/source/predios/cerramientos/guaymaralZona-{n}.json",'w'),ensure_ascii=False)
    print(n,'capillas',len(ed),'puertas',len(port))
json.dump({d['id']:d['lindero'] for d in D},open(AQUI+'/linderos.json','w'));json.dump({d['id']:d['lindero'] for d in CEM},open(AQUI+'/linderos_cementerios.json','w'))
with open(RAIZ+'/dist/guaymaralZonaDatos.js','w') as f:
    f.write('// Generado por source/guaymaralZona/campus.py. No editar a mano.\n// Linderos: © colaboradores de OpenStreetMap (ODbL). Huellas: Catastro de Bogotá (CC BY 4.0). Cubiertas, patios y copas: ortoimagen 2025, SDP, SIGLA S.A.S. e IDECA (CC BY 4.0).\nexport const campus=[\n'+',\n'.join(json.dumps(d,ensure_ascii=False,separators=(',',':')) for d in D)+'\n]\nexport const cementerios=[\n'+',\n'.join(json.dumps(d,separators=(',',':')) for d in CEM)+'\n]\n')
print(len(D),'campus;',os.path.getsize(RAIZ+'/dist/guaymaralZonaDatos.js')//1000,'kB')
