// node source/prueba_panos.mjs
// El primer impacto de Three en la escena estática sirve de referencia
// independiente para elegir el espejo. Se omiten las copas con máscara alfa,
// los actores, los coches y el letrero dibujado dentro de cada textura.
import assert from 'node:assert/strict'
import {mkdtemp,readFile,copyFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {planos} from '../dist/planos.js'
import {sereno} from '../dist/luzDelDia.js'
import {montarThree,descomprimir} from '../dist/chico.js'
import {construir} from '../dist/geometria.js'
import {altura,cargarRelieve,asentar,pendiente} from '../dist/relieve.js'
// Aquí se comprueba el selector de espejos completo, también de lejos.
sereno.value=[1e6,2e6,0,1]

const base=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,base))
const tmp=await mkdtemp(join(tmpdir(),'chico-panos-'))
const cargar=n=>import(pathToFileURL(join(tmp,n+'.js')))
// Con el núcleo completo, el mobiliario de avenida.js no debe volver a
// levantar el respaldo que ya construye barrio.js en la carrera 15.
// Medir en las coordenadas de diseño, antes de aplicar el relieve.
function verificarParaderos15(T,scene,mats){
 scene.updateMatrixWorld(true)
 const ray=new T.Raycaster()
 const objetos=scene.children.filter(o=>o.isMesh&&[mats.solid,mats.vidrio15,mats.vidrioSitp].includes(o.material))
 for(const z of [-181.54,-199.72,-80.59,-92.69]){
  ray.far=1.4
  ray.set(new T.Vector3(101.8,1.7,z+.45),new T.Vector3(1,0,0))
  const cortes=ray.intersectObjects(objetos,false)
  assert.equal(cortes.length,1,'Respaldo único en la carrera 15, z='+z)
  assert.ok(cortes[0].object.material===mats.vidrioSitp)
  assert.equal(cortes[0].object.castShadow,false)
  ray.far=5
  ray.set(new T.Vector3(102.72,1.7,z-2.5),new T.Vector3(0,0,1))
  assert.equal(ray.intersectObjects(objetos,false).length,0,'Paso libre tras el paradero, z='+z)
 }
}
// Una coordenada de textura sin valor pinta el muro con NaN: sale negro y el
// resplandor lo rodea de una luz blanca enorme, sobre todo de noche.
function verificarTextura(scene){
 for(const o of scene.children){
  const uv=o.isMesh&&o.geometry.attributes.uv
  if(uv)assert.ok(uv.array.every(Number.isFinite),'Coordenada de textura sin valor en '+(o.material.name||o.material.type))
 }
}
// Three prueba el rayo contra cada triángulo de la malla. Aquí se parte en grupos seguidos con su caja
// y sólo se le pasan los que el rayo cruza: los impactos son los mismos.
const GRUPO=96
function acelerar(T,o){
 const g=o.geometry,i=g.index?.array,p=g.attributes.position,n=i?i.length:p.count,v=new T.Vector3(),rayo=new T.Ray(),inversa=new T.Matrix4()
 if(n<GRUPO*6)return
 const cajas=[]
 for(let a=0;a<n;a+=GRUPO*3){
  const caja=new T.Box3(),b=Math.min(n,a+GRUPO*3)
  for(let k=a;k<b;k++)caja.expandByPoint(v.fromBufferAttribute(p,i?i[k]:k))
  cajas.push([a,b-a,caja.expandByScalar(.001)])
 }
 o.raycast=function(ray,impactos){
  const {start,count}=g.drawRange
  rayo.copy(ray.ray).applyMatrix4(inversa.copy(o.matrixWorld).invert())
  for(const [a,l,caja] of cajas)if(rayo.intersectsBox(caja)){g.setDrawRange(a,l);T.Mesh.prototype.raycast.call(o,ray,impactos)}
  g.setDrawRange(start,count)
 }
}
async function preparar(){
 // Reutilizar las mallas y los materiales reales sin crear un contexto WebGL.
 const render=(await leer('render.js')).toString()
 function parte(desde,hasta){
  const i=render.indexOf(desde),j=render.indexOf(hasta,i)
  assert.ok(i>=0&&j>i,desde)
  return render.slice(i,j)
 }
 const gfx=`
 import * as T from './three.module.min.js'
 import {reflejar} from './metal.js'
 import {materialRaya} from './rayas.js'
 import {brillo,darBrillo,corregirAlbedo,hojaClara,destelloGLSL} from './brillo.js'
 export {T}
 export const scene=new T.Scene(),mobile=false
 const tex=new Proxy({},{get:()=>null})
 ${parte('export const $','export const mobile')}
 ${parte('export const mats','export async function setup')}
 mats.env=new T.CubeTexture()
 mats.sonda={value:mats.env}
 ${parte('mats.warm=new','addMat(\'road\'')}
 addMat('road')
 ${parte('export class Batch','export function lighting')}
 `
 const modulos=['three.core.min','three.module.min','barrio','parqueo93','cupos','calzadaCerrada','autosQuietos','jardines14a','explanada93','frente93Amarilla','frenteActividad','detalleSur','aceraSur','detalleNorte','esquinaSur','sur17',
  'rayas','turnos','telefono','dieciseis','avenida','occidente','norte','frentes','metal','brillo','luzDelDia','sombraLejana','soloProfundidad','optica','arborizacion','casasBarrios','casasComercio','casasZonas','casasFranjas','sanCristobalComercio','sanCristobalCalles','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','calle80Comercio','portal80Comercio','norteComercio','kennedyOccidenteComercio','kennedyOccidenteCalles','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','tunjuelitoLetras','casasPiezas','casasPieles','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','cedritosLocales','zonaTMarcas','calle63Marcas','calle53Marcas','chapineroTreceMarcas','casasNorte','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidenteComercio','bosaOccidenteComercioDatos','bosaOrienteComercio','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','letrasCalle','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','calle63Marcas','chapineroTreceMarcas','zonaTMarcas','campinComercio','campinComercioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','candelariaBarrio','candelariaComercio','candelariaComercioDatos','letrasCalle','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','kennedyOrienteComercio','kennedyOrienteCalles','rafaelUribeCasas','ciudadTunalFachadas','ciudadTunalConjuntos','rafaelUribeCalles','rafaelUribeConjuntosDatos','bosaOccidenteComercio','bosaOccidenteComercioDatos','martiresComercio','martiresComercioDatos','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaComercioDatos','engativaComercio','usmeSurComercio','usmeSurEjes','casasIndice','huellasFoto','patina','corredores','corredoresDatos','relieve','urbana','fachadasNorte','norteDatos','semaforos','semaforosDatos','glorieta63','nivelGrafico','movilidad','bosaComercio']
 await Promise.all([
  writeFile(join(tmp,'render.js'),gfx),writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  ...modulos.map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js')))
 ])
 const ctx=new Proxy({measureText:()=>({width:80}),createLinearGradient:()=>({addColorStop(){}}),
  createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.fetch=async k=>new Response(await leer(k))
 const {T,scene,mats}=await cargar('render')
 const {build}=await cargar('barrio')
 const [data,ids]=await Promise.all([fetch('barrio.json').then(r=>r.json()),
  fetch('ciudad/nucleo.json').then(r=>r.json()),cargarRelieve()])
 data[0]=data[0].filter(([id])=>ids.includes(id))
 build(data)
 verificarTextura(scene)
 verificarParaderos15(T,scene,mats)
 for(const o of scene.children)asentar(o)
 const [f,m,c]=await Promise.all(['-1_-2','balcony93-m','balcony93-c'].map(async nombre=>
  descomprimir(await leer('calle/'+nombre+'.bin'))))
 montarThree(T,scene,mats.env,altura,mats.sonda,mats.ash)(f[0],2,construir(f[0],m,c))
 scene.updateMatrixWorld()
 return {T,scene,mats}
}
try{
 const {T,scene,mats}=await preparar()
 const cam=new T.PerspectiveCamera(71,956/440,.085,17000)
 const ray=new T.Raycaster(),centro=new T.Vector2(),selector=planos(T,cam)
 const fijas=[]
 let balcon,tiempo=1000
 scene.traverse(o=>{
  if(!o.isMesh||o.material===mats.ash||o.material===mats.oak)return
  if(o.material.userData.balcony)balcon=o
  o.geometry.computeBoundingBox()
  selector.agregar(o)
  acelerar(T,o)
  fijas.push(o)
 })
 assert.ok(balcon&&mats.steel.userData.soloEntorno)
 function mirar(s,x,y,z,a,inclinacion=0,n=25){
  cam.position.set(x,y,z)
  cam.rotation.set(inclinacion,-a,0,'YXZ')
  cam.updateMatrixWorld()
  ray.setFromCamera(centro,cam)
  let plano
  for(let i=0;i<n;i++)plano=s.elegir(tiempo+=16)
  return plano
 }
 // Dos carriles laterales de la 16 y vistas desde las carreras 17 y 15.
 // Mantener el perfil y los 25 fotogramas de estabilización entre versiones.
 let tomas=0,vidrios=0,completos=0,errorMax=0
 ray.far=30
 for(const x of [-5.5,5.5,-85,86]){
  const antes=vidrios
  for(let z=-208;z< -10;z+=2)for(let j=0;j<3;j++){
   const a=Math.sign(x)*Math.PI/2+j*.54
   const v=mirar(selector,x,1.73+altura(x,z),z,a,.04)
   tomas++
   const r=ray.intersectObjects(fijas,false)[0]
   if(!r?.object.material.userData.espejo||r.object.material===mats.steel)continue
   vidrios++
   const n=r.face.normal.clone().transformDirection(r.object.matrixWorld)
   const error=v?Math.abs(v.normal.dot(r.point)+v.constante):Infinity
   errorMax=Math.max(errorMax,error)
   assert.ok(error<=.023&&Math.abs(n.dot(v.normal))>.999,JSON.stringify({x,z,a,error,v}))
   if(v.peso>=.95)completos++
  }
  assert.ok(vidrios-antes>50)
 }
 assert.equal(tomas,1188)
 assert.ok(completos/vidrios>.94)
 // Girar manteniendo el centro sobre la misma hoja del primer piso. La
 // cámara se mueve con el peatón, sin esperar entre ángulos consecutivos.
 const s=planos(T,cam)
 s.agregar(balcon)
 let rasantes=0
 for(const x of [-9,-7,-5.5])for(let i=0;i<=75;i++){
  const ang=i*Math.PI/180,z=-145.125-(x+10.8)*Math.tan(ang)
  const v=mirar(s,x,altura(-9.48,-142.65)+1.73,z,-Math.PI/2-ang,0,i===0?25:1)
  const r=ray.intersectObject(balcon)[0]
  assert.ok(r&&v?.peso>.99&&Math.abs(v.normal.dot(r.point)+v.constante)<.01)
  rasantes++
 }
 // Avanzar 10,95 m hacia tres hojas distintas. Sólo estabilizar la
 // cámara al inicio de cada trayecto, y conservar todos los candidatos.
 let avances=0
 for(const [z,zMeta] of [[-145,-148.25],[-155,-151.75],[-150,-142.6875]]){
  const desplazamiento=planos(T,cam)
  for(const o of fijas)desplazamiento.agregar(o)
  for(let paso=0;paso<=273;paso++){
   const x=5.45-10.95*paso/273
   const v=mirar(desplazamiento,x,altura(x,z)+1.955,z,Math.atan2(-10.8-x,z-zMeta),0,paso===0?25:1)
   const r=ray.intersectObjects(fijas,false)[0]
   assert.ok(r?.object===balcon&&Math.abs(r.point.x+10.8)<.023)
   assert.ok(v?.peso>.9&&Math.abs(v.normal.dot(r.point)+v.constante)<=.023&&v.normal.x>.9998)
   avances++
  }
 }
 assert.equal(avances,822)
 // Dos paneles del mismo material con un hueco central. Al mirar por el
 // hueco debe ganar el vidrio posterior, aunque el primer grupo sea mayor.
 const ensayo=planos(T,cam),mat=new T.MeshBasicMaterial()
 mat.userData.espejo=true
 const hojas=new T.PlaneGeometry(3,5).translate(-2,2.5,-8).toNonIndexed()
 const segunda=new T.PlaneGeometry(3,5).translate(2,2.5,-8).toNonIndexed()
 hojas.setAttribute('position',new T.Float32BufferAttribute([
  ...hojas.attributes.position.array,...segunda.attributes.position.array],3))
 const frente=new T.Mesh(hojas,mat)
 const fondo=new T.Mesh(new T.PlaneGeometry(1.2,2).translate(0,1.7,-11),mat)
 ensayo.agregar(frente);ensayo.agregar(fondo)
 assert.equal(mirar(ensayo,0,1.7,0,0).constante,11)
 assert.equal(mirar(ensayo,1,1.7,0,0).constante,8)
 frente.visible=false
 assert.equal(mirar(ensayo,0,1.7,0,0).constante,11)
 // Cámara vertical en la carrera 16, frente al costado sur del 12024.
 // En las tres poses la primera superficie alcanzada es la misma fachada.
 cam.fov=83;cam.aspect=707/1240;cam.updateProjectionMatrix()
 ray.far=100
 let objetivo
 const ancla=new T.Vector3(),normal=new T.Vector3(),pesos=[]
 for(const [x,z,a,pitch] of [[-8.9,-164.5,-.41,.29],[-7,-159.5,-.43,.29],[0,-149.8,-.32,.04]]){
  const v=mirar(selector,x,altura(x,z)+1.955,z,a,pitch)
  const r=ray.intersectObjects(fijas,false)[0]
  assert.equal(r?.object.material,mats.glass)
  normal.copy(r.face.normal).transformDirection(r.object.matrixWorld)
  const c=-normal.dot(r.point)
  assert.ok(Math.abs(c-188.722)<.02&&normal.z>.999&&normal.x<-.01)
  assert.ok(v?.peso>=.95&&v.normal.dot(normal)>.99999&&Math.abs(v.constante-c)<.023,
   JSON.stringify({x,z,a,pitch,v}))
  pesos.push(v.peso)
  objetivo=r.object;ancla.copy(r.point)
 }
 // Mantener el punto central de la tercera pose en el encuadre. Recorrer
 // ambas direcciones a 10 cm por cuadro, sin estabilizar al cruzar 24, 30
 // o 42 m. Un árbol o un poste delante no modifica la geometría del espejo.
 let recorrido=0
 for(const sentido of [1,-1])for(let j=0;j<=450;j++){
  const d=sentido>0?20+j/10:65-j/10
  const z=ancla.z+(d+normal.x*ancla.x)/normal.z
  const y=altura(0,z)+1.955
  const v=mirar(selector,0,y,z,Math.atan2(ancla.x,z-ancla.z),
   Math.atan2(ancla.y-y,Math.hypot(ancla.x,z-ancla.z)),j===0?25:1)
  const r=ray.intersectObject(objetivo)[0]
  assert.ok(r&&r.point.distanceTo(ancla)<.001)
  assert.ok(v?.peso>=.95&&v.normal.dot(normal)>.99999&&Math.abs(v.normal.dot(ancla)+v.constante)<.023,
   JSON.stringify({sentido,d,z,v}))
  recorrido++
 }
 // Al girar hacia Balcony 93, el costado sur del 12024 pasa del centro
 // al borde derecho. Un rayo fija un punto de vidrio visible en todo el giro.
 const xGiro=4,zGiro=-140.4,yGiro=altura(xGiro,zGiro)+1.955
 const inclinacion=a=>.281+.55*Math.atan(pendiente(xGiro,zGiro,a,6))
 mirar(selector,xGiro,yGiro,zGiro,-.55,inclinacion(-.55),1)
 const vidrio=ray.intersectObjects(fijas,false)[0]
 assert.equal(vidrio?.object.material,mats.glass)
 assert.ok(Math.abs(normal.dot(vidrio.point)+188.722)<.023)
 const pantalla=new T.Vector3()
 let giros=0
 for(const [desde,hasta] of [[-.51,-.90],[-.90,-.51]]){
  // Estrenar un selector en cada extremo. Sólo hay tiempo de arranque
  // antes de salir. Cada paso de ida y regreso dura un único fotograma.
  const giro=planos(T,cam,{width:707,height:1240})
  for(const o of fijas)giro.agregar(o)
  for(let i=0;i<=90;i++){
   const a=desde+(hasta-desde)*(1-Math.abs(45-i)/45)
   const principal=mirar(giro,xGiro,yGiro,zGiro,a,inclinacion(a),i===0?25:1)
   pantalla.copy(vidrio.point).project(cam)
   assert.ok(Math.abs(pantalla.x)<1&&Math.abs(pantalla.y)<1&&Math.abs(pantalla.z)<1)
   const pase=[principal,giro.segundo?.(),giro.tercero?.()].find(v=>
    v&&v.normal.dot(normal)>.99999&&Math.abs(v.normal.dot(vidrio.point)+v.constante)<.023)
   assert.equal(pase?.peso,1,JSON.stringify({desde,i,a,pantalla,pase}))
   giros++
  }
 }
 // El alcance debe depender de la superficie proyectada en cualquier calle.
 // Rotar también los ejes locales de un edificio con frente de 30 x 28 m.
 let azimuts=0
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,prueba=planos(T,cam)
  const edificio=new T.Mesh(new T.BoxGeometry(30,28,18).translate(0,14,-9),mat)
  edificio.position.set(175,-1,-213)
  edificio.rotation.y=a;edificio.updateMatrixWorld()
  prueba.agregar(edificio)
  for(const d of [20,23.9,24.1,29.9,30.1,41.9,42.1,55,65]){
   const v=mirar(prueba,175+d*Math.sin(a),.9,-213+d*Math.cos(a),-a,Math.atan2(10,d),d===20?25:1)
   const r=ray.intersectObject(edificio)[0]
   assert.ok(r&&v?.peso>=.95&&Math.abs(v.normal.dot(r.point)+v.constante)<.023,
    JSON.stringify({a,d,v}))
  }
  azimuts++
 }
 // La ventana pequeña de 1,20 x 2 m debe seguir reflejando a 150 m.
 // Proyectar sus esquinas con Three y verificar la transición entre 24
 // y 4 píxeles cuadrados. Con el doble de resolución debe ocurrir al
 // doble de distancia, incluso al volver hacia la ventana.
 const lienzo={width:707,height:1240},pequeno=planos(T,cam,lienzo)
 pequeno.agregar(fondo)
 const izq=new T.Vector3(),der=new T.Vector3()
 let pixel150=0
 for(const escala of [1,2]){
  lienzo.width=707*escala;lienzo.height=1240*escala
  for(const sentido of [1,-1]){
   let anterior=sentido>0?1:0,intermedios=0
   for(let j=0;j<=1200;j++){
    const d=(sentido>0?20+j/2:620-j/2)*escala
    const peso=mirar(pequeno,0,1.7,d-11,0,0,j===0?25:1)?.peso??0
    izq.set(-.6,.7,-11).project(cam)
    der.set(.6,2.7,-11).project(cam)
    const px=(der.x-izq.x)*lienzo.width*.5*(der.y-izq.y)*lienzo.height*.5
    if(d===150&&escala===1)pixel150=px
    if(d<=150||px>=24)assert.equal(peso,1)
    else if(px<=4)assert.equal(peso,0)
    else{
     assert.ok(Math.abs(peso-T.MathUtils.smoothstep(px,4,24))<.00001)
     intermedios++
    }
    assert.ok((peso-anterior)*sentido<=.00001&&Math.abs(peso-anterior)<.01)
    anterior=peso
   }
   assert.ok(intermedios>500)
  }
 }
 console.log({tomas,vidrios,completos,errorMax,rasantes,avances,pesos,recorrido,giros,azimuts,pixel150})
}finally{
 await rm(tmp,{recursive:true,force:true})
 delete globalThis.document
}
