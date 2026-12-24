// node source/medir_recursos.mjs 5eba8a0
// Cuantifica matrices de escena y copias CPU del índice de rayos en Node.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {preparar} from './prueba_carga.mjs'
import {rayos} from '../dist/rayos.js'
import {iniciarIndice} from '../dist/indiceRayos.js'
import {construirBVH} from '../dist/bvh.js'
import {film} from '../dist/film.js'
import {secuenciaTemporal} from '../dist/temporal.js'
import {topografia} from '../dist/topografia.js'
import {cargarRelieve,fondo} from '../dist/relieve.js'
import {camaraEspejo} from '../dist/camaraEspejo.js'
import * as T from '../dist/three.module.min.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión base, por ejemplo 5eba8a0')
const repo=new URL('../',import.meta.url),anterior=n=>execFileSync('git',['show',`${ref}:dist/${n}.js`],{cwd:repo,encoding:'utf8'})
const actual=n=>readFile(new URL(`dist/${n}.js`,repo),'utf8')
const mediana=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
async function medirMatrices(){
 const mundos=[],fs=[anterior('render'),await actual('render')]
 const ids=['-2_-2','-2_-1','-1_-2','-1_0','0_-1','0_0','0_1','1_0','2_0','2_1','3_0','4_0']
 try{
  mundos.push(await preparar(true,null,{ciudad:anterior('ciudad')}))
  mundos.push(await preparar())
  for(const [i,w] of mundos.entries()){
   const {T,scene}=w
   scene.matrixAutoUpdate=!fs[i].includes('scene.matrixAutoUpdate=false')
   w.sectores=[]
   for(const id of ids){
    const g=await w.construirSector(id,2)
    w.sectores.push(g);scene.add(g)
   }
   const actor=new T.Group()
   for(let j=0;j<8;j++){
    const m=new T.Object3D();m.position.set(j,j%3,j%5);m.updateMatrix();m.matrixAutoUpdate=false;actor.add(m)
   }
   scene.add(actor);w.actor=actor
   scene.updateMatrixWorld(true)
  }
  function cuadro({actor,scene},i){
   actor.position.set(i/7,2,Math.sin(i/17));actor.rotation.y=i/441
   scene.updateMatrixWorld()
  }
  const matrices=w=>{
   const a=[];w.scene.traverse(o=>a.push(...o.matrixWorld.elements));return a
  }
  for(let i=0;i<120;i++){
   if(i===24)for(const w of mundos)w.scene.remove(w.sectores.at(-1))
   if(i===67)for(const w of mundos)w.scene.add(w.sectores.at(-1))
   for(const w of mundos)cuadro(w,i)
   assert.deepEqual(matrices(mundos[0]),matrices(mundos[1]))
  }
  const cuadros=600,tiempos=[[],[]],multiplicaciones=[]
  for(let r=0;r<14;r++)for(const i of r%2?[1,0]:[0,1]){
   const w=mundos[i],inicio=performance.now()
   for(let j=0;j<cuadros;j++)cuadro(w,j)
   if(r>=4)tiempos[i].push((performance.now()-inicio)/cuadros)
  }
  for(const w of mundos){
   const proto=w.T.Matrix4.prototype,multiplicar=proto.multiplyMatrices
   let total=0
   proto.multiplyMatrices=function(...p){total++;return multiplicar.apply(this,p)}
   try{cuadro(w,0);multiplicaciones.push(total)}finally{proto.multiplyMatrices=multiplicar}
  }
  console.log({sectores:ids.length,matricesMundoIguales:matrices(mundos[0]).length/16,
   multiplicacionesPorCuadro:multiplicaciones,medianaMsPorCuadro:tiempos.map(mediana)})
 }finally{for(const w of mundos.reverse())await w.limpiar()}
}
function medirRayos(){
 const original=new Function('iniciarIndice','construirBVH',anterior('rayos').replace(/^import .*$/gm,'').replace('export function','return function'))(iniciarIndice,construirBVH)
 const previo=globalThis.Worker
 let worker
 class Auxiliar{
  constructor(){worker=this}
  postMessage(m){if(m.tipo==='construir')this.solicitud=m}
  terminate(){}
 }
 globalThis.Worker=Auxiliar
 function resultado(m,n){
  const alto=Math.max(1,Math.ceil(n/4096)),p=m.textura?.alto??0
  const filas=p>=alto&&p<=Math.max(32,alto*2)?p:Math.ceil(alto/16)*16
  const datos=new Float32Array(m.textura?filas*4096:n)
  for(let i=0;i<n;i++)datos[i]=(i%499)*.013+m.version
  return datos.subarray(0,n)
 }
 function medir(crear){
  const camera=new T.PerspectiveCamera(),trazado=new T.Vector4(),sonda={trazado:{value:trazado},triangulos:{value:null}}
  let copias=0,transferidos=0,pico=0,ms=0
  let bvh,reserva
  const renderer={initTexture(){},copyTextureToTexture(tira,destino,_,offset){
   reserva=destino
   const fila=offset.y*4096,a=tira.image.data
   if(a.buffer!==bvh.buffer)copias+=Math.min(a.length,bvh.length-fila)*4
   transferidos+=a.byteLength
   assert.equal(a[0],bvh[fila])
   pico=Math.max(pico,a.buffer===bvh.buffer?a.buffer.byteLength:a.buffer.byteLength+bvh.buffer.byteLength)
  }}
  const r=crear(T,camera,sonda,false,'completo',renderer)
  worker.onmessage({data:{tipo:'listo'}})
  let ahora=0
  for(const [i,n] of [1560008,2050048,1011416,1253012,2076708,821052].entries()){
   camera.position.x=i*18
   r.actualizar(0,ahora+=600)
   const m=worker.solicitud
   assert.equal(m.version,i+1)
   bvh=resultado(m,n)
   worker.onmessage({data:{...m,bvh,total:45000}})
   for(let j=0;sonda.versionRayos!==m.version;j++){
    assert.ok(j<35)
    const t=performance.now();r.actualizar(0,ahora+=16);ms+=performance.now()-t
   }
   assert.equal(sonda.triangulos.value,reserva)
   assert.equal(trazado.x,n/4)
   const d=reserva.image.data
   assert.ok(Buffer.from(d.buffer,d.byteOffset,n*4).equals(Buffer.from(bvh.buffer,bvh.byteOffset,n*4)))
  }
  r.dispose()
  return {copias,transferidos,pico,ms}
 }
 try{
  const fns=[original,rayos],muestras=[[],[]]
  for(let r=0;r<7;r++)for(const i of r%2?[1,0]:[0,1])muestras[i].push(medir(fns[i]))
  const [a,b]=muestras.map(m=>m[0]);assert.equal(a.transferidos,b.transferidos)
  console.log({indices:6,bytesSubidosIguales:a.transferidos,bytesCopiadosEnCPU:[a.copias,b.copias],
   picoBytesDeEstosBuffers:[a.pico,b.pico],medianaMsPreparacion:muestras.map(m=>mediana(m.slice(2).map(r=>r.ms)))})
 }finally{if(previo===undefined)delete globalThis.Worker;else globalThis.Worker=previo}
}
function medirConstructor(){
 const anteriorBVH=new Function(anterior('bvh').replace('export function','return function'))()
 const malla=new Float32Array(75000*12)
 let semilla=31,bytes=0
 const azar=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/4294967296)
 for(let i=0;i<75000;i++){
  const x=4*(i%37)+azar(),z=5*(i%29)+azar(),y=2.8*(i%13),w=azar()+.15,h=azar()+.13
  malla.set([x,y,z,.1,x+w,y+h,z+azar(),.1,x,y+h,z+.8,.1],i*12)
 }
 const opciones=[anteriorBVH,construirBVH],tiempos=[[],[]]
 for(let r=0;r<11;r++)for(const i of r%2?[1,0]:[0,1]){
  const inicio=performance.now()
  for(const n of [45000,75000])opciones[i](malla.subarray(0,n*12),32,-11)
  if(r>=4)tiempos[i].push(performance.now()-inicio)
 }
 for(const n of [45000,75000]){
  const [a,b]=opciones.map(fn=>fn(malla.subarray(0,n*12),32,-11))
  assert.ok(Buffer.from(a.buffer).equals(Buffer.from(b.buffer)));bytes+=b.byteLength
 }
 console.log({triangulosPorIndice:[45000,75000],bytesBvhIdenticos:bytes,medianaMsConstruccionDeAmbos:tiempos.map(mediana)})
}
function medirPases(){
 const filmAnterior=new Function('T','secuenciaTemporal',anterior('film').replace(/^import .*$/gm,'').replace('export function','return function'))(T,secuenciaTemporal)
 const reloj=globalThis.performance
 function medir(crear,temporal){
  let actual=null,cambios=0
  const pases=[],draws=()=>pases.length
  const camera=new T.PerspectiveCamera(76,1,.085,17000),sun=new T.DirectionalLight(),ciudad=new T.Scene()
  sun.position.set(20,48,-23)
  const renderer={extensions:{has:()=>true},domElement:{width:1280,height:720},
   getRenderTarget:()=>actual,getContext:()=>({FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:1,checkFramebufferStatus:()=>temporal?1:0}),
   setRenderTarget(t){if(t!==actual)cambios++;actual=t},
   render(s,c){
    if(c.parent===null&&c.matrixWorldAutoUpdate)c.updateMatrixWorld()
    pases.push({destino:actual?[actual.width,actual.height,...actual.viewport.toArray()]:null,
     matriz:c.projectionMatrix.toArray(),mundo:c.matrixWorld.toArray(),
     shader:s===ciudad?'ciudad':s.children[0].material.fragmentShader})
   }}
  const vista=crear(renderer,camera,false,sun)
  let cuadros=0
  for(let i=0;i<180;i++){
   globalThis.performance={now:()=>500+i*16}
   renderer.domElement.width=i<60?1280:i<120?1088:1420
   camera.position.set(i*.02,2.55+Math.sin(i/41)*.015,-.13*i);camera.rotation.y=i*.005;camera.updateMatrixWorld()
   const proyeccion=camera.projectionMatrix.clone(),previos=draws()
   vista(ciudad,i>100?1:0)
   assert.ok(proyeccion.equals(camera.projectionMatrix));assert.equal(actual,null)
   assert.equal(draws()-previos,temporal?3:2);cuadros++
  }
  return {cuadros,pases,cambios}
 }
 try{
  for(const temporal of [true,false]){
   const [a,b]=[filmAnterior,film].map(fn=>medir(fn,temporal))
   assert.deepEqual(a.pases,b.pases)
   console.log({temporal,cuadros:b.cuadros,pasesIdenticos:b.pases.length,cambiosDeDestino:[a.cambios,b.cambios]})
  }
 }finally{globalThis.performance=reloj}
}
async function medirReflejos(){
 const fuenteCamara=anterior('camaraEspejo').replace('export function','return function')
 const previa=new Function(fuenteCamara)()
 const fuentes=[anterior('reflejos'),await actual('reflejos')]
 const anteriorUbicacion=globalThis.location
 globalThis.location={search:''}
 function simular(fuente,crearCamara){
  let ahora=0,objetivo=null,cara=0,nivel=0,recalculos=0,cotas=0,ajustes=0
  const pases=[],descartes=[]
  const renderer={coordinateSystem:T.WebGLCoordinateSystem,extensions:{has:()=>false},capabilities:{maxSamples:4},
   domElement:{width:1200,height:700,addEventListener(){},removeEventListener(){}},xr:{enabled:false},shadowMap:{},
   getRenderTarget:()=>objetivo,getActiveCubeFace:()=>cara,getActiveMipmapLevel:()=>nivel,
   setRenderTarget(t,f=0,m=0){objetivo=t;cara=f;nivel=m},
   render(escena,cam){
    if(cam.parent===null&&cam.matrixWorldAutoUpdate){cam.updateMatrixWorld();recalculos++}
    pases.push([objetivo.width,objetivo.height,cara,nivel,objetivo.viewport.toArray(),objetivo.scissor.toArray(),
     cam.layers.mask,cam.matrixWorld.toArray(),cam.projectionMatrix.toArray()])
   }}
  const escena=new T.Scene(),cam=new T.PerspectiveCamera(76,16/9,.085,17000),agua=new T.WebGLRenderTarget(640,360)
  escena.add(new T.HemisphereLight(),new T.DirectionalLight())
  const uniforme=()=>({imagen:{value:null},plano:{value:new T.Vector4()},vista:{value:new T.Matrix4()},peso:{value:0},escala:{value:new T.Vector2()}})
  const sonda={...uniforme(),otro:uniforme(),apoyo:uniforme(),suelo:{value:0}}
  const paños=Array.from({length:3},(_,i)=>({normal:new T.Vector3(0,0,1),constante:12+i,marco:{l:-7,r:10,b:0,h:9},peso:1,alcance:27+i*9}))
  const crear=new Function('rayos','camaraEspejo','altura','moviles','planos','entorno',
   fuente.replace(/^import .*$/gm,'').replace(/^export /gm,'')+';return reflejos')(
   ()=>null,crearCamara,(x,z)=>{cotas++;return x*.002+z*.001},()=>()=>{},
   ()=>({elegir:()=>paños[0],segundo:()=>paños[1],tercero:()=>ahora%3?paños[2]:null}),
   ()=>Object.assign(()=>{},{excluirVidrio:(n,c,r)=>descartes.push([n?.toArray(),c,r])}))
  const ver=crear(T,escena,renderer,cam,{sonda},false,false,agua,new T.Matrix4())
  const cambiar=T.WebGLRenderTarget.prototype.setSize
  T.WebGLRenderTarget.prototype.setSize=function(...args){ajustes++;return cambiar.apply(this,args)}
  try{
   for(ahora=0;ahora<72;ahora++){
    renderer.domElement.width=ahora<36?1200:1080
    cam.position.set(2+.045*ahora,2.8,3+.11*ahora);cam.rotation.y=ahora*.017;cam.updateMatrixWorld()
    ver(ahora<36?0:1)
    assert.ok(sonda.imagen.value,'Falta la captura principal')
   }
  }finally{T.WebGLRenderTarget.prototype.setSize=cambiar}
  return {pases,descartes,ajustes,recalculos,cotas}
 }
 try{
  const a=simular(fuentes[0],previa),b=simular(fuentes[1],camaraEspejo)
  assert.deepEqual(a.pases,b.pases);assert.deepEqual(a.descartes,b.descartes)
  console.log({pasesReflejoIdenticos:a.pases.length,ajustesDeDestino:[a.ajustes,b.ajustes],
   recalculosDeCamara:[a.recalculos,b.recalculos],consultasDeAltura:[a.cotas,b.cotas]})
 }finally{if(anteriorUbicacion===undefined)delete globalThis.location;else globalThis.location=anteriorUbicacion}
}
async function medirCerros(){
 const anteriorCerro=new Function(anterior('topografia').replace('export function','return function'))()
 const previo=globalThis.fetch,dist=new URL('dist/',repo)
 globalThis.fetch=async n=>new Response(await readFile(new URL(n,dist)))
 try{await cargarRelieve()}finally{globalThis.fetch=previo}
 const cam=new T.PerspectiveCamera(71,16/9,.085,17000),opciones=[anteriorCerro,topografia]
 const cuadros=800
 function colocar(i,mover){
  const t=mover?i:0
  cam.position.set(-90+t*.48,5+Math.sin(t/23)*.12,-160-t*.51)
  cam.rotation.set(.17*Math.cos(t/203),t*.009,0,'YXZ')
 }
 function montar(fn){return fn(T,fondo,{value:0},'void main(){gl_FragColor=vec4(1.);}')}
 for(const mover of [true,false]){
  const modelos=opciones.map(montar),previos=[-1,-1],copiados=[0,0]
  const datos=modelos.map(o=>o.malla.geometry.attributes.inicio.array.slice())
  for(let i=0;i<cuadros;i++){
   colocar(i,mover)
   const datosCuadro=modelos.map((e,j)=>{
    e.seleccionar(cam)
    const g=e.malla.geometry,a=g.attributes.inicio
    if(i%17!==3&&a.version!==previos[j]){
     if(previos[j]<0){datos[j].set(a.array);copiados[j]+=a.array.byteLength}
     else{
      for(const {start,count} of a.updateRanges.length?a.updateRanges:[{start:0,count:a.array.length}]){
       datos[j].set(a.array.subarray(start,start+count),start);copiados[j]+=count*a.array.BYTES_PER_ELEMENT
      }
      a.clearUpdateRanges()
     }
     previos[j]=a.version
    }
    const prefijo=a.array.subarray(0,g.instanceCount*2)
    if(i%17!==3)assert.deepEqual(datos[j].subarray(0,prefijo.length),prefijo)
    return prefijo
   })
   assert.deepEqual(datosCuadro[0],datosCuadro[1])
  }
  const tiempos=[[],[]]
  for(let r=0;r<12;r++)for(const j of r%2?[1,0]:[0,1]){
   const e=modelos[j],a=e.malla.geometry.attributes.inicio
   const inicio=performance.now()
   for(let i=0;i<cuadros;i++){
    colocar(i,mover);e.seleccionar(cam);a.clearUpdateRanges()
   }
   if(r>=4)tiempos[j].push((performance.now()-inicio)/cuadros)
  }
  console.log({camara:mover?'móvil':'fija',cuadrosIguales:cuadros,bytesOrigenes:copiados,medianaMsPorCuadro:tiempos.map(mediana)})
 }
}
await medirMatrices()
medirRayos()
medirConstructor()
medirPases()
await medirCerros()
await medirReflejos()
