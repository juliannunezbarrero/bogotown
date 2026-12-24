// Ensaya el decodificador y el spline que ejecuta el navegador sobre los ficheros publicados.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {altura,cargarPagina,cargarRelieve,pendiente,lejana} from '../dist/relieve.js'
const peticiones=new Map()
globalThis.fetch=async path=>{
 const bytes=await readFile(new URL('../dist/'+path,import.meta.url))
 peticiones.set(path,bytes.length)
 return new Response(bytes)
}
await cargarRelieve()
assert.equal(peticiones.size,3)
assert.ok(Math.abs(altura(0,0)-3.22)<.02)
assert.ok(Math.abs(altura(393,-139)-6.48)<.02)
console.log('Inicio sin siluetas ni sectores',Array.from(peticiones.values()).reduce((a,b)=>a+b))
for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)await cargarPagina(i*768,j*768-115)
assert.equal(peticiones.size,82)
let borde=0,angulo=0,total=0,min=1e5,max=-1e5
for(let i=-4;i<4;i++)for(let k=-2900;k<=2900;k+=2.5){
 const a=768*(i+.5)
 for(let [x,z,u,v] of [[a,k-115,.0001,0],[k,a-115,0,.0001]]){
  const d=altura(x+u,z+v),e=altura(x-u,z-v)
  const g=pendiente(x+u,z+v,.75),h=pendiente(x-u,z-v,.75)
  min=Math.min(min,d);max=Math.max(max,d)
  borde=Math.max(borde,Math.abs(d-e))
  angulo=Math.max(angulo,Math.abs(g-h))
  total++
 }
}
assert.ok(borde<.001&&angulo<.0001)
console.log({total,borde,angulo,min,max})
for(const [x,z] of [[0,-115],[-2750,-2390],[420,-990],[1318,2379],[1710,0]]){
 let mejor=0,top=0
 for(let X=x+180;X<7210;X+=12){
  const h=lejana(X,z)-altura(x,z)-1.83,t=Math.atan2(h,X-x)
  if(t>mejor){mejor=t;top=X}
 }
 console.log('Hacia el eje de las calles',x,z,'ángulo de silueta',+(mejor*180/Math.PI).toFixed(2),'distancia',top-x)
 assert.ok(mejor>.051)
}
