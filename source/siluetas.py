"""Cajas lejanas de los edificios de 4 pisos o más del mapa central: siluetas.bin (7 o más) y siluetasMedias.bin.
   uv run --with shapely,numpy python source/siluetas.py"""
import gzip,json,pathlib,sys
import numpy as np
from shapely import Polygon
sys.path.insert(0,str(pathlib.Path(__file__).parent/'lejania'))
from cajas import cajas
D=pathlib.Path(__file__).resolve().parents[1]/'dist/ciudad'
def generar():
    # Para distancias de varias cuadras sólo se retiene la silueta, sin polígonos ni texturas.
    salida={'siluetas':bytearray(),'siluetasMedias':bytearray()}
    for f in sorted(D.glob('*_*.bin')):
        if not f.stem.split('_')[0].lstrip('-').isdigit():continue
        for id,pisos,perfil,ring,*_ in json.loads(gzip.decompress(f.read_bytes()))[1]:
            if pisos<4:continue
            pol=Polygon(np.asarray(ring)/10).buffer(0)
            if pol.geom_type!='Polygon' or pol.area<9:continue
            for c in cajas(id,pisos,perfil,pol):salida['siluetas' if pisos>=7 else 'siluetasMedias'].extend(c)
    for nombre,rec in salida.items():
        f=D/(nombre+'.bin')
        if not f.exists() or gzip.decompress(f.read_bytes())!=bytes(rec):f.write_bytes(gzip.compress(bytes(rec),mtime=0))
        print(nombre,len(rec)//13,f.stat().st_size)
if __name__=='__main__':generar()
