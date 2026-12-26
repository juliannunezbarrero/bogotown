// node source/prueba_esquinas_unidas.mjs
// Unir las esquinas repetidas de una cuadra no cambia ni un dato de lo que lee cada triángulo, ni su orden, y ahorra vértices.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
const render=await readFile(new URL('../dist/render.js',import.meta.url),'utf8')
const real=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting'))
const suelta=real.replace('yield* Batch.unir(o)',';')
assert.notEqual(suelta,real,'Batch ya no une esquinas')
const nueva=await preparar(false,real),vieja=await preparar(false,suelta)
try{
 let antes=0,ahora=0
 for(const [id,n] of [['0_0',2],['3_2',2],['2_0',1],['3_2',0]]){
  const A=await vieja.construirSector(id,n),B=await nueva.construirSector(id,n)
  assert.equal(A.children.length,B.children.length)
  A.children.forEach((a,k)=>{
   const b=B.children[k];if(!a.isMesh||a.isInstancedMesh)return
   const g=a.geometry,h=b.geometry,I=g.index?.array,J=h.index?.array
   antes+=g.attributes.position.count;ahora+=h.attributes.position.count
   if(!I){assert.ok(!J);return}
   assert.equal(I.length,J.length);assert.deepEqual(g.index.detallesFoto,h.index.detallesFoto)
   assert.deepEqual(Object.keys(g.attributes),Object.keys(h.attributes))
   for(const q in g.attributes){
    const u=g.attributes[q],v=h.attributes[q],U=(u.data??u).array,W=(v.data??v).array,s=u.data?.stride??u.itemSize
    assert.equal(U.constructor,W.constructor);assert.equal(s,v.data?.stride??v.itemSize)
    let distintos=0
    for(let i=0;i<I.length;i++)for(let e=0;e<s;e++)if(U[I[i]*s+e]!==W[J[i]*s+e])distintos++
    assert.equal(distintos,0,`${id}/${n} malla ${k} ${q}`)
   }
  })
 }
 assert.ok(ahora<antes*.95,`${ahora} de ${antes} vértices`)
 console.log(`Mismos triángulos con ${ahora} vértices en vez de ${antes} (${(100*ahora/antes).toFixed(1)} %)`)
}finally{await nueva.limpiar();await vieja.limpiar()}
