// node source/medir_sol_espacial.mjs [directorio de salida para EGL]
import {preparar} from './prueba_carga.mjs'
import {solGradual} from '../dist/solGradual.js'
import {writeFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dir=process.argv[2]
const {T,scene,construirSector,limpiar,cargar}=await preparar(false)
const {altura}=await cargar('relieve')
const sun=new T.DirectionalLight(),sh=sun.shadow,r=52*7/6,cam=new T.PerspectiveCamera(71,16/9,.085,17000)
Object.assign(sh.camera,{left:-r,right:r,top:r,bottom:-r,near:2,far:238})
sh.camera.updateProjectionMatrix()
const fr=new T.Frustum(),vp=new T.Matrix4(),resultados=[]
let registrar=null
const mapas={render(){if(registrar)registrar()}}
const corte=solGradual(T,{shadowMap:mapas},scene,sun)
const actualizar=()=>corte.dibujar(()=>mapas.render([sun],scene,cam))
const p99=a=>a.slice().sort((x,y)=>x-y)[Math.ceil(.99*a.length)-1]
const guardar=(nombre,array)=>{if(dir)writeFileSync(join(dir,nombre),array)}
function apuntar(x,z,tarde){
 const D=new T.Vector3(...(tarde?[15,56,-102]:[-56,83,42])).normalize()
 const u=new T.Vector3(0,1,0).cross(D).normalize(),v=D.clone().cross(u)
 const p=sun.target.position.set(x,altura(x,z)+3,z)
 for(const eje of [u,v]){
  const q=p.dot(eje),paso=2*r/3584
  p.addScaledVector(eje,Math.round(q/paso)*paso-q)
 }
 sun.position.copy(p).addScaledVector(D,137)
 sun.updateMatrixWorld();sun.target.updateMatrixWorld();sh.updateMatrices(sun)
 vp.multiplyMatrices(sh.camera.projectionMatrix,sh.camera.matrixWorldInverse)
 fr.setFromProjectionMatrix(vp)
}
try{
 for(const [zona,ids,x,z,dx,dz] of [
  ['93',['1_0','2_0','3_0','2_-1','2_1'],394,-139,1,0],
  ['Andino',['1_4','2_4','1_5','2_5'],250,1108,1,-.07],
  ['Liceo',['3_5','4_5','4_4'],898,1090,.89,-.25],
  ['94',['-2_-1','-1_-1','-2_-2','-1_-2'],-528,-399,.88,-.26]
 ]){
  const grupos=[],objetos=[],ms=[],preparacion=[],antes=[],despues=[]
  for(const id of ids){
   const g=await construirSector(id,2)
   scene.add(g);grupos.push(g)
   for(const o of g.children)if(o.castShadow){
    assert.ok(o.matrixWorld.equals(new T.Matrix4()))
    objetos.push(o)
   }
  }
  scene.updateMatrixWorld()
  const bases=objetos.map(o=>o.geometry)
  for(const [k,g] of bases.entries()){
   guardar(zona+'-'+k+'.pos',g.attributes.position.array)
   guardar(zona+'-'+k+'.idx',g.index.array)
  }
  for(let hora=0;hora<2;hora++)for(let i=0;i<40;i++){
   const s=(i<=19?i:39-i)*8.25
   apuntar(x+dx*s,z+dz*s,hora)
   cam.rotation.y=2*Math.sin(i*.49);cam.updateMatrixWorld()
   const lotes=[]
   for(const [k,o] of objetos.entries())if(fr.intersectsObject(o)){
    lotes.push({k,n:bases[k].index.count,bytes:bases[k].index.array.BYTES_PER_ELEMENT})
   }
   const muestra=dir&&[4,10,17].includes(i)
   const inicio=performance.now()
   actualizar()
   ms.push(performance.now()-inicio)
   if(muestra){
    registrar=()=>{
     for(const a of lotes){
      const o=objetos[a.k],g=o.geometry
      a.recorte=o.castShadow?Math.min(g.drawRange.count,g.index.count):0
      if(a.recorte&&g!==bases[a.k]){
       a.archivo=zona+'-'+hora+'-'+i+'-'+a.k+'.bin'
       guardar(a.archivo,g.index.array.subarray(0,a.recorte))
      }
     }
    }
    actualizar();registrar=null
    resultados.push({zona,hora,i,lotes,matriz:vp.toArray()})
   }
   const n=lotes.reduce((t,a)=>t+a.n/3,0)
   antes.push(n);despues.push(n-corte.datos.originales+corte.datos.enviados)
   for(let j=0;j<5;j++){
    const t=performance.now();corte.preparar(.32);preparacion.push(performance.now()-t)
   }
   for(const [k,o] of objetos.entries())assert.ok(o.castShadow&&o.geometry===bases[k])
  }
  const suma=a=>a.reduce((t,n)=>t+n,0)
  console.log(JSON.stringify({zona,antes:Math.round(suma(antes)/80),despues:Math.round(suma(despues)/80),reduccion:1-suma(despues)/suma(antes),p99Ms:p99(ms),p99Preparar:p99(preparacion),mediaMs:suma(ms)/80,bytes:corte.datos.bytesIndices}))
  for(const g of grupos){scene.remove(g);g.traverse(o=>o.geometry?.dispose())}
  assert.equal(corte.datos.bytesIndices,0)
 }
 if(dir)writeFileSync(join(dir,'escenas.json'),JSON.stringify(resultados))
}finally{await limpiar()}
