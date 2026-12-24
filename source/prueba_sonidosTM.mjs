// Avisos y efectos de TransMilenio: qué se dice, cuándo, y que no queden fuentes vivas.
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync,statSync} from 'node:fs'
import {recorridosTM} from '../dist/recorridosTM.js'
import {cortesTM,claveRuta,GENERALES} from '../dist/avisosTM.js'
import {guionTM,sonidosTM} from '../dist/sonidosTM.js'
import {estacionesTM} from '../dist/pisoTM.js'
import {mueblesTM} from '../dist/pasosTM.js'
const mp3=n=>new URL('../dist/calle/tm/'+n+'.mp3',import.meta.url)

// 1. Cada parada y cada ruta tiene su grabación, en el formato acordado.
const usados=new Set(['siguiente'])
for(let i=0;i<=GENERALES;i++)usados.add('g'+i)
for(const r of recorridosTM){
 if(r.ruta)usados.add(claveRuta(r.ruta,r.destino))
 for(const p of r.paradas){usados.add('e'+p.id);assert(cortesTM[p.id]>.8&&cortesTM[p.id]<1.7,'corte '+p.nombre)}
}
let peso=0
for(const n of usados){
 assert(existsSync(mp3(n)),'falta '+n)
 const b=readFileSync(mp3(n));peso+=b.length
 let i=b.toString('latin1',0,3)==='ID3'?10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):0
 // El primer marco es el índice de LAME; se mira el segundo.
 i+=72*[0,8,16,24,32,40,48,56,64][b[i+2]>>4]*1000/16000+(b[i+2]>>1&1)
 assert(b[i]===0xff&&(b[i+1]&0xfe)===0xf2,n+' no es MPEG-2 capa 3')
 assert.equal(b[i+2]>>4,3,n+' no va a 24 kbps');assert.equal(b[i+2]>>2&3,2,n+' no va a 16 kHz');assert.equal(b[i+3]>>6,3,n+' no es mono')
}
assert.equal(readdirSync(new URL('../dist/calle/tm',import.meta.url)).filter(f=>f.endsWith('.mp3')).length,usados.size,'sobran grabaciones')
assert(peso<2.6e6)

// 2. El guion en todos los recorridos completos.
let dichos=0,sinDos=0
for(const r of recorridosTM){
 const g=guionTM(()=>.1),q={r,indice:0,p:0,d:r.paradas[0].d-300,v:9},oido=[]
 let t=0,fin=0
 const paso=(dt=.25)=>{t+=dt;const l=g(q,t,t<fin);if(l){fin=t+l.length*2.6;oido.push({indice:q.indice,falta:(r.paradas[q.indice]?.d??Infinity)-q.d,p:q.p,l});for(const [n,,] of l)assert(usados.has(n),n)}}
 for(q.indice=0;q.indice<r.paradas.length;){
  const s=r.paradas[q.indice]
  while(q.d<s.d){q.d=Math.min(s.d,q.d+2.25);paso()}
  q.indice++;for(q.p=12.5;q.p>0;q.p-=.25)paso();q.p=0
 }
 r.paradas.forEach((s,i)=>{
  const a=oido.filter(o=>o.indice===i&&!o.p&&o.l[0][0]==='e'+s.id)
  assert(a.length>=1&&a.length<=2,`${r.ruta} ${s.nombre}: ${a.length} avisos`)
  const b=r.paradas[i+1];if(b&&!a[0].l.some(l=>l[0]==='e'+b.id))sinDos++
  dichos+=a.length
 })
 assert.equal(oido.filter(o=>o.l[0][0].startsWith('r-')).length,r.ruta?1:0,'la ruta se dice una vez: '+r.ruta)
 assert.equal(oido.some(o=>o.l.at(-1)[0]==='g'+GENERALES),!r.continuo,'última parada '+r.ruta)
}
assert.equal(guionTM()(null,1,false),null)

// 3. Efectos con un contexto de audio de mentira: posición, turnos y limpieza.
const param=v=>({value:v,setTargetAtTime(x){this.value=x},setValueAtTime(x){this.value=x},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}})
let vivas=0,pulsos=[],arranques=[]
const nodo=extra=>({connect:d=>d,disconnect(){},...extra})
const ac={currentTime:0,createGain:()=>nodo({gain:param(1)}),createStereoPanner:()=>nodo({pan:param(0)}),decodeAudioData:async()=>({duration:2.5}),
 createBufferSource:()=>nodo({start(t,desde,largo){arranques.push([t,desde,largo])},stop(){}})}
const exterior=nodo({gain:param(1)})
globalThis.fetch=async u=>{assert(existsSync(new URL(u)),u.href);return {ok:true,arrayBuffer:async()=>new ArrayBuffer(8)}}
const tm=sonidosTM({ac,mezcla:nodo(),exterior,lateral:()=>0,pulso:(...a)=>pulsos.push(a),
 bucle:()=>{vivas++;return {vol:param(0),hz:param(1),velocidad:param(1),parar(){vivas--}}}})
const p={x:0,z:0,a:0},r=recorridosTM.find(r=>r.ruta==='C17'),q={r,indice:3,p:12,d:r.paradas[2].d,v:0,x:4,z:0,a:0}
const mundo={bus:null,detenidos:[{bus:q}],estacion:null,tarjetas:[],personas:0}
const andar=async(s,f)=>{for(let k=0;k<s*20;k++){ac.currentTime+=.05;f?.();tm.actualizar(ac.currentTime,p,mundo);if(k%10===0)await new Promise(setImmediate)}}
await andar(.2);assert.equal(pulsos.length,0,'un bus ya detenido no suena')
// La flota real sólo publica los que están parados. No se ve el cero anterior.
mundo.detenidos=[];await andar(.1)
const nuevo={...q,estadia:12}
mundo.detenidos=[{bus:nuevo}];await andar(.1)
assert.equal(pulsos.length,4,'primera apertura una sola vez al llegar')
mundo.detenidos=[{bus:q}]
pulsos=[];await andar(12,()=>{q.p=Math.max(.01,q.p-.05)})
assert(pulsos.filter(a=>a[6]==='square').length===3,'tres pitos antes de cerrar');assert(pulsos.length>=10,'puertas que cierran')
pulsos=[];mundo.tarjetas.push({x:2,z:1,entra:true},{x:300,z:1,entra:true});await andar(.05)
assert.equal(pulsos.filter(a=>a[4]===2093).length,1,'solo suena la tarjeta cercana');assert.equal(mundo.tarjetas.length,0)
const e=estacionesTM.find(e=>e.abierta&&mueblesTM(e).pasos.length),[X,Z,u,v]=mueblesTM(e).pasos[0]
for(const s of [1,-1]){
 pulsos=[];mundo.estacion=e;let k=-1.5
 await andar(3,()=>{k+=.05;p.x=X+u*k*s;p.z=Z+v*k*s})
 assert.equal(pulsos.filter(a=>a[4]===2093).length,s>0?1:0,'tarjeta del jugador '+(s>0?'al entrar':'al salir'))
}
mundo.estacion=null;mundo.bus=q;mundo.personas=20;q.p=12;arranques=[];await andar(2)
assert.equal(arranques.length,1,'dice la ruta al subir');assert(exterior.gain.value<.6);assert.equal(vivas,5)
q.p=0;q.v=9;q.d=r.paradas[2].d+20;await andar(4);assert.equal(arranques.length,4,'próxima, siguiente y nombre')
assert.equal(arranques[3][1],cortesTM[r.paradas[4].id],'el nombre se corta donde empieza')
for(let i=1;i<arranques.length;i++)assert(arranques[i][0]>arranques[i-1][0])
mundo.bus=null;mundo.personas=0;await andar(4);assert.equal(vivas,0,'quedaron bucles vivos');assert.equal(exterior.gain.value,1);assert(!tm.hablando)
// El banco de ciudad toma las puertas y el ambiente, pero conserva
// el aviso de cierre y el guion del articulado.
pulsos=[]
const conBanco={...mundo,bus:q,personas:12,detenidos:[{bus:q}]}
for(const restante of [12,3,2.65,1.2,.8]){
 q.p=restante
 ac.currentTime+=.1
 tm.actualizar(ac.currentTime,p,conBanco,true)
}
assert.equal(vivas,0,'no sumar el motor y el rumor sintéticos al banco')
assert.equal(pulsos.length,6,'sólo los tres pitos de dos tonos, sin duplicar puertas')
q.p=0
// Una descarga lenta no debe anunciar una parada ya pasada ni sonar al bajar.
let soltar
const peticion=globalThis.fetch
for(const bajar of [false,true]){
 let pedidos=0
 const espera=new Promise(resolve=>{soltar=resolve})
 globalThis.fetch=async u=>{pedidos++;await espera;return peticion(u)}
 const audio=sonidosTM({ac,mezcla:nodo(),exterior,lateral:()=>0,pulso(){},bucle:()=>({vol:param(0),hz:param(1),parar(){}})})
 const bus={...q,v:8,p:0,indice:3}
 const sim={bus,personas:0,estacion:null,tarjetas:[],detenidos:[]}
 arranques=[]
 audio.actualizar(0,p,sim)
 assert(pedidos>0&&audio.hablando)
 if(bajar){sim.bus=null;audio.actualizar(.01,p,sim)}
 else bus.indice++
 soltar();await new Promise(setImmediate)
 assert(!audio.hablando&&!arranques.length,'un aviso pendiente ya no corresponde al viaje')
}
globalThis.fetch=peticion
console.log(`Sonido TransMilenio: ${usados.size} avisos, ${(peso/1e6).toFixed(1)} MB, ${dichos} anuncios en ${recorridosTM.length} recorridos, ${sinDos} sin la segunda parada por cercanía.`)
