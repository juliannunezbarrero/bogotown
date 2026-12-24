import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {autoSur} from '../dist/autoSur.js'

const bytes=await readFile(new URL('../dist/ciudad/-4_-1.bin',import.meta.url))
const ciudad=JSON.parse(gunzipSync(bytes))
const huella=ciudad[1].find(([id])=>id===748633953)
assert.ok(huella,'Compensar debe existir en la manzana -4_-1')
const ring=huella[3].map(([x,z])=>[x/10,z/10])
const emitted=[]
const b={face:(material,vertices,color,uv)=>emitted.push({material,vertices,color,uv})}
const mats={}

assert.equal(autoSur({},mats,b,748633953,2,ring),true)
assert.ok(emitted.length>100,'debe emitir la fachada y la reja')
assert.ok(emitted.every(({vertices})=>vertices.every(([x,y,z])=>
 Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z))))
assert.ok(emitted.some(({material})=>material==='rotuloAutoSur'))

const antes=emitted.length
assert.equal(autoSur({},mats,b,919333963,2,ring),false)
assert.equal(emitted.length,antes,'un ID ajeno no debe añadir geometría')
assert.equal(autoSur({},mats,b,748633953,2,[[0,0],[1,1],[2,2]]),false)
console.log('Compensar: huella, rótulo, geometría finita y salida para IDs ajenos')
