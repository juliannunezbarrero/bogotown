import assert from 'node:assert/strict'
import {obras} from '../dist/obrasDatos.js'
import {dibujarObrasMetro} from '../dist/metroObras.js'
import {dibujarObras,obstaculosObras,obrasEnSector,arbolesSinObras} from '../dist/obras.js'

const key=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const dentro=(o,x,z,m=0)=>Math.abs((x-o.x)*o.c+(z-o.z)*o.s)<=o.largo*.5+m&&
 Math.abs((z-o.z)*o.c-(x-o.x)*o.s)<=o.ancho*.5+m
const ids=new Set(obras.map(o=>key(o.x,o.z)))
const materiales=new Set(['solid','steel','cement','glass','paint'])
assert.ok(obras.some(o=>o.id===1357111931))
assert.ok(obras.some(o=>o.tipo==='redes'))
let total=0
for(const id of ids){
 const lista=obrasEnSector(id),rings=obstaculosObras(id,r=>r)
 total+=lista.length
 assert.equal(rings.length,lista.length)
 for(const [i,o] of lista.entries()){
  assert.ok(o.largo>=6&&o.ancho>=2&&Number.isFinite(o.a+o.x+o.z))
  assert.equal(key(o.x,o.z),id)
  for(const [u,v] of rings[i]){
   const x=u*.99+o.x*.01,z=v*.99+o.z*.01
   assert.equal(arbolesSinObras(key(x,z),[[x,z]]).length,0)
  }
 }
 for(const n of [0,1,2]){
  const dibujadas=new Set()
  // Lo de los lotes del metro se dibuja primero y lo revisa prueba_metroLotes.mjs.
  let delMetro=0;const alt=(x,z)=>x*.11+z*.07
  for(const _ of dibujarObrasMetro({face(){delMetro++}},id,n,alt)){}
  const b={face(m,p,c){
   assert.ok(materiales.has(m))
   assert.ok(typeof c==='string'||Number.isFinite(c))
   if(delMetro-->0)return
   const o=lista.find(q=>p.every(([x,y,z])=>Number.isFinite(x+y+z)&&dentro(q,x,z,.01)))
   assert.ok(o,JSON.stringify({id,n,p}))
   dibujadas.add(o)
  }}
  for(const _ of dibujarObras(b,id,n,alt)){}
  assert.equal(dibujadas.size,lista.length)
 }
}
assert.equal(total,obras.length)
for(let z=535;z<827;z++){
 const x=97.4+(z-531)*.0232
 for(const d of [-2.2,.7])assert.ok(!obras.some(o=>dentro(o,x+d,z,1.1)))
}
console.log({frentes:total,sectores:ids.size})
