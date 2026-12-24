// Comprueba todas las estaciones troncales vigentes contra la planta real.
//   node source/prueba_estacionesTM.mjs [--detalle] [--json salida.json]
// Para cada estación abierta: trazado del carril, asiento del andén sobre el
// relieve, bus arrimado a las puertas en los dos sentidos, camino a pie desde
// la calle hasta cada grupo de andenes y personas adentro.
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {readFile,writeFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {ACERA,ANDEN,bloqueoTM,contiene,cotaPiso,estacionesTM,muroTM,piezaEn,pisoTM,sueloDe} from '../dist/pisoTM.js'
import {estacionesElevadas} from '../dist/crucesZonas.js'
import {offsetPuente} from '../dist/viaductos.js'
import {pasarelas} from '../dist/pasarelas.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {abs,atan2,cos,hypot,max,min,sin}=Math
const detalle=process.argv.includes('--detalle')
// Tolerancias explícitas, en metros.
const TOL={carril:.8,costado:[.05,.35],asiento:[.75,1.9],puente:.12}
await cargarRelieve()
const fallas=[],falla=(e,tipo,texto)=>fallas.push({id:e.id,nombre:e.nombre,tipo,texto})
const abiertas=estacionesTM.filter(e=>e.abierta),cerradas=estacionesTM.filter(e=>!e.abierta)
assert.equal(estacionesTM.length,152);assert.equal(abiertas.length,145);assert.equal(cerradas.length,7)
const recorridos=existsSync(new URL('recorridosTM.js',dist))?(await import('../dist/recorridosTM.js')).recorridosTM:[]
const pasajeros=existsSync(new URL('pasajerosTM.js',dist))?await import('../dist/pasajerosTM.js'):null
const paradas=new Map()
for(const r of recorridos)for(const p of r.paradas){
 if(!paradas.has(p.id))paradas.set(p.id,[])
 paradas.get(p.id).push({...p,r})
}
function pose(r,d){
 let s=0
 for(let i=1;i<r.puntos.length;i++){
  const [x,z]=r.puntos[i-1],[X,Z]=r.puntos[i],l=hypot(X-x,Z-z)
  if(s+l>=d||i===r.puntos.length-1){const t=(d-s)/l;return [x+(X-x)*t,z+(Z-z)*t,atan2(X-x,z-Z)]}
  s+=l
 }
}
const escena=new T.Scene(),puente=pasarelas(T,escena,altura)
const superior=(x,z,h)=>{
 const a=puente.piso(x,z,h),b=pisoTM(x,z,h,altura)
 return !a?b:!b?a:abs(a-h)<abs(b-h)?a:b
}
// Camino a pie. Inunda el piso desde la boca hacia adentro (andenes) y desde
// la misma boca hacia afuera (calle), con pasos de 45 cm y el radio del jugador.
const PASO=.45,RADIO=.24
function inundar(x0,z0,h0,parar,tope=90000){
 const vistos=new Set(),cola=[[0,0,h0]]
 const k=(i,j,h)=>i+','+j+','+Math.round(h/1.2)
 vistos.add(k(0,0,h0))
 for(let n=0;n<cola.length&&n<tope;n++){
  const [i,j,h]=cola[n],x=x0+i*PASO,z=z0+j*PASO
  if(parar(x,z,h))return true
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const X=x+a*PASO,Z=z+b*PASO,previo=h+altura(x,z)-altura(X,Z),H=superior(X,Z,previo)
   if(!(H>.01))continue
   const c=k(i+a,j+b,H)
   if(vistos.has(c)||pisoTM(X,Z,previo,altura)&&!puente.piso(X,Z,previo)&&muroTM(X,Z,RADIO))continue
   vistos.add(c);cola.push([i+a,j+b,H])
  }
 }
 return false
}
const resumen=[]
for(const e of abiertas){
 const [a,b,c,d]=e.caja
 const paginas=[];for(let x=a-260;x<=c+520;x+=380)for(let z=b-260;z<=d+520;z+=380)paginas.push(cargarPagina(x,z))
 await Promise.all(paginas)
 const f={id:e.id,nombre:e.nombre}
 // La que va sobre un puente vial se mide contra la losa que tiene debajo, la misma que pisa el jugador; no contra la calle de abajo.
 const sobre=estacionesElevadas[e.id]?(x,z)=>{
  // El piso del juego deja libres 36 cm junto a cada borde: donde se juntan dos losas se mira a medio paso.
  const cota=sueloDe(e,altura)(x,z)-altura(x,z)
  return [0,-.6,.6].map(l=>{const X=x+cos(e.a)*l,Z=z+sin(e.a)*l;return offsetPuente(X,Z,e.a,cota,true)&&offsetPuente(X,Z,e.a,cota,true)+altura(X,Z)-altura(x,z)}).sort((a,b)=>abs(a-cota)-abs(b-cota))[0]
 }:()=>0
 // Asiento: el andén ni flota ni se entierra en ninguna muestra de un metro.
 let menor=9,mayor=-9
 for(const p of e.piezas){
  const [a,b,c,d]=p.caja
  for(let x=a+.5;x<c;x+=1.5)for(let z=b+.5;z<d;z+=1.5)if(contiene(p.puntos,x,z)){
   const q=p.entrada,adentro=q?-((x-q[0])*sin(q[2])-(z-q[1])*cos(q[2])):99
   if(p.rampa&&adentro<p.rampa)continue
   const h=cotaPiso(e,p,x,z,altura)-altura(x,z)-sobre(x,z);menor=min(menor,h);mayor=max(mayor,h)
  }
 }
 f.asiento=[+menor.toFixed(2),+mayor.toFixed(2)]
 if(menor<TOL.asiento[0]||mayor>TOL.asiento[1])falla(e,'asiento',`andén entre ${menor.toFixed(2)} y ${mayor.toFixed(2)} m sobre el terreno`)
 // Buses frente a las puertas.
 const ps=paradas.get(e.id)??[],bordes=e.bordes.filter(b=>b[0]===2)
 f.paradas=ps.length;f.rumbos=new Set(ps.map(p=>Math.round(((pose(p.r,p.d)[2]-e.a)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/Math.PI)%2)).size
 let peor=0
 for(const p of ps){
  const [x,z,g]=pose(p.r,p.d),X=x+cos(g)*(p.lateral+p.lado*1.29),Z=z+sin(g)*(p.lateral+p.lado*1.29)
  let m=9
  for(const [,x,z,u,v] of bordes){const L=hypot(u-x,v-z),t=((X-x)*(u-x)+(Z-z)*(v-z))/L;if(t>1&&t<L-1)m=min(m,abs((X-x)*(v-z)-(Z-z)*(u-x))/L)}
  peor=max(peor,m)
  if(m<TOL.costado[0]||m>TOL.costado[1])falla(e,'puertas',`${p.r.nombre}: costado a ${m.toFixed(2)} m del borde`)
 }
 f.costado=+peor.toFixed(2)
 if(recorridos.length&&!ps.length)falla(e,'buses','ningún recorrido para aquí')
 // A pie: cada grupo desde alguna boca, y cada boca desde la calle.
 const grupos=new Set()
 for(const q of e.entradas){
  const p=e.piezas[q[5]],x=q[0]-sin(q[2])*.35,z=q[1]+cos(q[2])*.35
  const losa=sobre(x,z),h=pisoTM(x,z,losa+(q[4]||!p.rampa?ANDEN:ACERA),altura,1.2)
  if(!h){falla(e,'boca','sin piso en la boca');continue}
  let calle
  if(q[4]){
   puente.piso(x,z,h)
   const X=q[0]+sin(q[2])*.3,Z=q[1]-cos(q[2])*.3,H=puente.piso(X,Z,h)
   if(!(H>0)){falla(e,'puente','el puente no llega a la boca');calle=false}
   else calle=inundar(X,Z,H,(x,z,h)=>h<.45&&!piezaEn(e,x,z))
  }else{
   const X=q[0]+sin(q[2])*.6,Z=q[1]-cos(q[2])*.6
   calle=h-losa<=.53&&!bloqueoTM(X,Z,RADIO)
  }
  if(!calle){falla(e,'calle',(q[4]?'puente':'rampa')+' sin salida a la calle');continue}
  for(const g of e.grupos.keys())if(!grupos.has(g)&&inundar(x,z,h,(x,z)=>{const p=piezaEn(e,x,z);return p&&p.grupo===g&&(p.tipo===0||p.tipo===5||!e.piezas.some(q=>q.grupo===g&&(q.tipo===0||q.tipo===5)))}))grupos.add(g)
 }
 f.accesos=e.entradas.length;f.grupos=grupos.size+'/'+e.grupos.length
 if(grupos.size<e.grupos.length)falla(e,'camino',`se llega a ${grupos.size} de ${e.grupos.length} grupos de andenes`)
 resumen.push(f)
}
if(pasajeros?.plazasTM)for(const e of abiertas){
 const n=pasajeros.plazasTM(e,altura,.5).length;resumen.find(f=>f.id===e.id).personas=n
 if(n<4)falla(e,'personas',`${n} personas a mediodía`)
}
const tipos={};for(const f of fallas)tipos[f.tipo]=(tipos[f.tipo]??0)+1
console.log({estaciones:abiertas.length,cerradas:cerradas.length,recorridos:recorridos.length,conFalla:new Set(fallas.map(f=>f.id)).size,tipos})
if(detalle)for(const f of fallas)console.log(f.id,f.nombre,'·',f.tipo,'·',f.texto)
const i=process.argv.indexOf('--json');if(i>0)await writeFile(process.argv[i+1],JSON.stringify({resumen,fallas}))
assert.ok(recorridos.length,'Faltan los recorridos')
assert.ok(pasajeros?.plazasTM,'Faltan los pasajeros')
assert.equal(fallas.length,0,'Estaciones con fallas; ver --detalle')
