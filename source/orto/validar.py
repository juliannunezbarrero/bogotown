"""CHICO_ORTO=/ruta/externa python3 -B source/orto/validar.py [--nucleo]"""
from pathlib import Path
import argparse, gzip, json, math
from ortos import muestra, pixel, geograficas, meta, _raiz

dist=Path(__file__).resolve().parents[2]/'dist'

def nucleo():
    """Control relativo sobre el recorte georreferenciado del mapa de Chicó."""
    import cv2, numpy as np
    ref=cv2.imread(str(dist/'ortofoto.webp'),cv2.IMREAD_GRAYSCALE)
    alto,ancho=ref.shape
    assert (ancho,alto)==(256*7,308*7)
    objetivo=(ancho//4,alto//4)
    ref=cv2.resize(ref,objetivo,interpolation=cv2.INTER_AREA)
    y,x=np.indices(ref.shape,dtype=np.float64)
    x=(x+.5)*4/7-124
    z=(y+.5)*4/7-267
    u,v=pixel(x,z)
    n=meta['n']
    bandas=np.zeros(ref.shape+(4,),np.uint8)
    for i in range(meta['ancho']//n):
        for j in range(meta['alto']//n):
            m=(u>=n*i)&(v>=n*j)&(u<n*(i+1))&(v<n*(j+1))
            if not m.any():continue
            fuente=np.memmap(_raiz/f'bandas_{i}_{j}.bin',dtype='uint8',mode='r',shape=(n,n,4))
            bandas[m]=fuente[(v[m]-n*j).astype(int),(u[m]-n*i).astype(int)]
    gris=cv2.cvtColor(bandas[:,:,:3],cv2.COLOR_RGB2GRAY)
    desfase,valor=cv2.phaseCorrelate(ref.astype(np.float32),gris.astype(np.float32))
    return dict(correlacion_grises=float(np.corrcoef(ref.ravel(),gris.ravel())[0,1]),
                desfase_xz_m=list(np.asarray(desfase)*4/7),respuesta_fase=valor)

def cobertura():
    x0,z0,x1,z1=meta['limites_zona_jugable']
    for x,z in [(x0,z0),(x1,z1),(0,-115),(-627,-721),(405.4,1103.65),(96.39,1536.3)]:
        lon,lat=geograficas(x,z)
        u,v=pixel(x,z)
        assert abs(u-(lon-meta['oeste'])/meta['paso'])<1e-6
        assert abs(v-(meta['norte']-lat)/meta['paso'])<1e-6
    cubiertos=0
    xs,zs=range(x0,x1,5),range(z0,z1,5)
    for z in zs:
        for x in xs:
            cubiertos+=muestra(x,z) is not None
    # Distancia perpendicular de 2,68 m al bordillo en el sentido del andén,
    # como en antejardines.py. Ponderar por longitud en la zona jugable.
    total=con_dato=con_senal=0.
    for i in range(-11,12):
        for j in range(-11,12):
            tabla=json.loads(gzip.decompress((dist/'ciudad'/f'{i}_{j}.bin').read_bytes()))
            for borde in tabla[4]:
                for (x,z),(a,b) in zip(borde,borde[1:]):
                    dx,dz=(a-x)*.1,(b-z)*.1
                    largo=math.hypot(dx,dz)
                    if not largo:continue
                    n=math.ceil(largo/2)
                    for k in range(n):
                        u=x*.1+dx*(k+.5)/n-dz/largo*2.68
                        v=z*.1+dz*(k+.5)/n+dx/largo*2.68
                        if not (x0<=u<x1 and z0<=v<z1):continue
                        total+=largo/n
                        p=muestra(u,v)
                        if p is None:continue
                        con_dato+=largo/n
                        if p[0]+p[3]>=35:con_senal+=largo/n
    return dict(puntos_5m=len(xs)*len(zs),con_datos=cubiertos,
                fraccion_superficie=cubiertos/(len(xs)*len(zs)),
                metros_muestreados=total,fraccion_bordes=con_dato/total,
                fraccion_bordes_con_senal=con_senal/total)

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--nucleo',action='store_true',help='Comparar con el recorte local mediante OpenCV y NumPy')
    args=p.parse_args()
    if not _raiz:p.error('Define CHICO_ORTO')
    n=meta['n']
    for i in range(meta['ancho']//n):
        for j in range(meta['alto']//n):
            assert (_raiz/f'bandas_{i}_{j}.bin').stat().st_size==4*n*n
    informe=cobertura()
    if args.nucleo:informe.update(nucleo())
    print(json.dumps(informe,indent=2))
