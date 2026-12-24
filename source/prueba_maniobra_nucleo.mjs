import {murosSector,pasarPorPatio} from '../dist/sedes.js'
import {idEstacion,obstaculosEstacion} from '../dist/estacion69.js'
import {obstaculosObras} from '../dist/obras.js'
import {obstaculosMetro} from '../dist/metro.js'
import {excavado,offsetPaso,permitePaso} from '../dist/desniveles.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {test} from 'node:test'
import {gunzipSync} from 'node:zlib'
import {carriles} from '../dist/carriles.js'
import {hueco94,offset94,permite94} from '../dist/hundido.js'

const dist=new URL('../dist/',import.meta.url)
const leer=n=>readFile(new URL(n,dist),'utf8')
const [fuente,barrio,espacio,sector]=await Promise.all([
 leer('cars.js'),leer('barrio.js'),leer('espacio.js'),readFile(new URL('ciudad/0_0.bin',dist))
])
const bloque=fuente.slice(fuente.indexOf('function avance('),fuente.indexOf('// Tras la primera carga del cupé')).replace(/^export /gm,'')
const carretera=barrio.slice(barrio.indexOf('const axes='),barrio.indexOf('function roads()')).replace(/^export /gm,'')
const mapa=espacio.replace(/^import .*$/gm,'').replace(/^export \{.*\}$/gm,'').replace(/^export /gm,'')
const datos=JSON.parse(gunzipSync(sector))
for(const r of [...datos[0].map(q=>q[3]),...datos[1].map(q=>q[3]),...datos[2].map(q=>q[1]),datos[3]]){
 for(const p of r){p[0]/=10;p[1]/=10}
}
function simular(r,{estrecho=false,cerrar=false,fila=false}={}){
 const {cars,traffic,moveTraffic,enlazarManiobra,posicionCircuito}=new Function(`
  const {PI,sin,cos,hypot,abs}=Math
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),interp=(a,b,t)=>a+(b-a)*t
  const cars=[],traffic=[],ubicarAuto=(q,x,z,a)=>Object.assign(q,{x,z,a})
  ${bloque}
  return {cars,traffic,moveTraffic,enlazarManiobra,posicionCircuito}
 `)()
 const q={r,t:r===4?272:377,marcha:4,obj:{visible:true}}
 const p={x:26,z:-75}
 const carril={x:r===4?-.06:-88.1,z:0}
 posicionCircuito(r,q.t,q);traffic.push(q)
 const fijo={...q,z:q.z-15,t:undefined,marcha:0}
 cars.push(fijo)
 if(fila)for(const hueco of [6.5,13])traffic.push({...fijo,desplazado:true,z:fijo.z-hueco})
 const vacio=()=>{},deps={murosSector,pasarPorPatio,idEstacion,obstaculosEstacion,obstaculosObras,obstaculosMetro,excavado,offsetPaso,permitePaso,cars,traffic,carriles,hueco94,offset94,permite94,walls:[],obstacles:[],
  obstaculosEje93:vacio,obstaculosTorres:vacio,obstaculosNoroccidente:vacio,
  obstaculosAndino:vacio,obstaculosUnilago:vacio,obstaculosParque:vacio}
 const {registrar,cabeAuto}=new Function(...Object.keys(deps),carretera+mapa+'\nreturn {registrar,cabeAuto}')(...Object.values(deps))
 registrar('0_0',datos)
 let cierre
 function calzada(x,z,a,q){
  if(estrecho&&Math.abs(x-fijo.x)>.76)return 1
  if(cierre&&z<cierre.z&&(x-fijo.x)*cierre.lado>1.2)return 1
  return cabeAuto(x,z,a,q)
 }
 enlazarManiobra(calzada)
 let lado=0,maniobro=false,regreso=false,volvioAIntentar=false
 const dt=.015
 for(let i=0;i<2200;i++){
  const {x,z}=q
  moveTraffic(dt,p,i%2===0)
  assert.ok(Math.hypot(q.x-x,q.z-z)<.14,JSON.stringify({i,x,z,q}))
  const s=Math.abs(Math.sin(q.a-fijo.a)),c=Math.abs(Math.cos(q.a-fijo.a))
  for(const auto of [fijo,...traffic.slice(1)]){
   const ancho=.96*(1+c)+2.3*s,largo=2.3*(1+c)+.96*s,dx=auto.x-q.x,dz=auto.z-q.z
   const contacto=Math.abs(dx*Math.sin(q.a)-dz*Math.cos(q.a))<largo&&
   Math.abs(dx*Math.cos(q.a)+dz*Math.sin(q.a))<ancho&&Math.abs(dz)<largo&&Math.abs(dx)<ancho
   assert.equal(contacto,false)
  }
  if(q.maniobra){
   assert.equal(calzada(q.x,q.z,q.a,q),0)
   maniobro=true
   const normal={}
   posicionCircuito(r,q.t,normal)
   lado=Math.max(lado,Math.abs(q.x-normal.x))
   if(cerrar&&!cierre&&lado>.26)cierre={z:q.z-1.6,lado:Math.sign(q.maniobra.lado)}
   if(cierre&&Math.sign(q.maniobra.lado)!==cierre.lado)volvioAIntentar=true
  }else if(maniobro)regreso=true
  if(q.z<fijo.z-(fila?28:17))break
 }
 posicionCircuito(r,q.t,carril)
 return {q,fijo,lado,maniobro,regreso,carril,volvioAIntentar}
}

for(const [r,via] of [[4,'Carrera 16'],[5,'Carrera 17']])test(`${via} rodea el carro detenido y vuelve al carril`,()=>{
 const {q,fijo,lado,maniobro,regreso,carril}=simular(r)
 assert.ok(maniobro&&regreso)
 assert.ok(lado>2.2&&q.z<fijo.z-15)
 assert.ok(Math.abs(q.x-carril.x)<.0001)
})
test('si se cierra un costado, vuelve a su carril e intenta por el otro',()=>{
 const {q,fijo,volvioAIntentar}=simular(4,{cerrar:true})
 assert.ok(volvioAIntentar,JSON.stringify({q,fijo}))
 assert.ok(q.z<fijo.z-15,JSON.stringify({q,fijo}))
})
test('espera si la maniobra no cabe en el ancho de calzada',()=>{
 const {q,fijo,maniobro}=simular(4,{estrecho:true})
 assert.equal(maniobro,false)
 assert.ok(q.z>fijo.z+5.5)
})

test('rodea una fila completa de tres carros y vuelve después del último',()=>{
 const {q,fijo,maniobro,regreso,carril}=simular(4,{fila:true})
 assert.ok(maniobro&&regreso&&q.z<fijo.z-26)
 assert.ok(Math.abs(q.x-carril.x)<.0001)
})
