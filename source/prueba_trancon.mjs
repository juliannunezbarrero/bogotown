// Dos columnas de tráfico. Se parte directamente detrás de un carro,
// para exigir un cambio de trayectoria en vez de una línea fija entre filas.
import assert from 'node:assert/strict'
import {circular} from '../dist/rodantes.js'
import {crearMovilidad} from '../dist/movilidad.js'

function fila(tipo,ancho,hz,cierre=false,parada=false){
 const autos=[]
 for(const z of [-14,-21,-28])for(const x of [0,ancho]){
  autos.push({x,z,a:0,marcha:0,obj:{visible:true}})
 }
 const m=crearMovilidad(autos,[]),p={movilidad:m,x:12,z:-10,a:0}
 const q={activo:true,ride:true,tipo,turno:0,obj:{visible:true,rotation:{z:0}},x:0,z:0,a:0,
  d:0,marcha:7,fuera:true,lateral:0,lado:0,minimo:-.25,maximo:ancho+.25,revisar:0}
 if(parada){q.d=9.98;q.z=-q.d;q.marcha=0}
 m.ligeros.push(q)
 function ruta(q,d){q.X=0;q.Z=-d;q.A=0;return true}
 function bloqueo(x,z,r){return autos.some(o=>Math.abs(o.x-x)<.98+r&&Math.abs(o.z-z)<2.3+r)}
 let centro=0,maximo=0
 for(let i=0;i<10*hz;i++){
  if(cierre&&i===hz)autos.at(-1).x=2.5
  const {x,z}=q
  m.avanzar(p,1/hz)
  circular(p,1/hz,true,null,ruta,bloqueo,()=>{})
  assert.ok(q.activo&&Math.abs(x-q.x)<=2.13/hz&&Math.abs(z-q.z)<13/hz)
  for(const offset of [-.7,0,.7])assert.ok(!bloqueo(q.x,q.z+offset,.41))
  if(q.z< -13&&q.z> -29&&q.x>1.44&&q.x<ancho-1.44)centro++
  maximo=Math.max(maximo,q.x)
 }
 if(tipo==='bike'||ancho<3){
  assert.ok(q.z> -11&&maximo<.01, JSON.stringify({tipo,hz,ancho,maximo,q}))
 }else if(cierre)assert.ok(q.z> -25&&q.marcha===0)
 else assert.ok(centro>hz&&q.z< -40&&Math.abs(q.x)<.05)
}
for(const hz of [20,30,60,120]){
 fila('moto',3.31,hz)
 fila('moto',2.64,hz)
 fila('bike',3.31,hz)
 fila('moto',3.31,hz,true)
 fila('moto',3.31,hz,false,true)
}
console.log('Dos filas · filtrado, retorno, cierre y ciclistas a 20, 30, 60 y 120 Hz.')
