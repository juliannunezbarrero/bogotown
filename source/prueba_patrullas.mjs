import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import {tr} from '../dist/idioma.js'
import {rutaPolicial} from '../dist/persecucion.js'
// Ejercicio de colisión y retirada con los vehículos y las geometrías reales.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {entradaCilindro} from '../dist/impactos.js'
import {prueba} from './escena_autos.mjs'
const leer=f=>readFileSync(new URL('../dist/'+f+'.js',import.meta.url),'utf8')
 .replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
function cargar(codigo,deps,api){
 deps={cierre,tocaSolido,esperaPaso,...deps}
 return new Function(...Object.keys(deps),codigo+'\nreturn {'+api+'}')(...Object.values(deps))
}
const {basePatrulla,distintivosPatrulla,enlazarManiobra}=prueba(false)
const fuente=basePatrulla()
fuente.contorno={ancho:1.04,largo:2.74,centro:.18,eje:1.7}
assert.ok(fuente.detalles.length&&!fuente.cerca)
assert.ok(fuente.detalles.every(m=>!m.visible))
const cars=[],traffic=[],espacio=leer('espacio')
// Una calle llana, sin buses ni obstáculos. Se conserva la ruta real de conducir.
const mapa=cargar(espacio.slice(espacio.indexOf('const patrullas='),espacio.indexOf('// Cruces entre el eje vial')),{
 cars,traffic,bloqueoFijo:()=>0,excavado:()=>false,offsetPaso:()=>-5,permitePaso:()=>true,buscarCalle:()=>true,colisionBus:null,
 abs:Math.abs,sin:Math.sin,cos:Math.cos
},'bloqueo,cabeAuto,patrullas')
const {bloqueo,cabeAuto,patrullas}=mapa
enlazarManiobra(cabeAuto,patrullas)
const {conducir}=cargar(leer('choques'),{cars,traffic,bloqueo,chocaPilar:()=>false},'conducir')
let angosta=false,cambios=0,liberados=0,compartidos=0,sirenas=0,avatares=0,angulo=0,llegaron=0
const personas=new Set()
const panel={classList:{toggle(){}},set hidden(v){cambios++}}
const document={createElement:()=>panel,head:{appendChild(){}}}
let multa=0,accesible=false,disparos=0,linea=true,ocultarApoyo=false
const arsenal={plata:100000,sumar:n=>{multa+=n}}
const {policia}=cargar(leer('policia'),{tr,...mapa,rutaPolicial,arsenal,pesos:String,basePatrulla,distintivosPatrulla,calleCercana:x=>[angosta?Math.abs(x)-2:-3,'Prueba',angulo],document},'policia')
const scene=new T.Scene(),p={x:0,z:0}
const {enemigos}=cargar(leer('enemigos'),{tr,protagonista:(T,scene,{persona}={})=>{
 avatares++;personas.add(persona);const raiz=new T.Group();scene.add(raiz)
 return {raiz,actualizar(){}}
},ARMAS:[{},{},{cadencia:.25,daño:30}],entradaCilindro,blocked:()=>false,sueloDePie:()=>0},'enemigos')
const agentes=enemigos({T,scene,p,altura:()=>0,salud:{dañar(){}},despejado:()=>linea,alDisparar:()=>disparos++})
const api=policia({T,scene,p,altura:()=>0,say(){},hud:{appendChild(){}},salud:{},enemigos:agentes,despejado:q=>linea&&!(ocultarApoyo&&q.seguimiento.apoyo),accesible:()=>accesible,
 ruidos:{sirena(){sirenas++;return {mover(){},parar(){sirenas--}}}}})
for(let i=0;i<600;i++)api.actualizar(.016,true)
assert.equal(cambios,1)
for(const m of fuente.detalles)for(const r of [m.geometry,m.material])r.addEventListener('dispose',()=>compartidos++)
for(let i=0;i<20;i++){
 angulo=i*Math.PI/10
 api.crimen('robo')
 for(let j=0;j<300&&!patrullas.length;j++)api.actualizar(.02,false)
 assert.equal(patrullas.length,1)
 const {x,z,g,a}=patrullas[0]
 assert.ok(g.getObjectByName('chapa').visible)
 assert.equal(g.getObjectByName('persona'),undefined)
 assert.equal(bloqueo(x,z,.3),1)
 assert.equal(bloqueo(x-2.83*Math.sin(a),z+2.83*Math.cos(a),.08),1)
 assert.equal(cabeAuto(x,z,a,{}),1)
 assert.equal(cabeAuto(x,z,a,{},0,[[]]),1)
 assert.equal(cabeAuto(x,z,a,{},-5),0)
 assert.equal(bloqueo(x,z,.3,null,true,5),0)
 for(const ride of [false,true]){
  const u=Math.sin(a),v=-Math.cos(a)
  const seat={x:x-6*u,z:z-6*v,a,ride},actor={seat,v:8}
  let golpe=0
  for(let k=59;k>=0&&!golpe;k--){
   const X=x-k*u*.1,Z=z-k*v*.1
   golpe=conducir(actor,X,Z,a,null,.016)
   if(!golpe)Object.assign(seat,{x:X,z:Z})
  }
  assert.equal(golpe,1)
  assert.ok(Math.hypot(x-seat.x,z-seat.z)>3)
 }
 // La patrulla llega andando y se detiene; los policías salen por las puertas
 // delanteras, a ~1 m del eje del carro, y quedan activos.
 const q=patrullas[0]
 for(let j=0;j<400&&!q.bajaron;j++)api.actualizar(.02,false)
 assert.ok(q.bajaron&&Math.hypot(q.x-q.fin.x,q.z-q.fin.z)<1e-6)
 if(q.llegada)llegaron++
 for(const e of q.agentes){
  const dx=e.x-q.x,dz=e.z-q.z,lateral=Math.abs(dx*Math.cos(q.a)+dz*Math.sin(q.a))
  assert.ok(e.activo&&lateral>.95&&lateral<1.1&&e.salir)
 }
 assert.ok(g.userData.recursos.length>=8)
 const antes=liberados
 for(const r of g.userData.recursos)r.addEventListener('dispose',()=>liberados++)
 api.limpiar()
 assert.equal(liberados-antes,g.userData.recursos.length)
 assert.equal(compartidos,0)
 assert.equal(sirenas,0)
 assert.equal(agentes.lista.length,0)
 assert.equal(scene.children.length,0)
 assert.equal(cabeAuto(x,z,a,{}),0)
}
assert.equal(avatares,2)
// Los policías usan su uniforme y la reserva no los mezcla con otros cuerpos.
assert.deepEqual([...personas],['policia01'])
assert.ok(llegaron>0)
console.log({patrullas:20,liberados,compartidos,avatares,sirenas,llegaron})

// Captura y fuego con un obstáculo interpuesto. La comprobación del tiro
// debe repetirse aunque la última observación aún no haya caducado.
for(const [tipo,n] of [['disparo',1],['peaton',2],['bajaPeaton',3],['policia',3],['bajaPolicia',4]]){
 api.crimen(tipo);assert.equal(api.estrellas,n);api.limpiar()
}
const puesto={x:0,z:-2,a:0,g:{visible:true}}
api.crimen('policia')
const guardia=api.incorporar(puesto)
assert.equal(api.incorporar(puesto),guardia)
assert.equal(puesto.g.visible,false)
guardia.persigue=false
guardia.espera=0
agentes.actualizar(.02)
assert.equal(disparos,1)
linea=false
guardia.espera=0
agentes.actualizar(.02)
assert.equal(disparos,1)
assert.equal(guardia.ve,false)
assert.equal(agentes.tocar(0,1,0,0,1,8),null)
const impacto=agentes.tocar(0,1,0,0,1,-8)
impacto.golpe(30);impacto.golpe(30)
assert.equal(guardia.vida,65)
for(let j=0;j<90;j++)api.actualizar(.02,true)
assert.equal(multa,0)
accesible=true
for(let j=0;j<90;j++)api.actualizar(.02,true)
assert.equal(multa,-15000)
assert.equal(api.estrellas,0)
assert.equal(agentes.lista.length,0)
assert.ok(puesto.g.visible&&!puesto.agente)

// Sin agentes operativos, una patrulla vacía no bloquea el relevo.
// El aviso de refuerzo tampoco reinicia la búsqueda indefinidamente.
api.crimen('bajaPolicia');api.crimen('bajaPolicia')
for(let j=0;j<1900;j++){
 for(const e of agentes.lista){e.ve=true;e.salir=null}
 api.actualizar(.02,false)
}
assert.equal(patrullas.length,5)
assert.equal(agentes.lista.filter(agentes.vivo).length,10)
for(const e of agentes.lista){e.vida=0;api.crimen('bajaPolicia')}
for(let j=0;j<450;j++)api.actualizar(.02,false)
assert.ok(agentes.lista.some(agentes.vivo))
assert.ok(patrullas.length<=5)
for(let j=0;j<1450;j++)api.actualizar(.02,false)
assert.equal(api.estrellas,0)
assert.equal(patrullas.length,0)
assert.equal(sirenas,0)
assert.equal(agentes.lista.length,0)
console.log('Cobertura, captura, guardias, búsqueda y relevo verificados')

// Persecución en calzada. El jugador también ocupa volumen en el tráfico.
const previos=scene.children.slice()
function arrancar(v=13,tipo='robo'){
 api.limpiar();linea=true;traffic.length=0
 const seat={x:0,z:0,a:0,nivel:0}
 traffic.push(seat)
 Object.assign(p,{...seat,seat,v})
 api.crimen(tipo)
}
function rodar(t,dt=.02,giro=0){
 for(let i=0;i<Math.round(t/dt);i++){
  p.a+=giro*dt
  p.x+=Math.sin(p.a)*p.v*dt;p.z-=Math.cos(p.a)*p.v*dt
  if(p.seat)Object.assign(p.seat,{x:p.x,z:p.z,a:p.a,nivel:p.nivel})
  api.actualizar(dt,false)
 }
}
arrancar()
rodar(5)
const movil=patrullas[0]
assert.ok(movil.seguimiento.ve&&!movil.bajaron&&sirenas===1)
assert.equal(bloqueo(movil.x,movil.z,.25,movil),0)
assert.equal(cabeAuto(movil.x,movil.z,0,movil),0)
assert.equal(cabeAuto(movil.x,movil.z,0,{}),1)
const origen=movil.z
rodar(5)
p.v=9
rodar(2,.02,Math.PI/4)
rodar(8,.08)
assert.ok(origen-movil.z>70&&movil.x>60&&Math.abs(movil.z-p.z)<.2)
assert.ok(Math.abs(movil.a-Math.PI/2)<.01)
assert.ok(!movil.bajaron&&movil.agentes.every(e=>!e.activo))
assert.ok(p.x-movil.x>6&&p.x-movil.x<21)
p.v=0;rodar(1)
assert.ok(!movil.bajaron)
rodar(5)
assert.ok(movil.bajaron&&movil.agentes.every(agentes.vivo))
assert.ok(p.x-movil.x>6&&p.x-movil.x<10)
api.limpiar()
assert.equal(sirenas,0)
assert.deepEqual(scene.children,previos)

// Un carro se cruza. Incluso en cuadros de 90 ms hay que esperar a
// que libere el carril antes de seguir, sin saltar al otro lado.
arrancar()
rodar(4.5)
const frenando=patrullas[0],obstaculo={x:0,z:frenando.z-16,a:0}
traffic.push(obstaculo)
rodar(2,.09)
assert.ok(frenando.z-obstaculo.z>=4.9&&frenando.z-obstaculo.z<10)
assert.ok(frenando.seguimiento.v<.1&&!frenando.bajaron)
traffic.pop()
rodar(4,.09)
assert.ok(frenando.z<obstaculo.z-12)
p.v=0;p.seat=null
rodar(10)
assert.ok(frenando.bajaron)

// Romper contacto corta la ruta en el último aviso. Al salir de la
// búsqueda no queda una patrulla invisible ni una sirena encendida.
arrancar()
rodar(5)
const perdida=patrullas[0],ultimo=p.z
linea=false
rodar(4)
assert.ok(!api.visto&&!perdida.seguimiento.ve&&perdida.z>=ultimo)
rodar(10)
assert.equal(api.estrellas,0)
assert.equal(sirenas,0)
arrancar(28)
rodar(28)
assert.equal(api.estrellas,0)
assert.equal(patrullas.length,0)
ocultarApoyo=true
arrancar(13,'peaton')
rodar(13)
const reten=patrullas.find(q=>q.reten)
assert.ok(reten&&reten.bajaron&&p.z-reten.z>20)
assert.equal(cabeAuto(reten.x,reten.z,p.a,{}),1)
assert.equal(cabeAuto(-Math.sign(reten.x)*3.65,reten.z,p.a,{}),0)
// En una calzada estrecha no debe colocarse el retén.
angosta=true
arrancar(13,'peaton')
rodar(23)
assert.equal(patrullas.length,2)
assert.ok(patrullas[0].seguimiento.ve&&!patrullas[1].seguimiento.ve)
assert.ok(patrullas.filter(q=>!q.reten).every(q=>!q.bajaron&&q.seguimiento.v>10))
assert.ok(patrullas[1].z-patrullas[0].z>=8)
assert.ok(patrullas[1].z-patrullas[0].z<23)
p.v=0;rodar(7)
assert.ok(patrullas.every(q=>q.bajaron))
assert.ok(patrullas[1].z-patrullas[0].z>=8)
ocultarApoyo=false;angosta=false

// Una vía elevada no puede soltar policías al nivel de la calle.
arrancar()
p.nivel=6;rodar(9)
p.v=0;rodar(7)
const elevada=patrullas[0]
assert.ok(!elevada.bajaron&&elevada.nivel===6)
assert.equal(bloqueo(elevada.x,elevada.z,.2),0)
assert.equal(bloqueo(elevada.x,elevada.z,.2,null,true,6),1)
// Cambiar de zona invalida el recorrido anterior.
p.x+=400
rodar(1)
assert.equal(patrullas.length,0)
api.limpiar()
assert.equal(agentes.lista.length,0)
assert.equal(sirenas,0)
console.log('Persecución, giro, tráfico, desembarco, fuga y refuerzos verificados')

// Al despachar no hay posición previa desde donde medir si se acerca a
// una moto. El volumen inicial completo debe estar libre.
{
 let ocupado=true
 const actor={x:0,z:0,nivel:0,v:12,seat:{},movilidad:{
  invade(q,x,z,a,aparicion,nivel){assert.equal(nivel,0);return ocupado&&aparicion}
 }}
 const ruta=rutaPolicial(actor,()=>0,()=>true)
 for(let i=0;i<45;i++){actor.z-=2;ruta.registrar()}
 assert.equal(ruta.salida({},false),null)
 ocupado=false
 assert.ok(ruta.salida({},false))
}
