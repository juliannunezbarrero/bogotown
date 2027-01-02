import assert from 'node:assert/strict'
import {faseAcceso,duracionTurno,duracionCiclo,esCruceCali72,accesoDeRumbo,giroEnCruce} from './calle72Occidente/planSemaforos.mjs'
import {peatonCali72,paradasCali72} from '../dist/semaforoCali72.js'
import {crearMovilidad} from '../dist/movilidad.js'
import {semaforo,senales} from '../dist/semaforos.js'
import * as T from '../dist/three.module.min.js'

assert.equal(duracionTurno,65)
assert.equal(duracionCiclo,272)
for(let acceso=0;acceso<4;acceso++){
 const inicio=acceso*duracionTurno
 for(const [t,giro,esperado] of [[0,true,2],[29.99,true,2],[30,true,1],[33,true,0],
  [0,false,2],[59.99,false,2],[60,false,1],[63,false,0],[64.99,false,0]])
  assert.equal(faseAcceso(inicio+t,acceso,giro),giro&&acceso===1?0:esperado)
 for(let t=0;t<duracionTurno;t++)for(let otro=0;otro<4;otro++)if(otro!==acceso){
  assert.equal(faseAcceso(inicio+t,otro),0)
  assert.equal(faseAcceso(inicio+t,otro,true),0)
 }
}
assert.equal(faseAcceso(duracionCiclo,0),2)
for(const [u,v,k] of [[0,-1,0],[1,0,1],[0,1,2],[-1,0,3]])assert.equal(accesoDeRumbo(u,v),k)
for(const [x,z] of [[-6192.2,866.9],[-6177.4,869.6],[-6191.7,856.7],[-6177,859.7]])assert.ok(esCruceCali72(x,z))
assert.ok(!esCruceCali72(-6207,864))
const tramo=(u,v,x,z)=>({s:{u,v,b:{x,z}}})
const llegada=tramo(0,-1,-6177,859.7)
assert.ok(giroEnCruce([llegada,tramo(-1,0,-6200,860)],0))
assert.ok(!giroEnCruce([llegada,tramo(1,0,-6150,860)],0))
assert.ok(!giroEnCruce([llegada,tramo(0,-1,-6177,830)],0))
for(let t=260;t<270;t++){
 assert.ok(peatonCali72(t)>0)
 for(let a=0;a<4;a++)assert.equal(faseAcceso(t,a),0)
}
assert.equal(peatonCali72(270),0)
// La misma línea de parada permite seguir, pero detiene el giro ya en rojo.
const m=crearMovilidad([],[]),q={x:-6177,z:891,a:0,marcha:0}
const cruce={x:-6185,z:863,u:0,v:-1,radio:8,desfase:0}
m.accesos.push({x:-6177,z:875,u:0,v:-1,ancho:5,principal:true,cruce})
m.avanzar(q,34)
assert.ok(Number.isFinite(m.regular(q,{pasos:[llegada,tramo(-1,0,-6200,860)],i:0})))
assert.equal(m.regular(q,{pasos:[llegada,tramo(0,-1,-6177,830)],i:0}),Infinity)
// Los giros permitidos tienen cabeza propia en el poste lateral.
const caras=[]
semaforo({face(){},box(){},rod(){}},-6191,843,1,0,{r:5.18,clase:2,u:0,v:-1,unico:true},[],2,caras)
const tipos=[]
for(let i=4;i<caras.length;i+=7)tipos.push(caras[i])
assert.ok(tipos.includes(6)&&tipos.includes(0),'giro y frente en el poste lateral')
assert.equal(caras.lineas.get(0),caras.lineas.get(7))
globalThis.document??={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}
const escena=new T.Scene(),grupo=new T.Group(),control=crearMovilidad([],[]),jugador={x:-6185,z:863}
grupo.userData.semaforos=caras;escena.add(grupo)
control.avanzar(jugador,34);control.cruces.push(cruce)
const pintar=senales(T,escena,()=>0,control)
pintar(jugador)
const luces=escena.children.find(o=>o.name==='Semáforos'&&o.geometry.attributes.celda)
const atlas=luces.geometry.attributes.celda.array
for(let i=0;i<caras.length/7;i++){
 const tipo=caras[i*7+4],estado=[0,1,2].find(k=>atlas[3*i+k]===0)
 if(tipo===6)assert.equal(estado,0,'giro en rojo a los 34 segundos')
 if(tipo===0||tipo===1)assert.equal(estado,2,'frente en verde a los 34 segundos')
}
assert.equal(paradasCali72.length,4)
const prohibido=[]
semaforo({face(){},box(){},rod(){}},-6207,864,0,1,{r:5.18,clase:2,u:1,v:0,unico:true},[],2,prohibido)
for(let i=4;i<prohibido.length;i+=7)assert.notEqual(prohibido[i],6,'sin cabeza de giro prohibido')
// Una cola detenida en el cruce impide entrar en verde; una vez despejada,
// el coche puede avanzar. Si ya cruzó la línea, se le deja salir.
const bloqueo={x:-6177,z:863,marcha:0,obj:{visible:true}},transito=[bloqueo],cola=crearMovilidad(transito,[])
const viajero={x:-6177,z:891,a:0,marcha:0}
cola.accesos.push({x:-6177,z:875,u:0,v:-1,ancho:5,principal:true,cruce})
assert.ok(Number.isFinite(cola.regular(viajero,{pasos:[llegada,tramo(0,-1,-6177,830)],i:0})))
transito.length=0
assert.equal(cola.regular(viajero,{pasos:[llegada,tramo(0,-1,-6177,830)],i:0}),Infinity)
transito.push(bloqueo)
assert.equal(cola.regular({...viajero,z:882},{pasos:[llegada,tramo(0,-1,-6177,830)],i:0}),Infinity)
// Un vehículo que ya giró en la caja no obedece un segundo semáforo rojo
// correspondiente a otro nodo de la misma intersección.
const salir=crearMovilidad([],[]),coche={x:-6184,z:863,a:Math.PI/2,marcha:3}
salir.accesos.push({x:-6207.2,z:864.1,u:1,v:0,ancho:5,principal:true,cruce})
assert.equal(salir.regular(coche),Infinity)
// Cada acceso se mide desde su propia calzada, no desde el eje del separador.
for(const [x,z,a,u,v] of [[-6177,891,0,0,-1],[-6213,864.1,Math.PI/2,1,0],[-6192,836,Math.PI,0,1],[-6161,861.7,-Math.PI/2,-1,0]]){
 const control=crearMovilidad([],[]),auto={x,z,a,marcha:0}
 control.accesos.push({x,z,u,v,ancho:5,principal:true,cruce})
 control.avanzar(auto,68)
 const turno=accesoDeRumbo(u,v)
 if(turno!==1){assert.ok(Number.isFinite(control.regular(auto)),`acceso ${turno} debe detenerse en rojo`);assert.equal(auto.prioridadCali72,false)}
 else{assert.equal(control.regular(auto),Infinity,'acceso con verde puede continuar');assert.equal(auto.prioridadCali72,true)}
}
