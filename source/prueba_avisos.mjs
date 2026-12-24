import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {elegirAviso} from '../dist/sonidos.js'

const {voces,avisos}=JSON.parse(await readFile(new URL('./eldorado/avisos.json',import.meta.url)))
const ids=Object.keys(voces),voz=n=>ids.indexOf(avisos[n-1].voz)
assert.equal(ids.length,7)
assert.equal(avisos.length,18)
let bytes=0
for(let i=1;i<=avisos.length;i++){
 assert.ok(voz(i)>=0)
 const archivo=new URL('../dist/calle/aviso'+String(i).padStart(2,'0')+'.mp3',import.meta.url)
 const {size}=await stat(archivo)
 assert.ok(size>0&&size<100000)
 bytes+=size
}
// La última voz de cada serie también cuenta al empezar la siguiente.
let semilla=112
const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223)>>>0)/4294967296
for(const elegir of [()=>0,()=>.999999,azar]){
 let anterior=-1
 const pendientes=[]
 for(let vuelta=0;vuelta<500;vuelta++){
  const oidos=new Set()
  for(let i=0;i<avisos.length;i++){
   const n=elegirAviso(pendientes,anterior,elegir)
   assert.equal(pendientes.length,avisos.length-i,'Elegir no consume el aviso antes de sonar')
   assert.ok(pendientes.includes(n))
   assert.notEqual(voz(n),anterior)
   oidos.add(n);pendientes.splice(pendientes.indexOf(n),1)
   anterior=voz(n)
  }
  assert.equal(oidos.size,avisos.length)
 }
}
console.log({avisos:avisos.length,voces:ids.length,bytes,series:1500})
