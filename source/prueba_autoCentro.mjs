// node source/prueba_autoCentro.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {autoCentro} from '../dist/autoCentro.js'

const ctx={fillRect(){},fillText(){}}
globalThis.document={createElement(){return {width:0,height:0,getContext(){return ctx}}}}
function huella(sector,id){
 const datos=JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/${sector}.bin`,import.meta.url))))[1]
 const p=datos.find(x=>x[0]===id)
 assert.ok(p,`predio ${id} disponible en ${sector}`)
 return p[3].map(([x,z])=>[x/10,z/10])
}
for(const [id,sector] of [[2051580105,'-4_-4'],[1378524146,'-5_-6'],[15835465,'-5_-7']]){
 const faces=[],mats={},b={face(...args){faces.push(args)}}
 assert.equal(autoCentro(T,mats,b,id,2,huella(sector,id)),true,`hito ${id}`)
 const triangulos=[0,1,2].map(nivel=>{
  let total=0
  autoCentro(T,mats,{face(m,p){total+=p.length-2}},id,nivel,huella(sector,id))
  return total
 })
 console.log({id,triangulos})
 assert(triangulos[0]<triangulos[1]&&triangulos[1]<triangulos[2])
 if(id!==2051580105){
  assert(triangulos[0]<triangulos[2]*.2)
  assert(triangulos[1]<triangulos[2]*.4)
  assert.equal(triangulos[2],id===1378524146?5646:5556)
 }
 assert.ok(faces.length>80,`fachada detallada para ${id}`)
 assert.ok(faces.every(([m,p])=>(typeof m==='string'||m?.isMaterial)&&Array.isArray(p)&&(p.length===3||p.length===4)))
 assert.ok(Object.keys(mats).length>0,`rótulo texturizado ${id}`)
}
const b={face(){throw Error('no debe generar caras')}}
assert.equal(autoCentro(T,{},b,123456789,2,[[0,0],[5,0],[5,5],[0,5]]),false)
console.log('autoCentro: tres hitos y descarte de ID no coincidente')
