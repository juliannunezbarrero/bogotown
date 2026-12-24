"""Comparar la construcción de los mismos sectores con y sin pausas entre lotes.
python3 source/prueba_cuadras.py dist 8945. Sólo mide generación de geometría.
"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import sys

dist=Path(sys.argv[1]).resolve()
port=int(sys.argv[2])
host=f'127.0.0.1:{port}'
html="""<!doctype html><meta charset="utf-8"><title>Chicó · Cuadras</title>
<style>body{background:#13262e;color:white;font:18px/1.5 system-ui}pre{white-space:pre-wrap}</style>
<canvas id="game" hidden></canvas><div id="bar"></div><pre id="avance">Iniciando…</pre>
<script type="module">
import {setup,T} from './render.js'
import {cargarRelieve,cargarPagina} from './relieve.js'
import {descomprimir} from './chico.js'
import {prepararSede} from './sedes.js'
import {locales} from './locales.js'
import {abrir,construir,liberar} from './ciudad.js'
const salida=document.getElementById('avance')
const raf=()=>new Promise(requestAnimationFrame)
const ids=['0_0','-2_-2','0_6','4_-9','-1_-2','2_0','6_10','2_5','-2_-1','1_0','4_-3','0_7']
const series=[[],[]],picos=[[],[]],acumulados=[[],[]],secciones=[[],[]]
let bytes=0,igual=0,oculta=false
function firma(g){
 let h=2166136261,n=0
 for(const o of g.children){
  const geo=o.geometry
  for(const a of [geo.index,...Object.values(geo.attributes)])if(a){
   const b=new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength)
   n+=b.length
   for(let k=0;k<b.length;k++)h=Math.imul(h^b[k],16777619)
  }
 }
 return [n,h]
}
async function caso(t,d,m,medir){
 const g=new T.Group(),pasos=construir(t,d,2,locales,g)
 let fin=false,total=0,pico=0,k=0
 while(!fin){
  await raf()
  if(document.hidden)oculta=true
  const inicio=performance.now()
  do{
   fin=pasos.next().done
  }while(!fin&&(!m||performance.now()-inicio<3.5))
  const dt=performance.now()-inicio
  if(medir)series[m].push(dt)
  total+=dt;pico=Math.max(pico,dt);k++
 }
 if(medir){picos[m].push(pico);acumulados[m].push(total);secciones[m].push(k)}
 const resultado=firma(g)
 liberar(g)
 return resultado
}
async function main(){
 await Promise.all([setup(),cargarRelieve()])
 for(const [idx,id] of ids.entries()){
  const [i,j]=id.split('_').map(Number)
  const t={i,j,id,n:2}
  const [raw]=await Promise.all([fetch('ciudad/'+id+'.bin').then(r=>r.arrayBuffer()),cargarPagina(i*256,j*256-115),prepararSede(id)])
  const d=abrir(await descomprimir(raw))
  salida.textContent='Sector '+id+' · '+(idx+1)+' de '+ids.length
  if(idx===0)await caso(t,d,0,false)
  for(let r=0;r<2;r++){
   const a=await caso(t,d,(idx+r)%2,true)
   const b=await caso(t,d,1-(idx+r)%2,true)
   if(a[0]!==b[0]||a[1]!==b[1])throw Error('Geometría diferente en '+id+' '+JSON.stringify({a,b}))
   bytes+=a[0];igual++
  }
 }
 const q=(a,p)=>+a.slice().sort((a,b)=>a-b)[Math.ceil(a.length*p)-1].toFixed(2)
 const resultados=series.map((s,i)=>({bloques:s.length,picoMediano:q(picos[i],.5),p95Pico:q(picos[i],.95),bloques50:s.filter(x=>x>50).length,msTotalMediano:q(acumulados[i],.5),pasosMedios:q(secciones[i],.5)}))
 salida.textContent='Fin sectores '+JSON.stringify({igual,bytes,oculta,resultados})
}
main().catch(e=>{salida.textContent=e.stack;console.error(e)})
</script>"""
class Servidor(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(dist),**kw)
 def do_GET(self):
  if self.headers.get('Host')!=host:self.send_error(403);return
  if self.path=='/':tipo='text/html';contenido=html
  elif self.path=='/ciudad.js':
   tipo='text/javascript';contenido=(dist/'ciudad.js').read_text()+'\nexport {abrir,construir,liberar}'
  else:return super().do_GET()
  data=contenido.encode()
  self.send_response(200);self.send_header('Content-Type',tipo+'; charset=utf-8')
  self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
 def log_message(self,*args):pass
print('http://'+host+'/',flush=True)
ThreadingHTTPServer(('127.0.0.1',port),Servidor).serve_forever()
