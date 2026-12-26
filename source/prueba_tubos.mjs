// node source/prueba_tubos.mjs
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'

const {T,cargar,limpiar}=await preparar(false)
try{
 const {Batch}=await cargar('render')
 function tubos(m,calleFija){
  const g=new T.Group(),b=new Batch(g,false)
  g.userData.calleFija=calleFija
  b.rod(m,0x867151,[1,0,2],[1,8,2],.3,.14,4,3)
  b.rod(m,0xaacc88,[7,4,3],[6,1,9],.04,.04,7)
  b.rod(m,0x333333,[3,1,4],[3,1,8],.06,0,3)
  return b.finish().children[0].geometry
 }
 for(const m of ['trunk','solid','steel','hilo']){
  const referencia=tubos(m,false).toNonIndexed(),g=tubos(m,true)
  assert.equal(g.attributes.position.count,2*(5+8+4))
  const actual=g.toNonIndexed()
  for(const nombre in referencia.attributes)
   assert.deepEqual(actual.attributes[nombre].array,referencia.attributes[nombre].array,m+' '+nombre)
 }
 // Un filtro puede descartar caras individuales antes de llegar al lote.
 const b=new Batch(new T.Group(),false)
 b.g.userData.calleFija=true
 let caras=0
 b.face=()=>caras++
 b.rod('solid',0,[0,0,0],[0,1,0],.1)
 assert.equal(caras,7)
 // El monte de Monserrate (monserrateMonte.js) presta rod a un objeto que sólo tiene face: con la vía corta reventaba.
 caras=0
 Batch.prototype.rod.apply({face:()=>caras++},['trunk',0,[0,0,0],[0,1,0],.1])
 assert.equal(caras,7)
 // Quien cambia la face de la clase para mirar las caras (auditar_paredes_mundo.mjs) también recibe las de los tubos.
 const propia=Batch.prototype.face,espiado=new Batch(new T.Group(),false)
 espiado.g.userData.calleFija=true;caras=0
 Batch.prototype.face=()=>caras++
 try{espiado.rod('solid',0,[0,0,0],[0,1,0],.1)}finally{Batch.prototype.face=propia}
 assert.equal(caras,7)
}finally{await limpiar()}
