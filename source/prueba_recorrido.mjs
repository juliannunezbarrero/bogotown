import assert from 'node:assert/strict'
import {prueba} from '../dist/prueba.js'
const nodo=()=>({classList:{add(){},remove(){}},hidden:true,textContent:''})
for(const multiple of [false,true]){
 const renderer={domElement:{width:1089,height:501},extensions:{has:()=>multiple}}
 const panel=nodo(),actor={x:0,z:0}
 globalThis.document=new EventTarget()
 globalThis.window=new EventTarget()
 let cerrado=false
 const tick=prueba(renderer,panel,actor,()=>{cerrado=true})
 // Simular cambio de orientación y ocultación durante el arranque.
 tick(33);tick(2500);tick(3200)
 renderer.domElement.width=501;renderer.domElement.height=1089
 tick(3300)
 document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));tick(50000)
 document.hidden=false;document.dispatchEvent(new Event('visibilitychange'))
 tick(51000);tick(53400)
 for(let j=1;j<=750;j++){
  tick(53400+j*20)
  assert.equal(actor.x,-5.5)
  assert.ok(actor.z>=-156.625&&actor.z<=-145.125)
 }
 assert.equal(actor.z,-145.125)
 assert.equal(actor.a,-Math.PI/2)
 assert.match(panel.textContent,/50,0 FPS .* P95 20 ms/)
 assert.match(panel.textContent,/501 × 1089/)
 assert.match(panel.textContent,multiple?/Multi/:/Índices/)
 assert.match(panel.textContent,/Reflejos 0\/750/)
 assert.equal(panel.hidden,false)
 window.dispatchEvent(new Event('pointerdown'))
 assert.equal(panel.hidden,true)
 assert.ok(cerrado)
}
console.log('Recorrido, pausa en segundo plano, orientación, P95 y salida táctil comprobados.')

{
 const renderer={domElement:{width:503,height:883},extensions:{has:()=>false}}
 const panel=nodo(),actor={}
 globalThis.document=new EventTarget()
 globalThis.window=new EventTarget()
 const tick=prueba(renderer,panel,actor,()=>{},true)
 tick(1);tick(6001)
 assert.equal(actor.x,393)
 for(let t=20;t<40000;t+=20){
  if(t>1200&&t<1700)continue
  if(t===20000)renderer.domElement.width=442
  tick(6001+t)
  if(t===1200)tick.medir('Cuadras',6001+t+400)
 }
 assert.ok(Math.abs(actor.x-699)<.2)
 tick(46001)
 assert.match(panel.textContent,/Calle 93A .*40 s/)
 assert.match(panel.textContent,/≥100 ms · 1 .*Máx. 500 ms/)
 assert.match(panel.textContent,/Pico · Cuadras 400 ms/)
 assert.match(panel.textContent,/442 × 883/)
 assert.match(panel.textContent,/P95 20 ms/)
 window.dispatchEvent(new Event('keydown'))
 assert.equal(panel.hidden,true)
}
