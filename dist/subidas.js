import {plan} from './planificador.js'
import {soltarArreglo,plegar,desplegarAlPedir,devolver} from './soltar.js'
// Subir a la GPU los atributos de las mallas nuevas en tramos pequeños, fuera
// de draw. Cada atributo se copia por partes a un buffer propio; cuando Three
// crea el suyo en el primer dibujo, el contenido pasa de un buffer a otro
// dentro de la GPU (copyBufferSubData) en vez de transferirse desde la CPU en
// ese cuadro. Three no cambia: conserva sus arreglos, su caché y sus versiones.
// Si el atributo cambió después de subirlo, se descarta la copia y Three sube
// el arreglo como siempre.
export function repartirSubidas(T,scene,renderer){
 const gl=renderer.getContext()
 const tramo=256*1024,porCuadro=1024*1024
 const entradas=new Map(),cola=[]
 // Bytes por cuadro, sumando las tareas de construcción, los turnos ociosos
 // y la cola. Escribir en un buffer que nadie dibuja cuesta ~0,1 ms por MiB.
 // Las cuadras sólo esperan sus propias mallas; las copias del espejo van
 // por la cola de fondo y entran al espejo cuando terminan.
 // Fuera del juego (carga, viaje, consolidar) no hay tope.
 let cuadro=-1,enCuadro=0,forzado=0
 const pausa=Symbol('subida en espera')
 function cupo(){
  // También cuenta lo que se sube en los turnos ociosos entre cuadros.
  if(!plan.enJuego||forzado)return Infinity
  if(cuadro!==plan.cuadro){cuadro=plan.cuadro;enCuadro=0}
  // Con el cuadro holgado (más de 3 ms libres) un cuarto de MiB más: con
  // las subidas propias de cada cuadro (~150 KiB) sigue lejos de 2 MiB.
  return porCuadro*(plan.vuelo?3:1)+(plan.libre()>3?256*1024:0)-enCuadro
 }
 // Arreglos que Three ya subió: no volver a prepararlos.
 const subidos=new WeakSet()
 // Las sondas del medidor y Three llaman a gl.bufferData por la propiedad:
 // conservar la función que haya en ese momento.
 const datos=gl.bufferData
 const apto=!!(gl.COPY_READ_BUFFER&&gl.copyBufferSubData&&datos)
 function origen(a){return a?.isInterleavedBufferAttribute?a.data:a}
 function soltar(e){
  if(e.buffer&&!gl.isContextLost())gl.deleteBuffer(e.buffer)
  e.buffer=null
  entradas.delete(e.arr)
 }
 function crear(e){
  const b=gl.createBuffer()
  if(!b)return false
  if(e.indice){
   // Un buffer de índices sólo puede copiarse a otro de índices. Darle ese
   // tipo con el VAO nulo para no tocar el enlace del VAO que Three dejó activo.
   const vao=gl.getParameter(gl.VERTEX_ARRAY_BINDING)
   gl.bindVertexArray(null)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b)
   datos.call(gl,gl.ELEMENT_ARRAY_BUFFER,e.bytes,gl.STATIC_DRAW)
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null)
   gl.bindVertexArray(vao)
  }else{
   gl.bindBuffer(gl.COPY_WRITE_BUFFER,b)
   datos.call(gl,gl.COPY_WRITE_BUFFER,e.bytes,gl.STATIC_DRAW)
   gl.bindBuffer(gl.COPY_WRITE_BUFFER,null)
  }
  e.buffer=b
  return true
 }
 // Ya está entero en la GPU: si su dueño sabe rehacerlo se suelta, y si se repite se pliega. Queda un arreglo vacío como seña
 // para cuando Three pida su buffer.
 function aligerar(e){
  const f=e.fuente
  if(!e.listo||!e.arr.length||!f.sinCopia&&!(f.sePliega&&plegar(f)))return
  entradas.delete(e.arr)
  if(f.sinCopia)soltarArreglo.call(f)
  else{devolver(e.arr);f.array=new e.arr.constructor(0)}
  e.arr=f.array
  entradas.set(e.arr,e)
 }
 // El arreglo con que se busca su entrada. Uno plegado y ya entregado a Three no tiene, y pedirlo lo desplegaría.
 const deEntrada=a=>{const f=origen(a);return f?.alPedir?undefined:f?.array}
 // Escribir hasta `bytes` de una entrada. Devuelve los bytes escritos.
 function escribir(e,bytes){
  if(e.listo||!entradas.has(e.arr))return 0
  if(e.fuente.version!==e.version){soltar(e);return 0}
  if(!e.buffer&&!crear(e)){soltar(e);return 0}
  const k=e.arr.BYTES_PER_ELEMENT,desde=e.hecho/k
  const n=Math.min(e.arr.length-desde,Math.max(1,Math.floor(bytes/k)))
  gl.bindBuffer(gl.COPY_WRITE_BUFFER,e.buffer)
  gl.bufferSubData(gl.COPY_WRITE_BUFFER,e.hecho,e.arr,desde,n)
  gl.bindBuffer(gl.COPY_WRITE_BUFFER,null)
  e.hecho+=n*k;enCuadro+=n*k
  if(e.hecho>=e.bytes){e.listo=true;aligerar(e)}
  return n*k
 }
 // Three crea el buffer del atributo: copiar dentro de la GPU lo ya subido.
 function bufferData(objetivo,fuente,uso){
  const e=typeof fuente==='object'&&fuente!==null?entradas.get(fuente):undefined
  if(typeof fuente==='object'&&fuente!==null)subidos.add(fuente)
  if(!e||!e.buffer||e.fuente.version!==e.version||arguments.length>3){
   if(e)soltar(e)
   return datos.apply(gl,arguments)
  }
  datos.call(gl,objetivo,e.bytes,uso)
  gl.bindBuffer(gl.COPY_READ_BUFFER,e.buffer)
  gl.copyBufferSubData(gl.COPY_READ_BUFFER,objetivo,0,0,e.hecho)
  gl.bindBuffer(gl.COPY_READ_BUFFER,null)
  // Si la copia no terminó a tiempo, el resto sube ahora como lo haría Three.
  if(e.hecho<e.bytes){
   const k=fuente.BYTES_PER_ELEMENT
   gl.bufferSubData(objetivo,e.hecho,fuente,e.hecho/k,(e.bytes-e.hecho)/k)
   e.listo=true;aligerar(e)
  }
  soltar(e)
  if(e.fuente.plegado)desplegarAlPedir(e.fuente)
 }
 if(apto){
  gl.bufferData=bufferData
  renderer.domElement.addEventListener('webglcontextlost',()=>{
   for(const e of entradas.values()){e.buffer=null;if(e.fuente.plegado)desplegarAlPedir(e.fuente)}
   entradas.clear();cola.length=0
  })
 }
 // Registrar los arreglos de una geometría. Los pequeños no lo necesitan.
 // Three crea los vértices antes de dibujar, pero el índice en pleno dibujo.
 // Copiarlo ahí dentro de la GPU cierra la pasada abierta: hay que guardar y
 // volver a cargar toda la pantalla, una vez por malla nueva. Llega entonces
 // desde la CPU (~0,1 ms por MiB), salvo los enormes.
 const enorme=1024*1024
 const atributos=g=>g.isBufferAttribute||g.isInterleavedBufferAttribute?[g]:
  [...(g.index?.array.byteLength>=enorme?[g.index]:[]),...Object.values(g.attributes)]
 function registrar(g,minimo=16384){
  const nuevas=[]
  if(!apto||!g||!g.attributes&&!g.array)return nuevas
  for(const a of atributos(g)){
   const fuente=origen(a),arr=deEntrada(a)
   if(!arr?.byteLength||arr.byteLength<minimo||entradas.has(arr)||subidos.has(arr)||fuente.isGLBufferAttribute)continue
   // Los atributos que cambian a menudo los sube Three con sus rangos.
   if(fuente.usage!==T.StaticDrawUsage)continue
   const e={arr,fuente,version:fuente.version,bytes:arr.byteLength,hecho:0,buffer:null,listo:false,indice:a===g.index}
   entradas.set(arr,e);nuevas.push(e)
  }
  if(nuevas.length&&g.isBufferGeometry&&!g.userData.__subida){
   g.userData.__subida=true
   g.addEventListener('dispose',function liberar(){
    g.removeEventListener('dispose',liberar)
    delete g.userData.__subida
    for(const a of [g.index,...Object.values(g.attributes)]){
     const e=entradas.get(deEntrada(a))
     if(e)soltar(e)
    }
   })
  }
  return nuevas
 }
 // En segundo plano: una parte de la cola en cada cuadro.
 // `urgente`: delante de la cola (mallas de una cuadra que se va a publicar).
 function encolar(grupo,g,urgente=false){
  const nuevas=registrar(g)
  if(urgente)cola.unshift(...nuevas);else cola.push(...nuevas)
 }
 // Dentro de una tarea por turnos (la construcción de una cuadra): subir
 // por tramos cediendo el turno entre uno y otro.
 // Sin cupo en el cuadro, ceder con `pausa`: quien consume la tarea
 // termina su turno en vez de seguir pidiendo pasos vacíos.
 // Espera también lo que ya estaba en la cola de fondo.
 function* subir(geometrias){
  for(const g of geometrias){
   registrar(g)
   for(const a of atributos(g)){
    const e=entradas.get(deEntrada(a))
    if(!e)continue
    while(!e.listo&&entradas.has(e.arr)){
     const libre=cupo()
     if(libre<=0){yield pausa;continue}
     escribir(e,Math.min(tramo,libre))
     yield
    }
    // Pudo terminar de subir antes de que se marcara para plegar.
    aligerar(e)
   }
  }
 }
 // Consolidar algo ya (un salto de mapa o una copia que no puede esperar).
 function sinTope(fn){forzado++;try{return fn()}finally{forzado--}}
 // Lista cuando todo lo registrado de la geometría ya está en la GPU.
 function lista(g){
  for(const a of atributos(g)){
   const e=entradas.get(deEntrada(a))
   if(e&&!e.listo)return false
  }
  return true
 }
 function comenzar(){
  // Un cuadro sin margen sólo avanza un tramo.
  const t=performance.now()
  let libre=Math.min(cupo(),plan.libre()>.6?porCuadro:tramo),trabajo=false
  while(cola.length&&libre>0){
   const e=cola[0]
   if(e.listo||!entradas.has(e.arr)){cola.shift();continue}
   const n=escribir(e,Math.min(tramo,libre))
   libre-=n;trabajo=trabajo||n>0
   if(e.listo||!entradas.has(e.arr))cola.shift()
  }
  if(trabajo)plan.gastar(performance.now()-t)
  return trabajo
 }
 function terminar(){}
 scene.userData.encolarSubida=encolar
 // Los lotes del espejo del núcleo, en segundo plano.
 scene.userData.anticiparEspejo=m=>encolar(null,m.geometry)
 scene.userData.subirGeometrias=subir
 scene.userData.pausaSubida=pausa
 scene.userData.subidaSinTope=sinTope
 scene.userData.subidaLista=lista
 return {comenzar,terminar,encolar,subir,lista,pausa,sinTope}
}
