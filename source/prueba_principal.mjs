// node source/prueba_principal.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {principal} from '../dist/principal.js'

const nodos=new Map()
function nodo(id){
 if(!nodos.has(id))nodos.set(id,{
  classList:{add(){},remove(){}},focus(){},querySelectorAll:()=>[],addEventListener(){}
 })
 return nodos.get(id)
}
globalThis.document={querySelector:nodo}
globalThis.window=new EventTarget()
for(const cam3 of [false,true])for(const quieto of [false,true])for(const aspecto of [1.65,.52]){
 globalThis.matchMedia=()=>({matches:quieto})
 const camera=new T.PerspectiveCamera(57,aspecto,.08,400)
 const p=Object.freeze({x:-5,z:-130,a:0})
 const jugador={cam3,estado:{a:0,y:.3}}
 let entradas=0
 const menu=principal({T,panel:nodo('#loading'),datos:'Bogotá',entrar(){entradas++},p,camera,jugador,
  blocked:(x,z)=>z>p.z+1.75,calleCercana:x=>[Math.abs(x)-3.5]})
 const destino=new T.Vector3(p.x,cam3?2.3:1.88,p.z+(cam3?3:0))
 const giro=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.08)
 function paso(){
  camera.position.copy(destino);camera.quaternion.copy(giro)
  const pose=menu.plano(1/60)
  assert.ok(camera.position.toArray().every(Number.isFinite))
  assert.ok(camera.quaternion.toArray().every(Number.isFinite))
  return pose
 }
 assert.equal(paso().visible,true)
 camera.updateMatrixWorld()
 const cara=new T.Vector3(p.x,1.89,p.z).project(camera)
 assert.ok(Math.abs(cara.x)<.95&&Math.abs(cara.y)<.98)
 assert.equal(menu.listo,false)
 nodo('#seguirInicio').onclick()
 let cuadros=0
 while(!menu.listo&&cuadros<160){paso();cuadros++}
 assert.ok(menu.listo)
 assert.ok(quieto?cuadros===1:cuadros>=140&&cuadros<=143)
 assert.ok(destino.equals(camera.position)&&giro.equals(camera.quaternion))
 assert.equal(entradas,0)
 menu.finalizar()
 assert.equal(entradas,1)
}
console.log('Menú 3D y transición en ambas cámaras, escritorio, móvil y movimiento reducido.')
