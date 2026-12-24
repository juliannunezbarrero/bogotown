// Integridad de la cuadrícula, atlas, viajes y generación de mallas sin GPU.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {paradasUrbanas,sectorUrbano,paginaUrbana} from '../dist/urbana.js'
import {interiorMapa,enMapa} from '../dist/cobertura.js'
import {preparar} from './prueba_carga.mjs'
const raiz=new URL('../dist/ciudad/',import.meta.url)
const datos=async ruta=>JSON.parse(gunzipSync(await readFile(new URL(ruta+'.bin',raiz))))
const celdas=new Set(await readdir(new URL('urbana/',raiz)))
const terreno=new Set(await readdir(new URL('urbana/mdt/',raiz)))
const previas=new Set(await readdir(new URL('mdt/',raiz)))
let nuevas=0,total=0
for(let i=-70;i<=40;i++)for(let j=-70;j<=110;j++){
 const id=i+'_'+j+'.bin'
 assert.equal(sectorUrbano(i,j),celdas.has(id),id)
 if(sectorUrbano(i,j))nuevas++
 if(!enMapa(i*256,j*256-115))continue
 total++
 const a=Math.round(i/3),b=Math.round(j/3),p=a+'_'+b+'.bin'
 assert.ok((paginaUrbana(a,b)?terreno:previas).has(p),p)
}
// 5955 sectores, 32 de las pistas y del cerramiento occidental, 144 del río Bogotá (urbana/ampliar.py)
// 2 de la ladera de Chapinero (delicias/celda.mjs), 22 de Monserrate (monserrate/celdas.mjs), 4 de Guadalupe (guadalupe/celdas.mjs),
// 30 de la vía a La Calera (laCalera/celdas.py), 4 de Jardines de Paz (norteOriental/celda.mjs) y 8 de Guaymaral (guaymaralZona/celdas.py).
assert.equal(nuevas,6228)
const [vias,zonas,barrios]=await datos('urbana/atlas')
assert.ok(vias.length>81000&&zonas.length>15000&&barrios.length>850)
for(const [nombre,,x,z] of barrios)assert.ok(interiorMapa(x,z,9),nombre)
assert.equal(new Set(paradasUrbanas.map(d=>d[0])).size,28)
const {scene,cargar,construirSector,limpiar}=await preparar(false)
const anterior=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=fn=>setImmediate(fn)
try{
 const {sectores}=await cargar('ciudad'),ciudad=sectores()
 const {altura}=await cargar('relieve')
 let max=0,viajes=0
 // Cada viaje arma unas 49 cuadras. A diario se viaja a una de cada diez paradas, con ida al
 // Chicó y regreso; en las demás se arma sólo su cuadra. `probar.mjs --todo` viaja a todas.
 for(const [k,[tag,,,x,z]] of [...paradasUrbanas,['chico','','',0,-115],paradasUrbanas[0]].entries()){
  assert.ok(interiorMapa(x,z,9),tag)
  if(!process.env.PROBAR_A_FONDO&&k<paradasUrbanas.length&&k%10){
   const g=await construirSector(Math.round(x/256)+'_'+Math.round((z+115)/256),2)
   assert.ok(g.children.length,tag)
   assert.ok(Number.isFinite(altura(x,z)),tag)
   for(const o of g.children){
    assert.ok(Number.isFinite(o.geometry.boundingSphere?.radius),tag)
    o.geometry.dispose()
   }
   continue
  }
  viajes++
  await ciudad.centrar(x,z)
  assert.ok(ciudad.listo(),tag)
  assert.ok(ciudad.vecinas(x,z,1).some(d=>d[0].length),tag)
  assert.ok(Number.isFinite(altura(x,z)),tag)
  max=Math.max(max,scene.children.length)
  assert.ok(scene.children.length<=49,tag)
  for(const grupo of scene.children)for(const o of grupo.children){
   assert.ok(Number.isFinite(o.geometry.boundingSphere?.radius),tag)
  }
 }
 // Cancelar las precargas lejanas antes de restaurar fetch.
 ciudad.actualizar(40000,40000,true)
 console.log({total,nuevas,barrios:barrios.length,viajes,maxGrupos:max})
}finally{
 if(anterior)globalThis.requestAnimationFrame=anterior
 else delete globalThis.requestAnimationFrame
 await limpiar()
}
