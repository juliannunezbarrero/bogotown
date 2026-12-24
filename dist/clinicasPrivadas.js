// Clínicas privadas: Shaio, Marly, Reina Sofía, Méderi, San José, San José Infantil y Méderi Barrios Unidos. Las plantas parten de las huellas de Catastro y
// de la aérea; las fachadas y los letreros se calcaron mirando la calle.
import {shaio} from './clinicaShaio.js'
import {marly} from './clinicaMarly.js'
import {reinaSofia} from './clinicaReinaSofia.js'
import {mederi} from './clinicaMederi.js'
import {sanJose} from './clinicaSanJose.js'
import {sanJoseInfantil} from './clinicaSanJoseInfantil.js'
import {barriosUnidos} from './clinicaBarriosUnidos.js'
import {ambulancias} from './clinicasPiezas.js'
import {instanciarAutos} from './autosQuietos.js'
const clinicas=[shaio,marly,reinaSofia,mederi,sanJose,sanJoseInfantil,barriosUnidos]
const deId=new Map(clinicas.flatMap(c=>c.predios.map(id=>[id,c])))
export const propios=new Set(deId.keys())
export const celdasClinicas=[...new Set(clinicas.flatMap(c=>[c.celda,...c.celdas??[]]))]
export const sustituye=id=>deId.has(id)
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const c of clinicas){
  if(c.celda!==t.id)continue
  const C={b,T,n,altura,base:altura(...c.centro)}
  yield* c.dibujar(C)
  if(n&&c.ambulancias)yield* ambulancias(C,c.ambulancias,mats)
  // Carros del parqueadero propio: [x, z, rumbo, color].
  if(n===2&&c.autos&&b.g)yield* instanciarAutos(b,T,mats,altura,c.autos.map(([x,z,a,k])=>[x,z,a,.2,'logan2',k,0]),n,null,'Parqueadero de la clínica')
 }
}
// Choque propio de los predios cuyo volumen ya no es el de Catastro.
export const huellasCentro=id=>deId.get(id)?.huellas?.[id]??null
export function murosInstitucionales(id,rect){
 for(const c of clinicas)if(c.celda===id){
  for(const m of c.muros??[])rect(...m)
  for(const [x,z,a] of c.ambulancias??[])rect(x,z,2.05,4.9,a)
  for(const [x,z,a] of c.autos??[])rect(x,z,1.8,4.4,a)
 }
}
// Los árboles del censo que quedarían dentro de una marquesina o de una ambulancia.
export function arboladoOnce(id,d){
 for(const c of clinicas)if(c.celda===id){
  const estorba=(x,z)=>(c.ambulancias??[]).some(q=>Math.hypot(q[0]-x,q[1]-z)<3.6)||c.libre?.(x,z)
  d[3]=d[3].filter(([x,z])=>!estorba(x,z))
 }
}
export {clinicas}
