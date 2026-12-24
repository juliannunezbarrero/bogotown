"""Ejecutar desde el directorio de las cuatro teselas horizonte de terreno.py."""
from pathlib import Path
import sys, gzip
import numpy as np
from scipy import ndimage as nd
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from terreno import mosaico, M, R, toma, sano, matriz, D

def generar():
    a=mosaico('horizonte',M,R)
    error=~sano(a)
    if error.any():
        a=a[tuple(nd.distance_transform_edt(error,return_distances=False,return_indices=True))]
    paginas=set()
    for p in (D/'norte').glob('*.bin'):
        i,j=map(int,p.stem.split('_'))
        paginas.add((round(i/3),round(j/3)))
    # La malla original y la nueva comparten exactamente las siete filas o
    # columnas de solape del spline.
    for i,j in sorted(paginas):
        if max(abs(i),abs(j))<=4:continue
        q=np.arange(-54,55)
        x,z=np.meshgrid(q+96*i,q+96*j)
        v=nd.gaussian_filter(toma(a,M,R,x*8,z*8-115),.72)[3:-3,3:-3]
        x,z=x[3:-3,3:-3],z[3:-3,3:-3]
        for u in range(max(-4,i-1),min(4,i+1)+1):
            for w in range(max(-4,j-1),min(4,j+1)+1):
                raw=gzip.decompress((D/'mdt'/f'{u}_{w}.bin').read_bytes())
                orig=np.frombuffer(raw,'<i2').reshape(103,103).cumsum(0).cumsum(1)/40+2550
                dx=x-u*96; dz=z-w*96
                sel=(abs(dx)<=51)&(abs(dz)<=51)
                if sel.any():v[sel]=orig[dz[sel]+51,dx[sel]+51]
        matriz(D/'mdt'/f'{i}_{j}.bin',v,40)
if __name__=='__main__':generar()
