// node source/prueba_movilidad.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prueba} from './escena_autos.mjs'
import * as T from '../dist/three.module.min.js'
import {prepararAutos} from '../dist/autosReales.js'
import {crearMovilidad,fase} from '../dist/movilidad.js'
import {senales} from '../dist/semaforos.js'
import {circular} from '../dist/rodantes.js'
// Al iniciar en la carrera 16 sólo entra la 93B (índice 1) en el radio de
// peatones. Ningún coche debería depender del orden de carga de las aceras.
for(const orden of [[1],[0],[1,0],[0,1]]){
 const inicio={x:5.45,z:-140.9},red=crearMovilidad([],[])
 const auto={x:95,z:-213,a:0,marcha:5}
 red.avanzar(inicio,.016)
 for(const cruce of orden){
  const z=cruce?-222.1:-7.3
  red.cruzar({x:87.9,z,u:103.3,f:0,cruce,vel:1.65,len:15.4},.016,inicio)
  red.avanzar(inicio,.016)
  assert.ok(red.regular(auto)>=0)
  assert.ok(red.regular({...auto,ride:true})>=0)
 }
 // El paso activo debe seguir frenando al tráfico, aun sin el otro paso.
 red.cruzar({x:87.9,z:-222.1,u:103.3,f:.5,cruce:1,vel:1.65,len:15.4},.016,inicio)
 assert.equal(red.regular({x:95.6,z:-219,a:0,marcha:3}),0)
}
await prepararAutos()
const {traffic,cars,scene,moveTraffic,circuitoLigero}=prueba(false)
const p={x:85,z:-103,a:0},m=p.movilidad=crearMovilidad(traffic,cars)
const dibujar=senales(T,scene,()=>0,m)
m.postes=3
const [cruce]=m.cruces
for(let t=0;t<96;t+=.125){
 assert.ok(!fase(t,cruce,true)||!fase(t,cruce,false))
 if(t%48>=36)assert.equal(fase(t,cruce,true)+fase(t,cruce,false),0)
}
const dt=1/60,pie={x:87.2,z:-7.3,u:102.6,f:0,cruce:0,vel:1.65,len:15.4}
const espera={f:0,len:3.51,vel:1.23}
let viajes=0
const ms=[]
let filas=0,recoge=0,cruzan=0,rojos=0,peatones=0
const antes=new Float64Array(traffic.length)
for(let i=0;i<60*144;i++){
 const tiempo=performance.now()
 m.avanzar(p,dt)
 for(let j=0;j<traffic.length;j++)antes[j]=traffic[j].z
 moveTraffic(dt,p)
 dibujar(p)
 const f=pie.f
 m.cruzar(pie,dt,p)
 if(m.pasajero(espera,dt))viajes++
 if(i>120)ms.push(performance.now()-tiempo)
 if((f===0||f===1)&&pie.f!==f){
  assert.ok(m.reloj%48>=36)
  peatones++
 }
 let fila=0
 for(const [j,q] of traffic.entries()){
  if(q.recogiendo){assert.ok(q.taxi&&q.marcha<.5);recoge++}
  if(q.r!==0&&q.r!==3)continue
  if(q.enFila&&q.marcha<.2&&q.z>2)fila++
  const linea=cruce.z+cruce.radio+q.contorno.largo-q.contorno.centro-.55
  if(antes[j]>=linea&&q.z<linea){
   cruzan++
   if(!fase(m.reloj,cruce,true))rojos++
  }
 }
 filas=Math.max(filas,fila)
}
assert.ok(viajes>0)
assert.ok(filas>=3&&cruzan>12&&recoge>120&&peatones>=2)
assert.equal(rojos,0)
assert.ok(scene.children.some(o=>o.name==='Semáforos'&&o.count>=24&&o.instanceMatrix.array.every(Number.isFinite)))
// No regular el tablero superior ni el deprimido por el cruce de superficie.
assert.equal(m.regular({x:96,z:12,a:0,nivel:-5.8}),Infinity)
assert.equal(m.regular({x:96,z:12,a:0,nivel:6}),Infinity)
console.log({filas,cruzan,rojos,peatones,recoge,p99Simulacion:ms.sort((a,b)=>a-b)[Math.floor(ms.length*.99)]})

// La moto puede pasar entre dos coches parados, pero espera si se cierra el hueco.
for(const libre of [true,false]){
 const obstaculos=[94.28,libre?97.59:96.9].map(x=>({x,z:28,a:0,obj:{visible:true}}))
 const p={x:88,z:0},m=p.movilidad=crearMovilidad(obstaculos,[])
 const moto={ride:true,tipo:'moto',turno:0,obj:new T.Group(),espera:0}
 m.ligeros.push(moto)
 const bloqueado=(x,z,r)=>obstaculos.some(o=>Math.abs(x-o.x)<1+r&&Math.abs(z-o.z)<2.2+r)
 for(let i=0;i<180;i++){
  m.avanzar(p,dt)
  circular(p,dt,false,null,null,bloqueado,()=>{},circuitoLigero)
  assert.ok(!bloqueado(moto.x,moto.z,.43))
 }
 assert.equal(moto.z<25,libre)
}
const fuente=readFileSync(new URL('../dist/control.js',import.meta.url),'utf8')
const modelo=new Function(fuente.slice(fuente.indexOf('const {cos'),fuente.indexOf('export const actor'))+
 fuente.slice(fuente.indexOf('function dinamica'),fuente.indexOf('export function step'))+';return {dinamica,soltar}')()
// Acelerando con la dirección cerrada debe ser posible doblar en la ciudad.
{
 const p={v:13,steer:0},c={obj:new T.Group()}
 modelo.soltar(p)
 let giro=0
 for(let i=0;i<105;i++)giro+=modelo.dinamica(p,c,1/60,1,1,false)
 assert.ok(giro>1.52&&p.v<10)
 for(let i=0;i<15;i++)modelo.dinamica(p,c,1/60,1,0,false)
 assert.ok(p.steer<.02)
}
function maniobra(c,hz){
 const p={v:0,steer:0};modelo.soltar(p);c.obj=new T.Group()
 for(let i=0;i<3*hz;i++)modelo.dinamica(p,c,1/hz,1,0,false)
 const v=p.v
 let giro=0
 for(let i=0;i<hz;i++)giro+=modelo.dinamica(p,c,1/hz,0,1,false)
 assert.ok(giro>0&&p.balance>0&&p.volante>0)
 for(let i=0;i<hz*4;i++)modelo.dinamica(p,c,1/hz,1,0,true)
 assert.equal(p.v,0)
 return {v,giro}
}
for(const c of [{},{sport:true},{especial:true},{ride:true,tipo:'bike'},{ride:true,tipo:'moto'}]){
 const a=maniobra(c,30),b=maniobra(c,120)
 assert.ok(Math.abs(a.v-b.v)<.12&&Math.abs(a.giro-b.giro)<.04)
}
assert.ok(maniobra({sport:true},60).v>maniobra({},60).v)
assert.ok(maniobra({especial:true},60).v<maniobra({},60).v)

// Frenada desde 54 km/h, con la misma pendiente y el mismo vehículo.
function frenada(agua,hz,pendiente=0){
 const p={v:15,steer:0},c={obj:{},inclinacionVial:pendiente}
 modelo.soltar(p)
 let metros=0
 for(let i=0;i<5*hz&&p.v>0;i++){
  const antes=p.v
  modelo.dinamica(p,c,1/hz,0,0,true,agua)
  metros+=(antes+p.v)/2/hz
 }
 assert.equal(p.v,0)
 for(let i=0;i<hz;i++)modelo.dinamica(p,c,1/hz,0,0,true,agua)
 assert.ok(Math.abs(p.empuje)<.02)
 return metros
}
const seco=frenada(0,120),lluvia=frenada(1,120)
assert.ok(seco<frenada(.42,120)&&frenada(.42,120)<lluvia)
assert.ok(frenada(0,120,-.1)>seco&&frenada(0,120,.1)<seco)
assert.ok(Math.abs(lluvia-frenada(1,30))<.1)
function curva(freno,agua){
 const p={v:17,steer:1}
 modelo.soltar(p)
 return modelo.dinamica(p,{obj:{},inclinacionVial:0},1/60,0,1,freno,agua)
}
assert.ok(curva(true,0)<curva(false,0)&&curva(false,1)<curva(false,0))
console.log({seco,lluvia})

// El piloto queda junto al chasis, a veces en otro carril. El carro
// que viene detrás debe verlo y el puente debe seguir libre.
{
 const m=crearMovilidad([],[]),p={x:900,z:900}
 const q={x:900,z:905,a:0,marcha:8}
 const o={activo:true,nivel:0,vuelco:{px:900,pz:901}}
 m.registrarCaida(o,true)
 m.avanzar(p,.01)
 assert.ok(m.regular(q)<1)
 assert.equal(m.regular({...q,nivel:6}),Infinity)
 assert.equal(m.regular({...q,x:904}),Infinity)
 o.vuelco.reincorporado=true
 m.avanzar(p,.01)
 assert.equal(m.regular(q),Infinity)
 const persona={g:{visible:true},px:900,pz:901,reaccion:{caida:true}}
 m.registrarCaida(persona,false)
 assert.ok(m.regular(q)<1)
 persona.g.visible=false
 m.avanzar(p,.01)
 assert.equal(m.regular(q),Infinity)
}
