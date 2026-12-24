// node source/medir_reflejos_multiples.mjs 5889df9 [--carga]
// CPU del hilo principal en Node y trabajo que recibiría WEBGL_multi_draw.
// Incluye el radio, la selección por cámara y tres ventanas con corte oblicuo.
// No incluye los demás actores, el controlador gráfico ni la rasterización.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {esMovil} from '../dist/moviles.js'
import {loteEspejo,planosPendientes,dentro} from '../dist/loteEspejo.js'
import {planos} from '../dist/planos.js'
import {camaraEspejo} from '../dist/camaraEspejo.js'

const ref=process.argv[2]
assert.ok(ref,'Indica la revisión de referencia')
const archivo=execFileSync('git',['show',ref+':dist/entorno.js'],{cwd:new URL('../',import.meta.url),encoding:'utf8'})
const anterior=new Function('loteEspejo','esMovil','planosPendientes','dentro',archivo.replace(/^import .*$/gm,'').replace('export function','return function'))(loteEspejo,esMovil,planosPendientes,dentro)
const {T,mats,construirSector,limpiar}=await preparar(false)
const cam=new T.PerspectiveCamera(71,1.7,.085,17000),cubo=new T.CubeCamera(.16,17000,new T.WebGLCubeRenderTarget(192))
cubo.coordinateSystem=T.WebGLCoordinateSystem
cubo.updateCoordinateSystem()
for(const lente of cubo.children)lente.layers.enable(1)
const vista=new T.Frustum(),vp=new T.Matrix4(),espejo=new T.Matrix4()
const cpu=inicio=>{const t=process.threadCpuUsage(inicio);return (t.user+t.system)/1000}
const percentil=(a,p)=>+a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*p)-1].toFixed(4)
const cuadros=180
function montar(crear,grupos,ligero){
 const scene=new T.Scene(),copia=new T.Scene()
 const actualizar=crear(T,scene,copia,cam,mats,planos(T,cam),ligero,true)
 for(const g of grupos)scene.add(g)
 // El salto inicial termina las altas en el primer cuadro en ambas versiones.
 actualizar(0)
 let triangulos=0,intervalos=0,pases=0
 const renderer={coordinateSystem:T.WebGLCoordinateSystem,setRenderTarget(){},render(_,lente){
  copia.onBeforeRender(renderer,copia,lente)
  vista.setFromProjectionMatrix(vp.multiplyMatrices(lente.projectionMatrix,lente.matrixWorldInverse))
  for(const o of copia.children){
   if(!o.visible||!lente.layers.test(o.layers)||!vista.intersectsObject(o))continue
   o.onBeforeRender(renderer,copia,lente,o.geometry,o.material)
   if(!o.isBatchedMesh)continue
   pases++
   intervalos+=o._multiDrawCount
   for(let j=0;j<o._multiDrawCount;j++)triangulos+=o._multiDrawCounts[j]/3
  }
 }}
 const fachadas=[0,1,2].map(j=>({
  pintar:camaraEspejo(T,cam,renderer,copia),normal:new T.Vector3(0,0,j===1?-1:1)
 }))
 function recorrer(x,z,ms){
  triangulos=intervalos=pases=0
  const arranque=process.threadCpuUsage()
  for(let i=0;i<cuadros;i++){
   const t=i/cuadros
   cam.position.set(x+92*t,3.2,z+8*Math.sin(5*t))
   cam.rotation.set(.13,5*t,0,'YXZ');cam.updateMatrixWorld()
   cubo.position.copy(cam.position);cubo.updateMatrixWorld()
   const inicio=performance.now()
   actualizar(0)
   for(const lente of cubo.children)renderer.render(copia,lente)
   for(let j=0;j<3;j++){
    const {normal,pintar}=fachadas[j],u=normal.z*(x+24*j)
    const d=16+12*j-normal.z*z
    actualizar.excluirVidrio(normal,d,95+j*17)
    pintar(normal,d,null,espejo,true,1,1,{l:u-12,r:u+12,b:1,h:14})
   }
   actualizar.excluirVidrio(null)
   ms.push(performance.now()-inicio)
  }
  ms.cpu=(ms.cpu||0)+cpu(arranque)
  return {pases,intervalos,triangulos}
 }
 return {recorrer,limpiar:()=>{scene.clear();actualizar.dispose()}}
}
// Recorrer el generador real por turnos de 1,65 ms y verificar que los
// lotes conservan los mismos índices y atributos tras la copia en bloque.
async function medirCarga(){
 const grupos=[]
 for(const id of ['2_0','2_5','4_5'])grupos.push(await construirSector(id,2))
 for(const ligero of [false,true]){
  const tiempos=[[],[]],pasos=[[],[]],turnos=[[],[]],firmas=[]
  for(let r=0;r<10;r++)for(const k of r%2?[1,0]:[0,1]){
   const scene=new T.Scene(),copia=new T.Scene()
   const actualizar=[anterior,entorno][k](T,scene,copia,cam,mats,planos(T,cam),ligero,true)
   const hash=createHash('sha256')
   for(const g of grupos){
    new T.Box3().setFromObject(g).getCenter(cam.position)
    const trabajo=scene.userData.prepararEspejo(g),inicio=process.threadCpuUsage()
    let paso
    do{
     const t=performance.now()
     do{
      const u=performance.now()
      paso=trabajo.next()
      if(r>=2)pasos[k].push(performance.now()-u)
     }while(!paso.done&&performance.now()-t<1.65)
     if(r>=2)turnos[k].push(performance.now()-t)
    }while(!paso.done)
    if(r>=2)tiempos[k].push(cpu(inicio))
    if(!r){
     assert.ok(paso.value)
     scene.add(g);actualizar(0)
     assert.ok(copia.children.some(m=>m.isBatchedMesh))
     for(const {geometry:g} of copia.children){
      hash.update(g.index.array)
      for(const a of Object.values(g.attributes))hash.update(a.array)
     }
     scene.remove(g)
    }
   }
   if(!r)firmas[k]=hash.digest('hex')
   actualizar.dispose()
  }
  assert.equal(firmas[0],firmas[1])
  console.log(JSON.stringify({ligero,muestras:tiempos[0].length,huella:firmas[0],antesDespues:tiempos.map((t,k)=>({
   mediaCpuMs:t.reduce((a,b)=>a+b,0)/t.length,p99Paso:percentil(pasos[k],.99),p99Turno:percentil(turnos[k],.99)
  }))}))
 }
}
async function medirRecorrido(){
 const totales=[false,true].map(()=>[0,1].map(()=>({ms:[],cpu:0,triangulos:0,intervalos:0})))
 for(const [zona,ids,x,z] of [
  ['93',['1_0','2_0','2_-1','2_1'],393,-139],
  ['Andino',['1_5','2_5','1_4','2_4'],338,1108],
  ['Liceo',['3_5','4_5','4_4'],899,1060]
 ]){
  const grupos=[]
  for(const id of ids)grupos.push(await construirSector(id,2))
  for(const ligero of [false,true]){
   cam.position.set(x,3,z)
   // Compartir las mismas mallas. Las copias se dan de alta sin el
   // presupuesto de carga para poder comparar también al cambiar de radio.
   const copiar=g=>new T.Group().add(...g.children.map(o=>o.clone()))
   const par=[anterior,entorno].map(crear=>montar(crear,grupos.map(copiar),ligero))
   const ms=[[],[]],cuentas=[]
   for(let r=0;r<9;r++)for(const k of r%2?[1,0]:[0,1]){
    cuentas[k]=par[k].recorrer(x,z,r<3?[]:ms[k])
   }
   assert.equal(cuentas[0].pases,cuentas[1].pases)
   assert.ok(cuentas[1].triangulos>0&&cuentas[1].triangulos<=cuentas[0].triangulos)
   if(ligero)assert.deepEqual(cuentas[0],cuentas[1])
   console.log(JSON.stringify({zona,ligero,cuadros,muestras:ms[0].length,antesDespues:par.map((_,k)=>({
    ...cuentas[k],cpuMsPorCuadro:+(ms[k].cpu/ms[k].length).toFixed(4),p50:percentil(ms[k],.5),p99:percentil(ms[k],.99)
   }))}))
   for(const [k,op] of par.entries()){
    const t=totales[+ligero][k]
    t.ms.push(...ms[k]);t.cpu+=ms[k].cpu
    t.triangulos+=cuentas[k].triangulos;t.intervalos+=cuentas[k].intervalos
    op.limpiar()
   }
  }
  for(const g of grupos)g.traverse(o=>o.geometry?.dispose())
 }
 for(const ligero of [false,true])console.log(JSON.stringify({zona:'total',ligero,
  antesDespues:totales[+ligero].map(({ms,cpu,triangulos,intervalos})=>({
   muestras:ms.length,triangulos,intervalos,cpuMsPorCuadro:+(cpu/ms.length).toFixed(4),
   p50:percentil(ms,.5),p99:percentil(ms,.99)
  }))
 }))
}
try{
 if(process.argv.includes('--carga'))await medirCarga()
 else await medirRecorrido()
}finally{await limpiar()}
