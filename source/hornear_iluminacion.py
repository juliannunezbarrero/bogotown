"""Precalcula el atlas de luz difusa de Bogotown.

python source/hornear_iluminacion.py  # NumPy, Pillow, Node 22.15+ y g++ con OpenMP
"""
import gzip
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

import numpy as np
from PIL import Image, ImageDraw

BASE = Path(__file__).resolve().parent
DIST = BASE.parent / 'dist'
CIUDAD = DIST / 'ciudad'
ORIGEN, EXTENSION, PASO = (-3072, -3187), 6144, 2
LADO = EXTENSION // PASO
FORMA_ATLAS = (3, LADO // 4, LADO // 4, 4)
FORMATO_ATLAS = b'GIV2'


def abrir(p):
    archivo = p.read_bytes()
    return gzip.decompress(archivo) if archivo[:2] == b'\x1f\x8b' else archivo


def imagen(tipo, relleno):
    i = Image.new(tipo, (LADO, LADO), relleno)
    return i, ImageDraw.Draw(i)


def pixel(x, z):
    return (x - ORIGEN[0]) / PASO - .5, (z - ORIGEN[1]) / PASO - .5


def plano(ring, escala):
    return [pixel(x / escala, z / escala) for x, z in ring]


def terreno():
    d = np.frombuffer(abrir(CIUDAD / 'relieve.bin'), dtype='<i2').reshape(417, 242)
    d = d.cumsum(0).cumsum(1) * .5
    x = ORIGEN[0] + (np.arange(LADO) + .5) * PASO
    z = ORIGEN[1] + (np.arange(LADO) + .5) * PASO
    # El área de respaldo puede ser menor que las nuevas páginas MDT.
    px = np.clip(x / 48 + 84, 0, 240.999)
    pz = np.clip(z / 48 + 208, 0, 415.999)
    ix, iz = px.astype(int), pz.astype(int)
    tx, tz = px - ix, (pz - iz)[:, None]
    a = d[iz[:, None], ix] * (1 - tx) + d[iz[:, None], ix + 1] * tx
    b = d[iz[:, None] + 1, ix] * (1 - tx) + d[iz[:, None] + 1, ix + 1] * tx
    salida = (a * (1 - tz) + b * tz).astype('<f4')

    def coordenadas(eje, pagina, centro):
        idx = np.flatnonzero(np.floor((eje + centro) / 768 + .5) == pagina)
        xy = (eje[idx] + centro) / 8 + 51 - pagina * 96
        i = xy.astype(int)
        t = xy - i
        pesos = np.array([(1-t)**3, 4-6*t*t+3*t**3, 1+3*t+3*t*t-3*t**3, t**3]) / 6
        return idx, i, pesos

    for p in sorted((CIUDAD / 'mdt').glob('*.bin')):
        u, v = map(int, p.stem.split('_'))
        xi, i, px = coordenadas(x, u, 0)
        zi, j, pz = coordenadas(z, v, 115)
        if not len(xi) or not len(zi):
            continue
        d = np.frombuffer(abrir(p), dtype='<i2').reshape(103, 103)
        d = d.cumsum(0).cumsum(1) * .025
        columnas = sum(d[:, i+k-1] * px[k] for k in range(4))
        salida[np.ix_(zi, xi)] = sum(columnas[j+k-1, :] * pz[k, :, None] for k in range(4))
    return salida


def preparar(archivo, archivos=None):
    predios, vias, zonas, arboles = [], [], [], []
    for p in sorted(CIUDAD.glob('*_*.bin') if archivos is None else archivos):
        if not re.fullmatch(r'-?\d+_-?\d+', p.stem):
            continue
        d = json.loads(abrir(p))
        vias.extend(d[0])
        predios.extend(d[1])
        zonas.extend(d[2])
        arboles.extend(d[3])
    nucleo, copas = json.loads((DIST / 'barrio.json').read_bytes())
    estilos, centro = json.loads(subprocess.run(
        ['node', str(BASE / 'perfiles_iluminacion.mjs')], check=True, capture_output=True,
        input=json.dumps(dict(predios=[d[:3] for d in predios], nucleo=[d[:3] for d in nucleo])).encode(),
    ).stdout)

    suelo = terreno()
    edificios, dibujar = imagen('I', 0)
    propiedades = [[0, 0, 0, 0]]
    todas = [(d[3], 10, forma) for d, forma in zip(predios, estilos)]
    todas += [(d[3], 1, forma) for d, forma in zip(nucleo, centro)]
    # Dibujar del volumen bajo al alto conserva la azotea de los retiros.
    volumenes = []
    for huella, escala, (altura, *color) in todas:
        if len(huella) < 3:
            continue
        xy = plano(huella, escala)
        niveles = [suelo[max(0, min(LADO-1, round(z))), max(0, min(LADO-1, round(x)))] for x, z in xy]
        volumenes.append((float((min(niveles)+max(niveles))*.5+altura), color, xy))
    for y, color, xy in sorted(volumenes, key=lambda v:v[0]):
        dibujar.polygon(xy, fill=len(propiedades))
        propiedades.append([y, *color])

    superficie, cubre = imagen('L', 0)
    # Césped, senderos, pavimentos y asfalto. Una franja de andén queda junto a cada calzada.
    for tipo, ring in zonas:
        if tipo <= 5 and len(ring) >= 3:
            cubre.polygon(plano(ring, 10), fill=1 if tipo <= 2 else 2)
    for w, _, _, ring, *_ in vias:
        if len(ring) >= 2:
            cubre.line(plano(ring, 10), fill=2, width=max(1, round((w*.02+3.4)/PASO)))
    for w, _, _, ring, *_ in vias:
        if len(ring) >= 2:
            cubre.line(plano(ring, 10), fill=3, width=max(1, round(w*.02/PASO)))
    for xs, zs, ancho in [
        ([-89.5, -89.5], [-238, 10], 7.3), ([0, 0], [-238, 10], 7),
        ([95, 95], [-238, 10], 11), ([-120, 110], [-229, -229], 8),
        ([-120, 110], [0, 0], 8), ([-110, 95], [-138, -138], 8),
    ]:
        cubre.line([pixel(x, z) for x, z in zip(xs, zs)], fill=3, width=round(ancho/PASO))
    vegetacion, copa = imagen('L', 0)
    arboles = [(x*.1, z*.1, h) for x, z, h, *_ in arboles] + [(x,z,h) for x,z,h,*_ in copas]
    for x,z,h in sorted(arboles, key=lambda v:v[2]):
        u,v = pixel(x,z)
        r = min(3., max(.38, h*.12))
        copa.ellipse((u-r,v-r,u+r,v+r), fill=min(255,round(h*4)))

    with archivo.open('wb') as f:
        suelo.tofile(f)
        np.asarray(edificios, dtype='<i4').tofile(f)
        np.asarray(superficie, dtype=np.uint8).tofile(f)
        np.asarray(vegetacion, dtype=np.uint8).tofile(f)
        np.asarray(propiedades, dtype='<f4').tofile(f)
    print(f'{len(volumenes):,} volúmenes en {LADO}² celdas de {PASO} m.', flush=True)


def empaquetar_atlas(bruto):
    atlas = np.frombuffer(bruto, dtype=np.uint8).reshape(FORMA_ATLAS).copy()
    # Las diferencias cromáticas de dos canales y la fila precedente
    # se almacenan módulo 256. La GPU recibe el RGBA8 original.
    atlas[:2, :, :, 0] -= atlas[:2, :, :, 1]
    atlas[:2, :, :, 2] -= atlas[:2, :, :, 1]
    atlas[:, 1:] -= atlas[:, :-1].copy()
    return FORMATO_ATLAS + atlas.tobytes()


def recuperar_atlas(datos):
    if datos[:4] != FORMATO_ATLAS:
        raise ValueError('Formato del atlas de iluminación')
    dif = np.frombuffer(datos[4:], dtype=np.uint8).reshape(FORMA_ATLAS)
    atlas = np.cumsum(dif, axis=1, dtype=np.uint8)
    atlas[:2, :, :, 0] += atlas[:2, :, :, 1]
    atlas[:2, :, :, 2] += atlas[:2, :, :, 1]
    return atlas


if __name__ == '__main__':
    with TemporaryDirectory(prefix='chico-luz-') as tmp:
        tmp = Path(tmp)
        ejecutable, entrada, salida = (tmp / nombre for nombre in ('hornear', 'escena', 'atlas'))
        subprocess.run(['g++', '-O3', '-std=c++17', '-fopenmp', str(BASE / 'hornear_iluminacion.cpp'),
                        '-o', str(ejecutable)], check=True)
        preparar(entrada)
        subprocess.run([str(ejecutable), str(entrada), str(salida)], check=True)
        bruto = salida.read_bytes()
        comprimido = gzip.compress(empaquetar_atlas(bruto), compresslevel=9, mtime=0)
        destino = CIUDAD / 'iluminacion_v2.bin'
        temporal = destino.with_suffix('.tmp')
        temporal.write_bytes(comprimido)
        temporal.replace(destino)
        print(f'{len(comprimido):,} bytes comprimidos, {len(bruto):,} expandidos.')
