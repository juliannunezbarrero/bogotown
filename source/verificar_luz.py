"""Valida los archivos y la continuidad del filtrado bilineal en todas las uniones."""
import gzip
import hashlib
import json
from functools import lru_cache

import numpy as np
from hornear_sectores import DESTINO, inventario

indice = json.loads((DESTINO/'indice.json').read_text())
archivos = inventario()
assert set(indice) == {f'{i}_{j}' for i,j in archivos}


@lru_cache(maxsize=96)
def leer(i, j):
    nombre = f'{i}_{j}'
    datos = (DESTINO/(nombre+'.bin')).read_bytes()
    assert hashlib.sha256(datos).hexdigest()[:12] == indice[nombre], nombre
    bruto = gzip.decompress(datos)
    assert bruto[:4] == b'GIS1'
    a = np.frombuffer(bruto, np.uint8, offset=4).reshape(3,130,130,4)
    a = a.cumsum(axis=1, dtype=np.uint8)
    a[:2,:,:,0] += a[:2,:,:,1]
    a[:2,:,:,2] += a[:2,:,:,1]
    return a


uniones = 0
for i,j in sorted(archivos):
    a = leer(i,j)
    if (i+1,j) in archivos:
        assert np.array_equal(a[:,1:-1,-2:], leer(i+1,j)[:,1:-1,:2]), (i,j,'x')
        uniones += 1
    if (i,j+1) in archivos:
        assert np.array_equal(a[:,-2:,1:-1], leer(i,j+1)[:,:2,1:-1]), (i,j,'z')
        uniones += 1
    if {(i+1,j),(i,j+1),(i+1,j+1)} <= archivos.keys():
        assert np.array_equal(a[:,-2:,-2:], leer(i+1,j+1)[:,:2,:2])
print(f'{len(archivos)} archivos verificados y {uniones} uniones continuas en las tres capas')
