"""Comparación local intercalada A/B/C. python3 source/prueba_motor.py dist 8932
Cada toma se repite con las tres rutas en orden rotativo. Todas dibujan vidrios,
cerros, peatones y sol. Separamos pasadas con cambio de mapa de sombra.
"""
from pathlib import Path
import sys
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
dist=Path(sys.argv[1]).resolve()
port=int(sys.argv[2])
host='127.0.0.1:'+str(port)
clasico="""
 const g=new T.PlaneGeometry(241*48,416*48,241,416)
 g.rotateX(-Math.PI/2);g.translate(1752,0,0)
 for(let i=0;i<fondo.length;i++)g.attributes.position.setY(i,fondo[i])
 g.computeVertexNormals()
 const base=new T.Mesh(g,new T.ShaderMaterial({uniforms:{noche:luz},side:T.DoubleSide,
 vertexShader:`varying vec3 mundo,normalCerro;
 void main(){
  mundo=position;normalCerro=normal;
  float d=distance(position.xz,cameraPosition.xz);
  mundo.y-=.15+21.*(1.-smoothstep(145.,380.,d));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(mundo,1.);
 }`,fragmentShader:frag}))
 base.renderOrder=10
 scene.add(base)
"""
guion="""
const diagnostico=(()=>{
 const estado=document.createElement('pre')
 estado.style='position:fixed;top:15vh;left:5%;z-index:100;background:#14252b;color:white;text-wrap:wrap;padding:16px;max-width:85vw'
 estado.textContent='Preparando prueba intercalada…'
 document.body.append(estado)
 const gl=renderer.getContext(),ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 const pendientes=[],datos=[0,1,2].map(()=>({cpu:[],gpu:[],tri:0,llamadas:0,n:0,ciclo:[]}))
 const inicio=performance.now(),render=renderer.render
 let i=0,desde,activo=false,ultima=0,ultimoModo=0,oculta=false,captura=null,rec=0
 const mediana=a=>a.length?+(a.slice().sort((x,y)=>x-y)[Math.floor(a.length*.5)]).toFixed(3):null
 function leer(){
  if(!ext)return
  const invalida=gl.getParameter(ext.GPU_DISJOINT_EXT)
  while(pendientes.length){
   const {q,d}=pendientes[0]
   if(!invalida&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break
   if(!invalida)d.gpu.push(gl.getQueryParameter(q,gl.QUERY_RESULT)*1e-6)
   gl.deleteQuery(q);pendientes.shift()
  }
 }
 renderer.render=function(s,c){
   if(!activo||s!==scene||c!==camera||renderer.shadowMap.needsUpdate)return render.call(this,s,c)
   const d=datos[config.modo]
   const q=ext?gl.createQuery():null
   if(ext)gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
   const t=performance.now()
   render.call(this,s,c)
   const ms=performance.now()-t
   if(ext){gl.endQuery(ext.TIME_ELAPSED_EXT);pendientes.push({q,d})}
   d.cpu.push(ms);d.tri+=renderer.info.render.triangles;d.llamadas+=renderer.info.render.calls;d.n++
 }
 function preparar(t){
  if(document.hidden)oculta=true
  if(!activo&&(t-inicio<6100||!ciudad.listo(260)))return
  activo=true
  rec=Math.floor(i/3)
  // Los seis órdenes posibles reparten los cuadros que heredan el trabajo anterior.
  config.modo=[[0,1,2],[2,0,1],[1,2,0],[2,1,0],[1,0,2],[0,2,1]][rec%6][i%3]
  const r=rec%240<=120?(rec%240)/120:(240-rec%240)/120
  Object.assign(p,{x:1.41,z:-122.2-48*r,a:.42*Math.sin(6.283*r),pitch:.075,v:0,aim:0,seat:null})
  if(i%90===0)estado.textContent='Muestra de motor '+rec+' / 480'
  if(i%24===0)leer()
  if(ultima)datos[ultimoModo].ciclo.push(t-ultima)
  ultima=t;ultimoModo=config.modo
  cam(0)
 }
 function anotar(){
  if(!activo||++i<1440)return
  paused=true;activo=false
  leer()
  const resultados=datos.map(d=>({n:d.n,gpu:d.gpu.length,msGPU:mediana(d.gpu),msCPU:mediana(d.cpu),tri:Math.round(d.tri/d.n),llamadas:+(d.llamadas/d.n).toFixed(1),ciclo:mediana(d.ciclo)}))
  estado.textContent='Fin alternado '+view.width+'×'+view.height+' oculta='+oculta+' '+JSON.stringify(resultados)
 }
 return {preparar,anotar}
})()
"""
cambios={
 'cerros.js': [("scene.add(relieve.malla)","scene.add(relieve.malla)"+clasico),("luz.value=hora;relieve.seleccionar(camera)","luz.value=hora;base.visible=config.modo===0;relieve.malla.visible=!base.visible;if(!base.visible)relieve.seleccionar(camera)")],
 'render.js': [("  corteVista.excluir(","  if(config.modo===2)corteVista.excluir(")],
 'juego.js': [("let then=",guion+"\nlet then="),("  cam(dt)","  cam(dt);diagnostico.preparar(now)"),("  draw()","  draw();diagnostico.anotar()"),("if(++frames>72)","if(false)")]
}
def probar(nombre):
 if nombre=='configurar.js':return b'export const config={modo:0}'
 src=(dist/nombre).read_text()
 for a,b in cambios[nombre]:
  assert src.count(a)==1,a
  src=src.replace(a,b)
 return ("import {config} from './configurar.js'\n"+src).encode()
class Servidor(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(dist),**kw)
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def do_GET(self):
  if self.headers.get('Host')!=host:self.send_error(403);return
  nombre=self.path[1:]
  if nombre not in cambios and nombre!='configurar.js':return super().do_GET()
  data=probar(nombre)
  self.send_response(200);self.send_header('Content-Type','text/javascript');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
 def log_message(self,*args):pass
for nombre in cambios:probar(nombre)
print('http://'+host+'/?lugar=norte',flush=True)
ThreadingHTTPServer(('127.0.0.1',port),Servidor).serve_forever()
