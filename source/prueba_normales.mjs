// Ninguna cara con área puede quedar sin normal: de noche se ve como un destello blanco con una mancha negra.
// Pasaba en cuadriláteros cuyas tres primeras esquinas caen en línea (Batch.face, en render.js).
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const {T,cargar,limpiar}=await preparar(false)
try{
 const {Batch}=await cargar('render')
 // El mismo cuadrado visto desde +z: normal, con la segunda esquina en línea y con la segunda repetida.
 const casos={cuadrado:[[0,5,0],[4,5,0],[4,9,0],[0,9,0]],'en línea':[[0,5,0],[2,5,0],[4,5,0],[0,9,0]],repetida:[[0,5,0],[0,5,0],[4,5,0],[4,9,0]]}
 for(const [caso,p] of Object.entries(casos)){
  const g=new T.Group(),b=new Batch(g,false);b.face('steel',p,0xffffff);b.finish()
  const N=g.children[0].geometry.attributes.normal
  for(let i=0;i<N.count;i++){
   const n=[N.getX(i),N.getY(i),N.getZ(i)],l=N.normalized||Math.abs(n[2])<=1.01?1:32767
   assert.ok(n[2]/l>.99,`Cara ${caso}: normal ${n}`)
  }
 }
 console.log('Las caras con esquinas en línea o repetidas conservan su normal')
}finally{await limpiar()}
process.exit(0)
