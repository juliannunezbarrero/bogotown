// node source/prueba_iluminacion.mjs [--glsl]
import {muros,murosGLSL,camposMuro,conPatina,hojaGLSL} from '../dist/patina.js'
import {conCortina} from '../dist/muroCortina.js'
import {vegetacion} from '../dist/vegetacion.js'
import {prepararNubes} from '../dist/nubes.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {registerHooks} from 'node:module'
import {gunzipSync} from 'node:zlib'
import {variarSuelos} from '../dist/suelos.js'
import {conectar,vidrioGLSL} from '../dist/optica.js'
import {brillo,darBrillo,orientarCielo,corregirAlbedo,hojaClara,destelloGLSL} from '../dist/brillo.js'
import {reflejar} from '../dist/metal.js'
import {sombras} from '../dist/sombras.js'
import * as T from '../dist/three.module.min.js'
import {luzDifusa,luzSectores} from '../dist/iluminacion.js'

const archivo=new URL('../dist/ciudad/iluminacion_v2.bin',import.meta.url)
const fetchAnterior=globalThis.fetch
try{
 let pedidos=0
 globalThis.fetch=async r=>{
  assert.equal(r,'ciudad/iluminacion_v2.bin')
  pedidos++
  return new Response(await readFile(archivo))
 }
 const atlas=luzDifusa(T)
 const shader={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
 atlas.instalar(shader)
 const {reboteCalle:rebote,horizonteCalle:horizonte,hayLuzDifusa:lista}=shader.uniforms
 assert.equal(lista.value,0)
 assert.equal(atlas.alternar(),null)
 assert.ok(atlas.acepta('cement')&&atlas.acepta('road')&&atlas.acepta('urbano'))
 assert.ok(!atlas.acepta('glass')&&!atlas.acepta('steel')&&!atlas.acepta('ash'))
 const bloque=shader.fragmentShader.indexOf('=iluminarCalle(irradiance')
 assert.ok(bloque>shader.fragmentShader.indexOf('#include <lights_fragment_begin>'))
 assert.ok(bloque<shader.fragmentShader.indexOf('#include <lights_fragment_end>'))
 atlas.cambiar(1)
 await atlas.cargar()
 assert.equal(lista.value,1)
 assert.equal(pedidos,1)
 assert.equal(rebote.value.name,'Rebote de tarde')
 const tarde=rebote.value,geom=horizonte.value
 const bytes=768*768*4
 for(const t of [tarde,geom]){
  assert.equal(t.image.width,768)
  assert.equal(t.image.height,768)
  assert.equal(t.image.data.length,bytes)
  assert.equal(t.colorSpace,T.NoColorSpace)
  assert.equal(t.minFilter,T.LinearFilter)
  assert.equal(t.magFilter,T.LinearFilter)
  assert.equal(t.flipY,false)
  assert.equal(t.generateMipmaps,false)
 }
 let cambiar=0
 tarde.addEventListener('dispose',()=>cambiar++)
 atlas.cambiar(1)
 assert.equal(cambiar,0)
 atlas.cambiar(0)
 assert.equal(cambiar,1)
 assert.equal(horizonte.value,geom)
 const dia=rebote.value
 assert.equal(dia.name,'Rebote de día')
 assert.equal(dia.image.data.buffer,tarde.image.data.buffer)
 assert.equal(geom.image.data.buffer,dia.image.data.buffer)
 assert.equal(dia.image.data.buffer.byteLength,bytes*3+4)
 const codificado=gunzipSync(await readFile(archivo)).subarray(4)
 for(const [plano,tx] of [dia,tarde,geom].entries())for(const y of [0,1,95,378,764])for(const x of [3,347,392,761]){
  const i=(y*768+x)*4,datos=tx.image.data
  for(let k=0;k<4;k++){
   const verde=plano<2&&!(k%2)?1:-1
   const v=datos[i+k]-(verde<0?0:datos[i+verde])
   const a=y?datos[i+k-768*4]-(verde<0?0:datos[i+verde-768*4]):0
   assert.equal(codificado[plano*bytes+i+k],(v-a)&255)
  }
 }
 const difieren=dia.image.data.filter((v,i)=>i%4===3&&v!==tarde.image.data[i]).length
 assert.ok(difieren>768*768*.3)
 assert.ok(geom.image.data.some((v,i)=>i%4===3&&v>0&&v<160))
 atlas.cambiar(1)
 assert.equal(rebote.value,tarde)
 assert.equal(atlas.alternar(),false)
 atlas.cambiar(0)
 assert.equal(lista.value,0)
 assert.equal(rebote.value,dia)
 assert.equal(atlas.alternar(),true)
 atlas.cambiar(1)
 assert.equal(lista.value,1)
 assert.equal(rebote.value,tarde)
 assert.equal(pedidos,1)
 const advertir=console.warn
 globalThis.fetch=async()=>new Response('Sin archivo',{status:404})
 try{
  console.warn=()=>{}
  const fallo=luzDifusa(T),nuevo={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
  fallo.instalar(nuevo)
  await fallo.cargar()
  assert.equal(nuevo.uniforms.hayLuzDifusa.value,0)
  assert.equal(nuevo.uniforms.reboteCalle.value,null)
 }finally{console.warn=advertir}

 if(process.argv.includes('--glsl')){
  // Incluir el mismo preámbulo y las mismas constantes que usa el juego.
  const aislado={uniforms:{},fragmentShader:''}
  atlas.instalar(aislado)
  process.stdout.write(aislado.fragmentShader)
 }
 else if(process.argv.includes('--phong')){
  brillo.activo=!process.argv.includes('--sinBrillo')
  if(brillo.activo)assert.ok(orientarCielo(T.ShaderChunk))
  // Importar los materiales reales con los objetos de escena mínimos.
  const renderUrl=new URL('../dist/render.js',import.meta.url)
  const render=await readFile(renderUrl,'utf8')
  const extraer=(desde,hasta)=>render.slice(render.indexOf(desde),render.indexOf(hasta))
  const m={iluminacion:process.argv.includes('--sectores')?luzSectores(T,{}):atlas,sonda:{value:new T.CubeTexture()},cement:{map:new T.Texture()},
   brick:{map:new T.Texture()},clay:{map:new T.Texture()}}
  const t=new Proxy({},{get:()=>new T.Texture()})
  m.nubes=prepararNubes(T,m.sonda.value,new T.Texture(),{})
  const hardware=process.argv.includes('--hardware')
  const gl={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:2,checkFramebufferStatus:()=>2}
  const renderer={capabilities:{isWebGL2:true,maxTextureSize:4096},domElement:new EventTarget(),
   shadowMap:{type:T.PCFSoftShadowMap},getContext:()=>gl,getRenderTarget:()=>null,setRenderTarget(){}}
  const sol=sombras(T,renderer,new T.PerspectiveCamera(),new T.DirectionalLight(),true,hardware)
  const deps={mobile:!hardware,renderer,muros,murosGLSL,camposMuro,conPatina,conCortina,brillo,darBrillo,corregirAlbedo,hojaClara,destelloGLSL}
  const factory=new Function(...Object.keys(deps),'T','mats','tex','levels','vidrioGLSL','conectar','solMovil',
   extraer('function superficieVirrey','let seed=')+extraer('function claveCodigo','export async function setup').replace('export ','')+'return addMat')
  const addMat=factory(...Object.values(deps),T,m,t,{value:0},vidrioGLSL,conectar,sol)
  globalThis.pruebaPhong={mats:m,addMat,T}
  registerHooks({load(url,options,next){
   if(url===renderUrl.href)return {format:'module',shortCircuit:true,source:
    'export const {mats,addMat,T}=globalThis.pruebaPhong'}
   return next(url,options)
  }})
  const {edificios}=await import('../dist/edificios.js')
  edificios(null,[],2)
  const b=new T.Texture()
  const carretera=extraer(' const ao=',"\n addMat('glass'")+'\n'+extraer(" addMat('road','asphalt_02'","\n variarSuelos(")
  const suelo=new Function('T','mats','tex','addMat',carretera+'\nreturn mats.road')
   (T,m,t,addMat)
  variarSuelos(m,b,T.ShaderChunk)
  const materiales=[suelo,m.grass,m.paving,m.pavers,m.paint,addMat('brick',null,{map:b,normalMap:b}),m.urbano]
  // Comprobar también el modo sin GI. El pasto tiene que permanecer
  // mate incluso con luz lateral o con la iluminación indirecta apagada.
  for(const key of ['grass','paving','old','paint','pavers','brick','clay','cement','solid','trunk','adoquin93','urbano','follaje','ash','oak','glass','steel']){
   const previo=m[key],gi=m.iluminacion; m.iluminacion=null
   const material=addMat(key,null,{})
   m[key]=previo; m.iluminacion=gi
   const s={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
   material.onBeforeCompile(s)
   const directa=s.fragmentShader.replace('#include <lights_phong_pars_fragment>',T.ShaderChunk.lights_phong_pars_fragment)
   assert.equal(directa.includes('reflectedLight.directSpecular +='),['glass','steel'].includes(key),key)
   assert.equal(directa.includes('float pasoHoja='),['follaje','ash','oak'].includes(key),key)
  }
  const hoja=addMat('ash',null,{map:b,side:T.DoubleSide,alphaTest:.41})
  const pasto=addMat('briznas',null,{side:T.DoubleSide})
  m.grass.vegetacion=vegetacion(T,new T.Scene(),pasto,false)
  const arboles=await readFile(new URL('../dist/arborizacion.js',import.meta.url),'utf8')
  const crearAtlas=arboles.slice(arboles.indexOf('function atlas()'),arboles.indexOf('const tintes='))
  new Function('addMat','mats','T','mobile','hojaGLSL','brillo',crearAtlas+';atlas()')(addMat,m,T,deps.mobile,hojaGLSL,brillo)
  const compilados=[...materiales,hoja,pasto,m.follaje].map(mat=>{
   const vegetal=mat===hoja||mat===pasto||mat===m.follaje
   const shader={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
   mat.onBeforeCompile(shader)
   assert.ok(!shader.fragmentShader.includes('//patina:'))
   if(mat===m.follaje)assert.equal(shader.fragmentShader.includes('detalleP'),!!hojaGLSL)
   if(mat===m.urbano)assert.equal(shader.fragmentShader.includes('manchaMuro('),!!camposMuro)
   assert.ok(shader.uniforms.campoNubes&&shader.fragmentShader.includes("solCalle*pasoSolar(vW)"))
   if(mat===suelo){
    assert.ok(!('water' in shader.uniforms)&&!shader.fragmentShader.includes('float wet='))
   }else assert.ok(!shader.fragmentShader.includes('reflectedLight.directSpecular +='))
   if(mat===m.paint){
    assert.equal(shader.uniforms.variacionSuelo.value,b)
    assert.ok(shader.fragmentShader.includes('float pigmento='))
   }
   if([m.grass,m.paving,m.pavers].includes(mat))assert.ok(shader.fragmentShader.includes('float parqueV='))
   if(vegetal)assert.ok(shader.uniforms.tiempoViento&&shader.fragmentShader.includes('float pasoHoja='))
   else assert.ok(shader.uniforms.hayLuzDifusa&&shader.fragmentShader.includes('iluminarCalle(irradiance'))
   if(vegetal)assert.ok(shader.fragmentShader.includes('float solCalle='))
   else assert.ok(shader.uniforms.volumenSol&&shader.fragmentShader.includes('sombraConPenumbra(directionalShadowMap'))
   assert.equal('profundidadSol' in shader.uniforms,hardware)
   return {vertex:shader.vertexShader,fragment:shader.fragmentShader,hoja:vegetal,
           defines:{...mat.defines,...(mat.map?{USE_MAP:1}:{}),...(mat===hoja||mat===m.follaje?{DOUBLE_SIDED:1,USE_ALPHATEST:1}:{}),
           ...(mat===pasto?{DOUBLE_SIDED:1,USE_INSTANCING:1,USE_INSTANCING_COLOR:1}:{}),
           ...(mat.normalMap?{USE_NORMALMAP:1,USE_NORMALMAP_TANGENTSPACE:1}:{})}}
  })
  const vidrio=extraer(" addMat('glass',null"," addMat('road','asphalt_02'")
  const ventana=new Function('T','mats','tex','addMat','brillo',vidrio+';return mats.glass')(T,m,t,addMat,brillo)
  const chapa=reflejar(new T.MeshPhongMaterial({envMap:m.sonda.value}),m.sonda,true)
  const espejo=reflejar(new T.MeshPhongMaterial({envMap:m.sonda.value}),m.sonda)
  assert.notEqual(chapa.customProgramCacheKey(),espejo.customProgramCacheKey())
  for(const mat of [ventana,chapa,espejo]){
   const s={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
   mat.onBeforeCompile(s)
   if(mat===ventana)assert.ok(s.fragmentShader.includes('FRANJA_C')&&!s.fragmentShader.includes('//cortina:'))
   assert.equal(s.fragmentShader.includes('#define BARNIZ_AUTO'),mat===chapa)
   const defines=mat===ventana?mat.defines:{USE_ENVMAP:1,ENVMAP_TYPE_CUBE:1,ENVMAP_MODE_REFLECTION:1,DOUBLE_SIDED:1}
   compilados.push({vertex:s.vertexShader,fragment:s.fragmentShader,defines,reflejo:true})
  }
  process.stdout.write(JSON.stringify({compilados,chunks:T.ShaderChunk}))
 }else console.log('Atlas lineal, carga, instalación y cambio de hora verificados.')
}finally{
 globalThis.fetch=fetchAnterior
}
