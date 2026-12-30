import {tr} from '../dist/idioma.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {luzDelDia} from '../dist/luzDelDia.js'
import {relojSolar,leerHora} from '../dist/cielo.js'
const reloj=relojSolar(T)
for(const token of [null,'','   ','otra','-1','24'])assert.equal(leerHora(token),16)
assert.equal(leerHora('dia'),12)
assert.equal(leerHora('tarde'),17)
assert.equal(leerHora(0),0)
// Las 24 horas se pueden elegir. De noche la luz conserva la calidez de las 17
// y el sol queda bajo el horizonte.
for(let h=0;h<24;h+=.5){
 assert.equal(leerHora(String(h)),h)
 const calidez=reloj.fijar(h)
 assert.ok(calidez>=0&&calidez<=1)
 if(h<=7||h>=17)assert.equal(calidez,1)
 assert.equal(reloj.rumbo.y>.01,h>6&&h<18)
 const luz=luzDelDia(calidez,reloj.rumbo.y)
 if(h>=6&&h<=18)assert.deepEqual(luz,luzDelDia(calidez))
 else{
  assert.equal(luz.claridad,0)
  assert.ok(luz.cielo>0&&luz.cielo<luzDelDia(1).cielo)
  assert.ok(luz.bruma.every(c=>c<.1))
 }
}
const html=await readFile(new URL('../dist/index.html',import.meta.url),'utf8')
assert.match(html,/<input id="hora" type="range" min="0" max="23.5" step="0.5" value="16">/)
const normal=new T.Vector3(.5,.7,.1).normalize()
let anterior
for(let h=8;h<=17;h+=.5){
 assert.equal(leerHora(String(h)),h)
 const calidez=reloj.fijar(h)
 assert.ok(calidez>=0&&calidez<=1)
 assert.ok(Math.abs(reloj.rumbo.length()-1)<1e-10&&reloj.rumbo.y>.25)
 assert.ok(Math.abs(normal.dot(reloj.rumbo)-normal.dot(reloj.oeste)*reloj.fase.x-normal.dot(reloj.cenit)*reloj.fase.y)<1e-10)
 if(anterior)assert.ok(Math.abs(anterior.angleTo(reloj.rumbo)-Math.PI/24)<1e-10)
 if(h===16)assert.ok(Math.abs(reloj.rumbo.y-.5)<.005&&reloj.rumbo.dot(reloj.oeste)>.86)
 anterior=reloj.rumbo.clone()
}
const js=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')
const controles={'#hora':{setAttribute(k,v){this[k]=v}},'#horaTexto':{},'#luz':{}}
const llamadas=[]
const montar=Function('$','lighting','horizonte','draw','tr','let horaLocal=16,hour=0,paused=true,avioneta=null;'+js.slice(js.indexOf('const horaControl='),js.indexOf('function pause()')))
montar(id=>controles[id],h=>llamadas.push(h),()=>{},()=>llamadas.push('dibujar'),tr)
for(const h of [15,14.5,12,10.5]){
 controles['#hora'].valueAsNumber=h
 controles['#hora'].oninput()
}
assert.equal(controles['#horaTexto'].textContent,'10:30 a. m.')
assert.deepEqual(llamadas,[])
controles['#hora'].onchange()
assert.deepEqual(llamadas,[10.5,'dibujar'])
console.log('48 horas, 19 posiciones solares de día y ajuste desde la pausa verificados.')
// El reloj de la pantalla sigue la hora, venga de donde venga el cambio.
const actual={},reloj1=js.match(/^function pulsar\(\)\{.*\}$/m)[0],texto=js.match(/^function textoHora\(h\)\{.*\}$/m)[0]
const pulsar=Function('$','tr','pulsoDe','dormirAutos',`let horaPulso,horaLocal;const p={},traffic=[];${texto}\n${reloj1}\nreturn h=>{horaLocal=h;pulsar()}`)(()=>actual,tr,()=>({gente:1,autos:1}),()=>{})
for(const [h,t] of [[0,'12:00 a. m.'],[7.5,'7:30 a. m.'],[12,'12:00 p. m.'],[16,'4:00 p. m.'],[23.5,'11:30 p. m.']]){pulsar(h);assert.equal(actual.textContent,t)}
assert.match(html,/<time id="horaActual"><\/time>/)
