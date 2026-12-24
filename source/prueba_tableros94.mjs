import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as THREE from '../dist/three.module.min.js'
import {hueco94,hundido,offset94,permite94} from '../dist/hundido.js'
import {plano94} from '../dist/ramales94.js'
import {altura,cargarPagina} from '../dist/relieve.js'

globalThis.fetch=async path=>new Response(await readFile(new URL('../dist/'+path,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate
await Promise.all([cargarPagina(-768,-115),cargarPagina(0,-115),cargarPagina(-768,-883),cargarPagina(0,-883)])
const scene=new THREE.Scene()
await hundido(THREE,scene,altura).preparar(-420,-280)
const {children}=scene.children[0]
// Examinar la geometría final, no sólo el eje o la máscara de la excavación.
const invasiones={}
const rayo=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(0,-1,0))
const pistas=children.filter(o=>['asfalto','cuneta'].includes(o.name))
assert.equal(plano94.puentes.length,8)
let controles=0
for(const [i,[eje,carriles]] of plano94.puentes.entries()){
 const ancho=Math.max(2.38,carriles*1.58+.44)
 for(let j=1;j<eje.length;j++){
  const [x,z]=eje[j-1],[X,Z]=eje[j],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  for(const {name,geometry} of children){
   if(!['hormigon','albardilla','metal','anden94','barandaPeaton94','cantoPeaton94','zocalo'].includes(name))continue
   const pos=geometry.attributes.position
   for(let k=0;k<pos.count;k++){
    const a=pos.getX(k),b=pos.getZ(k),s=(a-x)*u+(b-z)*v,d=(b-z)*u-(a-x)*v
    if(s<.03||s>l-.03||Math.abs(d)>ancho-.40)continue
    const h=pos.getY(k)-altura(a,b)
    if(h>.228){
     const id=(i+1)+' '+name
     invasiones[id]??={n:0,a,b,d,h}
     invasiones[id].n++
    }
   }
  }
  for(let k=0;k<carriles;k++)for(let s=.25;s<l;s+=.5){
   const d=ancho*((2*k+1)/carriles-1),a=x+u*s-v*d,b=z+v*s+u*d
   assert.ok(permite94(a,b,0,0)&&offset94(a,b,0,0)===0,'Falta paso superior '+(i+1))
   if(!hueco94(a,b))continue
   const h=offset94(a,b,0,-5.8)
   assert.ok(h<-.45&&permite94(a,b,0,h),'Falta paso inferior '+(i+1))
   const y=altura(a,b)+.185
   rayo.ray.origin.set(a,y+2,b)
   const intersecciones=rayo.intersectObjects(pistas)
   assert.ok(intersecciones.some(c=>Math.abs(c.point.y-y)<.045),'Sin asfalto arriba '+[a,b])
   assert.ok(intersecciones.some(c=>Math.abs(c.point.y-y-h)<.17),'Sin superficie abajo '+[a,b])
   controles++
  }
 }
}
assert.ok(controles>450)
console.log(plano94.puentes.length,"tableros y",controles,"muestras a dos niveles")
assert.deepEqual(invasiones,{})
