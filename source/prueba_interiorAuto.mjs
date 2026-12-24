// Los carros que venían huecos deben tener sillas detrás de los vidrios, en la
// misma malla de molduras, sin salirse de la carrocería ni engordar el modelo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {prepararAutos,prepararModeloAuto,autoReal}=await import('../dist/autosReales.js')
const {conInterior}=await import('../dist/interiorAuto.js')
const T=await import('../dist/three.module.min.js')
await prepararAutos()
const indice=JSON.parse(readFileSync(new URL('autos/indice.json',dist)))
const claves=Object.keys(indice).filter(conInterior)
assert.equal(claves.length,11)
const rayo=new T.Raycaster(),lado=new T.Vector3(-1,0,0)
for(const k of claves){
 await prepararModeloAuto(k)
 const {partes,techo}=autoReal(k,true),g=partes.moldura,[lo,hi]=indice[k].caja
 assert.deepEqual(Object.keys(partes).sort(),Object.keys(indice[k].cerca).sort(),k+': sin piezas ni llamadas de más')
 const n=indice[k].cerca.moldura[1],p=g.attributes.position,antes=indice[k].cerca.moldura[2]/3
 assert.ok(g.index.count/3<antes+450,k+': pocos triángulos')
 for(let i=n;i<p.count;i++){
  const q=[p.getX(i),p.getY(i),p.getZ(i)]
  assert.ok(q.every(Number.isFinite)&&q.every((v,j)=>v>lo[j]+.02&&v<hi[j]-.02),k+': interior fuera de la carrocería '+q)
 }
 // Un rayo que cruza la cabina a la altura del hombro toca un respaldo.
 const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide})),[via,,a,b]=indice[k].ejes
 const z=a+(/^(h1|kangoo)$/.test(k)?.2:.47)*(b-a)+.44
 rayo.set(new T.Vector3(via*.8,techo-.5,z),lado);rayo.far=via*1.6
 assert.ok(rayo.intersectObject(m).length,k+': la cabina sigue vacía')
}
console.log('Interior liviano en',claves.length,'modelos:',claves.join(', '))
