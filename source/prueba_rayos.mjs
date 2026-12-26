// node source/prueba_rayos.mjs
// La cámara y la textura son de Three. Sólo se controla cuándo responde el worker.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {rayos} from '../dist/rayos.js'
import {construirBVH} from '../dist/bvh.js'

let worker,motorActual
class WorkerSimulado {
 constructor(){worker=this;this.cola=[];this.cerrado=false}
 postMessage(mensaje,transfer){
  assert.ok(!this.cerrado)
  this.cola.push(structuredClone(mensaje,{transfer}))
 }
 recibir(tipo){
  // Las altas de una misma tarea llegan juntas en un solo mensaje.
  if(tipo==='alta'&&!this.cola.length)motorActual?.enviarAltas()
  let m=this.cola.shift()
  if(tipo==='alta'&&m?.tipo==='altas'){
   assert.equal(m.lista.length,1)
   m={tipo:'alta',...m.lista[0]}
  }
  assert.equal(m?.tipo,tipo)
  return m
 }
 responder({x,z,version},total){
  const caras=new Float32Array(12*total)
  for(let i=0;i<total;i++)caras.set([x+i,0,z,.5,x+i,3,z,.2,x+i,0,z+3,.1],12*i)
  const bvh=construirBVH(caras,x,z)
  this.onmessage({data:{x,z,version,total,bvh}})
  return bvh
 }
 terminate(){this.cerrado=true}
}

function probar(ligero){
 const cam=new T.PerspectiveCamera(71,1,.085,17000)
 cam.position.set(10,2,-40)
 const estado=new T.Vector4(0,0,0,0)
 const sonda={trazado:{value:estado},triangulos:{value:null}}
 const motor=motorActual=rayos(T,cam,sonda,ligero,'completo')
 worker.onmessage({data:{tipo:'listo'}})
 let ms=0
 function cuadro(dt=500){cam.updateMatrixWorld();motor.actualizar(0,ms+=dt)}
 function solicitud(){
  const m=worker.recibir('construir')
  assert.equal(m.x,cam.position.x);assert.equal(m.z,cam.position.z)
  assert.equal(m.maximo,ligero?45000:75000)
  assert.equal(worker.cola.length,0)
  return m
 }
 function comprobar(bvh,total){
  assert.equal(sonda.totalTriangulos,total)
  assert.equal(estado.x,bvh.length/4)
  assert.ok(estado.y>0)
  assert.deepEqual(sonda.triangulos.value.image.data.subarray(0,bvh.length),bvh)
 }
 function alta(Tipo,ceder){
  const d=Float32Array.from({length:44},(_,i)=>i),idx=new Tipo([0,1,2,3,3,3])
  const datos=d.slice(0,33),indices=idx.slice(0,3)
  const id=motor.alta(d,33,idx,3,ceder)
  assert.ok(id)
  // Sólo se transfieren los originales si el llamador cede los búferes.
  motor.enviarAltas()
  assert.equal(d.length,ceder?0:44);assert.equal(idx.length,ceder?0:6)
  assert.deepEqual(worker.recibir('alta'),{tipo:'alta',id,datos,indices})
  return id
 }
 const a=alta(Uint16Array,false)
 cuadro()
 const primero=worker.responder(solicitud(),1)
 cuadro()
 comprobar(primero,1)
 for(let i=1;i<=120;i++){
  cam.rotation.set(.4*Math.sin(i),i*Math.PI/60,0,'YXZ')
  cam.fov=i<60?71:86
  cam.updateProjectionMatrix()
  cuadro(16)
 }
 assert.equal(worker.cola.length,0,'Girar y cambiar de lente no reconstruye el índice')
 const b=alta(Uint32Array,true)
 assert.notEqual(a,b)
 cuadro()
 const ambos=solicitud(),segundo=worker.responder(ambos,2)
 cuadro()
 comprobar(segundo,2)
 motor.baja([0,b])
 assert.deepEqual(worker.recibir('baja'),{tipo:'baja',id:b})
 cuadro()
 const vigente=worker.responder(solicitud(),1)
 cuadro()
 worker.responder(ambos,2) // Misma ubicación, versión ya reemplazada.
 cuadro()
 comprobar(vigente,1)

 // Se avanza 18 m y se regresa antes de recibir el nuevo índice. El ojo
 // queda a 25 m de la petición y a sólo 7 m del índice aún válido.
 cam.position.z+=18
 cuadro()
 const ida=solicitud()
 cam.position.z-=25
 cuadro()
 assert.equal(worker.cola.length,0)
 worker.responder(ida,3)
 cuadro()
 comprobar(vigente,1)
 const vuelta=worker.responder(solicitud(),4)
 cuadro()
 comprobar(vuelta,4)

 // Dos saltos consecutivos. El primero termina entre cuadros, pero al
 // presentarlo ya no corresponde al sector donde está el jugador.
 cam.position.set(850,15,-730)
 cuadro(16)
 assert.equal(estado.x,0);assert.equal(estado.y,0)
 worker.responder(solicitud(),5)
 cam.position.set(-900,42,630)
 cuadro(16)
 assert.equal(estado.x,0);assert.equal(estado.y,0)
 assert.notEqual(sonda.totalTriangulos,5)
 const destino=worker.responder(solicitud(),6)
 cuadro()
 comprobar(destino,6)
 assert.equal(worker.cola.length,0)
 motor.dispose()
 assert.ok(worker.cerrado)
 assert.equal(estado.x,0)
 assert.equal(sonda.triangulos.value,null)
}

async function probarArranque(caso){
 worker=null
 globalThis.Worker=caso==='ausente'?undefined:WorkerSimulado
 const cam=new T.PerspectiveCamera()
 const estado=new T.Vector4(0,0,0,0)
 const sonda={trazado:{value:estado},triangulos:{value:null}}
 const motor=motorActual=rayos(T,cam,sonda,true,'completo')
 assert.ok(motor,'Debe haber respaldo aunque el navegador no tenga Worker')
 try{
  // Un paño de vidrio llega antes de que termine el arranque. No se
  // vuelve a dar de alta al cambiar al cálculo local.
  const d=new Float32Array(33),idx=new Uint16Array([0,1,2])
  const puntos=[[2,0,0],[2,3,0],[2,0,4]]
  puntos.forEach((p,i)=>d.set([...p,.25,.5,.75,0,0,8,0,0],11*i))
  const id=motor.alta(d,d.length,idx,idx.length)
  assert.ok(id)
  motor.actualizar(0)
  if(caso!=='ausente'){
   assert.equal(worker.cola.length,0,'No se envía geometría ni se construye antes de listo')
   if(caso==='listo'){
    worker.onmessage({data:{tipo:'listo'}})
    assert.equal(sonda.calculoRayos,'worker')
    assert.deepEqual(worker.recibir('alta'),{tipo:'alta',id,datos:d,indices:idx})
    worker.recibir('construir')
    assert.equal(worker.cola.length,0)
    return
   }
   worker.onerror({message:'Fallo de arranque simulado',preventDefault(){}})
   assert.ok(worker.cerrado)
  }
  // Dejar trabajar a MessageChannel y consumir la respuesta en un cuadro.
  const limite=performance.now()+2000
  while(!estado.x&&performance.now()<limite){
   await new Promise(resolve=>setTimeout(resolve,5))
   motor.actualizar(0)
  }
  const bvh=construirBVH(new Float32Array([2,0,0,32.25,2,3,0,.5,2,0,4,.75]))
  assert.equal(sonda.calculoRayos,'local')
  assert.equal(sonda.totalTriangulos,1,'Se perdió la primera fachada con worker '+caso)
  assert.equal(estado.x,bvh.length/4)
  assert.deepEqual(sonda.triangulos.value.image.data.subarray(0,bvh.length),bvh)
 }finally{
  motor.dispose()
 }
}

// En carro llega un índice nuevo casi cada segundo. Los que se reemplazan se devuelven ya: sólo quedan los de las dos texturas.
function probarDevolucion(){
 const cam=new T.PerspectiveCamera(),estado=new T.Vector4(),sonda={trazado:{value:estado},triangulos:{value:null}}
 const motor=motorActual=rayos(T,cam,sonda,false,'completo'),llegados=[]
 worker.onmessage({data:{tipo:'listo'}})
 motor.alta(new Float32Array(33),33,new Uint16Array([0,1,2]),3);worker.recibir('alta')
 for(let i=0,ms=0;i<6;i++){
  cam.position.x+=40;motor.actualizar(0,ms+=500)
  const {x,z,version,textura}=worker.recibir('construir'),caras=new Float32Array(12*2000).map((_,k)=>k%997)
  // Como indiceRayos.js: el búfer trae las filas completas de la textura.
  const bvh=construirBVH(caras,x,z,n=>4096*(textura.alto>=Math.ceil(n/4096)?textura.alto:Math.ceil(n/4096/16)*16)),copia=bvh.slice()
  worker.onmessage({data:{x,z,version,total:2000,bvh}});llegados.push(bvh)
  motor.actualizar(0,ms+=500)
  assert.equal(estado.x,copia.length/4);assert.deepEqual(sonda.triangulos.value.image.data.subarray(0,copia.length),copia)
 }
 assert.deepEqual(llegados.map(b=>b.length>0),[false,false,false,false,true,true])
 motor.dispose()
}

const previo=globalThis.Worker
try{
 globalThis.Worker=WorkerSimulado
 probar(true)
 probar(false)
 probarDevolucion()
 for(const caso of ['listo','fallido','ausente'])await probarArranque(caso)
 console.log('Rayos · arranque, respaldo local, altas, bajas, giros, respuestas atrasadas y saltos verificados.')
}finally{
 if(previo===undefined)delete globalThis.Worker
 else globalThis.Worker=previo
}
