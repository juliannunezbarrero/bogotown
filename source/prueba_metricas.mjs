import assert from 'node:assert/strict'
import {monitor} from '../dist/monitor.js'
import {prueba} from '../dist/prueba.js'
import {resumenCarga} from '../dist/metricas.js'
assert.equal(resumenCarga(22,4,{}),'Hilo principal 5,5 ms')
assert.equal(resumenCarga(13,2,{usedJSHeapSize:104857600}),'Hilo principal 6,5 ms · JS ≈ 100 MiB')
const renderer={domElement:{width:1080,height:780},extensions:{has:()=>false},getContext:()=>({getExtension:()=>null}),info:{}}
const out={classList:{add(){},remove(){}},textContent:''}
globalThis.document=new EventTarget()
globalThis.window=new EventTarget()
const m=monitor(renderer,out)
m.dibujar(1,1000)
for(let i=1;i<=60;i++)m.dibujar(1+20*i,6)
assert.match(out.textContent,/50 FPS.*P50 20 ms.*P95 20 ms/)
assert.match(out.textContent,/Hilo principal 6,0 ms/)
document.hidden=true;m.dibujar(9900,999)
document.hidden=false;m.dibujar(10100,500)
for(let i=1;i<=60;i++)m.dibujar(10100+20*i,2)
assert.match(out.textContent,/Hilo principal 2,0 ms/)
for(const larga of [false,true]){
 const recorrer=prueba(renderer,out,{},()=>{},larga)
 recorrer(1);recorrer.registrar(999)
 for(let i=0;i<=(larga?40000:15000);i+=20){
  recorrer((larga?6001:2401)+i)
  recorrer.registrar?.(5)
 }
 assert.match(out.textContent,/Hilo principal 5,0 ms/)
 assert.equal(recorrer.registrar,undefined)
 window.dispatchEvent(new Event('keydown'))
}
console.log('Tiempo de cuadro, pausa, memoria opcional y ambos recorridos verificados.')

// Con 100 cuadros, el P99 es el segundo más lento. Un máximo aislado
// no debe dominar la lectura. Al rotar la ventana, salen ambos picos.
m.reiniciar()
let t=10
m.dibujar(t)
for(const dt of [130,90,...Array(98).fill(10)])m.dibujar(t+=dt)
assert.match(out.textContent,/P95 10 ms.*P99 \(100\) 90 ms/)
assert.match(out.textContent,/Máx. 130 ms/)
for(let i=0;i<600;i++)m.dibujar(t+=10)
assert.match(out.textContent,/P99 \(600\) 10 ms/)
assert.match(out.textContent,/Máx. 130 ms/)
m.reiniciar()
m.dibujar(t)
for(let i=0;i<60;i++)m.dibujar(t+=20)
assert.match(out.textContent,/P99 …/)
assert.match(out.textContent,/Máx. 20 ms/)

// Un recorrido interrumpido no contamina los percentiles del siguiente.
// 2000 intervalos de 40 segundos en total. Los 21 peores duran de 50 a
// 100 ms. El umbral de 100 pertenece sólo al contador de pausas largas.
const largo=prueba(renderer,out,{},()=>{},true)
largo(1)
for(let i=0;i<45;i++){largo(6001+200*i);largo.registrar(160)}
document.hidden=true;document.dispatchEvent(new Event('visibilitychange'))
document.hidden=false;document.dispatchEvent(new Event('visibilitychange'))
t=20001;largo(t);largo(t+=6000)
const duraciones=[100,...Array(20).fill(50),...Array(680).fill(19),...Array(1299).fill(20)]
for(const [i,dt] of duraciones.entries()){
 largo.registrar(i===0?88:i<=20?24:5)
 largo(t+=dt)
}
assert.match(out.textContent,/P95 20 ms.*P99 50 ms/)
assert.match(out.textContent,/50 a <100 ms · 20/)
assert.match(out.textContent,/≥100 ms · 1 .*Máx. 100 ms/)
assert.match(out.textContent,/P99 del hilo principal 24,0 ms/)
window.dispatchEvent(new Event('keydown'))
