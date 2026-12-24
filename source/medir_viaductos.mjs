// node source/medir_viaductos.mjs a05bafb
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {viaductos,tableros} from '../dist/viaductos.js'
import {desniveles} from '../dist/desniveles.js'
import * as datos from '../dist/desnivelesDatos.js'
import {altura,cargarRelieve} from '../dist/relieve.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
function anterior(nombre,deps){
 const fuente=execFileSync('git',['show',`${ref}:dist/${nombre}.js`],{cwd:raiz,encoding:'utf8'})
 return new Function(...Object.keys(deps),fuente.replace(/^import .*$/gm,'').replace(/^export \{.*\}$/gm,'').replace(/^export /gm,'')+
  '\nreturn '+nombre)(...Object.values(deps))
}
globalThis.fetch=async p=>new Response(await readFile(new URL('dist/'+p,raiz)))
await cargarRelieve()

function mallas(scene){
 return scene.children[0].children.map(({name,geometry:g})=>{
  const hash=createHash('sha256').update(g.index.array)
  for(const a of Object.values(g.attributes))hash.update(a.array)
  hash.update(JSON.stringify(g.boundingSphere))
  return {name,huella:hash.digest('hex'),caras:g.index.count/3}
 }).sort((a,b)=>a.name.localeCompare(b.name)||a.huella.localeCompare(b.huella))
}
async function medir(tipo,crear,viejo,lugares){
 let caras=0,mallasValidas=0
 for(const [x,z] of lugares){
  globalThis.requestAnimationFrame=setImmediate
  await crear(T,new T.Scene(),altura).preparar(x,z)
  const actual=new T.Scene(),base=new T.Scene(),motor=crear(T,actual,altura),anterior=viejo(T,base,altura)
  const turnos=[]
  let inicio=performance.now()
  globalThis.requestAnimationFrame=f=>{
   turnos.push(performance.now()-inicio)
   setImmediate(()=>{inicio=performance.now();f()})
  }
  await motor.preparar(x,z)
  turnos.push(performance.now()-inicio)
  const t=performance.now()
  anterior.actualizar(x,z)
  const antes=performance.now()-t
  const a=mallas(actual),b=mallas(base)
  assert.deepEqual(a,b,`${tipo} completos en ${x}, ${z}`)
  mallasValidas+=a.length
  caras+=a.reduce((n,m)=>n+m.caras,0)
  console.log({tipo,x,z,mallas:a.length,antesMs:antes,turnos:turnos.length,picoMs:Math.max(...turnos)})
 }
 assert.ok(mallasValidas>0)
 console.log({tipo,mallas:mallasValidas,caras})
}
await medir('tableros',viaductos,anterior('viaductos',{tableros,terreno:altura}),[[-580,470],[-854,-389],[-1531,1673],[405,1104],[-930,-727],[-650,95]])
await medir('túneles',desniveles,anterior('desniveles',datos),[[77.316,-1002.738],[-1374.783,1218.24],[6.412,2222.1],[-235.018,1521.242],[1254.282,396.554]])
