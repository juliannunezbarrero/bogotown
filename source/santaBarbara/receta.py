"""Pone las cuadras de Santa Bárbara Occidental en la receta mediaSantaBarbara (dist/casasMedia.js): cambia
source/casas/familias/media_celdas.json. Después: source/casas/datos.py <celdas nuevas> si falta su ficha, y source/casas/publicar.py.
Quedan fuera las celdas de la Clínica Reina Sofía, la Autopista, Unicentro y el norte de la 127, y las dos de la 116 (subían la media distancia). Idempotente."""
import json,os
A=os.path.dirname(os.path.abspath(__file__));f=A+'/../casas/familias/media_celdas.json'
# Las que no tenían receta: a media distancia sus casas van con el cuerpo de lejos, para no subir el peso.
NUEVAS='-3_-9 -2_-9 -1_-9'.split()
MIAS='-3_-11 -2_-11 -5_-10 -4_-10 -3_-10 -2_-10 -1_-10 -5_-9 -4_-9 '.split()
d=json.load(open(f));d={k:[c for c in l if c not in MIAS+NUEVAS] for k,l in d.items() if not k.startswith('mediaSantaBarbara')};d['mediaSantaBarbara']=sorted(MIAS);d['mediaSantaBarbaraLigera']=sorted(NUEVAS)
open(f,'w').write(json.dumps(d,separators=(',',':')));print('sin ficha:',*[c for c in MIAS+NUEVAS if not os.path.exists(A+f'/../casas/datos/{c}.json')])
