// node source/prueba_sombras.mjs
// Separa la equivalencia matemática de los posibles redondeos del chip.
import {strict as assert} from 'node:assert'
import * as T from '../dist/three.module.min.js'
import {sombras,adelantoSol} from '../dist/sombras.js'

const N=1792
function caso(habilitado,estado,esperado,fijo=false){
 const lugar=globalThis.location
 if(fijo)globalThis.location={search:'?sol=fijo'}
 const sun=new T.DirectionalLight(),cam=new T.PerspectiveCamera()
 sun.shadow.mapSize.setScalar(N)
 Object.assign(sun.shadow.camera,{left:-52*7/6,right:52*7/6,top:52*7/6,bottom:-52*7/6,near:2,far:238})
 const proyeccion=sun.shadow.camera.clone()
 proyeccion.updateProjectionMatrix()
 const previo={},gl={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:'OK',checkFramebufferStatus:()=>estado}
 let activo=previo,n=0
 const renderer={
  shadowMap:{type:T.PCFSoftShadowMap},
  capabilities:{isWebGL2:true,maxTextureSize:4096},
  getContext:()=>gl,getRenderTarget:()=>activo,
  setRenderTarget:obj=>{
   activo=obj
   if(estado==='error'&&obj?.width===N)throw Error('Sin memoria')
  },
  render(){n++},domElement:new EventTarget()
 }
 const sombrasSol=sombras(T,renderer,cam,sun,true,habilitado)
 if(fijo){
  if(lugar)globalThis.location=lugar
  else delete globalThis.location
 }
 assert.equal(activo,previo)
 assert.equal(sun.shadow.map,null)
 sombrasSol.dibujar()
 assert.equal(activo,previo)
 assert.equal(n,1)
 for(const k of ['road','brick','oak','follaje','glass','pasoVial']){
  const shader={fragmentShader:T.ShaderLib.phong.fragmentShader,uniforms:{}}
  sombrasSol.instalar(shader,k)
  const f=shader.fragmentShader
  assert.ok(f.includes('geometryPosition+vec3(0.,0.,'+adelantoSol+'.);'))
  assert.ok(f.includes('smoothstep(37.,52.,'))
  assert.equal('profundidadActor' in shader.uniforms,k==='road')
  const suave=!fijo&&(k==='road'||k==='brick')
  assert.equal('volumenSol' in shader.uniforms,suave)
  assert.equal(f.includes('solCalle=sombraConPenumbra(directionalShadowMap[ i ]'),suave)
  if(suave){
   assert.deepEqual(shader.uniforms.volumenSol.value.toArray(),[104*7/6,236])
   assert.equal(f.includes('#define PROFUNDIDAD_SOL'),esperado)
  }
  if(esperado){
   assert.equal(sun.shadow.map.width,N)
   assert.ok(sun.shadow.camera.projectionMatrix.equals(proyeccion.projectionMatrix))
   const mapa=shader.uniforms.profundidadSol.value
   assert.equal(mapa,sun.shadow.map.depthTexture)
   assert.equal(mapa.compareFunction,T.LessEqualCompare)
   assert.equal(mapa.type,T.UnsignedIntType)
   assert.equal(mapa.minFilter,T.LinearFilter)
   assert.equal(mapa.magFilter,T.LinearFilter)
   assert.equal(sun.shadow.map.texture.minFilter,T.NearestFilter)
   assert.equal(sun.shadow.map.texture.magFilter,T.NearestFilter)
   assert.equal(f.split('texture(profundidadSol,').length-1,suave?1:4)
   assert.equal(f.includes('solCalle=solFiltrado(directionalLightShadow.shadowMapSize'),!suave)
   assert.equal(f.includes('directionalShadowMap[ i ]'),suave)
  }else{
   assert.equal(sun.shadow.map,null)
   assert.equal(f.includes('solCalle=getShadow(directionalShadowMap[ i ]'),!suave)
   assert.ok(!('profundidadSol' in shader.uniforms))
  }
 }
}
caso(false,'OK',false)
caso(true,'OK',true)
caso(true,'incompleto',false)
caso(true,'error',false)
caso(true,'OK',true,true)
caso(false,'OK',false,true)

// Comparaciones binarias pseudoaleatorias. Filtrar después de comparar,
// igual que en sampler2DShadow. El primer y último texel se extienden.
const limitar=i=>Math.min(N-1,Math.max(0,i))
const sol=(x,y)=>((Math.imul(limitar(x)+1,100369)^Math.imul(limitar(y)+1,84317))>>10)&1
const mix=(a,b,t)=>a+(b-a)*t
function muestra(u,v){
 const x=u*N-.5,y=v*N-.5,i=Math.floor(x),j=Math.floor(y)
 return mix(mix(sol(i,j),sol(i+1,j),x-i),mix(sol(i,j+1),sol(i+1,j+1),x-i),y-j)
}
function eje(t){
 const tex=t*N+.5,i=Math.floor(tex),f=tex-i,a=2-f,b=1+f
 return {i:i-1,f,a,b,lo:(i-1.5+1/a)/N,hi:(i+.5+f/b)/N}
}
let error=0,n=0
function comparar(u,v){
 const x=eje(u),y=eje(v)
 const s=(i,j)=>sol(x.i+i,y.i+j)
 const manual=(s(0,0)+s(1,0)+s(0,1)+s(1,1)
  +mix(s(-1,0),s(2,0),x.f)+mix(s(-1,1),s(2,1),x.f)
  +mix(s(0,-1),s(0,2),y.f)+mix(s(1,-1),s(1,2),y.f)
  +mix(mix(s(-1,-1),s(2,-1),x.f),mix(s(-1,2),s(2,2),x.f),y.f))/9
 const filtrado=(y.a*(x.a*muestra(x.lo,y.lo)+x.b*muestra(x.hi,y.lo))
                +y.b*(x.a*muestra(x.lo,y.hi)+x.b*muestra(x.hi,y.hi)))/9
 error=Math.max(error,Math.abs(manual-filtrado))
 n++
}
const bordes=[0,.5/N,1/N,1.5/N,.5,1-1.5/N,1-1/N,1-.5/N,1]
for(const u of bordes)for(const v of bordes)comparar(u,v)
for(let i=0;i<100000;i++)comparar(i/100000,(i*32491%100000)/100000)
console.log('PCFSoft ·',n,'posiciones, error máximo teórico',error)
assert.ok(error<1e-12)

// Conservar el dibujo a doble cara y los mismos huesos cuando alternan
// peatones y vehículos. Ninguna silueta hereda la pintura del original.
{
 const sun=new T.DirectionalLight(),cam=new T.PerspectiveCamera()
 const renderer={capabilities:{isWebGL2:false},shadowMap:{},domElement:new EventTarget()}
 const mapa=sombras(T,renderer,cam,sun,true,false)
 const objeto=new T.Group()
 objeto.position.z=-3
 mapa.preparar()
 const entradas=[new T.Mesh(),new T.SkinnedMesh(),new T.Mesh()].map(malla=>{
  const a={auto:!malla.isSkinnedMesh,malla}
  mapa.incluir(objeto,a,9)
  const s=a.sol
  assert.ok(s.material.isMeshDepthMaterial&&s.material.side===T.DoubleSide)
  assert.equal(s.material.colorWrite,false)
  assert.equal(s.matrixWorld,malla.matrixWorld)
  assert.equal(s.geometry,malla.geometry)
  if(s.isSkinnedMesh)assert.equal(s.bindMatrixInverse,malla.bindMatrixInverse)
  return a
 })
 const [carro,peaton,otro]=entradas
 assert.notEqual(carro.sol.material,peaton.sol.material)
 assert.equal(carro.sol.material,otro.sol.material)
 assert.equal(carro.sol.parent.overrideMaterial,null)
 for(const a of entradas)mapa.retirar(objeto,a)
}

// Sin vehículos ni actores. La sombra sobre un punto fijo a 60 m ya es
// completa, con margen para el salto de 8 m y el ajuste de medio texel.
for(const yaw of [0,.2,1.57,-1.4,Math.PI])for(const pitch of [0,.14,-.22]){
 const cam=new T.PerspectiveCamera()
 cam.position.set(-538,2,-246)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 const foco=new T.Vector3(0,0,-adelantoSol).applyQuaternion(cam.quaternion).add(cam.position)
 for(const d of [0,20,60,70,78]){
  const punto=new T.Vector3(0,0,-d).applyQuaternion(cam.quaternion).add(cam.position)
  if(d<=60)assert.ok(foco.distanceTo(punto)<37)
  assert.ok(foco.distanceTo(punto)+8+0.1<52*7/6)
 }
}
