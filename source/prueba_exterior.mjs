import {numeroCarriles} from '../dist/demarcacion.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {viasTransito94} from '../dist/sentidos94.js'
import {offset94} from '../dist/hundido.js'

const fuente=(await readFile(new URL('../dist/transito.js',import.meta.url),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const auto=(x=1e5,z=1e5,a=0)=>({x,z,a,nivel:0,exterior:true,obj:{visible:x<1e5,rotation:{}}})
function entorno(cars=[]){
 const q=auto(),traffic=[q]
 const cabeAuto=(x,z,a,excepto,nivel)=>[...cars,...traffic].some(c=>{
  if(c===excepto||Math.abs(c.nivel-nivel)>2.4)return false
  const dx=x-c.x,dz=z-c.z,dif=c.a-a
  const ancho=.99*(1+Math.abs(Math.cos(dif)))+2.24*Math.abs(Math.sin(dif))
  const largo=2.24*(1+Math.abs(Math.cos(dif)))+.99*Math.abs(Math.sin(dif))
  return Math.abs(dx*Math.cos(a)+dz*Math.sin(a))<ancho&&Math.abs(dx*Math.sin(a)-dz*Math.cos(a))<largo
 })
 const ubicarAuto=(v,x,z,a)=>Object.assign(v,{x,z,a,nivel:offset94(x,z,a,v.subterraneo?-5.8:0)})
 const deps={pasoDeRuta,offsetPuente,traffic,cars,cabeAuto,ubicarAuto,offset94,enCarrilTM:()=>false,numeroCarriles,viasTransito94,moveTraffic:()=>{},mostrarAutos:()=>{},
  ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false}
 const api=new Function(...Object.keys(deps),fuente+
  ';return {simular,colocar,construir,ruta,zonaExterior,limpiarTransito,desde:(x,z)=>nodos.get(claveNodo(x,z)).salidas[0]}')(...Object.values(deps))
 return {...api,q,cabeAuto,traffic}
}
const via=(ancho,eje,nombre='Avenida de prueba')=>[ancho,2,nombre,eje,1]
function probarBloqueo({ancho,ramal=[],obstaculo,final,tarde=false}){
 const qQuieto=auto(500+(ancho>455?.92:0),obstaculo,Math.PI)
 const e=entorno([qQuieto])
 const {q}=e
 const p={x:527,z:-4,a:-.4}
 const datos=[[[via(ancho,[[500,0],[500,40],[500,105],[500,170]]),...ramal]]]
 e.construir(datos)
 assert.ok(e.colocar(q,p,{s:e.desde(500,0),d:17}),'Incorporación al carril')
 if(tarde)qQuieto.z=200
 let reversa=false,segundosQuieto=0
 for(let f=0;f<1800;f++){
  const {x,z}=q
  if(tarde&&z>=obstaculo-6.5)qQuieto.z=obstaculo
  e.simular(p,1/60,datos)
  if(q.z<z-.003)reversa=true
  const paso=Math.hypot(q.x-x,q.z-z)
  assert.ok(q.obj.visible&&paso<.25,'La maniobra conserva continuidad y visibilidad')
  assert.ok(!e.cabeAuto(q.x,q.z,q.a,q,q.nivel),'Sin contacto con el coche parado')
  segundosQuieto=paso<.002?segundosQuieto+1/60:0
  assert.ok(segundosQuieto<5,`El atasco no se resolvió en ${q.x},${q.z}`)
  if(final(q))return {reversa}
 }
 assert.fail(`El coche no encontró salida en ${q.x},${q.z}`)
}
const adelantamiento=probarBloqueo({ancho:520,obstaculo:48,final:q=>q.z>70})
assert.ok(!adelantamiento.reversa,'Con visibilidad anticipa el cambio de carril')
const tarde=probarBloqueo({ancho:520,obstaculo:48,final:q=>q.z>70,tarde:true})
assert.ok(tarde.reversa,'Retrocede para ganar espacio ante un bloqueo repentino')
probarBloqueo({ancho:238,obstaculo:46,final:q=>q.x>525,
 ramal:[via(238,[[500,40],[508,43],[520,52],[539,72],[559,92]],'Salida lateral')]})

// Dos coches a la par. Comprobar ambos anchos, la lateral sobre el
// pavimento y la incorporación sin desapariciones ni contacto.
for(const cm of [518,676]){
 const e=entorno(),otro=auto(),p={x:528,z:-4,a:Math.PI}
 const datos=[[[via(cm,[[500,0],[500,65],[500,145]]),via(360,[[500,145],[500,275]])]]]
 e.traffic.push(otro)
 e.construir(datos)
 const s=e.desde(500,0),n=Math.round(cm/176)
 assert.ok(e.colocar(e.q,p,{s,d:23}))
 assert.ok(e.colocar(otro,p,{s,d:23,extra:true}))
 for(const q of e.traffic){
  const k=(500-q.x+cm/100)/(2*cm/100/n)
  assert.ok(Math.abs(k%1-.5)<.001,'Centro del carril pintado')
 }
 for(let f=0;f<900&&e.traffic.some(q=>q.z<162);f++){
  const antes=e.traffic.map(q=>[q.x,q.z])
  e.simular(p,1/30,datos)
  for(const [i,q] of e.traffic.entries()){
   assert.ok(q.obj.visible&&Math.hypot(q.x-antes[i][0],q.z-antes[i][1])<.55)
   assert.ok(!e.cabeAuto(q.x,q.z,q.a,q,0),'Incorporación sin roce')
  }
 }
 assert.ok(e.traffic.every(q=>q.z>=162),'Ambas filas salen del estrechamiento')
}

// Ramales de la Diagonal 92 en -2_1. Dos carros llegan casi a la
// par por ejes distintos. Antes podían cerrarse el paso mutuamente.
{
 const e=entorno(),otro=auto(),p={x:-643,z:24,a:2.65}
 const union=[-604.6,59.4]
 const datos=[[[via(238,[[-626.3,114],union]),via(360,[[-640,118.2],union]),
   via(518,[union,[-577,13],[-520,-83]])]]]
 e.traffic.push(otro)
 e.construir(datos)
 for(const [q,x,z] of [[e.q,-626.3,114],[otro,-640,118.2]]){
  const s=e.desde(x,z)
  assert.ok(e.colocar(q,p,{s,d:s.l-55}))
 }
 for(let i=0;i<450&&e.traffic.some(q=>q.z>42);i++){
  e.simular(p,1/30,datos)
  for(const q of e.traffic){
   assert.ok(q.obj.visible)
   assert.ok(!e.cabeAuto(q.x,q.z,q.a,q,0))
  }
 }
 assert.ok(e.traffic.every(q=>q.z<=42),'El enlace de la 92 debe desocuparse')
}

const datos=await Promise.all(['-2_0','-2_-1','-1_0','-1_-1','-1_-2'].map(async id=>{
 const binario=await readFile(new URL(`../dist/ciudad/${id}.bin`,import.meta.url))
 return [JSON.parse(gunzipSync(binario))[0].map(([w,t,n,eje,u])=>[w,t,n,eje.map(p=>p.map(v=>v/10)),u])]
}))
const e=entorno()
assert.ok(e.zonaExterior(-266.1,-336.2),'Aproximación oriental de la Calle 94')
assert.ok(!e.zonaExterior(100,-115),'El núcleo conserva su simulación')
e.construir(datos)
const eje=e.desde(-413,-321.5),salidas=new Set()
for(let i=1;i<=70;i++){
 const pasos=e.ruta(eje,0,Math.imul(i,0x9e3779b9)).pasos
 const salida=pasos.find(({s},j)=>j>0&&pasos[j-1].s.subterraneo&&s.subterraneo===false)
 if(salida)salidas.add([salida.s.a.x,salida.s.a.z].join(','))
}
assert.equal(salidas.size,3,'Los conductores de la glorieta usan sus tres salidas')

const p={x:-453,z:-260,a:0,nivel:0}
e.q.tomado=true;e.q.salud=18;e.q.nx=32
assert.ok(e.colocar(e.q,p,{s:e.desde(-384,-257),d:.5}))
assert.equal(e.q.tomado,false)
assert.equal(e.q.salud,100)
assert.equal(e.q.nivel,-5.8)
assert.ok(e.q.subterraneo)
e.q.desplazado=true;e.q.tomado=true;e.q.salud=75
p.seat=e.q;p.x=e.q.x+700
const antes=[e.q.x,e.q.z]
e.simular(p,1/60,datos)
assert.deepEqual([e.q.x,e.q.z],antes,'El coche ocupado no entra en el reciclaje')
assert.ok(e.q.obj.visible&&e.q.tomado&&e.q.salud===75)
e.limpiarTransito(p.seat)
assert.deepEqual([e.q.x,e.q.z],antes,'La limpieza protege el coche ocupado')
console.log('Adelantamiento, desvío, sentido de la glorieta y conservación del coche del jugador verificados.')
