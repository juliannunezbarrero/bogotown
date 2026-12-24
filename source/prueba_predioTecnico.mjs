// Planta El Salitre y patio férreo: geometría finita, pisos hacia arriba, tanques sin casas encima.
//   node source/prueba_predioTecnico.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {datos} from '../dist/predioTecnicoDatos.js'
import {dibujar,sustituye,arboladoOnce,murosInstitucionales,idsTecnico} from '../dist/predioTecnico.js'
import {leerCelda} from './parques/comun.mjs'
const altura=(x,z)=>2+.02*x*.1+.01*z*.1
const vistos=new Set()
let total=0
for(const id of Object.keys(datos)){
 const crudo=leerCelda(id),[i,j]=id.split('_').map(Number)
 assert(crudo,'no existe la celda '+id)
 const m=r=>{for(const p of r){p[0]/=10;p[1]/=10}}
 crudo[1].forEach(p=>{m(p[3]);vistos.add(p[0])});m(crudo[3])
 arboladoOnce(id,crudo)
 assert(!crudo[1].some(p=>idsTecnico.quitados.has(p[0])))
 for(const n of [0,1,2]){
  let caras=0
  const b={face(mat,p,c,uv){
   caras++
   for(const q of p)assert(q.every(Number.isFinite),mat+' en '+id)
   if(uv)assert(uv.every(Number.isFinite)&&uv.length>=2*p.length,'uv de '+mat+' en '+id)
   if(mat==='road'||mat==='paving'){
    const [A,B,C]=p,y=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])
    assert(y>-1e-6,'piso boca abajo en '+id)
   }
  }}
  for(const _ of dibujar(b,{id,i,j},n,crudo,altura,T,{estanque:1}));
  assert(caras>0||!n,'celda vacía '+id)
  if(n===2){total+=caras;assert(caras<45000,id+': '+caras+' caras')}
  if(process.argv.includes('-v'))console.log(id,n,caras)
 }
 murosInstitucionales(id,(...v)=>assert(v.every(Number.isFinite)))
}
for(const g of [idsTecnico.quitados,idsTecnico.naves,idsTecnico.cilindros])for(const id of g.keys()){
 assert(vistos.has(id),'predio que no está en las celdas: '+id);if(g!==idsTecnico.quitados)assert(sustituye(id))
}
const cuenta=k=>Object.values(datos).reduce((s,d)=>s+(d[k]?.length??0),0)
assert.equal(cuenta('tanques'),26);assert.equal(cuenta('digestores'),8);assert.equal(cuenta('torres'),2)
console.log('ok · '+total+' caras en detalle, '+cuenta('tanques')+' tanques, '+cuenta('digestores')+' digestores')
