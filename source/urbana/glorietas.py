"""Sentido de las glorietas. OSM no repite oneway=yes en junction=roundabout, porque ya lo implica, y los
extractos descartaban junction: 292 tramos quedaron de doble sentido y la mitad de los carros iba en contravía.

  python source/urbana/glorietas.py                       marca un solo sentido en dist/ciudad (idempotente)
  python source/urbana/glorietas.py --extraer bogota.osm.pbf   rehace source/datos/glorietas.json (pide osmium)

Los puntos ya siguen el orden de OSM, que es el de circulación. Sólo cambia la marca del tramo que coincide con
el eje; se omite la 94, que dist/sentidos94.js resuelve aparte. Después: node source/versionar_celdas.mjs
"""
import gzip,json,math,sys
from collections import defaultdict
from pathlib import Path
raiz=Path(__file__).resolve().parents[2];lista=raiz/'source/datos/glorietas.json'

def giro(p):
    """Suma de productos cruzados. Con z hacia el sur, negativo es antihorario visto desde arriba."""
    return sum((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]) for a,b,c in zip(p,p[1:],p[2:]))

if '--extraer' in sys.argv:
    import osmium
    vias=[]
    class Lector(osmium.SimpleHandler):
        def way(self,w):
            if w.tags.get('junction') not in ('roundabout','circular') or 'highway' not in w.tags or w.tags.get('oneway'):return
            p=[]
            for n in w.nodes:
                a=(n.lon+74.0526848)*110954;b=(n.lat-4.6771797)*110585
                p.append([round(.889*a-.4579*b,1),round(-.4579*a-.889*b,1)])
            if giro(p)>1:print('Se omite por girar al revés:',w.id)
            else:vias.append([w.id,p])
    Lector().apply_file(sys.argv[sys.argv.index('--extraer')+1],locations=True)
    lista.write_text('[\n'+',\n'.join(json.dumps(v,separators=(',',':')) for v in vias)+'\n]\n')
    print(len(vias),'ejes de glorieta');sys.exit()

M=8;rejilla=defaultdict(list);celdas=set()
for _,p in json.loads(lista.read_text()):
    for a,b in zip(p,p[1:]):
        l=math.dist(a,b)
        if l<.05:continue
        for k in range(int(l//4)+2):
            t=min(1,4*k/l);x=a[0]+t*(b[0]-a[0]);z=a[1]+t*(b[1]-a[1])
            rejilla[x//M,z//M].append((a,((b[0]-a[0])/l,(b[1]-a[1])/l),l))
            celdas.add((math.floor((x+128)/256),math.floor((z+243)/256)))
def cerca(x,z):
    mejor=(9,None)
    for i in (-1,0,1):
        for j in (-1,0,1):
            for a,(u,v),l in rejilla.get((x//M+i,z//M+j),()):
                t=max(0,min(l,(x-a[0])*u+(z-a[1])*v));d=math.hypot(x-a[0]-t*u,z-a[1]-t*v)
                if d<mejor[0]:mejor=(d,(u,v))
    return mejor
def esGlorieta(eje):
    avance=0
    for (x,z),(X,Z) in zip(eje,eje[1:]):
        for t in (.1,.5,.9):
            d,s=cerca((x+t*(X-x))/10,(z+t*(Z-z))/10)
            if d>.75:return False
            avance+=s[0]*(X-x)+s[1]*(Z-z)
    return avance>0
total=archivos=0
for i,j in sorted(celdas):
    for dir in ('','norte/','urbana/'):
        f=raiz/f'dist/ciudad/{dir}{i}_{j}.bin'
        if not f.exists():continue
        texto=gzip.decompress(f.read_bytes()).decode();d=json.loads(texto);n=0
        for via in d[0]:
            x,z=via[3][0]
            if via[4] or -6000<x<-1500 and -6500<z<-700 or not esGlorieta(via[3]):continue
            via[4]=1;n+=1
        if not n:continue
        nuevo=json.dumps(d,separators=(',',':'),ensure_ascii=False)
        assert len(nuevo)==len(texto),f'{f.name}: cambió algo más que la marca'
        f.write_bytes(gzip.compress(nuevo.encode(),compresslevel=9,mtime=0));total+=n;archivos+=1
print(total,'tramos corregidos en',archivos,'celdas')
