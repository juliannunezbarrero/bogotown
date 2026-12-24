import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {planos} from '../dist/planos.js'

const camera=new T.PerspectiveCamera(65,1.5,.05,500)
const canvas={width:1200,height:800}
const vidrio=new T.MeshBasicMaterial({side:T.DoubleSide})
vidrio.userData.espejo=true
const escena=new T.Group()
camera.position.set(0,2,5)
camera.updateMatrixWorld()
function fachada(x,z){
 const m=new T.Mesh(new T.PlaneGeometry(5,6,6,8),vidrio)
 m.position.set(x,3,z)
 escena.add(m);m.updateMatrixWorld()
 return m
}
const frente=fachada(0,0)
let cuentas=0
class Vista extends T.Frustum{
 intersectsBox(caja){cuentas++;return super.intersectsBox(caja)}
}
const selector=planos({...T,Frustum:Vista},camera,canvas)
selector.agregar(frente,new T.Box3().setFromObject(frente))
let t=0
const paso=()=>selector.elegir(t+=16)
const peso=paso().peso
assert.ok(paso().peso>peso)
assert.equal(cuentas,1)
for(let i=0;i<12;i++)paso()
assert.equal(cuentas,1)
for(const cambiar of [
 ()=>{camera.position.x+=.00001},
 ()=>{camera.rotation.y+=.001},
 ()=>{camera.zoom=1.2;camera.updateProjectionMatrix()},
 ()=>{canvas.width++},
 ()=>{canvas.height++}
]){
 cambiar();camera.updateMatrixWorld()
 const n=cuentas
 paso();paso()
 assert.equal(cuentas,n+1)
}
for(const objeto of [frente,escena]){
 objeto.visible=false
 for(let i=0;i<10;i++)paso()
 assert.equal(paso(),null)
 objeto.visible=true
 assert.ok(paso())
}
const cerca=fachada(0,2)
selector.agregar(cerca,new T.Box3().setFromObject(cerca))
for(let i=0;i<20;i++)paso()
assert.ok(Math.abs(paso().constante+2)<1e-6)
selector.quitar(cerca)
for(let i=0;i<20;i++)paso()
assert.ok(Math.abs(paso().constante)<1e-6)
selector.quitar(frente)
for(let i=0;i<20;i++)paso()
assert.equal(paso(),null)
