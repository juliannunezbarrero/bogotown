// Cuándo sale una ambulancia al tráfico y cuál va en emergencia. Hay pocas: de vez en cuando pasa una por
// cualquier barrio y cerca de un hospital casi siempre hay una o dos. transito.js las mueve.
import {hospitales} from './urgencias.js'
const CERCA=600
export const ambulancias=[]
let espera=-1
const entre=(a,b)=>a+(b-a)*Math.random()
export function cercaDeHospital(x,z){
 for(const [,X,Z] of hospitales)if((x-X)**2+(z-Z)**2<CERCA*CERCA)return true
 return false
}
// q.turno: puede circular; q.emergencia: va con sirena y a toda. Al perderse de vista acaba el turno (acabarTurno).
export function darTurnos(p,dt){
 if(!ambulancias.length)return
 let activas=0,libre=null
 for(const q of ambulancias)if(q.turno||q.desplazado===true||q===p.seat)activas++;else libre??=q
 const cerca=cercaDeHospital(p.x,p.z)
 // Lejos de los hospitales la siguiente se cuenta desde que se fue la anterior.
 if(!libre||activas>=(cerca?2:1))return
 // Recién llegado: junto a un hospital sale una de una vez; en el resto de la ciudad, al rato.
 if(espera<0)espera=cerca?0:entre(25,90)
 if(cerca)espera=Math.min(espera,activas?90:15)
 espera=Math.max(0,espera-dt)
 if(espera)return
 libre.turno=true;libre.emergencia=Math.random()<.5
 espera=cerca?entre(35,90):entre(60,150)
}
export function acabarTurno(q){q.turno=q.emergencia=false}
export function reiniciarTurnos(){espera=-1;for(const q of ambulancias)acabarTurno(q)}
