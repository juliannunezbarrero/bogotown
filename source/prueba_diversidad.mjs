import {abrir} from './personas/apretar.mjs'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {GLTFLoader} from '../dist/GLTFLoader.js'
import {mergeGeometries} from '../dist/BufferGeometryUtils.js'
import {realistas,personaDe} from '../dist/modelosPersonas.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const leer=path=>readFile(new URL('../dist/'+path,import.meta.url))
const src=String(await leer('vida.js'))
const {unir,vestir}=Function('T',`
 const {PI,sin,cos}=Math
 ${src.slice(src.indexOf('const paso=t=>'),src.indexOf('function pierna(g,lado)'))}
 ${src.slice(src.indexOf('const camisetas='),src.indexOf('const detalles=new Map'))}
 return {unir,vestir}
`)(T)
const perfiles=new Set(),pieles=new Set(),proporciones=[]
let programa
const glb=['casual-man','casual-woman','business-man','business-woman']
for(const [tipo,nombre] of glb.entries()){
 const datos=abrir(await leer('calle/'+nombre+'.bin'))
 const g=await new GLTFLoader().parseAsync(datos.buffer.slice(datos.byteOffset,datos.byteOffset+datos.byteLength),'')
 const cortes=g.asset.extras.patronPrenda
 assert.ok(cortes.length>1&&cortes.every(([i],j)=>j?i>cortes[j-1][0]:i===0))
 let triangulos=0
 g.scene.traverse(o=>{
  if(!o.isSkinnedMesh)return
  const {index,attributes}=o.geometry
  assert.ok(index.array.every(i=>i<attributes.position.count))
  triangulos+=index.count/3
 })
 assert.ok(triangulos>9000&&triangulos<10500,nombre+' '+triangulos)
 g.scene.updateMatrixWorld(true)
 const modelo=unir(g,mergeGeometries),m=g.scene.getObjectByProperty('isSkinnedMesh',true)
 for(const atributo of Object.values(m.geometry.attributes))assert.ok(atributo.array.every(Number.isFinite))
 const pielOriginal=modelo.base[0].color
 for(let j=0;j<256;j++){
  const id=Math.imul(1+tipo*256+j,2654435761)>>>0
  const q={id,tipo}
  vestir(m.material,q,modelo)
  const shader={uniforms:{},vertexShader:'void main(){\n#include <begin_vertex>\n}',fragmentShader:'void main(){\n#include <map_fragment>\n}'}
  m.material.onBeforeCompile(shader)
  programa=shader
  const {tonos,cuerpo,rasgos}=shader.uniforms,[piel,tinte]=tonos.value
  const cara=pielOriginal.clone().multiply(tinte)
  for(const c of ['r','g','b'])assert.ok(Math.abs(cara[c]-piel[c])<1e-6,nombre)
  assert.ok(q.holgura>=0&&q.holgura<.09)
  perfiles.add([...cuerpo.value,...rasgos.value].join(','))
  proporciones.push(cuerpo.value.toArray())
  pieles.add(piel.getHex())
 }
}
assert.equal(perfiles.size,1024)
assert.ok(pieles.size>100)
for(let i=0;i<4;i++){
 const v=proporciones.map(p=>p[i])
 assert.ok(Math.max(...v)-Math.min(...v)>=[.39,.34,.43,.8][i])
}
// Personas realistas: varias por clase y la semilla de personaDe llega a todas.
// Su ropa y su piel vienen horneadas; vestir solo varía la exposición.
const exposiciones=new Set()
assert.ok(!realistas.some(r=>/^nin[oa]/.test(r[0])),'los niños no salen a la calle, donde hay carros y balas')
for(let tipo=0;tipo<4;tipo++){
 const deClase=realistas.filter(r=>r[1]===tipo).map(r=>r[0]).sort()
 assert.ok(deClase.length>=2,'clase '+tipo)
 const elegidas=new Set()
 for(let semilla=0;semilla<4096;semilla++)elegidas.add(personaDe(tipo,Math.imul(semilla,2654435761)>>>7))
 assert.deepEqual([...elegidas].sort(),deClase)
 const datos=abrir(await leer('calle/'+deClase[0]+'.bin'))
 const g=await new GLTFLoader().parseAsync(datos.buffer.slice(datos.byteOffset,datos.byteOffset+datos.byteLength),'')
 const modelo=unir(g,mergeGeometries),m=g.scene.getObjectByProperty('isSkinnedMesh',true)
 assert.ok(modelo.realista&&modelo.maps[0]===m.material.map,deClase[0])
 for(let j=0;j<64;j++){
  const q={id:Math.imul(1+tipo*64+j,2654435761)>>>0,tipo}
  vestir(m.material,q,modelo)
  assert.ok(q.holgura===0&&q.guino&&q.peinado)
  exposiciones.add(m.material.color.r)
 }
}
assert.ok(exposiciones.size>=10&&Math.min(...exposiciones)>=.9&&Math.max(...exposiciones)<=1.1)
if(process.argv.includes('--glsl'))console.log(JSON.stringify([programa.vertexShader,programa.fragmentShader]))
else console.log({plantillas:glb.length,perfiles:perfiles.size,tonos:pieles.size,realistas:realistas.length})
