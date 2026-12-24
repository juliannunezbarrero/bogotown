// Contadores locales, sin enviar métricas. Los cuadros en pausa y los cambios
// de pestaña no deben afectar los tiempos del recorrido.
import {cubosPintados} from './reflejos.js'
import {resumenCarga} from './metricas.js'
import {tr,region} from './idioma.js'
export function monitor(renderer,salida,sonda){
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const nombre=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):''
 const tipo=/Metal/i.test(nombre)?' · Metal':/SwiftShader|llvmpipe/i.test(nombre)?' · software':/Direct3D/i.test(nombre)?' · Direct3D':/Vulkan/i.test(nombre)?' · Vulkan':''
 const pantalla=renderer.domElement
 const muestras=[]
 // En 1,2 s suele haber menos de 100 cuadros. Conservar hasta 600 para
 // distinguir el P99 de un único máximo sin acumular datos indefinidamente.
 const recientes=new Float64Array(600),orden=new Float64Array(recientes.length)
 let escritos=0
 const num=new Intl.NumberFormat(region).format
 let vista='',proxima=0
 // Se instrumenta un solo cuadro por lectura. No se toca el shader, el búfer
 // ni los pases de espejos, sol o posproceso. Las mallas combinadas cuentan una vez.
 function contarVista(city,camera){
  renderer.info.contarVista=null
  const previo=renderer.renderBufferDirect
  const objetos=new Set(),geometrias=new Set(),materiales=new Set()
  let instancias=0
  renderer.renderBufferDirect=function(cam,s,g,m,o){
   if(cam===camera){
    if(!objetos.has(o.id))instancias+=o.isInstancedMesh?o.count:1
    objetos.add(o.id);geometrias.add(g.id);materiales.add(m.id)
   }
   return previo.apply(this,arguments)
  }
  try{renderer.render(city,camera)}
  finally{renderer.renderBufferDirect=previo}
  const r=renderer.info.render
  vista='\n'+tr('Vista · {objetos} objetos · {instancias} inst.',{objetos:num(objetos.size),instancias:num(instancias)})+
    '\n'+tr('{geometrias} geometrías · {materiales} materiales',{geometrias:num(geometrias.size),materiales:num(materiales.size)})+
    '\n'+tr('{llamadas} llamadas · {triangulos} triángulos',{llamadas:num(r.calls),triangulos:num(r.triangles)})
 }
 function preparar(t){
  if(document.hidden||t<proxima)return
  renderer.info.contarVista=contarVista
  proxima=t+1200
 }
 let coste=0,inicio=0,marca=0,cubos=0,cortes=0,maximo=0
 function reiniciar(){
  muestras.length=escritos=0
  coste=inicio=cortes=maximo=proxima=0
  vista='';renderer.info.contarVista=null
 }
 function dibujar(t,trabajo=0){
  if(document.hidden)return reiniciar()
  if(!inicio){
   inicio=marca=t;cubos=cubosPintados
   salida.textContent=tr('Midiendo…')
   return
  }
  coste+=trabajo
  const intervalo=t-marca
  if(intervalo>=100)cortes++
  maximo=Math.max(maximo,intervalo)
  recientes[escritos++%recientes.length]=intervalo
  muestras.push(intervalo);marca=t
  if(t-inicio<1200)return
  const n=muestras.length,fps=Math.round(n*1000/(t-inicio))
  const lento=Math.round(muestras.sort((a,b)=>a-b)[Math.ceil(.95*n)-1])
  const cantidad=Math.min(escritos,recientes.length)
  let cola='P99 …'
  if(cantidad>=100){
   orden.set(recientes)
   orden.subarray(0,cantidad).sort()
   cola='P99 ('+cantidad+') '+Math.round(orden[Math.ceil(.99*cantidad)-1])+' ms'
  }
  const vivos=cubosPintados-cubos
  salida.textContent=fps+' FPS  ·  P50 '+Math.round(muestras[Math.ceil(n*.5)-1])+' ms  ·  P95 '+lento+' ms  ·  '+cola+
    '\n≥100 ms · '+cortes+'  ·  '+tr('Máx. {n} ms',{n:Math.round(maximo)})+
    '\n'+resumenCarga(coste,n)+
    '\nWebGL 2'+tipo+'  ·  '+pantalla.width+' × '+pantalla.height+'\n'+tr('Reflejos {vivos}/{n}',{vivos,n})+
    vista+(sonda?.trazado?.value.y>0?'\n'+tr(sonda.trazado.value.w>1?'Rayos por píxel · {n} triángulos':'Rayos híbridos · {n} triángulos',{n:num(sonda.totalTriangulos)})+(sonda.calculoRayos==='local'?' · local':''):'')
  muestras.length=0;coste=0;inicio=t;cubos=cubosPintados
 }
 return {dibujar,reiniciar,preparar}
}
