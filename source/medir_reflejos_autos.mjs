// node source/medir_reflejos_autos.mjs 888bd7f
// Modelos del juego con las poses intermedias entre fuera y dentro del radio
// de 42 m. Se mide preparar las mallas de los actores, sin rasterización.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {moviles} from '../dist/moviles.js'
import {cargarRelieve} from '../dist/relieve.js'
import {autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi} from '../dist/autosReales.js'
import {reflejar} from '../dist/metal.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión de referencia, por ejemplo 888bd7f')
const repo=new URL('../',import.meta.url),dist=new URL('dist/',repo)
const texto=n=>readFile(new URL(n,dist),'utf8')
const codigoAnterior=execFileSync('git',['show',`${ref}:dist/moviles.js`],{cwd:repo,encoding:'utf8'})
const previo=new Function(codigoAnterior.replace(/^export /gm,'')+';return moviles')()
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,dist)))
await cargarRelieve()
const gradiente=()=>({addColorStop(){}})
const ctx=new Proxy({createLinearGradient:gradiente,createRadialGradient:gradiente},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const [render,cars]=await Promise.all([texto('render.js'),texto('cars.js')])
const codigo=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting')).replace('export ','')+
 cars.replace(/^import .*$/gm,'').replace(/^export /gm,'')
const escena=new T.Scene(),mats={solid:{},steel:{},env:null,sonda:{sombras:{incluir(){},retirar(){}}}}
let semilla=0
const deps={telefono:false,autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi,camera:new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),T,scene:escena,mats,mobile:true,PI:Math.PI,reflejar,
 altura:(await import('../dist/relieve.js')).altura,hour:0,pick:a=>a[semilla++%a.length],clamp:T.MathUtils.clamp,
 V:(...p)=>new T.Vector3(...p),col:c=>new T.Color(c)}
const modelo=new Function(...Object.keys(deps),codigo+';return {createCars,cars,traffic}')(...Object.values(deps))
modelo.createCars()
const coches=[...modelo.cars,...modelo.traffic].map(t=>t.obj)
const cam=new T.PerspectiveCamera(76,16/9,.085,17000),total=[[],[]],picos=[[],[]]
function medir(crear){
 for(const o of coches)o.visible=false
 const copia=new T.Scene(),ver=crear(T,escena,copia,mats,cam),pasos=[]
 for(let j=0;j<coches.length;j+=9){
  for(let i=j;i<Math.min(coches.length,j+9);i++){
   coches[i].position.set(4+i%23,1,-i%18)
   coches[i].visible=true
  }
  escena.updateMatrixWorld()
  const inicio=performance.now();ver(0);pasos.push(performance.now()-inicio)
 }
 const hash=createHash('sha256')
 let bytes=0,mallas=0
 for(const o of copia.children){
  if(!o.geometry.index||!o.material.vertexColors)continue
  mallas++
  hash.update(JSON.stringify(o.geometry.boundingSphere))
  for(const a of [o.geometry.index,...Object.values(o.geometry.attributes)]){
   hash.update(a.array.constructor.name);hash.update(a.array);bytes+=a.array.byteLength
  }
 }
 ver.dispose()
 return {pasos,comparacion:{hash:hash.digest('hex'),bytes,mallas}}
}
const fns=[previo,moviles],huellas=[]
for(let r=0;r<17;r++)for(const i of r%2?[1,0]:[0,1]){
 const {pasos,comparacion}=medir(fns[i])
 if(!r)huellas[i]=comparacion
 else assert.deepEqual(comparacion,huellas[i])
 if(r>=5){total[i].push(pasos.reduce((a,b)=>a+b,0));picos[i].push(Math.max(...pasos))}
}
assert.deepEqual(huellas[0],huellas[1])
assert.equal(huellas[0].mallas,coches.length)
const mediana=datos=>datos.sort((a,b)=>a-b)[Math.floor(datos.length/2)]
console.log({vehiculos:coches.length,bytesIdenticos:huellas[0].bytes,
 medianaMsTotal:total.map(mediana),medianaMsTurnoMasLargo:picos.map(mediana)})
