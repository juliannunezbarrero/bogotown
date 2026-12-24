"""Genera dist/cortezas.webp con fotografías CC0 de Poly Haven.

Uso desde la raíz: python3 source/cortezas.py
Fuentes: https://polyhaven.com/a/{nombre}. Licencia: https://polyhaven.com/license
"""
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen

from PIL import Image, ImageEnhance, ImageFilter, ImageStat


def generar():
    nombres = ['jolcham_oak_bark_01', 'eucalyptus_bark', 'bark_willow', 'palm_bark']
    atlas = Image.new('RGB', (1024, 256))
    for i, nombre in enumerate(nombres):
        url = f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{nombre}/{nombre}_diff_1k.jpg'
        with urlopen(url, timeout=30) as respuesta:
            imagen = Image.open(BytesIO(respuesta.read())).convert('RGB')
        imagen = imagen.resize((248, 256), Image.Resampling.LANCZOS)
        # Exposición común para que el tinte del perfil conserve su función.
        exposicion = 117 / ImageStat.Stat(imagen.convert('L')).mean[0]
        imagen = ImageEnhance.Brightness(imagen).enhance(exposicion)
        imagen = imagen.filter(ImageFilter.UnsharpMask(radius=1, percent=65, threshold=3))
        x = 256*i
        atlas.paste(imagen, (x+4, 0))
        atlas.paste(imagen.crop((244, 0, 248, 256)), (x, 0))
        atlas.paste(imagen.crop((0, 0, 4, 256)), (x+252, 0))
    atlas.save(Path('dist/cortezas.webp'), quality=49, method=6)


if __name__ == '__main__':
    generar()
