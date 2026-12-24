"""Campo de Guaymaral: cultivos, arbolado, cercas, vallados y bermas de las vías rurales, por celda.
   uv run -q --with numpy,scipy,shapely,pillow python source/guaymaralZona/campo.py      después de celdas.py; repetible
Escribe dist/guaymaralZonaCampo.js y source/predios/cerramientos/guaymaralZona-vias.json (luego, source/predios/cerramientos.mjs).
Los cultivos salen del calco de campo.json; los árboles, de las copas que se ven en la ortoimagen 2025 (CC BY 4.0), que ya está en
dist/ciudad/orto. Las vías y los edificios, de las celdas."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from comun import *
import numpy as np
from scipy import ndimage as nd
from shapely.geometry import Polygon,LineString,box
from shapely.ops import unary_union,linemerge,substring
from shapely.strtree import STRtree
from shapely import contains_xy,prepare
X0,Z0,X1,Z1=-9400,-13500,-3900,-9600;E=1.25
D={c:leer(ruta(*c)) for c in CELDAS};m=lambda r:[(a/10,b/10) for a,b in r]
# Vecinas de afuera de la zona, para no sembrar sobre sus calles.
V={c:leer(ruta(*c)) for c in {(i+a,j+b) for i,j in CELDAS for a in(-1,0,1) for b in(-1,0,1)}-set(CELDAS) if ruta(*c)}
def poli(r):
    p=Polygon(r);return p if p.is_valid else p.buffer(0)
vias=[(v[0]/100,v[1],v[2],LineString(m(v[3]))) for d in[*D.values(),*V.values()] for v in d[0] if len(v[3])>1]
edif=[poli(m(e[3])) for d in[*D.values(),*V.values()] for e in d[1] if len(e[3])>2]
canchas=[poli(m(z[1])) for d in[*D.values(),*V.values()] for z in d[2] if z[0] in(3,4,5) and len(z[1])>2]
# Invernaderos de plástico: cuentan como construidos.
inver=[poli(r) for r in json.load(open(AQUI+'/campo.json'))['invernaderos']];inver=[p for p in inver if any(p.centroid.within(box(i*256-128,j*256-243,i*256+128,j*256+13)) for i,j in CELDAS)]
edif+=inver
AJUSTE=json.load(open(AQUI+'/topes.json')) if os.path.exists(AQUI+'/topes.json') else {} # lo escribe topes.mjs
DESPEJADA={k for k,v in AJUSTE.items() if len(v)>2 and v[2]} # celdas al tope: sin vallados ni cercas entre potreros
suelta=lambda g:'%d_%d'%celda(g.centroid.x,g.centroid.y) in DESPEJADA
# --- Vías: cuáles son rurales, cuáles de tierra --------------------------------------------------
URBANAS=[box(-8290,-11370,-7670,-10820)] # conjunto Arrayanes de Guaymaral: calles propias con andén
def rural(n,l):
    if n in('Avenida Carrera 45','Calle 201','Conector','Vía de servicio') or any(u.contains(l.centroid) for u in URBANAS):return False
    c=l.interpolate(.5,normalized=True);return dentro(c.x,c.y,20)
TIERRA={'Carrera 109':None,'Calle 221':-5830,'Carrera 55':None}
def tierra(n,l,w):
    if n=='Carrera 55' and w>2.5:return l.interpolate(.5,normalized=True).x>-4900 # frente al patio de carros: tierra en fotos de calle, ene-2025
    return n in TIERRA and (TIERRA[n] is None or l.interpolate(.5,normalized=True).x<TIERRA[n])
R=[(min(w,2.8) if tierra(n,l,w) else w,n,l,tierra(n,l,w)) for w,k,n,l in vias if rural(n,l)]
calzada=unary_union([l.buffer(w) for w,_,_,l in vias]);casas=unary_union([p.buffer(.4) for p in edif]);duro=unary_union([p.buffer(.8) for p in canchas])
campus=[poli(r) for r in json.load(open(AQUI+'/linderos.json')).values()] if os.path.exists(AQUI+'/linderos.json') else []
camposanto=[poli(r) for r in json.load(open(AQUI+'/linderos_cementerios.json')).values()]
filo=[LineString(list(p.exterior.coords)) for p in camposanto] # su cerco lo pone campus.py; por dentro sí van árboles
lotes=unary_union([p.buffer(2.5) for p in campus]) if campus else Polygon()
# --- Copas en la ortoimagen -------------------------------------------------------------------------
A=np.asarray(mosaico(X0,Z0,X1,Z1)).astype(np.float32);g=A[...,1];r=A[...,0];b=A[...,2];L=.2126*r+.7152*g+.0722*b
loc=nd.uniform_filter(L,49);std=np.sqrt(np.maximum(nd.uniform_filter(L*L,5)-nd.uniform_filter(L,5)**2,0));s=nd.gaussian_filter(L,1.2)
copa=(s<np.minimum(loc*.72,62))&(s>12)&(nd.gaussian_filter(std,2)>7)&(nd.gaussian_filter(g-b,1.5)>4)
copa=nd.binary_closing(nd.binary_opening(copa));lab,n=nd.label(copa);copa=(nd.sum(copa,lab,range(n+1))>=12)[lab]
radio=nd.distance_transform_edt(copa)*E
def densidad(p):
    """Fracción de copa dentro de un polígono."""
    a,c,e,f=p.bounds;x,z=(q.ravel() for q in np.meshgrid(np.arange(a,e,2.5),np.arange(c,f,2.5)));q=contains_xy(p,x,z);x,z=x[q],z[q]
    return copa[((z-Z0)/E).astype(int).clip(0,copa.shape[0]-1),((x-X0)/E).astype(int).clip(0,copa.shape[1]-1)].mean() if len(x) else 0
espejo=unary_union([LineString([(-6850+a[0],-13100+a[1]),(-6850+b_[0],-13100+b_[1])]).buffer(max(a[2],b_[2])+1.5) for e in json.load(open(AQUI+'/humedal.json'))['ejes'] for a,b_ in zip(e,e[1:])])
espejo=espejo.union(unary_union([LineString([a[:2],b_[:2]]).buffer(6) for a,b_ in (lambda e:zip(e,e[1:]))(json.load(open(AQUI+'/humedal.json'))['canal'])]))
# --- Cercas, vallados y bermas ------------------------------------------------------------------------
porNombre={}
for w,n,l,t in R:porNombre.setdefault((n,w,t),[]).append(l)
arbolE=STRtree(edif)
tramos=[];vallados=[];suma={}
for (n,w,t),ls in sorted(porNombre.items(),key=lambda q:q[0][0]):
    u=linemerge(ls) if len(ls)>1 else ls[0];u=getattr(u,'geoms',[u])
    for l in u:
        l=l.simplify(.4)
        if l.length<14:continue
        zona=l.buffer(26);propia=l.buffer(.7);cerca_=lambda A,b:[p.buffer(b) for p in A if p.intersects(zona)]
        otras=[q.buffer(W+(3.4 if N!=n else 1.4),cap_style=2 if N==n else 1) for W,_,N,q in vias if N!='Vía de servicio' and q.intersects(zona) and not(N==n and propia.contains(q))];serv=[q.buffer(W+3) for W,_,N,q in vias if N=='Vía de servicio' and q.intersects(zona)]
        estorbo=unary_union([*otras,*serv,*cerca_(edif,1.2),*cerca_(campus,2.5),*cerca_(camposanto,3.5),*cerca_(canchas,.8)]);lejosV=unary_union([*serv,*cerca_(edif,3.4),*cerca_(campus,2.5),*cerca_(canchas,.8),*[q.buffer(W+2.4) for W,_,N,q in vias if q.intersects(zona)]])
        for lado in(1,-1):
            o=l.offset_curve(lado*(w+2),join_style=2)
            q=o.difference(estorbo).difference(l.buffer(w+1.2)) # nada sobre la propia calzada en las curvas cerradas
            for p in getattr(q,'geoms',[q]):
                if p.geom_type!='LineString' or p.length<7:continue
                N_=max(1,round(p.length/70))
                for k in range(N_):
                    c=substring(p,p.length*k/N_,p.length*(k+1)/N_)
                    if c.length<4 or not dentro(c.centroid.x,c.centroid.y):continue
                    franja=c.buffer(7).difference(l.buffer(w+1));d=densidad(franja);cerca=len(arbolE.query(c.buffer(42)))
                    f=[[round(x,1),round(z,1)] for x,z in c.simplify(.3).coords]
                    # El interior del predio queda hacia N=(-uz,ux): la cerca se escribe con el predio a ese lado.
                    if lado<0:f=f[::-1]
                    if cerca>=2 and d<.55 and not suelta(c):e=dict(tipo='malla-eslabonada',amplio=2,color='#6f7f72',alto=2.1,seto=dict(alto=2.6 if (k*7+len(n))%3 else 3.1,fondo=.9));c_='seto'
                    else:
                        e=dict(tipo='postes-puas',amplio=2,ligero=True,alto=1.5,maleza=cerca>0);c_='puas'
                        # Donde no hay copas, el vallado que recoge el agua del potrero corre por dentro de la cerca.
                        if d<.16 and c.length>22 and lado>0:
                            z=l.offset_curve(lado*(w+5.4)).intersection(c.buffer(6,cap_style=2)).difference(lejosV)
                            for h in getattr(z,'geoms',[z]):
                                if h.geom_type=='LineString' and h.length>12:vallados.append(h)
                    if suelta(c) and lado<0:continue # en las celdas al tope, la cerca va por un solo costado
                    suma[c_]=suma.get(c_,0)+c.length
                    tramos.append(dict(puntos=f,nombre=n,**e))
json.dump(dict(predio='Vías rurales de Guaymaral',fuente='Ejes de las celdas (OpenStreetMap, ODbL). Setos recortados, postes de concreto con alambre y sin andén: fotos de calle de las calles 209, 218, 219 y 221, 2024 a 2026.',tramos=tramos,porterias=[]),open(RAIZ+'/source/predios/cerramientos/guaymaralZona-vias.json','w'),ensure_ascii=False)
# --- Árboles --------------------------------------------------------------------------------------------
via=unary_union([l.buffer(w+1.5) for w,_,_,l in vias]);junto=unary_union([l.buffer(w+22) for w,_,l,_ in R])
prohibido=unary_union([via,espejo,casas.buffer(1.6),duro,lotes,*[q.buffer(1.4) for q in filo],*[v.buffer(2.2) for v in vallados]]).buffer(0)
prepare(prohibido);prepare(junto)
P=np.argwhere(copa);x=X0+(P[:,1]+.5)*E;z=Z0+(P[:,0]+.5)*E
ok=~contains_xy(prohibido,x,z)&np.array([dentro(a,c,4) for a,c in zip(x,z)]);x,z=x[ok],z[ok];rad=radio[P[ok][:,0],P[ok][:,1]];cerca=contains_xy(junto,x,z)
azar=np.random.default_rng(24);orden=np.argsort(-rad-azar.random(len(rad))*1.2);puestos={};arboles={c:[] for c in CELDAS}
for c,d in[*D.items(),*V.items()]:
    for a in d[3]:puestos.setdefault((int(a[0]//160),int(a[1]//160)),[]).append((a[0]/10,a[1]/10))
def tope(c):
    n=AJUSTE.get(f'{c[0]}_{c[1]}',[None])[0];return n if n is not None else 45 if len(D[c][1])>11 else 60 if len(D[c][1])>3 else 85
TOPE={c:tope(c) for c in CELDAS} # menos donde ya hay mucho construido
for k in orden:
    a,c=x[k],z[k];i=celda(a,c)
    if i not in arboles or len(arboles[i])>=TOPE[i]:continue
    sep=7.5 if cerca[k] else 11.5
    q=(int(a//16),int(c//16))
    if any((a-u)**2+(c-v)**2<sep*sep for e in(-1,0,1) for f in(-1,0,1) for u,v in puestos.get((q[0]+e,q[1]+f),[])):continue
    t=azar.random();R_=rad[k]
    if R_>3.6 and t<.45:e_,h=4,13+6*azar.random()
    elif R_>2.4 and t<.75:e_,h=7,9+5*azar.random()
    elif R_>1.6:e_,h=int(azar.integers(0,4)),6.5+3.5*azar.random()
    else:e_,h=8,2.6+1.8*azar.random()
    puestos.setdefault(q,[]).append((a,c));arboles[i].append([round(float(a),1),round(float(c),1),round(float(h)*2)/2,e_])
# --- Cultivos ------------------------------------------------------------------------------------------------
J=json.load(open(AQUI+'/campo.json'));cult=[]
for clave,(ox,oz,k) in(('oriente',(-8000,-13200,2.22222)),('occidente',(-9500,-13000,1.72727))):
    for c,q in J[clave]:cult.append((c,poli([(ox+q[i]*k,oz+q[i+1]*k) for i in range(0,len(q),2)])))
firme=unary_union([calzada.buffer(1.1),casas]);quita=unary_union([firme,lotes]);cult=[(6,poli(q)) for q in J['patios']]+cult;tapado=Polygon();limpios=[]
for c,p in cult:
    p=p.difference(quita if c!=6 else firme).difference(tapado).buffer(-1).buffer(1);tapado=tapado.union(p);limpios.append((c,p))
def partes(q):return [p for p in getattr(q,'geoms',[q]) if p.geom_type=='Polygon' and p.area>30]
# Linderos de los cultivos: cerca de postes, y vallado en los costados largos, donde no pasa ya una vía.
vecino=unary_union([calzada.buffer(9),espejo.buffer(12),casas.buffer(4),lotes.buffer(4),duro.buffer(1),*[v.buffer(5) for v in vallados]]);hecho=Polygon();nl=0
for c,p in limpios:
    if c>=5:continue
    for q in partes(p):
        r=list(q.exterior.simplify(2.5).coords)
        for a,b_ in zip(r,r[1:]):
            l=LineString([a,b_])
            if l.length<26:continue
            for t in(lambda g:getattr(g,'geoms',[g]))(l.difference(vecino).difference(hecho)):
                if t.geom_type!='LineString' or t.length<18 or suelta(t) or not dentro(t.centroid.x,t.centroid.y,10):continue
                hecho=hecho.union(t.buffer(9));nl+=t.length
                if t.length>90 and round(abs(t.centroid.x+t.centroid.y))%3==0:vallados.append(t)
                else:tramos.append(dict(puntos=[[round(x,1),round(z,1)] for x,z in t.coords],nombre='lindero de potrero',tipo='postes-puas',amplio=2,ligero=True,alto=1.4))
print('linderos de cultivo',round(nl),'m')
json.dump(dict(json.load(open(RAIZ+'/source/predios/cerramientos/guaymaralZona-vias.json')),tramos=tramos),open(RAIZ+'/source/predios/cerramientos/guaymaralZona-vias.json','w'),ensure_ascii=False)
# --- Humedal -------------------------------------------------------------------------------------------------
agua=[[[round(-6850+u,1),round(-13100+v,1),w] for u,v,w in e] for e in json.load(open(AQUI+'/humedal.json'))['ejes']]+[json.load(open(AQUI+'/humedal.json'))['canal']]
datos={}
for (i,j) in CELDAS:
    X,Z=i*256-128,j*256-243;caja=box(X,Z,X+256,Z+256);o={};plano=lambda r:[round(v) for a,c in r for v in((a-X)*10,(c-Z)*10)]
    p=[[min(c,5)-1,plano(q.exterior.simplify(.5).coords[:-1]),*[plano(h.coords[:-1]) for h in q.interiors if Polygon(h).area>40]] for c,s_ in limpios for q in partes(s_.intersection(caja))]
    if p:o['p']=p
    if arboles[i,j]:
        # Dos de cada tres sólo de cerca: lo que se ve a media distancia no crece.
        o['a']=[v for a in arboles[i,j] for v in(round((a[0]-X)*10),round((a[1]-Z)*10),a[2],a[3])]
    v=[]
    for l in vallados if f'{i}_{j}' not in DESPEJADA else []:
        q=l.intersection(caja)
        for h in getattr(q,'geoms',[q]):
            if h.geom_type=='LineString' and h.length>6:v.append(plano(h.simplify(.4).coords))
    if v:o['v']=v
    # Ejes rurales: [semiancho en cm, de tierra, puntos].
    e=[]
    for w,n,l,t in R:
        q=l.intersection(caja)
        for h in getattr(q,'geoms',[q]):
            if h.geom_type=='LineString' and h.length>1:e.append([round(w*100),int(t),*plano(h.coords)])
    if e:o['e']=e
    q=[p for p in inver if celda(p.centroid.x,p.centroid.y)==(i,j)]
    if q:o['i']=[plano(p.exterior.coords[:-1]) for p in q]
    if AJUSTE.get(f'{i}_{j}',[0,0])[1]:o['m']=1
    if f'{i}_{j}' in DESPEJADA:o['d']=1
    if o:datos[f'{i}_{j}']=o
with open(RAIZ+'/dist/guaymaralZonaCampo.js','w') as f:
    f.write('// Generado por source/guaymaralZona/campo.py. No editar a mano.\n// Vías: © colaboradores de OpenStreetMap (ODbL). Arbolado y cultivos: ortoimagen de Bogotá 2025, SDP, SIGLA S.A.S. e IDECA (CC BY 4.0).\n// Decímetros desde la esquina de la celda. p: cultivos [clase, contorno]; a: árboles [x,z,alto,especie]; v: vallados; m: a media distancia no lleva árboles de aquí; d: berma en tramos largos; e: ejes rurales [semiancho en cm, de tierra, puntos].\nexport const picaderos='+json.dumps(json.load(open(AQUI+'/campo.json'))['picaderos'],separators=(',',':'))+'\nexport const humedal='+json.dumps(agua,separators=(',',':'))+'\nexport const campo={\n'+',\n'.join("'"+k+"':"+json.dumps(v,separators=(',',':')) for k,v in datos.items())+'\n}\n')
print(len(datos),'celdas;',len(limpios),'cultivos;',sum(len(a) for a in arboles.values()),'árboles;',len(vallados),'vallados,',round(sum(l.length for l in vallados)),'m; cercas m',{k:round(v) for k,v in suma.items()},'tramos',len(tramos),'; datos',os.path.getsize(RAIZ+'/dist/guaymaralZonaCampo.js')//1000,'kB')
