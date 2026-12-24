import assert from 'node:assert/strict'
import {test} from 'node:test'
import {entradaCilindro,libre,primero} from '../dist/impactos.js'

test('el segmento no se prolonga por detrás ni más allá del alcance',()=>{
 const t=(z,y=1,v=0,w=-10)=>entradaCilindro(0,y,z,0,v,w,.4,1.8)
 assert.equal(t(-8),Infinity)
 assert.equal(t(11),Infinity)
 assert.equal(t(0),0)
 assert.ok(Math.abs(t(8)-.76)<1e-8)
 assert.equal(t(8,2),Infinity)
 assert.ok(Math.abs(t(0,3,-3,0)-.4)<1e-8)
 assert.equal(t(0,3,2,0),Infinity)
 assert.ok(Math.abs(t(8,3,-1.5)-.8)<1e-8)
})
test('se elige el primero sin prioridad por tipo de actor',()=>{
 const agente={t:.12},remoto={t:.73},auto={t:.04}
 assert.equal(primero(agente,remoto),agente)
 assert.equal(primero(remoto,agente),agente)
 assert.equal(primero(primero(remoto,agente),auto),auto)
 assert.equal(primero(null,remoto),remoto)
})
test('cobertura en ambos sentidos, contacto físico y cambios de nivel',()=>{
 const suelo=()=>0
 const piso={nivelCamara:suelo,bloqueaAccion:(x,z,r)=>Math.abs(z+3)<r+.04}
 assert.ok(!libre(suelo,piso,0,1,0,0,1.42,-9))
 assert.ok(!libre(suelo,piso,0,1.42,-9,0,1,0))
 piso.bloqueaAccion=(x,z,r)=>r>.2
 assert.ok(libre(suelo,piso,0,1,0,0,1.42,-2))
 assert.ok(!libre(suelo,piso,0,1,0,0,1.42,-2,.27))
 piso.nivelCamara=()=>4
 assert.ok(!libre(suelo,piso,0,5,0,0,1.42,-2))
})
