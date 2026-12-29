// Prueba unitaria para la reacción de conductores tras choques simples y múltiples.
import assert from 'node:assert/strict'
import {registrarChoqueConductor,elegirReaccion,limpiarReaccionChoque} from '../dist/reaccionChoques.js'

const modos=new Set()
for(let i=0;i<6;i++){
 const m=elegirReaccion({salud:85},5,true)
 if(m)modos.add(m)
}
assert.ok(modos.has('escapar')&&modos.has('revisar'),'en choques múltiples deben existir escapes y revisiones')

const autoAveriado={x:10,z:10,a:0,salud:15,obj:{visible:true}}
const rec=registrarChoqueConductor(autoAveriado,{fuerza:6,multiples:true})
assert.equal(rec.modo,'revisar','un auto muy averiado debe bajar a revisar')

limpiarReaccionChoque(autoAveriado)
assert.equal(autoAveriado.reaccionChoque,null)

console.log('OK: reaccionChoques')
