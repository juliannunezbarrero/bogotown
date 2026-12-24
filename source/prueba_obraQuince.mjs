// node source/prueba_obraQuince.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {obraQuince} from '../dist/obraQuince.js'

const canvasContext={fillRect(){},beginPath(){},arc(){},stroke(){},fillText(){}}
globalThis.document={createElement(){return {width:0,height:0,getContext(){return canvasContext}}}}
const datos=(sector,id)=>JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/${sector}.bin`,import.meta.url))))[1].find(p=>p[0]===id)
const huella=(sector,id)=>datos(sector,id)[3].map(([x,z])=>[x/10,z/10])
function batch(){const faces=[];return {faces,b:{face(...args){faces.push(args)}}}}

for(const [id,ring] of [[494734870,huella('0_1',494734870)],[525528717,huella('0_-1',525528717)]]){
 const {b,faces}=batch()
 assert.equal(obraQuince(T,{},b,id,2,ring),true,`hito ${id} reconocido`)
 assert.ok(faces.length>20,`geometría detallada para ${id}`)
 assert.ok(faces.every(([m,pts])=>typeof m==='string'||m?.isMaterial),`caras válidas para ${id}`)
}
const {b,faces}=batch()
assert.equal(obraQuince(T,{},b,999999999,2,[[0,0],[5,0],[5,5],[0,5]]),false)
assert.equal(faces.length,0)
console.log('obraQuince: torre, sede CCB y descarte de ID no coincidente')
