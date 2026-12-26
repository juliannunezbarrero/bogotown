// Verificar ambas distribuciones con el cargador y las mallas del juego.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gzipSync,gunzipSync} from 'node:zlib'
import {join} from 'node:path'
const base=new URL('../dist/',import.meta.url)
const modelos=Object.keys(JSON.parse(await readFile(new URL('autos/indice.json',base))))
const original=globalThis.fetch
// La red no comprime los .bin: si uno queda crudo, el jugador baja el doble. Se arregla con source/comprimir.mjs.
const esGzip=d=>d[0]===31&&d[1]===139&&d[2]===8
for(const c of ['','cerca/'])for(const n of (await readdir(new URL('autos/'+c,base))).filter(n=>n.endsWith('.bin')).map(n=>c+n))assert.ok(esGzip(await readFile(new URL('autos/'+n,base))),n+' sin comprimir: node source/comprimir.mjs dist/autos')
try{
 const a=await import('../dist/autosReales.js?original')
 const b=await import('../dist/autosReales.js?comprimido')
 const crudo=d=>esGzip(d)?gunzipSync(d):d
 const leer=async ruta=>new Response(crudo(await readFile(new URL(ruta,base))))
 const compacto=async ruta=>{
  const nombre=new URL(ruta,base)
  if(!nombre.pathname.endsWith('.bin'))return leer(ruta)
  const datos=process.argv[2]?await readFile(join(process.argv[2],nombre.pathname.split('/autos/').pop())):gzipSync(crudo(await readFile(nombre)))
  return new Response(datos)
 }
 globalThis.fetch=leer
 await a.prepararAutos()
 globalThis.fetch=compacto
 await b.prepararAutos()
 for(const k of modelos){
  globalThis.fetch=leer
  await a.prepararModeloAuto(k)
  globalThis.fetch=compacto
  await b.prepararModeloAuto(k)
  for(const detalle of [false,true]){
   const x=a.autoReal(k,detalle).partes,y=b.autoReal(k,detalle).partes
   assert.deepEqual(Object.keys(y),Object.keys(x),k)
   for(const pieza in x){
    assert.deepEqual(y[pieza].index?.array,x[pieza].index?.array,k)
    for(const atributo in x[pieza].attributes)
     assert.deepEqual(y[pieza].attributes[atributo].array,x[pieza].attributes[atributo].array,k)
   }
  }
 }
 console.log(modelos.length,'modelos idénticos de cerca y de lejos')
}finally{globalThis.fetch=original}
