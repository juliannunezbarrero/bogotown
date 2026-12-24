// node source/medir_indices_espejo.mjs 0ed237c
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {esMovil} from '../dist/moviles.js'
import {planos} from '../dist/planos.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
const fuente=n=>execFileSync('git',['show',`${ref}:dist/${n}.js`],{cwd:raiz,encoding:'utf8'})
const loteAnterior=new Function(fuente('loteEspejo').replace('export function*','return function*'))()
const entornoAnterior=new Function('loteEspejo','esMovil',fuente('entorno').replace(/^import .*$/gm,'').replace('export function','return function'))(loteAnterior,esMovil)
const {T,scene,mats,construirSector,limpiar}=await preparar()

function escenario(crear,g,i,j,comparar,vistas){
 const cam=new T.PerspectiveCamera(73,1.6,.085,17000)
 const x=i*256,z=j*256-115
 cam.position.set(x,3,z);cam.updateMatrixWorld()
 const copia=new T.Scene(),actualizar=crear(T,scene,copia,cam,mats,planos(T,cam),true,false)
 const inicio=process.threadCpuUsage()
 for(const _ of scene.userData.prepararEspejo(g)){}
 const uso=process.threadCpuUsage(inicio),compactarMs=(uso.user+uso.system)/1000
 scene.add(g);actualizar(0)
 const cubo=new T.CubeCamera(.16,17000,new T.WebGLCubeRenderTarget(128))
 cubo.coordinateSystem=T.WebGLCoordinateSystem;cubo.updateCoordinateSystem()
 for(const lente of cubo.children)lente.layers.enable(1)
 const espejo=new T.PerspectiveCamera(79,.86,.085,17000)
 const gpu=new WeakMap(),atributos=new WeakSet(),huella=createHash('sha256')
 let enviados=0,residentes=0,pico=0,reservas=0,pases=0,triangulos=0
 function dibujar(lente,subir){
  copia.onBeforeRender({},copia,lente)
  for(const o of copia.children){
   if(comparar)huella.update(String(Number(o.visible)))
   if(!o.visible||!subir)continue
   const g=o.geometry,idx=g.index,{array,version}=idx,n=g.drawRange.count
   let anterior=gpu.get(g)
   if(!anterior){
    anterior={version,datos:comparar?array.slice():null};gpu.set(g,anterior)
    residentes+=array.byteLength;enviados+=array.byteLength;pico=Math.max(pico,residentes);reservas++
    g.addEventListener('dispose',()=>{residentes-=array.byteLength})
   }else if(anterior.version!==version){
    for(const {start,count} of idx.updateRanges.length?idx.updateRanges:[{start:0,count:array.length}]){
     const fin=start+count
     assert.ok(fin<=array.length)
     if(comparar)anterior.datos.set(array.subarray(start,fin),start)
     enviados+=count*array.BYTES_PER_ELEMENT
    }
    anterior.version=version;idx.clearUpdateRanges()
   }
   if(comparar){
    const a=g.attributes.position.data
    if(!atributos.has(a)){atributos.add(a);huella.update(a.array)}
    const seleccion=array.subarray(0,n)
    assert.deepEqual(anterior.datos.subarray(0,n),seleccion)
    huella.update(String(n));huella.update(seleccion)
   }
   pases++;triangulos+=n/3
  }
 }
 const recorrido=process.threadCpuUsage()
 for(let k=0;k<vistas;k++){
  const a=k*.0071
  cam.position.set(x-43+k*.24,3+2*Math.sin(a),z+21*Math.sin(a))
  actualizar(k%2)
  cubo.position.copy(cam.position);cubo.updateMatrixWorld()
  for(const lente of cubo.children)dibujar(lente,k%17!==5)
  actualizar.excluirVidrio(new T.Vector3(1,0,0),-x,109)
  espejo.position.copy(cam.position);espejo.position.x-=24
  espejo.rotation.set(.08*Math.sin(a),a,0,'YXZ');espejo.updateMatrixWorld()
  dibujar(espejo,k%19!==9)
  actualizar.excluirVidrio(null)
 }
 const cpu=process.threadCpuUsage(recorrido),recorridoMs=(cpu.user+cpu.system)/1000
 scene.remove(g);actualizar.dispose();assert.equal(residentes,0)
 return {compactarMs,recorridoMs,enviados,pico,reservas,pases,triangulos,huella:huella.digest('hex')}
}

const mediana=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]
try{
 const tiempos=[[],[]],vistas=180
 for(const id of ['-1_0','0_1','2_0','4_0']){
  const [i,j]=id.split('_').map(Number),g=await construirSector(id,2)
  const fuentes=[entornoAnterior,entorno],par=fuentes.map(crear=>escenario(crear,g,i,j,true,vistas))
  // Reservas diferentes nunca deben alterar qué atributos ni triángulos se dibujan.
  assert.equal(par[0].huella,par[1].huella,id)
  assert.equal(par[0].pases,par[1].pases)
  assert.equal(par[0].triangulos,par[1].triangulos)
  for(let r=0;r<7;r++)for(const k of r%2?[1,0]:[0,1]){
   const t=escenario(fuentes[k],g,i,j,false,vistas)
   if(r>=2)tiempos[k].push({compactarMs:t.compactarMs,recorridoMs:t.recorridoMs})
  }
  console.log({sector:id,cuadros:vistas,pases:par[0].pases,triangulos:par[0].triangulos,
   bytesEnviados:par.map(t=>t.enviados),bytesPico:par.map(t=>t.pico),reservas:par.map(t=>t.reservas)})
 }
 console.log({muestrasPorVersion:tiempos[0].length,medianas:tiempos.map(ts=>({
  compactarMs:mediana(ts.map(t=>t.compactarMs)),recorridoMs:mediana(ts.map(t=>t.recorridoMs))}))})
}finally{await limpiar()}
