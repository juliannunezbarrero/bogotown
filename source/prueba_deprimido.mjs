import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as THREE from '../dist/three.module.min.js'
import {hueco94,hundido,muros94,offset94,permite94,prepararMuros94} from '../dist/hundido.js'
import {plano94} from '../dist/ramales94.js'
import {altura,cargarPagina} from '../dist/relieve.js'

globalThis.fetch=async path=>new Response(await readFile(new URL('../dist/'+path,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate

const exterior=[-541,-255]
const anillo=[-386,-255]
const tablero=[-440,-246]
assert.equal(hueco94(...exterior),false)
assert.equal(hueco94(-418,-280),false)
assert.equal(hueco94(...anillo),true)
assert.equal(offset94(...anillo,0,-5.8),-5.8)
assert.equal(offset94(...tablero,0,0),0)
assert.equal(offset94(...tablero,0,-5.8),-5.8)
assert.equal(permite94(...tablero,0,0),true)
assert.equal(permite94(...tablero,0,-5.8),true)
assert.equal(permite94(...anillo,0,0),false)
assert.equal(permite94(...exterior,0,-5.8),false)

const rampa=[exterior,[-536,-256],[-520,-262],[-500,-270],[-480,-277],[-465,-284]]
let anterior=0
for(let j=1;j<rampa.length;j++){
 const [a,b]=[rampa[j-1],rampa[j]]
 for(let i=1;i<=50;i++){
  const x=a[0]+(b[0]-a[0])*i/50,z=a[1]+(b[1]-a[1])*i/50
  assert.ok(permite94(x,z,0,anterior),`No dejó avanzar en (${x},${z})`)
  const offset=offset94(x,z,0,anterior)
  assert.ok(Math.abs(offset-anterior)<.19,`Discontinuidad en (${x},${z})`)
  anterior=offset
 }
}
assert.ok(anterior<-5.77)
const nodos=new Map()
const clave=p=>p.slice(0,2).join(',')
for(const [, , eje] of plano94.rasantes){
 for(let i=1;i<eje.length;i++)for(const [a,b] of [[eje[i-1],eje[i]],[eje[i],eje[i-1]]]){
  const k=clave(a),adyacentes=nodos.get(k)||[]
  adyacentes.push(b)
  nodos.set(k,adyacentes)
 }
}
// Pendiente de cada rampa por su eje, en cuerdas de 5 m: rasante de 8,5 %
// más lo que sume una mezcla en un empalme. Los ramales que se separan en V a
// distinta cota ya no se mezclan (llevan separador), así que no hay picos.
let pendiente=0
for(const [x,z] of plano94.bocas){
 const perfil=[[0,0]]
 assert.ok(Math.abs(offset94(x,z,0,-.1))<.035,`Boca desigual en (${x},${z})`)
 let a=[Math.round(x*1000)/1000,Math.round(z*1000)/1000,0],nivel=0
 while(a[2]<88){
  const b=(nodos.get(clave(a))||[]).filter(t=>t[2]>a[2]).sort((u,v)=>v[2]-u[2])[0]
  if(!b)break
  const pasos=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.3)
  for(let i=1;i<=pasos;i++){
   const t=i/pasos,X=a[0]+(b[0]-a[0])*t,Z=a[1]+(b[1]-a[1])*t
   assert.ok(permite94(X,Z,0,nivel),`Acceso bloqueado en (${X},${Z})`)
   const h=offset94(X,Z,0,nivel)
   assert.ok(Math.abs(h-nivel)<.12)
   nivel=h
   perfil.push([perfil.at(-1)[0]+Math.hypot(a[0]-b[0],a[1]-b[1])/pasos,h])
  }
  a=b
 }
 for(let i=0,j=0;i<perfil.length;i++){
  while(perfil[i][0]-perfil[j][0]>5)j++
  if(perfil[i][0]-perfil[j][0]>4.5)pendiente=Math.max(pendiente,Math.abs(perfil[i][1]-perfil[j][1])/(perfil[i][0]-perfil[j][0]))
 }
 assert.ok(nivel<-5.77,`Rasante incompleta desde (${x},${z})`)
}
assert.ok(pendiente<.1,`Rampa al ${(pendiente*100).toFixed(1)} %`)

await Promise.all([cargarPagina(-768,-115),cargarPagina(0,-115),cargarPagina(-768,-883),cargarPagina(0,-883)])
// El MDT ya traía la zanja real; source/rellenar_mdt94.mjs la rellena para
// que la obra no cuente dos veces. Las losas quedan a la cota de la calle.
let hundimiento=0
for(const [eje] of plano94.puentes)for(const [x,z] of eje){
 const anillo60=Array.from({length:8},(_,k)=>altura(x+60*Math.cos(k*Math.PI/4),z+60*Math.sin(k*Math.PI/4))).sort((a,b)=>a-b)
 hundimiento=Math.max(hundimiento,(anillo60[3]+anillo60[4])/2-altura(x,z))
}
assert.ok(hundimiento<.6,`Losa hundida ${hundimiento.toFixed(2)} m bajo la calle vecina: falta node source/rellenar_mdt94.mjs`)
// Gálibo bajo todas las losas (intradós a 0,56 m bajo la rasante superior).
let galibo=Infinity
for(const [a,b,c] of plano94.pavimentoTableros){
 const x=(a[0]+b[0]+c[0])/3,z=(a[1]+b[1]+c[1])/3
 if(hueco94(x,z))galibo=Math.min(galibo,-.56-offset94(x,z,0,-3))
}
assert.ok(galibo>5,`Gálibo de ${galibo.toFixed(2)} m bajo una losa`)
// Separadores: el de la salida a la Avenida 19 (ramales 8 y 10) existe, une
// cotas distintas y no se puede atravesar.
prepararMuros94()
const separador=muros94.find(([a])=>a.via===8&&a.alto-a.bajo>2)
assert.ok(separador,'Falta el separador entre los ramales 8 y 10')
assert.equal(permite94(...separador[0].p,0,separador[0].bajo),false)
const scene=new THREE.Scene()
const deprimido=hundido(THREE,scene,altura)
deprimido.actualizar(500,900)
assert.equal(scene.children.length,0)
await deprimido.preparar(...rampa[0])
const grupo=scene.children[0]
assert.ok(grupo.visible&&grupo.children.length>=7)
assert.equal(grupo.children.filter(m=>m.name==='asfalto').length,1)
let triangulos=0
for(const {name,geometry} of grupo.children){
 assert.ok(geometry.attributes.position.array.every(Number.isFinite),name)
 assert.ok(geometry.attributes.normal.array.every(Number.isFinite),name)
 for(let i=0;i<geometry.attributes.position.count;i+=3){
  const p=geometry.attributes.position
  const a=new THREE.Vector3().fromBufferAttribute(p,i)
  const b=new THREE.Vector3().fromBufferAttribute(p,i+1)
  const c=new THREE.Vector3().fromBufferAttribute(p,i+2)
  assert.ok(b.sub(a).cross(c.sub(a)).length()>1e-8,`Triángulo degenerado en ${name}`)
  triangulos++
 }
}
const rayo=new THREE.Raycaster(
 new THREE.Vector3(tablero[0],altura(...tablero)+20,tablero[1]),new THREE.Vector3(0,-1,0)
)
const cruces=rayo.intersectObject(grupo.children.find(m=>m.name==='asfalto'))
const niveles=[...new Set(cruces.map(c=>Math.round((c.point.y-altura(...tablero))*10)/10))]
assert.deepEqual(niveles,[.2,-5.6])
deprimido.actualizar(500,900)
assert.equal(grupo.visible,false)
deprimido.actualizar(...rampa[0])
assert.equal(scene.children.length,1)
assert.equal(grupo.visible,true)
console.log({rampa:anterior,galibo:+galibo.toFixed(2),separadores:muros94.length,pendiente:+pendiente.toFixed(3),hundimiento:+hundimiento.toFixed(2),tablero:niveles,triangulos})
