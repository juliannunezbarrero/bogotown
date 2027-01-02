// Un solo reloj para los cuatro accesos del cruce de la 72 con la Cali.
// Verde de giro 30 s; de frente 60 s; amarillo 3 s y despeje 2 s.
// Después de los cuatro turnos hay 10 s peatonales y 2 s de despeje.
export const turnoCali72=65,cicloCali72=272
export function enCruceCali72(x,z){return x>=-6194&&x<=-6176&&z>=855&&z<=871}
export function enZonaCali72(x,z){return x>=-6213&&x<=-6157&&z>=837&&z<=890}
export function accesoCali72(u,v){return ((Math.round(Math.atan2(u,-v)/(Math.PI/2))%4)+4)%4}
// Línea de detención antes de la cebra o del paso verde, mirando al cruce.
export const paradasCali72=[[-6177,885.4],[-6207.2,864.1],[-6192,842.6],[-6167,861.7]]
// Una vez dentro, el vehículo completa el giro aunque encuentre otro nodo
// de la misma intersección o cambie la fase antes de terminar de salir.
export function dentroCali72(x,z){return x>=-6200&&x<=-6170&&z>=849&&z<=879}
// La 72 hacia el oriente no gira a la izquierda hacia el norte por la Cali.
export const permiteGiroCali72=acceso=>acceso!==1
export function faseCali72(t,acceso,giro=false){
 if(giro&&!permiteGiroCali72(acceso))return 0
 const ciclo=((t%cicloCali72)+cicloCali72)%cicloCali72
 if(Math.floor(ciclo/turnoCali72)!==acceso)return 0
 const instante=ciclo-acceso*turnoCali72,verde=giro?30:60
 return instante<verde?2:instante<verde+3?1:0
}
export function peatonCali72(t){const f=((t%cicloCali72)+cicloCali72)%cicloCali72;return f>=260&&f<270?Math.ceil(270-f):0}
export function finAmbarCali72(t,acceso,giro){return Math.floor(t/cicloCali72)*cicloCali72+acceso*turnoCali72+(giro?30:60)+3}
// Los cuatro nodos son una sola intersección. Sólo cuenta una maniobra
// claramente transversal; continuar por el siguiente nodo no es girar.
export function giroCali72(pasos,indice){
 for(let i=indice;i<pasos.length-1;i++){
  const a=pasos[i].s,b=pasos[i+1].s
  if(!enCruceCali72(a.b.x,a.b.z))continue
  const cruz=a.v*b.u-a.u*b.v
  if(cruz>.65)return true
  if(cruz<-.65)return false
 }
 return false
}

// Si hay un vehículo detenido dentro del cruce o justo a la salida de la
// calzada, el siguiente espera antes de la cebra. Quien ya entró puede salir.
export function salidaOcupadaCali72(trafico,q,u,v){
 for(const o of trafico){
  if(o===q||o.obj?.visible===false||Math.abs(o.nivel||0)>.9||(o.marcha??0)>1.5)continue
  const x=o.x,z=o.z
  if(x>=-6199.5&&x<=-6170.5&&z>=849&&z<=878)return true
  const dx=x-q.x,dz=z-q.z,adelante=dx*u+dz*v,lateral=Math.abs(dx*v-dz*u)
  if(adelante>0&&adelante<55&&lateral<6.8&&x>=-6213&&x<=-6157&&z>=837&&z<=890)return true
 }
 return false
}
