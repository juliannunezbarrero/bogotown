"""Banco mono de efectos CC0. Uso: python source/mezcla_calle.py /tmp/sonidos
Requiere ffmpeg, numpy, scipy, soundfile y py7zr. Ver audio.md.
"""
from pathlib import Path
import io
import subprocess
import sys
import zipfile
import numpy as np
import py7zr
import soundfile as sf
from scipy import signal

cache = Path(sys.argv[1])
cache.mkdir(exist_ok=True, parents=True)
hz = 24000
banco = np.zeros(hz * 37)


def archivo(nombre):
    ruta = cache / nombre
    if not ruta.exists():
        subprocess.run(['curl', '-fsSL', '--retry', '3',
                        'https://opengameart.org/sites/default/files/' + nombre,
                        '-o', str(ruta)], check=True)
    return ruta


def leer(path, grave=70, agudo=7900):
    x, sr = sf.read(path, always_2d=True)
    mono = signal.resample_poly(x.mean(axis=1), hz, sr)
    return signal.sosfilt(signal.butter(2, [grave, agudo], 'bandpass', fs=hz, output='sos'), mono)


def recorte(x, desde, duracion):
    i = round(desde * hz)
    n = round(duracion * hz)
    return np.pad(x[i:i+n], (0, max(0, n-len(x[i:i+n]))))


def imprimir(pos, d, nivel, ataque=.003, cola=.035, lazo=0):
    x = d.copy()
    n = round(hz * lazo)
    if n:
        # Fundir el material sobrante sobre el principio, con potencia constante.
        a = np.linspace(0, np.pi/2, n)
        x[:n] = x[:n] * np.sin(a) + x[-n:] * np.cos(a)
        x = x[:-n]
    else:
        x[:round(hz*ataque)] *= np.linspace(0, 1, round(hz*ataque))
        x[-round(hz*cola):] *= np.linspace(1, 0, round(hz*cola))
    x *= min(.86 / abs(x).max(), nivel / x.std())
    i = round(pos*hz)
    assert not banco[i:i+len(x)].any()
    banco[i:i+len(x)] = x


# Marca inaudible fuera de los recortes para compensar el retardo del códec.
banco[1200] = .8
with py7zr.SevenZipFile(archivo('Fantozzi-footsteps.7z')) as z:
    rutas = [f'Fantozzi-footsteps/flac/Fantozzi-{suelo}{pie}{i}.flac'
             for suelo in ('Stone', 'Sand') for pie in 'LR' for i in range(1, 4)]
    z.extract(path=cache, targets=rutas)
with zipfile.ZipFile(archivo('footsteps.zip')) as z:
    tela = [leer(io.BytesIO(z.read(f'footsteps/step_cloth{i}.ogg')), 83, 5100) for i in range(1, 5)]
calle = [leer(archivo(f'0{i}-footstep.ogg'), 88, 6400) for i in (3, 4, 5)]
for i, path in enumerate(rutas):
    suave = i >= 6
    base = recorte(tela[i % 4], 0, .28)
    suela = recorte(leer(cache / path, 93, 4900 if suave else 5600), 0, .28)
    piso = recorte(calle[i % 3], 0, .28)
    detalle = suela / suela.std() + base / base.std() * (1.55 if suave else 3.45)
    imprimir(.2 + i*.32, detalle, .088 if suave else .102)
    if not suave:
        imprimir(.2 + (12+i)*.32, piso / piso.std() + 1.28 * base / base.std(), .105)

# Maniobras, fauna y motores. Los tiempos en segundos coinciden con sonidos.js.
imprimir(6.1, recorte(leer(archivo('door_opening.wav')), .045, .76), .09)
imprimir(7, recorte(leer(archivo('door_closing.wav')), .05, .51), .08)
imprimir(7.7, recorte(leer(archivo('qubodup-crash.ogg')), 0, .58), .095)
imprimir(8.5, recorte(leer(archivo('engine_start_up_01.wav'), 65, 3000), 0, 1.43), .113, .015, .34)
aves = leer(archivo('birds-isaiah658_0.ogg'), 1100, 8200)
imprimir(10.1, recorte(aves, 14.15, 1.55), .1, .07, .14)
imprimir(11.8, recorte(aves, 18.65, 1.63), .1, .07, .12)
imprimir(13.6, recorte(leer(archivo('birdchirping071414.wav'), 1050), .25, 1.61), .1, .09, .17)
motor = leer(archivo('engine_sound_1.mp3'), 65, 3000)
imprimir(15.4, recorte(motor, 2.1, 2.08), .157, lazo=.18)
imprimir(17.5, recorte(motor, 15.6, 1.94), .15, lazo=.24)
via = leer(archivo('gatve%20Varniu_2.ogg'), 57, 7200)
imprimir(19.4, recorte(via, 33.3, 16.5), .108, lazo=1.1)
# Tres ataques distintos con una cola corta de la grabación exterior.
for i, nombre in enumerate(('22%20Pistol.wav', '22%20Magnum.wav', 'Black%20Powder.wav')):
    toma = leer(archivo(nombre), 55, 9100)
    inicio = np.argmax(abs(toma) > .12) / hz
    imprimir(35 + .63*i, recorte(toma, inicio-.006, (.39,.56,.56)[i]), .136, .002, .07)
destino = Path(__file__).resolve().parents[1] / 'dist/calle/sonido815.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(hz), '-ac', '1',
                '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '56k', str(destino)],
               input=banco.astype('<f4').tobytes(), check=True)
print(destino, destino.stat().st_size)
