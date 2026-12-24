// node source/prueba_cables_red.mjs
// Los cables de los postes se dibujan, pero ni proyectan sombra ni salen en los vidrios.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
performance.now=()=>0
const mats=Object.fromEntries(['oak','ash','brick','road','paving','glass','solid'].map(k=>[k,new T.MeshPhongMaterial({vertexColors:true})]))
mats.hilo=mats.solid.clone();Object.assign(mats.hilo.userData,{sinSombra:true,sinReflejo:true})
assert.ok(!mats.solid.userData.sinSombra,'Los postes conservan su sombra')
const escena=new T.Scene(),copia=new T.Scene(),cam=new T.PerspectiveCamera(71,1.6,.085,17000)
const pieza=m=>{const g=new T.BoxGeometry(2,2,2);g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(72).fill(.5),3));const o=new T.Mesh(g,mats[m]);o.position.z=-10;const r=new T.Group();r.add(o);return r}
const caras=()=>{let n=0;copia.traverse(o=>{if(o.isMesh)n+=o.geometry.index.count});return n}
const ver=entorno(T,escena,copia,cam,mats,planos(T,cam),false,false)
escena.add(pieza('hilo'));escena.updateMatrixWorld(true);for(let i=0;i<6;i++)ver(0)
assert.equal(caras(),0,'El cable no entra a la copia reflejada')
escena.add(pieza('solid'));escena.updateMatrixWorld(true);for(let i=0;i<6;i++)ver(0)
assert.ok(caras()>0,'El poste sí')
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
assert.ok(leer('arborizacion.js').includes("b.rod('hilo'")&&leer('occidente.js').includes("b.rod('hilo'"))
assert.ok(/mats\.hilo=.*sinSombra:true,sinReflejo:true/.test(leer('render.js')))
console.log('Cables de la red: visibles, sin sombra ni reflejo')
