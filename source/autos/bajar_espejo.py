# Baja un GLB de la colección pública de GitHub nutricionistaalmeidavh-spec/assetscarros3d
# (532 carros de Sketchfab con licencia CC BY o CC BY-SA, ya reducidos y con el
# autor, la licencia y el enlace de origen dentro del archivo) y lo descomprime
# para Blender. Uso: python3 source/autos/bajar_espejo.py <archivo.glb> <clave>
# La lista de archivos y créditos está en ~/bogotown-mallas/assetscarros3d-CREDITS.md
# Deja ~/bogotown-mallas/<clave>/<archivo.glb> y su ficha .json.
import json,os,struct,subprocess,sys,urllib.request
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
archivo,clave=sys.argv[1],sys.argv[2]
destino=os.path.join(mallas,clave);os.makedirs(destino,exist_ok=True)
crudo=os.path.join(destino,'comprimido-'+archivo);final=os.path.join(destino,archivo)
urllib.request.urlretrieve('https://raw.githubusercontent.com/nutricionistaalmeidavh-spec/assetscarros3d/main/assets/'+archivo,crudo)
b=open(crudo,'rb').read();n=struct.unpack('<I',b[12:16])[0];extras=json.loads(b[20:20+n]).get('asset',{}).get('extras',{})
# Los archivos vienen con compresión meshopt, que Blender no lee.
nodo=os.path.expanduser('~/.nvm/versions/node/v24.13.1/bin')
r=subprocess.run(['npx','-y','@gltf-transform/cli@4','copy',crudo,final],capture_output=True,text=True,env={**os.environ,'PATH':nodo+':'+os.environ['PATH']})
if r.returncode or not os.path.exists(final):raise SystemExit('no se pudo descomprimir: '+r.stderr[-400:])
os.remove(crudo)
ficha={'archivo':archivo,'nombre':extras.get('title'),'autor':extras.get('author'),'licencia':extras.get('license'),'fuente':extras.get('source'),
 'copia':'https://github.com/nutricionistaalmeidavh-spec/assetscarros3d/blob/main/assets/'+archivo}
open(final[:-4]+'.json','w').write(json.dumps(ficha,ensure_ascii=False,indent=1))
print(json.dumps(ficha,ensure_ascii=False,indent=1));print(final,os.path.getsize(final),'bytes')
