import {redVial} from '../dist/redVial.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

// Ida y vuelta, sentido único, retorno por una manzana y giro imposible.
const doble=redVial([0,0,1000,0,0])
assert.deepEqual(doble(80,0,20,0),[[80,0],[20,0]])
assert.deepEqual(doble(80,0,20,0,Math.PI/2),[])
const solo=redVial([0,0,1000,0,1])
assert.deepEqual(solo(80,0,20,0),[])
assert.deepEqual(solo(20,0,80,0),[[20,0],[80,0]])
const vuelta=redVial([0,0,1000,0,1, 1000,0,1000,1000,1, 1000,1000,0,1000,1, 0,1000,0,0,1])
assert.deepEqual(vuelta(80,0,20,0),[[80,0],[100,0],[100,100],[0,100],[0,0],[20,0]])
const cerrado=redVial([0,0,1000,0,1,1000,0,500,500,1])
assert.deepEqual(cerrado(50,0,75,25),[])
const suelto=redVial([0,0,1000,0,0,1020,0,2000,0,0])
assert.deepEqual(suelto(1,0,150,0),[])
const red=new Int32Array(gunzipSync(readFileSync(new URL('../dist/ciudad/rutasGPS.bin',import.meta.url))).buffer)
const ruta=redVial(red)
for(const [x,z] of [[407,1050],[-190,-620],[110,520],[211,6480],[94.9,432.1],[-112,289],[1001,-999],[96,1536],[944,-45]]){
 const puntos=ruta(407,-186,x,z)
 assert.ok(puntos.length>=3)
 assert.ok(Math.hypot(puntos.at(-1)[0]-x,puntos.at(-1)[1]-z)<20)
 for(let j=2;j<puntos.length;j++){
  const [a,b]=puntos[j-2],[c,d]=puntos[j-1],[e,f]=puntos[j]
  assert.ok(((c-a)*(e-c)+(d-b)*(f-d))/(Math.hypot(c-a,d-b)*Math.hypot(e-c,f-d))>=-.220001)
 }
}
for(const controles of [
 [[419,-147.8],[517,-138.7],[544.9,-212],[389,-230],[358.4,-159],[517,-138.7]],
 [[358.4,-159],[393,-139.2]],
 [[91,1514],[100.1,1460],[109.1,949.5],[94.9,432.1]]
]){
 for(let i=1;i<controles.length;i++){
  const puntos=ruta(...controles[i-1],...controles[i])
  assert.ok(puntos.length>=2)
  const metros=puntos.reduce((s,[x,z],j)=>j?s+Math.hypot(x-puntos[j-1][0],z-puntos[j-1][1]):0,0)
  assert.ok(metros<550)
 }
}
const cruce=redVial([0,0,1000,0,1,1000,0,1000,1000,1])
assert.deepEqual(cruce(100,0,100,50),[[100,0],[100,50]])
console.log('Verificados sentidos, giros, retornos, 9 rutas urbanas y los controles de ambas carreras.')
