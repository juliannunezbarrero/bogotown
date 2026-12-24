// node source/medir_tubos.mjs 7ff4e56
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {preparar} from './prueba_carga.mjs'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url),extraer=s=>s.slice(s.indexOf('export class Batch'),s.indexOf('export function lighting'))
const codigo=[execFileSync('git',['show',`${ref}:dist/render.js`],{cwd:raiz,encoding:'utf8'}),
 await readFile(new URL('dist/render.js',raiz),'utf8')].map(extraer)
const p=(a,f)=>a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*f)-1]
const resumen=a=>({p50:p(a,.5),p95:p(a,.95),p99:p(a,.99)})
function firma(grupo){
 const h=createHash('sha256')
 let caras=0
 grupo.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry
  h.update(JSON.stringify([o.name,o.material.name,o.castShadow,o.receiveShadow,g.boundingBox,g.boundingSphere,g.drawRange]))
  for(const a of [g.index,...Object.values(g.attributes)])if(a)h.update(a.array)
  caras+=(g.index?.count??g.attributes.position.count)/3
 })
 return {hash:h.digest('hex'),caras}
}
function liberar(g){g.traverse(o=>o.geometry?.dispose());g.clear()}

const scene=new T.Scene(),material=new T.MeshBasicMaterial(),mats={solid:material,oak:material,paving:material}
const color=new T.Color(),clases=codigo.map(s=>new Function('T','V','col','scene','mats','PI',s.replace('export class','return class'))(
 T,(...v)=>new T.Vector3(...v),c=>color.setHex(c),scene,mats,Math.PI))
// Ejes verticales, horizontales e inclinados, radios distintos en los dos
// extremos y los materiales tanto editables como de reserva tipada.
const materiales=['solid','oak','paving'],tubos=Array.from({length:8192},(_,i)=>{
 const x=i%83*1.34,z=i%137*.51,a=[x,i%23*.9,z]
 const b=[x+(i%3===0?0:Math.sin(i)),a[1]+.5+i%7,z+(i%3===0?0:Math.cos(i))]
 return [materiales[i%3],i%2?0x495678:0x62704d,a,b,.058+i%17*.007,.037+i%11*.012,[4,5,6,7,8,12,16][i%7]]
})
function lote(Clase){
 const b=new Clase(new T.Group()),tiempos=[]
 for(let i=0;i<tubos.length;i+=128){
  const t=performance.now()
  for(let j=i;j<i+128;j++)b.rod(...tubos[j])
  tiempos.push(performance.now()-t)
 }
 return {b,tiempos}
}
const muestras=[[],[]]
for(let i=0;i<15;i++){
 const huellas=[]
 for(const v of i%2?[1,0]:[0,1]){
  const {b,tiempos}=lote(clases[v])
  if(i===0){const g=b.finish();huellas[v]=firma(g);liberar(g)}
  if(i>=5)muestras[v].push(...tiempos)
 }
 if(i===0){assert.deepEqual(huellas[0],huellas[1]);console.log({tubos:tubos.length,caras:huellas[0].caras})}
}
console.log({muestrasPorVersion:muestras[0].length,tubosPorTurno:128,msPorTurno:muestras.map(resumen)})

const mundos=[]
try{
 for(const fuente of codigo)mundos.push(await preparar(true,fuente))
 const sectores=['-1_0','0_1','-1_-2','2_0','4_0','2_5','0_6','0_0'],pasos=[[],[]],cargas=[[],[]]
 let caras=0
 for(let ronda=0;ronda<5;ronda++)for(const id of sectores){
  const huellas=[]
  for(const v of ronda%2?[1,0]:[0,1]){
   const tempos=[],medir=ms=>tempos.push(ms)
   const g=await mundos[v].construirSector(id,2,medir)
   if(ronda===0)huellas[v]=firma(g)
   if(ronda>=2){pasos[v].push(...tempos);cargas[v].push(tempos.reduce((a,b)=>a+b,0))}
   liberar(g)
  }
  if(ronda===0){assert.deepEqual(huellas[0],huellas[1],id);caras+=huellas[0].caras}
 }
 console.log({sectores:sectores.length,caras,medianaMsSector:cargas.map(a=>p(a,.5)),msPorPaso:pasos.map(resumen)})
}finally{for(const mundo of mundos.reverse())await mundo.limpiar()}
