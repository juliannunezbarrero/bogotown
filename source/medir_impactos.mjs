// node source/medir_impactos.mjs [ruta a dist de otra revisión]
// Mismo paso de conducción y geometría de piloto en todas las corridas.
// Rasante plana y sin muros. No mide simulación completa ni tiempo de GPU.
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import * as autos from '../dist/autosReales.js'
const base=process.argv[2]??fileURLToPath(new URL('../dist/',import.meta.url))
const leer=ruta=>readFileSync(resolve(base,ruta))
const plano=()=>false,scene=new T.Scene()
const deps={...autos,T,scene,cars:[],traffic:[],bloqueo:plano,chocaPilar:plano,ubicarAuto(q,x,z,a){
 q.obj.position.set(x,0,z);q.obj.rotation.set(0,-a,0,'YXZ');q.apoyo=0
}}
function modulo(nombre,lista){
 const fuente=leer(nombre+'.js').toString().replace(/^import .*$/gm,'').replace(/^export /gm,'')
 return new Function(...Object.keys(deps),fuente+';return {'+lista+'}')(...Object.values(deps))
}
globalThis.fetch=async ruta=>new Response(readFileSync(new URL('../dist/'+ruta,import.meta.url)))
globalThis.document={createElement:()=>({getContext:()=>({fillText(){}})})}
await autos.prepararAutos()
const {pilotos,pose,createRides}=modulo('rides','pilotos,pose,createRides')
const {conducir}=modulo('choques','conducir'),{circular}=modulo('rodantes','circular')
const flota=pilotos(false),monturas=createRides(),peatones=Array.from({length:16},(_,i)=>({px:10+i,pz:-4,g:{visible:true,scale:{y:1}}}))
const c={x:0,z:0,a:0,nivel:0},m={ligeros:flota,monturas,peatones},p={seat:c,x:0,z:0,a:0,v:12,movilidad:m}
for(const [i,q] of flota.entries()){
 Object.assign(q,{x:10+i,z:-3.36,a:0,activo:true,d:0,marcha:0})
 q.obj.visible=true;pose(q)
}
function medir(n,paso){
 const muestras=[]
 for(let i=0;i<27;i++){
  const t=performance.now()
  for(let j=0;j<n;j++)paso(j)
  if(i>=5)muestras.push(1000*(performance.now()-t)/n)
 }
 muestras.sort((a,b)=>a-b)
 return {medianaUs:+muestras[11].toFixed(3),p95Us:+muestras[20].toFixed(3)}
}
const libre=medir(3000,()=>conducir(p,0,-.192,0,null,.016))
const casos=[]
for(const cantidad of [1,4]){
 m.ligeros=flota.slice(0,cantidad)
 const cuadro=()=>circular(p,1/60,false,null,null,plano,pose,plano)
 const iniciar=()=>{
  for(const q of m.ligeros){
   if(q.vuelco?.articulado)q.obj.userData.articular(q.vuelco,0,0,0)
   q.x=0;q.z=-3.36;q.a=0;q.vuelco=null;q.activo=q.obj.visible=true
   pose(q)
  }
  p.v=12;conducir(p,0,-.192,0,null,.016)
  assert.ok(m.ligeros.every(q=>q.vuelco))
 }
 const caida=medir(600,i=>{if(i%60===0)iniciar();cuadro()})
 const reposo=medir(1000,i=>{if(i%60===0)for(const q of m.ligeros)q.vuelco.t=1;cuadro()})
 casos.push({cantidad,caida,reposo})
}
console.log(JSON.stringify({libre,casos}))
