# Baja de Objaverse 1.0 (Hugging Face, sin cuenta) el GLB de un modelo de
# Sketchfab y anota su licencia. Uso: python3 source/autos/bajar.py <uid> <clave>
# Deja ~/bogotown-mallas/<clave>/<uid>.glb y <uid>.json (autor, licencia, enlace).
import gzip,json,os,sys,urllib.request
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
uid,clave=sys.argv[1],sys.argv[2]
rutas=json.load(gzip.open(os.path.join(mallas,'objaverse','object-paths.json.gz')))
if uid not in rutas:raise SystemExit('ese uid no está en Objaverse 1.0')
destino=os.path.join(mallas,clave);os.makedirs(destino,exist_ok=True)
info=json.load(urllib.request.urlopen(urllib.request.Request('https://api.sketchfab.com/v3/models/'+uid,headers={'User-Agent':'model-survey/1.0'}),timeout=40))
ficha={'uid':uid,'nombre':info['name'],'autor':info['user']['username'],'licencia':(info.get('license') or {}).get('label'),
 'fuente':'https://sketchfab.com/3d-models/'+uid,'caras':info.get('faceCount'),'descripcion':(info.get('description') or '')[:400]}
open(os.path.join(destino,uid+'.json'),'w').write(json.dumps(ficha,ensure_ascii=False,indent=1))
archivo=os.path.join(destino,uid+'.glb')
if not os.path.exists(archivo):urllib.request.urlretrieve('https://huggingface.co/datasets/allenai/objaverse/resolve/main/'+rutas[uid],archivo)
print(json.dumps(ficha,ensure_ascii=False,indent=1));print(archivo,os.path.getsize(archivo),'bytes')
