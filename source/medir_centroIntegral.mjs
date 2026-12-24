// node source/medir_centroIntegral.mjs [módulo]   (por defecto dist/centroIntegral.js)
// Coste de CPU por paso del generador del Centro Internacional completo en
// cada celda y nivel. Mide sólo la generación de caras, sin GPU ni buffers.
// Como el tiempo de pared depende de la carga de la máquina, también cuenta
// el trabajo determinista de cada paso: caras emitidas más cotas del relieve
// evaluadas, con su p99 y máximo.
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const {dibujar,reemplazosCentro}=await import(process.argv[2]?pathToFileURL(resolve(process.argv[2])).href:'../dist/centroIntegral.js')
const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const b={face(){}}
const p99=v=>v.slice().sort((a,c)=>a-c)[Math.min(v.length-1,Math.floor(v.length*.99))]
const todos=[],trabajo=[]
let cotas=0,caras=0
const contada=(x,z)=>{cotas++;return altura(x,z)}
const c={face(){caras++}}
try{
 for(const id of Object.keys(reemplazosCentro)){
  const [i,j]=id.split('_').map(Number)
  const d=JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  for(const [x,z] of d[1].flatMap(p=>p[3]))await cargarPagina(x,z)
  const fila=[]
  for(const n of [0,1,2]){
   const pasos=[]
   for(let vuelta=0;vuelta<4;vuelta++){
    const g=dibujar(b,{id},n,d,altura,T)
    let t=performance.now()
    for(const _ of g){const a=performance.now();if(vuelta)pasos.push(a-t);t=performance.now()}
   }
   todos.push(...pasos)
   // Trabajo determinista por paso.
   {let ult=caras+cotas;for(const _ of dibujar(c,{id},n,d,contada,T)){trabajo.push(caras+cotas-ult);ult=caras+cotas}}
   fila.push(`n${n} ${pasos.length/3} pasos p99 ${p99(pasos).toFixed(3)} máx ${Math.max(...pasos).toFixed(2)} ms`)
  }
  console.log(id,fila.join(' · '))
 }
 console.log('trabajo por paso (caras + cotas del relieve): p99',p99(trabajo),'máx',Math.max(...trabajo),'; total',caras,'caras y',cotas,'cotas')
 console.log('global p99',p99(todos).toFixed(3),'ms; máx',Math.max(...todos).toFixed(2),'ms;',todos.length,'pasos')
}finally{globalThis.fetch=fetchReal}
