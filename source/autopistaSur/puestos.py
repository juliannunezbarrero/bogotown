"""Puestos del andén (punto 37): imprime la línea `puestos` de dist/autopistaSurDatos.js y la reemplaza.
uv run -q --with shapely python source/autopistaSur/puestos.py
Se vieron en fotos de calle (may-2025 y ene-2026) frente al frigorífico de Guadalupe y a la entrada del Apogeo; el sitio exacto y el
color de cada uno son supuestos. Ninguno tapa la calzada, la ciclorruta ni un predio."""
from traza import *
import random
from shapely.geometry import LineString,Point,Polygon,box
from shapely import affinity
from shapely.ops import unary_union
random.seed(37);malo=[]
for i in range(-33,-19):
    for j in range(49,58):
        f=os.path.join(RAIZ,'ciudad','urbana',f'{i}_{j}.bin')
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read());m=lambda r:[(x/10,z/10) for x,z in r]
        malo+=[LineString(m(v[3])).buffer(v[0]/100+.6) for v in d[0]]+[LineString(m(z[1])).buffer(1.35) for z in d[2] if z[0] in(6,7,8) and len(z[1])>1]+[Polygon(m(p[3])).buffer(.5) for p in d[1]]+[Point(q[1]/10,q[2]/10).buffer(.5) for q in d[5]]
malo+=[LineString([q[:2] for q in l]).buffer(a/2+.6) for a,l in pasarelas()]
eje=LineString(E).buffer(60);malo=unary_union([g for g in malo if eje.intersects(g)]);o=[];puestos=[]
def fila(s0,s1,ds,paso,cols,sur):
    s=s0
    while s<s1:
        a,b=en(s-20),en(s+20);g=math.atan2(b[1]-a[1],b[0]-a[0])+(math.pi if sur else 0);g=(g+math.pi)%(2*math.pi)-math.pi
        for d in ds:
            x,z=juego(s,d+random.uniform(-.3,.3));r=affinity.translate(affinity.rotate(box(-1.7,-1.2,1.7,1.2),g,origin=(0,0),use_radians=True),x,z)
            if not r.intersects(malo) and all(r.distance(q)>.5 for q in puestos):puestos.append(r);o.append([round(x,1),round(z,1),round(g,2),random.choice(cols)]);break
        s+=paso*random.uniform(.85,1.5)
fila(5284,5330,[-33,-31,-35,-29,-37],4,['#2f6e58','#2f6e58','#3a5a8c','#5b6166'],False)
fila(5338,5396,[-33,-31,-35,-29,-37],4,['#2f6e58','#35775f','#2f6e58','#8a3a32'],False)
fila(2885,3010,[27,25,29,31,23,33,21],5,['#2f5c9c','#d9c23f','#7a2f33','#5a5f63','#2f8a5a'],True)
p=os.path.join(RAIZ,'autopistaSurDatos.js');s=open(p).read()
s=re.sub(r'export const puestos=\[.*\]','export const puestos='+json.dumps(o,separators=(',',':')).replace('"',"'"),s);open(p,'w').write(s);print(len(o),'puestos')
