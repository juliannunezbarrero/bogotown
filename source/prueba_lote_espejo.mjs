// node source/prueba_lote_espejo.mjs
// Comparar con celdas independientes sin WEBGL_multi_draw. Cada triángulo
// supera ambos umbrales de área, y se aplica el radio móvil de 58 m a mano.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'

const mundo=new T.Scene(),grupo=new T.Group(),cam=new T.PerspectiveCamera()
const mats=Object.fromEntries(['oak','ash','brick','road','paving'].map(k=>[k,new T.MeshBasicMaterial()]))
mundo.add(grupo)
// Una capa supera 65535 vértices. Ambas tienen colas de longitud irregular.
for(const [material,n] of [[mats.brick,29],[mats.paving,9]]){
 const g=new T.PlaneGeometry(28,23,n,n)
 if(material===mats.paving)g.rotateX(-Math.PI/2)
 g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.75),3))
 for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
  const m=new T.Mesh(g,material)
  m.position.set(36*x,material===mats.paving?.05:12,36*z)
  m.rotation.y=.03*(x+z)
  grupo.add(m)
 }
}
mundo.updateMatrixWorld()
const base=new T.Scene(),movil=new T.Scene()
const original=entorno(T,mundo,base,cam,mats,planos(T,cam),false,false)
const actual=entorno(T,mundo,movil,cam,mats,planos(T,cam),true,false)
original(0);actual(0)
assert.equal(movil.children.length,2)
const capas=movil.children.map(malla=>{
 let nv=0,ni=0
 const piezas=base.children.filter(o=>o.layers.test(malla.layers)).map(({geometry:g})=>{
  const c={g,offset:nv,tramos:[]}
  nv+=g.attributes.position.count;ni+=g.index.count
  const v=new T.Vector3()
  for(let a=0;a<g.index.count;a+=288){
   const b=Math.min(a+288,g.index.count),caja=new T.Box3()
   for(let j=a;j<b;j++)caja.expandByPoint(v.fromBufferAttribute(g.attributes.position,g.index.getX(j)))
   c.tramos.push({a,b,caja:caja.expandByScalar(.035)})
  }
  return c
 })
 const Tipo=malla.layers.isEnabled(1)?Uint16Array:Uint32Array
 assert.equal(nv>=65535,Tipo===Uint32Array)
 const datos=new Float32Array(nv*11)
 for(const {g,offset} of piezas)datos.set(g.attributes.position.data.array,offset*11)
 return {piezas,malla,datos,esperado:new Tipo(ni),verificadas:new Set()}
})
const cubo=new T.CubeCamera(.16,17000,new T.WebGLCubeRenderTarget(128))
cubo.coordinateSystem=T.WebGLCoordinateSystem
cubo.updateCoordinateSystem()
const vidrio=new T.PerspectiveCamera(83,.46,.085,17000)
const frustum=new T.Frustum(),pv=new T.Matrix4()
let vistas=0,dibujos=0,previos=0,enviados=0,originales=0,liberadas=0,creadas=0
for(let paso=0;paso<60;paso++){
 const a=paso*.171
 cam.position.set(130*Math.sin(a),2+15*Math.sin(2*a),121*Math.cos(a))
 grupo.visible=paso%17!==5
 actual(paso%2)
 cubo.position.copy(cam.position);cubo.updateMatrixWorld()
 vidrio.position.copy(cam.position);vidrio.position.x-=21
 vidrio.rotation.set(.41*Math.sin(a),a,0,'YXZ')
 vidrio.aspect=paso%2?.46:2.17;vidrio.updateProjectionMatrix();vidrio.updateMatrixWorld()
 for(const lente of [...cubo.children,vidrio,vidrio]){
  if(lente===vidrio)vidrio.layers.toggle(1)
  else lente.layers.enable(1)
  vistas++
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
  movil.onBeforeRender({},movil,lente)
  for(const {piezas,malla,datos,esperado,verificadas} of capas){
   let fin=0
   if(grupo.visible&&lente.layers.test(malla.layers))for(const {g,offset,tramos} of piezas){
    const s=g.boundingSphere
    if(cam.position.distanceTo(s.center)>=58+s.radius||!frustum.intersectsSphere(s))continue
    previos++;originales+=g.index.count/3
    for(const {a,b,caja} of tramos){
     if(!frustum.intersectsBox(caja))continue
     for(let j=a;j<b;j++)esperado[fin++]=g.index.array[j]+offset
    }
   }
   assert.equal(malla.visible,fin>0)
   if(!fin)continue
   const g=malla.geometry
   if(!verificadas.has(g)){
    verificadas.add(g)
    assert.deepEqual(g.attributes.position.data.array,datos)
    creadas++;g.addEventListener('dispose',()=>liberadas++)
   }
   assert.deepEqual(g.drawRange,{start:0,count:fin})
   assert.deepEqual(g.index.array.subarray(0,fin),esperado.subarray(0,fin))
   enviados+=fin/3;dibujos++
  }
 }
}
assert.ok(dibujos>0&&dibujos<previos)
assert.ok(enviados>0&&enviados<originales)
// Three r178 reutiliza el objeto del evento. Retirar una secundaria
// desde la primera baja no debe borrar el hijo para el segundo observador.
let bajas=0
mundo.addEventListener('childremoved',e=>{
 assert.equal(e.child===grupo,true,'la baja anidada perdió el grupo original')
 bajas++
})
mundo.remove(grupo)
assert.equal(bajas,1)
assert.equal(base.children.length,0)
assert.equal(movil.children.length,0)
assert.equal(liberadas,creadas)
mundo.add(grupo)
grupo.visible=true
// La copia de un grupo se prepara por turnos, al menos un paso por cuadro
// aunque el reloj no deje margen: avanzar hasta que esté lista, con tope alto.
for(let i=0;i<5000&&movil.children.length<2;i++){actual(1);original(1)}
assert.equal(movil.children.length,2)
mundo.remove(grupo)
assert.equal(bajas,2)
assert.equal(base.children.length,0)
assert.equal(movil.children.length,0)
original.dispose();actual.dispose()
console.log({vistas,previos,dibujos,originales,enviados,creadas,liberadas})

// Una copia puede retirarse antes de su primera vista, incluso antes de
// publicar el sector. La cola de GPU se libera por dispose de su geometría.
for(const multiple of [false,true]){
 for(const salida of ['cancelar','retirar','cerrar']){
  const scene=new T.Scene(),destino=new T.Scene(),pendientes=new Set()
  const vista=entorno(T,scene,destino,cam,mats,planos(T,cam),false,multiple)
  scene.userData.encolarSubida=(_,g)=>{
   pendientes.add(g)
   g.addEventListener('dispose',()=>pendientes.delete(g))
  }
  const preparar=scene.userData.prepararEspejo
  for(const _ of preparar(grupo,new T.Vector3())){}
  assert.ok(pendientes.size>0,'debe haber geometrías preparadas')
  if(salida==='cancelar')preparar.cancelar(grupo)
  else if(salida==='retirar'){scene.add(grupo);scene.remove(grupo)}
  else vista.dispose()
  assert.equal(pendientes.size,0,salida+' dejó recursos pendientes')
  if(salida!=='cerrar')vista.dispose()
 }
}
