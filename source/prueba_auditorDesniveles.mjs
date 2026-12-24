// Los pasos a desnivel de la ciudad, contra la lista de pendientes conocidos.
//
//   node source/prueba_auditorDesniveles.mjs
//
// Falla si un cruce que estaba bien se daña, incluido uno que ya se había arreglado y salió de la
// lista. Los que se arreglen se sacan con: node source/auditar_desniveles.mjs --fijar
import assert from 'node:assert/strict'
import {auditar,comparar,cuentaEnPrueba,leerPendientes} from './auditar_desniveles.mjs'

// Cuatro cruces de referencia, uno por sistema: tablero, deprimido genérico, intercambio de la 94 y los dos juntos.
const FIJOS=[[29979599,908309710,'La 116 ya no pasa sobre la Autopista'],[1327195157,344870184,'La Novena ya no baja en la 100'],
 [89502437,530355715,'El deprimido de la 94 ya no baja'],[344770359,89480581,'La 100 ya no pasa sobre la Novena']]
const salida=await auditar(cuentaEnPrueba),{nuevos,arreglados}=comparar(salida,await leerPendientes())
// Si el auditor dejara de ver los tableros o los deprimidos, todo saldría «bien» o todo «falta».
const estado=(sup,inf)=>salida.find(r=>r.sup===sup&&r.inf===inf)?.estado
for(const [sup,inf,que] of FIJOS)assert.equal(estado(sup,inf),'bien',que)
assert.ok(salida.length>2500,'Sólo se auditaron '+salida.length+' cruces')
assert.equal(nuevos.length,0,nuevos.length+' cruces dañados que no estaban en la lista:\n'+nuevos.slice(0,30).map(r=>`${r.x},${r.z} · ${r.arriba} sobre ${r.abajo} (${r.sup}-${r.inf}) · ${r.fallas.join(' · ')}`).join('\n'))
console.log(`Desniveles: ${salida.length} cruces, ${salida.filter(r=>r.estado==='bien').length} bien y ninguno nuevo dañado`)
if(arreglados.length)console.log(arreglados.length+' pendientes ya están bien. Para que no se puedan volver a dañar: node source/auditar_desniveles.mjs --fijar')
