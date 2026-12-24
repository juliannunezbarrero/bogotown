# Reúne los modelos convertidos en lo que carga el juego al inicio:
# dist/autos/indice.json y dist/autos/lejos.bin (niveles lejanos de todos).
# Uso: python3 source/autos/juntar.py [clave ...]   (sin claves: todos los de meta/)
import json,os,sys,glob,subprocess
aqui=os.path.dirname(os.path.abspath(__file__));salida=os.path.join(aqui,'..','..','dist','autos')
# No distribuir modelos con dudas de procedencia o calidad.
excluidos={'march','onix2','tcross','urvan','sparkgt'}
claves=sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(aqui,'meta','*.json')))
claves=[k for k in claves if k not in excluidos]
indice={};junto=bytearray()
for k in claves:
 m=json.load(open(os.path.join(aqui,'meta',k+'.json')))
 m['baseLejos']=len(junto);junto+=open(os.path.join(aqui,'lejos',k+'.bin'),'rb').read();indice[k]=m
open(os.path.join(salida,'lejos.bin'),'wb').write(junto)
open(os.path.join(salida,'indice.json'),'w').write(json.dumps(indice,separators=(',',':')))
subprocess.run(['node',os.path.join(aqui,'rotulos.mjs')],check=True)
# Créditos: las licencias Creative Commons piden nombrar al autor, enlazar el
# original y avisar que la malla fue modificada.
import html
filas=''.join(f'<tr><td>{html.escape(m["nombre"])}</td><td>{html.escape(str(m["credito"][0]))}</td><td>{html.escape(str(m["credito"][1]))}</td><td><a href="{html.escape(str(m["credito"][2]))}" target="_blank" rel="noopener">original</a></td></tr>' for m in sorted(indice.values(),key=lambda m:m["nombre"]) if m["credito"])
# Las armas (source/armas) comparten la página de créditos.
armas=os.path.join(salida,'..','armas','indice.json');tabla_armas=''
if os.path.exists(armas):
 fa=''.join(f'<tr><td>{html.escape(m["nombre"])}</td><td>{html.escape(str(m["credito"][0]))}</td><td>{html.escape(str(m["credito"][1]))}</td><td><a href="{html.escape(str(m["credito"][2]))}" target="_blank" rel="noopener">original</a></td></tr>' for m in json.load(open(armas)).values())
 if fa:tabla_armas='<h1>Armas</h1><table><tr><th>Arma</th><th>Autor</th><th>Licencia</th><th>Fuente</th></tr>'+fa+'</table>'
# Otros modelos del juego (perros, gente de la calle): una lista por frente en source/creditos/.
fo=''.join(f'<tr><td>{html.escape(n)}</td><td>{html.escape(a)}</td><td>{html.escape(l)}</td><td><a href="{html.escape(u)}" target="_blank" rel="noopener">original</a></td></tr>'
 for f in sorted(glob.glob(os.path.join(aqui,'..','creditos','*.json'))) for n,a,l,u in json.load(open(f)))
if fo:tabla_armas+='<h1>Otros modelos</h1><table><tr><th>Modelo</th><th>Autor</th><th>Licencia</th><th>Fuente</th></tr>'+fo+'</table>'
open(os.path.join(salida,'creditos.html'),'w').write(f'''<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Créditos de los modelos 3D</title>
<style>body{{font:15px/1.5 system-ui,sans-serif;margin:24px auto;max-width:860px;padding:0 16px;color:#1c2226;background:#f4f3ee}}table{{border-collapse:collapse;width:100%}}td,th{{text-align:left;padding:6px 10px;border-bottom:1px solid #d5d3c9}}th{{font-weight:600}}</style>
<h1>Créditos de los modelos 3D</h1>
<p>Los vehículos y las armas son adaptaciones de modelos publicados por sus autores con licencia <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Atribución 4.0</a>. Cada malla fue reducida, repartida en piezas y recoloreada para el juego.</p>
<p>La atribución y licencia de los modelos Padrón SITP GNV, Smith &amp; Wesson Model 10 y Galil ACE 23 provienen del índice de <a href="https://huggingface.co/datasets/allenai/objaverse">Objaverse 1.0</a>. Las fichas originales de Sketchfab ya no están disponibles.</p>
<table><tr><th>Vehículo</th><th>Autor</th><th>Licencia</th><th>Fuente</th></tr>{filas}</table>{tabla_armas}</html>
''')
print(len(indice),'modelos |',len(junto),'bytes lejanos |',sum(os.path.getsize(os.path.join(salida,k+'.bin')) for k in indice),'bytes cercanos')
for k,m in indice.items():print(f' {k:14} {m["nombre"][:38]:38} cerca {m["tris"][0]:6} lejos {m["tris"][1]:5}')
