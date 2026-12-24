"""Celdas del borde occidental: el río Bogotá y una celda de la otra orilla.
   uv run --with shapely,numpy,scipy python source/urbana/ampliar.py <carpeta con N04W074.hgt.gz y N04W075.hgt.gz>
(las baldosas SRTM se bajan como dice el README). Antes: bajarBorde.py (OSM) y arbolesBorde.mjs (árboles).
Idempotente y sin regenerar la ciudad:
 - datos/borde_celdas.json es la lista de celdas que se llenan. 32 de ellas las creó vacías
   source/eldorado/celdas.mjs: aquí reciben río, calles y árboles por fuera del lindero del aeropuerto,
   pero su relieve manda (sólo se labra el cauce) y adentro no se pone nada.
 - Calles, bordillos, edificios y zonas pasan por sectores.sector(), con OSM en vez del PBF y de Catastro
   (fuera de Bogotá no hay): por eso los edificios de estas celdas son los pocos que OSM tiene.
 - El terreno es SRTM suavizado, empatado con las páginas vecinas. El cauce lleva lámina casi plana y
   jarillón a ambos lados, también en las celdas viejas que toca el río, lejos de vías y edificios.
 - datos/borde_registro.json.gz guarda las cotas originales que se cambian y lo añadido al atlas.
Datos: © colaboradores de OpenStreetMap (ODbL); SRTM de NASA/USGS (dominio público); árboles derivados de Esri."""
import re,sys,pathlib,random
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
import base
from base import *
from scipy.ndimage import gaussian_filter,distance_transform_edt
from shapely.ops import linemerge,substring,unary_union
D=pathlib.Path(__file__).resolve().parent/'datos'
dest=dist/'ciudad'/'urbana'
lista=[tuple(c) for c in json.loads((D/'borde_celdas.json').read_text())]
nuevas_=set(lista)
base.nuevas=base.urbanas=lambda:set(nuevas_)
import sectores as S
import terreno as M
S.ids={k:6000+n for n,k in enumerate(sorted(nuevas_))}
dorado={tuple(c) for c in json.loads((root/'source/eldorado/celdas_nuevas.json').read_text())}
viejas=({tuple(map(int,p.stem.split('_'))) for p in dest.glob('*_*.bin')}|existentes())-nuevas_|dorado
region=unary_union([caja(*k) for k in nuevas_-dorado])
todas=unary_union([caja(*k) for k in nuevas_])
antigua=unary_union([caja(*k) for k in viejas if k[0]<-30])
def escribir(ruta,datos):
    """Sólo si cambia el contenido, para que repetir deje los mismos bytes."""
    if ruta.exists() and gzip.decompress(ruta.read_bytes())==gzip.decompress(datos):return 0
    ruta.write_bytes(datos);return 1
rutaReg=D/'borde_registro.json.gz'
registro=leer(rutaReg) if rutaReg.exists() else {'nodos':{},'lejanos':{},'atlas':[[],[]]}

# --- OSM -------------------------------------------------------------------------------------------
osm=json.loads(gzip.decompress((D/'borde_osm.json.gz').read_bytes()))
lineas=[(e['id'],e['tags'],[xy(*p) for p in e['g']]) for e in osm if e['tipo']=='w' and len(e['g'])>1]
nodos=[(e['tags'],xy(*e['g'][0])) for e in osm if e['tipo']=='n']
def cerrada(r):return len(r)>3 and r[0]==r[-1]
def pol(r):return sh.Polygon(r).buffer(0)
for e in osm:
    if e['tipo']!='r':continue
    # Las zonas no admiten huecos: del multipolígono se toman los anillos exteriores.
    for g in S.partes(linemerge([sh.LineString([xy(*p) for p in m]) for rol,m in e['m'] if rol!='inner' and len(m)>1]),'LineString'):
        if g.is_ring:lineas.append((e['id'],e['tags'],list(g.coords)))
laminas=[pol(r) for _,t,r in lineas if t.get('natural')=='water' and t.get('water')=='river' and cerrada(r)]
rio=unary_union(laminas)
ejes_rio=[sh.LineString(r) for _,t,r in lineas if t.get('waterway')=='river' and re.search('Bogot',t.get('name',''))]
# El relieve sólo se labra en el río Bogotá; los afluentes conservan el suyo.
cauce=unary_union([g for g in laminas if sum(g.intersection(l).length for l in ejes_rio)>300])
# Sin el pico de pocos metros que el lindero de OSM hace sobre el puente de la cabecera.
aeropuerto=next(pol(r) for _,t,r in lineas if t.get('aeroway')=='aerodrome').buffer(-6).buffer(6)

# --- Puentes ---------------------------------------------------------------------------------------
MOTOR={'primary','secondary','tertiary','trunk','unclassified','residential','service'}
calles=[(t,r) for _,t,r in lineas if t.get('highway','').removesuffix('_link') in MOTOR]
puentes=[]
for t,r in calles:
    l=sh.LineString(r)
    if t.get('bridge')!='yes' or not l.intersects(rio) or not todas.buffer(-20).contains(l.intersection(rio)):continue
    # Prolongar por la misma calzada hasta la corona del jarillón, 24 m más allá del agua.
    pts=[tuple(p) for p in r]
    for _ in range(2):
        pts.reverse()
        while pts[-1] and sh.Point(pts[-1]).distance(rio)<40:
            a,b=np.array(pts[-2]),np.array(pts[-1]);u=(b-a)/np.hypot(*(b-a));mejor=None
            for t2,r2 in calles:
                for q in (r2,r2[::-1]):
                    if tuple(q[0])==pts[-1] and tuple(q[1])!=pts[-2]:
                        v=np.array(q[1])-b;c=float(u@v/np.hypot(*v))
                        if c>.6 and (mejor is None or c>mejor[0]):mejor=(c,q)
            if not mejor:break
            pts+=[tuple(p) for p in mejor[1][1:]]
    l=sh.LineString(pts);agua=l.intersection(rio);s=[l.project(sh.Point(p)) for g in getattr(agua,'geoms',[agua]) for p in g.coords]
    l=substring(l,max(0,min(s)-24),min(l.length,max(s)+24))
    puentes.append((t,l))
puente=unary_union([l.buffer(.4,cap_style='flat') for _,l in puentes])

# --- Celdas ----------------------------------------------------------------------------------------
red={k:[] for k in lista};casas={k:[] for k in lista};potreros=[];asfalto=[]
def repartir(d,g,dato,pad=15):
    a,b,c,e=g.bounds
    for i in range(celda(a-pad,b)[0],celda(c+pad,b)[0]+1):
        for j in range(celda(a,b-pad)[1],celda(a,e+pad)[1]+1):
            if (i,j) in d and g.intersects(caja(i,j,pad)):d[i,j].append(dato)
for id,t,r in lineas:
    h=t.get('highway')
    if h:
        if h in ('proposed','corridor','construction') or t.get('tunnel')=='yes':continue
        # Las vías internas del aeropuerto las dibuja dist/elDoradoAire.js.
        g=sh.LineString(r).difference(aeropuerto.buffer(1))
        # Los senderos no tienen puente propio: se cortan en el agua.
        if h in ('footway','path','track','cycleway','steps','pedestrian') or not g.intersects(puente):g=g.difference(rio.buffer(3))
        if g.intersects(puente):t={**t,'access':'yes'}
        for s in S.partes(g,'LineString'):
            if s.length>3:repartir(red,s,(t,list(s.coords)))
        continue
    if 'building' in t and cerrada(r):
        p=pol(r);c=p.centroid;k=celda(c.x,c.y)
        if k in casas and p.geom_type=='Polygon' and not p.intersects(rio):
            n=t.get('building:levels','')
            pisos=int(n) if n.isdigit() and 0<int(n)<40 else {'warehouse':2,'industrial':2,'yes':1 if p.area<220 else 2,'school':2}.get(t['building'],1)
            casas[k].append((pisos,sh.to_wkb(p.simplify(.3))))
        continue
    if t.get('waterway'):
        if t.get('tunnel') in ('yes','culvert'):continue # entubado: no se ve
        # El cauce principal ya es un polígono de agua; su eje encima se vería como una segunda corriente.
        g=sh.LineString(r).difference(rio.buffer(1))
        for s in S.partes(g,'LineString'):
            if s.length>12:repartir(red,s,(t,list(s.coords)))
        continue
    if not cerrada(r):continue
    if t.get('landuse') in ('farmland','meadow','grass','farmyard','cemetery','greenhouse_horticulture') or t.get('natural') in ('grassland','wetland','scrub') or t.get('leisure') in ('park','golf_course','garden'):
        potreros.append(pol(r).difference(unary_union([rio.buffer(1),aeropuerto])))
    elif t.get('landuse')=='industrial' or t.get('amenity') in ('parking','fuel'):asfalto.append(pol(r).difference(unary_union([rio.buffer(6),aeropuerto])))
    elif S.regla(t):repartir(red,pol(r),(t,r),0)
S.datos=lambda dir,k:red[k] if dir=='red' else casas[k]
arbolado=json.loads((D/'borde_arboles.json').read_text()) if (D/'borde_arboles.json').exists() else {}
def dm(g):
    r=S.compactar_linea(sh.orient_polygons(g).exterior)[:-1]
    return r if len(r)>2 else None
def sin_huecos(p,k=0):
    if not p.interiors or k>9:return [sh.Polygon(p.exterior)]
    x=p.interiors[0].centroid.x;a,b,c,d=p.bounds
    return [s for q in (sh.box(a-1,b-1,x,d+1),sh.box(x,b-1,c+1,d+1)) for g in S.partes(p.intersection(q),'Polygon') for s in sin_huecos(g,k+1)]
# Lo que otros guiones ya pusieron en estas celdas (registros de predios/ y parques/) se conserva.
otros={}
for f in [*(root/'source/predios/datos').glob('aplicado_*.json'),*(root/'source/parques/datos').glob('aplicado_*.json')]:
    for id,v in json.loads(f.read_text()).items():
        k=tuple(map(int,id.split('_')))
        if k in nuevas_:o=otros.setdefault(k,[[],[]]);o[0]+=v['zonas'];o[1]+=v['arboles']
cuenta=np.zeros(6,int);cambios=0
for k in lista:
    id=nombre(*k);previo=(dest/(id+'.bin')).read_bytes() if (dest/(id+'.bin')).exists() else None
    S.sector(k);lim=caja(*k)
    d=leer(dest/(id+'.bin'));vias=[]
    for v in d[0]:
        l=sh.LineString(np.array(v[3])/10)
        if not l.intersects(puente):vias.append(v);continue
        for g,nivel in ((l.difference(puente),0),(l.intersection(puente),2)):
            for s in S.partes(g,'LineString'):
                p=S.compactar_linea(s)
                if len(p)>1 and s.length>.6:vias.append(v[:3]+[p,v[4]]+([None,2] if nivel else []))
    d[0]=vias
    if lim.intersects(puente):
        # El bordillo del tablero lo pone el tablero.
        hueco=unary_union([l.buffer(9,cap_style='flat') for _,l in puentes])
        d[4]=[S.compactar_linea(s) for b in d[4] for s in S.partes(sh.LineString(np.array(b)/10).difference(hueco),'LineString') if s.length>.3]
    d[2]=[z for z in d[2] if z[0]!=3 or not rio.contains(sh.Polygon(np.array(z[1])/10).representative_point())]
    zonas=[]
    bosque=[sh.Polygon(np.array(r)/10).buffer(0) for r in arbolado.get(id,{}).get('bosque',[])]
    tapado=unary_union([rio.buffer(1),aeropuerto,*[sh.LineString(np.array(v[3])/10).buffer(v[0]/100+2) for v in d[0]]])
    edif=unary_union([sh.Polygon(np.array(e[3])/10).buffer(1) for e in d[1]])
    for t,g,tol,extra in [(5,unary_union([a for a in asfalto if a.intersects(lim)]).difference(tapado),.4,['asfalto']),
                          *[(1,p.difference(tapado),.5,[]) for p in potreros if p.intersects(lim)],
                          (2,unary_union(bosque).difference(unary_union([tapado,edif])),.8,['ladera']),
                          (3,rio,.25,[])]:
        for p in S.partes(g.simplify(tol).intersection(lim),'Polygon'):
            for q in sin_huecos(p):
                if q.area>40 and (r:=dm(q)):zonas.append([t,r,*extra])
    d[2]=zonas+d[2]
    # Árboles de la imagen aérea y los sueltos de OSM, fuera de vías, edificios, agua y campo aéreo.
    fuera=unary_union([rio.buffer(1.2),aeropuerto,edif.buffer(1),puente.buffer(7),*[sh.LineString(np.array(v[3])/10).buffer(v[0]/100+1.6) for v in d[0]],*[sh.LineString(np.array(b)/10).buffer(1.6) for b in d[4] if len(b)>1]])
    sh.prepare(fuera)
    puntos=list(arbolado.get(id,{}).get('arboles',[]))+[[round(x*10),round(z*10),8,1] for t,(x,z) in nodos if t.get('natural')=='tree' and celda(x,z)==k]
    d[3]=[p for p in puntos if not sh.intersects_xy(fuera,p[0]/10,p[1]/10)]
    if k in otros:d[2]+=otros[k][0];d[3]+=otros[k][1]
    cuenta+=[len(a) for a in d]
    nuevo=compactar(d,9)
    if previo and gzip.decompress(previo)==gzip.decompress(nuevo):(dest/(id+'.bin')).write_bytes(previo)
    else:(dest/(id+'.bin')).write_bytes(nuevo);cambios+=1
print('Celdas',len(lista),'cambiadas',cambios,dict(zip('vias edificios zonas arboles bordillos nodos'.split(),map(int,cuenta))),flush=True)
# En las celdas viejas, el eje del río sobraba dentro de su propio polígono (se veía una franja con
# bordillos) y las orillas de las celdas con edificios salían en losa: la ronda va en pasto.
ejes=riberas=0;ronda=cauce.buffer(90);registro.setdefault('ribera',{})
for k in sorted(viejas-dorado):
    f=dest/(nombre(*k)+'.bin');lim=caja(*k)
    if k[0]>-30 or not f.exists() or not lim.intersects(ronda):continue
    crudo=f.read_bytes();d=json.loads(gzip.decompress(crudo));id=nombre(*k)
    puestas={json.dumps(z) for z in registro['ribera'].get(id,[])}
    zonas=[z for z in d[2] if json.dumps(z) not in puestas]
    figura=lambda t:[sh.Polygon(np.array(z[1])/10).buffer(0) for z in zonas if z[0] in t and len(z[1])>2]
    agua=unary_union(figura((3,))).buffer(1.5)
    q=[z for z in zonas if z[0]!=10 or not agua.contains(sh.LineString(np.array(z[1])/10))]
    ejes+=len(zonas)-len(q);nuevas_zonas=[]
    if d[1] or len(d[0])>3:
        g=ronda.intersection(lim).difference(unary_union([*figura((1,2,3,4,5)),*[sh.Polygon(np.array(e[3])/10).buffer(1) for e in d[1]],
            *[sh.LineString(np.array(v[3])/10).buffer(v[0]/100+3.2) for v in d[0] if len(v[3])>1]])).buffer(-1).buffer(1)
        nuevas_zonas=[[1,r,'prado'] for p in S.partes(g.simplify(.4),'Polygon') for h in sin_huecos(p) if h.area>40 and (r:=dm(h))]
    if nuevas_zonas:
        # El juego cambia la losa base sólo en bloques de 16 m que caen enteros en una zona 'prado'. Los que
        # ya son casi todo ronda van también como bloque; si no, la losa asoma entre las caras del jarillón.
        tapado=unary_union([sh.Polygon(np.array(e[3])/10).buffer(0) for e in d[1]]+[sh.LineString(np.array(v[3])/10).buffer(v[0]/100+3.2) for v in d[0] if len(v[3])>1])
        verde=unary_union([*figura((1,2,3)),*[sh.Polygon(np.array(z[1])/10) for z in nuevas_zonas]]).buffer(.6)
        bloques=[]
        for n in range(256):
            x=lim.bounds[0]+(n>>4)*16;z=lim.bounds[1]+(n&15)*16;q16=sh.box(x,z,x+16,z+16)
            libre=q16.difference(tapado)
            if q16.intersects(ronda) and libre.area>40 and libre.intersection(verde).area>.6*libre.area:bloques.append(q16)
        nuevas_zonas+=[[1,r,'prado'] for p in S.partes(unary_union(bloques),'Polygon') for h in sin_huecos(p) if (r:=dm(h))] if bloques else []
    if nuevas_zonas:registro['ribera'][id]=nuevas_zonas;riberas+=len(nuevas_zonas)
    else:registro['ribera'].pop(id,None)
    d[2]=nuevas_zonas+q;escribir(rutaReg,compactar(registro,9));escribir(f,compactar(d,9))
print('Celdas viejas: ejes retirados',ejes,'· zonas de ribera',riberas,'en',len(registro['ribera']))

# --- Terreno ---------------------------------------------------------------------------------------
x0,z0,x1,z1=region.bounds
I0,J0=math.floor((x0-500)/8),math.floor((z0+115-500)/8)
W,H=math.ceil((x1+500)/8)-I0+1,math.ceil((z1+115+500)/8)-J0+1
X,Z=np.meshgrid((np.arange(W)+I0)*8.,(np.arange(H)+J0)*8.-115)
registro.setdefault('paginas',[]);paginas={};vieja=np.full((H,W),np.nan);actual=vieja.copy()
rutas={(round(i/3),round(j/3)) for i,j in nuevas_}
def ruta(p):
    f=dist/'ciudad'/'mdt'/(nombre(*p)+'.bin')
    return f if f.exists() else dest/'mdt'/(nombre(*p)+'.bin')
def ventana(p):
    a,b=p[0]*96-51-I0,p[1]*96-51-J0
    return a,b
for u in range(math.floor((I0-51)/96),math.ceil((I0+W+51)/96)+1):
    for v in range(math.floor((J0-51)/96),math.ceil((J0+H+51)/96)+1):
        if not ruta((u,v)).exists():continue
        g=M.leer_mdt(ruta((u,v)),103);paginas[u,v]=g
        a,b=ventana((u,v));p,q=max(0,-a),max(0,-b);n,m=min(103,W-a),min(103,H-b)
        if n>p and m>q:
            actual[b+q:b+m,a+p:a+n]=g[q:m,p:n]
            # Las páginas que creó este guion no son un dato previo.
            if [u,v] not in registro['paginas']:vieja[b+q:b+m,a+p:a+n]=g[q:m,p:n]
for c,h in registro['nodos'].items():
    i,j=map(int,c.split(','));vieja[j,i]=h
vieja/=40
# Nodos que usa alguna celda vieja: 16 m más allá por el spline.
de_viejas=sh.contains_xy(antigua.buffer(17,join_style='mitre'),X,Z)
de_nuevas=sh.contains_xy(region.buffer(25,join_style='mitre'),X,Z)&~de_viejas
M.src=gaussian_filter(M.src,4)
suave=M.consultar(X,Z)
fijos=np.where(de_viejas,vieja,np.nan)
llano=M.fundir(fijos,suave,41)
# Lámina: media del relieve suave junto al cauce, muy filtrada, dos metros más abajo.
P=np.array([l.interpolate(s).coords[0] for l in ejes_rio for s in np.arange(0,l.length,60)])
hp=M.consultar(P[:,0],P[:,1])
def lamina(x,z):
    r=np.empty(x.shape)
    for k in np.ndindex(x.shape[0]):
        w=np.exp(-((x[k][:,None]-P[:,0])**2+(z[k][:,None]-P[:,1])**2)/(2*1500**2))
        r[k]=(w*hp).sum(1)/w.sum(1).clip(1e-300)
    return r-2.2
gruesa=lamina(X[::12,::12],Z[::12,::12])
from scipy.ndimage import zoom,map_coordinates
nivel=map_coordinates(gruesa,[(np.arange(H)/12)[:,None].repeat(W,1),(np.arange(W)/12)[None].repeat(H,0)],order=1,mode='nearest')
sh.prepare(cauce)
cerca=sh.dwithin(cauce,sh.points(X,Z),70)
dr=np.full(X.shape,999.);dr[cerca]=sh.distance(cauce,sh.points(X[cerca],Z[cerca]))
s=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
perfil=nivel+3.3*s((dr-4)/13)
t=s((dr-24)/40)
# Lejos de calles y edificios que ya estaban: esos conservan su rasante.
# El lindero del aeropuerto tampoco se toca: ahí manda source/eldorado/aplanar.py.
obst=[];da=np.full(X.shape,99.);da[cerca]=sh.distance(aeropuerto,sh.points(X[cerca],Z[cerca]))
for k in viejas-dorado:
    if k[0]<-30 and caja(*k,60).intersects(cauce):
        f=dest/(nombre(*k)+'.bin')
        if not f.exists():continue
        d=leer(f)
        obst+=[sh.LineString(np.array(v[3])/10).buffer(v[0]/100+4) for v in d[0] if len(v[3])>1]+[sh.Polygon(np.array(e[3])/10) for e in d[1] if len(e[3])>2]
arbol=sh.STRtree(obst);do=np.full(X.shape,99.)
ij=np.argwhere(cerca);pares,ds=arbol.query_nearest(sh.points(X[cerca],Z[cerca]),max_distance=40,return_distance=True,all_matches=False)
do[tuple(ij[pares[0]].T)]=ds
mascara=np.minimum(s((do-4)/16),s(da/8))
base_=np.where(np.isnan(vieja)|de_nuevas,llano,vieja)
final=np.where(cerca,base_+mascara*(perfil*(1-t)+base_*t-base_),base_)
final=np.rint(final*40)/40
cambia=de_nuevas|cerca&de_viejas
entero=np.rint(final*40)
for j,i in np.argwhere(cambia&de_viejas&~np.isnan(actual)):
    c=f'{i},{j}'
    if c not in registro['nodos'] and entero[j,i]!=actual[j,i]:registro['nodos'][c]=int(actual[j,i])
registro['paginas']=sorted(registro['paginas']+[list(p) for p in rutas-set(paginas)])
escribir(rutaReg,compactar(registro,9)) # antes que las páginas: si algo falla, los originales ya están a salvo
valor=np.where(cambia,entero,actual)
valor=np.where(np.isnan(valor),entero,valor)
escritas=0
for p in sorted(set(paginas)|rutas):
    a,b=ventana(p)
    g=paginas[p].copy() if p in paginas else np.zeros((103,103),int)
    q0,q1,p0,p1=max(0,-b),min(103,H-b),max(0,-a),min(103,W-a)
    if q1<=q0 or p1<=p0:continue
    assert p in paginas or (q0,q1,p0,p1)==(0,103,0,103),p
    g[q0:q1,p0:p1]=valor[b+q0:b+q1,a+p0:a+p1]
    if p in paginas and (g==paginas[p]).all():continue
    (dest/'mdt'/(nombre(*p)+'.bin')).write_bytes(M.codificar(g));escritas+=1
print('Páginas escritas',escritas,'de',len(rutas-set(paginas)),'nuevas; nodos viejos en la ribera',len(registro['nodos']))
# Relieve lejano: nunca por encima del cercano, y sin salto al pasar el borde del mapa.
rh=dest/'horizonte.bin';hz=M.leer_mdt(rh,701).copy();antes=hz.copy()
for c,h in registro['lejanos'].items():
    i,j=map(int,c.split(','));antes[j,i]=h
lx,lz=np.meshgrid((np.arange(701)-400)*48.,(np.arange(1056)-432)*48.)
pts=sh.points(lx,lz);sobre=sh.contains_xy(antigua,lx,lz)
franja=np.where(sobre,sh.dwithin(cauce,pts,50)&~sh.contains_xy(aeropuerto,lx,lz),sh.dwithin(region,pts,900))
for j,i in np.argwhere(franja):
    x,z=lx[j,i],lz[j,i];a,b=x/8-I0,(z+115)/8-J0
    # El mínimo alrededor: la malla lejana une nodos a 48 m y no puede asomar sobre el cauce.
    a0,b0=max(0,int(a)-5),max(0,int(b)-5)
    v=final[b0:int(b)+7,a0:int(a)+7]
    if v.size:cota=v.min()-.35
    else:cota=float(M.consultar(np.array([x]),np.array([z]))[0])
    d=0 if sobre[j,i] else sh.distance(region,sh.Point(x,z));w=float(s(np.array(d/900)))
    n=math.floor(2*(cota*(1-w)+antes[j,i]/2*w))
    if n!=hz[j,i]:
        registro['lejanos'].setdefault(f'{i},{j}',int(antes[j,i]));hz[j,i]=n
escribir(rutaReg,compactar(registro,9))
print('Horizonte',escribir(rh,M.codificar(hz)),'nodos',len(registro['lejanos']))

# --- Tableros de los puentes -----------------------------------------------------------------------
def cota(x,z):
    """Mismo spline que dist/relieve.js, sobre los nodos ya escritos."""
    a,b=x/8-I0,(z+115)/8-J0;i,j=int(a),int(b);u,v=a-i,b-j
    m=lambda t:np.array([(1-t)**3,3*t**3-6*t*t+4,-3*t**3+3*t*t+3*t+1,t**3])/6
    return float(m(v)@(valor[j-1:j+3,i-1:i+3]/40)@m(u))
tab=[]
for t,l in puentes:
    n=math.ceil(l.length/3.6);e=[l.interpolate(k/n,normalized=True) for k in range(n+1)]
    a,b=cota(e[0].x,e[0].y),cota(e[-1].x,e[-1].y);q=[]
    for k,p in enumerate(e):
        f=k/n;s_=f*l.length;c=.9*float(s(np.array(min(s_,l.length-s_)/20)))
        q.append([round(p.x,2),round(p.y,2),0 if k in (0,n) else round(max(0,a+(b-a)*f+c-cota(p.x,p.y)),3)])
    cl=t['highway'].removesuffix('_link');lanes=int(t['lanes']) if t.get('lanes','').isdigit() else 2
    via=next((v for k in lista for v in leer(dest/(nombre(*k)+'.bin'))[0] if len(v)>6 and sh.LineString(np.array(v[3])/10).intersects(l.buffer(.3))),None)
    tab.append(['Río Bogotá',t.get('name') or 'Puente sobre el río Bogotá',lanes,round(max(via[0]/100,1.9),2),1,False,bool(via[4]),q,[]])
    print('Puente',tab[-1][1],cl,round(l.length),'m, alto máximo',max(c[2] for c in q),[round(v) for v in l.centroid.coords[0]])
(dist/'bordeVial.js').write_text('// Generado por source/urbana/ampliar.py: puentes de OSM (ODbL) sobre el río Bogotá en el borde occidental.\n'
 '// Mismo formato de tableros.js; las cotas son relativas al terreno y ya descuentan el cauce.\n'
 'export const tablerosBorde='+json.dumps(tab,ensure_ascii=False,separators=(',',':'))+'\n')

# --- Tablas, atlas y siluetas ----------------------------------------------------------------------
def tabla(c):
    filas={}
    for x,z in sorted(c):
        a=filas.setdefault(x,[])
        if a and a[-1]+1==z:a[-1]=z
        else:a.extend([z,z])
    return json.dumps(filas,separators=(',',':'))
celdas={tuple(map(int,p.stem.split('_'))) for p in dest.glob('*_*.bin')}
pags={tuple(map(int,p.stem.split('_'))) for p in (dest/'mdt').glob('*.bin')}
u=(dist/'urbana.js').read_text()
u=re.sub(r'const ciudad=.*',lambda m:'const ciudad='+tabla(celdas),u,count=1)
u=re.sub(r'const terreno=.*',lambda m:'const terreno='+tabla(pags),u,count=1)
u=re.sub(r'// Celdas rurales.*\nconst rural=.*\n','',u)
u=u.replace('function incluir(','// Celdas rurales del borde occidental (source/urbana/ampliar.py): su piso base es pasto.\nconst rural='+tabla(nuevas_)+'\nfunction incluir(',1)
if 'sectorRural' not in u:u=u.replace('export const paginaUrbana','export const sectorRural=(i,j)=>incluir(rural,i,j)\nexport const paginaUrbana',1)
(dist/'urbana.js').write_text(u)
at=leer(dest/'atlas.bin')
for n in (0,1):
    ya={json.dumps(v,ensure_ascii=False) for v in registro['atlas'][n]}
    at[n]=[v for v in at[n] if json.dumps(v,ensure_ascii=False) not in ya]
V=[];G=[]
for k in lista:
    v,_,zonas,*_=leer(dest/(nombre(*k)+'.bin'))
    for cm,cl,nom,path,*_ in v:
        l=sh.LineString(np.array(path)/10)
        if l.length>=.8:V.append([cl,nom,[[round(x),round(z)] for x,z in l.simplify(.75).coords]])
    for t,r,*extra in zonas:
        if t>5 or extra==['asfalto']:continue
        p=sh.Polygon(np.array(r)/10)
        if p.area>430:G.append([t,[[round(x),round(z)] for x,z in p.simplify(1.8).exterior.coords][:-1]])
at[0]+=V;at[1]+=G;registro['atlas']=[V,G]
escribir(rutaReg,compactar(registro,9))
print('Atlas',escribir(dest/'atlas.bin',compactar(at,9)),'vías',len(V),'zonas',len(G))
