// node source/medir_eficiencia.mjs 623a978
// Compara la selección vial y la preparación CPU del reflejo móvil sin
// WEBGL_multi_draw. No crea un contexto WebGL ni mide FPS.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
import {preparar} from './prueba_carga.mjs'

const ref=process.argv[2]
assert.ok(ref,'Indica la revisión de referencia, por ejemplo 623a978')
const repo=new URL('../',import.meta.url),dist=new URL('dist/',repo)
const leer=nombre=>readFile(new URL(nombre,dist),'utf8')
const anterior=nombre=>execFileSync('git',['show',`${ref}:dist/${nombre}`],{cwd:repo,encoding:'utf8'})
function mediana(ms){return Number(ms.sort((a,b)=>a-b)[Math.floor(ms.length/2)].toFixed(5))}
function comparar(opciones,medir,rondas=13){
 const tiempos=[[],[]]
 for(let i=0;i<rondas;i++)for(const j of i%2?[1,0]:[0,1]){
  const ms=medir(opciones[j]);if(i>=4)tiempos[j].push(ms)
 }
 const [antes,despues]=tiempos.map(mediana)
 return {antes,despues}
}
async function medirVias(){
 const noop=()=>{}
 const barrio=await leer('barrio.js')
 const base=anterior('espacio.js'),colisiones=base.slice(base.indexOf('let paredes'))
 const nearRoad=new Function(barrio.slice(barrio.indexOf('const axes='),barrio.indexOf('function roads()'))
  .replace(/^export /gm,'')+';return nearRoad')()
 function cargar(codigo){
  const deps={obstaculosObras:noop,obstaculosMetro:noop,carriles:()=>({registrar:noop,retirar:noop}),walls:[],obstacles:[],cars:[],traffic:[],nearRoad,
   obstaculosEje93:noop,obstaculosParque:noop,obstaculosTorres:noop,obstaculosNoroccidente:noop}
  // Medir la selección vial sin incorporar cambios en otros sistemas de
  // colisión. Se conserva el cabeAuto de referencia en las dos pasadas.
  const vial=codigo.slice(codigo.indexOf('const {abs'),codigo.indexOf('let paredes'))
  return new Function(...Object.keys(deps),(vial+colisiones).replace(/^export /gm,'')+
   ';return {registrar,retirar,buscarCalle,calleCercana,cabeAuto}')(...Object.values(deps))
 }
 const opciones=[base,await leer('espacio.js')].map(cargar)
 let semilla=873133,sectores=0
 const rnd=()=>((semilla=(Math.imul(1664525,semilla)+1013904223)>>>0)/4294967296)
 const lugares=[],calzada=[],archivos=new URL('ciudad/',dist)
 for(const nombre of await readdir(archivos)){
  if(!/^-?\d+_-?\d+\.bin$/.test(nombre))continue
  const id=nombre.slice(0,-4),[i,j]=id.split('_').map(Number)
  const [vias]=JSON.parse(gunzipSync(await readFile(new URL(nombre,archivos))))
  for(const via of vias){
   const path=via[3]
   for(const p of path){p[0]/=10;p[1]/=10}
   if(via[2]==='Calle 90'&&via[0]===518&&path.every(([x,z])=>Math.abs(x)<=128&&Math.abs(z-289)<1))via[0]=368
   for(let k=1;k<path.length;k++){
    const [x,z]=path[k-1],[u,v]=path[k]
    if(x===u&&z===v)continue
    const a=Math.atan2(u-x,z-v)
    for(const t of [0,.5,1])for(const d of [0,2.75,7.25])
     calzada.push([x+(u-x)*t-d*Math.cos(a),z+(v-z)*t-d*Math.sin(a),a])
   }
  }
  for(const api of opciones)api.registrar(id,[vias,[],[],[]])
  sectores++
  for(let k=0;k<100;k++)lugares.push([i*256+(rnd()-.5)*256,j*256-115+(rnd()-.5)*256,rnd()*6.28])
 }
 const [a,b]=opciones,auto={nivel:0}
 for(const [x,z,giro] of [...lugares,...calzada]){
  assert.deepEqual(a.calleCercana(x,z),b.calleCercana(x,z))
  assert.equal(a.buscarCalle(x,z,true),b.buscarCalle(x,z,true))
  assert.equal(a.cabeAuto(x,z,giro,auto),b.cabeAuto(x,z,giro,auto))
 }
 console.log({sectores,puntosComprobados:lugares.length+calzada.length})
 for(const [consulta,fn,puntos] of [
  ['calleCercana',(api,x,z)=>api.calleCercana(x,z)[0],lugares],
  ['cabeAuto',(api,x,z,giro)=>api.cabeAuto(x,z,giro,auto),calzada],
  ['buscarCalle para coche',(api,x,z)=>api.buscarCalle(x,z,true),calzada]
 ]){
  let suma=0
  const medianaMsPorLote=comparar(opciones,api=>{
   const t=performance.now()
   for(const [x,z,giro] of puntos)suma+=Number(fn(api,x,z,giro))
   return performance.now()-t
  })
  assert.ok(suma>0)
  console.log({consulta,consultas:puntos.length,medianaMsPorLote})
 }
}
async function medirReflejos(){
 const tmp=await mkdtemp(join(tmpdir(),'chico-reflejos-'))
 const {T,scene,mats,construirSector,limpiar}=await preparar()
 try{
  const anteriorLote=pathToFileURL(join(tmp,'loteEspejo.mjs'))
  await writeFile(anteriorLote,anterior('loteEspejo.js'))
  const fuente=anterior('entorno.js').replace("'./loteEspejo.js'",JSON.stringify(anteriorLote.href))
   .replace("'./moviles.js'",JSON.stringify(new URL('moviles.js',dist).href))
  const ruta=pathToFileURL(join(tmp,'entorno.mjs'))
  await writeFile(ruta,fuente)
  const {entorno:base}=await import(ruta.href)
  for(const id of ['1_0','2_-1','2_0','2_1','3_0']){
   const sector=await construirSector(id,2)
   // Los dos recorridos deben cargar en el mismo cuadro, al margen del
   // presupuesto de preparación incremental y de la velocidad del equipo.
   sector.userData.calleFija=false
   scene.add(sector)
  }
  scene.updateMatrixWorld()
  const cam=new T.PerspectiveCamera(83,9/16,.085,17000)
  const cubo=new T.CubeCamera(.16,17000,new T.WebGLCubeRenderTarget(128))
  cubo.coordinateSystem=T.WebGLCoordinateSystem;cubo.updateCoordinateSystem()
  const vidrios=Array.from({length:3},()=>new T.PerspectiveCamera(83,9/16,.085,17000))
  const lentes=[...cubo.children,...vidrios]
  for(const lente of lentes)lente.layers.enable(1)
  const normal=new T.Vector3(1,0,0),frustum=new T.Frustum(),vp=new T.Matrix4()
  const opciones=[base,entorno].map(crear=>{
   const copia=new T.Scene(),ver=crear(T,scene,copia,cam,mats,planos(T,cam),true,false)
   return {copia,ver}
  })
  const cuadros=360
  function pose(i,modo){
   const t=modo==='fija'?0:i*.048
   cam.position.set(modo==='andando'?518+35*Math.sin(t):517.2,2.45,-139.8)
   cubo.position.copy(cam.position);cubo.updateMatrixWorld()
   for(const [k,vidrio] of vidrios.entries()){
    vidrio.position.copy(cam.position);vidrio.position.x-=9+k*7
    vidrio.rotation.set(.21*Math.sin(t+k),t+k*1.7,0,'YXZ');vidrio.updateMatrixWorld()
   }
  }
  function ubicar({ver},k){
   ver.excluirVidrio(k<6?null:normal,12,[67,77,98][k-6])
  }
  function pase({copia},lente){
   copia.onBeforeRender({},copia,lente)
   for(const o of copia.children){
    if(o.visible&&lente.layers.test(o.layers)&&o.onBeforeRender!==T.Object3D.prototype.onBeforeRender){
     frustum.setFromProjectionMatrix(vp.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
     if(!o.frustumCulled||frustum.intersectsObject(o))o.onBeforeRender()
    }
   }
  }
  function dibujadas({copia},lente){
   frustum.setFromProjectionMatrix(vp.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
   return copia.children.filter(o=>o.visible&&lente.layers.test(o.layers)&&(!o.frustumCulled||frustum.intersectsObject(o)))
  }
  let pases=0,indices=0
  for(const modo of ['fija','girando','andando']){
   for(let i=0;i<120;i++){
    pose(i,modo);for(const op of opciones)op.ver(0)
    for(const [k,lente] of lentes.entries()){
     for(const op of opciones){ubicar(op,k);pase(op,lente)}
     const [a,b]=opciones.map(op=>dibujadas(op,lente))
     assert.equal(a.length,b.length)
     for(const [j,{geometry:g}] of a.entries()){
      const h=b[j].geometry
      assert.deepEqual(g.drawRange,h.drawRange)
      const {start,count}=g.drawRange
      assert.deepEqual(g.index.array.subarray(start,start+count),h.index.array.subarray(start,start+count))
      indices+=Math.min(count,g.index.count)
     }
     pases++
    }
   }
   const medianaMsPorCuadro=comparar(opciones,op=>{
    let ms=0
    for(let i=0;i<cuadros;i++){
     pose(i,modo)
     op.ver(0)
     for(let k=0;k<lentes.length;k++){
      ubicar(op,k)
      const t=performance.now()
      pase(op,lentes[k])
      ms+=performance.now()-t
     }
    }
    return ms/cuadros
   })
   console.log({reflejos:modo,cuadrosPorLote:cuadros,medianaMsPorCuadro})
  }
  console.log({pasesEquivalentes:pases,indicesComprobados:indices})
  for(const op of opciones)op.ver.dispose()
 }finally{
  await limpiar()
  await rm(tmp,{recursive:true,force:true})
 }
}
await medirVias()
await medirReflejos()
