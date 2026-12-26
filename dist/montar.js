// Montarse a una moto o bicicleta: cadera, pies y manos van a los puestos reales de cada modelo.
// Las coordenadas son las del vehículo: x a la derecha, y arriba, -z adelante.
import {crearAlcance} from './cinematica.js'
const {sin,min,max,PI}=Math
const limitar=x=>max(0,min(1,x))
const suave=(t,desde,hasta)=>{const k=limitar((t-desde)/(hasta-desde));return k*k*(3-2*k)}
const mezclar=(a,b,t)=>a+(b-a)*t

export function crearMontada(T){
 const nuevo=()=>new T.Vector3()
 const raizJ=nuevo(),medioJ=nuevo(),finJ=nuevo()
 const meta=nuevo(),guia=nuevo(),pelvis=nuevo(),local=nuevo(),palma=nuevo()
 const padre=new T.Quaternion(),plano=new T.Quaternion()
 const alcanzar=crearAlcance(T)

 return ({raiz,cadera,espalda,cabeza,lados},{obj,t})=>{
  const puestos=obj?.userData.puestos
  if(!puestos)return
  const [altoSilla,sz]=puestos.cadera,[hx,manoY,manoZ]=puestos.mano,[px,pieY,pieZ]=puestos.pie
  const agarre=suave(t,0,.25),cruce=suave(t,.2,.68),sube=suave(t,.4,.78),sienta=suave(t,.76,1)
  const arco=sin(PI*cruce)
  raiz.updateMatrixWorld(true)
  const aMundo=(v,x,y,z)=>v.set(x,y,z).applyMatrix4(obj.matrixWorld)
  const rumbo=(v,x,y,z)=>v.set(x,y,z).transformDirection(obj.matrixWorld)
  cadera.getWorldPosition(local);obj.worldToLocal(local)
  const dePie=local.y
  lados[0].pie.getWorldPosition(local);obj.worldToLocal(local)
  const tobillo=local.y

  aMundo(pelvis,mezclar(-.42,0,sube),mezclar(mezclar(dePie,max(dePie,altoSilla+.02),sube),altoSilla,sienta),sz)
  const pies=lados.map(l=>l.pie.getWorldQuaternion(l.plano??=plano.clone()))
  cadera.position.copy(cadera.parent.worldToLocal(pelvis))
  espalda.rotateX(.22*agarre+.1*sube);cabeza.rotateX(-.2*agarre)
  cadera.updateMatrixWorld(true)
  // Inclinarse lo necesario para que las manos lleguen al manubrio.
  for(const l of lados){
   const s=l.k<0?1:-1
   aMundo(meta,s*hx,manoY,manoZ)
   const brazo=l.h.getWorldPosition(raizJ).distanceTo(l.c.getWorldPosition(medioJ))+medioJ.distanceTo(l.mano.getWorldPosition(finJ))
   for(let i=0;i<3&&l.h.getWorldPosition(raizJ).distanceTo(meta)>brazo*.97;i++){
    espalda.rotateX(.07*agarre);espalda.updateMatrixWorld(true)
   }
  }
  lados.forEach((l,i)=>{
   const s=l.k<0?1:-1
   if(s>0){
    // La pierna derecha pasa por detrás, por encima del sillín, y baja al otro lado.
    const u=1-cruce,w=2*u*cruce
    const alto=2*(altoSilla+.1)-tobillo,atras=2*(sz+.62)-sz
    aMundo(meta,
     mezclar(-.2*u*u+.32*cruce*cruce,s*px,sienta),
     mezclar(u*u*tobillo+w*alto+cruce*cruce*tobillo,pieY,sienta),
     mezclar(u*u*(sz+.05)+w*atras+cruce*cruce*(sz-.05),pieZ,sienta))
    rumbo(guia,.25,-arco,-1+.65*arco)
   }else{
    aMundo(meta,mezclar(mezclar(-.44,-.25,sube),s*px,sienta),mezclar(tobillo,pieY,sienta),mezclar(sz+.03,pieZ,sienta))
    rumbo(guia,-.2,0,-1)
   }
   alcanzar(l.muslo,l.tibia,l.pie,meta,guia)
   // El pie se conserva plano aunque la pierna se doble.
   l.pie.parent.getWorldQuaternion(padre)
   l.pie.quaternion.copy(padre.invert()).multiply(pies[i])
   l.mano.getWorldPosition(palma)
   aMundo(meta,s*hx,manoY,manoZ).lerp(palma,1-agarre)
   alcanzar(l.h,l.c,l.mano,meta,rumbo(guia,s*.7,-.6,.4))
  })
 }
}
