// node source/prueba_carga_personas.mjs [dist de referencia]
// Archivos y GLTF reales. La lectura es local y la decodificación de imágenes está simulada.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {copyFile,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

const dist=new URL('../dist/',import.meta.url)
const referencia=process.argv[2]
const fuente=referencia?pathToFileURL(resolve(referencia)+'/'):dist
const tmp=await mkdtemp(join(tmpdir(),'chico-personas-'))
const importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const malla=g=>g.getObjectByProperty('isSkinnedMesh',true)
const pausa=()=>new Promise(r=>setTimeout(r,0))
const archivos=new Set()
let lecturas=0,comprimidos=0,descompresiones=0,decodificaciones=0,imagenes=0
const {createImageBitmap:pintar,fetch:fetchReal,DecompressionStream:descomprimir,self}=globalThis
try{
 const fijas=['inflar','cartografia','three.module.min','three.core.min','GLTFLoader','SkeletonUtils','BufferGeometryUtils','arsenal','idioma','carrera','calzadaCerrada']
 const stubs={
  desniveles:`export {excavado} from '${new URL('desniveles.js',dist).href}'`,
  render:"import * as T from './three.module.min.js';export {T};export const scene=new T.Scene(),mobile=false,hour=0",
  coupe:'export const prepararCupe=()=>{}',relieve:'export const altura=()=>0',carrilTM:'export const invasionTM=()=>false',pisoTM:'export const bloqueoTM=()=>false',
  hundido:'export const hueco94=()=>false,islote94=()=>false',cierreBavaria:'export const enCorredor=()=>false',carriles:'export const rutaPeatonal=()=>null',franjaSeparador:'export const separadores=()=>()=>false',
  espacio:'export const bloqueo=()=>false,carrilParalelo=()=>false,calleCercana=()=>[Infinity],fueraCalzada=()=>true',cars:'export const cars=[],sports=()=>{}',
  armasReales:'export const armaReal=async()=>null',
  sedes:'export const museoTM=undefined,interior127=undefined,andenVerde=undefined,apoyoAndino=()=>0,apoyoRosa=()=>0,apoyoUnilago=()=>0,apoyoNoroccidente=()=>0,apoyoSantaAna=()=>0'
 }
 const codigoVida=await readFile(new URL('vida.js',fuente),'utf8')
 const actual=codigoVida.includes('modeloPersona')
 const personas=['personajes','protagonista',...(actual?['punosVista','modelosPersonas','telefono','soltar','techos','turnos','jinete','cicloviaPoses']:[])]
 await Promise.all([
  writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  writeFile(join(tmp,'vida.js'),codigoVida+'\nexport {cargar,plantillas,unir}'+(referencia?'':';export {pasoOcupado}')),
  ...fijas.map(n=>copyFile(new URL(n+'.js',dist),join(tmp,n+'.js'))),
  ...personas.map(n=>copyFile(new URL(n+'.js',fuente),join(tmp,n+'.js'))),
  ...Object.entries(stubs).map(([n,codigo])=>writeFile(join(tmp,n+'.js'),codigo))
 ])
 globalThis.self=globalThis
 globalThis.createImageBitmap=async()=>{imagenes++;return {width:128,height:128}}
 globalThis.DecompressionStream=class extends descomprimir{
  constructor(formato){super(formato);descompresiones++}
 }
 globalThis.fetch=async url=>{
  if(typeof url==='string'&&url.startsWith('calle/'))url=new URL(url,dist)
  if(url.protocol!=='file:')return fetchReal(url)
  const ruta=url.pathname.split('/calle/').pop(),nombre=ruta.split('/').pop(),datos=await readFile(new URL('calle/'+ruta,dist))
  archivos.add(nombre);lecturas++;comprimidos+=datos.byteLength
  return new Response(datos)
 }
 const [{GLTFLoader},{T,scene},{personajes},{protagonista,PERSONA},vida,{mergeGeometries}]=await Promise.all(
  ['GLTFLoader','render','personajes','protagonista','vida','BufferGeometryUtils'].map(importar)
 )
 // Caminantes de superficie detectados dentro de ambas bocas de la Novena.
 if(!referencia){
  for(const [x,z] of [[7,-883.6],[-25.3,-904.6]])assert.equal(vida.pasoOcupado(x,z,0,1),true)
  assert.equal(vida.pasoOcupado(0,0,0,1),false)
 }
 const parsear=GLTFLoader.prototype.parseAsync
 GLTFLoader.prototype.parseAsync=function(...args){decodificaciones++;return parsear.apply(this,args)}
 const p={x:0,z:0},gente=personajes({T,scene,p,altura:()=>0})
 // Con personas realistas, los personajes de cada clase y el protagonista usan
 // calle/<persona>.bin; el sexto comparte persona con el protagonista.
 const npcs=[0,1,2,3,0].map(modelo=>gente.crear({modelo,x:0,z:0,color:0}))
 if(PERSONA)npcs.push(gente.crear({modelo:0,persona:PERSONA,x:0,z:0,color:0}))
 const inicio=performance.now()
 const avatares=Array.from({length:3},()=>protagonista(T,scene))
 // El muñeco casual-man sigue disponible para el protagonista (persona 0).
 const viejos=actual?Array.from({length:2},()=>protagonista(T,scene,{persona:0})):[]
 gente.actualizar(0,inicio)
 await vida.cargar(0)
 for(const tipo of [1,2,3])await vida.cargar(tipo)
 await Promise.all([...avatares,...viejos].map(a=>a.listo))
 while(npcs.some(q=>!q.cuerpo)&&performance.now()-inicio<2000)await pausa()
 const carga={lecturas,comprimidos,descompresiones,decodificaciones,imagenes,ms:performance.now()-inicio}
 assert.equal(vida.plantillas.size,4)
 assert.ok(npcs.every(q=>q.cuerpo))
 assert.equal(malla(npcs[0].cuerpo).geometry,malla(npcs[4].cuerpo).geometry)
 assert.notEqual(malla(npcs[0].cuerpo).skeleton.bones[0],malla(npcs[4].cuerpo).skeleton.bones[0])
 const [a,b]=avatares.map(q=>malla(q.raiz))
 assert.notEqual(a.morphTargetInfluences,b.morphTargetInfluences)
 assert.notEqual(a.skeleton.bones[0],b.skeleton.bones[0])
 assert.notEqual(a.geometry,malla(npcs.at(-1).cuerpo).geometry)
 if(!PERSONA)assert.notEqual(a.material,malla(npcs[0].cuerpo).material)
 assert.notEqual(a.geometry,malla(vida.plantillas.get(0).gltf.scene).geometry)
 if(actual){
  // Cada archivo se lee, descomprime y decodifica una sola vez para todos.
  assert.equal(lecturas,archivos.size)
  assert.equal(descompresiones,archivos.size)
  assert.equal(decodificaciones,archivos.size)
  assert.equal(a.geometry,b.geometry)
  assert.equal(a.material,b.material)
  // Los puños del protagonista no tocan la geometría del personaje ni de la plantilla.
  for(const q of npcs)assert.ok(!malla(q.cuerpo).geometry.attributes.prenda&&!malla(q.cuerpo).geometry.morphAttributes.position)
  // La persona realista comparte su textura entre el protagonista y el personaje.
  if(PERSONA)assert.equal(a.material.map,malla(npcs.at(-1).cuerpo).material.map)
  // El muñeco: material propio (se recolorea) y textura del GLB. Ningún avatar
  // lleva morral: el jugador va sin maleta.
  const [v,w]=viejos.map(q=>malla(q.raiz)),original=(await (await importar('modelosPersonas')).modeloPersona(0)).scene
  assert.equal(v.geometry,w.geometry)
  assert.notEqual(v.material,malla(original).material)
  for(const q of [...avatares,...viejos])assert.equal(q.raiz.getObjectByName('Cordillera'),undefined)
  const txt=g=>g.getObjectByName('Casual_Man_3').material.map
  assert.ok(txt(viejos[0].raiz))
  assert.equal(txt(viejos[0].raiz),txt(original))
 }
 const acumulado=createHash('sha256'),buffers=new Set()
 const plantas=[...npcs.map(q=>q.cuerpo),...[...avatares,...viejos].map(q=>q.raiz),...[...vida.plantillas.values()].map(m=>m.gltf.scene)]
 for(const planta of plantas)planta.traverse(m=>{
  if(!m.isSkinnedMesh)return
  for(const {array} of [m.geometry.index,...Object.values(m.geometry.attributes),...(m.geometry.morphAttributes.position??[])]){
   buffers.add(array.buffer)
   acumulado.update(array)
  }
 })
 carga.bytesGeometria=[...buffers].reduce((s,b)=>s+b.byteLength,0)
 carga.huella=acumulado.digest('hex')
 // Separar el trabajo de unión por turno. Repetir sobre copias de las escenas
 // originales para medir la unión sin el I/O, GLTF o los temporizadores.
 const muestras=[]
 const {clone}=await importar('SkeletonUtils')
 // La unión es la del ejecutivo de antes (business-man), no la del personaje realista.
 const ejecutivo=actual?(await (await importar('modelosPersonas')).modeloPersona(2)).scene:npcs[2].cuerpo
 for(let i=0;i<13;i++){
  const g={scene:clone(ejecutivo),asset:vida.plantillas.get(2).gltf.asset}
  g.scene.scale.setScalar(1)
  g.scene.traverse(m=>{if(m.isSkinnedMesh)m.geometry=m.geometry.clone()})
  let comienzo=performance.now(),max=0,trabajo=0,turnos=1
  await vida.unir(g,mergeGeometries,()=>{
   const ms=performance.now()-comienzo
   if(ms<4)return
   max=Math.max(max,ms);trabajo+=ms;turnos++
   return pausa().then(()=>{comienzo=performance.now()})
  })
  const ms=performance.now()-comienzo
  if(i>2)muestras.push({max:Math.max(max,ms),trabajo:trabajo+ms,turnos})
 }
 const mediana=k=>muestras.map(m=>m[k]).sort((a,b)=>a-b)[Math.floor(muestras.length/2)]
 console.log({carga,union:{medianaTrabajo:mediana('trabajo'),medianaMayorTurno:mediana('max'),medianaTurnos:mediana('turnos')}})
 if(actual){
  const {escenaEditable,modeloPersona}=await importar('modelosPersonas')
  const modelo=await modeloPersona(2),g={...modelo,scene:escenaEditable(modelo)}
  let cedio=false
  await vida.unir(g,mergeGeometries,()=>{
   if(cedio)return
   return pausa().then(()=>{cedio=true})
  })
  assert.ok(cedio)
  assert.deepEqual(malla(g.scene).geometry.attributes.acabado.array,malla(vida.plantillas.get(2).gltf.scene).geometry.attributes.acabado.array)
  const {modeloPersona:cargarDeNuevo}=await import(pathToFileURL(join(tmp,'modelosPersonas.js')).href+'?reintento')
  const fetchPrueba=globalThis.fetch
  globalThis.fetch=async()=>new Response('',{status:503})
  await assert.rejects(cargarDeNuevo(0),/503/)
  globalThis.fetch=fetchPrueba
  const reintento=cargarDeNuevo(0)
  assert.equal(cargarDeNuevo(0),reintento)
  assert.ok((await reintento).scene.isGroup)
  // Una descarga adelantada, sin decodificar nada hasta pedir el modelo.
  const {anticiparPersona,modeloPersona:obtener}=await import(pathToFileURL(join(tmp,'modelosPersonas.js')).href+'?adelanto')
  const antes=lecturas,total=decodificaciones
  anticiparPersona('hombre07');anticiparPersona('hombre07');anticiparPersona('mujer04')
  assert.equal(decodificaciones,total)
  assert.ok((await obtener('hombre07')).scene.isGroup)
  assert.equal(lecturas,antes+1)
  assert.equal(decodificaciones,total+1)
 }
}finally{
 globalThis.createImageBitmap=pintar;globalThis.fetch=fetchReal;globalThis.DecompressionStream=descomprimir;globalThis.self=self
 await rm(tmp,{recursive:true,force:true})
}
