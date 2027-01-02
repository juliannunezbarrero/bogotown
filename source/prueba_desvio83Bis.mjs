// La demarcación queda sólo en su celda y conserva el separador existente.
import assert from 'node:assert/strict'
import {dibujar,sustituye} from '../dist/desvio83Bis.js'
assert.ok(!sustituye(1,'-24_4'))
for(const n of [0,1,2]){
 const caras=[],b={face:(...a)=>caras.push(a)}
 Array.from(dibujar(b,{id:'-24_4'},n))
 assert.equal(caras.length,n===0?0:n===1?4:16)
 for(const [m,p,c] of caras){
  assert.ok(m==='solid'||m==='paint')
  for(const [x,y,z] of p){
   assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z))
   assert.notEqual(c,0x8a674e,'no colorear de barro el separador')
  }
 }
}
const caras=[]
Array.from(dibujar({face:(...a)=>caras.push(a)},{id:'-23_4'},2))
assert.equal(caras.length,0)
