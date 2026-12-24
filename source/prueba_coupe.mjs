// Comprobar los dos caminos de preparación con el mismo paquete publicado.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {Worker as Hilo} from 'node:worker_threads'
import {prepararCupe} from '../dist/coupe.js'
import * as T from '../dist/three.module.min.js'
import {prueba} from './escena_autos.mjs'
const leer=n=>readFile(new URL('../dist/'+n,import.meta.url))
const info=JSON.parse(await leer('coupe.json'))
const paquete=Uint8Array.from(gunzipSync(await leer('calle/coupe.bin'))).buffer
const local=await prepararCupe(info,paquete)
let entregado=false,cerrado=false
// Adaptar sólo los eventos de Web Workers a worker_threads. El módulo
// enviado, sus buffers transferibles y la construcción de mallas son reales.
globalThis.Worker=class{
 constructor(url){
  this.hilo=new Hilo(`
   const {parentPort}=require('node:worker_threads')
   global.WorkerGlobalScope=class{}
   global.self=new WorkerGlobalScope()
   self.postMessage=(data,lista)=>parentPort.postMessage(data,lista)
   import(${JSON.stringify(url)}).then(()=>{
    parentPort.on('message',data=>self.onmessage({data}))
   })
  `,{eval:true})
  this.hilo.on('message',data=>{entregado=true;this.onmessage({data})})
  this.hilo.on('error',e=>this.onerror({message:e.message,preventDefault(){}}))
 }
 postMessage(data){this.hilo.postMessage(data)}
 terminate(){cerrado=true;this.hilo.terminate()}
}
try{
 const modelo=await prepararCupe(info,paquete)
 assert.ok(entregado&&cerrado)
 assert.deepEqual(modelo,local)
 assert.ok(paquete.byteLength>0)
 const camara=new T.PerspectiveCamera(71,1.6,.1,2000)
 const {cars,sports,mostrarAutos}=prueba(false,camara)
 sports(modelo)
 const q=cars[0]
 assert.equal(q.wheels.length,2)
 let tris=0
 for(const o of q.detalles)o.traverse(m=>{
  if(!m.isMesh)return
  const g=m.geometry
  assert.ok(g.attributes.position.array.every(Number.isFinite))
  assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
  tris+=g.index.count/3
 })
 assert.equal(tris,info.reduce((sum,p)=>sum+p[4]/3,0)+1026)
 assert.ok(tris<110000)
 assert.equal(q.silueta.geometry.index.count,6652*3)
 // Cambiar sólo la carrocería, incluso al alternar el nivel de detalle.
 const tonos=q.silueta.geometry.attributes.color
 const original=tonos.array.slice(),rojo=q.pintura.color.toArray().map(Math.fround)
 for(const hex of [0x265a9b,0xba3928]){
  q.repintar(hex)
  assert.equal(q.pintura.color.getHex(),hex)
  const nuevo=q.pintura.color.toArray().map(Math.fround)
  let pintados=0
  for(let i=0;i<original.length;i+=3){
   const chapa=rojo.every((v,k)=>v===original[i+k])
   if(chapa)pintados++
   for(let k=0;k<3;k++)assert.equal(tonos.array[i+k],chapa?nuevo[k]:original[i+k])
  }
  assert.ok(pintados>0&&pintados<tonos.count)
 }
 const mirar=d=>{
  camara.position.set(q.x,q.obj.position.y+2,q.z+d)
  mostrarAutos({x:q.x,z:q.z+d,seat:cars[1],v:28,a:0},.016)
 }
 mirar(105)
 assert.ok(q.silueta.visible&&q.detalles.every(o=>!o.visible))
 mirar(73)
 assert.ok(!q.silueta.visible&&q.detalles.every(o=>o.visible))
 mirar(-73)
 assert.ok(q.silueta.visible&&q.detalles.every(o=>!o.visible))
 mostrarAutos({x:q.x,z:q.z},.016)
 assert.ok(!q.silueta.visible&&q.detalles.every(o=>o.visible))
 console.log({tris,lejano:q.silueta.geometry.index.count/3,entregado,cerrado})
}finally{delete globalThis.Worker}
