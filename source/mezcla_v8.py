"""python3 source/mezcla_v8.py /ruta/genericv8sound.zip desde la raíz.
DerMeehdrescher / Meehdrescher Studios, Generic V8 Engine Sound, CC BY-SA 4.0.
https://opengameart.org/content/generic-v8-engine-sound
La adaptación sonora se distribuye con la misma licencia.
"""
import io
import sys
import zipfile
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import resample

with zipfile.ZipFile(sys.argv[1]) as z:
    with Path('dist/calle/v8.bin').open('wb') as out:
        for nombre in ('Acc_05570.wav', 'Dec_05581.wav'):
            x, hz = sf.read(io.BytesIO(z.read(nombre)), always_2d=True)
            assert hz == 48000
            # El remuestreo periódico conserva el empalme de cada bucle.
            y = resample(x.mean(axis=1), len(x)//2)
            y -= y.mean()
            y *= .18/y.std()
            assert abs(y).max()<1
            np.rint(y*32767).astype('<i2').tofile(out)
