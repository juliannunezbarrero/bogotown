// Las variantes finales deben pasar por el precalentamiento antes de asentar
// la primera malla. La corrección del terreno sigue usando el material base.
import assert from 'node:assert/strict'
import {recorteDesniveles} from '../dist/desniveles.js'
import {recortarVirrey} from '../dist/virrey.js'
import {recortarSueloTM} from '../dist/carrilTM.js'
import {preparar} from './prueba_carga.mjs'
const {T,scene,mats,construirSector,limpiar}=await preparar(false)
try{
 // La raíz queda inmóvil tras montarse. Una nueva pose o cambiar los
 // hijos debe reactivar la propagación de matrices.
 const sector=await construirSector('2_0',1)
 scene.matrixAutoUpdate=false
 scene.add(sector);scene.updateMatrixWorld()
 const hijo=sector.children[0],origen=hijo.matrixWorld.clone()
 let visitas=0
 const anterior=hijo.updateMatrixWorld
 hijo.updateMatrixWorld=function(f){visitas++;anterior.call(this,f)}
 scene.updateMatrixWorld()
 assert.equal(visitas,0)
 scene.updateMatrixWorld(true)
 assert.equal(visitas,1)
 sector.position.x=24;sector.updateMatrix()
 scene.updateMatrixWorld()
 assert.equal(hijo.matrixWorld.elements[12],origen.elements[12]+24)
 const movil=new T.Group()
 sector.add(movil);movil.position.y=6
 scene.updateMatrixWorld()
 assert.equal(movil.matrixWorld.elements[13],6)
 scene.remove(sector)
 const via=recorteDesniveles(T,mats),ronda=recortarVirrey(T,mats),bus=recortarSueloTM(T,mats)
 function cortar(g,i,j){
  const aplicar=via(g,i,j)
  bus(g,i,j);ronda(g,i,j)
  aplicar?.()
 }
 for(const [id,n] of [['3_2',1],['5_2',0],['5_2',1],['3_2',2]]){
  let anticipados
  const g=await construirSector(id,n,null,lote=>{
   assert.ok(!lote.parent)
   assert.ok(lote.children.some(o=>!o.geometry.boundingSphere))
   anticipados=lote.children.map(o=>o.material)
  },cortar)
  const final=g.children.map(o=>o.material)
  const variantes=final.filter(m=>!Object.values(mats).includes(m))
  assert.ok(variantes.length)
  final.forEach((m,i)=>assert.equal(anticipados[i]===m,true,'Variante tardía en '+id))
  const base=await construirSector(id,n)
  assert.equal(base.children.length,g.children.length)
  for(const [i,o] of g.children.entries()){
   const original=base.children[i]
   assert.equal(o.castShadow,original.castShadow)
   assert.equal(o.receiveShadow,original.receiveShadow)
   assert.deepEqual(o.geometry.attributes.normal.array,original.geometry.attributes.normal.array)
  }
  console.log(id,n,variantes.length,'variantes de material anticipadas')
  g.userData.liberarCorteTM?.()
 }
}finally{await limpiar()}
