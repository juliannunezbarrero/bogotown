import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {prepararLuz,luzSectores} from '../dist/iluminacion.js'

const ruta=new URL('../dist/ciudad/luz_v1/',import.meta.url)
const indice=JSON.parse(await readFile(new URL('indice.json',ruta)))
const ids=Object.keys(indice)
for(const id of sectoresNorte)assert.ok(indice[id],id)
for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++)assert.ok(indice[i+'_'+j])
const esperar=()=>new Promise(r=>setImmediate(r))
function instalar(luz){
 const shader={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
 luz.instalar(shader)
 return shader.uniforms
}
const real=globalThis.fetch
try{
 const pedidos=[]
 globalThis.fetch=async (url,{signal})=>{
  const nombre=url.split('/').pop().split('?')[0]
  if(nombre.endsWith('.bin'))pedidos.push(nombre.slice(0,-4))
  const archivo=await readFile(new URL(nombre,ruta),{signal})
  if(nombre.endsWith('.bin')){
   const id=nombre.slice(0,-4)
   assert.equal(createHash('sha256').update(archivo).digest('hex').slice(0,12),indice[id])
  }
  return new Response(archivo)
 }
 const luz=await prepararLuz(T)
 const u=instalar(luz),tx=u.luzSectores.value
 assert.equal(tx.image.data.byteLength,1825200)
 assert.equal(tx.image.depth,9)
 luz.actualizar(0,-115)
 for(let n=0;n<400&&u.clavesGI.value.some(v=>!v.z);n++){
  await new Promise(r=>setTimeout(r,5))
  luz.actualizar(0,-115)
 }
 assert.equal(pedidos[0],'0_0')
 assert.equal(pedidos.length,9)
 assert.ok(u.clavesGI.value.every(v=>v.z>0))
 tx.clearLayerUpdates()
 tx.addLayerUpdate(1)
 const anterior=tx.version
 luz.restaurar()
 assert.equal(tx.version,anterior+1)
 assert.equal(tx.layerUpdates.size,9)
 luz.cambiar(1);assert.equal(u.horaGI.value,1)
 assert.equal(luz.alternar(),false)
 luz.actualizar(-8192,-2419);await esperar()
 assert.equal(pedidos.length,9)
 assert.equal(luz.alternar(),true)
 console.log('Nueve sectores locales, ambas horas y pausa verificadas')
}finally{globalThis.fetch=real}

// El transporte simulado entrega respuestas antiguas incluso tras abortar.
const peticiones=[]
function pedir(id,signal){
 return new Promise(resolve=>peticiones.push({id,signal,resolve}))
}
function datos(){
 const a=new Uint8Array(1825200/9+4)
 a.set([71,73,83,49])
 return a.buffer
}
const luz=luzSectores(T,indice,pedir),u=instalar(luz)
luz.actualizar(0,-115)
assert.equal(peticiones.length,2)
luz.actualizar(-32*256,-9*256-115)
assert.ok(peticiones.every(p=>p.signal.aborted))
for(const p of peticiones.splice(0))p.resolve(datos())
await esperar()
assert.ok(u.clavesGI.value.every(v=>!v.z))
const buffer=u.luzSectores.value.image.data
for(const id of ids){
 const [i,j]=id.split('_').map(Number)
 const k=((i%3+3)%3)+3*((j%3+3)%3)
 luz.actualizar(i*256,j*256-115)
 assert.ok(peticiones.length<=2)
 for(const p of peticiones.splice(0))p.resolve(datos())
 await esperar()
 const c=u.clavesGI.value[k]
 assert.ok(c.x===i&&c.y===j&&c.z>0,id)
 assert.equal(u.luzSectores.value.image.data,buffer)
 assert.ok(u.luzSectores.value.layerUpdates.size<=9)
}
console.log(ids.length+' centros verificados sin ampliar el búfer')

// Al avanzar se pide la luz antes de que el sector toque el radio visible.
{
 const pedidos=[]
 const luz=luzSectores(T,{'0_0':'actual','2_0':'adelante'},(id,signal)=>new Promise(resolve=>{
  pedidos.push({id,signal,resolve})
 }))
 const u=instalar(luz)
 luz.actualizar(0,-115,1000)
 pedidos[0].resolve(datos())
 await esperar()
 luz.actualizar(180,-115,4000)
 assert.equal(pedidos.length,1)
 luz.actualizar(192,-115,4200)
 assert.deepEqual(pedidos.map(p=>p.id),['0_0','2_0'])
 assert.ok(u.clavesGI.value[0].z>0)
 assert.equal(u.clavesGI.value[2].z,0)
 pedidos[1].resolve(datos())
 await esperar()
 luz.actualizar(235,-115,4900)
 assert.ok(u.clavesGI.value[2].z>0)
 assert.equal(pedidos[1].signal.aborted,false)
}

// Todos estos sectores compiten por la misma capa de GPU. Al volver a un
// sector reciente se recuperan exactamente ambos rebotes y el horizonte.
{
 const indicePrueba=Object.fromEntries(Array.from({length:25},(_,n)=>[`${3*n}_0`,'prueba']))
 const original=gunzipSync(await readFile(new URL('0_0.bin',ruta)))
 const pedidos=[]
 const luz=luzSectores(T,indicePrueba,async id=>{
  pedidos.push(id)
  return id==='0_0'?Uint8Array.from(original).buffer:datos()
 })
 const u=instalar(luz),tx=u.luzSectores.value,bytes=tx.image.data.byteLength/9
 async function visitar(n){
  tx.clearLayerUpdates()
  luz.actualizar(n*3*256,-115)
  await esperar()
  assert.deepEqual(u.clavesGI.value[0].toArray().slice(0,2),[3*n,0])
  assert.deepEqual([...tx.layerUpdates],[0])
 }
 await visitar(0)
 const primera=tx.image.data.slice(0,bytes)
 for(let n=1;n<24;n++)await visitar(n)
 await visitar(0)
 assert.equal(pedidos.length,24)
 assert.deepEqual(tx.image.data.subarray(0,bytes),primera)
 await visitar(24)
 await visitar(0)
 assert.equal(pedidos.length,25)
 await visitar(1)
 assert.equal(pedidos.length,26)
 assert.equal(pedidos.at(-1),'3_0')
 console.log('Caché de 24 sectores verificada, con reutilización exacta y descarte del menos reciente')
}

// Los dos cupos deben volver a estar disponibles si la red se queda colgada.
// Simular sólo los temporizadores de esta prueba, sin esperar diez segundos.
const programar=globalThis.setTimeout,cancelar=globalThis.clearTimeout,advertir=console.warn
try{
 const alarmas=new Set(),consultas=[],avisos=[]
 globalThis.setTimeout=(fn,ms)=>{assert.equal(ms,10000);alarmas.add(fn);return fn}
 globalThis.clearTimeout=fn=>alarmas.delete(fn)
 console.warn=msg=>avisos.push(msg)
 const lento=luzSectores(T,indice,(id,signal)=>new Promise((resolve,reject)=>{
  consultas.push({id,signal,resolve})
  signal.addEventListener('abort',()=>reject(signal.reason),{once:true})
 }))
 const antes=performance.now()
 lento.actualizar(0,-115,antes)
 assert.equal(alarmas.size,2)
 for(const fn of alarmas)fn()
 await esperar()
 assert.equal(alarmas.size,0)
 assert.equal(avisos.length,2)
 lento.actualizar(0,-115,antes+10001)
 assert.equal(new Set(consultas.map(p=>p.id)).size,4)
 for(const p of consultas.slice(-2))p.resolve(datos())
 await esperar()
 lento.actualizar(0,-115,antes+26000)
 assert.equal(consultas[4].id,'0_0')
 lento.alternar()
 await esperar()
 assert.equal(alarmas.size,0)
 assert.equal(avisos.length,2)
}finally{
 globalThis.setTimeout=programar;globalThis.clearTimeout=cancelar;console.warn=advertir
}

// El modo de comparación no consulta el índice. Un índice ausente también
// debe permitir iluminar la escena con los datos de la versión anterior.
try{
 const solicitudes=[]
 globalThis.fetch=async url=>{
  solicitudes.push(url)
  if(url.endsWith('indice.json'))return new Response('',{status:404})
  return new Response(await readFile(new URL('../dist/ciudad/iluminacion_v2.bin',import.meta.url)))
 }
 console.warn=()=>{}
 for(const modo of ['base',undefined]){
  solicitudes.length=0
  const u=instalar(await prepararLuz(T,modo))
  for(let i=0;i<400&&!u.hayLuzDifusa.value;i++)await new Promise(r=>setTimeout(r,5))
  assert.equal(u.hayLuzDifusa.value,1)
  assert.ok(u.reboteCalle.value.isDataTexture)
  assert.equal(solicitudes.length,modo==='base'?1:2)
  assert.equal(solicitudes.at(-1),'ciudad/iluminacion_v2.bin')
 }
}finally{globalThis.fetch=real;console.warn=advertir}
console.log('Plazos, reintentos y atlas de respaldo verificados')
