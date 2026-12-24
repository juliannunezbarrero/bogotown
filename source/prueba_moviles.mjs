// node source/prueba_moviles.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {moviles} from '../dist/moviles.js'

const scene=new T.Scene(),copia=new T.Scene(),camera=new T.PerspectiveCamera()
const previo=new T.WebGLCubeRenderTarget(4),destino=new T.WebGLRenderTarget(2,2)
let rt=previo,cara=4,nivel=1,compilados=0,consultas=0,creados=0,libre=true
const programas=new Map(),properties=new WeakMap()
const gl={SIGNALED:1,getSyncParameter:()=>Number(libre),fenceSync:()=>({}),deleteSync(){},flush(){}}
const renderer={
 properties,getContext:()=>gl,getRenderTarget:()=>rt,getActiveCubeFace:()=>cara,getActiveMipmapLevel:()=>nivel,
 setRenderTarget(d,c=0,n=0){rt=d;cara=c;nivel=n},
 compile(o,cam,sala){
  assert.equal(cam,camera);assert.equal(sala,copia);assert.equal(rt,destino)
  assert.equal(o.layers.mask,4)
  compilados++
  for(const m of [o.material].flat()){
   if(properties.has(m))continue
   const k=m.name
   if(!programas.has(k)){
    creados++
    const p={refs:0,listo:false,isReady(){consultas++;return this.listo}}
    if(k==='sinConsulta')delete p.isReady
    programas.set(k,p)
   }
   const p=programas.get(k)
   p.refs++
   properties.set(m,{programs:new Map([[k,p]])})
   m.addEventListener('dispose',()=>{
    if(!--p.refs)programas.delete(k)
    properties.delete(m)
   })
  }
 }
}
const figuras=new Set()
const sombras={
 figura(o,alta){if(alta)figuras.add(o);else figuras.delete(o)},
 incluir(o,a){
  assert.equal(a.malla.matrixWorld,a.fuente.matrixWorld)
  if(!a.sol)a.sol=a.malla.clone(false)
  o.userData.sombraSol=1
 },
 retirar(o){o.userData.sombraSol=0}
}
const actualizar=moviles(T,scene,copia,{sonda:{sombras}},camera,renderer,destino)
function persona(nombre){
 const o=new T.Group(),m=new T.MeshLambertMaterial()
 m.name=nombre
 o.userData.peaton=true
 o.add(new T.SkinnedMesh(new T.BufferGeometry(),m))
 scene.add(o)
 return o
}
function salir(o){scene.remove(o);o.children[0].material.dispose()}
function cuadro(){
 const antes=compilados,n=consultas
 actualizar()
 assert.ok(compilados-antes<=1&&consultas-n<=1)
 assert.equal(rt,previo);assert.equal(cara,4);assert.equal(nivel,1)
 return copia.children.filter(m=>m.visible).length
}
const a=persona('A'),b=persona('B'),c=persona('A')
assert.equal(cuadro(),0)
for(const o of [a,b,c]){
 assert.equal(o.userData.sombraSol,1)
 assert.equal(o.visible,true)
 assert.equal(o.children[0].layers.mask,1)
}
assert.equal(cuadro(),0)
libre=false
assert.equal(cuadro(),0)
assert.equal(consultas,1)
libre=true
programas.get('B').listo=true
assert.equal(cuadro(),0)
assert.equal(cuadro(),1,'B puede entrar mientras A sigue pendiente')
assert.equal(copia.children[0].matrixWorld,b.children[0].matrixWorld)
programas.get('A').listo=true
assert.equal(cuadro(),3)
a.position.x=30
assert.equal(cuadro(),2);assert.equal(a.userData.sombraSol,0)
a.position.x=2
assert.equal(cuadro(),3)
assert.equal(compilados,3)
for(const o of [a,b,c])salir(o)
assert.equal(cuadro(),0)
assert.equal(programas.get('A').refs,1)
const d=persona('A')
assert.equal(cuadro(),1)
assert.equal(creados,2,'volver a la zona no recompila')
const e=persona('C')
assert.equal(cuadro(),1)
const viejo=programas.get('C')
actualizar.restaurar()
assert.equal(programas.size,0)
viejo.isReady=()=>assert.fail('programa anterior al reinicio')
assert.equal(cuadro(),0)
programas.get('A').listo=true
assert.equal(cuadro(),1)
programas.get('C').listo=true
assert.equal(cuadro(),2)
salir(d);salir(e)
const f=persona('sinConsulta')
assert.equal(cuadro(),1)
// El protagonista no se registra como peatón del reflejo, pero sí proyecta sombra.
const jugador=new T.Group()
jugador.userData.figuraSol=true
scene.add(jugador)
assert.ok(figuras.has(jugador))
scene.remove(jugador)
assert.equal(figuras.size,0)
scene.add(jugador)
actualizar.dispose()
assert.equal(figuras.size,0,'al liberar la escena no deben quedar figuras proyectando sombra')
assert.equal(copia.children.length,0)
assert.equal(programas.size,0)
salir(f)
console.log('Reflejos de peatones, sombras, espera, reutilización, restauración y liberación verificadas.')
