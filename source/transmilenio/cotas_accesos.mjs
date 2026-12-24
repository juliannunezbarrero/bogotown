// Cotas de las bocas y de las cubiertas para accesos.py, con el mismo pisoTM.js del juego.
//   node source/transmilenio/cotas_accesos.mjs > cotas.json
import {readFile} from 'node:fs/promises'
const D=new URL('../../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],D)))
const {altura,cargarPagina,cargarRelieve}=await import(D+'relieve.js'),{cotaPiso,estacionesTM}=await import(D+'pisoTM.js')
await cargarRelieve()
const r={}
for(const e of estacionesTM){
 const [a,b,c,d]=e.caja
 for(let x=a-20;x<=c+400;x+=380)for(let z=b-20;z<=d+400;z+=380)await cargarPagina(Math.min(x,c+20),Math.min(z,d+20))
 r[e.id]={piezas:e.piezas.map(p=>Math.max(...p.puntos.map(([x,z])=>cotaPiso(e,{...p,rampa:0},x,z,altura)))),
  bocas:e.entradas.map(q=>[-.45,0,1.3].map(s=>cotaPiso(e,e.piezas[q[5]],q[0]+s*Math.sin(q[2]),q[1]-s*Math.cos(q[2]),altura)))}
}
console.log(JSON.stringify(r))
