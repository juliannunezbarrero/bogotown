"""Empaquetar tomas de ElevenLabs. Uso: python3 source/mezcla_paisaje.py carpeta"""
from pathlib import Path
import subprocess
import sys
import numpy as np

hz = 24000
def leer(nombre, bajo, alto):
    pista = Path(sys.argv[1]) / (nombre + '.mp3')
    audio = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', pista,
        '-af', f'highpass=f={bajo},lowpass=f={alto}', '-ac', '1', '-ar', str(hz), '-f', 'f32le', '-'])
    x = np.frombuffer(audio, dtype='<f4')
    return x / np.sqrt(np.mean(x*x))

# El marcador a 50 ms no se reproduce. Dejar aire para el filtro MP3.
banco = np.zeros(round(41*hz), dtype='<f4')
banco[1200] = .95
def corte(nombre, inicio, duracion, bajo=100, alto=9000, continuo=False):
    n = round(duracion*hz)
    x = sum(leer(p, bajo, alto) for p in nombre.split())
    if continuo:
        # La unión está dentro del corte, incluso cuando el navegador conserva padding.
        m = min(round(.36*hz),len(x)-n)
        assert m > 0
        a = np.linspace(0, np.pi/2, m)
        x[:m] = x[:m]*np.sin(a) + x[n:n+m]*np.cos(a)
        x = x[:n]
    else:
        x = x[:n]
        x[:192] *= np.linspace(0,1,192)
        x[-2400:] *= np.linspace(1,0,2400)
    x *= min(.73/np.max(abs(x)), .11/np.sqrt(np.mean(x*x)))
    i = round(inicio*hz)
    banco[i:i+len(x)] = x

corte('freno0', .2, 1.42, 165, 7800)
corte('puerta0', 1.8, 1.44, 55)
corte('llanta1', 3.4, 2.08)
corte('maleta2', 5.6, 3.2, 85)
corte('mirla2', 9, 2.76, 650)
corte('mirla0', 12, 2.76, 650)
corte('cabina0', 15, 5.6, 39, 4500, True)
corte('agua0', 20.8, 5.6, 155, 8300, True)
corte('hojas1', 26.6, 6.6, 160, 7800, True)
# Desdibujar las sílabas cercanas. Evitar una frase reconocible en cada vuelta.
corte('voces0 voces1 voces2 voces3', 33.4, 6.5, 160, 1700, True)
corte('puerta2', 40.1, .72, 90, 5600)
destino = Path(__file__).resolve().parents[1]/'dist/calle/paisaje01.mp3'
subprocess.run(['ffmpeg','-v','error','-y','-ar',str(hz),'-ac','1','-f','f32le',
    '-i','-','-b:a','48k',destino], input=banco.tobytes(), check=True)
