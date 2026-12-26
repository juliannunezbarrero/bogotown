import {troncosTM} from '../dist/estacionesTM.js'
import {despejarTM} from '../dist/despejeTM.js'
import {separarLiceo,dibujarLiceo} from '../dist/revision100.js'
import {ajustarSenderosCruces} from '../dist/crucesEspeciales.js'
import {idEstacion,estacion69} from '../dist/estacion69.js'
import {perfilNorte,vestirNorte} from '../dist/fachadasNorte.js'
import {arbolesSinObras} from '../dist/obras.js'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {ponerPaseos} from '../dist/paseosPeatonales.js'
import {arbolesFueraDeObra,sustituyePredioMetro} from '../dist/metro.js'
import {asignarNiveles,bordillosEnSuperficie} from '../dist/desniveles.js'
// node source/prueba_portales.mjs
// Mide la geometría de las entradas genéricas antes de aplicar el MDT.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarRelieve,cargarPagina} from '../dist/relieve.js'
import {aspectoTorre,azoteaTorre} from '../dist/torres.js'
globalThis.arbolesLibres=arbolesLibres;globalThis.ponerPaseos=ponerPaseos
const base=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,base))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
const fuente=(await leer('edificios.js')).toString()
const ciudad=(await leer('ciudad.js')).toString()
const abrir=Function('asignarNiveles','bordillosEnSuperficie','sustituyePredioMetro','separarLiceo','ajustarSenderosCruces','arbolesSinObras','arbolesFueraDeObra','troncosTM','despejarTM','ajustarArbolesParque',ciudad.slice(ciudad.indexOf('const {abs,'),ciudad.indexOf('const enCentro='))+';return abrir')(asignarNiveles,bordillosEnSuperficie,sustituyePredioMetro,separarLiceo,ajustarSenderosCruces,arbolesSinObras,arbolesFueraDeObra,troncosTM,despejarTM,()=>{})
const {perfilCorredor,relieveFrente}=await import('../dist/corredores.js')
const {edificios,aspectoEdificio}=Function('brillo','dibujarLiceo','perfilNorte','vestirNorte','idEstacion','estacion69','perfilCorredor','relieveFrente','T','mats','terreno','pielTorre','noroccidente','aspectoTorre','azoteaTorre',
 fuente.slice(fuente.indexOf('const coberturaGLSL=')).replace(/^export /gm,'')+';return {edificios,aspectoEdificio}')({activo:true},
 dibujarLiceo,perfilNorte,vestirNorte,idEstacion,estacion69,perfilCorredor,relieveFrente,T,{urbano:{}},altura,'',null,aspectoTorre,azoteaTorre)
await cargarRelieve()
const cerca=(a,b)=>Math.abs(a-b)<1e-7
const centro=p=>[(p[0][0]+p[2][0])*.5,(p[0][2]+p[2][2])*.5]
const ancho=p=>Math.hypot(p[0][0]-p[3][0],p[0][2]-p[3][2])
let placas=0,enchapes=0,dobles=0,triangulos=0,predios=0
function portales(predio,nivel,d,suelo,locales=d[6]){
 const [id,pisos,uso]=predio
 const jambas=[],bandas=[],luces=[]
 let placa
 const b={face(m,p,c,uv){
   if(nivel===2)triangulos+=p.length-2
   const modulo=uv?.[1]===-5&&uv[3]===-4, banda=c===0xabaeaa
   const luz=uv?.[1]===-14&&c===0xffe4b2&&cerca(ancho(p),.032)
   if(!modulo&&!banda&&!luz)return
   assert.equal(nivel,2);assert.equal(m,'urbano')
   assert.ok(![1207644048,676873370,1901016592,1479487751].includes(id))
   assert.equal(p.length,4);assert.ok(p.every(v=>v.every(Number.isFinite)))
   assert.ok(ancho(p)>.03&&p[1][1]>p[0][1])
   if(banda)bandas.push(p)
   else if(luz)luces.push(p)
   else if(uv[0]===2)jambas.push(p)
   else if(uv[0]===4){
     assert.ok(uv[4]>=5&&Number.isInteger(uv[4]));enchapes++
   }else{
     assert.equal(uv[0],0);assert.ok(!placa)
     assert.ok(cerca(ancho(p),.114)||cerca(ancho(p),.158))
     placa=p;placas++
   }
 }}
 edificios(b,[predio],nivel,locales,d,suelo)
 assert.equal(jambas.length,placa?2:0)
 assert.equal(luces.length,bandas.length)
 if(placa){
   const [x,z]=centro(placa),[a,h]=centro(jambas[1])
   assert.ok(cerca(Math.hypot(x-a,z-h),.024),'Placa fuera de la jamba '+id)
   assert.ok(ancho(placa)<ancho(jambas[1]))
 }
 if(bandas.length){
   assert.equal(bandas.length,2);assert.ok(placa&&pisos>=5&&uso<=2)
   const [a,b]=centro(bandas[0]),[c,e]=centro(bandas[1])
   assert.ok(cerca(ancho(bandas[0]),ancho(bandas[1])))
   assert.ok(Math.hypot(a-c,b-e)>ancho(bandas[0]))
   const x=(a+c)*.5,z=(b+e)*.5
   assert.ok(x>651&&x<1211&&z> -336&&z<59)
   dobles++
 }
 return bandas.length
}
const sectores=['3_0','4_0','3_-1','4_-1','5_0','2_0','1_0','-4_3']
for(const sector of sectores){
 const [i,j]=sector.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const d=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+sector+'.bin'))),sector)
 const suelo={face(){}}
 for(const p of d[1]){
  if(p[1]>=16||p[0]===704565217)continue
  predios++
  for(const n of [0,1,2])portales(p,n,d,suelo)
 }
}
console.log({sectores:sectores.length,predios,placas,enchapes,dobles,triangulos})
assert.ok(placas>100&&enchapes>200&&dobles>20)

// Al registrar un local real en el mismo frente, desaparece la puerta genérica.
const prueba=[1001,7,1,[[713,-205],[729,-205],[729,-190],[713,-190]],[0]]
assert.equal(portales(prueba,2,undefined,undefined,[]),2)
const antes=placas
assert.equal(portales(prueba,2,undefined,undefined,[[720,-205,0,5]]),0)
assert.equal(placas,antes)

// Las cuadras ladera abajo de la Transversal 2 conservan la misma paleta
// y la codificación del material al alternar entre geometrías del sector.
const cubiertas=new Set()
let edificiosComprobados=0
for(const sector of ['5_6','5_7']){
 const d=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+sector+'.bin'))),sector)
 for(const predio of d[1]){
  const [id,pisos,uso]=predio
  if(pisos>=16||uso===5||id===704565217||predio[3].length<3)continue
  const aspecto=aspectoEdificio(id,uso,pisos)
  const pintar=nivel=>{
   const muros=new Set(),techos=new Set()
   edificios({face(m,p,c,uv){
    if(m!=='urbano'||!uv)return
    if(uv[1]>=0&&c?.isColor)muros.add(c.getHex())
    if(uv[1]===-2&&p.every(a=>a[1]===p[0][1]))techos.add(c)
   }},[predio],nivel)
   return {muros,techos}
  }
  const ficha=perfilNorte(id)
  const tono=ficha?new T.Color(ficha.color).multiplyScalar(ficha.intensidad):aspecto.color
  for(const nivel of [0,1,2]){
   const {muros,techos}=pintar(nivel)
   assert.ok(muros.has(tono.getHex()),'El muro conserva su tono de base')
   assert.deepEqual([...techos],[aspecto.azotea],'La cubierta conserva su tono')
  }
  cubiertas.add(aspecto.azotea)
  edificiosComprobados++
 }
}
assert.ok(edificiosComprobados>50&&cubiertas.size>=12)
assert.equal(aspectoEdificio(1399195166,1,21).color.getHex(),0xb58065)
assert.equal(aspectoEdificio(1300921932,2,21).azotea,azoteaTorre)
console.log({edificiosComprobados,tonosCubiertas:cubiertas.size})
