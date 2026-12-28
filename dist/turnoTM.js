// Reglas del turno de TransMilenio (conductorTM.js): qué ruta toca, a cuáles estaciones, cuánto tiempo hay y cuánto se
// paga. Sin mallas ni pantalla, para poder probarlas solas.
import {desvio,posar,proyectar} from './marchaTM.js'
import {estacionesTM} from './pisoTM.js'
import {peligroDe} from './peligroTM.js'
const {abs,cos,max,min,round}=Math
const limitar=(x,a,b)=>min(b,max(a,x))
// Hasta dónde se puede estar del eje para empezar, en metros, y cuánto dura lo más largo de un turno.
const CERCA=6.5,TRAMO_MAX=7500
export const PARADAS=[5,6,7,8] // según el rango
export const RANGOS=['Aprendiz','Operador','Operador de confianza','Leyenda de la troncal'],SUBE=[0,3,8,15]
const PAGA=[1,1.1,1.25,1.5]
const abiertas=new Set(estacionesTM.filter(e=>e.abierta).map(e=>+e.id))
export const abre=id=>abiertas.has(+id)

// Las paradas abiertas que siguen desde d, con `k` metros por recorrer. Pasa a la ruta siguiente si es el mismo carril.
export function proximas(r,d,n,tope=TRAMO_MAX){
 const lista=[]
 let base=-d
 for(let v=0;v<4&&lista.length<n;v++){
  for(const [j,parada] of r.paradas.entries()){
   const k=base+parada.d
   if(k<25||!abre(parada.id))continue
   if(k>tope||lista.length>=n)return lista
   lista.push({r,j,parada,k,peligro:peligroDe(parada.id)})
  }
  if(!r.continuo)break
  base+=r.largo;r=r.siguiente
 }
 return lista
}
const pr=[0,0],pose={}
// De las rutas que pasan por aquí y en este sentido, la que para más seguido. Con parecido servicio, la que ya traía el bus.
export function elegirRuta(red,x,z,a,propia,n=6){
 let mejor=null,nota=Infinity
 for(const r of red){
  if(proyectar(r,x,z,0,r.largo,pr)>CERCA+3.5)continue
  const d=pr[0],lado=pr[1]
  if(abs(lado)>CERCA+abs(desvio(r,d)))continue
  posar(r,d,pose)
  if(cos(pose.a-a)<.85)continue
  const paradas=proximas(r,d,n)
  if(paradas.length<3)continue
  const v=paradas.at(-1).k/paradas.length+(n-paradas.length)*250-(r===propia?220:0)
  if(v<nota){nota=v;mejor={r,d,paradas}}
 }
 return mejor
}
// Segundos para llegar a tiempo a una parada que está a k metros: un promedio de 38 km/h más el arranque y la frenada.
export const plazo=k=>k/10.5+13
// Qué tan bien quedó el bus frente a las puertas: 2 perfecto, 1 bien, 0 torcido o corrido.
export const calidadArrimo=error=>abs(error)<1.5?2:abs(error)<4?1:0
export const pagaParada=({pasajeros=0,aTiempo=false,calidad=0})=>5500+350*pasajeros+(aTiempo?1800:0)+[0,400,1200][calidad]
export function liquidar({paradas,propinas=0,animo=80,rango=0,heridos=0,completo=true}){
 const servicio=paradas*PAGA[rango]*(.6+.5*animo/100)*(completo?1:.5)
 return max(0,round((servicio+propinas-5000*heridos)/100)*100)
}
export const estrellasDe=({animo,omitidas=0,heridos=0,aTiempo=0,hechas=1})=>
 limitar(round(1+animo/27+1.2*aTiempo/max(1,hechas)-.8*omitidas-.7*heridos),1,5)
export const rangoDe=turnos=>SUBE.findLastIndex(n=>turnos>=n)
