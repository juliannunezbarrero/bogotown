import {prueba} from './escena_autos.mjs'
import {prepararAutos,autoListo} from '../dist/autosReales.js'
import * as T from '../dist/three.module.min.js'
import {setTimeout as espera} from 'node:timers/promises'
// Simular una respuesta tardía sin depender del tiempo de reloj del equipo.
// node source/prueba_anticipo_auto.mjs 1.85 [quieto]
import assert from 'node:assert/strict'
const leer=globalThis.fetch

await prepararAutos()
const modelo='picanto3',a=Number(process.argv[2]??1.85),parqueado=process.argv[3]==='quieto'
const camara=new T.PerspectiveCamera(71,1.6,.1,2000)
camara.position.set(0,2,0)
const {traffic,cars,ampliar,ubicarAuto,mostrarAutos}=prueba(false,camara,{env:new T.CubeTexture(),sonda:{value:{}}})
const taxi=parqueado?ampliar(140).find(q=>q.real===modelo):traffic.find(q=>q.real===modelo)
for(const q of [...traffic,...cars])q.obj.visible=q===taxi
taxi.obj.visible=true
taxi.marcha=parqueado?0:40/3.6
let pedido,abrir,n,activo,first
const promesa=new Promise(r=>abrir=r)
globalThis.fetch=async url=>{pedido=n;await promesa;return leer(url)}
const vel=(parqueado?100:140)/3.6
const p={x:0,z:0,v:100/3.6,a:0,seat:{}}
for(n=0;n<650;n++){
 const d=248-vel*n/60
 if(d<=0)break
 if(pedido!=null&&!activo&&n-pedido>=a*60){
  abrir();activo=true
  for(let i=0;i<50&&!autoListo(modelo,false);i++)await espera(5)
 }
 ubicarAuto(taxi,0,-d,Math.PI)
 mostrarAutos(p,1/60)
 if(taxi.cerca){first=d;break}
}
assert.ok(pedido>=0,'se pidió la malla')
const solicitud=248-vel*pedido/60
console.log({parqueado,demora:a,solicitud,detalle:first})
if(a<=1.85){
 assert.ok(solicitud>(parqueado?145:175))
 assert.ok(first>(parqueado?68:74),'cargar antes de que el vehículo esté encima')
}
