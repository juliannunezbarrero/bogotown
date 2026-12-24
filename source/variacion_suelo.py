"""Genera la textura de datos continua que muestrean los materiales del suelo."""
from pathlib import Path

import numpy as np
from PIL import Image


def generar():
    lado = 128
    rng = np.random.default_rng(2600)
    u, v = np.meshgrid(np.fft.rfftfreq(lado), np.fft.fftfreq(lado))

    def nube(largo, ancho, angulo):
        a, b = np.cos(angulo), np.sin(angulo)
        eje, cruz = a*u + b*v, a*v - b*u
        filtro = np.exp(-2*np.pi**2*((largo*eje)**2 + (ancho*cruz)**2))
        espectro = np.fft.rfft2(rng.normal(size=(lado, lado)))
        campo = np.fft.irfft2(espectro*filtro, s=(lado, lado), axes=(0, 1))
        return (campo - campo.mean()) / campo.std()

    tono = .85*nube(7.1, 4.4, .54) + .47*nube(3.5, 1.6, -.58)
    desvio = nube(6.6, 4.8, .97)
    desgaste = .70*nube(6.2, 4.7, -.68) + .52*nube(8.4, 7.2, -.15)
    niveles = .5 + .46*np.tanh(.72*np.stack((tono, desvio, desgaste), axis=-1))
    return Image.fromarray(np.rint(niveles*255).astype(np.uint8))


if __name__ == '__main__':
    salida = Path(__file__).resolve().parents[1] / 'dist' / 'variacion_suelo.webp'
    generar().save(salida, lossless=True, method=6)
