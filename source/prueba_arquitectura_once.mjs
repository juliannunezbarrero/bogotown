// node source/prueba_arquitectura_once.mjs
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {filas} from '../dist/norteDatos.js'
import {fachadas} from '../dist/corredoresDatos.js'
import {tableros,permitePuente,offsetPuente} from '../dist/viaductos.js'

for(const [lista,via,total] of [[filas,11,351],[filas,94,105],[fachadas,7,175]]){
 assert.equal(lista.filter(q=>Number(q[3])===via).length,total,'Frentes de '+via)
}
const tramos=tableros.filter(q=>q[0]==='Avenida Carrera 11')
assert.equal(tramos.length,3)
let muestras=0
for(const [,,,,,,,eje] of tramos){
 let y=eje[0][2]
 for(let i=1;i<eje.length;i++){
  const [a,b,h]=eje[i-1],[x,z,H]=eje[i],rumbo=Math.atan2(x-a,b-z)
  const n=Math.ceil(Math.hypot(x-a,z-b)*4)
  for(let j=1;j<=n;j++){
   const t=j/n,X=a+(x-a)*t,Z=b+(z-b)*t
   assert.ok(permitePuente(X,Z,rumbo,y),'Paso interrumpido en '+[X,Z,y])
   y=offsetPuente(X,Z,rumbo,y)
   assert.ok(Math.abs(y-(h+(H-h)*t))<.32,'Desnivel en '+[X,Z,y,h,H])
   muestras++
  }
 }
}
const {construirSector,limpiar,mats}=await preparar()
const sectores=['2_2','2_3','2_5','2_8','3_8','4_4','4_5','0_2','2_-4','3_-4','2_-5','3_-5','2_-6','3_-6','3_-10','3_-11','2_-9','4_-10']
try{
 for(const id of sectores){
  const g=await construirSector(id,2)
  let vertices=0
  g.traverse(o=>{
   const p=o.geometry?.attributes.position
   if(!p)return
   assert.ok(p.array.every(Number.isFinite),'Geometría inválida en '+id)
   vertices+=p.count
  })
  assert.ok(vertices>0,id)
 }
 for(const k of ['lajas88','nomenclatura88','japonCartel','avisos82','cristalCefe','travertinoOctava','balaustreOctava','placaOctava'])assert.ok(mats[k],k)
 assert.notEqual(mats.cristalCefe,mats.cristal82)
 console.log({sectores:sectores.length,muestras})
}finally{await limpiar()}
