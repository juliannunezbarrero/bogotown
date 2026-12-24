// Three r178 arma listas y ejecuta sus pasadas reales. Un contexto sin GPU
// registra la geometría que recibe cada llamada en el límite con WebGL.
import * as T from '../dist/three.module.min.js'
import {solGradual} from '../dist/solGradual.js'
import assert from 'node:assert/strict'
const canvas=Object.assign(new EventTarget(),{width:640,height:480,style:{}})
let contador=300
const gl=new Proxy({
 canvas,getContextAttributes:()=>({alpha:false,antialias:false}),
 getExtension:()=>null, getShaderPrecisionFormat:()=>({precision:23}),
 createTexture:()=>({}),createFramebuffer:()=>({}),createRenderbuffer:()=>({}),createBuffer:()=>({}),
 getParameter(k){
  if(k===gl.VERSION)return 'WebGL 2.0'
  if(k===gl.VIEWPORT||k===gl.SCISSOR_BOX)return [0,0,640,480]
  if(k===gl.MAX_TEXTURE_SIZE||k===gl.MAX_CUBE_MAP_TEXTURE_SIZE)return 8192
  return 16
 }
},{get(t,k){
 if(k in t)return t[k]
 if(typeof k==='string'&&k.toUpperCase()===k)return t[k]=++contador
 return ()=>{}
}})
const renderer=new T.WebGLRenderer({canvas,context:gl})
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,1000)
const sun=new T.DirectionalLight()
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:2,far:238})
sun.position.set(-56,83,42)
scene.add(sun,sun.target)
const g=new T.PlaneGeometry(360,360,120,120)
g.rotateX(-Math.PI/2);g.computeBoundingBox();g.computeBoundingSphere()
const edificio=new T.Mesh(g,new T.MeshPhongMaterial())
edificio.castShadow=true;edificio.userData.calleFija=true
scene.add(edificio)
const bus=new T.Mesh(g,edificio.material)
bus.castShadow=true;bus.name='TransMilenio 1';scene.add(bus)
cam.position.set(0,12,4);cam.lookAt(0,0,0)
const sol=solGradual(T,renderer,scene,sun)
const llamadas=new Map()
renderer.renderBufferDirect=(camera,escena,geo,material,o)=>{
 const clave=(camera===cam?'vista':'sol')+(o===bus?'Bus':'Fijo')
 llamadas.set(clave,Math.min(geo.index.count,geo.drawRange.count))
}
for(let i=0;i<4;i++){
 llamadas.clear()
 renderer.shadowMap.needsUpdate=true
 cam.rotation.y+=.2
 sol.dibujar(()=>renderer.render(scene,cam))
 assert.equal(llamadas.get('solBus'),g.index.count)
 assert.equal(llamadas.get('vistaBus'),g.index.count)
 assert.equal(llamadas.get('vistaFijo'),g.index.count)
 if(i===0)assert.equal(llamadas.get('solFijo'),g.index.count)
 else assert.ok(llamadas.get('solFijo')>0&&llamadas.get('solFijo')<g.index.count)
 assert.equal(renderer.shadowMap.needsUpdate,false)
 assert.equal(edificio.geometry,g)
 sol.preparar(500)
}
console.log('Three r'+T.REVISION,Object.fromEntries(llamadas))

// El vidrio hace una pasada previa sin sombra. La lista de color ya se
// construyó cuando entra el sol y un objeto fuera de vista aún tapa la luz.
const vidrio=cam.clone(),parte=g.clone()
parte.setDrawRange(0,300)
edificio.geometry=parte
bus.visible=false
let restauraciones=0
sol.dibujar(()=>{
 renderer.shadowMap.needsUpdate=false
 renderer.render(scene,vidrio)
 assert.equal(restauraciones,0)
 llamadas.clear()
 renderer.shadowMap.needsUpdate=true
 renderer.render(scene,cam)
},cam,()=>{
 restauraciones++
 edificio.geometry=g
 bus.visible=true
})
assert.equal(restauraciones,1)
assert.equal(llamadas.get('vistaFijo'),300)
assert.ok(!llamadas.has('vistaBus'))
assert.equal(llamadas.get('solBus'),g.index.count)
assert.ok(llamadas.get('solFijo')>300&&llamadas.get('solFijo')<g.index.count)
