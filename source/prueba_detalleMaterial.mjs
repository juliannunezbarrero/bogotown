import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {detalleMaterial} from '../dist/detalleMaterial.js'
import {darBrillo} from '../dist/brillo.js'
import {variarSuelos} from '../dist/suelos.js'

const archivos=new Set()
const instalar=await detalleMaterial(T,{async loadAsync(url){
 const bytes=readFileSync(new URL('../dist/'+url,import.meta.url))
 assert.equal(bytes.readUInt16BE(),0xffd8)
 assert.ok(!archivos.has(url))
 archivos.add(url)
 return new T.Texture()
}},8)
assert.equal(archivos.size,8)
for(const fisico of [true,false]){
 const materiales={},lluvia={value:1},ao={value:1}
 for(const key of ['cement','concretoFoto','clay','brick','ladrilloFoto','pavers','paving']){
  const mat=materiales[key]=new T.MeshPhongMaterial({map:new T.Texture()})
  mat.onBeforeCompile=s=>{
   if(fisico)darBrillo(s,T.ShaderChunk,key)
   s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin)
  }
 }
 variarSuelos(materiales,{},T.ShaderChunk)
 instalar(materiales,lluvia,ao,fisico)
 for(const [k,mat] of Object.entries(materiales)){
  const s={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
  mat.onBeforeCompile(s)
  const f=s.fragmentShader
  assert.equal(s.uniforms.microMaterial.value.colorSpace,T.NoColorSpace)
  assert.equal(s.uniforms.lluviaMaterial,lluvia)
  assert.equal(s.uniforms.oclusionMaterial,ao)
  assert.equal(f.match(/vec2 microAR=/g)?.length,1,k)
  assert.ok(f.indexOf('vec2 microAR=')<f.indexOf('float sombraAR='),k)
  assert.equal(f.includes('rugosidadB=mix('),fisico)
  if(fisico)assert.ok(f.indexOf('rugosidadB=acabado.x')<f.indexOf('vec2 microAR='))
 }
 assert.equal(materiales.cement.normalMap,materiales.concretoFoto.normalMap)
 assert.ok(materiales.pavers.normalMap&&materiales.clay.normalMap)
}
const base=new T.MeshPhongMaterial({map:new T.Texture()}),original=base.onBeforeCompile
const advertir=console.warn
try{
 console.warn=()=>{}
 const sinFotos=await detalleMaterial(T,{loadAsync:async()=>{throw Error('Sin conexión')}},1)
 sinFotos({cement:base},{},{},false)
 assert.equal(base.onBeforeCompile,original)
 assert.equal(base.normalMap,null)
}finally{console.warn=advertir}
console.log('Ocho mapas, siete materiales, dos modos de iluminación y respaldo sin fotos.')
