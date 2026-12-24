"""Pasa las cuadras de Santa Ana Oriental a la receta mediaSantaAna: jardín en vez de baldosa y andén de losa con franja verde o cintas de ladrillo.
Cambia source/casas/familias/media_celdas.json y la lista de recetas de dist/casasIndice.js; las fichas no cambian. Idempotente."""
import json,os,re
A=os.path.dirname(os.path.abspath(__file__));f=A+'/../casas/familias/media_celdas.json';g=A+'/../../dist/casasIndice.js'
MIAS=['5_-9','6_-9','7_-9','8_-9','9_-9','5_-8','6_-8','7_-8','8_-8','9_-8','5_-7','6_-7','7_-7','8_-7','9_-7']
def pasar(d,lista,unir):
    for k in list(d):
        l=[c for c in lista(d[k]) if c not in MIAS]
        if k!='mediaSantaAna' and len(l)!=len(lista(d[k])):d[k]=unir(l)
    d['mediaSantaAna']=unir(sorted(MIAS));return d
d=json.load(open(f));open(f,'w').write(json.dumps(pasar(d,list,list),separators=(',',':')))
s=open(g).read();m=re.search(r'const recetas=(\{.*?\})\n',s);d=pasar(json.loads(m[1]),str.split,' '.join)
open(g,'w').write(s[:m.start(1)]+json.dumps(d,separators=(',',':'),ensure_ascii=False)+s[m.end(1):]);print(d['mediaSantaAna'])
