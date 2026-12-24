// node source/prueba_alcance_espejos.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
import {sereno} from '../dist/luzDelDia.js'
// Aquí se comprueba el selector de espejos completo, también de lejos.
sereno.value=[1e6,2e6,0,1]

// Turnos sin reloj: cada cuadro de la prueba completa el trabajo pendiente,
// como un cuadro con margen. Lo que se comprueba aquí es el registro y el
// alcance, no el reparto por turnos (eso lo cubre prueba_lote_espejo).
performance.now=()=>0
const mats=Object.fromEntries(['oak','ash','brick','road','paving','glass'].map(k=>[k,new T.MeshBasicMaterial()]))
mats.glass.userData.espejo=true
const frente=new T.Vector3(0,0,1)
function lamina(x,z,tamano=1,mat=mats.brick){
 const g=new T.PlaneGeometry(tamano,tamano)
 g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(12).fill(.5),3))
 const o=new T.Mesh(g,mat)
 o.position.set(x,0,z)
 return o
}

for(const movil of [false,true])for(const multiple of [false,true]){
 const escena=new T.Scene(),copia=new T.Scene(),cam=new T.PerspectiveCamera(71,1.6,.085,17000)
 const selector=planos(T,cam),registradas=new Set()
 const cerca=movil?58:86,radio=movil?100:135,d=radio-5
 let altas=0,tiempo=1000
 const barrio=entorno(T,escena,copia,cam,mats,{
  agregar(m,caja){
   assert.ok(!registradas.has(m),'Extracción duplicada')
   assert.deepEqual(caja,new T.Box3().setFromObject(m))
   registradas.add(m);altas++
   selector.agregar(m,caja)
  },
  quitar(m){
   assert.ok(registradas.delete(m),'Baja duplicada')
   selector.quitar(m)
  }
 },movil,multiple)
 function cuadro(){
  escena.updateMatrixWorld()
  cam.updateMatrixWorld()
  barrio(0)
 }
 function elegir(){
  let pared
  for(let i=0;i<16;i++)pared=selector.elegir(tiempo+=25)
  return pared
 }
 // El sector queda fuera del cubo. Su vidrio debe poder ganar la selección
 // antes de tener una copia y tras pasar del primer espejo al segundo.
 const sector=new T.Group(),cristal=lamina(0,0,16,mats.glass)
 sector.position.z=-d;sector.add(cristal);escena.add(sector)
 sector.visible=false;cuadro()
 assert.equal(elegir(),null)
 sector.visible=true;cuadro()
 assert.equal(copia.children.length,0)
 assert.equal(elegir()?.constante,d)
 barrio.excluirVidrio(frente,d,radio)
 assert.equal(copia.children.length,1)
 const malla=copia.children[0]
 assert.ok(malla.visible)
 barrio.excluirVidrio(frente,12,cerca)
 assert.ok(!malla.visible)
 barrio.excluirVidrio(frente,d,radio)
 assert.ok(malla.visible)
 barrio.excluirVidrio(null)
 assert.ok(!malla.visible)
 cuadro()
 assert.ok(!malla.visible)
 assert.equal(elegir()?.constante,d)
 cam.position.z=-d+20;cuadro()
 assert.equal(copia.children[0],malla)
 assert.ok(malla.visible)
 cam.position.z=620;cuadro()
 assert.equal(copia.children.length,0)
 assert.equal(altas,1)
 assert.equal(elegir()?.constante,d)
 escena.remove(sector)
 assert.equal(registradas.size,0)
 assert.equal(elegir(),null)
 // El alcance de los candidatos llega hasta donde la ciudad ya cargó un
 // vidrio visible. Ni siquiera el espejo ampliado necesita copiar esta torre.
 cam.position.z=0
 sector.position.z=-380
 escena.add(sector);cuadro()
 assert.equal(elegir()?.constante,380)
 barrio.excluirVidrio(frente,380,radio)
 assert.equal(copia.children.length,0)
 barrio.excluirVidrio(null)
 escena.remove(sector)
 assert.equal(registradas.size,0)
 assert.equal(elegir(),null)
 // Una alta y baja anterior al primer cuadro nunca se registra. La misma
 // malla recolocada en la escena raíz debe conservar su nueva transformación.
 escena.add(sector);escena.remove(sector);cuadro()
 assert.equal(altas,2)
 sector.remove(cristal);cristal.position.z=-18
 escena.add(cristal);cuadro()
 assert.equal(elegir()?.constante,18)
 escena.remove(cristal)
 assert.equal(copia.children.length,0)
 assert.equal(registradas.size,0)
 assert.equal(elegir(),null)

 // Varias celdas en un mismo sector. Una hoja por celda, en un frustum
 // común. Cubrir índices móviles, lotes multi_draw y mallas independientes.
 const puntos=[[0,-6],[0,-36],[0,-72],[0,-98],[-36,-119],[0,-143],[0,-175]]
 const grupo=new T.Group()
 for(const [x,z] of puntos)grupo.add(lamina(x,z))
 escena.add(grupo);cuadro()
 function verificar(r){
  copia.onBeforeRender({},copia,cam)
  let hojas=0
  for(const m of copia.children)if(m.visible){
   if(m.isBatchedMesh){
    for(const {id} of m.userData.celdas)if(m.getVisibleAt(id))hojas++
   }else hojas+=Math.min(m.geometry.drawRange.count,m.geometry.index.count)/6
  }
  const esperadas=puntos.filter(([x,z])=>Math.hypot(x,z)<r+Math.SQRT1_2).length
  assert.equal(hojas,esperadas,JSON.stringify({movil,multiple,r,hojas,esperadas}))
 }
 for(let i=0;i<3;i++){
  verificar(cerca)
  barrio.excluirVidrio(frente,d,radio);verificar(radio)
  barrio.excluirVidrio(frente,d,cerca+16);verificar(cerca+16)
  barrio.excluirVidrio(null);verificar(cerca)
  cuadro()
 }
 escena.remove(grupo)
 escena.add(cristal);cuadro()
 barrio.dispose()
 assert.equal(registradas.size,0)
 assert.equal(copia.children.length,0)
}
console.log('Registro de vidrio, dos radios por cuadro y restauración del cubo comprobados en cuatro perfiles.')
