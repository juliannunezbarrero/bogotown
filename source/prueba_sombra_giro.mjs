// El suelo sigue el desplazamiento del jugador, pero no gira al cambiar de rumbo.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {propio} from '../dist/propio.js'
import {sombras} from '../dist/sombras.js'

const cam=new T.PerspectiveCamera(60,1.5,.1,100),actor=new T.Group()
actor.position.z=-6
const caja=propio(cam),u=caja.uniforms
const iguales=(a,b)=>a.elements.every((x,i)=>Math.abs(x-b.elements[i])<1e-10)
const estado={valido:true,anterior:cam.projectionMatrix}
function paso(){
 actor.updateMatrixWorld()
 caja.preparar(estado)
}
caja.fijar(actor,.62,.9,.62,1,0,true)
paso()
actor.rotation.y=Math.PI/2
paso()
assert.ok(iguales(u.anteriorHalo.value,estado.anterior))
assert.ok(!iguales(u.anteriorPropio.value,u.anteriorHalo.value))
assert.equal(u.marchaPropio.value,0)
actor.position.x=1
paso()
assert.ok(iguales(u.anteriorHalo.value,estado.anterior.clone().multiply(new T.Matrix4().makeTranslation(-1,0,0))))
assert.equal(u.marchaPropio.value,1)
// En un carro sí rota el área. Al pasar a la vista de capó se descarta.
caja.fijar(actor,1,.77,2,.74)
actor.rotation.y=0
paso()
assert.ok(iguales(u.anteriorHalo.value,u.anteriorPropio.value))
caja.fijar(null)
paso()
assert.ok(u.marcoPropio.value.x>u.marcoPropio.value.z)

let escena
const render={domElement:new EventTarget(),shadowMap:{},getRenderTarget(){},setRenderTarget(){},render(s){escena=s}}
const sol=sombras(T,render,cam,new T.DirectionalLight(),true)
const cuerpo=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial()),equipo=cuerpo.clone()
actor.add(cuerpo,equipo,new T.Mesh(cuerpo.geometry,new T.MeshBasicMaterial({transparent:true})))
sol.figura(actor,true)
function cuadro(){
 actor.updateMatrixWorld()
 sol.preparar()
 sol.figurar()
 sol.dibujar()
 return escena.children.filter(m=>m.visible)
}
assert.equal(cuadro().length,2)
equipo.visible=false
assert.equal(cuadro().length,1)
assert.equal(cuadro()[0].matrixWorld,cuerpo.matrixWorld)
actor.visible=false
assert.equal(cuadro().length,0)
actor.visible=true
actor.position.z=-30
assert.equal(cuadro().length,0)
sol.figura(actor,false)
assert.equal(escena.children.length,0)
