import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {estacion72,estacionesMetro,largoMetro,ejeCompletoMetro,puntoMetro,cotaMetro,sectoresMetro,datosSectorMetro,obstaculosMetro,dibujarMetro,arbolesFueraDeObra,sustituyePredioMetro,puenteNQSMetro} from '../dist/metro.js'
import {ejeMetro,accesosMetro,crucesPlanoMetro} from '../dist/metroDatos.js'
import {invasionTM} from '../dist/carrilTM.js'
import {excavado,pasoDeRuta} from '../dist/desniveles.js'
import {enMapa,interiorMapa} from '../dist/cobertura.js'
import {sectorUrbano} from '../dist/urbana.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {preparar} from './prueba_carga.mjs'

const local=new URL('../dist/',import.meta.url)
const leer=n=>readFile(new URL(n,local))
const cerca=(a,b,t=.01)=>Math.abs(a-b)<t
const clave=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const largoNorte=ejeMetro.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-ejeMetro[i][0],p[1]-ejeMetro[i][1]),0)
const corte=largoMetro-largoNorte
assert.ok(cerca(largoMetro,23853.23))
assert.deepEqual(ejeCompletoMetro[0],[-12396.95,10073.09])
assert.deepEqual(ejeCompletoMetro.at(-1),[-270.23,1358.323])
assert.ok(Math.hypot(ejeMetro[0][0]-puntoMetro(corte).x,ejeMetro[0][1]-puntoMetro(corte).z)<.01)
assert.equal(accesosMetro.length,2)
assert.deepEqual(estacionesMetro.map(x=>x.numero),Array.from({length:16},(_,i)=>i+1))
assert.ok(cerca(estacion72[1]-estacion72[0],150,.1))
assert.equal(datosSectorMetro('0_0'),undefined)
const [vanos,pilas,lotes,andenes]=['vanos','pilas','lotes','andenes'].map(k=>sectoresMetro.flatMap(id=>datosSectorMetro(id)[k]))
vanos.sort((a,b)=>a.inicio-b.inicio)
assert.equal(vanos[0].inicio,0)
assert.equal(vanos.at(-1).fin,largoMetro)
for(let i=1;i<vanos.length;i++)assert.ok(cerca(vanos[i].inicio,vanos[i-1].fin,1e-7))
const largo=(a)=>a.reduce((s,{inicio,fin})=>s+fin-inicio,0)
assert.ok(cerca(largo(vanos.filter(v=>v.estado==='puente')),159))
const viaducto=largo(vanos.filter(v=>['puente','tablero'].includes(v.estado)))
assert.ok(viaducto>20450&&viaducto<21200)
const riel=largo(vanos.filter(v=>v.via))
assert.ok(riel>12500&&riel<12700)
assert.ok(vanos.some(v=>v.estado==='dovelas'))
assert.ok(vanos.some(v=>v.estado==='pilas'))
assert.equal(lotes.length,35)
assert.deepEqual(lotes.filter(l=>l.numero===13).map(l=>l.i).sort((a,b)=>a-b),[35,36])
for(const {numero,i,ring} of lotes){
 let dobleArea=0
 for(let j=0;j<ring.length;j++){
  const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length]
  assert.ok(Math.hypot(u-x,v-z)>0,'lado vacío en acceso '+numero+'/'+i)
  dobleArea+=x*v-u*z
 }
 assert.ok(Math.abs(dobleArea)>=2,'huella menor de 1 m² en acceso '+numero+'/'+i)
}
assert.equal(lotes.filter(l=>l.numero===9).length,3)
for(const e of estacionesMetro){
 const a=andenes.filter(v=>v.numero===e.numero).sort((a,b)=>a.desde-b.desde)
 assert.equal(a[0].desde,e.inicio)
 assert.equal(a.at(-1).hasta,e.fin)
 for(let i=1;i<a.length;i++)assert.equal(a[i].desde,a[i-1].hasta)
 const pose=puntoMetro((e.inicio+e.fin)*.5-35,-27)
 assert.ok(interiorMapa(pose.x,pose.z),e.nombre)
}
// Las pilas que caían dentro de un andén de TransMilenio pasan al pasillo entre vagones.
assert.ok(pilas.length>=750&&pilas.length<=800)
for(const {x,z,s} of pilas){
 assert.equal(invasionTM(x,z,1.32),false)
 assert.equal(excavado(x,z),false)
 if(!puenteNQSMetro.includes(s))assert.ok(crucesPlanoMetro.every(([a,r])=>Math.abs(a-s)>=r+1.32))
}
for(let s=0;s<=largoMetro;s+=5){
 const p=puntoMetro(s)
 assert.ok(enMapa(p.x,p.z),`sin ciudad disponible a ${s} m del patio`)
}
const dentro=(x,z,r)=>r.reduce((valor,[a,b],i)=>{
 const [c,d]=r.at(i-1)
 return ((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)?!valor:valor
},false)
const predios=new Map()
await Promise.all(sectoresMetro.map(async id=>{
 const [i,j]=id.split('_').map(Number)
 const carpeta=sectorUrbano(i,j)?'urbana/':Math.max(Math.abs(i),Math.abs(j))>11?'norte/':''
 const d=JSON.parse(gunzipSync(await leer('ciudad/'+carpeta+id+'.bin')))
 predios.set(id,d[1].filter(([osm])=>!sustituyePredioMetro(osm)))
}))
for(const id of sectoresMetro){
 const d=datosSectorMetro(id),solidos=[]
 obstaculosMetro(id,r=>solidos.push(r))
 assert.equal(solidos.length,d.pilas.length+d.frentes.length+d.lotes.length)
 assert.ok(solidos.every(r=>r.flat().every(Number.isFinite)))
 for(const {x,z} of d.pilas)for(const [osm,,,r] of predios.get(clave(x,z))){
  assert.equal(dentro(x*10,z*10,r),false,`pila en la huella OSM ${osm}`)
 }
}
const p=puntoMetro(corte+270)
assert.equal(arbolesFueraDeObra('0_10',[[p.x,p.z,4],[-200,2600,4]]).length,1)

const fetchAnterior=globalThis.fetch
globalThis.fetch=async nombre=>new Response(await leer(nombre))
await cargarRelieve()
await Promise.all(sectoresMetro.map(id=>{
 const [i,j]=id.split('_').map(Number)
 return cargarPagina(i*256,j*256-115)
}))
const patio=puntoMetro(0)
assert.ok(cerca(cotaMetro(0,altura)-altura(patio.x,patio.z),.18))
const cruce72=puntoMetro(corte+586)
assert.ok(cotaMetro(corte+586,altura)-altura(cruce72.x,cruce72.z)-2.04>9.5,'gálibo de la Caracas')
assert.ok(pasoDeRuta(cruce72.x,cruce72.z,Math.PI*.5)<-5,'paso inferior de la 72')
let total=0,maximo=0
for(const id of sectoresMetro){
 // Un sector que sólo tiene vanos sin tablero todavía no dibuja nada.
 const {vanos:v,pilas:q,lotes:l,frentes:f,andenes:a,lanzadoras:g}=datosSectorMetro(id)
 if(v.every(x=>x.estado==='pilas')&&!q.length&&!l.length&&!f.length&&!a.length&&!g.length)continue
 const num=[]
 for(const n of [0,1,2]){
  let caras=0
  const pasos=dibujarMetro({face(_m,p){
   assert.ok(p.length===4)
   assert.ok(p.flat().every(Number.isFinite))
   caras++
  }},id,n,altura)
  for(const _ of pasos){}
  assert.ok(caras>0&&caras<10000,id)
  num.push(caras)
 }
 assert.ok(num[2]>=num[1]&&num[1]>=num[0],id)
 total+=num[2]
 maximo=Math.max(maximo,num[2])
}
globalThis.fetch=fetchAnterior
const {construirSector,limpiar}=await preparar(false)
try{
 for(const id of ['-48_40','-41_39','-37_42','-7_43','-5_42','3_39','4_35','0_9','-1_6']){
  const g=await construirSector(id,2)
  assert.ok(g.children.length)
  assert.ok(g.children.every(o=>o.geometry.boundingSphere?.radius>0),id)
 }
}finally{await limpiar()}
console.log({trazadoM:Math.round(largoMetro),viaductoM:Math.round(viaducto),rielM:Math.round(riel),
 sectores:sectoresMetro.length,estaciones:estacionesMetro.length,lotes:lotes.length,
 soportes:pilas.length,vanos:vanos.length,carasCerca:total,maximo})
