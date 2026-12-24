"""Pasa las cuadras de La Cabrera a la receta mediaCabrera: jardín en vez de baldosa y andenes de adoquín de ladrillo.
Cambia source/casas/familias/media_celdas.json y la lista de recetas de dist/casasIndice.js; las fichas no cambian. Idempotente."""
import json,os,re
A=os.path.dirname(os.path.abspath(__file__));f=A+'/../casas/familias/media_celdas.json';g=A+'/../../dist/casasIndice.js'
MIAS=['3_3','4_3','3_5','4_5','4_2','3_2']
def pasar(d,lista,unir):
    for k in list(d):
        l=[c for c in lista(d[k]) if c not in MIAS]
        if k!='mediaCabrera' and len(l)!=len(lista(d[k])):d[k]=unir(l)
    d['mediaCabrera']=unir(sorted(MIAS));return d
d=json.load(open(f));open(f,'w').write(json.dumps(pasar(d,list,list),separators=(',',':')))
s=open(g).read();m=re.search(r'const recetas=(\{.*?\})\n',s);d=pasar(json.loads(m[1]),str.split,' '.join)
open(g,'w').write(s[:m.start(1)]+json.dumps(d,separators=(',',':'),ensure_ascii=False)+s[m.end(1):]);print(d['mediaCabrera'])
