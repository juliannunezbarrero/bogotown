// Comprueba las vías de tráfico reales, incluidas las dos ramas de la T1.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {tableros,offsetPuente,apoyosViaducto} from '../dist/viaductos.js'
import {asignarNiveles} from '../dist/desniveles.js'
import {cargarPagina,cargarRelieve,altura} from '../dist/relieve.js'

globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate
await cargarRelieve()
const [, , , , , , , eje]=tableros.find(([g])=>g==='Aeropuerto El Dorado')
for(const [x,z] of [eje[0],eje[100],eje.at(-1)])await cargarPagina(x,z)
const pilares=apoyosViaducto.filter(p=>p.x< -9300&&p.z>2400&&p.z<2700)
assert(pilares.length>40)
let salidas=0,llegadas=0,muestras=0,distancia=Infinity,pendiente=0
for(const id of ['-37_10','-38_10','-38_11']){
 const [vias]=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 asignarNiveles(vias,id)
 for(const [,,nombre,p,,,nivel] of vias){
  if(!['Salidas','Llegadas'].includes(nombre))continue
  const arriba=nombre==='Salidas'
  if(arriba)salidas++
  else llegadas++
  assert.equal(nivel||0,arriba?1:0)
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1].map(v=>v/10),[X,Z]=p[i].map(v=>v/10)
   const L=Math.hypot(X-x,Z-z),k=Math.ceil(L/.25),a=Math.atan2(X-x,z-Z)
   let previo
   for(let j=0;j<=k;j++){
    const u=x+(X-x)*j/k,v=z+(Z-z)*j/k
    if(!arriba){
     for(const b of pilares)distancia=Math.min(distancia,Math.hypot(u-b.x,v-b.z))
     continue
    }
    const h=offsetPuente(u,v,a,NaN)
    if(u< -9512&&v<2585){
     assert(h>5.8,'Sin piso superior en '+[u,v,h])
     assert.equal(offsetPuente(u,v,a,0),0)
    }
    const piso=altura(u,v)+h
    if(j)pendiente=Math.max(pendiente,Math.abs(piso-previo)*k/L)
    previo=piso
    muestras++
   }
  }
 }
}
console.log({salidas,llegadas,muestras,pilares:pilares.length,distancia,pendiente})
assert.equal(salidas,10)
assert.equal(llegadas,13)
assert(distancia>2.7)
assert(pendiente<.12)

// Tampoco debe aparecer asfalto a ras donde el único eje es el del viaducto.
const {preparar}=await import('./prueba_carga.mjs')
const {T,mats,construirSector,limpiar}=await preparar(false)
try{
 for(const n of [0,1,2]){
  const g=await construirSector('-37_10',n)
  const asfalto=(x,z)=>new T.Raycaster(new T.Vector3(x,1000,z),new T.Vector3(0,-1,0))
   .intersectObjects(g.children).some(hit=>hit.object.material===mats.road)
  assert.equal(asfalto(-9470.828653,2494.75348),false,'Salidas duplicada en el suelo')
  assert.equal(asfalto(-9513.1,2496.7),true,'Falta Llegadas')
 }
}finally{await limpiar()}
