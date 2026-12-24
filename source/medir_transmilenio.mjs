// node source/medir_transmilenio.mjs a05bafb
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import * as T from '../dist/three.module.min.js'
import {transmilenio} from '../dist/transmilenio.js'

// --dinamica permite comparar revisiones con geometrías distintas.
// Conserva posiciones, orientaciones, articulación, ruedas, puertas y colisiones.
const ref=process.argv[2],dinamica=process.argv.includes('--dinamica')
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
// Cargar también los modelos y la red de esa revisión. Compartir la
// fábrica actual ocultaría regresiones en ruedas, puertas o articulación.
const modulos=new Map()
function modulo(nombre){
 if(modulos.has(nombre))return modulos.get(nombre)
 const fuente=execFileSync('git',['show',`${ref}:dist/${nombre}`],{cwd:raiz,encoding:'utf8'})
 const codigo=fuente.replace(/from ['"]\.\/([a-zA-Z0-9_.-]+)['"]/g,(_,archivo)=>"from '"+modulo(archivo)+"'")
 const url='data:text/javascript;base64,'+Buffer.from(codigo).toString('base64')
 modulos.set(nombre,url)
 return url
}
const {transmilenio:anterior}=await import(modulo('transmilenio.js'))
const altura=(x,z)=>7+.001*x+.002*z
globalThis.requestAnimationFrame=setImmediate
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}

function huella(scene){
 const h=createHash('sha256')
 for(const g of scene.children[0].children){
  h.update(JSON.stringify([g.name,g.visible,...g.position.toArray(),...g.rotation.toArray()]))
  if(!g.visible)continue
  if(dinamica){
   if(g.name.startsWith('TransMilenio ')){
    g.traverse(o=>{
     if(o.isGroup||o.isInstancedMesh||o.rotation.x!==0)h.update(JSON.stringify(o.matrixWorld.elements))
     if(o.isInstancedMesh)h.update(o.instanceMatrix.array)
    })
   }
   continue
  }
  g.traverse(o=>{
   h.update(JSON.stringify([o.type,o.visible,...o.matrixWorld.elements]))
   if(o.isInstancedMesh)h.update(o.instanceMatrix.array)
   if(o.isMesh){
    if(o.geometry.index)h.update(o.geometry.index.array)
    for(const a of Object.values(o.geometry.attributes))h.update(a.array)
   }
  })
 }
 return h.digest('hex')
}
let cuadros=0,sondeos=0
for(const [x,z] of [[-854,-389],[-580,470],[405,1104]]){
 const escenas=[new T.Scene(),new T.Scene()],motores=[anterior,transmilenio].map((crear,i)=>crear(T,escenas[i],altura))
 await motores[1].preparar(x,z)
 assert.equal(escenas[1].children[0].children.length,0,'La preparación no adelanta la aparición de actores')
 const tiempos=[[],[]]
 for(let i=0;i<1200;i++){
  const p={x:x+i*.18,z:z+i*.34},dt=1/60
  for(const [k,motor] of motores.entries()){
   const t=performance.now();motor.actualizar(p,dt)
   tiempos[k].push(performance.now()-t)
   escenas[k].updateMatrixWorld()
  }
  if(i%11!==0)continue
  assert.equal(huella(escenas[0]),huella(escenas[1]),`Cuadro ${i} desde ${x}, ${z}`)
  cuadros++
  for(const g of escenas[0].children[0].children){
   if(!g.visible)continue
   const {x,z}=g.position
   for(const dx of [-1.2,0,1.2]){
    assert.equal(motores[0].bloqueo(x+dx,z,.3),motores[1].bloqueo(x+dx,z,.3));sondeos++
   }
  }
 }
 const resumen=tiempos.map(t=>({primero:t[0],p99:t.slice(1).sort((a,b)=>a-b)[1187]}))
 console.log({x,z,antes:resumen[0],despues:resumen[1]})
}
assert.ok(sondeos>1000)
console.log({cuadros,sondeos})
