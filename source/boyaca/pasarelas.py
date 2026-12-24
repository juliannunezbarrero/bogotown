"""Puentes peatonales que faltaban sobre la Avenida Boyacá (punto 13g): escribe dist/avenidaBoyacaPasarelas.js.
uv run -q --with shapely python source/boyaca/pasarelas.py
Trazas: © colaboradores de OpenStreetMap (ODbL), con su número de vía. Los apoyos caen en los separadores y en el andén, nunca en un carril.
No van las de la 116 (vía 232489770), la Calle 12 (1264214194) y la Primero de Mayo (1008739055): su traza choca con el tablero vial de encima."""
import gzip,json,math,os
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
A=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.join(A,'..','..','dist')
GALIBO=5.72
# nombre, vías de OSM, vano, y accesos [tipo, puntos] desde arriba hasta el suelo.
P=[
 ('Gratamira','189245860, 809025763 y 645869365',[(-4466.1,-3389.3),(-4347.9,-3376)],[('steps',[(-4466.1,-3389.3),(-4465.7,-3392.3),(-4449.5,-3390.7)]),('footway',[(-4347.9,-3376),(-4347.1,-3379.4),(-4355.9,-3399.1),(-4363.5,-3395.7),(-4361.1,-3390.3)])]),
 ('Sotileza','79672161',[(-4413.9,-2970.5),(-4287.6,-2921.7)],[('footway',[(-4413.9,-2970.5),(-4413,-2973.8),(-4392.1,-2966)]),('footway',[(-4287.6,-2921.7),(-4302.9,-2902.3),(-4311.5,-2908.3),(-4303.5,-2918.2)])]),
 # Estas dos no traen accesos en OSM: escalera recta a lo largo del andén, por suponer.
 ('Colegio Kennedy','371272586',[(-4886.4,2295.3),(-4833.7,2303.7)],[('steps',[(-4886.4,2295.3),(-4888.6,2294.9),(-4890.8,2307.8)]),('steps',[(-4833.7,2303.7),(-4831.5,2304.1),(-4833.7,2317)])]),
 ('CAI Normandía','31115429',[(-5082,3367.6),(-5039.5,3381.9)],[('steps',[(-5082,3367.6),(-5085.4,3366.5),(-5081.6,3354)]),('steps',[(-5039.5,3381.9),(-5036.1,3383),(-5039.9,3395.5)])]),
 ('Carlos Lleras','31115196, 611906432, 1017917637 y 611906451',[(-5534.8,4999.7),(-5478.8,5014)],[('steps',[(-5534.8,4999.7),(-5536.3,5005.2),(-5532.6,5006.2),(-5530.5,4998.2)]),('steps',[(-5478.8,5014),(-5477,5007.2),(-5473.3,5008.2),(-5474.5,5012.9)])]),
 ('Multiplaza','164658383, 1017917640, 1017917642 y 611916693',[(-5837.6,6151),(-5711,6179.6)],[('footway',[(-5837.6,6151),(-5845,6182),(-5848.1,6181.3),(-5840.2,6150)]),('footway',[(-5711,6179.6),(-5711.9,6183.5),(-5740.2,6177.8)])]),
 ('La Felicidad','227495100',[(-5881.2,6336.5),(-5861.4,6341.1),(-5785.4,6358.6)],[('footway',[(-5881.2,6336.5),(-5889.1,6369.9),(-5893,6369),(-5884.1,6331.5)]),('footway',[(-5785.4,6358.6),(-5795.1,6399.2),(-5799,6398.5),(-5792.3,6372.1)])]),
 ('Pío X','1008739053, 227495087 y 1008739054',[(-5804.6,9573.2),(-5778.3,9562.8),(-5742.5,9549.3)],[('footway',[(-5804.6,9573.2),(-5807,9575.4),(-5807.7,9578.4),(-5806.5,9581.2),(-5803,9582.8),(-5799.7,9582.8),(-5796.6,9581.1),(-5795.4,9578),(-5796.2,9574.5)]),('footway',[(-5742.5,9549.3),(-5739.1,9551.1),(-5737.9,9553.2),(-5738,9555.7),(-5739.8,9558),(-5743.2,9559.7),(-5745.4,9559),(-5747.5,9557.6)])]),
 ('San Cayetano','1008739057, 167932348 y 638432088',[(-5475.8,10781.7),(-5414.4,10763),(-5407.5,10760.9)],[('footway',[(-5475.8,10781.7),(-5479.8,10782.7),(-5483.4,10782.5),(-5486.1,10780.9),(-5486.9,10778.7),(-5486.7,10775.8),(-5484,10773.1),(-5480.2,10772.4),(-5477.2,10773.3)]),('footway',[(-5407.5,10760.9),(-5404.5,10758),(-5404.1,10755.9),(-5405.2,10752.7),(-5407.6,10750.8),(-5411.1,10750.7),(-5413.8,10752.9),(-5414,10756.2)])]),
 ('Las Delicias','1016672437, 690309067 y 690309069',[(-5154.8,12384),(-5098.3,12381.5)],[('footway',[(-5154.8,12384),(-5156.6,12369.8),(-5153.8,12369.4),(-5152.3,12380.7)]),('footway',[(-5098.3,12381.5),(-5096.2,12395.4),(-5097.7,12395.6),(-5099.6,12383.3)])]),
]
CANAL=[(1560,1976),(2000,2792),(2920,3312),(3336,3936)] # abierto: ahí no cabe una pila en el separador del centro
vias=[];casas=[]
for i in range(-26,-14):
    for j in range(-31,52):
        f=next((p for p in (os.path.join(RAIZ,'ciudad',c,f'{i}_{j}.bin') for c in ('urbana','norte','')) if os.path.exists(p)),None)
        if f:
            d=json.loads(gzip.open(f).read());casas+=[Polygon([(x/10,z/10) for x,z in e[3]]).buffer(0) for e in d[1]]
            for v in d[0]:vias.append((LineString([(x/10,z/10) for x,z in v[3]]),v[0]/100))
R=lambda v:round(v,2);salida=[];avisos=[]
def partir(p,paso):
    r=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,round(math.dist(a,b)/paso));r+=[(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(1,n+1)]
    return r
for nombre,osm,vano,accesos in P:
    eje=LineString(vano);cerca=[(l,w) for l,w in vias if l.distance(eje)<30];cal=unary_union([l.buffer(w) for l,w in cerca])
    refs=[]
    for l,w in cerca:
        q=l.intersection(eje)
        for p in getattr(q,'geoms',[q]):
            if p.geom_type=='Point' and all(math.dist((p.x,p.y),r[:2])>2 for r in refs):refs.append([R(p.x),R(p.y),GALIBO])
    # Apoyos: en las dos puntas y al centro de cada separador donde quepa la pila (1,1 m libres por lado).
    libre=eje.difference(cal.buffer(.55));cortes=set()
    for t in getattr(libre,'geoms',[libre]):
        if t.is_empty or t.length<.3:continue
        a,b=sorted((eje.project(Point(t.coords[0])),eje.project(Point(t.coords[-1]))))
        if a<1 or b>eje.length-1:
            cortes.add(R(1.2 if a<1 else eje.length-1.2));a,b=(1.2,b) if a<1 else (a,eje.length-1.2)
            if b-a>14:cortes|={R(a+(b-a)*k/round((b-a)/18)) for k in range(1,round((b-a)/18))}|{R(b if a==1.2 else a)}
            continue
        # El del centro es el que queda entre la segunda y la tercera de las cuatro calzadas.
        d=sorted(eje.project(Point(r[:2])) for r in refs)
        if len(d)==4 and d[1]<(a+b)/2<d[2] and any(u<eje.interpolate((a+b)/2).y<v for u,v in CANAL):continue
        n=max(1,round((b-a)/18));cortes|={R(a+(b-a)*(k+.5)/n) for k in range(n)}
    q=[(0,None)]+[(c,'p') for c in sorted(cortes)]+[(eje.length,None)]
    for v in vano[1:-1]:q.append((eje.project(Point(v)),None))
    q.sort(key=lambda t:t[0]);q2=[]
    for s,k in q:
        if q2 and s-q2[-1][0]<.4:
            if k:q2[-1]=(q2[-1][0],k)
            continue
        q2.append((s,k))
    pts=[[*map(R,eje.interpolate(s).coords[0]),1] for s,_ in q2];pilas=[i for i,(_,k) in enumerate(q2) if k]
    luz=max(b[0]-a[0] for a,b in zip([t for t in q2 if t[1]],[t for t in q2 if t[1]][1:])) if len(pilas)>1 else 0
    piezas=[['footway',2.85,pts,pilas]]
    for tipo,p in accesos:
        l=LineString(p);d=partir(p,3 if tipo=='footway' else 2.6);acum=[0]
        for a,b in zip(d,d[1:]):acum.append(acum[-1]+math.dist(a,b))
        r=[[R(x),R(z),round(1-s/acum[-1],3)] for (x,z),s in zip(d,acum)]
        if 5.7/l.length>.165:tipo='steps' # más empinado que eso no se sube en silla: va en escalera
        tapa=sum(l.buffer(1.1).intersection(c).area for c in casas if c.distance(l)<1.1)
        invade=l.buffer(1.2).intersection(cal).area;pie=[i for i in range(2,len(r)-3) if i%4==2 and cal.distance(Point(r[i][:2]))>.8 and r[i][2]>=.42]
        piezas.append([tipo,2.4 if tipo=='footway' else 2.35,r,pie if tipo=='footway' else []])
        avisos.append(f'   {tipo} {l.length:.0f} m, pendiente {570/l.length:.0f} %, invade {invade:.1f} m2 de calzada y {tapa:.1f} de predio')
    salida.append((osm,['Boyacá · '+nombre,False,refs,piezas]));avisos.append(f'{nombre}: vano {eje.length:.0f} m, {len(refs)} calzadas, {len(pilas)} apoyos, luz mayor {luz:.0f} m')
J=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
open(os.path.join(RAIZ,'avenidaBoyacaPasarelas.js'),'w').write("""// Lo escribe source/boyaca/pasarelas.py: no editar aquí. Trazas © colaboradores de OpenStreetMap (ODbL).
// Mismo formato de pasarelasDatos.js: [nombre, a ras, calzadas que pasan debajo [x, z, gálibo], piezas [tipo, ancho, [x, z, altura de 0 a 1], apoyos]].
export const pasarelasBoyaca=[
"""+',\n'.join(f'// OSM {o}\n{J(p)}' for o,p in salida)+'\n]\n')
print('\n'.join(avisos))
