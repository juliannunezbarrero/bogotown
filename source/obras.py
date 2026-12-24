"""Generar con python3 source/obras.py Bogota.osm.pbf, osmium, numpy y Shapely 2."""
import gzip, json, math, re, sys
from pathlib import Path
import numpy as np
import osmium
from shapely import Polygon, LineString, STRtree, box, contains_xy, prepare, union_all
from shapely.affinity import rotate
from shapely.ops import substring

raiz = Path(__file__).resolve().parents[1] / 'dist'
limite = box(-2900, -3015, 2900, 2785)
datos = []

class Datos(osmium.SimpleHandler):
    def way(self, w):
        if not any(w.tags.get(k)=='construction' for k in
                   ['building','landuse','railway','highway','building:part','man_made','amenity']) and not w.tags.get('construction'):
            return
        pts=[]
        for n in w.nodes:
            if not n.location.valid():
                continue
            a=(n.lon+74.0526848)*110954
            b=(n.lat-4.6771797)*110585
            pts.append([round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)])
        if any(abs(x)<2900 and abs(z+115)<2900 for x,z in pts):
            datos.append([w.id,str(w.timestamp)[:10],dict(w.tags),pts])

def proteccion():
    eje=json.loads((raiz/'metroDatos.js').read_text().split('ejeMetro=')[1].splitlines()[0])
    yield LineString(eje).buffer(23)
    # Acceso público y cámara del recorrido frente a El Pedregal.
    yield box(1116,-1152,1198,-1137)
    for f in sorted((raiz/'ciudad').glob('*_*.bin')):
        if not re.fullmatch(r'-?\d+_-?\d+.bin',f.name):
            continue
        v,p,z,*_=json.loads(gzip.decompress(f.read_bytes()))
        for cm,_,_,camino,*_ in v:
            if len(camino)>1:
                yield LineString(np.array(camino)*.1).buffer(.01*cm+.65,quad_segs=3)
        for _,_,_,anillo,*_ in p:
            if len(anillo)>=3:
                yield Polygon(np.array(anillo)*.1).buffer(.55,quad_segs=2)
        for tipo,anillo,*_ in z:
            if tipo==3 and len(anillo)>=3:
                yield Polygon(np.array(anillo)*.1).buffer(.5)

def rectangulo(x,z,l,w,a):
    return rotate(box(x-l/2,z-w/2,x+l/2,z+w/2),a,use_radians=True)

def encajar(forma):
    # Mayor rectángulo interior sobre cuadrícula en el rumbo del predio.
    if forma.is_empty or forma.area<12:
        return
    if forma.geom_type!='Polygon':
        return max((r for g in getattr(forma,'geoms',[]) if g.area>12 and (r:=encajar(g))), default=None)
    puntos=np.array(forma.minimum_rotated_rectangle.exterior.coords)
    ejes=np.diff(puntos,axis=0)
    u,v=ejes[np.linalg.norm(ejes,axis=1).argmax()]
    a=math.atan2(v,u)
    g=rotate(forma,-a,origin=(0,0),use_radians=True)
    x,z,X,Z=g.bounds
    paso=max(.5,(X-x)/200)
    prepare(g)
    libre=contains_xy(g,np.arange(x+.1,X,paso)[None,:],np.arange(z+.1,Z,paso)[:,None])
    h=np.zeros(libre.shape[1],dtype=int)
    mejor=0
    candidato=None
    for j,fila in enumerate(libre):
        h=(h+1)*fila
        pila=[]
        for i,alto in enumerate([*h,0]):
            k=i
            while pila and pila[-1][1]>alto:
                k,filas=pila.pop()
                l,w=(i-k-1)*paso,(filas-1)*paso
                if l*w>mejor and l>=6.1 and w>=2.1:
                    cx=x+.1+(k+i-1)*paso/2
                    cz=z+.1+(j-(filas-1)/2)*paso
                    if g.covers(box(cx-l/2,cz-w/2,cx+l/2,cz+w/2)):
                        mejor=l*w
                        c,s=math.cos(a),math.sin(a)
                        candidato=(mejor,cx*c-cz*s,cz*c+cx*s,l-.07,w-.07,a)
            if alto and (not pila or pila[-1][1]<alto):
                pila.append((k,alto))
    return candidato

obras=[]
ocupado=[]
def agregar(i,tipo,x,z,l,w,a):
    x,z,l,w,a=[round(float(t),2) for t in (x,z,l,w)]+[round(a,6)]
    huella=rectangulo(x,z,l,w,a)
    assert limite.covers(huella) and not any(o.intersects(huella) for o in ocupado)
    ocupado.append(huella)
    obras.append(dict(id=i,tipo=tipo,x=x,z=z,largo=l,ancho=w,a=a))

def generar():
    indice=STRtree(list(proteccion()))
    # Corredor de redes de Quora. El costado occidental queda abierto.
    for j in range(4):
        z=578+65*j
        agregar(-8501-j,'redes',97.4+.0232*(z-531)+5.95,z,62,4.1,1.5476)
    # Lotes en obra de la ladrillera del Portal y La Marlene (source/predios/obras.mjs), a ojo.
    for q in ((-8601, 'excavacion', 575, 17030, 32, 20, -0.75),(-8602, 'edificio', 485, 17092, 32, 20, -0.73),(-8603, 'edificio', -13902, 13615.5, 32, 19, 0.03),(-8604, 'excavacion', -13550, 13630, 38, 22, 0.72)):
        # Fuera del límite de Chicó: sin la comprobación de huellas de agregar().
        obras.append(dict(zip(('id','tipo','x','z','largo','ancho','a'),q)))
    informe=[]
    for i,d,t,p in sorted(datos,key=lambda r:('highway' in r[2],-int(r[1].replace('-','')),r[0])):
        antes=len(obras)
        vial='highway' in t
        estado=None
        if 'railway' in t:
            estado='metro'
        elif d<'2025':
            estado='sin actualización reciente'
        elif i in (1372252932,1372252933,1372252934) or 1557754758<=i<=1557754764:
            estado='integrado en Quora'
        elif len(p)<2 or not vial and p[0]!=p[-1]:
            estado='sin polígono'
        else:
            if p[0]==p[-1]:
                areas=[Polygon(p).buffer(0)]
                if i==1357111929:
                    areas=[areas[0].intersection(box(105,z,250,z+101)) for z in [496,599]]
            else:
                linea=LineString(p)
                r=2.45 if t.get('construction') in ['pedestrian','footway','corridor'] else 4
                areas=[substring(linea,a,a+85).buffer(r,cap_style=2) for a in range(0,math.ceil(linea.length),85)]
            for area in areas:
                area=area.intersection(limite)
                if area.is_empty:
                    continue
                vecinos=list(indice.geometries.take(indice.query(area)))
                vecinos.extend(o.buffer(.65) for o in ocupado if area.intersects(o))
                libre=area.difference(union_all(vecinos))
                r=encajar(libre)
                if not r:
                    continue
                _,x,z,l,w,a=r
                if w>l:
                    l,w,a=w,l,a+math.pi/2
                tipo='vial' if vial or w<5 else 'edificio' if t.get('building') or t.get('name') or i==1357111929 else 'excavacion'
                agregar(i,tipo,x,z,l,w,a)
                assert area.covers(ocupado[-1]) and all(o.disjoint(ocupado[-1]) for o in vecinos)
            estado='representado' if len(obras)>antes else 'sin espacio libre suficiente'
        informe.append((i,d,t.get('name',''),estado,len(obras)-antes))
    (raiz/'obrasDatos.js').write_text('// OSM, SDM.\nexport const obras=[\n '+',\n '.join(json.dumps(o,separators=(',',':')) for o in obras)+'\n]\n')
    Path(__file__).with_name('obras.tsv').write_text('way\tedición\tnombre\testado\tfrentes\n'+''.join('\t'.join(map(str,r))+'\n' for r in sorted(informe)))
    print(len(datos),'elementos,',len(obras),'frentes')

if __name__=='__main__':
    Datos().apply_file(sys.argv[1],locations=True,idx='flex_mem')
    generar()
