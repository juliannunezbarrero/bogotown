"""Pasa las fichas elegibles de source/casas/datos a dist/ciudad/casas, en bloques de 4 x 4 celdas (el
hosting tiene tope de archivos), y escribe dist/casasIndice.js. Con celdas (publicar.py <celda>...) cambia sólo
ésas y deja las demás como están publicadas."""
import sys,json,glob,os,gzip,hashlib,shutil
from collections import defaultdict
from celdas import celdas,abrir
from respetar import respetados
r=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');S=r+'/dist/ciudad/casas'
h=lambda b:hashlib.sha256(b).hexdigest()[:8]
def area(p):return abs(sum(p[k][0]*p[k-1][1]-p[k-1][0]*p[k][1] for k in range(len(p))))/200
# Donde empezó el juego (hasta 11 celdas del centro) hay edificios hechos a mano: ahí también se respetan.
# En los barrios de estrato alto la receta también viste los edificios de siete y ocho pisos.
R=celdas();B=defaultdict(dict);n=0;solo=set(sys.argv[1:]);altas=set(R.get('mediaAlta',[])+R.get('mediaChico',[])+R.get('mediaCabrera',[])+R.get('mediaSantaAna',[])+R.get('mediaNiza',[])+R.get('mediaSantaBarbara',[])+R.get('mediaSantaBarbaraLigera',[]))
for c in sorted(c for l in R.values() for c in l if not solo or c in solo):
    no=respetados(c) if c in altas or max(abs(int(v)) for v in c.split('_'))<=11 else set();d=json.load(open(f'{r}/source/casas/datos/{c}.json'));P=abrir(c)[1]
    o={str(e[0]):d[str(e[0])] for e in P if e[0] not in no and e[1]<=(8 if c in altas else 6) and e[2] in(0,1,3,5,6) and area(e[3])<=6000};i,j=map(int,c.split('_'));B[f'{i//4}_{j//4}'][c]=o;n+=len(o)
if solo:
    for f in glob.glob(S+'/*.json'):k=os.path.basename(f)[:-5];B[k]=dict(sorted({**json.load(open(f)),**B[k]}.items()))
elif os.path.isdir(S):shutil.rmtree(S)
os.makedirs(S,exist_ok=True);bloques={}
for k,v in sorted(B.items()):b=json.dumps(v,separators=(',',':')).encode();open(f'{S}/{k}.json','wb').write(b);bloques[k]=h(b)
hojas={os.path.basename(f)[:-5].replace('carpinteria','lamina'):h(open(f,'rb').read()) for f in sorted(glob.glob(r+'/dist/casas/*.webp'))}
J=lambda o:json.dumps(o,separators=(',',':'))
open(r+'/dist/casasIndice.js','w').write(f"""// Lo escribe source/casas/publicar.py: celdas de cada receta, sello de cada bloque de fichas y de cada hoja.
const recetas={J({k:' '.join(sorted(l)) for k,l in R.items()})}
const bloques={J(bloques)}
const hojas={J(hojas)}
export const bloqueDe=id=>id.split('_').map(v=>Math.floor(v/4)).join('_')
// celda -> [sello de su bloque, receta]; las hojas de textura van con su nombre -> sello.
export const celdasCasas=new Map(Object.entries(hojas))
for(const k in recetas)for(const c of recetas[k].split(' '))celdasCasas.set(c,[bloques[bloqueDe(c)],k])
""")
print(n,'edificios',sum(map(len,R.values())),'celdas',len(bloques),'bloques',sum(os.path.getsize(f) for f in glob.glob(S+'/*'))//1024,'KB')
