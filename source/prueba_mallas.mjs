import {troncosTM} from '../dist/estacionesTM.js'
import {despejarTM} from '../dist/despejeTM.js'
import {sectorUrbano} from '../dist/urbana.js'
import {numeroCarriles} from '../dist/demarcacion.js'
import {interiorAutonorte,andenesExteriores} from '../dist/medianaNorte.js'
import {coberturaSuelo} from '../dist/sueloPintado.js'
import {ejesAnden,acabadoAnden,sendaCaracas} from '../dist/corredores.js'
import {ejeMetro} from '../dist/metroDatos.js'
import {separarLiceo} from '../dist/revision100.js'
import {ajustarSenderosCruces} from '../dist/crucesEspeciales.js'
import {redAgua} from '../dist/aguaDatos.js'
import {vadoParqueo93} from '../dist/parqueo93.js'
import {arbolesSinObras} from '../dist/obras.js'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {ponerPaseos} from '../dist/paseosPeatonales.js'
import {arbolesFueraDeObra,sustituyePredioMetro} from '../dist/metro.js'
import {asignarNiveles,bordillosEnSuperficie} from '../dist/desniveles.js'
// node source/prueba_mallas.mjs
// Reproduce el cálculo de altura, normales y volúmenes de Three sobre
// pavimento, zonas y calzadas de las celdas reales. Sin navegador ni GPU.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import * as moduloCanchas from '../dist/canchas.js'
import * as moduloDesniveles from '../dist/desniveles.js'
import {altura,cargarRelieve,cargarPagina} from '../dist/relieve.js'
globalThis.arbolesLibres=arbolesLibres;globalThis.ponerPaseos=ponerPaseos

globalThis.moduloCanchas=moduloCanchas
globalThis.moduloDesniveles=moduloDesniveles
globalThis.moduloCruces=await import('../dist/crucesZonas.js')
globalThis.moduloCorredores=await import('../dist/corredores.js');globalThis.moduloCauces=await import('../dist/cauces.js')
const base=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,base))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
const [ciudad,render]=await Promise.all(['ciudad.js','render.js'].map(async n=>(await leer(n)).toString()))
const extraer=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)}
const Batch=Function('T','V','col','scene','mats',extraer(render,'export class Batch','export function lighting').replace('export class','return class'))(
 T,(...p)=>new T.Vector3(...p),c=>new T.Color(c),null,new Proxy({},{get:()=>new T.MeshBasicMaterial()}))
const {abrir,suelo,asentarSector}=Function('numeroCarriles','interiorAutonorte','andenesExteriores','coberturaSuelo','sectorUrbano','ejesAnden','acabadoAnden','sendaCaracas','ejeMetro','vadoParqueo93','T','altura','asignarNiveles','bordillosEnSuperficie','sustituyePredioMetro','separarLiceo','ajustarSenderosCruces','arbolesSinObras','arbolesFueraDeObra','troncosTM','despejarTM','ajustarArbolesParque','mats','redAgua',
 'const {canchaDe,deFutbol,pintarCanchas,pisoCancha}=globalThis.moduloCanchas;const {excavado}=globalThis.moduloDesniveles;const {cauces,quebradas,fajaDePasto,senderoARas}=globalThis.moduloCruces,{bordeSeco}=globalThis.moduloCauces,{rematesPeatonales,anotarRemates,enfrentados}=globalThis.moduloCorredores;const sectorRural=()=>false\n'+extraer(ciudad,'const {abs,','// Terminar fuera de la escena.')+';return {abrir,suelo,asentarSector}')(numeroCarriles,interiorAutonorte,andenesExteriores,coberturaSuelo,sectorUrbano,ejesAnden,acabadoAnden,sendaCaracas,ejeMetro,vadoParqueo93,T,altura,asignarNiveles,bordillosEnSuperficie,sustituyePredioMetro,separarLiceo,ajustarSenderosCruces,arbolesSinObras,arbolesFueraDeObra,troncosTM,despejarTM,()=>{},{corriente:true,estanque:true},redAgua)
await cargarRelieve()
const ids=['0_0','-2_-2','0_6','4_-9','-1_-2','2_0','6_10','2_5','-2_-1','1_0','4_-3','0_7']
const duraciones=[[],[]]
let total=0,vertices=0,pruebas=0,pasos=0
function referencia(g,recalcular){
 const a=g.attributes.position.array
 for(let i=0;i<a.length;i+=3)a[i+1]+=altura(a[i],a[i+2])
 if(recalcular)g.computeVertexNormals()
 g.computeBoundingBox()
 g.computeBoundingSphere()
}
function preparar(g,recalcular){
 for(const _ of asentarSector(g,recalcular))pasos++
}
for(const id of ids){
 const [i,j]=id.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const d=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)
 const lote=new Batch(new T.Group(),false)
 suelo(lote,i,j,d,2)
 const claves=Object.keys(lote.chunks)
 const originales=lote.finish().children.map(o=>o.geometry)
 const rotar=claves.map(m=>['grass','road','old','paving'].includes(m))
 for(let r=0;r<4;r++){
  const copias=[originales.map(g=>g.clone()),originales.map(g=>g.clone())]
  for(const modo of r%2?[1,0]:[0,1]){
   const fn=modo?preparar:referencia,grupos=copias[modo]
   const antes=performance.now()
   grupos.forEach((g,k)=>fn(g,rotar[k]))
   duraciones[modo].push(performance.now()-antes)
  }
  originales.forEach((g,k)=>{
   const a=copias[0][k],b=copias[1][k]
   for(const attr of ['position','normal']){
    const A=a.attributes[attr].array,B=b.attributes[attr].array
    assert.ok(Buffer.from(A.buffer).equals(Buffer.from(B.buffer)),id+' '+claves[k]+' '+attr)
    total+=A.byteLength
   }
   assert.deepEqual(a.boundingBox,b.boundingBox)
   assert.deepEqual(a.boundingSphere,b.boundingSphere)
   vertices+=g.attributes.position.count
   pruebas++
  })
 }
}
const resumen=duraciones.map(t=>{
 const s=t.slice().sort((a,b)=>a-b)
 return {medianaMs:s[Math.floor(s.length/2)].toFixed(2),p95Ms:s[Math.ceil(s.length*.95)-1].toFixed(2)}
})
console.log({sectores:ids.length,pruebas,vertices,bytesVerificados:total,pausas:pasos,referencia:resumen[0],incremental:resumen[1]})
