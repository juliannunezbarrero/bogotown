// node source/prueba_listas_sueltas.mjs
// Al armar una cuadra, las listas a medio crecer se sueltan en el momento, sin
// esperar al recolector: sólo queda ocupado lo que va en las mallas y la
// reserva de Batch.Lista. Y soltarlas no cambia ni un vértice.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'

// Anotar cada arreglo que nace mientras corre `fn`.
const tipos=['Float32Array','Uint32Array','Uint16Array']
function anotar(fn){
 const nacidos=[],originales=tipos.map(k=>globalThis[k])
 tipos.forEach((k,i)=>{
  const X=globalThis[k]=new Proxy(originales[i],{construct(C,a){const r=Reflect.construct(C,a);if(!(a[0] instanceof ArrayBuffer))nacidos.push(r.buffer);return r}})
  originales[i].prototype.constructor=X
 })
 try{return [fn(),new Set(nacidos)]}
 finally{tipos.forEach((k,i)=>{globalThis[k]=originales[i];originales[i].prototype.constructor=originales[i]})}
}
const deMallas=raiz=>{
 const s=new Set()
 raiz.traverse(o=>{if(o.geometry)for(const a of [o.geometry.index,...Object.values(o.geometry.attributes)])if(a)s.add((a.data??a).array.buffer)})
 return s
}
const bytes=l=>[...l].reduce((s,b)=>s+b.byteLength,0)

// 1. Los lotes de la cuadra.
const render=(await readFile(new URL('../dist/render.js',import.meta.url))).toString()
const desde=render.indexOf('export class Batch'),hasta=render.indexOf('export function lighting')
assert.ok(desde>0&&hasta>desde)
const materiales={ladrillo:new T.MeshBasicMaterial(),vidrio:new T.MeshBasicMaterial()}
const Batch=Function('T','scene','mats','V','col','PI',render.slice(desde,hasta).replace('export class Batch','return class Batch'))(
 T,new T.Scene(),materiales,(...a)=>new T.Vector3(...a),c=>new T.Color(c),Math.PI)
const CARAS=70000
const [g,nacidos]=anotar(()=>{
 const b=new Batch(new T.Group(),false)
 for(let i=0;i<CARAS;i++)for(const m of ['ladrillo','vidrio'])b.face(m,[[i,1,0],[i+1,1,0],[i+1,2,0],[i,2,0]],0x336699)
 return b.finish()
})
const vivas=deMallas(g),{flotantes,indices,normales,colores}=Batch.Lista
const reserva=new Set([flotantes,indices,normales,colores].flatMap(m=>[...m.values()].flat().map(a=>a.buffer)))
assert.ok(bytes(reserva)<12*1048576)
// Las dos mesas de unir esquinas son fijas y chicas.
for(const a of [Batch.casillas,Batch.destinos])if(a){assert.ok(a.byteLength<=262144);reserva.add(a.buffer)}
const sobra=[...nacidos].filter(b=>!vivas.has(b)&&!reserva.has(b))
assert.equal(bytes(sobra),0,'quedaron listas de trabajo ocupadas')
for(const o of g.children){
 const {position:p,normal:n,color:c,uv}=o.geometry.attributes,i=o.geometry.index
 assert.equal(p.count,CARAS*4);assert.equal(i.count,CARAS*6)
 for(const k of [0,1,CARAS>>1,CARAS-1]){
  assert.deepEqual([...p.array.subarray(k*12,k*12+12)],[k,1,0,k+1,1,0,k+1,2,0,k,2,0])
  assert.deepEqual([...i.array.subarray(k*6,k*6+6)],[0,1,2,0,2,3].map(j=>j+k*4))
  assert.equal(Math.abs(n.getZ(k*4)),1);assert.equal(uv.getX(k*4+1),1);assert.ok(c.getZ(k*4)>c.getX(k*4))
 }
}

// 2. Las copias para los espejos, con y sin multi_draw. (prueba_lote_espejo.mjs ve el lote del celular.)
for(const [ligero,multiple] of [[true,true],[false,true],[false,false]]){
 const scene=new T.Scene(),copia=new T.Scene(),cam=new T.PerspectiveCamera(71,1.7,.085,17000)
 const mats=Object.fromEntries(['oak','ash','brick','road','paving'].map(k=>[k,new T.MeshBasicMaterial()]))
 const actualizar=entorno(T,scene,copia,cam,mats,planos(T,cam),ligero,multiple),plaza=new T.Group()
 for(let j=-2;j<=2;j++)for(let k=-3;k<=3;k++){
  const p=new T.PlaneGeometry(12,12,24,24).rotateX(-Math.PI/2)
  p.setAttribute('color',new T.BufferAttribute(new Float32Array(p.attributes.position.count*3).fill(.7),3))
  const o=new T.Mesh(p,mats.paving);o.position.set(18*k,0,18*j);plaza.add(o)
 }
 plaza.updateMatrixWorld()
 const [,nacen]=anotar(()=>{for(const _ of scene.userData.prepararEspejo(plaza,new T.Vector3()));scene.add(plaza);actualizar(0)})
 assert.ok(copia.children.length)
 const enMallas=deMallas(copia)
 for(const m of copia.children)for(const a of [m.geometry.index,...Object.values(m.geometry.attributes)])if(a)assert.ok((a.data??a).array.length,'una malla del espejo quedó vacía')
 // Lo suelto que no es de ninguna malla son tablas pequeñas de Three (matrices, tramos).
 const resto=bytes([...nacen].filter(b=>!enMallas.has(b)))
 console.log({ligero,multiple,mallas:bytes(enMallas),resto})
 assert.ok(resto<bytes(enMallas)*.1,'quedaron copias intermedias del espejo ocupadas')
 actualizar.dispose()
}
console.log('Listas de trabajo sueltas ·',nacidos.size,'arreglos,',bytes(vivas),'bytes en mallas')
