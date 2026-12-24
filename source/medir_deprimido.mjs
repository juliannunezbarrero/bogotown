// node source/medir_deprimido.mjs HEAD
// node source/medir_deprimido.mjs 7ff4e56 --cambio-geometria
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {hundido} from '../dist/hundido.js'
import {plano94} from '../dist/ramales94.js'
import {altura,cargarRelieve,cargarPagina} from '../dist/relieve.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
const fuente=n=>execFileSync('git',['show',`${ref}:dist/${n}.js`],{cwd:raiz,encoding:'utf8'})
const extraer=(s,fin)=>s.replace(/^import .*$/gm,'').replace(/^export /gm,'')+'\nreturn '+fin
const cruces=new Function('plano94',extraer(fuente('cruces94'),'{anden94,mallasCruces94}'))(plano94)
const anterior=new Function('plano94','anden94','mallasCruces94','alturaMDT','cargarPagina',extraer(fuente('hundido'),'hundido'))(
 plano94,cruces.anden94,cruces.mallasCruces94,altura,cargarPagina)
globalThis.fetch=async p=>new Response(await readFile(new URL('dist/'+p,raiz)))
globalThis.requestAnimationFrame=setImmediate
await cargarRelieve()

function firma(scene){
 const [g]=scene.children,h=createHash('sha256')
 assert.ok(g?.visible&&g.children.length>=19,'El primer cuadro visible debe tener toda la geometría')
 let caras=0
 for(const m of g.children){
  h.update(JSON.stringify([m.name,m.castShadow,m.receiveShadow,m.material.type,m.material.color.getHex(),m.material.side]))
  for(const a of Object.values(m.geometry.attributes))h.update(a.array)
  caras+=m.geometry.attributes.position.count/3
 }
 return {huella:h.digest('hex'),caras}
}
const directo=new T.Scene()
await hundido(T,directo,altura).preparar(-420,-280)
const actual=firma(directo)
let referencia=actual
// Sólo cuando se solicita comparar modelos distintos, exigir igualdad
// byte a byte de cada recorrido con la carga directa de su propia versión.
if(process.argv.includes('--cambio-geometria')){
 const previa=new T.Scene(),motor=anterior(T,previa,altura)
 if(motor.preparar)await motor.preparar(-420,-280)
 else motor.actualizar(-420,-280)
 referencia=firma(previa)
}

const vueltas=[]
for(const crear of [anterior,hundido]){
 const esperada=crear===anterior?referencia:actual
 const scene=new T.Scene(),motor=crear(T,scene,altura),ms=[]
 let primero=-1,grupo
 for(let k=0;k<2400;k++){
  const x=-580-k*274/2400,z=470-k*859/2400,t=performance.now()
  motor.actualizar(x,z);ms.push(performance.now()-t)
  if(scene.children[0]?.visible&&primero<0){primero=k;grupo=scene.children[0];assert.deepEqual(firma(scene),esperada)}
  await new Promise(setImmediate)
 }
 assert.deepEqual(firma(scene),esperada)
 assert.equal(scene.children[0],grupo)
 const lista=ms.slice().sort((a,b)=>a-b)
 vueltas.push({primero,maximo:lista.at(-1),p99:lista[Math.ceil(lista.length*.99)-1],en598:ms[598],en1716:ms[1716]})
}
assert.equal(vueltas[0].primero,vueltas[1].primero)
console.log({referencia:ref,caras:[referencia.caras,actual.caras],antes:vueltas[0],despues:vueltas[1]})
