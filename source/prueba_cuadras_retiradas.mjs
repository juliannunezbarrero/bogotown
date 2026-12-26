// node source/prueba_cuadras_retiradas.mjs [x,z …]
// Al retirar una cuadra se devuelven ya los arreglos que armó su Batch, sin esperar al recolector. Lo que comparte con otras
// queda intacto, y al volver la cuadra sale idéntica.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const {T,scene,cargar,limpiar}=await preparar(false)
const {sectores}=await cargar('ciudad'),{Batch}=await cargar('render')
const raf=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=cb=>setTimeout(cb,1)
const lugares=process.argv.length>2?process.argv.slice(2).map(p=>p.split(',').map(Number)):[[1103,20]]
const LEJOS=[-3000,-6000]
const fuentes=o=>[o.geometry.index,...Object.values(o.geometry.attributes)].filter(Boolean).map(a=>a.isInterleavedBufferAttribute?a.data:a)
const huella=g=>g.children.filter(o=>o.isMesh).map(o=>fuentes(o).map(f=>f.array.slice()))
try{
 const ciudad=sectores(null,null,()=>{});ciudad.alcanceInicial=200
 for(const [x,z] of lugares){
  await ciudad.centrar(x,z)
  const [id,{g,n}]=[...ciudad.activos].find(([,q])=>q.n===2),antes=huella(g),propios=new Set(),ajenos=new Set()
  for(const o of g.children)if(o.isMesh)for(const f of fuentes(o))if(f.array.byteLength>=16384)(Batch.grupoDe.get(o)===g?propios:ajenos).add(f.array)
  for(const a of ajenos)propios.delete(a)
  assert.ok(propios.size>20)
  let peso=0;for(const a of propios)peso+=a.byteLength
  await ciudad.centrar(...LEJOS)
  assert.ok(!ciudad.activos.has(id)&&!g.parent,'la cuadra se retira')
  for(const a of propios)assert.equal(a.buffer.byteLength,0,'quedó un arreglo de la cuadra retirada')
  for(const a of ajenos)assert.ok(a.buffer.byteLength,'se devolvió un arreglo compartido')
  scene.traverse(o=>{if(o.isMesh)for(const f of fuentes(o))assert.ok(!f.array.buffer.detached,'una malla a la vista quedó sin datos')})
  await ciudad.centrar(x,z)
  const q=ciudad.activos.get(id);assert.equal(q.n,n);assert.notEqual(q.g,g)
  assert.deepEqual(huella(q.g),antes,'al volver la cuadra no es la misma')
  console.log('Cuadra',id,'retirada:',propios.size,'arreglos y',Math.round(peso/104857.6)/10,'MiB devueltos en el acto;',ajenos.size,'compartidos intactos')
 }
}finally{
 if(raf)globalThis.requestAnimationFrame=raf;else delete globalThis.requestAnimationFrame
 await limpiar()
}
process.exit(0)
