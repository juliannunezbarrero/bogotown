import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {preparar} from './prueba_carga.mjs'
import indice from '../dist/calle/indice.js'
const leer=n=>readFileSync(new URL('../dist/'+n,import.meta.url))
const {T,scene,cargar,limpiar}=await preparar(false)
try{
 const {Batch}=await cargar('render')
 const src=leer('tramos.js').toString()
 assert.doesNotMatch(src,/fetch\(|bytes\(/)
 const obstaculos=[]
 const tramo=Function('T','scene','Batch','PI','renderer','asentar','obstacles','sign','indice',
  src.replace(/^import .+$/gm,'').replace(/^export function /gm,'function ')+';return actualizarTramos'
 )(T,scene,Batch,Math.PI,{shadowMap:{}},()=>{},obstaculos,()=>new T.Group(),indice)
 let t=0
 for(const [id,x,z,items] of indice){
  assert.deepEqual(items,JSON.parse(gunzipSync(leer('calle/'+id+'.bin'))))
  for(let i=0;i<80&&!scene.getObjectByName(id);i++)tramo({x,z,a:0,v:0},t+=17)
  assert.ok(scene.getObjectByName(id)?.children.length,id)
  const banderas=items.filter(([tipo])=>tipo==='bandera').length
  const telas=scene.getObjectByName(id).children.filter(m=>m.material?.onBeforeRender&&m.material.isMeshLambertMaterial&&m.material.vertexColors)
  if(banderas){
   assert.equal(telas.length,1)
   const m=telas[0],uv=m.geometry.attributes.uv
   assert.equal(uv.count,banderas*8*3*4)
   assert.equal(Math.min(...uv.array),0)
   assert.equal(uv.getX(85),1)
   const shader={uniforms:{},vertexShader:T.ShaderLib.lambert.vertexShader}
   m.material.onBeforeCompile(shader)
   m.material.onBeforeRender()
   assert.ok(shader.uniforms.telaTiempo.value>0)
   assert.ok(shader.vertexShader.includes('float tramo=uv.x;'))
  }
  tramo({x:1400,z:1400,v:0,a:0},t+=200)
  assert.equal(obstaculos.length,0)
  assert.equal(scene.children.length,0)
 }
}finally{await limpiar()}
