"""Lámina original de los talleres de la 65. Python 3, Pillow y NumPy."""
from pathlib import Path
from random import Random
import numpy as np
from PIL import Image, ImageDraw, ImageFont

destino = Path(__file__).resolve().parents[2] / 'dist/calle/carrera65.webp'
azar = Random(65)
atlas = Image.new('RGB', (1024, 1024))
blanco, azul, tinta = '#f6f3e9', '#18508a', '#22242b'


def pieza(fondo, aviso=False):
    global tabla, d
    tabla = Image.new('RGB', (500, 116) if aviso else (244, 244), fondo)
    d = ImageDraw.Draw(tabla)


def guardar(i, grano=1.7):
    # Seis píxeles de sangrado protegen los bordes al reducir la lámina.
    w, h = tabla.size
    t = np.asarray(tabla, float)
    y, x = np.mgrid[:h, :w]
    luz = 1 - .08*(y/h)**4 - .05*np.cos(x/w*6.28) - .07*np.exp(-y/6)
    ruido = np.random.default_rng(i).normal(0, grano, (h, w))
    t = np.clip(t*luz[:, :, None]+ruido[:, :, None], 0, 255).astype('uint8')
    pos = (i % 2*512, i//2*128) if i < 8 else (i % 4*256, 512+(i-8)//4*256)
    atlas.paste(Image.fromarray(np.pad(t, ((6, 6), (6, 6), (0, 0)), 'edge')), pos)


def rotulo(texto, caja, color, letra='arialbd.ttf'):
    fuente = ImageFont.truetype(letra, 120)
    a, b, c, e = fuente.getbbox(texto)
    mascara = Image.new('L', (c-a, e-b))
    ImageDraw.Draw(mascara).text((-a, -b), texto, 255, font=fuente)
    x, y, w, h = caja
    tabla.paste(color, (x, y, x+w, y+h), mascara.resize((w, h), Image.Resampling.LANCZOS))


pieza(blanco, True)
d.rectangle((154, 0, 500, 94), azul)
rotulo('M', (27, 29, 30, 28), '#193964')
rotulo('o', (60, 36, 21, 21), '#c6342a')
rotulo('bil', (85, 29, 43, 28), '#193964')
rotulo('Super', (32, 61, 94, 24), tinta)
d.line((32, 94, 121, 87), '#b42225', 4)
rotulo('Lubricantes La 72 H y D', (169, 19, 316, 34), blanco)
rotulo('Aceites, filtros y montallantas', (199, 60, 257, 20), blanco)
guardar(0)
pieza('#edece4', True)
rotulo('ACEITES Y MONTALLANTAS', (10, 14, 480, 88), '#1c2026', 'arial.ttf')
guardar(1)
pieza('#34383e', True)
rotulo('●  FÁBRICA', (180, 7, 140, 19), blanco, 'arial.ttf')
rotulo('VENTANAS EN ALUMINIO', (14, 36, 472, 40), blanco)
rotulo('PUERTAS    •    VIDRIOS    •    DIVISIONES', (96, 90, 308, 16), blanco)
guardar(2)
pieza('#191d22', True)
rotulo('Inge', (67, 10, 143, 65), blanco, 'arialbi.ttf')
d.rectangle((240, 6, 365, 78), outline='#3e9ce4', width=4)
rotulo('vidrios', (209, 12, 221, 50), '#58a7e5', 'arialbi.ttf')
rotulo('Divisiones de Baño', (161, 87, 179, 18), blanco)
guardar(3)
pieza(blanco, True)
d.polygon([(250, 116), (310, 0), (500, 0), (500, 116)], '#127246')
d.polygon([(226, 116), (286, 0), (302, 0), (242, 116)], '#f1cd3f')
rotulo('LUBRICANTES', (69, 25, 125, 15), tinta)
rotulo('PETROBRAS', (15, 45, 226, 27), '#327345', 'arialbi.ttf')
rotulo('DISTRIBUIDOR', (320, 34, 145, 18), blanco)
rotulo('FILTROS Y ACEITES', (303, 61, 178, 16), blanco)
guardar(4)
pieza('#202124', True)
rotulo('PINTU CARS JR', (17, 10, 303, 47), '#ffe381')
rotulo('LATONERÍA Y PINTURA AUTOMOTRIZ', (41, 82, 418, 20), blanco)
d.polygon([(333, 55), (355, 42), (390, 14), (445, 14), (479, 38), (485, 64), (330, 64)], '#db973f')
d.polygon([(368, 40), (393, 19), (441, 19), (464, 40)], tinta)
for x in (366, 455):
    d.ellipse((x-13, 47, x+13, 73), tinta, blanco, 2)
guardar(5)
pieza('#ffea88', True)
rotulo('SE VENDE', (25, 6, 450, 62), '#bf2920')
d.rectangle((0, 78, 500, 116), '#9e3134')
rotulo('CASAS    •    LOTES    •    BODEGAS', (68, 86, 364, 22), blanco)
guardar(6)
pieza('#24564e', True)
rotulo('CARRERA  65', (21, 16, 458, 84), blanco)
d.rectangle((1, 1, 498, 114), outline=blanco, width=3)
guardar(7)

# Persianas, chapa plegada, puerta con celosía y chapa perforada.
for i in (8, 9, 10):
    pieza('#a7a6a1')
    for x in range(0, 244, 11):
        d.rectangle((x, 0, x+10, 244), azar.choice(['#d0ceca', '#cccac6', '#d8d5cc']))
        d.line((x, 0, x, 244), '#626369', 2)
        d.line((x+2, 0, x+2, 244), blanco)
    if i == 8:
        tabla = tabla.transpose(Image.Transpose.ROTATE_90)
    else:
        d.rectangle((0, 0, 243, 243), outline='#454442', width=4)
        d.rectangle((4, 4, 239, 239), outline='#ede9e3', width=3)
        if i == 10:
            d.rectangle((10, 10, 234, 126), '#282829')
            for x in range(-120, 364, 31):
                for a in (-1, 1):
                    d.line((x, 12, x+a*54, 124), '#a9a69f', 3)
            d.rectangle((8, 8, 235, 127), outline='#c8c6c1', width=5)
        d.rectangle((206, 148, 218, 170), '#3c3935')
        d.rectangle((187, 151, 216, 156), blanco)
    guardar(i, 6)
pieza('#cfcfcb')
for y in range(4, 244, 8):
    for x in range(4+(y//8 % 2)*4, 244, 9):
        d.ellipse((x-2, y-2, x+2, y+2), '#252628')
        d.line((x-1, y+3, x+1, y+3), blanco)
guardar(11, 5)

# Fondo del taller con rieles, fluorescentes y estantes de lubricantes.
def estante(x, y, ancho, alto):
    d.rectangle((x, y, x+ancho, y+alto), '#222221', '#929088', 2)
    for j in range(4):
        v = y+(j+1)*alto//4
        d.rectangle((x, v-3, x+ancho, v), '#96938c')
        for k in range(6):
            a, w = x+3+k*ancho//6, ancho//6-4
            c = azar.choice(['#d5af45', '#7a2526', '#293b56', '#ccccbd', '#265946'])
            h = azar.randint(alto//8, alto//5)
            d.rectangle((a+1, v-h-3, a+w//2, v-6), c)
            d.rounded_rectangle((a, v-h, a+w, v-4), 2, c)
            d.rectangle((a+1, v-h+3, a+w-1, v-h//2), '#b5af97')


pieza('#121413')
d.polygon([(0, 244), (68, 164), (170, 164), (244, 244)], '#46443f')
for a in (38, 166):
    d.polygon([(a, 244), (a+10, 244), (91+a//3, 164)], '#c39735')
for y in (17, 40, 56):
    for x in (79, 160):
        d.line((x-18+y//5, y, x+18-y//5, y), '#efefdc', 3)
estante(3, 79, 54, 131)
estante(181, 74, 60, 151)
estante(72, 99, 65, 62)
guardar(12)
pieza('#1e2023')
estante(0, 0, 243, 243)
guardar(13)
pieza('#3f464c')
for x in range(0, 244, 6):
    tono = azar.randint(110, 181)
    d.rectangle((x, 0, x+5, 244), (tono-10, tono, tono+6))
    d.line((x, 0, x, 244), '#575858', 2)
for x in range(5, 244, 20):
    d.line((x+2, 0, x+2, 244), '#363a3b', 5)
    d.line((x, 0, x, 244), '#e2dfd8', 3)
for y in (12, 124, 232):
    d.line((0, y, 244, y), '#d8d5cf', 4)
guardar(14)
pieza('#e8ddbb')
for y in range(0, 244, 61):
    for x in range(0, 244, 61):
        d.rectangle((x, y, x+60, y+60), outline='#a7a08e', width=3)
        for a in range(0, 360, 90):
            d.pieslice((x+6, y+6, x+54, y+54), a, a+55, '#514238')
guardar(15, 5)
atlas.save(destino, quality=85, method=6)
