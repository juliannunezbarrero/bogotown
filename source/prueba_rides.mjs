import assert from 'node:assert/strict'
import {readFile,writeFile,unlink} from 'node:fs/promises'
import {readFileSync} from 'node:fs'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const rides=await readFile(new URL('../dist/rides.js',import.meta.url),'utf8')
const control=await readFile(new URL('../dist/control.js',import.meta.url),'utf8')
const juego=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')
const catalogo=rides.match(/const modelos=\[([\s\S]*?)\n\]/)?.[1]
assert.ok(catalogo)
const modelos=Function('return ['+catalogo+']')()
assert.equal(modelos.length,10)
assert.equal(modelos.filter(x=>x.tipo==='bike').length,3)
assert.equal(modelos.filter(x=>x.tipo==='moto').length,7)
assert.equal(modelos.filter(x=>x.carga).length,2)
assert.ok(modelos.some(x=>x.nombre==='Rappi reparto en bicicleta'))
assert.ok(modelos.some(x=>x.nombre==='Rappi reparto en moto'))
assert.match(control,/for\(const c of rides\)/)
assert.match(control,/poseRide\(c\)/)
assert.match(juego,/createRides\(\)/)
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const three=pathToFileURL(fileURLToPath(new URL('../dist/three.module.min.js',import.meta.url))).href
const runtime=rides
 .replace("import {T,scene} from './render.js'","import * as T from '"+three+"';const scene=new T.Scene()")
 .replace("import {ubicarAuto} from './cars.js'","const ubicarAuto=(q,x,z,a)=>{q.x=x;q.z=z;q.a=a;q.obj.position.set(x,0,z);q.obj.rotation.set(0,-a,0,'YXZ')}")
 .replace("from './autosReales.js'","from '"+pathToFileURL(fileURLToPath(new URL('../dist/autosReales.js',import.meta.url))).href+"'")
 .replace("from './jinete.js'","from '"+pathToFileURL(fileURLToPath(new URL('../dist/jinete.js',import.meta.url))).href+"'")
 .replace("import('./averiaMoto.js')","import('"+pathToFileURL(fileURLToPath(new URL('../dist/averiaMoto.js',import.meta.url))).href+"')")
const runtimePath=join(tmpdir(),'rides-three-'+process.pid+'.mjs')
await writeFile(runtimePath,runtime)
// Primera pasada sin las mallas reales: todos usan la versión generada.
const {createRides,pose}=await import(pathToFileURL(runtimePath).href+'?v='+Date.now())
const flota=createRides()
assert.equal(flota.length,10)
assert.ok(flota.every(q=>!q.pendiente))
for(const q of flota){
 let count=0;q.obj.traverseVisible(o=>{if(o.isMesh)count++})
 assert.ok(count<=10,q.modelo+' demasiadas mallas: '+count)
 assert.ok(!q.obj.userData.rider.visible,q.modelo+' piloto oculto estacionado')
 q.tomado=true;pose(q);assert.ok(q.obj.userData.rider.visible,q.modelo+' piloto al montar')
 if(q.carga){const labels=[];q.obj.userData.rider.traverse(o=>{if(o.isMesh&&o.material.map)labels.push(o)});assert.ok(labels.length,q.modelo+' maleta con textura')}
 const rueda=q.obj.userData.wheels[0].rotation.x
 q.x+=.2;q.z-=1;pose(q)
 assert.ok(q.obj.userData.wheels[0].rotation.x<rueda,q.modelo+' rueda animada')
 q.obj.updateMatrixWorld(true);q.obj.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite),q.modelo+' pose válida'))
 if(q.tipo==='bike')assert.equal(typeof q.obj.userData.pedalear,'function')
}
// Segunda pasada con las mallas reales: nivel lejano al crear, cercano al
// llegar el archivo, ruedas propias que giran y cajón de Rappi en el vehículo.
const {prepararAutos,autoListo,datosAuto}=await import('../dist/autosReales.js')
globalThis.fetch=async url=>new Response(readFileSync(new URL('../dist/'+url,import.meta.url)))
await prepararAutos()
const real=await import(pathToFileURL(runtimePath).href+'?real='+Date.now())
await unlink(runtimePath)
const reales=real.createRides()
assert.equal(reales.length,10)
for(const q of reales)assert.equal(q.pendiente,modelos[q.id].malla)
for(const q of reales){
 const spec=modelos[q.id],ficha=datosAuto(spec.malla)
 assert.equal(ficha?.ruedas,2,q.modelo+' ficha de dos ruedas')
 for(const k of ['asiento','manillar','pies'])assert.ok(ficha.montura[k].every(Number.isFinite),q.modelo+' montura '+k)
 // Dos vehículos pueden compartir malla: el segundo ya quedó vestido.
 let count=0;q.obj.traverseVisible(o=>{if(o.isMesh)count++})
 assert.ok(count<=14,q.modelo+' demasiadas mallas: '+count)
 for(let i=0;i<300&&!autoListo(spec.malla);i++)await new Promise(r=>setTimeout(r,10))
 assert.ok(autoListo(spec.malla),q.modelo+' malla cercana')
 real.updateRides({x:q.x,z:q.z})
 assert.equal(q.pendiente,null)
 count=0;q.obj.traverseVisible(o=>{if(o.isMesh)count++})
 assert.ok(count<=14,q.modelo+' demasiadas mallas cercanas: '+count)
 for(const w of q.obj.userData.wheels){
  assert.ok(w.children.some(o=>o.isMesh),q.modelo+' rueda con malla')
  assert.ok(w.userData.radio>.2&&w.userData.radio<.4&&Math.abs(w.position.y-w.userData.radio)<.03,q.modelo+' rueda apoyada')
 }
 assert.ok(!q.obj.userData.rider.visible,q.modelo+' piloto oculto estacionado')
 if(q.carga){const labels=[];q.obj.traverseVisible(o=>{if(o.isMesh&&o.material.map)labels.push(o)});assert.ok(labels.length,q.modelo+' cajón de Rappi a la vista')}
 q.tomado=true;real.pose(q);assert.ok(q.obj.userData.rider.visible,q.modelo+' piloto al montar')
 const rueda=q.obj.userData.wheels[0].rotation.x
 q.x+=.2;q.z-=1;real.pose(q)
 assert.ok(q.obj.userData.wheels[0].rotation.x<rueda,q.modelo+' rueda animada')
 q.obj.updateMatrixWorld(true);q.obj.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite),q.modelo+' pose válida'))
}
reales[0].obj.userData.averiar({fuerza:14});assert.equal(reales[0].obj.userData.averia,undefined,'sin el módulo no pasa nada')
await real.prepararAverias()
// Estrellarse: la moto queda torcida y rayada, las mallas compartidas intactas, y al reparar vuelve a la de siempre.
for(const q of reales){
 const d=q.obj.userData,mallas=()=>d.piezas.map(m=>m.geometry),antes=mallas(),copia=antes.map(g=>g.attributes.position.array.slice())
 const materiales=new Set(d.piezas.map(m=>m.material)),z=d.wheels[0].position.z,atras=d.wheels[1].position.z,dibujos=d.piezas.length
 d.averiar({fuerza:1,frontal:1,lado:1,roza:false});assert.equal(d.averia??null,null,'un toque no la daña')
 const t0=performance.now();d.averiar({fuerza:14,frontal:1,lado:1});const ms=performance.now()-t0
 assert.ok(ms<60,q.modelo+' tarda '+ms.toFixed(1)+' ms')
 assert.equal(d.piezas.length,dibujos,'sin dibujos de más')
 assert.ok(d.wheels[0].position.z>z+.05&&d.wheels[1].position.z===atras,q.modelo+' rueda delantera corrida')
 assert.ok(Math.abs(d.wheels[0].rotation.y)>.15,q.modelo+' horquilla torcida')
 let movidos=0,lejos=0
 for(const m of d.piezas){
  const i=antes.findIndex(g=>d.averia.mapa.get(g)===m.geometry);if(i<0)continue
  const P=m.geometry.attributes.position.array
  for(let k=0;k<P.length;k+=3){const e=Math.hypot(P[k]-copia[i][k],P[k+1]-copia[i][k+1],P[k+2]-copia[i][k+2]);assert.ok(Number.isFinite(e));if(e>.02)movidos++;lejos=Math.max(lejos,e)}
 }
 assert.ok(movidos>300&&lejos<.6,q.modelo+' abollada '+movidos+' '+lejos.toFixed(2))
 antes.forEach((g,i)=>assert.deepEqual(g.attributes.position.array,copia[i],q.modelo+' la malla compartida no cambia'))
 const frente=d.averia.frente;d.averiar({fuerza:10,frontal:1,lado:-1});assert.ok(d.averia.frente>=frente&&d.averia.frente<=1)
 real.pose(q)
 d.reparar();assert.deepEqual(new Set(d.piezas.map(m=>m.material)).size,materiales.size)
 assert.ok(d.piezas.every(m=>!m.geometry.index||antes.includes(m.geometry)||q.tipo==='bike'),q.modelo+' reparada')
 assert.equal(d.wheels[0].position.z,z);assert.equal(d.wheels[0].rotation.y,0)
}
console.log({modelos:flota.length,bicicletas:3,motos:7,reales:reales.length,limiteMallasEstacionado:10,texturasRappi:true})

// Con todas las descargas ya resueltas, incluso tres solicitudes simultáneas
// sólo montan una malla por cuadro. Las ruedas nuevas siguen al piloto.
const ligeros=real.pilotos(false)
for(const [flota,motos] of [[ligeros,10],[real.pilotos(true),5]]){
 assert.equal(flota.filter(q=>q.tipo==='moto').length,motos)
 assert.equal(flota.filter(q=>q.tipo==='bike').length,3)
 assert.equal(new Set(flota.map(q=>q.obj)).size,flota.length)
 for(const tipo of ['moto','bike'])assert.ok(flota.some(q=>q.tipo===tipo&&q.modelo.includes('Rappi')))
}
for(const [i,q] of ligeros.entries()){
 Object.assign(q,{activo:true,x:10+i,z:2,a:0})
 real.pose(q)
 assert.ok(q.pendiente&&q.obj.userData.rider.visible)
}
for(let i=0;i<3;i++){
 real.updateRides({x:10,z:2,movilidad:{ligeros}})
 assert.equal(ligeros.filter(q=>!q.pendiente).length,i+1)
}
// Los pies conservan el ciclo de giro y los acabados en las tres bicicletas.
const {DynamicDrawUsage,Vector3}=await import(three)
const punto=new Vector3()
for(const q of reales.filter(q=>q.tipo==='bike')){
 const {rider,pedalear}=q.obj.userData
 const piezas=rider.children.filter(m=>m.geometry.attributes.position.usage===DynamicDrawUsage)
 assert.equal(piezas.length,1)
 assert.ok(new Set(piezas[0].geometry.attributes.rugosidad.array).size===2)
 const datos=piezas.map(m=>m.geometry.attributes.position)
 const guardar=()=>datos.map(a=>a.array.slice())
 pedalear(0)
 const origen=guardar()
 for(let k=1;k<=24;k++){
  const angulo=k*Math.PI/12
  pedalear(angulo)
  for(const m of piezas){
   const {attributes:{position,normal},boundingSphere}=m.geometry
   for(let i=0;i<position.count;i++){
    assert.ok(boundingSphere.containsPoint(punto.fromBufferAttribute(position,i)))
    assert.ok(Math.abs(punto.fromBufferAttribute(normal,i).length()-1)<1e-5)
   }
  }
  if(k===12)for(let i=0;i<datos.length;i++)assert.notDeepEqual(datos[i].array,origen[i])
  const version=datos[0].version
  pedalear(angulo)
  assert.equal(datos[0].version,version)
 }
 for(let j=0;j<datos.length;j++)assert.ok(datos[j].array.every((x,k)=>Math.abs(x-origen[j][k])<1e-5))
}

// El gesto debe reutilizar la malla y restaurar la fase exacta del pedal.
for(const q of ligeros){
 const {rider,articular,pedalear}=q.obj.userData
 pedalear?.(1.37)
 const piezas=rider.children.filter(m=>m.geometry.attributes.rugosidad)
 const origen=piezas.map(m=>({g:m.geometry,p:m.geometry.attributes.position.array.slice(),n:m.geometry.attributes.normal.array.slice()}))
 for(const salida of [-1,1]){
  for(const valor of [.21,.7,1])articular({salida},valor,.45,.12)
  if(pedalear&&q.obj.userData.real)assert.ok(piezas.some(m=>m.geometry.drawRange.count<m.geometry.index.count))
  for(const [i,m] of piezas.entries()){
   const {position,normal}=m.geometry.attributes
   assert.equal(m.geometry,origen[i].g)
   assert.notDeepEqual(position.array,origen[i].p)
   assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite))
   assert.equal(position.updateRanges.length,1)
   assert.equal(normal.updateRanges.length,1)
  }
  articular({salida},0,0,0)
  assert.ok(piezas.every(m=>m.geometry.drawRange.count===Infinity))
  for(const [i,m] of piezas.entries()){
   assert.deepEqual(m.geometry.attributes.position.array,origen[i].p)
   assert.deepEqual(m.geometry.attributes.normal.array,origen[i].n)
  }
 }
}
console.log('Restauración de postura y rangos de subida verificados en '+ligeros.length+' pilotos.')

// Descargar detalle fuera del radio y recuperarlo antes de llegar.
{
 const q=reales[0],prev=reales.map(r=>r.tomado)
 for(const r of reales)r.tomado=false
 for(let i=0;i<reales.length;i++)real.updateRides({x:q.x+500,z:q.z})
 assert.ok(q.pendiente)
 for(let i=0;i<reales.length;i++)real.updateRides({x:q.x,z:q.z+68,a:0,v:28,seat:{}})
 assert.equal(q.pendiente,null,'detalle frontal a 68 m')
 real.updateRides({x:q.x,z:q.z+68,a:0,v:0})
 assert.equal(q.pendiente,null,'sin salto al frenar')
 reales.forEach((r,i)=>r.tomado=prev[i])
}
