"""Empaca tres granos de asfalto en una sola imagen, uno por canal.

El asfalto es casi gris: el color lo pone suelos.js y aquí va solo la grava, como
multiplicador alrededor de .5. Así tres superficies más cuestan una descarga, una
textura y una lectura.
  R  carpeta fina y cerrada (worn_asphalt, sin las hojas)
  G  gravilla lavada, con el árido a la vista (concrete_floor_02)
  B  mezcla gruesa y abierta (asphalt_02, girada y con más contraste)
  python3 source/granos_asfalto.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

DIST = Path(__file__).resolve().parents[1]/'dist'


def suave(a, r):
    n = int(3*r)
    img = Image.fromarray(np.rint(np.clip(np.pad(a, n, mode='wrap'), 0, 1)*255).astype(np.uint8))
    return np.asarray(img.filter(ImageFilter.GaussianBlur(r)), float)[n:-n, n:-n]/255


def foto(nombre):
    return np.asarray(Image.open(DIST/f'{nombre}.webp').convert('RGB'), float)/255


def grano(luz, radio, desvio):
    """Quita el tono de gran escala y deja la misma fuerza en los tres."""
    g = luz/np.maximum(.04, suave(luz, radio))-1
    return .5+.5*np.clip(g*desvio/g.std(), -.96, .96)


fina = foto('worn_asphalt')
hojas = suave((fina.max(2)-fina.min(2) > .155).astype(float), 1.5)
hojas = np.clip(suave((hojas > .10).astype(float), 3)*2.2, 0, 1)
luz = fina.mean(2)
for dx, dy in ((171, 93), (-257, 201), (333, -147), (-90, -311)):
    peso = np.where(np.roll(hojas, (dy, dx), (0, 1)) < .05, hojas, 0)
    luz += (np.roll(luz, (dy, dx), (0, 1))-luz)*peso
    hojas = hojas-peso
lavada = foto('concrete_floor_02').mean(2)
gruesa = np.rot90(foto('asphalt_02').mean(2))
gruesa = np.roll(.45*gruesa+.55*suave(gruesa, 1.5), (311, 177), (0, 1))
salida = np.stack((grano(luz, 26, .34), grano(lavada, 22, .44), grano(gruesa, 30, .48)), -1)
Image.fromarray(np.rint(salida*255).astype(np.uint8)).save(DIST/'granos_asfalto.webp', quality=78, method=6)
print((DIST/'granos_asfalto.webp').stat().st_size, 'bytes, hojas sin tapar', round(float((hojas > .3).mean()), 5))
