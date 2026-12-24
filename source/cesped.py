# Prepara dist/cesped.webp, la textura del césped, a partir de una foto de
# prado cortado: Grass004 de ambientCG (CC0), que no se guarda en el repo.
# Uso: python3 source/cesped.py <Grass004_1K-JPG_Color.jpg> [calidad]
#
# - Aplana las diferencias de brillo de más de ~15 cm para que la repetición
#   del mosaico no se note: las manchas grandes las pone el sombreador.
# - Lleva el color medio al de la textura anterior (grass_ground de Poly
#   Haven), así los tintes por zona de la ciudad siguen calibrados y solo
#   cambia el detalle: las hojas conservan su contraste y su variación de tono.
# Necesita numpy, ffmpeg y cwebp.
import sys,subprocess,os
import numpy as np
origen=sys.argv[1];calidad=sys.argv[2] if len(sys.argv)>2 else '70'
aqui=os.path.dirname(os.path.abspath(__file__));N=1024
# Color medio lineal de la textura anterior, medido antes de reemplazarla.
MEDIA=np.array([.1569,.1184,.0489])
r=subprocess.run(['ffmpeg','-loglevel','error','-i',origen,'-vf',f'scale={N}:{N}:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
c=np.frombuffer(r,np.uint8).reshape(N,N,3).astype(np.float64)/255
c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
# Desenfoque periódico (la foto ya es un mosaico) con una gaussiana en frecuencia.
f=np.fft.fftfreq(N)[:,None]**2+np.fft.fftfreq(N)[None]**2
suave=lambda x,s:np.real(np.fft.ifft2(np.fft.fft2(x)*np.exp(-2*np.pi**2*s*s*f)))
lum=c@[.2126,.7152,.0722]
c*=(lum.mean()/np.maximum(suave(lum,90),1e-4))[...,None]
c*=MEDIA/c.mean((0,1))
c=np.clip(c,0,1);c=np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
png=os.path.join(aqui,'cesped.tmp.png');salida=os.path.join(aqui,'..','dist','cesped.webp')
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{N}x{N}','-i','-',png],input=np.round(c*255).astype(np.uint8).tobytes(),check=True)
subprocess.run(['cwebp','-quiet','-q',calidad,'-m','6','-sharp_yuv',png,'-o',salida],check=True);os.remove(png)
print('cesped.webp',os.path.getsize(salida),'bytes | media sRGB',np.round(c.mean((0,1)),3),'| desviación de brillo',round(float((c@[.3,.59,.11]).std()),4))
