"""Genera luz por sector con dos rebotes. Ejecutar desde la raíz con Node 24."""
import hashlib
import gzip
import json
import re
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np
import hornear_iluminacion as luz

BLOQUE = 4
LADO = (BLOQUE + 2) * 128
DESTINO = luz.CIUDAD / 'luz_v1'


def inventario():
    archivos = {}
    for carpeta in [luz.CIUDAD, luz.CIUDAD/'norte']:
        for ruta in sorted(carpeta.glob('*_*.bin')):
            if re.fullmatch(r'-?\d+_-?\d+', ruta.stem):
                archivos[tuple(map(int, ruta.stem.split('_')))] = ruta
    declarados = json.loads((luz.DIST/'extensionNorte.js').read_text().split('new Set(')[1].split(')')[0])
    esperados = {f'{i}_{j}' for i in range(-11,12) for j in range(-11,12)} | set(declarados)
    faltan = esperados - {p.stem for p in archivos.values()}
    if faltan:
        raise ValueError(f'Faltan sectores: {sorted(faltan)}')
    return archivos


def hornear(archivos, tmp, bloques):
    exe, escena, atlas = (tmp / n for n in ['hornear', 'entrada', 'salida'])
    subprocess.run(['g++','-O3','-std=c++17','-fopenmp',f'-DLADO_DETALLE={LADO}',
                    str(luz.BASE/'hornear_iluminacion.cpp'),'-o',str(exe)], check=True)
    luz.LADO = LADO
    # Un sector de margen cubre dos rebotes de 54 m y el horizonte solar de 122 m.
    for x,z in bloques:
        i,j = x*BLOQUE, z*BLOQUE
        luz.ORIGEN = (256*i-384, 256*j-499)
        entradas = [p for (a,b),p in archivos.items()
                    if i-1 <= a <= i+BLOQUE and j-1 <= b <= j+BLOQUE]
        luz.preparar(escena, entradas)
        subprocess.run([str(exe),str(escena),str(atlas)],check=True)
        datos = np.memmap(atlas, dtype=np.uint8, mode='r', shape=(3,LADO,LADO,4))
        for a in range(i,i+BLOQUE):
            for b in range(j,j+BLOQUE):
                if (a,b) not in archivos:
                    continue
                u,v = (a-i+1)*128, (b-j+1)*128
                datos[:,v:v+128,u:u+128].tofile(tmp/f'{a}_{b}.raw')
        del datos


def empaquetar(archivos,tmp):
    destino = DESTINO
    destino.mkdir(exist_ok=True)
    luz.FORMA_ATLAS, luz.FORMATO_ATLAS = (3,130,130,4), b'GIS1'
    # Un texel de solape copiado del vecino garantiza el mismo filtrado en ambos lados.
    def leer(i,j):
        return np.memmap(tmp/f'{i}_{j}.raw',dtype=np.uint8,mode='r',shape=(3,128,128,4))
    indice = {}
    for i,j in sorted(archivos):
        a = np.pad(leer(i,j), ((0,0),(1,1),(1,1),(0,0)), mode='edge')
        for dx in [-1,0,1]:
            for dz in [-1,0,1]:
                if (not dx and not dz) or (i+dx,j+dz) not in archivos:
                    continue
                b = leer(i+dx,j+dz)
                filas = [slice(1,129),129,0]
                origen = [slice(None),0,127]
                a[:,filas[dz],filas[dx]] = b[:,origen[dz],origen[dx]]
        bruto = luz.empaquetar_atlas(a.tobytes())
        fichero = destino/f'{i}_{j}.bin'
        temporal = fichero.with_suffix('.tmp')
        comprimido = gzip.compress(bruto,compresslevel=6,mtime=0)
        indice[f'{i}_{j}'] = hashlib.sha256(comprimido).hexdigest()[:12]
        temporal.write_bytes(comprimido)
        temporal.replace(fichero)
    temporal = destino/'indice.tmp'
    temporal.write_text(json.dumps(indice, separators=(',',':')) + '\n')
    temporal.replace(destino/'indice.json')
    print(f'{len(archivos)} sectores en {destino}')


if __name__ == '__main__':
    archivos = inventario()
    bloques = sorted({(a//BLOQUE,b//BLOQUE) for a,b in archivos})
    with TemporaryDirectory() as tmp:
        hornear(archivos,Path(tmp),bloques)
        empaquetar(archivos,Path(tmp))
