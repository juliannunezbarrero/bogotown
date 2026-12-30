import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const dist=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'chico-plaza93a-'))
const importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
try{
 const render=await readFile(new URL('render.js',dist),'utf8')
 const barrio=await readFile(new URL('barrio.js',dist),'utf8')
 const parte=(a,d)=>render.slice(render.indexOf(a),render.indexOf(d))
 const modulos=['parqueo93','cupos','calzadaCerrada','autosQuietos','jardines14a','explanada93','three.core.min','three.module.min','frente93Amarilla','frenteActividad','detalleSur','aceraSur',
  'rayas','detalleNorte','esquinaSur','sur17','turnos','telefono','dieciseis','avenida','occidente','norte','frentes','metal','brillo','luzDelDia','sombraLejana','soloProfundidad','optica','arborizacion','casasBarrios','casasComercio','casasZonas','casasFranjas','sanCristobalComercio','sanCristobalCalles','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','calle80Comercio','portal80Comercio','norteComercio','kennedyOccidenteComercio','kennedyOccidenteCalles','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','tunjuelitoLetras','casasPiezas','casasPieles','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','cedritosLocales','zonaTMarcas','calle63Marcas','calle53Marcas','chapineroTreceMarcas','casasNorte','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidenteComercio','bosaOccidenteComercioDatos','bosaOrienteComercio','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','letrasCalle','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','calle63Marcas','chapineroTreceMarcas','zonaTMarcas','campinComercio','campinComercioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','candelariaBarrio','candelariaComercio','candelariaComercioDatos','letrasCalle','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','kennedyOrienteComercio','kennedyOrienteCalles','rafaelUribeCasas','ciudadTunalFachadas','ciudadTunalConjuntos','rafaelUribeCalles','rafaelUribeConjuntosDatos','bosaOccidenteComercio','bosaOccidenteComercioDatos','martiresComercio','martiresComercioDatos','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaComercioDatos','engativaComercio','usmeSurComercio','usmeSurEjes','casasIndice','huellasFoto','patina','corredores','corredoresDatos','relieve','urbana','fachadasNorte','norteDatos','semaforos','semaforosDatos','glorieta63','nivelGrafico','movilidad','bosaComercio']
 await Promise.all([
  writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  writeFile(join(tmp,'barrio.js'),barrio+'\nexport {roads,b,pad,circle}\n'),
  writeFile(join(tmp,'render.js'),`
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
   ${parte('mats.warm=new',"addMat('road'")}
   addMat('road')
   ${parte('export class Batch','export function lighting')}
  `),
  ...modulos.map(n=>copyFile(new URL(n+'.js',dist),join(tmp,n+'.js')))
 ])
 const contexto=new Proxy({measureText:()=>({width:50}),createLinearGradient:()=>({addColorStop(){}}),
  createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>contexto})}
 const {T,scene,mats}=await importar('render')
 const {roads,b,pad,circle,obstacles}=await importar('barrio')
 const {avenida,espacioAvenida}=await importar('avenida')
 // Inicializar el atlas de la avenida sin las fachadas ni el arbolado.
 avenida({id:16006,lo:0,hi:1,L:3,ang:0,midZ:-180,Y:n=>n*3,box(){},face(){}})
 roads()
 b.finish()
 const mallasViales=scene.children.slice()
 espacioAvenida({b,pad,circle,sign(){},tree(){}})
 b.finish()
 scene.updateMatrixWorld()
 const terreno=scene.children.filter(o=>o.isMesh)
 const rayo=new T.Raycaster()
 const corte=(x,z,objetos=terreno)=>{
  rayo.set(new T.Vector3(x,.67,z),new T.Vector3(0,-1,0))
  return rayo.intersectObjects(objetos,false)[0]
 }
 const rasante=(x,z,y,t=.002)=>{
  const altura=corte(x,z)?.point.y
  assert.ok(Math.abs(altura-y)<t,`${x}, ${z} → ${altura}; esperaba ${y}`)
 }
 const libre=(x,z,r)=>assert.ok(obstacles.every(([a,d,w])=>Math.hypot(x-a,z-d)>w+r),`${x}, ${z}`)

 // Los dos vados cruzan las líneas históricas de los sardineles y en su
 // superficie de paso reaparece la misma cota de calzada que en la cebra.
 for(const x of [103.56,104.63,105.56]){
  assert.equal(corte(x,-138.95,mallasViales).object.material,mats.paint)
  rasante(x,-142.247,.195)
  rasante(x,-143.367,.2595)
  rasante(x,-144.472,.323)
  rasante(x,-134.993,.195)
  rasante(x,-133.873,.263)
  rasante(x,-132.768,.330)
  for(let z=-145.25;z<=-131.75;z+=.2)libre(x,z,.27)
 }
 rasante(108,-142.43,.320)
 rasante(108,-134.8,.320)

 // Los corredores siguen libres del mobiliario a ambos costados y la
 // segunda rampa alcanza la cota de la plataforma entre las huellas.
 for(let x=106.2;x<176.5;x+=.2){
  rasante(x,-144.49,.321,.022)
  libre(x,-144.49,.59)
  rasante(x,-132.68,.331,.022)
  libre(x,-132.68,.59)
 }
 for(let z=-145;z> -149.9;z-=.2)libre(129.36,z,.59)
 for(let z=-132.72;z< -129.62;z+=.1){
  const y=.331+(.489-.331)*(z+132.746)/3.136
  rasante(144.56,z,y)
  for(const x of [143.7,144.56,145.4])libre(x,z,.27)
 }
 rasante(144.56,-129.57,.489)
 rasante(149.1,-131.57,.4125)
 assert.ok(obstacles.some(([x,z])=>x===127.1&&z===-149.13))
 assert.ok(obstacles.some(([x,z])=>x===121.14+.773&&z===-125.17))
 console.log('93A · dos vados de 2,50 m al 5,8–6,1 % y un acceso a plataforma de 2,56 m al 5,0 %.')
}finally{
 await rm(tmp,{recursive:true,force:true})
}
