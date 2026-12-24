// node source/prueba_film.mjs. Con --glsl [revisión] exporta el programa real para EGL.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import * as T from '../dist/three.module.min.js'
import {film} from '../dist/film.js'
import {fotometro} from '../dist/respuestaCamara.js'

function recorrido(fps){
 const medir=fotometro()
 let previa=medir(0,0,0,0)
 assert.equal(previa,1.12)
 for(let i=1;i<=fps*2;i++){
  const cierre=i<=fps
  const actual=cierre?medir(0,.8,.95,i*1000/fps):medir(1,-.4,0,i*1000/fps)
  assert.ok(cierre?actual<previa:actual>previa)
  assert.ok(Math.abs(Math.log2(actual/previa))<2/fps)
  previa=actual
 }
 assert.equal(medir(1,0,0,3100),1.48)
 return previa
}
for(const fps of [24,30,60,144])assert.ok(Math.abs(recorrido(fps)-recorrido(120))<1e-12)

let crear=film
if(process.argv[2]==='--glsl'&&process.argv[3]){
 const base=new URL('../dist/',import.meta.url)
 const texto=execFileSync('git',['show',process.argv[3]+':dist/film.js'],{cwd:base,encoding:'utf8'})
 const modulo=texto.replace(/from '([.][^']+)'/g,(_,nombre)=>"from '"+new URL(nombre,base).href+"'")
 crear=(await import('data:text/javascript,'+encodeURIComponent(modulo))).film
}
const cam=new T.PerspectiveCamera(71,16/9,.085,17000)
const sol=new T.DirectionalLight(),escena=new T.Scene()
const materiales=[]
const gl={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:2,checkFramebufferStatus:()=>2}
const renderer={
 domElement:{width:640,height:360},extensions:{has:()=>true},getContext:()=>gl,
 getRenderTarget:()=>null,setRenderTarget(){},
 render(o){
  if(o===escena)return
  const {fragmentShader,uniforms}=o.children[0].material
  if(crear===film&&uniforms.frameTex)assert.equal(uniforms.exposicion.value,1.12)
  materiales.push(fragmentShader)
 }
}
for(const ligero of [false,true]){
 const vista=crear(renderer,cam,ligero,sol)
 vista(escena,0)
 vista.activar(false)
 vista(escena,0)
}
assert.equal(materiales.length,6)
if(process.argv[2]==='--glsl')process.stdout.write(JSON.stringify({materiales,srgb:T.ShaderChunk.colorspace_pars_fragment}))
else console.log('Exposición continua de 24 a 144 Hz, pausa y dos perfiles de presentación verificados.')
