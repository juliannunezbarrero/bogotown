// node source/prueba_ambulanciasTrafico.mjs
// Pocas ambulancias en la ciudad y más junto a los hospitales; las de emergencia se abren paso sin tocar a nadie.
import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {offset94} from '../dist/hundido.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {crearMovilidad} from '../dist/movilidad.js'
import {ambulancias,darTurnos,acabarTurno,reiniciarTurnos,cercaDeHospital} from '../dist/ambulancias.js'
import {preparar} from './prueba_carga.mjs'
const {hypot,sin,cos,abs}=Math
let semilla=7
Math.random=()=>(semilla=(Math.imul(semilla,1664525)+1013904223)>>>0)/4294967296
const nuevo=ambulancia=>({x:1e5,z:1e5,a:0,marcha:0,exterior:true,ambulancia,obj:{visible:false,rotation:{}},
 contorno:{largo:ambulancia?2.65:2.24,ancho:ambulancia?1.02:.91,centro:0,eje:1.4}})
ambulancias.push(nuevo(true),nuevo(true),nuevo(true))

// Turnos: cada una dura un minuto a la vista. Diez horas de paseo lejos y cerca de un hospital.
function presencia(x,z){
 reiniciarTurnos();const vida=new Map(),cuenta=[0,0,0,0]
 for(let t=0;t<36000;t+=.5){
  darTurnos({x,z},.5)
  for(const q of ambulancias)if(q.turno){const v=(vida.get(q)??60)-.5;if(v>0)vida.set(q,v);else{vida.delete(q);acabarTurno(q)}}
  cuenta[ambulancias.filter(q=>q.turno).length]++
 }
 return cuenta.map(n=>n/72000)
}
assert.ok(cercaDeHospital(-3050,-1090)&&!cercaDeHospital(1000,3000))
const lejos=presencia(1000,3000),cerca=presencia(-3050,-1090)
assert.ok(lejos[1]>.15&&lejos[1]<.45&&!lejos[2],'Lejos de un hospital, una de vez en cuando')
assert.ok(cerca[1]+cerca[2]>.75&&cerca[2]>.05&&!cerca[3],'Junto a un hospital, casi siempre una y a veces dos')

// Cuatro minutos de tráfico con las calles de verdad junto a la Clínica Shaio, con la primera en emergencia.
const codigo=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')
const {cargar,limpiar}=await preparar()
try{
 const X=-3050,Z=-1090,{abrir}=await cargar('ciudad'),datos=[],I=Math.round(X/256),J=Math.round((Z+115)/256)
 for(let i=I-2;i<=I+2;i++)for(let j=J-2;j<=J+2;j++)for(const d of ['','norte/','urbana/']){
  const f=new URL(`../dist/ciudad/${d}${i}_${j}.bin`,import.meta.url)
  if(existsSync(f)){datos.push(abrir(JSON.parse(gunzipSync(readFileSync(f))),i+'_'+j));break}
 }
 const traffic=Array.from({length:43},()=>nuevo(false));traffic.splice(12,0,...ambulancias)
 const deps={cierre,tocaSolido,esperaPaso,pasoDeRuta,offsetPuente,offset94,traffic,cars:[],numeroCarriles,viasTransito94,enCarrilTM:()=>false,cabeAuto:()=>false,
  ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:q.nivelRuta>0?offsetPuente(x,z,a,0)||0:0}),
  permiteParqueoEnDosSentidos:()=>false,prefiereCiclorruta:()=>false,rutaCiclo:()=>false,muestraCiclo:()=>false,moveTraffic(){},mostrarAutos(){},ambulancias,acabarTurno,reiniciarTurnos,
  darTurnos(p,dt){darTurnos(p,dt);for(const q of ambulancias)if(q.turno&&!q.obj.visible)q.emergencia=true}}
 const red=new Function(...Object.keys(deps),codigo+';return {transito,circulando,limpiarTransito}')(...Object.values(deps))
 const p={x:X,z:Z,a:0,aim:0,v:0,velocidad:0};p.movilidad=crearMovilidad(traffic,[]);red.limpiarTransito()
 let urgente=0,n=0,normal=0,m=0,pasos=0,arrimados=0,trancada=0,peor=0
 for(let f=0;f<7200;f++){
  p.a=f/600;red.transito(p,1/30,datos)
  if(f<300)continue
  let quieta=false
  for(const [q,r] of red.circulando){
   if(r.orilla)arrimados++
   if(!q.emergencia){if(!q.ambulancia){normal+=q.marcha;m++}continue}
   urgente+=q.marcha;n++;pasos+=!!r.maniobra?.urgente;quieta||=q.marcha<.5
   for(const o of red.circulando.keys())if(o!==q&&abs((o.nivel||0)-(q.nivel||0))<2){
    const dx=o.x-q.x,dz=o.z-q.z
    assert.ok(abs(dx*sin(q.a)-dz*cos(q.a))>1.4||abs(dx*cos(q.a)+dz*sin(q.a))>1.4,`Encima de otro carro en ${q.x},${q.z}`)
   }
  }
  trancada=quieta?trancada+1/30:0;peor=Math.max(peor,trancada)
 }
 const v=[urgente/n,normal/m].map(v=>+(3.6*v).toFixed(1))
 console.log({lejos:lejos.map(v=>+v.toFixed(2)),cerca:cerca.map(v=>+v.toFixed(2)),emergencia:v[0],demas:v[1],peorEspera:+peor.toFixed(1)})
 assert.ok(n>1000&&v[0]>1.4*v[1],'La de emergencia debe ir bastante más rápido')
 assert.ok(pasos>100&&arrimados>100,'Adelanta y los demás se arriman')
 assert.ok(peor<30,'No se queda trancada con la sirena prendida')
}finally{await limpiar()}
