// node source/medir_huellas.mjs a05bafb
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
const antes=execFileSync('git',['show',`${ref}:dist/vida.js`],{cwd:raiz,encoding:'utf8'})
const ahora=await readFile(new URL('dist/vida.js',raiz),'utf8')
const paso=x=>T.MathUtils.smoothstep(x,0,1)
const fn=fuente=>new Function('T','min','max','paso','scene',`let sombra,hour=0;
 ${fuente.slice(fuente.indexOf('// Un solo dibujo por caminante.'),fuente.indexOf('// La escena recorre los huesos'))}
 ${fuente.slice(fuente.indexOf('function retirar(q){'),fuente.indexOf('const porDistancia='))}
 return {contacto,sombraSuela,retirar,scene,hora(h){hour=h}}`)(T,Math.min,Math.max,paso,new T.Scene())

function persona(api){
 const g=new T.Group(),cadera=new T.Object3D(),cabeza=new T.Object3D()
 const hueso=(padre,x,y,z)=>{const m=new T.Object3D();m.position.set(x,y,z);padre.add(m);return m}
 g.add(cadera,cabeza);cadera.position.y=.91;cabeza.position.y=1.63
 const piernas=[],brazos=[]
 for(const d of [-1,1]){
  const muslo=hueso(cadera,.16*d,0,0),tibia=hueso(muslo,0,-.45,0),pie=hueso(tibia,0,-.4,0)
  piernas.push({muslo,tibia,pie,suela:.025,aire:0,apoyo:0})
  const h=hueso(cabeza,d*.22,-.22,0),c=hueso(h,d*.12,-.24,0),m=hueso(c,d*.03,-.24,0)
  brazos.push({h,c,m})
 }
 const sombra=api.contacto()
 g.add(sombra);api.scene.add(g)
 return {g,cadera,cabeza,piernas,brazos,sombra,len:16,caida:0,
  material:new T.Material(),mix:{stopAllAction(){},uncacheRoot(){}}}
}

const versiones=[fn(antes),fn(ahora)],personas=versiones.map(api=>Array.from({length:18},()=>persona(api)))
const gpu=versiones.map(()=>new WeakMap()),bytes=[0,0],estaticos=[0,0]
function copiar(version,a,dinamico){
 const {array,version:revision}=a
 let estado=gpu[version].get(a)
 if(!estado){
  estado={revision,datos:array.slice()};gpu[version].set(a,estado)
  if(dinamico)bytes[version]+=array.byteLength
  else estaticos[version]+=array.byteLength
 }else if(estado.revision!==revision){
  for(const {start,count} of a.updateRanges.length?a.updateRanges:[{start:0,count:array.length}]){
   estado.datos.set(array.subarray(start,start+count),start)
   bytes[version]+=count*array.BYTES_PER_ELEMENT
  }
  a.clearUpdateRanges();estado.revision=revision
 }
 return estado.datos
}
let poses=0,muestras=0
for(let k=0;k<240;k++)for(let i=0;i<personas[0].length;i++){
 const sombraSol=i%3===0?1:i%3===1?.73:0
 const muestrasPose=[]
 for(const [v,api] of versiones.entries()){
  const q=personas[v][i]
  api.hora(k%2);q.g.userData.sombraSol=sombraSol
  q.caida=(k+i)%21<5?1:0
  q.g.position.set(k*.015,2,i*.67);q.g.rotation.y=.04*k
  for(const [l,pierna] of q.piernas.entries()){
   pierna.muslo.rotation.x=.33*Math.sin(k*.17+l*Math.PI)
   pierna.aire=Math.max(0,.12*Math.sin(k*.17+l*Math.PI));pierna.apoyo=.16*Math.sin(.19*k-l)
  }
  q.g.updateMatrixWorld()
  api.sombraSuela(q,.12,-.06,2+i*2.43,Math.sin(q.g.rotation.y),Math.cos(q.g.rotation.y))
  const g=q.sombra.geometry
  if(k%23===5)continue
  const indices=copiar(v,g.index,false),n=g.drawRange.count,vertices=4*n/6
  const atributos=Object.entries(g.attributes).map(([nombre,a])=>{
   const dinamico=nombre==='fuerza'||nombre==='position'
   const datos=copiar(v,a,dinamico).subarray(0,vertices*a.itemSize)
   assert.deepEqual(datos,a.array.subarray(0,datos.length))
   return [nombre,datos]
  })
  muestrasPose[v]={atributos,indices:indices.subarray(0,n),radio:g.boundingSphere.radius}
 }
 poses++
 if(muestrasPose.length){assert.deepEqual(muestrasPose[0],muestrasPose[1]);muestras++}
}
const [q,p]=personas[1],geo=q.sombra.geometry
assert.equal(geo.index,p.sombra.geometry.index)
assert.equal(geo.attributes.uv,p.sombra.geometry.attributes.uv)
assert.equal(geo.attributes.normal,p.sombra.geometry.attributes.normal)
assert.notEqual(geo.attributes.position,p.sombra.geometry.attributes.position)
assert.notEqual(geo.attributes.fuerza,p.sombra.geometry.attributes.fuerza)
let liberada=false
geo.addEventListener('dispose',()=>{assert.equal(geo.index,null);assert.equal(geo.attributes.normal,undefined);liberada=true})
versiones[1].retirar(q)
assert.ok(liberada&&p.sombra.geometry.index&&p.sombra.geometry.attributes.uv)
assert.equal(versiones[1].scene.children.length,17)
assert.ok(estaticos[1]<estaticos[0]&&bytes[1]<bytes[0])
const tiempos=[[],[]],lote=500
for(let r=0;r<18;r++)for(const v of r%2?[1,0]:[0,1]){
 const inicio=process.threadCpuUsage()
 const sombras=Array.from({length:lote},()=>versiones[v].contacto())
 const {user,system}=process.threadCpuUsage(inicio)
 if(r>=6)tiempos[v].push((user+system)/1000)
 assert.equal(sombras.at(-1).geometry.index.count,96)
}
console.log({poses,muestras,bytesEstaticos:estaticos,bytesDinamicos:bytes,loteCreacion:lote,
 medianaCpuCreacionMs:tiempos.map(a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)])})
