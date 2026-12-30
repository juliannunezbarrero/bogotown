// El pito suena mientras se sostiene, calla al soltar, al bajarse o al pausar, y no deja osciladores vivos.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {CORNETAS,sonidos} from '../dist/sonidos.js'

// Un contexto de audio mínimo: anota los osciladores que nacen y cuándo se apagan.
function contexto(){
 const osciladores=[],parametro=()=>new Proxy({value:0},{get:(o,k)=>k in o?o[k]:()=>{}})
 const nodo=()=>{const propios={};return new Proxy(propios,{get(o,k){
  if(k in o)return o[k]
  if(k==='connect')return d=>d
  if(['start','stop','disconnect','setPeriodicWave'].includes(k))return ()=>{}
  return o[k]=parametro()
 }})}
 const c={currentTime:0,sampleRate:8000,destination:nodo(),osciladores}
 return new Proxy(c,{get(o,k){
  if(k in o)return o[k]
  if(k==='createBuffer')return (n,largo,hz)=>{const d=Array.from({length:n},()=>new Float32Array(largo));return {length:largo,duration:largo/hz,getChannelData:i=>d[i],copyToChannel(){}}}
  if(k==='createPeriodicWave')return (re,im)=>{assert.ok([...re,...im].every(Number.isFinite));return {}}
  if(k==='createOscillator')return ()=>{const q=nodo();q.hasta=null;q.start=t=>{q.desde=t};q.stop=t=>{q.hasta=t};osciladores.push(q);return q}
  return nodo
 }})
}
const c=contexto(),s=sonidos({contexto:()=>c,oyente:()=>({x:0,z:0,a:0})})
const nuevos=f=>{const n=c.osciladores.length,r=f();return [r,c.osciladores.slice(n)]}
nuevos(()=>s.pito({},undefined,.1))
// Cada vehículo con sus cornetas, sin apagarse mientras no se suelte.
for(const [q,clase] of [[{},'auto'],[{suv:true},'suv'],[{taxi:true},'taxi'],[{ride:true,tipo:'moto'},'moto']]){
 c.currentTime+=1
 const [voz,o]=nuevos(()=>s.pito(q))
 assert.deepEqual(o.map(x=>x.frequency.value),CORNETAS[clase],clase)
 assert.ok(o.every(x=>x.hasta===null),clase+' sigue sonando')
 const t=c.currentTime+=3;voz.parar()
 assert.ok(o.every(x=>x.hasta>=t&&x.hasta<t+.25),clase+' calla al soltar')
}
// Un toque instantáneo se alcanza a oír, y dos seguidos suenan los dos.
for(let i=0;i<2;i++){
 const [voz,o]=nuevos(()=>s.pito({}));voz.parar();c.currentTime+=.15
 assert.equal(o.length,2);assert.ok(o[0].hasta-o[0].desde>.2&&o[0].hasta-o[0].desde<.3)
}
// El tráfico trae su duración, no se amontona y no tapa el pito del jugador.
const otro={x:5,z:5}
const [r,o]=nuevos(()=>s.pito(otro,otro,.4))
assert.equal(r,undefined);assert.ok(o.length===2&&o.every(x=>x.hasta))
assert.equal(nuevos(()=>s.pito(otro,otro,.4))[1].length,0)
const [mio,m]=nuevos(()=>s.pito({}));assert.equal(m.length,2);mio.parar()
// La bici conserva su timbre, que se apaga solo.
const [timbre,b]=nuevos(()=>s.pito({tipo:'bike',ride:true}));assert.equal(timbre,undefined);assert.ok(b.length===2&&b.every(x=>x.hasta))

// Quién lo sostiene: tecla, botón o mando.
const juego=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')
const cuerpo=juego.slice(juego.indexOf('const TONOS_SIRENA='),juego.indexOf("if(tactil)$('#pedals').append(botonPito)"))
const cuadro=juego.match(/^ +if\(pitando\).*$/m)[0]
const p={seat:{}},keys={},joy={},clases=new Set(),cuenta={suena:0,para:0}
const botonPito={classList:{contains:x=>clases.has(x)}},ruidos={pito(){cuenta.suena++;return {parar(){cuenta.para++}}}}
const {pitar,paso}=Function('p','keys','joy','botonPito','ruidos','say','tr',`let sound=true;${cuerpo};return {pitar,paso(){${cuadro}}}`)(p,keys,joy,botonPito,ruidos,()=>{},t=>t)
const formas=[[()=>keys.KeyB=true,()=>keys.KeyB=false],[()=>joy.pito=true,()=>joy.pito=false],[()=>clases.add('held'),()=>clases.delete('held')]]
for(const [hundir,soltar] of formas){
 const antes={...cuenta}
 hundir();pitar();for(let i=0;i<90;i++)paso()
 assert.deepEqual([cuenta.suena-antes.suena,cuenta.para-antes.para],[1,0])
 soltar();paso();paso();assert.equal(cuenta.para-antes.para,1)
}
// Al bajarse o cambiar de carro calla aunque siga hundido.
for(const silla of [null,{}]){p.seat={};keys.KeyB=true;pitar();const n=cuenta.para;p.seat=silla;paso();assert.equal(cuenta.para,n+1)}
console.log('Pito: '+Object.keys(CORNETAS).length+' cornetas, sostenido y sin osciladores vivos')
