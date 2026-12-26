// Bajarse del carro: girar hacia la puerta, sacar una pierna y la otra, sentarse en el borde y levantarse.
// Subirse es lo mismo al revés. k va de 0 (al volante) a 1 (afuera, de pie).
// Coordenadas del carro: x a la derecha, y arriba, -z adelante.
import {crearAlcance} from './cinematica.js'
const {sin,cos,min,max,PI}=Math
const limitar=x=>max(0,min(1,x))
export const suave=(k,desde,hasta)=>{const t=limitar((k-desde)/(hasta-desde));return t*t*(3-2*t)}
const mezclar=(a,b,t)=>a+(b-a)*t

// Cada columna es un instante. Las x se miden desde la rueda izquierda.
const K=    [0,  .18,  .32,  .46,  .62,  .8,   1]
const CAD_X=[.33,.22,  .06,  -.06, -.34, -.52, -.55]
const CAD_Y=[0,  .02,  .03,  .02,  .14,  0,    0]
const DE_PIE=[0, 0,    0,    0,    .35,  1,    1]
const CAD_Z=[.1, .08,  .06,  .05,  .03,  -.02, 0]
const IZQ_X=[.22,-.2,  -.48, -.5,  -.52, -.55, -.55]
const IZQ_Y=[.28,.36,  .09,  .09,  .09,  .09,  .09]
const IZQ_Z=[-.42,-.38,-.12, -.02, .1,   .1,   .1]
const DER_X=[.48,.45,  .28,  -.2,  -.46, -.52, -.55]
const DER_Y=[.28,.28,  .34,  .42,  .09,  .09,  .09]
const DER_Z=[-.42,-.42,-.46, -.46, -.36, -.14, -.1]
const INCLINA=[.05,.25,.42,  .55,  .62,  .08,  0]
const AGACHA=[0,  .2,  .35,  .4,   .25,  0,    0]

// Curva continua: la velocidad no se corta en cada instante.
function curva(v,k){
 let i=0
 while(i<K.length-2&&k>K[i+1])i++
 const h=K[i+1]-K[i],t=limitar((k-K[i])/h),t2=t*t,t3=t2*t
 const m0=i?(v[i+1]-v[i-1])/(K[i+1]-K[i-1]):0,m1=i<K.length-2?(v[i+2]-v[i])/(K[i+2]-K[i]):0
 return (2*t3-3*t2+1)*v[i]+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*v[i+1]+(t3-t2)*h*m1
}

// Hacia dónde mira: al frente, hacia afuera y al final de cara al carro para cerrar.
export const giroDe=k=>-PI/2*suave(k,.04,.46)+PI*suave(k,.8,1)

export function crearSentada(T){
 const nuevo=()=>new T.Vector3()
 const meta=nuevo(),guia=nuevo(),local=nuevo(),pelvis=nuevo(),palma=nuevo()
 const padre=new T.Quaternion(),plano=new T.Quaternion()
 const alcanzar=crearAlcance(T)

 return ({raiz,cadera,espalda,cabeza,lados},{obj,k,via,silla,adelante=0,fuera})=>{
  if(!obj)return
  raiz.updateMatrixWorld(true)
  const aMundo=(v,x,y,z)=>v.set(x,y,z).applyMatrix4(obj.matrixWorld)
  const rumbo=(v,x,y,z)=>v.set(x,y,z).transformDirection(obj.matrixWorld)
  cadera.getWorldPosition(local);obj.worldToLocal(local)
  const dePie=local.y
  const giro=giroDe(k),frenteX=sin(giro),frenteZ=-cos(giro),izqX=-cos(giro),izqZ=-sin(giro)
  obj.worldToLocal(local.set(fuera.x,obj.position.y,fuera.z))
  const sale=suave(k,.8,1),dentro=curva(DE_PIE,k)
  const fx=local.x,fz=local.z
  // En una cabina alta los pies arrancan más arriba y bajan al sacarlos.
  const alza=max(0,silla-.56),piso=(desde,hasta)=>alza*(1-suave(k,desde,hasta))
  aMundo(pelvis,mezclar(-via+curva(CAD_X,k),fx,sale),mezclar(silla+curva(CAD_Y,k),dePie,dentro),mezclar(curva(CAD_Z,k)+adelante,fz,sale))
  const pies=lados.map(l=>l.pie.getWorldQuaternion(l.plano??=plano.clone()))
  cadera.position.copy(cadera.parent.worldToLocal(pelvis))
  espalda.rotateX(curva(INCLINA,k));cabeza.rotateX(curva(AGACHA,k)-curva(INCLINA,k)*.5)
  cadera.updateMatrixWorld(true)
  lados.forEach((l,i)=>{
   const izquierdo=l.k>0,s=izquierdo?1:-1
   if(izquierdo)aMundo(meta,mezclar(-via+curva(IZQ_X,k),fx+izqX*.11,sale),curva(IZQ_Y,k)+piso(.2,.42),mezclar(curva(IZQ_Z,k)+adelante,fz+izqZ*.11,sale))
   else aMundo(meta,mezclar(-via+curva(DER_X,k),fx-izqX*.11,sale),curva(DER_Y,k)+piso(.45,.66),mezclar(curva(DER_Z,k)+adelante,fz-izqZ*.11,sale))
   alcanzar(l.muslo,l.tibia,l.pie,meta,rumbo(guia,frenteX+izqX*s*.2,.25,frenteZ+izqZ*s*.2))
   l.pie.parent.getWorldQuaternion(padre)
   l.pie.quaternion.copy(padre.invert()).multiply(pies[i])
   // Al volante las manos van en el timón y lo sueltan al empezar a girar.
   const timon=1-suave(k,0,.22)
   if(timon){
    l.mano.getWorldPosition(palma)
    aMundo(meta,-via+.33-s*.17,silla+.36,-.36+adelante).lerp(palma,1-timon)
    alcanzar(l.h,l.c,l.mano,meta,rumbo(guia,-s*.7,-.7,.3))
   }
  })
 }
}
