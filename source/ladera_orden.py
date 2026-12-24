"""Bosques de la Cañada y Sierras del Moral agregan vías y bordillos a las mismas celdas. Aquí se dejan al final de la capa y en orden fijo,
para que la celda salga idéntica sin importar cuál de los dos guiones corrió primero."""
import json
from pathlib import Path
A=Path(__file__).resolve().parent;K=lambda e:json.dumps(e,ensure_ascii=False,separators=(',',':'))
def leer(f):return json.loads(f.read_text()) if f.exists() else {}
def ordenar(celda,d,canada=None,moral=None):
 """canada y moral: el registro recién calculado; sin él, el que está en disco."""
 b=(leer(A/'bosquesCanada/huella.json') if canada is None else canada).get(celda,{});m=(leer(A/'sierrasMoral/base.json') if moral is None else moral).get(celda,{}).get('puso',{})
 for i,k in ((0,'vias'),(4,'bordes')):
  puso={K(e) for e in [*(b.get(str(i)) or b.get(i) or {}).get('puso',[]),*m.get(k,[])]};d[i]=[e for e in d[i] if K(e) not in puso]+sorted((e for e in d[i] if K(e) in puso),key=K)
