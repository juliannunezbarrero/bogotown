"""Empaqueta los dos hemisferios HDR de Poly Haven para el cielo de Bogotá.

Pasar los dos HDR 2k en el orden que indica CAPAS. Se necesita FFmpeg con
lector Radiance, NumPy y Pillow. La foto y su orientación se conservan.
"""
import argparse
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image

# El centro del disco en el original está en columna 1218 y 1229.
CAPAS = [('kloofendal_48d_partly_cloudy_puresky', 1218),
         ('sunflowers_puresky', 1229)]


def preparar(archivo, centro):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(archivo),
                                   '-frames:v', '1', '-f', 'rawvideo',
                                   '-pix_fmt', 'gbrpf32le', '-'])
    gbr = np.frombuffer(raw, '<f4').reshape(3, 1024, 2048)
    rgb = np.roll(gbr[[2, 0, 1], :512].transpose(1, 2, 0), 1024-centro, axis=1)
    luma = rgb @ [.2126, .7152, .0722]
    # Separar las nubes del núcleo quemado del objetivo. La radiancia
    # de la fotosfera se reconstruye con su radio angular en cielo.js.
    rgb *= (.96/(1+.95*luma))[..., None]
    lineal = np.clip(rgb/1.8, 0, 1)
    srgb = np.where(lineal <= .0031308, 12.92*lineal, 1.055*lineal**(1/2.4)-.055)
    return np.uint8(np.rint(srgb*255))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('carpeta', type=Path)
    parser.add_argument('destino', type=Path)
    args = parser.parse_args()
    capas = [preparar(args.carpeta/(nombre+'_2k.hdr'), x) for nombre, x in CAPAS]
    Image.fromarray(np.vstack(capas)).save(args.destino, quality=88, optimize=True)
