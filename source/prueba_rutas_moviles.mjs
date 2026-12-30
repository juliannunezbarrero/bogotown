import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import {pisoMuelle} from '../dist/lagartos.js'
import {tocaPoste} from '../dist/calzadaCerrada.js'
import {interior127} from '../dist/canal127.js'
import {excavado} from '../dist/desniveles.js'
import {obstaculosLiceo} from '../dist/patioLiceo.js'
import {idEstacion,obstaculosEstacion} from '../dist/estacion69.js'
import {obstaculosObras} from '../dist/obras.js'
import {obstaculosMetro} from '../dist/metro.js'
// node source/prueba_rutas_moviles.mjs
// Compara las rutas en precarga contra la evaluación completa de cada sector.
// Geometría vial, árboles, predios y ciclorrutas del mapa cargados de antemano.
// Se aíslan el tráfico, la decoración del núcleo y el montaje de mallas.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {hueco94,islote94} from '../dist/hundido.js'
import {enCorredor} from '../dist/cierreBavaria.js'
import {invasionTM} from '../dist/carrilTM.js'
import {bloqueoTM} from '../dist/pisoTM.js'
import {altura} from '../dist/relieve.js'
import {carriles,rutaPeatonal} from '../dist/carriles.js'
import {separadores} from '../dist/franjaSeparador.js'
import {obstaculosEje93} from '../dist/eje93.js'
import * as sedes from '../dist/sedes.js'
import {obstaculosTorres} from '../dist/torres.js'
import * as T from '../dist/three.module.min.js'

const base=new URL('../dist/',import.meta.url)
async function fuente(nombre){
 return (await readFile(new URL(nombre+'.js',base),'utf8')).replace(/^import .*$/gm,'')
  .replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
}
for(const id of ['0_7','2_5','-2_-1','4_-9','-1_-2'])await sedes.prepararBase(id)
const {obstaculosAndino,obstaculosUnilago,obstaculosNoroccidente}=sedes
// Evaluar la misma geometría de colisión sin instanciar el renderizador web.
const extraer=async(nombre,funciones)=>new Function(await fuente(nombre)+';return {'+funciones+'}')()
const {murosVirrey}=await extraer('virreyOnce','murosVirrey')
const {murosTavola,obstaculosJapon}=await extraer('japon','murosTavola,obstaculosJapon')
const {obstaculosCefe}=await extraer('felicidad','obstaculosCefe')
const {murosInstitucionales}=await extraer('institucionalOnce','murosInstitucionales')
const murosSector=(id,rect)=>{if(/^[23]_-[456]$/.test(id))murosInstitucionales(id,rect);if(id==='2_2')murosVirrey(rect);if(id==='2_3')murosTavola(rect)}
const pasarPorPatio=(id,rect)=>{
 const fn=id===1362419950?obstaculosJapon:id===1894511491?obstaculosCefe:null
 if(fn)fn(rect)
 return !!fn
}
const {obstaculosParque,ajustarArbolesParque}=new Function(await fuente('parque')+';return {obstaculosParque,ajustarArbolesParque}')()
const deps={tocaPoste,cierre,tocaSolido,esperaPaso,pisoMuelle,murosSector,pasarPorPatio,obstaculosLiceo,idEstacion,obstaculosEstacion,obstaculosObras,obstaculosMetro,carriles,obstaculosParque,obstaculosEje93,obstaculosTorres,obstaculosAndino,obstaculosUnilago,obstaculosNoroccidente,
 cars:[],traffic:[],walls:[],obstacles:[],nearRoad:()=>[99,'']}
const {registrar,bloqueo,carrilParalelo}=new Function(...Object.keys(deps),
 await fuente('espacio')+';return {registrar,bloqueo,carrilParalelo}')(...Object.values(deps))
const mapa=new URL('ciudad/',base),sectores=[]
for(const archivo of await readdir(mapa)){
 if(!/^-?\d+_-?\d+\.bin$/.test(archivo))continue
 const d=JSON.parse(gunzipSync(await readFile(new URL(archivo,mapa))))
 const id=archivo.slice(0,-4),[i,j]=id.split('_').map(Number)
 for(const r of [...d[4],...d[0].map(a=>a[3]),...d[1].map(a=>a[3]),...d[2].map(a=>a[1])])
  for(const p of r){p[0]/=10;p[1]/=10}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 if(id==='2_0')ajustarArbolesParque(d[3],d[2])
 registrar(id,d)
 sectores.push({x:i*256,z:j*256-115,d})
}
const vida=await fuente('vida')
// Quitar únicamente el filtro de precarga en el caso de referencia.
const referencia=vida.replace(/if\(t\.x0>centroX[^\n]*\)continue/,'')
assert.notEqual(referencia,vida)
// La geometría no cambia: cada tramo se resuelve una vez y se cobra en cada uso.
const resueltos=new Map()
function simulacion(codigo,mobile){
 let consultas=0
 const rutaUnica=(...a)=>{
  const clave=a.slice(0,7).join()
  let r=resueltos.get(clave)
  if(!r){const antes=consultas;r={ruta:rutaPeatonal(...a),n:consultas-antes};resueltos.set(clave,r)}
  else consultas+=r.n
  return r.ruta
 }
 const deps={tocaPoste,cierre,tocaSolido,esperaPaso,T,scene:{},interior127,mobile,museoTM:undefined,excavado,hueco94,islote94,enCorredor,invasionTM,bloqueoTM,altura,carrilParalelo,separadores,rutaPeatonal:process.env.PROBAR_A_FONDO?rutaPeatonal:rutaUnica,bloqueo:(x,z,r)=>{consultas++;return bloqueo(x,z,r,null,false)}}
 const paso=new Function(...Object.keys(deps),codigo+`
  return (datos,p,dt)=>{
   const lista=aceras(datos,p)
   tiempo+=dt
   for(const q of lista)if(q.len){q.f=(q.f+dt*q.vel/q.len)%2;q.inicio=tiempo}
   return lista
  }`)(...Object.values(deps))
 return {paso,consultas:()=>consultas}
}
for(const mobile of [true,false]){
 const a=simulacion(referencia,mobile),b=simulacion(vida,mobile)
 let pasos=0,candidatas=0
 function probar(p){
  const datos=sectores.filter(o=>Math.hypot(Math.max(0,Math.abs(o.x-p.x)-128),
   Math.max(0,Math.abs(o.z-p.z)-128))<135).map(o=>o.d)
  const todas=a.paso(datos,p,.036),locales=b.paso(datos,p,.036)
  assert.deepEqual(locales,todas)
  pasos++;candidatas+=locales.length
 }
 for(const {x,z} of sectores){
  probar({x,z})
  probar({x:x-8,z:z+10})
  probar({x:x+76,z:z-70})
  probar({x:x+105,z:z-128})
 }
 for(let i=0;i<1700;i++)probar({x:-900+i,z:-130+95*Math.sin(i/130)})
 assert.equal(sectores.length,529)
 assert.ok(candidatas>100000&&b.consultas()<a.consultas()*.3)
 console.log({mobile,pasos,candidatas,antes:a.consultas(),despues:b.consultas()})
}
