"""Pasarelas que faltaban sobre la Autopista Sur (punto 37): escribe dist/autopistaSurPasarelas.js.
uv run -q --with shapely python source/autopistaSur/pasarelas.py
Trazas © colaboradores de OpenStreetMap (ODbL), cotejadas con la aérea. Las pilas caen donde no hay calzada, carril ni predio."""
import subprocess
from traza import *
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
T=json.loads(subprocess.run(['node',os.path.join(A,'carriles.mjs')],capture_output=True,text=True,check=True).stdout)
# nombre, familia, corrimiento [x, z], tablero, rampas y gradas que bajan de cada punta. OSM entre paréntesis.
LISTA=[
 ('Autopista Sur · glorieta de la 50, norte','concreto',(0,0),[[-3116,11902],[-3056,11885.1]],  # 54165998
  [('footway',2.6,[[-3116,11902],[-3139.4,11908.6],[-3138,11914.1],[-3120,11909.1]]),('footway',2.6,[[-3056,11885.1],[-3032.4,11878.5],[-3031.2,11883.5],[-3053.9,11890.4]])]),
 ('Autopista Sur · glorieta de la 50, sur','concreto',(0,0),[[-3077.8,12041.6],[-3019,11982.8]],  # 84968095
  [('footway',2.6,[[-3077.8,12041.6],[-3060.8,12055],[-3062.7,12057.5],[-3088,12038.4]]),('footway',2.6,[[-3019,11982.8],[-2992.2,11979.4],[-2992.5,11975.3],[-3013.3,11978.1]])]),
 ('Autopista Sur · pasarela del Portal','tipica',(0,0),[[-7263.7,13776.7],[-7267.4,13815.1],[-7249.4,13895]],  # 553901257 y 1012186724
  [('footway',2.6,[[-7263.7,13776.7],[-7271.7,13754.1],[-7267.8,13752.7],[-7261.2,13772.3],[-7250.4,13769]]),('footway',2.6,[[-7267.4,13815.1],[-7300.3,13829.7],[-7319.1,13837.7]]),
   ('footway',2.6,[[-7249.4,13895],[-7277.6,13909.4],[-7276.4,13912],[-7245.4,13896.3]])]),
 ('Autopista Sur · pasarela del Apogeo','tipica',(0,0),[[-7688.2,13980.7],[-7664.4,14051.1]],  # 1012185449 y 553901267
  [('footway',2.6,[[-7664.4,14051.1],[-7636.2,14041.5],[-7635,14045.1],[-7607.5,14035.8]]),('steps',2.4,[[-7688.2,13980.7],[-7684.3,13969.3]])]),
 ('Autopista Sur · pasarela de la Terminal','tipica',(4.4,1.6),[[-8109.1,14106.9],[-8077,14194.1]],  # 1012184101, corrida al oriente por la huella del catastro
  [('footway',2.6,[[-8077,14194.1],[-8110.6,14206],[-8109.6,14209],[-8079.9,14198.5]]),('steps',2.4,[[-8109.1,14106.9],[-8113.2,14095.6]])]),
 ('Autopista Sur · pasarela de Bosa occidental','tipica',(0,0),[[-8846.3,14552.1],[-8821.9,14573.5],[-8781.7,14609]],  # 430125581
  [('footway',2.6,[[-8846.3,14552.1],[-8828.2,14532],[-8830.6,14530],[-8850.2,14551.9]]),('footway',2.6,[[-8781.7,14609],[-8783.1,14610.5],[-8793.2,14601.6],[-8795.3,14604],[-8785.2,14613],[-8787.1,14615.1],[-8800.8,14603]])]),
]
vias=[];predios=[]
quitados={int(k) for k in re.findall(r'(\d{10}):null',open(os.path.join(RAIZ,'autopistaSurDatos.js')).read())}
for i in range(-36,-10):
    for j in range(45,60):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read())
        vias+=[(v[2],LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100) for v in d[0]];predios+=[(p[0],Polygon([(x/10,z/10) for x,z in p[3]]).buffer(0)) for p in d[1] if p[0] not in quitados]
tm=[LineString(p).buffer(w+.4) for p,w in T['tm'] if len(p)>1]
R=lambda p:[round(p[0],2),round(p[1],2)]
sale=[]
for nombre,familia,(cx,cz),eje,bajan in LISTA:
    m=lambda l:[(x+cx,z+cz) for x,z in l];eje=m(eje);L=LineString(eje);cerca=L.buffer(70)
    V=[(n,l,w) for n,l,w in vias if cerca.intersects(l)];P=[(i,g) for i,g in predios if cerca.intersects(g)]
    malo=unary_union([l.buffer(w+.9) for _,l,w in V]+[t.buffer(.5) for t in tm if cerca.intersects(t)]+[g.buffer(.4) for _,g in P])
    calle=unary_union([l.buffer(w+.2) for _,l,w in V]+[t for t in tm if cerca.intersects(t)])
    # Pilas: en las puntas, y entre ellas la mayor separación que no pase de unos 24 m donde haya sitio.
    libres=[s/2 for s in range(2,int(L.length*2)-1) if not malo.contains(L.interpolate(s/2)) and malo.distance(L.interpolate(s/2))>0]
    quiebres=[L.project(Point(q)) for q in eje];pilas=[];s=0
    while s<L.length-9:
        c=[q for q in libres if s+7<q<=s+24] or [q for q in libres if q>s+7][:1]
        if not c or c[-1]>L.length-4:break
        s=c[-1];pilas.append(s)
    ss=sorted({*quiebres,*pilas});tablero=[R(L.interpolate(s).coords[0])+[1] for s in ss]
    cruces=[]
    for n,l,w in V:
        q=l.intersection(L)
        for g in getattr(q,'geoms',[q]):
            if g.geom_type=='Point' and all(g.distance(Point(o[:2]))>5 for o in cruces):cruces.append(R(g.coords[0])+[5.72,1])
    piezas=[['footway',3,tablero,[ss.index(s) for s in pilas]]]
    avisos=[]
    for tipo,ancho,l in bajan:
        l=m(l);D=LineString(l);z=[]
        # El arranque es exactamente el punto del tablero: así comparten nudo. La cota baja pareja hasta el andén.
        n=max(2,round(D.length/9));cortes=sorted({*[D.project(Point(q)) for q in l],*([D.length*i/n for i in range(n+1)] if tipo=='footway' else [D.length/2])})
        cortes=[c for i,c in enumerate(cortes) if i==0 or c-cortes[i-1]>.6]
        z=[R(D.interpolate(c).coords[0])+[round(1-c/D.length,3)] for c in cortes];z[-1][2]=0
        a=min(tablero,key=lambda q:math.dist(q[:2],l[0]));z[0]=[a[0],a[1],1]
        piezas.append([tipo,ancho,z,[]])
        for q in z:
            if q[2]<.75 and calle.contains(Point(q[:2])):avisos.append(('sobre la vía',q))
            for i,g in P:
                if g.buffer(1).contains(Point(q[:2])):avisos.append(('contra el predio',i,q))
    for i,g in P:
        if g.buffer(1.2).intersects(L):avisos.append(('tablero contra el predio',i))
    sale.append([nombre,False,cruces,piezas]);print(nombre,'largo',round(L.length),'cruces',len(cruces),'pilas',[round(s) for s in pilas],avisos)
J=lambda v:json.dumps(v,separators=(',',':'),ensure_ascii=False)
open(os.path.join(RAIZ,'autopistaSurPasarelas.js'),'w').write('// Lo escribe source/autopistaSur/pasarelas.py: no editar aquí. Formato de pasarelasDatos.js: [nombre, a ras, calzadas que cruza, piezas].\n// Trazas © colaboradores de OpenStreetMap (ODbL).\nexport const pasarelasAutopista=[\n'+',\n'.join(J(s) for s in sale)+'\n]\nexport const familiasAutopista='+J({n:f for n,f,*_ in LISTA})+'\n')
