// node source/prueba_santafe.mjs
// Geometría y límites de detalle de la Fundación Santa Fe.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
globalThis.requestAnimationFrame=setImmediate
const {T,cargar,limpiar}=await preparar()
const {santafe,entornoSantafe,obstaculosSantafe}=await cargar('santafe')
const ring=[[944,-2885],[944,-2790],[970,-2790],[970,-2885]]
function construir(nivel){
 const caras=[],mats={}
 const b={face(material,puntos,color,uv){
  assert.ok(puntos.length>=3)
  assert.ok(puntos.flat().every(Number.isFinite), material)
  if(uv)assert.ok(uv.every(Number.isFinite),material)
  caras.push({material,puntos})
 }}
 assert.equal(santafe(T,mats,b,1363929541,3,ring,nivel),true)
 assert.ok(mats.caladoSantafe && mats.placaSantafe)
 const {map,alphaTest}=mats.caladoSantafe
 assert.equal(map.generateMipmaps,false)
 assert.deepEqual(map.mipmaps.map(m=>m.width),[128,64,32,16,8,4,2,1])
 // La cámara cercana aún ve por las juntas. Por debajo de tres
 // píxeles por ladrillo no debe haber cambios binarios de cobertura.
 for(const {width,height,data} of map.mipmaps){
  assert.equal(data.length,width*height*4)
  let huecos=0
  for(let i=3;i<data.length;i+=4)if(data[i]<255*alphaTest)huecos++
  if(width===128)assert.ok(huecos>0&&huecos<width*height)
  if(width<=16)assert.equal(huecos,0)
 }
 assert.ok(caras.some(c=>c.material==='caladoSantafe'))
 assert.ok(caras.some(c=>c.material==='glass'))
 assert.ok(caras.flatMap(c=>c.puntos).some(p=>p[1]>43))
 return caras.length
}
const bajo=construir(0),medio=construir(1),alto=construir(2)
assert.ok(alto>medio && medio>=bajo)
assert.ok(alto<10000,`exceso de caras: ${alto}`)
const obstaculos=[]
obstaculosSantafe((...v)=>obstaculos.push(v),1363929541,ring)
assert.equal(obstaculos.length,6)
assert.ok(obstaculos.every(v=>v.every(Number.isFinite)&&v[2]>0&&v[3]>0))
const caras=[]
entornoSantafe(T,{}, {face(...v){caras.push(v)}},'0_0',2)
assert.equal(caras.length,0)
console.log({bajo,medio,alto,obstaculos:obstaculos.length})

limpiar()
