// Ejecutar en Node. Usa los vidrios de Balcony 93 del nivel cercano.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {descomprimir,montarThree} from '../dist/chico.js'
import {construir} from '../dist/geometria.js'
import {planos} from '../dist/planos.js'
import {sereno} from '../dist/luzDelDia.js'
// Aquí se comprueba el camino anterior completo (?reflejo=vivo).
sereno.value=[1e6,2e6,0,1]
const [f,m,c]=await Promise.all(['-1_-2','balcony93-m','balcony93-c'].map(async nombre=>
 descomprimir(await readFile(new URL('../dist/calle/'+nombre+'.bin',import.meta.url)))))
const escena=new T.Scene(),cam=new T.PerspectiveCamera(71,1.7,.085,17000),selector=planos(T,cam)
montarThree(T,escena,null)(f[0],2,construir(f[0],m,c))
escena.updateMatrixWorld()
const paños=escena.children[0].children[1]
paños.material.userData={espejo:true,balcony:true}
for(const _ of selector.anticipar(paños)){}
assert.ok(!selector.elegir(900))
selector.agregar(paños)
let tiempo=1000
function cuadro(x,z,a,inclinacion=0){
 cam.position.set(x,1.73,z)
 cam.rotation.set(inclinacion,-a,0,'YXZ');cam.updateMatrixWorld()
 return selector.elegir(tiempo+=16)
}
let vista
for(let i=0;i<18;i++)vista=cuadro(-5.5,-145.125,-Math.PI/2)
assert.ok(vista?.peso>.99&&vista.normal.x>.999&&Math.abs(vista.constante-10.8)<.05,JSON.stringify(vista))
for(let i=0;i<100;i++){
 vista=cuadro(-5.5,-145.125+i*.02,-Math.PI/2)
 assert.ok(vista?.peso>.99&&Math.abs(vista.constante-10.8)<.05)
}
// Mirada paralela a la calle. Aún queda vidrio en el campo lateral.
for(let i=0;i<22;i++)vista=cuadro(-5.5,-145.125,0)
assert.ok(vista?.normal.x>.999&&vista.peso>.99)
for(let i=0;i<12;i++)vista=cuadro(-5.5,-145.125,Math.PI/2)
assert.equal(vista,null)
for(let i=0;i<16;i++)vista=cuadro(5.45,-140.25,-1.45,.13)
assert.ok(vista?.peso>.9&&vista.normal.x>.999,JSON.stringify(vista))
selector.quitar(paños)
for(let i=0;i<10;i++)vista=cuadro(5.45,-140.25,-1.45,.13)
assert.equal(vista,null)
const b=new T.Mesh(new T.PlaneGeometry(10,5),new T.MeshBasicMaterial())
b.material.userData={espejo:true,urbano:true}
b.position.set(0,2.5,-10);b.updateMatrixWorld()
const uv=b.geometry.attributes.uv
for(let i=0;i<uv.count;i++)uv.setX(i,540)
selector.agregar(b)
assert.equal(cuadro(0,0,0),null)
selector.quitar(b)
for(let i=0;i<uv.count;i++)uv.setX(i,128)
selector.agregar(b)
for(let i=0;i<15;i++)vista=cuadro(0,0,0)
assert.ok(vista?.normal.z>.99&&vista.constante===10)
// Dos frentes en una esquina. Durante el giro se mantienen dos cámaras
// independientes sin interpolar entre las normales de los edificios.
const seki=new T.Mesh(new T.PlaneGeometry(34,3.52),new T.MeshBasicMaterial())
seki.material.userData.espejo=true
seki.rotation.y=-Math.PI/2;seki.position.set(13.07,2,0);seki.updateMatrixWorld()
selector.agregar(seki)
let simultaneos=0,anterior=[1,0]
for(let i=0;i<=180;i++){
 vista=cuadro(0,0,i*Math.PI/360)
 const par=[vista,selector.segundo()].filter(Boolean)
 const pesos=[0,0]
 for(const v of par){
  assert.ok(v.normal.x<-.999||v.normal.z>.999)
  const k=v.normal.x<-.999?1:0
  assert.ok(Math.abs(v.constante-(k?13.07:10))<.001)
  pesos[k]=v.peso
 }
 if(pesos.every(p=>p>.99))simultaneos++
 for(let j=0;j<2;j++)assert.ok(Math.abs(pesos[j]-anterior[j])<=.15,JSON.stringify({i,pesos,anterior}))
 anterior=pesos
}
assert.ok(simultaneos>12,simultaneos)
assert.ok(vista?.peso>.99&&Math.abs(vista.constante-13.07)<.001)
console.log('Balcony 93 estable durante 100 pasos. Dos espejos completos en',simultaneos,'ángulos del giro.')

// Un lote de fachadas y las mismas ventanas por separado han de elegir
// idénticos espejos en curvas, bordes de pantalla y giros de cámara.
const agrupadas=planos(T,cam),sueltas=planos(T,cam)
const vidrio=new T.MeshBasicMaterial({side:T.DoubleSide})
vidrio.userData.espejo=true
const posiciones=[]
for(let i=0;i<83;i++){
 const g=new T.PlaneGeometry(3,5)
 g.translate((i%17-8)*4,2.6,-(8+i*.32))
 const o=new T.Mesh(g,vidrio)
 sueltas.agregar(o)
 for(const j of g.index.array){
  const a=g.attributes.position
  posiciones.push(a.getX(j),a.getY(j),a.getZ(j))
 }
}
const todo=new T.BufferGeometry()
todo.setAttribute('position',new T.Float32BufferAttribute(posiciones,3))
agrupadas.agregar(new T.Mesh(todo,vidrio))
let principales=0
for(let i=0;i<360;i++){
 cam.position.set(24*Math.sin(i*.03),1.72,-4+5*Math.sin(i*.07))
 cam.rotation.set(.18*Math.sin(i*.02),Math.PI*Math.cos(i*.051),0,'YXZ')
 cam.updateMatrixWorld()
 function elegir(selector){
  return [selector.elegir(1000+16*i),selector.segundo(),selector.tercero()]
   .map(p=>p&&[...p.normal.toArray(),p.constante,p.peso,p.alcance])
 }
 const previstos=elegir(sueltas)
 if(previstos[0])principales++
 assert.deepEqual(elegir(agrupadas),previstos,'Vista '+i)
}
assert.ok(principales>60)

// El fundido al acelerar debe terminar en los tres pases y, tras frenar,
// se elige la fachada nueva aunque la cámara haya seguido avanzando.
cam.position.set(0,1.72,0);cam.rotation.set(0,0,0);cam.updateMatrixWorld()
let reloj=12000
const pasoRapido=v=>agrupadas.elegir(reloj+=16,v)
for(let i=0;i<20;i++)pasoRapido(0)
assert.ok(pasoRapido(100/3.6)?.peso>.9)
for(let i=0;i<60;i++)pasoRapido(100/3.6)
assert.deepEqual([pasoRapido(100/3.6),agrupadas.segundo(),agrupadas.tercero()],[null,null,null])
cam.position.x=8;cam.updateMatrixWorld()
for(let i=0;i<24;i++)pasoRapido(0)
assert.ok(pasoRapido(0)?.peso>.99)
