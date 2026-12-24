// node source/prueba_reconstruir.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {marcarActores,reconstruirGLSL} from '../dist/reconstruir.js'
import {reduccion,REDUCIDA} from '../dist/escala.js'
import {dieciocho} from '../dist/temporal.js'

// Sólo desde 3 Mpx; la dirección manda y un valor extraño la apaga.
assert.equal(reduccion(null,3456*1652),REDUCIDA)
assert.equal(reduccion(null,1920*1080),1)
for(const v of ['1','auto','.3','2'])assert.equal(reduccion(v,9e6),1)
assert.equal(reduccion('.75',1e6),.75)
// Dieciocho desvíos distintos, dentro del píxel y centrados.
const puntos=new Set()
let x=0,y=0
for(let i=0;i<36;i+=2){x+=dieciocho[i];y+=dieciocho[i+1];puntos.add(dieciocho[i]+','+dieciocho[i+1]);assert.ok(Math.abs(dieciocho[i])<.54&&Math.abs(dieciocho[i+1])<.54)}
assert.equal(puntos.size,18);assert.ok(Math.abs(x/18)<.002&&Math.abs(y/18)<.002)
// Se marca lo que se mueve por su cuenta, nunca un material de la ciudad.
const escena=new T.Scene(),geo=new T.BoxGeometry(),mats={acero:new T.MeshPhongMaterial(),auto:new T.MeshPhongMaterial()}
let activo=true
const visitar=marcarActores(T,escena,{},mats,()=>activo)
const malla=m=>new T.Mesh(geo,m),marca=m=>m.defines?.ACTOR===1
const cuadra=new T.Group();cuadra.userData.calleFija=true
const muro=new T.MeshPhongMaterial(),hondo=new T.Group();hondo.add(malla(muro));cuadra.add(hondo);cuadra.visible=false
escena.add(cuadra)
visitar()
const carro=new T.Group(),luna=new T.MeshPhongMaterial({transparent:true}),pintura=new T.MeshPhongMaterial()
carro.userData.auto=true;carro.add(malla(mats.auto),malla(pintura),malla(luna),malla(mats.acero),malla(muro))
escena.add(carro)
assert.ok(marca(mats.auto)&&marca(pintura),'Marcar antes del primer dibujo')
assert.ok(!marca(luna)&&!marca(mats.acero)&&!marca(muro),'No marcar vidrios ni materiales compartidos con la ciudad')
const puerta=malla(new T.MeshPhongMaterial()),quieto=malla(new T.MeshPhongMaterial());escena.add(puerta,quieto)
for(let i=0;i<30;i++)visitar()
puerta.position.x=1;escena.updateMatrixWorld()
for(let i=0;i<30;i++)visitar()
assert.ok(marca(puerta.material)&&!marca(quieto.material))
// Un clon pierde la marca: quien lo crea la repone. Apagado, nada cambia.
const clon=pintura.clone();assert.ok(!marca(clon));mats.marcarActor(clon);assert.ok(marca(clon))
activo=false
const apagado=new T.MeshPhongMaterial();mats.marcarActor(apagado);assert.ok(!marca(apagado))
const otro=new T.Group();otro.userData.peaton=true;otro.add(malla(new T.MeshPhongMaterial()));escena.add(otro)
assert.ok(!marca(otro.children[0].material))
assert.ok(/peso=max\(0\./.test(reconstruirGLSL('')),'El peso de la memoria no puede ser negativo')
console.log('Reconstrucción: umbral, desvíos y marca de lo que se mueve verificados.')

// «Nativa» explícita conserva la imagen completa incluso en una pantalla Retina.
const {calidadInicial,quiereReconstruccion}=await import('../dist/escala.js')
assert.equal(calidadInicial(null,'reconstruida',false),true)
assert.equal(quiereReconstruccion(null,'maxima'),false)
assert.equal(quiereReconstruccion('maxima','reconstruida'),false)
assert.equal(quiereReconstruccion('reconstruida','maxima'),true)
assert.equal(quiereReconstruccion(null,null),true)
