import {test} from 'node:test'
import assert from 'node:assert/strict'
import {crearAbordaje,rutaALaPuerta} from '../dist/abordaje.js'
import {crearPuerta,medidasPuerta,partirPuerta} from '../dist/puertaAuto.js'
import {crearCamaraAuto} from '../dist/camaraAuto.js'
import * as T from '../dist/three.module.min.js'

const carro={x:0,z:0,a:0}
function escena(x,z){
 const p={x,z,a:0,seat:null},subidos=[]
 const abordaje=crearAbordaje({p,entrar:c=>subidos.push(c)})
 function avanzar(segundos){
  for(let i=0;i<segundos*60;i++){
   const guia=abordaje.controlar(1/60,false)
   if(!guia)continue
   const v=(guia.correr?5.25:1.7)/60
   p.x+=v*(Math.sin(p.a)*guia.f+Math.cos(p.a)*guia.s)
   p.z+=v*(-Math.cos(p.a)*guia.f+Math.sin(p.a)*guia.s)
  }
 }
 return {p,abordaje,subidos,avanzar}
}

test('corre a la puerta del conductor y sube una sola vez',()=>{
 const {p,abordaje,subidos,avanzar}=escena(-5,2)
 assert.ok(abordaje.iniciar(carro))
 avanzar(4.5)
 assert.deepEqual(subidos,[carro])
 assert.ok(Math.hypot(p.x+1.3,p.z-.15)<.35)
 assert.ok(!abordaje.activo)
})
test('desde el lado derecho rodea el carro sin atravesarlo',()=>{
 const ruta=rutaALaPuerta({x:4,z:1},carro)
 assert.equal(ruta.length,3)
 assert.ok(Math.abs(ruta[0].z)>2.5&&Math.abs(ruta[1].z)>2.5&&ruta[2].x<-1)
})
test('moverse cancela la maniobra',()=>{
 const {abordaje,subidos}=escena(-5,0)
 abordaje.iniciar(carro)
 abordaje.controlar(1/60,false)
 abordaje.controlar(1/60,true)
 assert.ok(!abordaje.activo&&!subidos.length)
})
test('a la moto corre por su costado y se monta',()=>{
 const moto={x:0,z:0,a:0,ride:true}
 const {p,abordaje,subidos,avanzar}=escena(-4,0)
 assert.ok(abordaje.iniciar(moto))
 avanzar(4.5)
 assert.deepEqual(subidos,[moto])
 assert.ok(Math.abs(p.x+.65)<.45)
})
test('la cámara se queda antes de la pared y baja junto a la fachada',()=>{
 const camara=crearCamaraAuto((x,z,r)=>z+r>3)
 const d=camara.distancia(1/60,0,0,0,6.74)
 assert.ok(d<=3-.3&&d>2)
 assert.ok(camara.distancia(1/60,0,-20,0,6.74)<6.74)
 for(let i=0;i<120;i++)camara.alto(1/60,0,2.5,3.12)
 assert.ok(camara.alto(1/60,0,2.5,3.12)<2.4)
})
test('a buses y a carros en marcha se sube como antes',()=>{
 const {abordaje}=escena(-3,0)
 for(const q of [{tm:true},{avion:true},{x:0,z:0,a:0,marcha:4},null])assert.ok(!abordaje.iniciar(q))
})
test('con puerta: se abre, se cierra y se devuelve antes de entrar',()=>{
 const p={x:-1.3,z:-.1,a:0,seat:null},pasos=[]
 const abordaje=crearAbordaje({p,entrar:()=>pasos.push('entra'),
  abrirPuerta:()=>({mover:v=>pasos.push(v),quitar:()=>pasos.push('quita')})})
 abordaje.iniciar(carro)
 for(let i=0;i<170;i++)abordaje.controlar(1/60,false)
 assert.ok(pasos.includes(1))
 assert.deepEqual(pasos.slice(-3),[0,'quita','entra'])
})
test('la puerta se recorta sin perder superficie',()=>{
 const geo=new T.BoxGeometry(1.6,1.5,3.6,4,4,8).translate(0,.75,0)
 const {puerta,resto}=partirPuerta(T,geo,medidasPuerta([.7,.29,-1.2,1.2],1.5))
 const area=g=>{
  const v=[0,1,2].map(()=>new T.Vector3()),total=g.index?g.index.count:g.attributes.position.count
  let suma=0
  for(let i=0;i<total;i+=3){
   v.forEach((q,k)=>q.fromBufferAttribute(g.attributes.position,g.index?g.index.getX(i+k):i+k))
   suma+=new T.Triangle(...v).getArea()
  }
  return suma
 }
 assert.ok(area(puerta)>.5)
 assert.ok(Math.abs(area(puerta)+area(resto)-area(geo))<1e-4)
})
test('las motos y los carros sin puerta no intentan abrir nada',()=>{
 assert.equal(crearPuerta(T,{ride:true,dimensiones:{}}),null)
 assert.equal(crearPuerta(T,{real:'twingo'}),null)
})
test('al bajar va del puesto a donde quedó el jugador',()=>{
 const {p,abordaje,subidos}=escena(-1.72,0)
 assert.ok(abordaje.bajar(carro))
 assert.equal(abordaje.postura().coche.k,0)
 let ultima
 for(let i=0;i<170;i++){abordaje.controlar(1/60,false);ultima=abordaje.postura()??ultima}
 assert.ok(!abordaje.activo&&!subidos.length)
 assert.ok(Math.abs(ultima.x-p.x)<.05&&ultima.coche.k>.95)
})
test('si hay que salir por el otro lado no hay maniobra',()=>{
 assert.ok(!escena(1.72,0).abordaje.bajar(carro))
})
test('al bus se sube por la puerta derecha y desde el otro lado se rodea',()=>{
 const bus={x:0,z:0,a:0,bus:{puerta:3}}
 assert.equal(rutaALaPuerta({x:4,z:-3},bus).length,1)
 assert.equal(rutaALaPuerta({x:-4,z:0},bus).length,3)
 const {p,abordaje,subidos,avanzar}=escena(4,-3)
 abordaje.iniciar(bus)
 avanzar(5)
 assert.deepEqual(subidos,[bus])
 assert.ok(Math.abs(p.x-2.04)<.4)
})
