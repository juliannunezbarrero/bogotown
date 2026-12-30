// La avioneta con la palanca y los pedales del celular: despega, no se cae si se deja la palanca arriba, se nivela al soltarla,
// gira a los dos lados, aterriza y frena. Usa la física del juego.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {avanzar,mandoDedo,nuevoEstado} from '../dist/avioneta.js'
const {abs}=Math,llano=()=>0
function volar(e,segundos,{arriba=0,lado=0,gas=0,frena=false},mira=()=>{}){
 for(let i=0;i<segundos*60;i++){
  const y=typeof arriba==='function'?arriba(e):arriba,m=mandoDedo(e,y,lado,frena,null)
  m.gas=gas;avanzar(e,m,1/60,llano,llano);mira(e)
 }
 return e
}
const enElAire=()=>volar(volar(nuevoEstado(0,0,0,0),45,{gas:1,arriba:1}),6,{gas:1})
test('despega con Gas y la palanca arriba, aunque nunca se suelte',()=>{
 let perdidas=0;const e=volar(nuevoEstado(0,0,0,0),70,{gas:1,arriba:1},e=>{if(!e.tierra&&e.perdida)perdidas++;assert.notEqual(e.toque?.tipo,'siniestro')})
 assert.ok(!e.tierra&&e.y>60,'altura '+e.y.toFixed(0));assert.ok(perdidas<60,'cuadros en pérdida '+perdidas)
})
test('al soltar la palanca se nivela sola y sigue volando',()=>{
 const e=volar(enElAire(),3,{gas:0,lado:1,arriba:.4});volar(e,8,{});assert.ok(abs(e.alabeo)<.05,'inclinada '+e.alabeo)
 const y=e.y;volar(e,20,{});assert.ok(e.y>y-40&&!e.perdida,`de ${y.toFixed(0)} a ${e.y.toFixed(0)} m`)
})
test('gira para el lado de la palanca, sin pasarse de inclinación',()=>{
 for(const lado of [1,-1]){const e=enElAire(),a=e.a;let tope=0,giro=0,antes=a;volar(e,8,{lado},q=>{tope=Math.max(tope,abs(q.alabeo));giro+=Math.atan2(Math.sin(q.a-antes),Math.cos(q.a-antes));antes=q.a})
  assert.ok(giro*lado>.5,`giró ${giro.toFixed(2)}`);assert.ok(tope<.8,'inclinación '+tope);assert.ok(!e.tierra)}
})
test('baja, aterriza sin estrellarse y el freno la detiene',()=>{
 const e=enElAire();let golpe=0,suelo=false
 for(let s=0;s<240&&!e.tierra;s+=.5){const alto=e.y;volar(e,.5,{gas:e.u>36?-1:e.u<33?1:0,arriba:q=>q.w<-(alto>12?3.2:.9)?.35:q.w>-(alto>12?2.4:.5)?-.45:0},q=>{if(q.toque){golpe=Math.max(golpe,q.toque.golpe);suelo=true;assert.notEqual(q.toque.tipo,'siniestro','golpe '+q.toque.golpe)}})}
 assert.ok(suelo&&e.tierra,'no llegó a la pista');const rueda=structuredClone(e);volar(e,13,{gas:-1,frena:true});volar(rueda,13,{gas:-1})
 assert.ok(abs(e.u)<1,'sigue a '+e.u.toFixed(1)+' m/s');assert.ok(rueda.u>e.u+5,'el pedal es el que frena')
})
test('en tierra la palanca gira la rueda y no inclina',()=>{const e=volar(nuevoEstado(0,0,0,0),10,{gas:1,lado:.8});assert.ok(e.a>.1&&abs(e.alabeo)<.01)})
test('juego.js le pasa la palanca y el freno a la avioneta en pantalla táctil',()=>{
 const j=readFileSync(new URL('../dist/juego.js',import.meta.url),'utf8'),linea=j.match(/^ +if\(tactil&&p\.seat\?\.avion\).*$/m)[0],visto=[]
 const seat={avion:true,e:{},leer:(k,m)=>visto.push(m)};Function('tactil','p','vuelo','keys','joy','fwd','right',linea)(true,{seat},{mandoDedo:(...q)=>q},{KeyS:true},{vuelo:null},.7,-.3)
 assert.deepEqual(visto[0],[seat.e,.7,-.3,true,null]);assert.ok(seat.dedos)
})
