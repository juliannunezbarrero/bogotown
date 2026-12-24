// El tejido de La Candelaria y las casas por barrio comparten predios. Si cada uno se los cede al otro, el
// lote queda pelado: pasó en la V8.0.65. Aquí se arma cada celda y se exige que tenga sus casas.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
// Sin navegador, las láminas de casasPopulares.js se simulan: así reclama sus predios como en el juego.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {construirSector,limpiar}=await preparar(false),cuenta={}
// Triángulos de lejos. En la V8.0.65, sin las casas, la 9_36 tenía 5.727; con ellas tiene 22.489.
// La 7_34 pesa menos desde que la Avenida Jiménez dibuja sus frentes: 8.331 con sus 54 predios construidos; el otro es la Plazoleta del Rosario.
const minimo={'7_34':8000,'8_34':12000,'8_35':14000,'8_36':17000,'9_36':18000,'9_37':18000,'10_37':22000}
try{
 for(const id of Object.keys(minimo)){
  let t=0;(await construirSector(id,0)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)})
  cuenta[id]=Math.round(t)
 }
 console.log(JSON.stringify(cuenta))
 for(const [id,m] of Object.entries(minimo))assert.ok(cuenta[id]>m,`Lotes vacíos en La Candelaria, celda ${id}: ${cuenta[id]} triángulos`)
}finally{await limpiar()}
process.exit(0)
