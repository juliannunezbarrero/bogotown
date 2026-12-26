// node source/prueba_casas_copias.mjs: las láminas y pieles de las casas no se guardan en JavaScript después de subir a la
// GPU, y si se pierden los gráficos se leen otra vez. Menos de 5 s.
import assert from 'node:assert/strict'
let abiertas=0,alVolver
globalThis.createImageBitmap=async()=>{abiertas++;return {width:1024,height:1024,close(){abiertas--}}}
globalThis.OffscreenCanvas=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(7)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {T,cargar,limpiar}=await preparar(false)
const anterior=document.getElementById
document.getElementById=k=>k==='game'?{addEventListener:(e,f)=>{if(e==='webglcontextrestored')alVolver=f}}:anterior?.call(document,k)
try{
 const casas=await cargar('casasPopulares')
 document.getElementById=anterior
 await casas.prepararFamilias([''])
 const {mats:reales}=await cargar('render')
 let pieles
 casas.materialesFamilia({...T,DataArrayTexture:class extends T.DataArrayTexture{constructor(...a){super(...a);pieles=this}}},reales)
 const lamina=reales.carpinteria.map
 assert.ok(pieles.image.data.length&&abiertas===1,'antes de subir están las dos')
 for(const t of [lamina,pieles])t.onUpdate(t)
 assert.equal(pieles.image.data,null,'las pieles siguen en JavaScript')
 assert.equal(abiertas,0,'la lámina sigue abierta')
 alVolver()
 assert.ok(!lamina.version&&!pieles.version,'mientras se leen no se sube una textura vacía')
 for(let i=0;i<100&&!(lamina.version&&pieles.version);i++)await new Promise(r=>setTimeout(r,20))
 assert.ok(lamina.version&&pieles.version&&pieles.image.data[0]===7&&abiertas===1,'no volvieron')
 for(const t of [lamina,pieles])t.onUpdate(t)
 assert.ok(pieles.image.data===null&&!abiertas,'la segunda vez también se sueltan')
 console.log('Copias de las casas: sueltas y recuperables')
}finally{await limpiar?.()}
process.exit(0)
