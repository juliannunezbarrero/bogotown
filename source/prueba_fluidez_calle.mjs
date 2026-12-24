import assert from 'node:assert/strict'
import {relojCubo,pesoEnMarcha} from '../dist/reflejos.js'
const reloj=relojCubo(),p={x:0,y:1,z:0}
assert.equal(reloj(p,0,0),true)
p.x=.08
assert.equal(reloj(p,0,16),false)
assert.equal(reloj(p,0,22),true,'Nunca reutilizar durante dos cuadros')
p.x=.55
assert.equal(reloj(p,0,32),false,'Reutilizar un cuadro al avanzar a 100 km/h')
assert.equal(reloj(p,0,36),true)
p.x=1.25
assert.equal(reloj(p,0,40),true,'Viaje o movimiento rápido')
assert.equal(reloj(p,.5,44),true,'Cambio de hora')
assert.equal(reloj(p,.5,70),true,'No arrastrar una imagen vieja tras un tirón')
console.log('Verificado refresco del entorno')

for(const peso of [.05,.19,.2,.26,.35,.9]){
 let previo=peso
 for(let i=0;i<=10000;i++){
  const k=i/100,p=pesoEnMarcha(peso,k/3.6)
  if(k<=85||peso>=.35)assert.equal(p,peso)
  assert.ok(p>=0&&p<=previo&&previo-p<.0011,'Cambio brusco a '+k+' km/h')
  if(k>=88&&peso<=.2)assert.equal(p,0)
  previo=p
 }
}
