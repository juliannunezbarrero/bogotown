// Ver los perfiles que realmente llegan a la malla de cada arista compartida.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {perfilCorredor} from '../dist/corredores.js'
import {perfilNorte} from '../dist/fachadasNorte.js'
const base=new URL('../dist/',import.meta.url)
const leer=n=>readFileSync(new URL(n,base))
const comunes=new Set(),sectores=new Set(),mismaCara=new Set(),caras=new Map()
for(const nombre of readdirSync(new URL('ciudad/',base))){
 if(!/^-?\d+_-?\d+\.bin$/.test(nombre))continue
 for(const [id] of JSON.parse(gunzipSync(leer('ciudad/'+nombre)))[1]){
  const a=perfilCorredor(id),b=perfilNorte(id)
  if(!a||!b)continue
  comunes.add(id);sectores.add(nombre.slice(0,-4))
  if(a.frente===b.frente)mismaCara.add(id+'.'+a.frente)
 }
}
assert.equal(comunes.size,49)
assert.equal(mismaCara.size,9)
globalThis.observarCara=(id,i,origen)=>{
 if(!comunes.has(id))return
 const clave=id+'.'+i
 assert.ok(!caras.has(clave),'Dos relieves en '+clave)
 caras.set(clave,origen)
}
const edificios=leer('edificios.js').toString()
 .replace('if(personalizado)relieveFrente','if(personalizado)globalThis.observarCara(id,i,4);if(personalizado)relieveFrente')
 .replace('vestirNorte(norte,','globalThis.observarCara(id,i,5);vestirNorte(norte,')
const {construirSector,limpiar}=await preparar(true,null,{edificios})
try{
 for(const sector of sectores){
  const grupo=await construirSector(sector,2)
  grupo.traverse(o=>o.geometry?.dispose())
 }
 for(const clave of mismaCara)assert.ok(caras.has(clave),'Falta '+clave)
 assert.equal(caras.get('307543471.2'),5)
 assert.equal(caras.get('265130075.5'),5)
 assert.equal(caras.get('1854822536.2'),4)
 assert.equal(caras.get('1854822536.0'),5)
 for(const clave of caras.keys())assert.ok(![986306374,1967117248].includes(parseInt(clave)),'Acabado medido sustituido')
 console.log({predios:comunes.size,sectores:sectores.size,coincidencias:mismaCara.size,caras:caras.size})
}finally{delete globalThis.observarCara;await limpiar()}
