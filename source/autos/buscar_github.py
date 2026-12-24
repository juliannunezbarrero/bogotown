# Busca en GitHub copias sin cuenta de un modelo de Sketchfab por su uid: los
# glTF descargados de Sketchfab conservan en su cabecera el autor, la licencia
# y el enlace de origen. Uso: python3 source/autos/buscar_github.py <uid> [<uid> ...]
# Usa la sesión de `gh`. La búsqueda de código admite unas 10 consultas por minuto.
import json,subprocess,sys,time
for uid in sys.argv[1:]:
 r=subprocess.run(['gh','api','-X','GET','search/code','-f','q='+uid,'-f','per_page=20'],capture_output=True,text=True)
 if r.returncode:
  print(uid,'ERROR',r.stderr.strip()[:200]);time.sleep(20);continue
 items=json.loads(r.stdout).get('items',[])
 print(uid,len(items),'archivos')
 for it in items[:8]:print('  ',it['repository']['full_name'],'|',it['path'])
 time.sleep(7)
