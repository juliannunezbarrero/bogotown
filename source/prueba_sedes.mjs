// Cada ID que recibe una fachada especial debe cargar las funciones de su
// escena antes de que se registre su huella y se generen los tres niveles.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const base=new URL('../dist/ciudad/',import.meta.url)
const casos=[
 ['edificioBonaventto',[1926118779]],
 ['hacienda',[676571458,1422634222,911401794],['huellaHacienda']],
 ['santafe',[219231264,1363929541,1184349161]],
 ['noroccidente',[246911031,639406226,606849547,1070840639,1951756753,1498816433,929612547,763003358,1202728658,335165057],['obstaculosNoroccidente','apoyoNoroccidente']],
 ['andino',[290958839,1021602355],['apoyoAndino','obstaculosAndino']],
 ['unilago',[1371193890,1906796595],['apoyoUnilago','obstaculosUnilago']],
 ['sigma',[1104197653]],
 ['teleport',[1559119938,1776668749,1258164935],['jardineras']],
 ['torre90',[577342218]]
]
const pendientes=new Map(casos.flatMap(([nombre,ids])=>ids.map(id=>[id,nombre])))
const zonas=new Map()
const {cargar,limpiar}=await preparar()
try{
const sedes=await cargar('sedes')
assert.equal(sedes.prepararSede('-1_7'),undefined) // una cuadra sin sitios propios ni huellas de fotos
for(const [nombre] of casos)assert.equal(sedes[nombre],undefined)
for(const archivo of await readdir(base)){
 if(!/^-?\d+_-?\d+\.bin$/.test(archivo))continue
 const id=archivo.slice(0,-4)
 for(const [predio] of JSON.parse(gunzipSync(await readFile(new URL(archivo,base))))[1]){
  if(!pendientes.has(predio))continue
  if(!zonas.has(id))zonas.set(id,new Set())
  zonas.get(id).add(pendientes.get(predio));pendientes.delete(predio)
 }
}
assert.equal(pendientes.size,0)
for(const [id,lista] of zonas){
 const [a,b]=await Promise.all([sedes.prepararSede(id),sedes.prepararSede(id)])
 assert.equal(a,b)
 for(const nombre of lista){
 assert.equal(typeof sedes[nombre],'function',id)
 for(const campo of casos.find(c=>c[0]===nombre)[2]||[])assert.equal(typeof sedes[campo],'function')
}
}
assert.ok(sedes.columnasW.length)
console.log(zonas.size,'sectores especiales y dependencias verificados.')
}finally{await limpiar()}
