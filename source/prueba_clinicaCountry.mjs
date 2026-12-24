import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {clinicaCountry} from '../dist/clinicaCountry.js'

const bytes=await readFile(new URL('../dist/ciudad/0_4.bin',import.meta.url))
const sector=JSON.parse(gunzipSync(bytes))
const huellas=new Map(sector[1].map(([id,, ,ring])=>[id,ring.map(([x,z])=>[x/10,z/10])]))
const ids=[212828041,1456615825,1953921418]
assert.ok(ids.every(id=>huellas.has(id)),'faltan huellas del módulo en 0_4')

globalThis.document={createElement(){
 const context={fillStyle:'',font:'',textBaseline:'',fillRect(){},fillText(){}}
 return {width:0,height:0,getContext:()=>context}
}}

const conteo=new Map(),mats={}
const b={
 face(mat,points,color,uv){
  assert.ok(['solid','cement','brick','glass','steel','rotuloCountry'].includes(mat),mat)
  assert.ok(points.length===3||points.length===4)
  assert.ok(points.flat().every(Number.isFinite))
  assert.ok(Number.isFinite(color))
  if(uv)assert.equal(uv.length,8)
  conteo.set(mat,(conteo.get(mat)||0)+1)
 },
 box(mat,color,x,y,z,w,h,d,angle=0){
  assert.ok(['solid','cement','steel'].includes(mat),mat)
  assert.ok([color,x,y,z,w,h,d,angle].every(Number.isFinite))
  assert.ok(w>0&&h>0&&d>0)
  conteo.set(mat,(conteo.get(mat)||0)+12)
 }
}

for(const id of ids){
 const antes=[...conteo.values()].reduce((a,n)=>a+n,0)
 assert.equal(clinicaCountry(T,mats,b,id,2,huellas.get(id)),true,id)
 assert.ok([...conteo.values()].reduce((a,n)=>a+n,0)>antes,id+' sin malla')
}
assert.equal(clinicaCountry(T,mats,b,123456789,2,[[0,0],[1,0],[1,1]]),false)
assert.ok(conteo.get('brick')>0)
assert.ok(conteo.get('glass')>0)
assert.ok(conteo.get('steel')>0)
assert.ok(conteo.get('rotuloCountry')>0)
assert.ok(mats.rotuloCountry?.map,'sin textura de rótulo')
console.log({ids,caras:Object.fromEntries(conteo),rotulo:!!mats.rotuloCountry})
