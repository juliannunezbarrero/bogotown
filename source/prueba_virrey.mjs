import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {apoyoVirrey,bloqueaVirrey,enCauceVirrey,recortarVirrey,sendaVirrey,virrey} from '../dist/virrey.js'

const base=new URL('../dist/',import.meta.url)
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,base)))
await Promise.all([cargarRelieve(),...[-768,0,768].map(x=>cargarPagina(x,653))])

const x=83.35,z=468.89,angulo=-1.604,u=Math.cos(angulo),v=Math.sin(angulo)
const escena=new T.Scene()
const quebrada=virrey(T,escena)
quebrada.actualizar(94.9,432.1,.016)
await new Promise(setImmediate)
quebrada.actualizar(94.9,432.1,0)
assert.equal(escena.children.length,1,'Un solo tramo de geometría por cuadro')
for(let i=0;i<6;i++)quebrada.actualizar(94.9,432.1,0)
assert.ok(escena.children.length>=2&&escena.children.length<=6,'Carga una ventana del corredor')
escena.updateMatrixWorld(true)
const agua=escena.children.map(g=>g.children.find(m=>m.name==='Quebrada del Virrey'))
const orilla=escena.children.map(g=>g.children.find(m=>m.name==='Orillas y puentes del Virrey'))
function impacto(mallas,x,z){
  return new T.Raycaster(new T.Vector3(x,altura(x,z)+6,z),new T.Vector3(0,-1,0)).intersectObjects(mallas)[0]
}
const tablero=impacto(orilla,x,z),corriente=impacto(agua,x,z)
assert.ok(tablero&&corriente,'El tablero y el agua cubren el eje')
assert.ok(tablero.point.y-corriente.point.y>1.05,'El agua pasa bajo el tablero')
assert.equal(apoyoVirrey(x,z),0,'La plaza de la 15 es continua, sin lomo de puente')
assert.ok(Math.abs(tablero.point.y-altura(x,z)-.10)<.04,'Intradós de la plaza')
for(let a=69.6;a<134.3;a+=.2)assert.equal(bloqueaVirrey(a,469,.29),false)
for(const [a,b] of [[68.2,470.5],[135.6,467.8]])assert.equal(bloqueaVirrey(a,b,.29),true)
assert.ok(!impacto(agua,x,z-5),'La corriente queda dentro del cauce')

// Las orillas laterales por sí solas dejan pasar la luz del cielo bajo
// la lámina de agua. Medir el lecho central lejos de los tableros.
for(const [a,b] of [[137,467.9],[150,467.8],[205,467.3]]){
 const lecho=impacto(orilla,a,b),lamina=impacto(agua,a,b)
 assert.ok(lecho&&lamina)
 assert.ok(Math.abs(lamina.point.y-lecho.point.y-.26)<.01)
 assert.ok(lamina.object.material.transparent&&!lamina.object.material.depthWrite)
}
const primerCuadro=new T.Scene()
const carga=virrey(T,primerCuadro)
await carga.preparar(180.38,467.53)
assert.equal(primerCuadro.children.length,1)
assert.ok(primerCuadro.getObjectByName('Quebrada del Virrey'))
carga.actualizar(180.38,467.53,.016)
assert.equal(primerCuadro.children.length,2)
const anchoLibre=.29
for(let s=-7;s<7;s+=.04){
  const X=x+s*u,Z=z+s*v
  assert.equal(bloqueaVirrey(X,Z,anchoLibre),false,`Se puede cruzar en ${X}, ${Z}`)
}
assert.equal(bloqueaVirrey(x,z,1.06,true),true,'La pasarela es peatonal')
assert.equal(bloqueaVirrey(95.22,468.53,1.06,true),false,'Carrera 15 conserva su cruce vehicular')
assert.equal(bloqueaVirrey(x-8,z,anchoLibre),false,'Circulación libre frente al CAI')
assert.equal(enCauceVirrey(x,z),true)
assert.equal(enCauceVirrey(x,z-5),false)
assert.equal(sendaVirrey(9,[[102.8,468.3],[76.6,469.1],[68.5,470.6]]),true)
assert.equal(sendaVirrey(6,[[102.8,468.3],[76.6,469.1],[68.5,470.6]]),false)

const suelo=new T.MeshLambertMaterial(),asfalto=new T.MeshLambertMaterial()
const recorte=recortarVirrey(T,{grass:suelo,road:asfalto})
const g=new T.Group(),losa=new T.Mesh(new T.PlaneGeometry(),suelo),via=new T.Mesh(new T.PlaneGeometry(),asfalto)
g.add(losa,via)
recorte(g,0,2)
assert.notEqual(losa.material,suelo)
assert.equal(via.material,asfalto)
const shader=()=>({uniforms:{},vertexShader:'void main() {\n#include <begin_vertex>\n}',
  fragmentShader:'void main() {\n#include <color_fragment>\n}'})
const corte=shader()
losa.material.onBeforeCompile(corte)
assert.ok(corte.fragmentShader.includes('discard'))
const animado=shader()
agua[0].material.onBeforeCompile(animado)
const t0=animado.uniforms.corrienteVirrey.value
quebrada.actualizar(94.9,432.1,.5)
assert.equal(animado.uniforms.corrienteVirrey.value,t0+.5)

quebrada.actualizar(0,-200,.016)
assert.equal(escena.children.length,0,'Retira el corredor al salir de la zona')
console.log('Virrey: corriente, lecho, tablero, pasos seguros, máscara y carga local verificados.')
