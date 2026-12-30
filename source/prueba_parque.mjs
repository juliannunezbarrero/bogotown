import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import {troncosTM} from '../dist/estacionesTM.js'
import {despejarTM} from '../dist/despejeTM.js'
import {murosSector,pasarPorPatio} from '../dist/sedes.js'
import {idEstacion,obstaculosEstacion} from '../dist/estacion69.js'
import {separarLiceo} from '../dist/revision100.js'
import {ajustarSenderosCruces} from '../dist/crucesEspeciales.js'
import {arbolesSinObras,obstaculosObras} from '../dist/obras.js'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {ponerPaseos} from '../dist/paseosPeatonales.js'
import {arbolesFueraDeObra,sustituyePredioMetro,obstaculosMetro} from '../dist/metro.js'
import {asignarNiveles,bordillosEnSuperficie} from '../dist/desniveles.js'
// node source/prueba_parque.mjs
// Verifica el paso a pie y el detalle por distancia sin usar un contexto WebGL.
// Trazado de senderos a partir de OpenStreetMap. Ajuste manual de las dos
// plazoletas y el prado central sobre la ortoimagen SDP / SIGLA / IDECA y
// UAECD 2025, CC BY 4.0 (metadatos y método de proyección en orto/meta.json).
// La disposición de juegos, jardineras y mobiliario bajo las copas se interpreta.
// https://portal.amelica.org/ameli/jatsRepo/395/3951695002/
// https://parque93.com/avance-plan-renaturalizacion-parque-93/
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {carriles} from '../dist/carriles.js'
import {obstaculosEje93} from '../dist/eje93.js'
globalThis.arbolesLibres=arbolesLibres;globalThis.ponerPaseos=ponerPaseos
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
const js=async n=>(await leer(n+'.js')).toString().replace(/\r\n/g,'\n').replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
const {parque,obstaculosParque,ajustarArbolesParque}=new Function('T','mats',
 await js('parque')+';return {parque,obstaculosParque,ajustarArbolesParque}')(T,{parque93:{}})
const ciudad=await js('ciudad')
const inicio=ciudad.indexOf('const metros='),fin=ciudad.indexOf('\n}\n',ciudad.indexOf('function abrir('))+2
const abrir=new Function('asignarNiveles','bordillosEnSuperficie','sustituyePredioMetro','separarLiceo','ajustarSenderosCruces','arbolesSinObras','arbolesFueraDeObra','troncosTM','despejarTM','ajustarArbolesParque',ciudad.slice(inicio,fin)+';return abrir')(asignarNiveles,bordillosEnSuperficie,sustituyePredioMetro,separarLiceo,ajustarSenderosCruces,arbolesSinObras,arbolesFueraDeObra,troncosTM,despejarTM,ajustarArbolesParque)
const vacio=()=>{}
const deps={cierre,tocaSolido,esperaPaso,murosSector,pasarPorPatio,idEstacion,obstaculosEstacion,obstaculosObras,obstaculosMetro,carriles,obstaculosParque,obstaculosEje93,obstaculosTorres:vacio,obstaculosAndino:vacio,
 obstaculosUnilago:vacio,obstaculosNoroccidente:vacio,obstacles:[],walls:[],cars:[],traffic:[]}
const {registrar,bloqueo,retirar}=new Function(...Object.keys(deps),
 await js('espacio')+';return {registrar,bloqueo,retirar}')(...Object.values(deps))
const cargar=async id=>abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)
const d=await cargar('2_0')
for(const id of ['1_0','1_-1','2_-1'])registrar(id,await cargar(id))
registrar('2_0',d)
const puntos=[]
obstaculosParque((x,z)=>puntos.push([x,z]))
for(const [x,z] of puntos)assert.equal(bloqueo(x,z,.24,null,false),1,'obstáculo ausente '+[x,z])
const tramos=[
 [550.62,-221.6,550.62,-149.8],[516.3,-196.4,516.3,-171.6],[532.3,-198,532.3,-170],
 [399,-223.26,527,-222.35],[549.4,-154.2,553.7,-154.2],[549.4,-166.9,553.7,-166.9],
 [549.4,-196.2,554.8,-196.2],[484.8,-234,484.8,-237.35],[394.5,-181.58,410,-181.58],
 [348.28,-158.7,353,-158.7],[348.28,-150.3,353,-150.3],[508.8,-183.7,519,-183.7]
]
let pasos=0
for(const [x,z,X,Z] of tramos){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.15)
 for(let i=0;i<=n;i++){
  const a=x+(X-x)*i/n,b=z+(Z-z)*i/n
  assert.equal(bloqueo(a,b,.28,null,false),0,'paso bloqueado '+[a,b])
  pasos++
 }
}
retirar('2_0')
for(const [x,z] of puntos)assert.equal(bloqueo(x,z,.24,null,false),x<384?0:2,'residuo al retirar '+[x,z])
// La cota local del adoquín ha de enlazar los tramos sin huecos.
let rayos=0,saltoMaximo=0
function pisos(m){
 const r=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,.45)
 const ejes=[tramos[0],[516.5,-192.35,516.2,-174.1],tramos[3],[456.5,-220,456.1,-149],
  [410,-192.74,511,-192.37],[410,-173.84,510,-174.09]]
 for(const [x,z,X,Z] of ejes){
  let anterior
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.4)
  for(let j=0;j<=n;j++){
   r.ray.origin.set(x+(X-x)*j/n,.5,z+(Z-z)*j/n)
   const p=r.intersectObject(m,false)[0]
   assert.ok(p,'falta adoquín en '+r.ray.origin.toArray())
   if(j)saltoMaximo=Math.max(saltoMaximo,Math.abs(p.distance-anterior))
   anterior=p.distance
   rayos++
  }
 }
 assert.ok(saltoMaximo<.053,'desnivel local '+saltoMaximo)
}
// El mismo lote al construir o diferir. Limitar el recuento al detalle nuevo.
const lote=(await js('render')).split('class Batch{')[1].split('\n}\n')[0]
const mats=new Proxy({},{get:(o,k)=>o[k]??=new T.MeshBasicMaterial({name:k})})
const Batch=new Function('T','V','PI','scene','col','mats','return class Batch{'+lote+'\n}')(
 T,(...p)=>new T.Vector3(...p),Math.PI,new T.Scene(),c=>new T.Color(c),mats)
function medir(n,diferir,sector=d){
 const b=new Batch(new T.Group(),false)
 b.subdividir=true
 const gen=parque(b,n,diferir,sector)
 if(gen)for(const _ of gen){}
 const mallas=b.finish().children
 if(sector!==d){
  const caras=mallas.reduce((t,m)=>t+m.geometry.index.count/3,0)
  for(const m of mallas)m.geometry.dispose()
  return caras
 }
 if(n===2&&diferir)pisos(mallas.find(m=>m.material.name==='adoquin93'))
 let triangulos=0
 for(const {geometry:g} of mallas){
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  const p=g.attributes.position,i=g.index.array
  for(let k=0;k<i.length;k+=3)if(p.getZ(i[k])<-156)triangulos++
  g.dispose()
 }
 return triangulos
}
// Los dos modelos de la 93A ya incluyen sus fachadas. Si falla el
// catálogo, el sector original debe conservar ambos frentes.
const {edificios}=JSON.parse(gunzipSync(await leer('edificios/2_0.bin')))
const pesquera=1329717899,esquina=34219099
for(const id of [pesquera,esquina])assert.ok(edificios[id]&&d[1].some(p=>p[0]===id))
for(const n of [1,2]){
 const caras=(...ids)=>{
  const sector=d.slice()
  sector[1]=d[1].filter(p=>!ids.includes(p[0]))
  return medir(n,true,sector)
 }
 const base=caras(),a=caras(pesquera),b=caras(esquina)
 assert.ok(a<base&&b<base)
 assert.equal(caras(pesquera,esquina),a+b-base)
}
const cercano=medir(2,true)
assert.equal(medir(2,false),cercano)
assert.equal(medir(1,false),0)
assert.equal(medir(0,false),0)
assert.ok(cercano>0)
for(const material of Object.values(mats))material.dispose()
console.log({pasos,tramos:tramos.length,obstaculos:puntos.length,cercano,rayos,saltoMm:Math.round(saltoMaximo*1000)})
