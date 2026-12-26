// Three r178 arma listas y ejecuta sus pasadas reales. Un contexto sin GPU
// registra la geometría que recibe cada llamada en el límite con WebGL.
import * as T from '../dist/three.module.min.js'
import {solGradual} from '../dist/solGradual.js'
import {profundidadInvertida} from '../dist/profundidad.js'
import assert from 'node:assert/strict'
const canvas=Object.assign(new EventTarget(),{width:640,height:480,style:{}})
let contador=300,recorte=null
const reloj={LOWER_LEFT_EXT:1,ZERO_TO_ONE_EXT:'invertida',NEGATIVE_ONE_TO_ONE_EXT:'corriente',clipControlEXT(_,modo){recorte=modo}}
const gl=new Proxy({
 canvas,getContextAttributes:()=>({alpha:false,antialias:false}),
 getExtension:n=>n==='EXT_clip_control'?reloj:null, getShaderPrecisionFormat:()=>({precision:23}),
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

// Una pérdida de gráficos con el motor real: three estrena `shadowMap`. Quien lo envolvía debe seguir al nuevo; si no, el sol se
// dibuja con la profundidad al revés de la vista (toda la calle en sombra) y sin lo que la cámara no alcanzaba a ver.
const pintar=profundidadInvertida(T,renderer),modos=new Map(),contar=renderer.renderBufferDirect
renderer.renderBufferDirect=(camara,...a)=>{contar(camara,...a);modos.set(camara===cam?'vista':'sol',recorte)}
function cuadro(){
 llamadas.clear();modos.clear();restauraciones=0
 edificio.geometry=parte;bus.visible=false;renderer.shadowMap.needsUpdate=true
 sol.dibujar(()=>pintar(cam,()=>renderer.render(scene,cam)),cam,()=>{restauraciones++;edificio.geometry=g;bus.visible=true})
 return {restauraciones,llamadas:Object.fromEntries(llamadas),modos:Object.fromEntries(modos)}
}
const sano=cuadro()
assert.deepEqual(sano.modos,{sol:'corriente',vista:'invertida'});assert.equal(sano.restauraciones,1)
for(let i=0;i<2;i++){
 const viejo=renderer.shadowMap
 canvas.dispatchEvent(new Event('webglcontextlost'));canvas.dispatchEvent(new Event('webglcontextrestored'))
 assert.notEqual(renderer.shadowMap,viejo)
 assert.deepEqual(cuadro(),sano,'al volver, el sol se dibuja igual que antes de perder los gráficos')
 assert.deepEqual(cuadro(),sano)
}
console.log('Tras perder los gráficos',JSON.stringify(sano))
