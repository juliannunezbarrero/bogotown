# Reúne las armas convertidas en dist/armas/indice.json, que es lo que lee el
# juego (dist/armasReales.js). Solo entran las del catálogo de dist/arsenal.js
# que tengan malla y archivo. Uso: python3 source/armas/juntar.py
# Los créditos salen en la misma página de los carros: correr después
# python3 source/autos/juntar.py.
import json,os,re
aqui=os.path.dirname(os.path.abspath(__file__));dist=os.path.join(aqui,'..','..','dist')
catalogo=re.findall(r"\{id:'(\w+)'",open(os.path.join(dist,'arsenal.js')).read())
indice={}
for k in catalogo:
 m=os.path.join(aqui,'meta',k+'.json')
 if os.path.exists(m) and os.path.exists(os.path.join(dist,'armas',k+'.bin')):indice[k]=json.load(open(m))
open(os.path.join(dist,'armas','indice.json'),'w').write(json.dumps(indice,separators=(',',':'))+'\n')
print(len(indice),'armas |',sum(os.path.getsize(os.path.join(dist,'armas',k+'.bin')) for k in indice),'bytes')
for k,m in indice.items():print(f' {k:10} {m["nombre"][:36]:36} {m["tris"]:6} triángulos')
falta=[k for k in catalogo if k not in indice and k!='punos']
if falta:print('sin malla (quedan generadas):',' '.join(falta))
extra=sorted(f[:-4] for f in os.listdir(os.path.join(dist,'armas')) if f.endswith('.bin') and f[:-4] not in indice)
if extra:print('AVISO: binarios que no están en el índice:',' '.join(extra))
