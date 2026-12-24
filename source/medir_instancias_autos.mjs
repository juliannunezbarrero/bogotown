// node source/medir_instancias_autos.mjs b6e55d4
// Comprueba los datos efectivos de los lotes, incluidos rangos pendientes
// entre llamadas. Cuenta bytes de atributos que enviaría Three a WebGL.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarRelieve} from '../dist/relieve.js'
import {autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi} from '../dist/autosReales.js'
import {reflejar} from '../dist/metal.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión de referencia, por ejemplo b6e55d4')
const raiz=new URL('../',import.meta.url),dist=new URL('dist/',raiz)
const leer=n=>readFile(new URL(n,dist),'utf8')
const base=execFileSync('git',['show',`${ref}:dist/cars.js`],{cwd:raiz,encoding:'utf8'})
const [render,actual]=await Promise.all([leer('render.js'),leer('cars.js')])
const batch=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting')).replace('export ','')
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,dist)))
await cargarRelieve()
const gradiente=()=>({addColorStop(){}})
const ctx=new Proxy({createLinearGradient:gradiente,createRadialGradient:gradiente},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}

function mundo(codigo,mobile){
 const scene=new T.Scene(),mats={solid:{},steel:{},env:null}
 let semilla=0
 const deps={telefono:false,autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi,camera:new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),T,scene,mats,mobile,PI:Math.PI,reflejar,altura,hour:0,pick:a=>a[semilla++%a.length],clamp:T.MathUtils.clamp,
  V:(...p)=>new T.Vector3(...p),col:c=>new T.Color(c)}
 const fuente=codigo.replace(/^import .*$/gm,'').replace(/^export /gm,'')
 const api=new Function(...Object.keys(deps),batch+fuente+';return {cars,traffic,createCars,moveTraffic,mostrarAutos,ubicarAuto}')(...Object.values(deps))
 api.createCars()
 return {...api,scene,gpu:new WeakMap(),p:{x:5.45,z:-140.25,a:-1.45}}
}
function subir({scene,gpu},verificar){
 const lotes=[]
 let bytes=0
 for(const m of scene.children){
  if(!m.isInstancedMesh)continue
  const prefijos=[]
  if(m.visible)for(const atributo of [m.instanceMatrix,m.instanceColor]){
   if(!atributo)continue
   const {array,version,updateRanges}=atributo
   let e=gpu.get(atributo)
   if(!e){
    bytes+=array.byteLength
    e={version,datos:verificar?array.slice():null}
    gpu.set(atributo,e)
   }else if(version!==e.version){
    const rangos=updateRanges.length?updateRanges:[{start:0,count:array.length}]
    for(const {start,count} of rangos){
     assert.ok(start>=0&&start+count<=array.length)
     bytes+=count*array.BYTES_PER_ELEMENT
     if(verificar)e.datos.set(array.subarray(start,start+count),start)
    }
    e.version=version
    atributo.clearUpdateRanges()
   }
   if(verificar){
    const esperado=array.subarray(0,m.count*atributo.itemSize)
    const subido=e.datos.subarray(0,esperado.length)
    assert.deepEqual(subido,esperado)
    prefijos.push(subido)
   }
  }
  if(verificar)lotes.push({visible:m.visible,count:m.count,prefijos})
 }
 return {lotes,bytes}
}
const cuadros=720,dt=1/60
function cuadro(e,i){
 const {p}=e
 p.x=i<240?5.45+i*.083:i<480?486+(i-240)*.19:-85+(i-480)*.12
 p.z=-140.25+21*Math.sin(i/73)
 p.a=.5*Math.sin(i/105)-1.45
 if(i===380||i===661)e.cars[0].pintura.color.setHex(i===380?0x2957a1:0x6a5b03)
 if(i===510)e.ubicarAuto(e.cars[0],p.x+44.9,p.z-22.1,-.34)
 if(i===187||i===210)e.cars[2].obj.visible=i===210
 e.moveTraffic(dt,p)
 const inicio=performance.now()
 e.mostrarAutos(p,dt)
 // Una segunda petición anterior al dibujo no puede borrar rangos vigentes.
 if(i%44===5)e.mostrarAutos(p,0)
 return performance.now()-inicio
}
const mediana=datos=>datos.sort((a,b)=>a-b)[Math.floor(datos.length/2)]
for(const mobile of [true,false]){
 const equivalentes=[mundo(base,mobile),mundo(actual,mobile)],comparaciones=[[],[]]
 let verificados=0
 for(let i=0;i<cuadros;i++){
  for(const e of equivalentes)cuadro(e,i)
  if(i%29===6)continue
  const [a,b]=equivalentes.map(e=>subir(e,true))
  assert.deepEqual(a.lotes,b.lotes,`Cuadro ${i}, móvil ${mobile}`)
  verificados++
 }
 for(let r=0;r<12;r++)for(const i of r%2?[1,0]:[0,1]){
  const e=mundo(i?actual:base,mobile)
  let duracion=0,bytes=0
  for(let j=0;j<cuadros;j++){
   const ms=cuadro(e,j)
   const actual=subir(e,false)
   if(j>=60){duracion+=ms;bytes+=actual.bytes}
  }
  if(r>=4)comparaciones[i].push({ms:duracion/(cuadros-60),bytes})
 }
 const [antes,despues]=comparaciones.map(rondas=>({cpuMsPorCuadro:mediana(rondas.map(r=>r.ms)),bytesSubidos:mediana(rondas.map(r=>r.bytes))}))
 console.log({mobile,cuadrosVerificados:verificados,cuadrosMedidosPorLote:cuadros-60,antes,despues})
}
