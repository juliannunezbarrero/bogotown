import {iniciarIndice} from './indiceRayos.js'
import {construirBVH} from './bvh.js'
import {devolver} from './soltar.js'

// En un sitio privado la descarga de un módulo desde un Worker puede
// fallar aunque la página ya lo haya cargado. Entregar el código local
// en una unidad sin nuevos imports ni peticiones desde el hilo auxiliar.
function canalRayos(recibir,cerrar,sonda){
 let hilo,url,timer,puertos,cola=[],listo=false,fin=false
 function liberar(){
  clearTimeout(timer)
  if(url)URL.revokeObjectURL(url)
  url=null
 }
 function enviar(mensaje,transferencia){
  if(!listo)cola.push([mensaje,transferencia])
  else hilo.postMessage(mensaje,transferencia)
 }
 function activar(nombre){
  liberar()
  sonda.calculoRayos=nombre
  listo=true
  for(const [m,t] of cola)enviar(m,t)
  cola=[]
 }
 function local(){
  if(fin||listo)return
  if(hilo){hilo.onmessage=hilo.onerror=null;hilo.terminate()}
  // Mismo protocolo con entrega asíncrona. Se respeta el orden de las
  // altas, bajas y construcciones que llegaron durante el arranque.
  puertos=new MessageChannel()
  iniciarIndice(puertos.port1,construirBVH)
  hilo=puertos.port2
  hilo.onmessage=recibir
  activar('local')
 }
 function terminar(){
  fin=true;liberar();cola=[]
  if(puertos){puertos.port1.close();puertos.port2.close()}
  else hilo?.terminate()
 }
 try{
  if(typeof Worker==='undefined')local()
  else{
   const blob=new Blob(['"use strict";(',iniciarIndice.toString(),')(self,',construirBVH.toString(),');self.postMessage({tipo:"listo"})'],{type:'text/javascript'})
   url=URL.createObjectURL(blob)
   hilo=new Worker(url,{name:'Geometría de Chicó'})
   hilo.onmessage=e=>{
    if(fin)return
    if(e.data.tipo==='listo')activar('worker')
    else recibir(e)
   }
   hilo.onerror=e=>{
    if(fin)return
    if(!listo){e?.preventDefault?.();local()}
    else{console.warn('Falló el índice de la calle en el hilo auxiliar.');cerrar()}
   }
   timer=setTimeout(local,4000)
  }
 }catch{local()}
 return {postMessage:enviar,terminate:terminar}
}

// Aceleración de rayos de arquitectura. Un único índice de la calle se
// comparte entre todos los materiales, también al girar o cambiar de lente.
export function rayos(T,camera,sonda,ligero,modo,renderer){
 const estado=sonda.trazado.value,atlas=sonda.triangulos
 if(modo==='0')return null
 const ancho=1024,radio=ligero?134:175,maximo=ligero?45000:75000
 let id=0,version=0,sucio=true,ocupado=false,activo=true,pendiente=null
 let x0=Infinity,z0=Infinity,t0=-Infinity,reloj=0
 // Doble búfer. La textura visible es siempre un índice completo.
 // La otra se alimenta por filas, sin actualizar un árbol mientras se lee.
 let porFilas=!!(renderer?.copyTextureToTexture&&renderer.initTexture)
 const tira=porFilas?new T.DataTexture(null,ancho,1,T.RGBAFormat,T.FloatType):null
 const destino=new T.Vector2()
 // WebGL2 mantiene las filas contiguas. Usar la unidad de reserva de
 // Three evita consultar al controlador cinco parámetros por cada tira.
 // El respaldo conserva la API pública si cambia la versión de Three.
 const gl=renderer?.getContext?.()
 function escribir(fila,filas){
  // Al recuperar los gráficos Three estrena `state`: no guardar el de antes.
  const cache=renderer.state
  const tex=renderer.properties?.get(reserva)?.__webglTexture
  if(!gl||!tex||!cache?.activeTexture||!cache.bindTexture||!cache.unbindTexture){
   renderer.copyTextureToTexture(tira,reserva,null,destino.set(0,fila))
   return
  }
  cache.activeTexture()
  cache.bindTexture(gl.TEXTURE_2D,tex)
  try{
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,fila,ancho,filas,gl.RGBA,gl.FLOAT,tira.image.data)
  }finally{cache.unbindTexture()}
 }
 let reserva=null,px,pz,velX=0,velZ=0
 function cerrar(){
  activo=false;canal.terminate()
  estado.set(0,0,0,0)
  reserva?.dispose();reserva=null;tira?.dispose()
  atlas.value?.dispose();atlas.value=null
  pendiente=null
 }
 const canal=canalRayos(({data})=>{
  if(activo&&data.version===version){ocupado=false;pendiente=data}
 },cerrar,sonda)
 let altas=null,cedidos=null
 function enviarAltas(){
  if(!altas)return
  const m=altas,t=cedidos;altas=cedidos=null
  if(activo)canal.postMessage(m,t)
 }
 function alta(d,n,indices,ni,ceder=false){
  if(!activo||!ni)return 0
  const geo=ceder?d.subarray(0,n):d.slice(0,n)
  const idx=ceder?indices.subarray(0,ni):indices.slice(0,ni)
  // Las altas de un lote llegan juntas: un solo mensaje por tarea, no uno
  // por bloque. Las bajas y construcciones posteriores salen después.
  if(!altas){altas={tipo:'altas',lista:[]};cedidos=[];queueMicrotask(enviarAltas)}
  altas.lista.push({id:++id,datos:geo,indices:idx});cedidos.push(geo.buffer,idx.buffer)
  sucio=true;return id
 }
 function baja(ids){
  if(!activo)return
  enviarAltas()
  for(const id of ids)if(id)canal.postMessage({tipo:'baja',id})
  if(ids.length)sucio=true
 }
 function preparar(orden){
  const {bvh}=orden,alto=Math.max(1,Math.ceil(bvh.length/(4*ancho)))
  const redimensionar=!reserva||reserva.image.height<alto||reserva.image.height>Math.max(32,alto*2)
  const filas=redimensionar?Math.ceil(alto/16)*16:reserva.image.height
  const cantidad=filas*4*ancho
  const datos=bvh.byteOffset===0&&bvh.buffer.byteLength===cantidad*4?new Float32Array(bvh.buffer):null
  // El índice anterior de esta textura ya está en la GPU y no se vuelve a leer. En carro llega uno de varios MiB casi cada
  // segundo, y se juntaban esperando al recolector.
  if(reserva&&(redimensionar||datos))devolver(reserva.image.data)
  if(redimensionar){
   reserva?.dispose()
   reserva=new T.DataTexture(datos??new Float32Array(cantidad),ancho,filas,T.RGBAFormat,T.FloatType)
   reserva.name='Arquitectura próxima'
   if(porFilas){
    // Three reserva memoria sin mandar una imagen vacía de varios MB.
    reserva.source.dataReady=false
    try{reserva.needsUpdate=true;renderer.initTexture(reserva)}
    catch{porFilas=false}
    finally{reserva.source.dataReady=true}
   }
  }else if(datos)reserva.image.data=datos
  orden.fila=0;orden.alto=alto;orden.directa=!!datos
 }
 function transferir(orden){
  if(!orden.alto)preparar(orden)
  const {fila,alto,bvh}=orden
  const a=fila*4*ancho
  const filas=ligero?16:24
  const fin=porFilas?Math.min(fila+filas,alto):alto
  const ultimo=fin*4*ancho
  if(!orden.directa)reserva.image.data.set(bvh.subarray(a,ultimo),a)
  if(porFilas){
   tira.image.data=reserva.image.data.subarray(a,ultimo)
   tira.image.height=fin-fila
   try{escribir(fila,fin-fila)}
   catch{porFilas=false;orden.fila=0;return}
   finally{tira.image.data=null}
  }else reserva.needsUpdate=true
  sonda.bytesRayos=(fin-fila)*ancho*16
  orden.fila=fin
  if(fin!==alto)return
  const anterior=atlas.value
  atlas.value=reserva;reserva=anterior
  estado.x=bvh.length/4
  x0=orden.x;z0=orden.z
  sonda.totalTriangulos=orden.total
  sonda.versionRayos=orden.version
  if(!orden.directa)devolver(bvh)
  pendiente=null
 }
 function actualizar(hora,ahora=performance.now()){
  if(!activo)return
  const {x,z}=camera.position
  sonda.bytesRayos=0
  if(pendiente){
   // A 140 km/h el índice llega con el ojo ya lejos de su centro. Sirve si
   // mejora al vigente: la geometría es del mundo y cubre 175 m.
   const lejania=Math.hypot(x-pendiente.x,z-pendiente.z)
   if(lejania<24||lejania<80&&lejania<Math.hypot(x-x0,z-z0)-4)transferir(pendiente)
   else{if(!pendiente.directa)devolver(pendiente.bvh);pendiente=null;sucio=true}
  }
  const distancia=Math.hypot(x-x0,z-z0)
  // Con 30 m se apagaban los rayos de toda la vista cada pocas cuadras al ir
  // rápido, y todos los vidrios saltaban al cubo y volvían.
  if(distancia>90){estado.x=0;estado.y=0}
  // Adelantar la recarga según la velocidad, sin recalcular por giros,
  // oscilaciones del personaje ni cambios del campo de visión.
  const dt=(ahora-reloj)*.001
  if(px!==undefined&&dt>0&&dt<.25&&Math.hypot(x-px,z-pz)<dt*52){
   const t=1-Math.exp(-dt*6)
   velX+=((x-px)/dt-velX)*t;velZ+=((z-pz)/dt-velZ)*t
  }else velX=velZ=0
  px=x;pz=z
  // Rápido, el centro se pone hasta 26 m adelante, lo que se recorre
  // mientras el hilo arma el índice y se sube por tiras.
  const v=Math.hypot(velX,velZ),rapido=porFilas&&v>10
  const adelanto=porFilas?Math.min(.85,(7+19*Math.max(0,Math.min(1,(v-10)/20)))/Math.max(.1,v)):0
  const futuro=Math.hypot(x+adelanto*velX-x0,z+adelanto*velZ-z0)
  const previsto=rapido?futuro>16:distancia>9&&futuro>16
  if(!ocupado&&!pendiente&&((!rapido&&distancia>16)||previsto||sucio)&&(distancia>30||ahora-t0>350)){
   sucio=false;ocupado=true;t0=ahora
   const paso=rapido||previsto&&distancia<24?adelanto:0
   const textura={ancho,alto:reserva?.image.height??0}
   enviarAltas()
   canal.postMessage({tipo:'construir',x:x+paso*velX,z:z+paso*velZ,radio,maximo,version:++version,textura})
  }
  estado.y=estado.x?Math.min(1,estado.y+Math.min(40,ahora-reloj)/220):0
  estado.z=hora
  estado.w=modo==='completo'||(!ligero&&modo!=='hibrido')?2:1
  reloj=ahora
 }
 return {alta,baja,actualizar,enviarAltas,dispose:cerrar}
}
