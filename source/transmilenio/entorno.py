"""Valida conectores y despeja exclusivamente los troncos dentro de plataformas."""
from pathlib import Path
import gzip,json,math
from shapely import STRtree,Point,LineString,Polygon
from functools import lru_cache

DIST=Path(__file__).resolve().parents[2]/'dist'

@lru_cache(None)
def datos(i,j):
    path=DIST/f'ciudad/urbana/{i}_{j}.bin'
    if not path.exists():
        return [],[],[],[]
    with gzip.open(path) as f:
        return json.load(f)

def generar():
    entrada=DIST/'estacionesTM.js'
    base=entrada.read_text().split('\nexport const enlacesTM')[0].rstrip()
    estaciones=json.loads(base.split(' = ',1)[1])
    vias=json.loads((DIST/'operacionTM.js').read_text().split(' = ',1)[1].split('\nexport')[0])
    buses=STRtree([LineString(p).buffer(3.17 if n==2 else 1.69) for p,n in vias])
    enlaces,troncos={},{}
    for codigo,nombre,x,z,a,tipo,_,_,_,_,islas in estaciones:
        c,s=math.cos(a),math.sin(a)
        def mundo(u,v):
            return x+u*c-v*s,z+u*s+v*c
        def forma(p):
            u,v,g,l,w=p
            return Polygon([mundo(u+i*math.cos(g)-j*math.sin(g),v+i*math.sin(g)+j*math.cos(g))
                            for i,j in [(-w/2,-l/2),(-w/2,l/2),(w/2,l/2),(w/2,-l/2)]])
        vecinos=[(i,j,datos(i,j)) for i in range(math.floor((x-30)/256),math.floor((x+286)/256)+1)
                                 for j in range(math.floor((z+85)/256),math.floor((z+401)/256)+1)]
        puentes=[]
        for iz,de in zip(islas,islas[1:]):
            if tipo==1:
                break
            def punta(p,lado):
                u,v,g,l,_=p
                return u-math.sin(g)*l*lado/2,v+math.cos(g)*l*lado/2
            a0,b0=punta(iz,1)
            a1,b1=punta(de,-1)
            largo=math.hypot(a1-a0,b1-b0)
            if not 1.3<largo<49 or b1<=b0 or abs(a1-a0)>min(3,largo*.22):
                continue
            p=[round(t,4) for t in [(a0+a1)/2,(b0+b1)/2,math.atan2(a0-a1,b1-b0),largo,2.18]]
            huella=forma(p)
            if len(buses.query(huella.buffer(.12),predicate='intersects')):
                continue
            # Una avenida transversal o una calle de acceso debe quedar abierta.
            cruza=False
            for _,_,d in vecinos:
                for ancho,_,_,eje,*_ in d[0]:
                    for (u,v),(r,t) in zip(eje,eje[1:]):
                        if abs((r-u)*c+(t-v)*s)<.35*math.hypot(r-u,t-v):
                            continue
                        if huella.distance(LineString([(u/10,v/10),(r/10,t/10)]))<=ancho/100:
                            cruza=True
                            break
                    if cruza: break
                if cruza: break
            if not cruza: puentes.append(p)
        if puentes: enlaces[codigo]=puentes
        zonas=[forma(p).buffer(.23) for p in islas+puentes]
        for i,j,d in vecinos:
            for u,v,*_ in d[3]:
                if abs(u/10-x)>160 or abs(v/10-z)>160:continue
                if any(q.contains(Point(u/10,v/10)) for q in zonas):
                    troncos.setdefault(f'{i}_{j}',[]).append([u/10,v/10])
    def js(k,d):
        return '\nexport const '+k+'='+json.dumps(d,indent=None,separators=(',',':'))+'\n'
    entrada.write_text(base+'\n'+js('enlacesTM',enlaces)+js('troncosTM',troncos))
    print(sum(map(len,enlaces.values())),'enlaces',sum(map(len,troncos.values())),'troncos')

if __name__=='__main__':
    generar()
