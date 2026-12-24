"""Quita las grietas de la foto del asfalto y de su mapa de normales.

La foto cubre 6,3 m y traía una grieta de lado a lado: repetida, dibujaba rayas
paralelas en todas las calles. Se tapa con grava de la misma foto, corrida la
misma distancia en color y relieve. Las grietas las dibuja ahora suelos.js, que
no se repite. Parte de los originales de un commit anterior:
  python3 source/limpiar_asfalto.py 7c549922
"""
import io
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parents[1]


def suave(a, r):
    """Desenfoque periódico: la foto se repite en los dos ejes."""
    n = int(3*r)
    img = Image.fromarray(np.rint(np.clip(np.pad(a, n, mode='wrap'), 0, 1)*255).astype(np.uint8))
    return np.asarray(img.filter(ImageFilter.GaussianBlur(r)), float)[n:-n, n:-n]/255


def leer(rev, nombre):
    datos = subprocess.check_output(['git', 'show', f'{rev}:dist/{nombre}.webp'], cwd=RAIZ)
    return np.asarray(Image.open(io.BytesIO(datos)).convert('RGB'), float)/255


def main(rev):
    color, normal = leer(rev, 'asphalt_02'), leer(rev, 'asphalt_02N')
    luz = color.mean(2)
    # Una grieta es oscura a la escala de varios granos; la grava suelta no.
    hondo = suave(luz, 24)-suave(luz, 2.6)
    semilla = suave((hondo > .062).astype(float), 5) > .10
    # Las fisuras finas corren casi verticales: promediar a lo largo de ellas.
    fina = suave(luz, 1.6)
    for corrida in (0, .16, -.16, .32, -.32):
        tira = np.mean([np.roll(fina, (k, round(k*corrida)), (0, 1)) for k in range(-21, 22, 3)], axis=0)
        semilla |= suave((suave(luz, 16)-tira > .040).astype(float), 3) > .16
    mascara = np.clip(suave(semilla.astype(float), 7)*2.4-.35, 0, 1)
    alto, ancho = luz.shape
    pendiente = mascara.copy()
    for dx, dy in ((205, 77), (-233, 151), (287, -190), (-331, 40), (149, 301), (401, 211), (-97, -260)):
        origen = np.roll(mascara, (dy, dx), (0, 1))
        peso = np.where(origen < .02, pendiente, 0)
        peso = np.minimum(suave(peso, 3), pendiente)[..., None]
        for img in (color, normal):
            parche = np.roll(img, (dy, dx), (0, 1))
            if img is color:
                # Igualar el tono local para que el injerto no forme una mancha.
                tono = suave(luz+mascara*np.maximum(0, hondo), 30)
                parche = parche*(tono/np.maximum(.05, np.roll(tono, (dy, dx), (0, 1))))[..., None]
            img += (parche-img)*peso
        pendiente = np.clip(pendiente-peso[..., 0], 0, 1)
    # Bajar las manchas grandes, que también delatan la repetición.
    grande = suave(color.mean(2), 40)
    color *= (1+.7*(grande.mean()/grande-1))[..., None]
    print('grieta', round(float((mascara > .5).mean()), 4), 'sin tapar', round(float((pendiente > .3).mean()), 5))
    for nombre, img, q in (('asphalt_02', color, 88), ('asphalt_02N', normal, 88)):
        salida = RAIZ/'dist'/f'{nombre}.webp'
        Image.fromarray(np.rint(np.clip(img, 0, 1)*255).astype(np.uint8)).save(salida, quality=q, method=6)
        print(nombre, alto, ancho, salida.stat().st_size)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '7c549922')
