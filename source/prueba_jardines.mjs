import {andenesExteriores,interiorAutonorte} from '../dist/medianaNorte.js'
import {troncosTM} from '../dist/estacionesTM.js'
import {despejarTM} from '../dist/despejeTM.js'
import {separarLiceo} from '../dist/revision100.js'
import {ajustarSenderosCruces} from '../dist/crucesEspeciales.js'
import {arbolesSinObras} from '../dist/obras.js'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {ponerPaseos} from '../dist/paseosPeatonales.js'
import {arbolesFueraDeObra,sustituyePredioMetro} from '../dist/metro.js'
import {asignarNiveles,bordillosEnSuperficie} from '../dist/desniveles.js'
// node source/prueba_jardines.mjs
// Comprueba la geometría final de todas las celdas, sin navegador ni GPU.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {jardines} from '../dist/jardines.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
globalThis.arbolesLibres=arbolesLibres;globalThis.ponerPaseos=ponerPaseos

const raiz=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,raiz))
globalThis.fetch=async p=>new Response(await leer(p))
const [render,ciudad]=await Promise.all(['render.js','ciudad.js'].map(async p=>(await leer(p)).toString()))
function parte(txt,a,b){
 const i=txt.indexOf(a),j=txt.indexOf(b,i)
 assert(i>=0&&j>i,a)
 return txt.slice(i,j)
}
// Usar la misma triangulación, los mismos Float32 y el mismo MDT que la escena.
const mats=Object.fromEntries(['paving','pavers','solid','grass','follaje'].map(name=>[name,new T.MeshBasicMaterial({name})]))
const Batch=Function('T','V','col','scene','mats',parte(render,'export class Batch','export function lighting').replace('export class','return class'))(
 T,(...p)=>new T.Vector3(...p),c=>new T.Color(c),null,mats)
const {abrir,asentarSector}=Function('interiorAutonorte','andenesExteriores','T','altura','asignarNiveles','bordillosEnSuperficie','sustituyePredioMetro','separarLiceo','ajustarSenderosCruces','arbolesSinObras','arbolesFueraDeObra','troncosTM','despejarTM','ajustarArbolesParque',
 parte(ciudad,'const {abs,','// Terminar fuera de la escena.')+';return {abrir,asentarSector}')(interiorAutonorte,andenesExteriores,T,altura,asignarNiveles,bordillosEnSuperficie,sustituyePredioMetro,separarLiceo,ajustarSenderosCruces,arbolesSinObras,arbolesFueraDeObra,troncosTM,despejarTM,()=>{})
await cargarRelieve()
// Una franja puede salirse de la celda que contiene su bordillo.
for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)await cargarPagina(i*768,j*768-115)

const tipos=[0,0,0,0],rejilla=new Map()
let celdas=0,conFranjas=0,triangulos=0,superficie=0,pausas=0
function solapan(a,b){
 // Teorema de separación para los cuatro ejes de ambos rectángulos.
 const dx=b.x-a.x,dz=b.z-a.z
 for(const [u,v] of [[a.u,a.v],[-a.v,a.u],[b.u,b.v],[-b.v,b.u]]){
  const radio=r=>Math.abs(u*r.u+v*r.v)*r.l+Math.abs(v*r.u-u*r.v)*r.w
  if(Math.abs(dx*u+dz*v)>=radio(a)+radio(b)-1e-6)return false
 }
 return true
}
function tramo(f,i,j,bordes,id){
 assert(f.length===6&&f.every(Number.isSafeInteger),id)
 const [a,c,dx,dz,w,t]=f
 const x=i*256+a*.01,z=j*256-115+c*.01,L=Math.hypot(dx,dz)*.01,W=w*.1
 assert(L>=1.85&&L<=12.24&&w>=8&&w<=43&&t>=0&&t<4,id)
 const u=dx*.01/L,v=dz*.01/L
 // Los dos extremos deben provenir del mismo bordillo, al lado correcto
 // y con el margen de 2,68 m más la tolerancia de redondeo a centímetros.
 const enBorde=(x,z,[p,q,r,s,l])=>{
  const d=(x-p)*r+(z-q)*s
  return d>=0&&d<=l&&Math.abs((z-q)*r-(x-p)*s-2.68)<=.008
 }
 assert(bordes.some(b=>enBorde(x,z,b)&&enBorde(x+u*L,z+v*L,b)),id+' fuera de su bordillo')
 for(const l of [0,L])for(const h of [0,W]){
  const X=x+u*l-v*h,Z=z+v*l+u*h
  assert(X>=-2900-1e-6&&X<=2900+1e-6&&Z>=-3015-1e-6&&Z<=2785+1e-6,id+' fuera de la zona jugable')
 }
 const r={x:x+(u*L-v*W)*.5,z:z+(v*L+u*W)*.5,u,v,l:L*.5,w:W*.5,id}
 // La diagonal máxima es menor de 16 m. Comparar también celdas vecinas.
 const I=Math.floor(r.x/16),J=Math.floor(r.z/16),clave=I*1024+J
 for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++){
  for(const otra of rejilla.get(clave+p*1024+q)||[])if(solapan(r,otra))assert.fail(id+' se solapa con '+otra.id)
 }
 if(!rejilla.has(clave))rejilla.set(clave,[])
 rejilla.get(clave).push(r)
 tipos[t]++
 return L*W
}

const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3()
function malla({geometry:g,material:m},id){
 const suelo=m===mats.grass||m===mats.paving||m===mats.pavers
 for(const _ of asentarSector(g,m===mats.grass||m===mats.paving)){}
 const {position:P,normal:N}=g.attributes
 assert(Number.isFinite(g.boundingSphere.radius),id)
 for(const a of Object.values(g.attributes))assert(a.count===P.count&&a.array.every(Number.isFinite),id)
 for(let k=0;k<N.count;k++){
  A.fromBufferAttribute(N,k)
  assert(Math.abs(A.length()-1)<.01,id+' normal sin normalizar')
  if(suelo)assert(A.y>0,id+' normal invertida en '+m.name)
 }
 const ix=g.index.array
 assert.equal(ix.length%3,0)
 triangulos+=ix.length/3
 let area=0
 for(let k=0;k<ix.length;k+=3){
  A.fromBufferAttribute(P,ix[k])
  B.fromBufferAttribute(P,ix[k+1]).sub(A)
  C.fromBufferAttribute(P,ix[k+2]).sub(A)
  B.cross(C)
  assert(B.lengthSq()>1e-12,id+' triángulo degenerado en '+m.name)
  if(suelo){
   assert(B.y>0,id+' cara invertida en '+m.name)
   area+=B.y*.5
  }
 }
 g.dispose()
 return area
}
for(let i=-11;i<=11;i++)for(let j=-11;j<=11;j++){
 const id=i+'_'+j,d=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)
 const bordes=[]
 for(const linea of d[4])for(let k=1;k<linea.length;k++){
  const [x,z]=linea[k-1],[a,b]=linea[k],l=Math.hypot(a-x,b-z)
  if(l>0)bordes.push([x,z,(a-x)/l,(b-z)/l,l])
 }
 const franjas=d[8]??[]
 let esperada=0,real=0
 for(const [k,f] of franjas.entries())esperada+=tramo(f,i,j,bordes,id+' #'+k)
 const b=new Batch(new T.Group(),false)
 for(const _ of jardines(b,d,i,j))pausas++
 const objetos=b.finish().children
 assert.equal(objetos.length>0,franjas.length>0,id)
 assert.equal(objetos.some(o=>o.material===mats.follaje),franjas.some(f=>f[5]===1||f[5]===2),id)
 for(const o of objetos)real+=malla(o,id)
 // Incluye el remate. La única desviación admisible es el redondeo de Float32.
 assert(Math.abs(esperada-real)<=esperada*.0005,id+' área proyectada '+real+' frente a '+esperada)
 superficie+=real
 celdas++
 if(franjas.length)conFranjas++
}
assert.equal(celdas,529)
assert(conFranjas>=400&&tipos.every(n=>n>0)&&pausas>0)
console.log({celdas,conFranjas,tramos:tipos.reduce((a,b)=>a+b),tipos,metrosCuadrados:Math.round(superficie),triangulos,pausas})
