// node source/medir_fluidez.mjs ffa4b3b
// Usa CPU del hilo principal para aislar los pasos del generador de carga.
// Los turnos de 3,5 y 4,8 ms se reconstruyen con el coste de esos pasos.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión de referencia, por ejemplo ffa4b3b')
const repo=new URL('../',import.meta.url)
const anterior=nombre=>execFileSync('git',['show',`${ref}:dist/${nombre}.js`],{cwd:repo,encoding:'utf8'})
const actual=await readFile(new URL('dist/ciudad.js',repo),'utf8')
function suelo(fuente){
 const a=fuente.indexOf('function* fasesSuelo'),b=fuente.indexOf('function cruces(',a)
 assert.ok(a>=0&&b>a,'Falta el bloque que genera el suelo')
 return fuente.slice(a,b)
}
const anteriorCiudad=actual.replace(suelo(actual),()=>suelo(anterior('ciudad')))
function instrumentar(fuente){
 const inicio=fuente.indexOf('function* construir(')
 assert.ok(inicio>=0)
 return (fuente.slice(0,inicio)+'function* fase(pasos,etapa){for(const _ of pasos)yield etapa}\n'+fuente.slice(inicio))
  .replace('yield* fasesSuelo(b,t.i,t.j,suelo,n,obra94)','yield* fase(fasesSuelo(b,t.i,t.j,suelo,n,obra94),"suelo")')
  .replace('if(ramas)yield* ramas','if(ramas)yield* fase(ramas,"arbolado")')
}
const ids=['0_0','-2_-2','-2_-1','-1_-2','0_6','2_0','4_-9','6_10','2_5','1_0','4_-3','0_7']
const percentil=(datos,p)=>Number([...datos].sort((a,b)=>a-b)[Math.max(0,Math.ceil(datos.length*p)-1)].toFixed(4))
function firma(grupo){
 const hash=createHash('sha256')
 let bytes=0
 grupo.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry
  hash.update(`${o.castShadow}/${o.receiveShadow}/${o.material.name}/${o.visible}/`)
  hash.update(JSON.stringify([o.matrixWorld.elements,g.drawRange,g.boundingSphere,g.boundingBox]))
  for(const [k,a] of [['index',g.index],...Object.entries(g.attributes)]){
   if(!a)continue
   hash.update(`${k}/${a.array.constructor.name}/${a.count}/${a.itemSize}/${a.normalized}/`)
   hash.update(a.array);bytes+=a.array.byteLength
  }
 })
 return {hash:hash.digest('hex'),bytes}
}
function resumir(medidas){
 const todo=medidas.flat(),tiempos=medidas.map(m=>m.reduce((a,b)=>a+b,0))
 const sumas=presupuesto=>medidas.flatMap(m=>{
  const turnos=[];let total=0
  for(const ms of m){total+=ms;if(total>=presupuesto){turnos.push(total);total=0}}
  if(total)turnos.push(total)
  return turnos
 })
 return {medianaMsTotal:percentil(tiempos,.5),p99MsEtapa:percentil(todo,.99),
  p95MsTurnoPie:percentil(sumas(3.5),.95),p95MsTurnoAuto:percentil(sumas(4.8),.95)}
}
const mundos=[]
try{
 mundos.push(await preparar(true,null,{ciudad:instrumentar(anteriorCiudad),arborizacion:anterior('arborizacion')}))
 mundos.push(await preparar(true,null,{ciudad:instrumentar(actual)}))
 const medidas=[[],[]],etapas=[{suelo:[],arbolado:[]},{suelo:[],arbolado:[]}]
 let bytesSector=0
 for(let r=0;r<8;r++)for(const id of ids){
  const firmas=[]
  for(const i of r%2?[1,0]:[0,1]){
   const latencias=[],medir=(_,paso,ms)=>{
    latencias.push(ms)
    if(r>=2)etapas[i][paso]?.push(ms)
   }
   medir.cpu=true
   const g=await mundos[i].construirSector(id,2,medir)
   if(!r)firmas[i]=firma(g)
   if(r>=2)medidas[i].push(latencias)
   g.traverse(o=>o.geometry?.dispose());g.clear()
  }
  if(!r){assert.deepEqual(firmas[0],firmas[1],id);bytesSector+=firmas[0].bytes}
 }
 console.log({sectores:ids.length,bytesSector,antes:resumir(medidas[0]),despues:resumir(medidas[1])})
 for(const fase of ['suelo','arbolado'])console.log({fase,p99Ms:etapas.map(v=>percentil(v[fase],.99))})
}finally{for(const mundo of mundos.reverse())await mundo.limpiar()}
