"""Ejes de las vías internas de Bosques de la Cañada, Rincón y La Reserva. Se corre sólo si cambia un trazo; el resultado es vias.json.
  uv run -q --with numpy,scipy python -I source/bosquesCanada/ejes.py <dtm.npy, IDECA 2025 a 1 m desde x 280, z -5780>

La Calle 142, su interior y la vía de La Reserva son las «vecinas» de source/montearroyo/vias.json, con las que ya se cortó el relieve: se copian
tal cual. Lo demás sale de la calzada de Catastro y de OSM; los ramales se corren hasta la mesa de la vía con el mismo ajuste."""
import json,sys
from pathlib import Path
A=Path(__file__).resolve().parent;M=A.parent/'montearroyo'
s=(M/'ejes.py').read_text();ini=s.index('import json,sys');fin=s.index('for n,w,h,p in MIAS:poner')
g={'__file__':str(M/'ejes.py'),'__name__':'ejes'};exec(s[ini:fin],g);np=g['np']
V={v[0]:v for v in json.loads((M/'vias.json').read_text())['vecinas']};salida=[];hechas=g['hechas'];hechas.clear()
def copia(n,nombre,w=None):
 v=V[n];hechas.append(g['recorrer'](np.array(v[3]),1));salida.append([nombre,w or v[1],0,v[3]])
V['Calle 142'][3]=[p for p in V['Calle 142'][3] if p[0]>408]
copia('Calle 142','Calle 142');copia('Calle 142, interior','Calle 142, interior',240);copia('La Reserva','La Reserva')
# Calle 142: se entra por el ramal sur y se sale por el norte (sentidos de OSM), a los lados de la isla de la portería, como en la calzada de
# Catastro. Correr el sur al oriente bajaba la pendiente de 31 a 24 %, pero ladeaba el carro 20 grados (source/ladera_carro.mjs):
# quedó a menos de 3 m del real, donde menos se ladea.
fijas=[['Calle 142',260,1,[[348.9,-5252.2],[354.5,-5258.5],[359,-5267],[362.2,-5280],[363.2,-5298],[369.9,-5308.2],[377,-5313.5],[384.3,-5316.2],[392,-5316.2],[400,-5316],[408.3,-5316.7]]],
 ['Calle 142',260,1,[[408.3,-5316.7],[399,-5320.4],[391,-5324.8],[385,-5329.5],[379,-5335.5],[373,-5344],[367.8,-5354],[365.4,-5363],[361.7,-5373.7]]],
 # La Reserva: entra por el sur de la caseta y sale por el norte.
 ['La Reserva',250,1,[[384,-5449.9],[388.5,-5453.6],[391.8,-5458.5],[392.6,-5464.5],[390.8,-5472.5],[386.8,-5482]]],
 ['La Reserva',250,1,[[386.8,-5482],[386.2,-5474],[383.5,-5468.5],[379.5,-5465],[375.6,-5462.7]]],
 # Plazoleta de arriba: un solo tramo ancho, como la calzada de Catastro (19 m), y de ahí a los bloques del oriente.
 ['Calle 142',950,0,[[645.2,-5450.5],[672.2,-5416.9]]],
 ['Calle 142',330,0,[[646.3,-5440.7],[655.5,-5437.7]]],
 # Paso corto entre los dos ramales, al pie de la isla: el mapa lo traía más ancho y se salía de la orilla.
 ['Calle 142',260,1,[[370.4,-5309.6],[372.6,-5343.9]]],
 ['Calle 142',330,0,[[667,-5423.4],[676,-5420.2],[683,-5416.6],[692,-5414.8],[700,-5414.2]]]]
salida+=fijas;hechas+=[g['recorrer'](np.array(f[3],float),1) for f in fijas]
# La entrada del Rincón va por donde la muestra la aérea: el trazo de OSM pasa por debajo del edificio.
MIAS=[['Rincón de la Cañada',250,1,[[391,-5324.8],[395.5,-5331.5],[402,-5336.6],[411,-5339.8],[421,-5340],[431,-5338.6]]],
 ['Rincón de la Cañada',220,1,[[492.3,-5351.9],[487.4,-5361.8],[482.6,-5373.8]]]]
for n,w,h,p in MIAS:g['poner'](n,w,h,p,salida)
L=',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in salida)
# «quita»: tramos que el mapa ya traía y que van por otro lado en la realidad (celda, y los dos puntos seguidos del tramo que se borra).
(A/'vias.json').write_text('{"fuente":"Calzada de Catastro Distrital y trazo de OSM, consulta del 24-dic-2026, ajustado a la mesa de la vía en el MDT 2025 de IDECA (CC BY 4.0).",\n"celdas":["1_-20","1_-21","2_-20","2_-21","3_-21"],\n"recorta":[["1_-20",[348.9,-5252.2],[359.4,-5261]],["1_-20",[359.4,-5261],[367.2,-5309.4]],["1_-20",[367.2,-5309.4],[369.7,-5315.6]],["1_-20",[369.7,-5315.6],[378.7,-5320.5]],["1_-20",[378.9,-5334.7],[372.6,-5343.9]],["1_-20",[372.6,-5343.9],[365.6,-5363]],["1_-20",[369.7,-5315.6],[372.6,-5343.9]],["1_-21",[365.6,-5363],[361.7,-5373.7]],["1_-21",[381.8,-5463.2],[375.6,-5462.7]]],\n"vias":[\n'+L+']}\n')
