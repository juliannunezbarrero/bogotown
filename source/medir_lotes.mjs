// node --expose-gc source/medir_lotes.mjs e78fd76
// Compara Batch con las mismas caras, materiales y generadores en Node.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
import * as T from '../dist/three.module.min.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión para comparar, por ejemplo e78fd76')
const raiz=new URL('../',import.meta.url),extraer=s=>s.slice(s.indexOf('export class Batch'),s.indexOf('export function lighting'))
const antes=extraer(execFileSync('git',['show',`${ref}:dist/render.js`],{cwd:raiz,encoding:'utf8'}))
const despues=extraer(await readFile(new URL('dist/render.js',raiz),'utf8'))
const mediana=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
const memoria=()=>{global.gc?.();const m=process.memoryUsage();return m.heapUsed+m.arrayBuffers}
const ids=['0_0','-2_-2','0_6','4_-9','-1_-2','2_0','6_10','2_5','-2_-1','1_0','4_-3','0_7']
function firma(grupo){
 const h=createHash('sha256')
 let bytes=0,mallas=0
 grupo.traverse(o=>{
  if(!o.isMesh||!o.geometry.index)return
  mallas++
  const g=o.geometry
  h.update(`${o.castShadow}/${o.receiveShadow}/${o.material.name}/${o.visible}/`)
  for(const [k,a] of [['index',g.index],...Object.entries(g.attributes)]){
   h.update(`${k}/${a.array.constructor.name}/${a.count}/${a.itemSize}/${a.normalized}/`)
   h.update(a.array);bytes+=a.array.byteLength
  }
  h.update(JSON.stringify([g.groups,g.drawRange,g.boundingSphere,g.boundingBox]))
 })
 return {firma:h.digest('hex'),bytes,mallas}
}
function liberar(grupo){grupo.traverse(o=>o.geometry?.dispose());grupo.clear()}
const cargas=[]
try{
 for(const codigo of [antes,despues])cargas.push(await preparar(true,codigo))
 const duraciones=[[],[]],picos=[[],[]]
 let bytes=0,mallas=0
 for(let repeticion=0;repeticion<7;repeticion++)for(const id of ids){
  const firmas=[]
  for(const i of repeticion%2?[1,0]:[0,1]){
   const pasos=[]
   const g=await cargas[i].construirSector(id,2,ms=>pasos.push(ms))
   if(!repeticion)firmas[i]=firma(g)
   else{duraciones[i].push(pasos.reduce((n,v)=>n+v,0));picos[i].push(Math.max(...pasos))}
   liberar(g)
  }
  if(!repeticion){assert.deepEqual(firmas[0],firmas[1],id);bytes+=firmas[0].bytes;mallas+=firmas[0].mallas}
 }
 console.log({sectores:ids.length,bytesIdenticos:bytes,mallas,
  medianaMsPorSector:duraciones.map(mediana),medianaMsDeLaEtapaMasLarga:picos.map(mediana)})
}finally{for(const c of cargas.reverse())await c.limpiar()}

// El lote grande cubre índices de 32 bits y mide la memoria viva durante
// la generación, antes de convertir sus listas en atributos definitivos.
const scene=new T.Scene(),mats={solid:new T.MeshBasicMaterial()}
const clases=[antes,despues].map(codigo=>new Function('T','V','col','scene','mats','PI',codigo.replace('export class','return class'))(
 T,(...p)=>new T.Vector3(...p),c=>new T.Color(c),scene,mats,Math.PI))
const tiempos=[[],[]],memorias=[[],[]],caras=80000
let grupos=[]
for(let r=0;r<11;r++)for(const i of r%2?[1,0]:[0,1]){
 const b=new clases[i](new T.Group(),false),p=[[0,1,0],[1,1,0],[1,2,0],[0,2,0]],c=new T.Color(0x495678)
 const base=r===0&&global.gc?memoria():0
 const t=performance.now()
 for(let j=0;j<caras;j++){
  for(let k=0;k<4;k++)p[k][2]=(j%173)*.0013
  b.face('solid',p,c)
 }
 const generar=performance.now()-t
 if(base)memorias[i].push(memoria()-base)
 const inicio=performance.now(),g=b.finish(),duracion=generar+performance.now()-inicio
 if(r>=3)tiempos[i].push(duracion)
 if(r===0)grupos[i]=firma(g)
 liberar(g)
}
assert.deepEqual(grupos[0],grupos[1])
console.log({caras,bytesIdenticos:grupos[0].bytes,medianaMs:tiempos.map(mediana),memoriaVivaMiB:memorias.map(m=>m.length?m[0]/1048576:null)})
