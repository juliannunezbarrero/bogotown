"""Ejes de las vías internas de Bosque del Marqués. Se corre sólo si cambia un trazo; el resultado es vias.json.
  uv run -q --with numpy,scipy python -I source/bosqueMarques/ejes.py <dtm.npy, IDECA 2025 a 1 m desde x 280, z -5780>

La 138 Bis y las dos internas del norte son las «vecinas» de source/montearroyo/vias.json, con las que ya se cortó el relieve: se copian tal cual.
El resto sale de OSM y se corre hasta la mesa de la vía en el relieve, con el mismo ajuste."""
import json,sys,re
from pathlib import Path
A=Path(__file__).resolve().parent;M=A.parent/'montearroyo'
s=(M/'ejes.py').read_text();ini=s.index('import json,sys');fin=s.index('for n,w,h,p in MIAS:poner')
g={'__file__':str(M/'ejes.py'),'__name__':'ejes'};exec(s[ini:fin],g);np=g['np']
V={v[0]:v for v in json.loads((M/'vias.json').read_text())['vecinas']};salida=[];hechas=g['hechas'];hechas.clear()
def copia(n,nombre):
 v=V[n];hechas.append(g['recorrer'](np.array(v[3]),1));salida.append([nombre,v[1],0,v[3]])
copia('Calle 138 Bis','Calle 138 Bis')
MIAS=[
 ['Calle 138 Bis',320,7,[[708.1,-5161.7],[714,-5177],[721,-5190],[730,-5204],[742,-5216],[757,-5226],[776,-5231],[798,-5235],[818,-5236],[832,-5233],[841,-5222],[844,-5205],[841,-5188],[836,-5172],[831,-5155],[830,-5140],[835,-5126],[845,-5113]]],
 ['Calle 138 Bis, interior sur',240,3,[[461.7,-4994.5],[482,-4987],[516.4,-4976.2],[529.4,-4974.4],[540.8,-4973.9]]],
 ['Vía de servicio',230,4,[[708.1,-5161.7],[706.3,-5178.2],[701.8,-5186.8],[697,-5190.4],[689.1,-5191.7],[679.9,-5188.7]]],
]
for n,w,h,p in MIAS[:1]:g['poner'](n,w,h,p,salida)
copia('Bosque del Marqués, alta','Calle 138 Bis, interior alta');copia('Bosque del Marqués, baja','Calle 138 Bis, interior baja')
for n,w,h,p in MIAS[1:]:g['poner'](n,w,h,p,salida)
# La portería: carril de salida y carril de entrada, hasta los ramales de la Séptima que el mapa ya trae.
salida+=[['Calle 138 Bis',200,1,[[461.7,-4994.5],[456.8,-4991.8],[452.5,-4989.0],[450.4,-4985.7],[448.0,-4983.8]]],['Calle 138 Bis',200,1,[[454.6,-4979.8],[455.8,-4982.3],[457.7,-4985.9],[461.7,-4994.5]]]]
L=',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in salida)
(A/'vias.json').write_text('{"fuente":"Calzada y malla vial de Catastro Distrital y trazo de OSM, consulta del 24-dic-2026, ajustado a la mesa de la vía en el MDT 2025 de IDECA (CC BY 4.0).",\n"celdas":["2_-19","2_-20","3_-19","3_-20"],\n"vias":[\n'+L+']}\n')
