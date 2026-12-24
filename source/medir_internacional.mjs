// node source/medir_internacional.mjs
// Coste de CPU por paso del generador de Centro Internacional en cada celda y nivel.
// Mide sólo la generación de caras, sin GPU ni subida de buffers.
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,reemplazosInternacional} from '../dist/internacional.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const b={face(){}}
const p99=v=>v.slice().sort((a,c)=>a-c)[Math.min(v.length-1,Math.floor(v.length*.99))]
try{
 for(const id of Object.keys(reemplazosInternacional)){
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
   fila.push(`n${n} ${pasos.length/3} pasos p99 ${p99(pasos).toFixed(3)} máx ${Math.max(...pasos).toFixed(3)} ms`)
  }
  console.log(id,fila.join(' · '))
 }
}finally{globalThis.fetch=fetchReal}
