import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {tableros,offsetPuente} from '../dist/viaductos.js'
const cruce=tableros.filter(q=>q[1]==='Avenida Calle 100'&&q[7].some(([x])=>x>1300))
assert.equal(cruce.length,2)
for(const [,,,,,,,eje] of cruce){
 const puntos=eje.filter(([x,z])=>x>1280&&x<1305&&z< -990)
 assert.ok(puntos.length>4)
 for(const [x,z,h] of puntos){
  assert.ok(h>5)
  assert.equal(offsetPuente(x,z,0,0),0)
 }
}
const {construirSector,limpiar}=await preparar()
try{
 const zonas=['4_-3','4_-4','5_-3','5_-4','4_-10','5_-10','4_-11','5_-11','3_-8','4_-8','4_-9','-5_-5','-5_-4','-2_-1','-1_-1','-1_-2']
 for(const nivel of [0,1,2])for(const id of zonas){
  const g=await construirSector(id,nivel)
  assert.ok(g.children.length,id)
  for(const pieza of g.children){
   assert.ok(pieza.material?.isMaterial,id)
   assert.ok(Number.isFinite(pieza.geometry.boundingSphere?.radius),id)
   pieza.geometry.dispose()
  }
 }
 console.log(zonas.length,'sectores en tres niveles y dos sentidos de la 100.')
}finally{await limpiar()}
