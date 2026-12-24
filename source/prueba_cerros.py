"""Sirve localmente la comparación A/B del relieve real. No escribe en dist.
   python3 source/prueba_cerros.py dist 8933
"""
import sys
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
root=Path(sys.argv[1]).resolve()
port=int(sys.argv[2])
host='127.0.0.1:'+str(port)
p=(root/'cerros.js').read_text()
frag=p.split('const frag=`',1)[1].split('`',1)[0]
web="""<!doctype html><html lang=es><meta charset=utf-8><title>Relieve · A/B</title>
<style>body{font:18px/1.6 system-ui;background:#112322;color:#fff}pre{white-space:pre-wrap}canvas{width:48%}</style>
<h1>Bogotown · Cerros Orientales</h1>
<div>Modelo de referencia a la izquierda y elevación en GPU a la derecha</div>
<canvas id="antes"></canvas><canvas id="despues"></canvas>
<pre id="estado">Preparando…</pre>
<script type=module>
import * as T from './three.module.min.js'
import {topografia} from './topografia.js'
import {fondo,cargarRelieve,altura,cargarPagina} from './relieve.js'
const frag=`FRAGMENTO`
const estado=document.querySelector('#estado')
const [ca,cb]=Array.from(document.querySelectorAll('canvas'),c=>{c.width=896;c.height=510;return c.getContext('2d')})
const [w,h]=[ca.canvas.width,ca.canvas.height]
const renderer=new T.WebGLRenderer({powerPreference:'high-performance'})
renderer.setSize(w,h)
renderer.setClearColor(0xaccde7)
await cargarRelieve()
const luz={value:0}
const ref=new T.PlaneGeometry(241*48,416*48,241,416)
ref.rotateX(-Math.PI/2);ref.translate(1752,0,0)
const p=ref.attributes.position
for(let i=0;i<p.count;i++)p.setY(i,fondo[i])
ref.computeVertexNormals()
const mat=new T.ShaderMaterial({uniforms:{noche:luz},side:T.DoubleSide,vertexShader:`
 varying vec3 mundo,normalCerro;
 void main(){
  mundo=position;normalCerro=normal;
  float d=distance(position.xz,cameraPosition.xz);
  mundo.y-=.15+21.*(1.-smoothstep(145.,380.,d));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(mundo,1.);
 }`,fragmentShader:frag})
const escenaA=new T.Scene(),escenaB=new T.Scene()
const a=new T.Mesh(ref,mat),nuevo=topografia(T,fondo,luz,frag),b=nuevo.malla
escenaA.add(a);escenaB.add(b)
function bajo(s){
 const original=new T.BufferGeometry(),idx=[]
 for(let j=0;j<416;j+=s)for(let i=0;i<241;i+=s){
  const p=j*242+i,q=Math.min(416,j+s)*242+i,k=Math.min(s,241-i)
  idx.push(p,q,p+k,q,q+k,p+k)
 }
 original.setIndex(idx)
 for(const k of ['position','normal'])original.setAttribute(k,ref.attributes[k])
 return [new T.Mesh(original,mat),b.userData.enEspejo(s)]
}
const pares=[[a,b],bajo(6),bajo(9)],cam=new T.PerspectiveCamera(71,w/h,.085,17000)
const destino=new T.WebGLRenderTarget(w,h)
renderer.setRenderTarget(destino)
const A=new Uint8Array(w*h*4),B=new Uint8Array(A.length)
function medir(s,data){
 renderer.render(s,cam)
 renderer.readRenderTargetPixels(destino,0,0,w,h,data)
 return renderer.info.render.triangles
}
function mostrar(ctx,data){
 const img=ctx.createImageData(w,h)
 for(let y=0;y<h;y++)img.data.set(data.subarray(y*w*4,(y+1)*w*4),(h-y-1)*w*4)
 ctx.putImageData(img,0,0)
}
const sitios=[[420,-989],[1582,2400.7],[1317.9,2379.1],[0,-115],[-2650,2170],[2370,-2170],[-630,-2300],[2390,2270],[467,-148],[900,1050]]
let n=0,max=0,dif=0,suma=0,cambios=0,triA=0,triB=0,cubos=0,cubosB=0
const inicial=performance.now()
for(const [x,z] of sitios){
 await cargarPagina(x,z)
 cam.position.set(x,altura(x,z)+1.95,z)
 for(let k=0;k<10;k++){
  cam.fov=[71,86,45,71,85,86,68,71,89,71][k];cam.updateProjectionMatrix()
  cam.rotation.set(k===4?.41:k===8?-.15:.091,-Math.PI/2-(k%3===0?0:k*.625),0,'YXZ')
  luz.value=k===6||k===2?1:0
  const modo=k===5?1:k===9?2:0
  const [m1,m2]=pares[modo]
  escenaA.clear();escenaB.clear();escenaA.add(m1);escenaB.add(m2)
  nuevo.seleccionar(cam)
  const t1=medir(escenaA,A),t2=medir(escenaB,B)
  if(!modo){triA+=t1;triB+=t2}else{cubos+=t1;cubosB+=t2}
  let fallo=0
  for(let i=0;i<A.length;i+=4){
   let r=Math.abs(A[i]-B[i]),g=Math.abs(A[i+1]-B[i+1]),b=Math.abs(A[i+2]-B[i+2])
   const d=Math.max(r,g,b)
   max=Math.max(d,max);suma+=r+g+b
   if(d>0)dif++
   if(d>1)fallo++
  }
  cambios+=fallo
  if(k===0||fallo>100){mostrar(ca,A);mostrar(cb,B)}
  if(fallo>100)console.warn('desvío',n,fallo)
  n++;estado.textContent=n+' de 100 · '+cambios+' píxeles con diferencia >1 RGB'
  await new Promise(requestAnimationFrame)
 }
}
const bytes=g=>['position','inicio','normal'].reduce((s,k)=>s+(g.attributes[k]?.array.byteLength||0),g.index.array.byteLength)
estado.textContent='Fin cerros · '+JSON.stringify({n,pixeles:n*w*h,max,dif,cambios,media:suma/(n*w*h*3),triA,triB,cubos,cubosB,bytesAntes:bytes(a.geometry),bytesAhora:bytes(b.geometry)+fondo.byteLength,tiempo:performance.now()-inicial})
</script>""".replace('FRAGMENTO',frag).encode()
class Servidor(SimpleHTTPRequestHandler):
 def __init__(self,*args,**opts):super().__init__(*args,directory=str(root),**opts)
 def do_GET(self):
  if self.headers.get('Host')!=host:self.send_error(403);return
  if self.path!='/':return super().do_GET()
  self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8')
  self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(web)));self.end_headers()
  self.wfile.write(web)
 def log_message(self,*args):pass
print('http://'+host+'/',flush=True)
ThreadingHTTPServer(('127.0.0.1',port),Servidor).serve_forever()
