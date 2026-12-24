// node source/semaforos_reales.mjs
// Escribe dist/semaforosDatos.js a partir de la Red Semafórica de la Secretaría
// Distrital de Movilidad (source/datos/red_semaforica.json: longitud, latitud y
// dirección de cada intersección; datos abiertos, noviembre de 2026):
//   oficiales  puntos donde un cruce del juego puede tener semáforo
//   sobrantes  nodos de OSM sin intersección oficial, o que repiten el semáforo
//              de la misma calzada y el mismo sentido en el mismo cruce
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
const {hypot,round,abs,min}=Math,base=new URL('../dist/',import.meta.url)
const red=JSON.parse(readFileSync(new URL('datos/red_semaforica.json',import.meta.url))).map(([lon,lat,nombre])=>{
 const a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585
 return {x:.889*a-.4579*b,z:-.4579*a-.889*b,nombre,postes:[]}
})
const cercana=(x,z)=>{
 let e,d=Infinity
 for(const o of red){const r=hypot(o.x-x,o.z-z);if(r<d){d=r;e=o}}
 return [d,e]
}
// Colocar todos los postes con la lista vacía para conocer su calzada y sentido.
const codigo=readFileSync(new URL('arborizacion.js',base),'utf8'),corte=' if(nodos.length)yield'
assert.ok(codigo.includes(corte))
const {cargar,limpiar,T}=await preparar(true,null,{
 arborizacion:codigo.replace(corte,' return')+'\nexport {equipar}',
 semaforosDatos:'export const haySemaforo=()=>true,sobraSemaforo=()=>false,centroSemaforo=()=>null'})
const nodos=new Map()
try{
 const {abrir}=await cargar('ciudad'),{equipar}=await cargar('arborizacion')
 for(const dir of ['','norte/','urbana/'])for(const archivo of readdirSync(new URL('ciudad/'+dir,base)).sort()){
  if(!/^-?\d+_-?\d+\.bin$/.test(archivo))continue
  const id=archivo.slice(0,-4),[i,j]=id.split('_').map(Number)
  if(dir!==(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''))continue
  const raw=JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+dir+archivo,base))))
  if(!raw[5].some(([t])=>t===1))continue
  for(const [t,x,z] of raw[5])if(t===1&&!nodos.has(x+','+z))nodos.set(x+','+z,{x:x/10,z:z/10})
  const g=new T.Group(),b={g,rod(){},face(){},box(){}}
  for(const _ of equipar(b,abrir(raw,id),1)){}
  for(const l of g.userData.semaforos?.lineas?.values()??[]){
   const n=nodos.get(round(l.origen[0]*10)+','+round(l.origen[1]*10))
   if(n)n.linea=l
  }
 }
}finally{await limpiar()}
const sobrantes=[],lejanos=[]
for(const [clave,n] of nodos){
 const [d,e]=cercana(n.x,n.z)
 n.clave=clave
 if(d<=80)e.postes.push(n)
 else lejanos.push([d,e,n])
}
// Un cruce oficial sin postes puede estar desplazado respecto a OSM.
let desplazados=0
const solos=new Set(red.filter(e=>!e.postes.length))
for(const [d,e,n] of lejanos)if(d<=160&&solos.has(e)){e.postes.push(n);desplazados++}else sobrantes.push(n.clave)
const ajenos=sobrantes.length
// Conservar el primer poste que encuentra el tránsito en cada calzada.
for(const e of red){
 const quedan=[]
 // La dirección varía en curvas. Proyectar respecto al cruce, no al origen del mapa.
 const orden=e.postes.filter(n=>n.linea).map(n=>[(n.linea.x-e.x)*n.linea.u+(n.linea.z-e.z)*n.linea.v,n]).sort((a,b)=>a[0]-b[0])
 for(const [,n] of orden){
  const l=n.linea
  const repite=quedan.some(({linea:q})=>{
   const dx=l.x-q.x,dz=l.z-q.z
   return l.u*q.u+l.v*q.v>.9&&abs(dx*l.v-dz*l.u)<3&&abs(dx*l.u+dz*l.v)<40
  })
  if(repite)sobrantes.push(n.clave)
  else quedan.push(n)
 }
 e.postes=quedan
}
const puntos=red.map(e=>[round(e.x),round(e.z)])
// Los cruces grandes tienen postes lejos del punto oficial: valen también.
for(const e of red)for(const n of e.postes)if(hypot(n.x-e.x,n.z-e.z)>40)puntos.push([round(n.x),round(n.z),20])
puntos.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);sobrantes.sort()
writeFileSync(new URL('semaforosDatos.js',base),`// Generado por source/semaforos_reales.mjs. No editar.
// Red Semafórica, Secretaría Distrital de Movilidad de Bogotá (datos abiertos).
const puntos=${JSON.stringify(puntos)}
const sobrantes=new Set(${JSON.stringify(sobrantes.join(' '))}.split(' '))
const celdas=new Map(),clave=(i,j)=>i*4096+j
for(const p of puntos){
 const k=clave(Math.floor(p[0]/40),Math.floor(p[1]/40))
 if(!celdas.has(k))celdas.set(k,[])
 celdas.get(k).push(p)
}
// Los puntos auxiliares amplían la cobertura, pero no identifican un cruce.
function buscar(x,z,soloCentro){
 const i=Math.floor(x/40),j=Math.floor(z/40)
 let centro,distancia=1600
 for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
  const grupo=celdas.get(clave(i+a,j+b))
  if(!grupo)continue
  for(const p of grupo){
   if(soloCentro&&p.length>2)continue
   const d=(p[0]-x)**2+(p[1]-z)**2,r=p[2]??40
   if(!(d<=r*r))continue
   if(!soloCentro)return p
   if(d<=distancia){centro=p;distancia=d}
  }
 }
 return centro
}
export const haySemaforo=(x,z)=>!!buscar(x,z,false)
export const centroSemaforo=(x,z)=>buscar(x,z,true)
// Nodo de OSM que no corresponde a un semáforo real o repite otro.
export const sobraSemaforo=(x,z)=>sobrantes.has(Math.round(x*10)+','+Math.round(z*10))
`)
console.log({oficiales:red.length,nodos:nodos.size,ajenos,repetidos:sobrantes.length-ajenos,desplazados,quedan:nodos.size-sobrantes.length})
