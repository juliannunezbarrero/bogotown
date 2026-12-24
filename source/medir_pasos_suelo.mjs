// node source/medir_pasos_suelo.mjs <revisión Git o copia de ciudad.js>
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git o la ruta a una copia de ciudad.js')
const raiz=new URL('../',import.meta.url),actual=await readFile(new URL('dist/ciudad.js',raiz),'utf8')
const base=ref.endsWith('.js')?await readFile(ref,'utf8'):
 execFileSync('git',['show',`${ref}:dist/ciudad.js`],{cwd:raiz,encoding:'utf8'})
function suelo(s){
 const a=s.indexOf('function* fasesSuelo('),b=s.indexOf('function cruces(',a)
 assert.ok(a>=0&&b>a)
 return s.slice(a,b)
}
function instrumentar(s){
 return s.replace('function* construir(',`function* medirSuelo(pasos){for(const _ of pasos)yield 'suelo';yield 'suelo'}
function* construir(`).replace('yield* fasesSuelo(b,t.i,t.j,suelo,n,obra94)','yield* medirSuelo(fasesSuelo(b,t.i,t.j,suelo,n,obra94))')
}
function firma(g){
 const h=createHash('sha256')
 let caras=0
 for(const m of g.children){
  const {geometry:o}=m
  h.update(JSON.stringify([m.material.name,m.castShadow,m.receiveShadow,o.boundingBox,o.boundingSphere]))
  for(const a of [o.index,...Object.values(o.attributes)])if(a)h.update(a.array)
  caras+=o.index.count/3
 }
 return {firma:h.digest('hex'),caras}
}
const percentil=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*p)-1]
function turnos(pasos,presupuesto){
 const lista=[]
 let total=0
 for(const ms of pasos){
  total+=ms
  if(total>=presupuesto){lista.push(total);total=0}
 }
 if(total)lista.push(total)
 return lista
}
const sectores=['2_0','-3_4','4_5','4_0'],mundos=[],medidas=sectores.map(()=>[[],[]])
let caras=0
try{
 for(const s of [actual.replace(suelo(actual),()=>suelo(base)),actual])mundos.push(await preparar(true,null,{ciudad:instrumentar(s)}))
 for(let ronda=0;ronda<10;ronda++)for(const [k,id] of sectores.entries()){
  const firmas=[]
  for(const i of ronda%2?[1,0]:[0,1]){
   const duraciones=[]
   const g=await mundos[i].construirSector(id,2,(ms,fase)=>{if(fase==='suelo')duraciones.push(ms)})
   if(!ronda)firmas[i]=firma(g)
   if(ronda>=3)medidas[k][i].push(duraciones)
   for(const m of g.children)m.geometry.dispose()
   g.clear()
  }
  if(!ronda){assert.deepEqual(firmas[0],firmas[1],id);caras+=firmas[0].caras}
 }
 for(const [k,id] of sectores.entries())console.log({sector:id,antesDespues:medidas[k].map(rondas=>{
  const pasos=rondas.flat(),pie=rondas.flatMap(t=>turnos(t,3.5)),auto=rondas.flatMap(t=>turnos(t,4.8))
  return {pasos:pasos.length,p99Paso:percentil(pasos,.99),picoPaso:percentil(pasos,1),
   p95Pie:percentil(pie,.95),p95Auto:percentil(auto,.95),medianaTotal:percentil(rondas.map(t=>t.reduce((a,b)=>a+b,0)),.5)}
 })})
 console.log({sectores:sectores.length,carasIdenticas:caras})
}finally{for(const w of mundos.reverse())await w.limpiar()}
