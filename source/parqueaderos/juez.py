# Escoge la entrada de cada parqueadero probándola en el juego: arma cada opción del generador en una
# copia de trabajo, corre la simulación de source/prueba_lotesParqueo.mjs y se queda con la que mejor
# deja llegar y salir. Escribe source/parqueaderos/eleccion.json.
#
#   uv run --with shapely,numpy,scipy python source/parqueaderos/juez.py propuestas.pkl carpeta [opciones] [a la vez]
import json,os,subprocess,sys,shutil
from concurrent.futures import ThreadPoolExecutor
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
prop,dirt=os.path.abspath(sys.argv[1]),os.path.realpath(sys.argv[2]);n=int(sys.argv[3]) if len(sys.argv)>3 else 6;par=int(sys.argv[4]) if len(sys.argv)>4 else 3
def probar(k):
    d=f'{dirt}/{k}/';shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
    for x in('dist','source'):subprocess.run(['cp','-Rc',RAIZ+x,d+x],check=True)
    subprocess.run([sys.executable,RAIZ+'source/parqueaderos/generar.py','--propuestas',prop,'--opcion',str(k),'--salida',d],check=True,stdout=subprocess.DEVNULL)
    subprocess.run(['node',d+'source/predios/cerramientos.mjs'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    assert '"talanquera"' in open(d+'dist/cerramientosDatos.js').read() and os.path.getmtime(d+'dist/cerramientosDatos.js')>os.path.getmtime(d+'source/predios/cerramientos/parqueaderos.json')-1,'sin muros no vale la prueba'
    subprocess.run(['nice','node',d+'source/prueba_lotesParqueo.mjs','--json',d+'notas.json'],stdout=subprocess.DEVNULL,stderr=open(d+'error.txt','w'))
    return json.load(open(d+'notas.json'))
with ThreadPoolExecutor(par) as e:N=list(e.map(probar,range(n)))
el={};t=[0,0,0]
for i in N[0]:
    v=[(q[i]['n']*.35+(q[i]['salen']+q[i]['llegan'])*.5-.01*k,k) for k,q in enumerate(N) if i in q];v,k=max(v);q=N[k][i]
    if k:el[i]=k
    for w,c in enumerate(('n','salen','llegan')):t[w]+=q[c]
    if q['llegan']<q['n']*.5:print('flojo',i,q)
json.dump(el,open(RAIZ+'source/parqueaderos/eleccion.json','w'),indent=1,sort_keys=True)
print('cajones',t[0],'salen',t[1],'llegan',t[2],'| con la primera opción: salen',sum(q['salen'] for q in N[0].values()),'llegan',sum(q['llegan'] for q in N[0].values()))
