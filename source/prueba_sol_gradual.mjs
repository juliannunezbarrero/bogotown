import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {solGradual} from '../dist/solGradual.js'
import {preparar} from './prueba_carga.mjs'

function entorno(){
 const scene=new T.Scene(),sun=new T.DirectionalLight(),camera=new T.PerspectiveCamera()
 const g=new T.PlaneGeometry(360,360,100,100)
 g.rotateX(-Math.PI/2);g.computeBoundingBox();g.computeBoundingSphere()
 const fijo=new T.Mesh(g,new T.MeshBasicMaterial()),bus=fijo.clone()
 fijo.userData.calleFija=true
 bus.name='TransMilenio 6006'
 fijo.castShadow=bus.castShadow=true
 scene.add(fijo,bus)
 Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:2,far:238})
 let leer
 const normal=()=>leer?.(),renderer={shadowMap:{render:normal}}
 const gradual=solGradual(T,renderer,scene,sun)
 function paso(x=0,fn){
  sun.target.position.set(x,0,0)
  sun.position.set(x-56,83,42)
  sun.updateMatrixWorld();sun.target.updateMatrixWorld();scene.updateMatrixWorld()
  leer=fn
  gradual.dibujar(()=>renderer.shadowMap.render([sun],scene,camera))
  assert.equal(fijo.geometry,g);assert.equal(fijo.castShadow,true)
  assert.equal(renderer.shadowMap.render,normal)
 }
 return {scene,g,fijo,bus,gradual,paso,renderer,normal}
}
test('primer uso, giro, material, cambio de malla, excepciones y salida del sector',()=>{
 const {scene,g,fijo,bus,gradual,paso,renderer,normal}=entorno()
 paso(0,()=>assert.equal(fijo.geometry,g))
 gradual.preparar(100)
 let parcial
 paso(0,()=>{
  parcial=fijo.geometry
  assert.notEqual(parcial,g)
  assert.ok(parcial.drawRange.count<g.index.count)
  assert.equal(bus.geometry,g)
 })
 const version=parcial.index.version
 paso(0,()=>assert.equal(fijo.geometry.index.version,version))
 assert.throws(()=>paso(25,()=>{throw Error('prueba')}),/prueba/)
 assert.equal(fijo.geometry,g);assert.equal(renderer.shadowMap.render,normal)
 fijo.material.displacementMap=new T.Texture()
 paso(0,()=>assert.equal(fijo.geometry,g))
 fijo.material.displacementMap=null
 g.attributes.position.needsUpdate=true
 paso(0,()=>assert.equal(fijo.geometry,g))
 let liberado=0
 parcial.addEventListener('dispose',()=>{liberado++})
 scene.remove(fijo)
 assert.equal(liberado,1);assert.equal(gradual.datos.bytesIndices,0)
 scene.add(fijo)
 paso();gradual.preparar(100)
 paso(0,()=>assert.notEqual(fijo.geometry,parcial))
 scene.remove(fijo);g.dispose()
 assert.equal(liberado,1)
})
test('si se sustituye el índice antes del turno libre se usa el actual',()=>{
 const {g,fijo,gradual,paso}=entorno()
 paso()
 g.setIndex(null)
 gradual.preparar(10)
 assert.equal(gradual.datos.preparados,0)
 paso(0,()=>assert.equal(fijo.geometry,g))
})
test('un turno libre pendiente no retiene trabajo de una celda retirada',()=>{
 const {scene,fijo,gradual,paso}=entorno(),citas=[]
 const original=globalThis.requestIdleCallback
 try{
  globalThis.requestIdleCallback=cb=>citas.push(cb)
  paso();gradual.programar();gradual.programar()
  assert.equal(citas.length,1)
  citas.shift()({timeRemaining:()=>0})
  assert.equal(gradual.datos.preparados,0)
  gradual.programar()
  scene.remove(fijo)
  citas.shift()({timeRemaining:()=>5})
  assert.equal(gradual.datos.preparados,0)
 }finally{
  if(original)globalThis.requestIdleCallback=original
  else delete globalThis.requestIdleCallback
 }
})
test('a pie y en carro, cada solicitud dibuja una vez y mantiene el mapa actual',()=>{
 for(const fps of [20,30,60])for(const v of [1.6,7.65,20,30,36]){
  const {fijo,gradual,paso}=entorno()
  let centro=0,solicitudes=0,pasadas=0
  for(let i=1;i<=20*fps;i++){
   const x=i*v/fps
   if(x-centro>8){
    centro=x;solicitudes++
    paso(x%120,()=>{pasadas++;assert.ok(fijo.geometry.index.count>0)})
   }
   gradual.preparar(.32)
  }
  assert.equal(solicitudes,gradual.datos.mapas)
  assert.equal(pasadas,solicitudes)
  if(fps===30&&v===20)assert.equal(pasadas,46)
 }
})
// Prueba independiente de los índices. Cada triángulo omitido debe quedar
// totalmente fuera de un plano de la luz. El orden de los demás se conserva.
function verificar(g,actual,vp){
 const p=g.attributes.position,flags=new Uint8Array(p.count),P=new T.Vector4()
 for(let i=0;i<p.count;i++){
  P.set(p.getX(i),p.getY(i),p.getZ(i),1).applyMatrix4(vp)
  const {x,y,z,w}=P
  flags[i]=(x< -w)|((x>w)<<1)|((y< -w)<<2)|((y>w)<<3)|((z< -w)<<4)|((z>w)<<5)
 }
 const a=g.index.array,b=actual?.index.array,n=actual?actual.drawRange.count:0
 let j=0
 for(let i=0;i<a.length;i+=3){
  if(j<n&&b[j]===a[i]&&b[j+1]===a[i+1]&&b[j+2]===a[i+2])j+=3
  else if(!(flags[a[i]]&flags[a[i+1]]&flags[a[i+2]]))assert.fail('Triángulo solar perdido '+i/3)
 }
 assert.equal(j,n)
 return (a.length-n)/3
}
test('las fachadas reales conservan todos los triángulos que pueden arrojar sombra',async()=>{
 const {scene,construirSector,limpiar}=await preparar(false)
 try{
  const sector=await construirSector('2_5',2),sun=new T.DirectionalLight()
  Object.assign(sun.shadow.camera,{left:-61,right:61,top:61,bottom:-61,near:2,far:238})
  const camera=new T.PerspectiveCamera(),vp=new T.Matrix4()
  const lista=sector.children.filter(o=>o.castShadow).map(o=>[o,o.geometry])
  let comprobar=false,omitidos=0
  const renderer={shadowMap:{render(){
   if(!comprobar)return
   const cam=sun.shadow.camera
   for(const [o,g] of lista)if(g!==o.geometry||!o.castShadow){
    vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(o.matrixWorld)
    omitidos+=verificar(g,o.castShadow?o.geometry:null,vp)
   }
  }}}
  const corte=solGradual(T,renderer,scene,sun)
  scene.add(sector)
  for(const tarde of [false,true])for(const x of [405,480,553]){
   sector.rotation.y=x===480?.013:0
   scene.updateMatrixWorld()
   sun.target.position.set(x,5,1090)
   sun.position.copy(sun.target.position).add(tarde?new T.Vector3(15,56,-102):new T.Vector3(-56,83,42))
   sun.target.updateMatrixWorld();sun.updateMatrixWorld()
   const dibujar=()=>corte.dibujar(()=>renderer.shadowMap.render([sun],scene,camera))
   comprobar=false;dibujar();corte.preparar(1000);comprobar=true;dibujar()
   for(const [o,g] of lista){assert.equal(o.geometry,g);assert.ok(o.castShadow)}
  }
  assert.ok(omitidos>100000)
  scene.remove(sector)
  assert.equal(corte.datos.bytesIndices,0)
 }finally{await limpiar()}
})
