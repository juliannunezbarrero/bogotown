// node source/prueba_frentesAuto.mjs
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {inventarioAuto,frenteAuto,fichaAuto} from '../dist/frentesAuto.js'

const dist=new URL('../dist/',import.meta.url)
const ids=new Set(inventarioAuto.map(([id])=>id))
assert.equal(ids.size,inventarioAuto.length)
assert.equal(fichaAuto(-1),undefined)
const celdas=new Set(),tipos=new Set()
const faltan=new Set(ids)
const vistos=new Set()
const fuentes={edificios:readFileSync(new URL('edificios.js',dist),'utf8').replace(
 'if(enAutopista)frenteAuto(', 'if(enAutopista)globalThis.registrarAuto(id);if(enAutopista)frenteAuto(')}
globalThis.registrarAuto=id=>vistos.add(id)
const {mats,construirSector,limpiar}=await preparar(true,null,fuentes)
let caras=0,fachadas=0
try{
 for(const f of readdirSync(new URL('ciudad/',dist))){
  if(!/^-[2-8]_-?\d+\.bin$/.test(f))continue
  const [,lotes]=JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+f,dist))))
  for(const [id,n,uso,r] of lotes){
   if(!ids.has(id))continue
   assert(faltan.delete(id),'predio duplicado '+id)
   celdas.add(f.slice(0,-4))
   const ficha=fichaAuto(id)
   tipos.add(ficha.tipo)
   for(const i of ficha.caras){
    const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],l=Math.hypot(X-x,Z-z)
    assert(l>=13,id+' arista demasiado corta')
    fachadas++
    for(const nivel of [1,2]){
     const antes=caras
     const b={face(m,p,c){
      assert(mats[m]?.isMaterial&&Number.isInteger(c),m)
      assert(p.flat().every(Number.isFinite))
      caras++
     }}
     const paso=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21][uso]
     frenteAuto(b,nivel,ficha.tipo,x/10,z/10,(X-x)/l,(Z-z)/l,l/10,n,paso,n*paso+.43)
     assert(caras>antes)
    }
   }
  }
 }
 assert.equal(faltan.size,0,Array.from(faltan).join(','))
 for(const s of celdas){
  const g=await construirSector(s,2)
  for(const o of g.children){
   assert(Number.isFinite(o.geometry.boundingSphere.radius),s)
   o.geometry.dispose()
  }
 }
 console.log({predios:ids.size,fachadas,tipos:tipos.size,sectores:celdas.size,aplicados:vistos.size})
 console.log('Resueltos por otras fichas',Array.from(ids).filter(id=>!vistos.has(id)).join(','))
 assert(vistos.size>180)
}finally{
 delete globalThis.registrarAuto
 await limpiar()
}
