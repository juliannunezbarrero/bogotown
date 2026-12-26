import * as moduloCanchas from '../dist/canchas.js'
import * as moduloDesniveles from '../dist/desniveles.js'
globalThis.moduloCanchas=moduloCanchas
globalThis.moduloDesniveles=moduloDesniveles
globalThis.moduloCruces=await import('../dist/crucesZonas.js')
globalThis.moduloCorredores=await import('../dist/corredores.js');globalThis.moduloCauces=await import('../dist/cauces.js')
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
import {arbolesSinObras} from '../dist/obras.js'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {ponerPaseos} from '../dist/paseosPeatonales.js'
import {arbolesFueraDeObra,sustituyePredioMetro} from '../dist/metro.js'
import {asignarNiveles,bordillosEnSuperficie} from '../dist/desniveles.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {hundido,hueco94,offset94,permite94} from '../dist/hundido.js'
import {anden94,apoyoPeaton94,crucesQA94,enCebra94,pasosCalle94,recortarCruce94,sustituyeCruce94,vadosCalle94} from '../dist/cruces94.js'
globalThis.arbolesLibres=arbolesLibres;globalThis.ponerPaseos=ponerPaseos

const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,dist)))
globalThis.requestAnimationFrame=setImmediate
await Promise.all([cargarPagina(-768,-115),cargarPagina(0,-115),cargarPagina(-768,-883),cargarPagina(0,-883)])
const escena=new T.Scene()
const infraestructura=hundido(T,escena,altura)
await infraestructura.preparar(-420,-280)
const [grupo]=escena.children
const malla=nombre=>grupo.children.find(m=>m.name===nombre)
const rayo=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
function cotas(x,z,...mallas){
 rayo.ray.origin.set(x,altura(x,z)+15,z)
 return rayo.intersectObjects(mallas).map(h=>h.point.y-altura(x,z))
}
for(const nombre of ['anden94','cantoPeaton94','vado94','refugio94','tactil94','relieveTactil94','cebra94','pavimentoCruce94']){
 assert.ok(malla(nombre),nombre)
 assert.ok(malla(nombre).geometry.attributes.position.array.every(Number.isFinite),nombre)
}

const paso=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
let tramos=0
for(const {nombre,calzadas} of pasosCalle94){
 let anterior=.324
 const a=calzadas[0][0],b=calzadas.at(-1)[1],L=Math.hypot(b[0]-a[0],b[1]-a[1])
 const n=Math.ceil((L+4.4)/.05)
 for(let i=0;i<=n;i++){
  const p=paso(a,b,(-2.2+(L+4.4)*i/n)/L)
  const siguiente=apoyoPeaton94(...p)
  assert.ok(siguiente>=.185&&siguiente<=.324,`${nombre} sin apoyo en ${p}`)
  assert.ok(Math.abs(siguiente-anterior)<.026,`${nombre} tiene un desnivel de ${siguiente-anterior} en ${p}`)
  anterior=siguiente
  if(i%8||siguiente<.19||siguiente===.324)continue
  const cielo=cotas(...p,malla('vado94'),malla('refugio94'))
  assert.ok(cielo.some(h=>Math.abs(h-siguiente)<.025),`${nombre} tiene apoyo sin losa en ${p}: ${cielo}`)
 }
 for(const [a,b,pintado] of calzadas){
  const [x,z]=paso(a,b,.50)
  assert.equal(enCebra94(x,z),pintado,nombre)
  let rayos=0
  for(let i=0;i<26;i++){
   const p=paso(a,b,(i+.31)/26)
   const alturas=cotas(...p,malla('cebra94'))
   rayos+=alturas.length
   assert.ok(alturas.every(h=>h>.199&&h<.229),`${nombre}: escalón en la demarcación`)
  }
  assert.equal(rayos>6,pintado,nombre)
  assert.equal(hueco94(x,z),false,`${nombre} invade el pavimento descendente`)
  tramos++
 }
}
const [[inicioVado,finVado]]=vadosCalle94(-250,-341.5,1,0,8)
assert.ok(inicioVado>1.24&&inicioVado<1.30&&finVado>4.4&&finVado<4.5)

// El eje de la plaza mantiene su cota aunque por debajo pasen tres calzadas.
const superior=[[-364.14,-285.65],[-358.56,-296.72],[-354.13,-304.94],[-348.76,-313.65],
 [-341.14,-324.93],[-335.75,-334.72],[-323.53,-353.55]]
let sobreRamales=0
for(let i=1;i<superior.length;i++)for(let j=0;j<30;j++){
 const p=paso(superior[i-1],superior[i],j/30)
 assert.ok(anden94(...p)&&apoyoPeaton94(...p)===.324,`Interrupción en el andén de la plaza: ${p}`)
 assert.ok(cotas(...p,malla('anden94')).some(h=>Math.abs(h-.324)<.023),`Falta losa en ${p}`)
 const inferior=offset94(...p,0,-5.8)
 if(inferior>=-2.7)continue
 assert.ok(!permite94(...p,0,0),`El tráfico no debe poder entrar al andén desde arriba: ${p}`)
 assert.ok(cotas(...p,malla('asfalto'),malla('cuneta')).some(h=>Math.abs(h-inferior-.185)<.12),`Falta calzada bajo ${p}`)
 sobreRamales++
}
assert.ok(sobreRamales>20)
for(const [nombre,[x,z]] of Object.entries(crucesQA94))assert.ok(apoyoPeaton94(x,z)>0,nombre)
const falsos=[]
const [ciudad,render]=await Promise.all(['ciudad.js','render.js'].map(async n=>(await readFile(new URL(n,dist),'utf8'))))
function parte(fuente,a,b){
 const i=fuente.indexOf(a),j=fuente.indexOf(b,i)
 assert.ok(i>=0&&j>i,a)
 return fuente.slice(i,j)
}
const material=new T.MeshBasicMaterial()
const Batch=Function('T','V','col','scene','mats',parte(render,'export class Batch','export function lighting').replace('export class','return class'))(
 T,(...p)=>new T.Vector3(...p),c=>new T.Color(c),null,new Proxy({},{get:()=>material}))
const {abrir,suelo,asentarSector}=Function('numeroCarriles','interiorAutonorte','andenesExteriores','coberturaSuelo','sectorUrbano','ejesAnden','acabadoAnden','sendaCaracas','ejeMetro','T','altura','asignarNiveles','bordillosEnSuperficie','sustituyePredioMetro','separarLiceo','ajustarSenderosCruces','arbolesSinObras','arbolesFueraDeObra','troncosTM','despejarTM','ajustarArbolesParque','mats','redAgua',
 'const {canchaDe,deFutbol,pintarCanchas,pisoCancha}=globalThis.moduloCanchas;const {excavado}=globalThis.moduloDesniveles;const {cauces,quebradas,fajaDePasto,senderoARas}=globalThis.moduloCruces,{bordeSeco}=globalThis.moduloCauces,{rematesPeatonales,anotarRemates,enfrentados}=globalThis.moduloCorredores;const sectorRural=()=>false\n'+parte(ciudad,'const {abs,','// Terminar fuera de la escena.')+';return {abrir,suelo,asentarSector}')(numeroCarriles,interiorAutonorte,andenesExteriores,coberturaSuelo,sectorUrbano,ejesAnden,acabadoAnden,sendaCaracas,ejeMetro,T,altura,asignarNiveles,bordillosEnSuperficie,sustituyePredioMetro,separarLiceo,ajustarSenderosCruces,arbolesSinObras,arbolesFueraDeObra,troncosTM,despejarTM,()=>{},{corriente:true,estanque:true},redAgua)
const terreno=[]
for(const id of ['-2_-1','-1_-1','-1_-2']){
 const [i,j]=id.split('_').map(Number)
 const tile=abrir(JSON.parse(gunzipSync(await readFile(new URL(`ciudad/${id}.bin`,dist)))),id)
 for(const [x,z] of tile[7])if(sustituyeCruce94(x,z))falsos.push([x,z])
 tile[7]=tile[7].filter(([x,z])=>!sustituyeCruce94(x,z))
 const lote=new Batch(new T.Group(),false)
 suelo(lote,i,j,tile,2,{enCebra94,recortarCruce94,vadosCalle94})
 for(const m of lote.finish().children){
  for(const _ of asentarSector(m.geometry,false)){}
  terreno.push(m)
 }
}
assert.deepEqual(falsos,[[-463.2,-284.7],[-373.4,-295.7]])
assert.equal(apoyoPeaton94(-418,-280),undefined,'El centro de la glorieta queda fuera de los andenes')
for(const {nombre,calzadas} of pasosCalle94){
 const a=calzadas[0][0],b=calzadas.at(-1)[1],L=Math.hypot(b[0]-a[0],b[1]-a[1])
 const n=Math.ceil((L+4.4)/.34)
 for(let i=0;i<=n;i++){
  const p=paso(a,b,(-2.2+(L+4.4)*i/n)/L),res=cotas(...p,...grupo.children,...terreno)
  const piso=res.find(h=>h<.55),apoyo=apoyoPeaton94(...p)
  assert.ok(Math.abs(piso-apoyo)<.044,`${nombre}: suelo visible ${piso} y apoyo ${apoyo} en ${p}`)
 }
}
console.log(`${tramos} calzadas con continuidad peatonal y ${sobreRamales} muestras simultáneas de andén superior y asfalto inferior`)
