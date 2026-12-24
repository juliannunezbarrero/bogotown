"""Ícono de Bogotown: la B del logo, más ancha para que se lea a 16 píxeles.
    python3 source/marca/icono.py          escribe favicon.svg, favicon.ico e icono.png en dist/ (necesita Pillow)
"""
from pathlib import Path
from PIL import Image, ImageDraw
import logo

FONDO, TINTA = '#ffdb61', '#122120'
W, H, CORTE = 52, 74, 18          # la letra, en un cuadro de 100
logo.TALLO, logo.TRAVE = 16, 13.5
X, Y = (100 - W) / 2, (100 - H) / 2
TRAZOS = [[(x + X, y + Y) for x, y in t] for t in logo.letra('B', 0, W, lambda x: CORTE * (1 - x / W), lambda x: H)]


def imagen(n, radio, s=16):
    im = Image.new('RGBA', (n * s, n * s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, n * s - 1, n * s - 1), n * s * radio, fill=FONDO)
    for t, color in zip(TRAZOS, (TINTA, FONDO, FONDO)):
        d.polygon([(x * n * s / 100, y * n * s / 100) for x, y in t], fill=color)
    return im.resize((n, n), Image.LANCZOS)


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[2] / 'dist'
    d = ''.join('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in t) + 'Z' for t in TRAZOS)
    (dist / 'favicon.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="{FONDO}"/>'
                                      f'<path fill="{TINTA}" fill-rule="evenodd" d="{d}"/></svg>')
    grande, *otras = [imagen(n, .2) for n in (48, 32, 16)]
    grande.save(dist / 'favicon.ico', append_images=otras, sizes=[(48, 48), (32, 32), (16, 16)])
    imagen(180, 0).convert('RGB').save(dist / 'icono.png', optimize=True)   # iOS le redondea las esquinas
