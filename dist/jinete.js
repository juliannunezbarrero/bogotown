// Quien se monta en una bicicleta o una moto: la misma persona a pie, con sus huesos puestos en el sillín, los puños y los
// pedales. Las poses salen de cicloviaPoses.js, una por fase de la pedalada, se calculan la primera vez que se ven y las
// comparten todos los que llevan ese cuerpo. Aquí no se crea ninguna malla ni textura.
import {esqueleto,ciclista,motorista,tendido,tirado,agachado,dePie,alturaDePie,alturaAgachado,HUESOS} from './cicloviaPoses.js'
const NOMBRES=['Hips','Spine','Chest','Neck','Head',...['L','R'].flatMap(s=>['UpperArm_','LowerArm_','Hand_'].map(n=>n+s)),...['L','R'].flatMap(s=>['UpperLeg_','LowerLeg_','Foot_'].map(n=>n+s))]
const VUELTA=24,PASO=4*HUESOS+3
// Cuánto se ladea hacia el pie que apoya al detenerse, en radianes.
export const LADEO={bici:.12,moto:.07}
// Vueltas del pedal por vuelta de la rueda (rides.js mueve las bielas con la misma).
export const PEDALEO=-.48

// El piloto simple de rides.js sólo se ve si nadie se sentó en su lugar: q.jinete es un personaje completo (accion.js y
// multijugador.js) y q.horneado, una figura de pilotosTrafico.js.
export function mostrarPiloto(q){const d=q.obj.userData;d.jinete=q.jinete?true:q.horneado?'figura':false;d.rider.visible=!!q.tomado&&!d.jinete}
export function sentar(q,si){if(!!q.jinete!==si){q.jinete=si;mostrarPiloto(q);if(!si)q.obj.userData.girarBielas?.()}}

// `g` es el personaje en reposo, sin mover; `poses` es de su modelo.
export function jinete(T,g,{puño},poses){
 g.updateMatrixWorld(true)
 const huesos=NOMBRES.map(n=>g.getObjectByName(n))
 // Sin manos medidas (muñeco de antes) se queda el piloto simple.
 if(!puño||huesos.some(h=>!h))return null
 const v=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4()
 const mundo=huesos.map(h=>h.getWorldQuaternion(new T.Quaternion())),reposo=huesos.map(h=>h.quaternion.clone())
 const padres=huesos.map(h=>huesos.indexOf(h.parent)),fuera=huesos[0].parent
 const haciaCadera=fuera.matrixWorld.clone().invert(),giroFuera=fuera.getWorldQuaternion(new T.Quaternion()).invert()
 // El modelo mira hacia +z y las poses hacia −z.
 const e=esqueleto(huesos.map(h=>{h.getWorldPosition(v);return [-v.x,v.y,-v.z]}),[puño.nudillo,puño.palma])
 function calcular(P){
  const s=new Float32Array(PASO),R=P.R.map((r,i)=>{
   m.set(r[0],r[1],r[2],0,r[3],r[4],r[5],0,r[6],r[7],r[8],0,0,0,0,1);q.setFromRotationMatrix(m)
   return new T.Quaternion(-q.x,q.y,-q.z,q.w).multiply(mundo[i])
  })
  R.forEach((r,i)=>{const p=padres[i];q.copy(p<0?giroFuera:R[p]);if(p>=0)q.invert();q.multiply(r).normalize().toArray(s,4*i)})
  const [x,y,z]=P.J[0];v.set(-x,y,-z).applyMatrix4(haciaCadera).toArray(s,4*HUESOS)
  return s
 }
 function pose(b,i,quieto){
  let lista=poses.get(b.clave);if(!lista)poses.set(b.clave,lista=[])
  return lista[quieto?VUELTA+i:i]??=calcular(b.moto?motorista(e,b,{quieto}):ciclista(e,b,1,i/VUELTA,quieto?{de:'espera'}:{}))
 }
 // Lo que hace al caerse, en el orden de CAIDA; −1 es sentado.
 const SUELTAS=[tendido,tirado,agachado,dePie],suelta=(b,i)=>{
  const sentada=pose(b,0,false)
  return i<0?sentada:poses.get(b.clave)[2*VUELTA+i]??=calcular(SUELTAS[i](e,b))
 }
 const andando=new Float32Array(PASO),detenido=new Float32Array(PASO)
 function mezclar(A,B,k,sale){
  for(let i=0;i<4*HUESOS;i+=4)T.Quaternion.slerpFlat(sale,i,A,i,B,i,k)
  for(let i=4*HUESOS;i<PASO;i++)sale[i]=A[i]+(B[i]-A[i])*k
  return sale
 }
 function enFase(b,vuelta,quieto,sale){
  if(b.moto)return pose(b,0,quieto)
  const t=(vuelta-Math.floor(vuelta))*VUELTA,i=Math.floor(t)%VUELTA
  return mezclar(pose(b,i,quieto),pose(b,(i+1)%VUELTA,quieto),t-Math.floor(t),sale)
 }
 function poner(s){
  for(let i=0;i<HUESOS;i++)huesos[i].quaternion.fromArray(s,4*i)
  huesos[0].position.fromArray(s,4*HUESOS)
 }
 return {
  // `b`: las anclas que arma rides.js. `vuelta`: la del pedal. `parado`: 0 andando, 1 con el pie en el piso.
  montar(b,vuelta,parado){
   let s=parado<1?enFase(b,vuelta,false,andando):null
   if(parado>0){const d=enFase(b,vuelta,true,detenido);s=s?mezclar(s,d,parado,andando):d}
   poner(s)
  },
  // De la pose `de` a la pose `a`, y las alturas de la cadera de pie y en cuclillas.
  alturas:[alturaDePie(e),alturaAgachado(e)],
  caer(b,{de,a,k}){poner(mezclar(suelta(b,de),suelta(b,a),k,andando))},
  // A pie no todos los huesos se vuelven a escribir en cada cuadro.
  bajar(){for(let i=0;i<HUESOS;i++)huesos[i].quaternion.copy(reposo[i])}
 }
}
