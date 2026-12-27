// Cargar los archivos de distribución y recorrer los tres niveles con Three.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setTimeout as esperar} from 'node:timers/promises'
import {prueba} from './escena_autos.mjs'
import {plan} from '../dist/planificador.js'
import * as T from '../dist/three.module.min.js'
import {prepararAutos,autoReal,autoListo,dosTonos} from '../dist/autosReales.js'
import {conInterior} from '../dist/interiorAuto.js'

const indice=JSON.parse(readFileSync(new URL('../dist/autos/indice.json',import.meta.url)))
// Las motos y bicicletas comparten el índice pero no son carros del tráfico.
const modelos=Object.keys(indice).filter(k=>indice[k].ruedas!==2)
const peticiones=new Map(),leer=globalThis.fetch
let pendientes=0,maximo=0
globalThis.fetch=async url=>{
 peticiones.set(url,(peticiones.get(url)??0)+1)
 maximo=Math.max(maximo,++pendientes)
 try{return await leer(url)}finally{pendientes--}
}
await prepararAutos()
const camera=new T.PerspectiveCamera(71,1.6,.1,2000)
camera.position.set(0,2,0)
const {cars,traffic,ampliar,mostrarAutos,ubicarAuto,perfilesCarro,scene,basePatrulla,distintivosPatrulla,revestirAuto}=prueba(false,camera,{env:new T.CubeTexture(),sonda:{value:{}}})
const locales=['sparkgt','stepway','aveofamily']
assert.deepEqual(perfilesCarro.map(q=>q[6]).sort(),[...modelos,...locales].sort())
for(const clave of locales)for(const lista of [cars,traffic]){
 const q=lista.find(q=>q.claveLocal===clave)
 assert.ok(q?.contorno&&q.semiancho>.65&&q.semiancho<1.1&&q.semilargo>1.5&&q.semilargo<2.5,clave)
}
assert.equal(peticiones.size,3)
maximo=0
assert.equal(traffic.length,47)
assert.equal(traffic.filter(q=>q.real==='ambulancia'&&q.inactivo&&!q.obj.visible).length,3)
assert.equal(traffic.filter(q=>q.taxi).length,6)
assert.deepEqual(traffic.filter(q=>q.especial).map(q=>q.real).sort(),['h1','h1','sprinter','sprinter'])
assert.ok(traffic.every(q=>(q.real||locales.includes(q.claveLocal))&&(!q.taxi||['picanto3','grandi10'].includes(q.real)&&!q.especial)))
assert.deepEqual([...new Set(traffic.filter(q=>q.taxi).map(q=>q.real))].sort(),['grandi10','picanto3'])
const pool=ampliar(140),privados=perfilesCarro.filter(p=>!['h1','sprinter'].includes(p[6]))
const longitud=privados.reduce((n,p)=>n+p[7],0)
for(const p of privados)assert.equal(pool.slice(0,longitud).filter(q=>q.real===p[6]).length,p[7])
for(const q of [...cars,...traffic])q.obj.visible=false
const taxi=traffic.find(q=>q.taxi),van=traffic.find(q=>q.real==='sprinter')
assert.ok(van.semilargo>3.4&&taxi.semilargo<2)
const p={x:0,z:0}
taxi.obj.visible=true
ubicarAuto(taxi,0,-164,0);mostrarAutos(p,.016)
assert.ok(peticiones.has('autos/cerca/picanto3.bin'))
assert.ok(!taxi.cerca&&!taxi.detalles)
ubicarAuto(taxi,0,-85,0);mostrarAutos(p,.016)
// Los modelos reales van en un lote por pieza (carrocería, bajos y vidrio)
// para todos los modelos; la sombra de contacto, en sus instancias.
const lotes=()=>scene.children.filter(o=>(o.isInstancedMesh||o.isBatchedMesh)&&o.visible)
assert.equal(lotes().length,4)
assert.equal(lotes().filter(o=>o.isBatchedMesh).length,3)
// Una malla ordinaria y su lote tienen el mismo acabado pero conservan
// estados de programa distintos. La sombra reutiliza incluso el mapa.
for(const [i,pieza] of [taxi.lejos[1],taxi.lejos[2],taxi.sombra].entries()){
 const lote=pieza===taxi.sombra?lotes().find(o=>o.geometry===pieza.geometry):lotes().filter(o=>o.isBatchedMesh)[i+1]
 assert.ok(lote)
 assert.notEqual(lote.material,pieza.material)
 assert.equal(lote.material.customProgramCacheKey(),pieza.material.customProgramCacheKey())
 assert.equal(lote.material.map,pieza.material.map)
 assert.equal(lote.material.envMap,pieza.material.envMap)
 assert.equal(lote.receiveShadow,pieza!==taxi.sombra)
}
camera.rotation.y=Math.PI;mostrarAutos(p,.016)
assert.equal(lotes().length,0)
camera.rotation.y=0
ubicarAuto(taxi,0,-46,0);mostrarAutos(p,.016)
assert.ok(peticiones.has('autos/cerca/picanto3.bin'))
assert.ok(!taxi.cerca&&taxi.lejos.every(m=>m.visible))
// La descarga del estacionado cercano debe tomar la segunda plaza libre
// aun cuando se recorra primero el tráfico lejano.
const estacionado=cars.find(q=>q.real!==taxi.real&&q.real!==van.real)
van.obj.visible=estacionado.obj.visible=true
ubicarAuto(van,0,-128,0);ubicarAuto(estacionado,0,-8,0)
mostrarAutos(p,.016)
assert.ok(peticiones.has('autos/cerca/'+estacionado.real+'.bin'))
assert.ok(!peticiones.has('autos/cerca/'+van.real+'.bin'))
van.obj.visible=estacionado.obj.visible=false
for(const k of modelos)autoListo(k)
for(let n=0;n<500&&!modelos.every(k=>autoListo(k));n++)await esperar(10)
assert.ok(modelos.every(k=>autoListo(k)))
assert.equal(maximo,2)
assert.equal(peticiones.size,modelos.length+3)
for(const n of peticiones.values())assert.equal(n,1)
let maxTris=0
for(const k of modelos){
 for(const cerca of [false,true]){
  const m=autoReal(k,cerca)
  let tris=0
  for(const g of Object.values(m.partes)){
   const nv=g.attributes.position.count
   assert.ok(nv&&g.index.array.every(i=>i<nv))
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
   tris+=g.index.count/3
  }
  if(cerca)maxTris=Math.max(tris,maxTris)
  // Los que venían huecos suman sillas y tablero (interiorAuto.js), sólo de cerca.
  assert.ok(tris<=indice[k].tris[cerca?0:1]+224+(cerca&&conInterior(k)?400:0))
 }
}
// El intermunicipal no se reparte: sólo aparece vistiendo un carro de la reserva.
assert.ok(revestirAuto(pool.at(-1),'intermunicipal',dosTonos(0xf0f0ec,0x2458a6),'SXT 318'))
assert.ok(pool.at(-1).bus.destino&&pool.at(-1).semilargo>6.3)
const todos=[...new Map([...pool,...traffic,taxi].filter(q=>q.real).map(q=>[q.real,q])).values()]
assert.equal(todos.length,modelos.length)
for(const q of todos){
 q.obj.visible=true
 ubicarAuto(q,0,-9,0)
}
for(let i=1;i<=todos.length;i++){
 mostrarAutos(p,.016)
 assert.equal(todos.filter(q=>q.cerca).length,i)
}
for(const q of todos){
 assert.ok(q.detalles.every(m=>m.material&&m.receiveShadow))
 assert.ok(q.sombra.visible&&q.persona)
 assert.ok(q.pintura.userData.espejo)
 const shader={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
 q.pintura.onBeforeCompile(shader)
 assert.match(shader.fragmentShader,/#define BARNIZ_AUTO/)
 const barniz=shader.fragmentShader.split('#ifdef BARNIZ_AUTO').at(-1).split('#else')[0]
 assert.match(barniz,/\breflectivity\b/,'La chapa debe respetar la intensidad de cada material')
 assert.ok(q.pintura.reflectivity>0&&q.pintura.reflectivity<=.03)
 assert.ok(q.detalles.find(m=>m.name==='luna').material.userData.espejo)
 assert.ok(q.detalles.find(m=>m.name==='rin'))
 assert.ok(q.detalles.find(m=>m.name==='faro'))
}
assert.ok(taxi.detalles.find(m=>m.name==='placa').geometry.index.count>12)
// Lo que cada servicio lleva pintado va medido en el índice y en la malla de
// la placa: ni rayos durante la partida ni llamadas de dibujo adicionales.
for(const k of ['picanto3','grandi10'])assert.equal(indice[k].tinta.length,2,k+' recuadro y leyenda')
for(const k of ['h1','sprinter'])assert.equal(indice[k].tinta.length,1,k+' letrero')
const especial=todos.find(q=>q.real==='sprinter')
assert.ok(especial.especial)
for(const q of [taxi,especial]){
 const placa=q.detalles.find(m=>m.name==='placa')
 assert.ok(placa.material.alphaTest>0&&placa.geometry.attributes.uv.array.every(v=>v>=0&&v<=1))
 assert.equal(q.detalles.filter(m=>m.name==='placa').length,1)
}
assert.ok(especial.detalles.find(m=>m.name==='placa').geometry.index.count>12)
// La ambulancia trae balizas de los dos tipos y un solo reloj las alterna, sin otra pieza ni otro material.
const ambulancia=todos.find(q=>q.real==='ambulancia'),luces=ambulancia.detalles.find(m=>m.name==='faro')
const tipos=new Set(luces.geometry.attributes.uv.array.filter((_,i)=>i%2===0).map(Math.round))
assert.ok(tipos.has(4)&&tipos.has(5))
const programa={uniforms:{},fragmentShader:'#include <opaque_fragment>'}
luces.material.onBeforeCompile(programa)
const vistos=new Set()
for(let i=0;i<60;i++){mostrarAutos(p,.016);vistos.add(programa.uniforms.baliza.value)}
assert.deepEqual([...vistos].sort((a,b)=>a-b),[-1,0,1])
// Van apagadas sin nadie al volante; la que se maneja las prende con la sirena y la del tráfico, siempre.
// De noche, y sólo prendidas, alumbran la calle con dos manchas que se reparten entre todas.
{
 const prendidas=q=>q.urgencia.value,manchas=e=>e.scene.children.filter(m=>m.name==='luz de balizas'),yo=p.seat,enTrafico=traffic.includes(ambulancia)
 if(enTrafico)traffic.splice(traffic.indexOf(ambulancia),1)
 cars.push(ambulancia)
 mostrarAutos(p,.016);assert.equal(prendidas(ambulancia),0,'parqueada')
 p.seat=ambulancia;mostrarAutos(p,.016);assert.equal(prendidas(ambulancia),0,'sin sirena')
 ambulancia.sirena=true;mostrarAutos(p,.016);assert.equal(prendidas(ambulancia),1,'con sirena')
 assert.equal(manchas({scene}).length,0,'de día no hay mancha')
 ambulancia.sirena=false;p.seat=yo;cars.pop()
 if(enTrafico){traffic.push(ambulancia);mostrarAutos(p,.016);assert.equal(prendidas(ambulancia),0,'sin emergencia');ambulancia.emergencia=true;mostrarAutos(p,.016);assert.equal(prendidas(ambulancia),1,'en emergencia');ambulancia.emergencia=false}
 const noche=prueba(false,camera,{env:new T.CubeTexture(),sonda:{value:{}},hour:1}),a=noche.traffic.find(q=>q.real==='ambulancia');a.emergencia=true
 for(const q of [...noche.traffic,...noche.cars])q.obj.visible=q===a
 const lado=new Set(),reloj=new Map(),programaNoche={uniforms:{},fragmentShader:'#include <opaque_fragment>'};a.obj.visible=true;noche.ubicarAuto(a,0,-9,0)
 for(let i=0;i<70;i++){
  noche.mostrarAutos({x:0,z:0,a:0,seat:null},.016)
  const m=manchas(noche);if(!m.length)continue
  if(!programaNoche.uniforms.baliza)a.detalles.find(m=>m.name==='faro').material.onBeforeCompile(programaNoche)
  assert.equal(m.length,2);assert.equal(m.filter(o=>o.visible).length,1)
  assert.ok(m[0].material.color.r>14&&m[0].material.color.r<26,'la mancha no se apaga ni encandila')
  const x=m[0].position.x;lado.add(Math.sign(Math.round(x)))
  if(Math.abs(x)>1.9)reloj.set(Math.sign(x),programaNoche.uniforms.baliza.value||reloj.get(Math.sign(x)))
 }
 assert.ok(lado.has(1)&&lado.has(-1))
 assert.ok(reloj.get(-1)===1&&reloj.get(1)===-1,'la mancha va del lado de la baliza prendida')
 a.tomado=true;noche.mostrarAutos({x:0,z:0,a:0,seat:null},.016)
 assert.ok(manchas(noche).every(o=>!o.visible),'al dejarla se apaga')
}
assert.ok(todos.filter(q=>q!==ambulancia).every(q=>q.detalles.find(m=>m.name==='faro').geometry.attributes.uv.array.every((v,i)=>i%2||v<3.6)))
// Las patrullas se turnan entre los modelos de la Policía, con franja,
// letrero y baliza apoyada en el techo de cada malla.
const patrullas=['duster1','frontier','logan2','trafic'].map(k=>{
 const q=basePatrulla(),d=distintivosPatrulla(q)
 assert.equal(q.real,k)
 assert.ok(d.franja.index.count>=96&&d.franja.index.count<=6*2*4*28)
 assert.ok(d.letrero.attributes.uv&&d.tinta.alphaTest>0)
 assert.ok(d.techo[0]>1.3&&d.techo[0]<=indice[k].caja[1][1])
 return q.real
})
assert.equal(new Set(patrullas).size,4)
assert.equal(basePatrulla().real,'duster1')
console.log({modelos:modelos.length,maxTris,peticiones:peticiones.size,maximo,taxis:6,especiales:4})

// La distancia manda aunque el orden de creación sea el contrario. Cuando
// el modelo pasa del lote a piezas individuales nunca quedan ambos activos.
for(const mobile of [false,true]){
 const escena=prueba(mobile,camera),{traffic,cars,ubicarAuto,mostrarAutos}=escena
 for(const q of [...traffic,...cars])q.obj.visible=false
 const [adelante,atras]=traffic,estacionado=cars[1],radio=mobile?64:90
 const p={x:0,z:0,a:0,v:28,seat:cars[0]}
 const colocar=(q,d)=>{ubicarAuto(q,0,-d,d<0?0:Math.PI);q.obj.visible=true;q.marcha=14}
 colocar(adelante,radio+24)
 colocar(atras,-(radio-5))
 colocar(estacionado,11)
 assert.equal(mostrarAutos(p,.016),1)
 assert.ok(estacionado.cerca&&!estacionado.persona.visible)
 assert.ok(!adelante.detalles&&adelante.visibleLote)
 assert.ok(!atras.cerca)
 plan.empezar(100)
 try{
  plan.gastar(plan.objetivo)
  colocar(estacionado,mobile?29:40)
  assert.equal(mostrarAutos(p,.016),0)
  assert.ok(estacionado.cerca,'sin parpadeo al pasar del radio base al frontal')
  assert.ok(!adelante.detalles&&!atras.detalles)
  colocar(adelante,radio-3)
  assert.equal(mostrarAutos(p,.016),1)
 }finally{plan.terminar()}
 assert.ok(adelante.cerca&&adelante.persona.visible)
 assert.ok(!adelante.visibleLote&&!adelante.lejos.some(o=>o.visible))
 colocar(adelante,radio+3)
 mostrarAutos(p,.016)
 assert.ok(adelante.cerca)
 colocar(adelante,radio+8)
 mostrarAutos(p,.016)
 assert.ok(!adelante.cerca&&adelante.visibleLote&&!adelante.detalles.some(o=>o.visible))
 colocar(adelante,radio-3)
 mostrarAutos(p,.016)
 assert.ok(adelante.cerca&&!adelante.visibleLote)
 camera.rotation.y=p.a=Math.PI
 mostrarAutos(p,.016)
 assert.ok(!adelante.cerca&&!adelante.visibleLote&&atras.cerca&&atras.persona.visible)
 camera.rotation.y=p.a=0
 const [primero,propio]=cars.slice(2)
 colocar(primero,4);colocar(propio,7)
 assert.equal(mostrarAutos({...p,seat:propio},.016),1)
 assert.ok(propio.cerca&&propio.persona.visible&&!primero.detalles)

 // Con presión sostenida se aplaza la entrada, pero nunca se retira
 // un modelo que sigue a la vista. Al recuperar margen vuelve el alcance.
 const normal=Object.getOwnPropertyDescriptor(plan,'fijo')
 let carga=plan.objetivo+1
 Object.defineProperty(plan,'fijo',{get:()=>carga,configurable:true})
 plan.empezar(120)
 try{
  colocar(adelante,radio-2)
  mostrarAutos(p,.016)
  assert.ok(adelante.cerca)
  for(let i=0;i<30;i++)mostrarAutos(p,.016)
  assert.ok(adelante.cerca)
  colocar(adelante,radio+12)
  mostrarAutos(p,.016)
  colocar(adelante,radio-2)
  mostrarAutos(p,.016)
  assert.ok(!adelante.cerca&&adelante.visibleLote)
  colocar(adelante,mobile?47:61)
  mostrarAutos(p,.016)
  assert.ok(adelante.cerca)
  colocar(adelante,radio+12)
  mostrarAutos(p,.016)
  carga=0
  colocar(adelante,radio-2)
  for(let i=0;i<50;i++)mostrarAutos(p,.016)
  assert.ok(adelante.cerca)
 }finally{
  Object.defineProperty(plan,'fijo',normal)
  plan.terminar()
 }
}

// Los recorridos ahora se verifican con las cajas de choque de cada malla,
// incluida la diferencia de voladizo entre el extremo frontal y el trasero.
const fisica=readFileSync(new URL('../dist/choques.js',import.meta.url),'utf8')
const contacto=new Function('cars','traffic',fisica.slice(fisica.indexOf('const {sin'),fisica.indexOf('function probar('))+';return contacto')(cars,traffic)
const ruta=prueba(false),lista=[...ruta.traffic,...ruta.cars]
const choques=new Set()
for(let i=0;i<16000;i++){
 ruta.moveTraffic(.015,{x:5.45,z:-140.25},i%2===0)
 if(i%3)continue
 for(const [j,a] of ruta.traffic.entries())for(let k=j+1;k<lista.length;k++){
  const b=lista[k]
  // Los buses que solo circulan afuera quedan guardados lejos, todos en el mismo punto.
  if(a.inactivo||b.inactivo)continue
  if(Math.abs(a.x-b.x)>9||Math.abs(a.z-b.z)>9)continue
  const hit=contacto(a,a.x,a.z,a.a,b,b.x,b.z)
  if(hit)choques.add([j,a.real,k,b.real].join(' '))
 }
}
assert.deepEqual([...choques],[])

// Una respuesta truncada no debe bloquear la cola ni dejar un coche sin
// detalle toda la partida. La versión lejana sigue visible entre intentos.
const recarga=await import('../dist/autosReales.js?reintento')
let veces=0,fallos=0,tic=0
const reloj=globalThis.performance
globalThis.performance={now:()=>tic}
globalThis.fetch=async (url,{signal})=>{
 assert.ok(signal instanceof AbortSignal)
 if(url==='autos/cerca/picanto3.bin'&&++veces===1)return new Response(new Uint8Array(3))
 if(url==='autos/cerca/h1.bin'){fallos++;return new Response(null,{status:503})}
 return leer(url)
}
await recarga.prepararAutos()
const lejano=recarga.autoReal('picanto3',false)
assert.ok(lejano)
for(let paso=0;paso<5;paso++){
 tic=paso*5000
 for(let i=0;i<60;i++){
  recarga.autoListo('picanto3')
  recarga.autoListo('h1')
 }
 await esperar(15)
 assert.equal(fallos,Math.min(3,paso+1))
 if(!paso){
  assert.equal(recarga.autoListo('picanto3'),false)
  assert.equal(veces,1)
  assert.equal(recarga.autoReal('picanto3',false),lejano)
 }
}
for(let i=0;i<100&&!recarga.autoListo('picanto3',false);i++)await esperar(10)
assert.equal(veces,2)
assert.ok(recarga.autoReal('picanto3',true))
const solicitudes=[]
globalThis.fetch=async url=>{
 solicitudes.push(url)
 return url==='autos/lejos.bin?parcial'?new Response(new Uint8Array(1)):leer(url)
}
const parcial=await import('../dist/autosReales.js?parcial')
await parcial.prepararAutos()
assert.deepEqual(solicitudes,['autos/indice.json?parcial','autos/lejos.bin?parcial','autos/medio.bin?parcial'])
assert.equal(parcial.autoReal('picanto3',false),null)
globalThis.performance=reloj
globalThis.fetch=leer
