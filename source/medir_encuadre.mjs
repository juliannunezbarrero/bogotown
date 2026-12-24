// node --expose-gc source/medir_encuadre.mjs [ruta de otro encuadre.mjs]
// Escena real sin rasterización. Medimos únicamente recorte y restauración.
import {preparar} from './prueba_carga.mjs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const {encuadre}=await import(process.argv[2]?pathToFileURL(process.argv[2]):'../dist/encuadre.js')
const {T,scene,construirSector,limpiar}=await preparar()
try{
 const cam=new T.PerspectiveCamera(83,9/16,.085,17000)
 const sol=new T.OrthographicCamera(-60,60,60,-60,2,238)
 const mallas=[]
 for(const id of ['1_0','2_0','3_0','2_-1','2_1']){
  const sector=await construirSector(id,2)
  scene.add(sector)
  mallas.push(...sector.children)
 }
 scene.updateMatrixWorld(true)
 const ruta=Array.from({length:480},(_,i)=>{
  const u=i/480
  cam.position.set(393+306*u,4,-138.9)
  cam.rotation.set(.13,-Math.PI/2-.45*Math.sin(24*u),0,'YXZ')
  cam.updateMatrixWorld()
  sol.position.copy(cam.position).add(new T.Vector3(-56,83,42))
  sol.lookAt(cam.position);sol.updateMatrixWorld()
  return [cam.matrixWorldInverse.clone(),i%13?null:sol.matrixWorldInverse.clone()]
 })
 function memoria(){
  global.gc?.()
  const m=process.memoryUsage()
  return m.heapUsed+m.arrayBuffers
 }
 const base=memoria(),vista=encuadre(T,scene,cam,true)
 function recorrer(firma){
  for(const [v,l] of ruta){
   cam.matrixWorldInverse.copy(v)
   if(l)sol.matrixWorldInverse.copy(l)
   vista.excluir(!!l,l?sol:null)
   if(firma)for(const m of mallas){
    if(!m.visible||!m.parent.visible){firma.update('-');continue}
    const g=m.geometry,idx=g.index
    const n=Math.min(g.drawRange.count,idx.count)
    firma.update(n+':')
    if(n<idx.count)firma.update(idx.array.subarray(0,n))
   }
   vista.restaurar()
  }
 }
 recorrer()
 const retenido=memoria()-base
 recorrer()
 const cpu=[],reloj=[]
 for(let i=0;i<7;i++){
  const t=performance.now(),c=process.cpuUsage()
  recorrer()
  const d=process.cpuUsage(c)
  cpu.push((d.user+d.system)/1000)
  reloj.push(performance.now()-t)
 }
 const hash=createHash('sha256')
 recorrer(hash)
 const mediana=a=>a.sort((a,b)=>a-b)[3]
 console.log({cuadros:ruta.length,mallas:mallas.length,cpuMs:mediana(cpu),tiempoMs:mediana(reloj),
  memoriaIncrementalMiB:global.gc?retenido/1048576:null,huella:hash.digest('hex')})
}finally{await limpiar()}
