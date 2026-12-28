// El deprimido de la 94 junto a la Diagonal 92: sin gente en los islotes a los que no se puede
// llegar y con baranda donde el andén vuela sobre el ramal.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as THREE from '../dist/three.module.min.js'
import {hueco94,hundido,islote94,offset94,permite94} from '../dist/hundido.js'
import {anden94,apoyoPeaton94} from '../dist/cruces94.js'
import {altura,cargarPagina} from '../dist/relieve.js'

globalThis.fetch=async path=>new Response(await readFile(new URL('../dist/'+path,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate

// Inundar desde la calle lo que se puede pisar a ras: lo que quede seco no tiene acceso.
const paso=.5,X0=-560,Z0=-650,W=680,H=1000,visto=new Uint8Array(W*H),cola=[0]
const pisa=(x,z)=>apoyoPeaton94(x,z)!=null||permite94(x,z,0,0)&&offset94(x,z,0,0)>-.05
visto[0]=1
while(cola.length){
 const k=cola.pop(),i=k%W,j=(k-i)/W
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const I=i+a,J=j+b,q=J*W+I
  if(I<0||J<0||I>=W||J>=H||visto[q]||!pisa(X0+I*paso,Z0+J*paso))continue
  visto[q]=1;cola.push(q)
 }
}
let secos=0
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 const x=X0+i*paso,z=Z0+j*paso
 if(islote94(x,z)){secos++;assert.ok(!visto[j*W+i],`Se llega a pie al islote (${x}, ${z})`)}
}
assert.ok(secos*paso*paso>150,'Faltan islotes')
for(const [x,z] of [[-281.5,-428],[-372,-290],[-458,-254]])assert.ok(islote94(x,z),`(${x}, ${z}) no tiene acceso`)
// La glorieta y el separador oriental sí se alcanzan por sus tableros.
for(const [x,z] of [[-420,-280],[-350,-318]])assert.ok(!islote94(x,z),`(${x}, ${z}) sí tiene acceso`)

// La baranda acompaña todo el borde volado del andén oriental.
await Promise.all([cargarPagina(-768,-115),cargarPagina(0,-115),cargarPagina(-768,-883),cargarPagina(0,-883)])
const scene=new THREE.Scene()
await hundido(THREE,scene,altura).preparar(-420,-280)
const pos=scene.children[0].children.find(m=>m.name==='barandaPeaton94').geometry.attributes.position
const barandas=[]
for(let i=0;i<pos.count;i+=3)barandas.push([(pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/3,(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3])
// Por el eje del andén, desde la Calle 94A hasta donde el ramal sale a la calle.
const [ax,az,bx,bz]=[-281.5,-411.6,-258.4,-448.2],L=Math.hypot(bx-ax,bz-az),u=(bx-ax)/L,v=(bz-az)/L
for(let s=0;s<=L;s+=1){
 // Desde el andén hacia el ramal (al occidente) hasta el canto de la losa.
 let t=0
 const q=d=>[ax+s*u+d*v,az+s*v-d*u]
 while(t<4&&anden94(...q(t)))t+=.05
 const [x,z]=q(t)
 assert.ok(hueco94(...q(t+.2)),`El andén no llega al ramal en (${x}, ${z})`)
 assert.ok(barandas.some(([X,Z])=>Math.hypot(X-x,Z-z)<1),`Falta la baranda en (${x}, ${z})`)
}
console.log('Islotes de la 94: sin gente y con baranda en todo el borde')
process.exit(0)
