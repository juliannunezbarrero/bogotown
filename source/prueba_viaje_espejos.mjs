// CPU de la primera actualización de reflejos tras cambiar de distrito.
// Datos y lotes reales con Three, sin rasterización, red ni controlador WebGL.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
const {T,scene,mats,cargar,limpiar}=await preparar(false)
const {sectores}=await cargar('ciudad'),{altura}=await cargar('relieve')
const cam=new T.PerspectiveCamera(71,1.6,.085,17000),copia=new T.Scene()
cam.position.set(5,2,-141)
const actualizar=entorno(T,scene,copia,cam,mats,planos(T,cam),false,true)
const prepararEspejo=scene.userData.prepararEspejo
const preparados=new WeakSet()
scene.userData.prepararEspejo=function*(g,...args){
 if(yield* prepararEspejo(g,...args))preparados.add(g)
}
const pendientes=new Set()
const ciudad=sectores(null,null,(fase,id)=>{
 if(fase==='pedido')pendientes.add(id)
 else if(fase==='datos'||fase==='error')pendientes.delete(id)
})
const raf=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=cb=>setTimeout(cb,1)
try{
 for(let j=0;j<Number(process.argv[2]||1);j++){
  for(const [lugar,x,z] of [['Dorado',-8365.5,2720.8],['Museo',1512.7,6882.2],['Chicó',1103,20]]){
   const salida=cam.position.clone()
   const inicio=performance.now()
   await ciudad.centrar(x,z)
   assert.ok(cam.position.equals(salida))
   assert.ok(ciudad.listo())
   cam.position.set(x,altura(x,z)+2,z)
   const cercanos=scene.children.filter(o=>o.userData.calleFija&&new T.Box3().setFromObject(o).distanceToPoint(cam.position)<98)
   const t=performance.now()
   actualizar(0)
   const fin=performance.now()
   const caras=copia.children.reduce((s,m)=>s+m.geometry.index.count/3,0)
   console.log(JSON.stringify({lugar,carga:t-inicio,activar:fin-t,caras,cercanos:cercanos.length,preparados:cercanos.filter(g=>preparados.has(g)).length}))
   assert.ok(caras>0&&cercanos.length>0)
   for(const g of cercanos)assert.ok(preparados.has(g),'Lote que se compactaría durante el primer dibujo')
   // Dejar terminar la cola de peticiones con el lector de archivos de prueba.
   const limite=performance.now()+5000
   while(pendientes.size&&performance.now()<limite)await new Promise(r=>setTimeout(r,2))
   assert.equal(pendientes.size,0)
  }
 }
}finally{
 if(raf)globalThis.requestAnimationFrame=raf
 else delete globalThis.requestAnimationFrame
 actualizar.dispose()
 await limpiar()
}
