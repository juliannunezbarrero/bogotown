// Andenes, separadores, arbolado y riel de la Av. NQS (Carrera 30), de la Calle 92 a la Calle 26.
// Las franjas las mide source/nqs/andenes.mjs entre la losa del motor y las fachadas (dist/nqsDatos.js).
import {nqs} from './nqsDatos.js'
import {dibujarRieles} from './crucesEspeciales.js'
export const celdasNqs=Object.keys(nqs)
const adoquin=0xc8a693,banda=0xb6c1cf,junta=0x9aa3ad,pasto=0x99d49d
const metal=0x4b545a,madera=0x7b6250,concreto=0xaaa69b,reja=0x2f4a3b
const {cos,sin,hypot}=Math

// Recorre una franja devolviendo sus paños [interior a, interior b, exterior b, exterior a].
export function* panos([,...q]){
 let o=q.slice(0,4)
 for(let k=4;k<q.length;k+=4){
  const n=o.map((v,m)=>v+q[k+m])
  yield [[o[0]/10,o[1]/10],[n[0]/10,n[1]/10],[n[2]/10,n[3]/10],[o[2]/10,o[3]/10]]
  o=n
 }
}
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]

export function* dibujar(b,t,n){
 const c=nqs[t.id]
 if(!c)return
 const cara=(m,color,p,y,rep)=>{
  // Normal hacia arriba sin depender del sentido del sardinel.
  const s=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])
  const r=s>0?[...p].reverse():p
  b.face(m,r.map(([x,z])=>[x,y,z]),color,r.flatMap(([x,z])=>[x/rep,z/rep]))
 }
 let i=0,trabajo=0
 for(const f of c.f){
  const verde=f[0]===1,y=verde?.262:.274
  for(const p of panos(f)){
   cara(verde?'grass':'pavers',verde?pasto:adoquin,p,y,verde?6.3:2.08)
   // Canto exterior: cierra el escalón contra el suelo de fondo.
   const [,,B,A]=p
   for(const [u,v] of n?[[A,B],[B,A]]:[])b.face('solid',[[u[0],.04,u[1]],[u[0],y,u[1]],[v[0],y,v[1]],[v[0],.04,v[1]]],verde?0x5d6b4c:0x8b7a6d)
   const ancho=hypot(p[3][0]-p[0][0],p[3][1]-p[0][1])
   if(!verde&&n&&ancho>1){
    // Hilada de remate junto a la losa y banda gris transversal cada tres paños.
    const g=.32/ancho
    cara('paving',banda,[p[0],p[1],mezcla(p[1],p[2],g),mezcla(p[0],p[3],g)],y+.005,2.9)
    if(i%3===0){
     const l=Math.max(.1,hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])),w=Math.min(.5,.7/l)
     cara('paving',junta,[p[0],mezcla(p[0],p[1],w),mezcla(p[3],p[2],w),p[3]],y+.008,2.9)
    }
   }
   i++
   if(++trabajo===40){trabajo=0;yield}
  }
 }
 yield
 for(const [x,z,,,alcorque] of n?c.a:[])if(alcorque){
  const q=[[x-.62,z-.62],[x+.62,z-.62],[x+.62,z+.62],[x-.62,z+.62]]
  cara('solid',0x8f5b45,q,.288,1)
  cara('solid',0x4a3d30,q.map(([a,d])=>[x+(a-x)*.8,z+(d-z)*.8]),.296,1)
 }
 for(const [x,z,X,Z] of c.r)yield* dibujarRieles(b,[[x,z],[X,Z]],n)
 for(const [x,z,X,Z] of c.v){
  const l=hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),mx=(x+X)/2,mz=(z+Z)/2
  b.box('solid',0x8f5b45,mx,.42,mz,l+.02,.76,.2,a)
  for(const y of n?[.98,2.3]:[1.6])b.box('solid',reja,mx,y,mz,l+.02,n?.06:1.3,n?.05:.02,a)
  b.box('solid',reja,x,1.4,z,.09,2,.09,a)
  if(n===2)for(let s=.16;s<l;s+=.16){const w=s/l;b.rod('solid',reja,[x+(X-x)*w,.8,z+(Z-z)*w],[x+(X-x)*w,2.42,z+(Z-z)*w],.012,.012,3)}
  if(++trabajo===12){trabajo=0;yield}
 }
 if(n!==2)return
 for(const [tipo,x,z,a] of c.m){
  const P=(s,w)=>[x+cos(a)*s-sin(a)*w,z+sin(a)*s+cos(a)*w]
  const caja=(m,color,s,w,y,L,h,d)=>{const [X,Z]=P(s,w);b.box(m,color,X,y,Z,L,h,d,a)}
  if(tipo===0){
   for(const s of [-.7,.7])caja('cement',concreto,s,0,.49,.22,.42,.46)
   for(const w of [-.16,0,.16])caja('solid',madera,0,w,.73,1.9,.06,.13)
  }else if(tipo===1){
   b.rod('steel',metal,[x,.28,z],[x,1.2,z],.045,.045,5)
   b.rod('steel',0x8d9698,[x,.5,z],[x,1.14,z],.2,.23,8)
  }else for(const s of [-.8,0,.8]){
   for(const w of [-.36,.36])caja('steel',metal,s,w,.66,.06,.76,.06)
   caja('steel',metal,s,0,1.04,.06,.06,.78)
  }
 }
}
export function arboladoOnce(id,d){
 const c=nqs[id]
 if(!c)return
 for(const [x,z,h,tipo] of c.a)if(!d[3].some(a=>hypot(a[0]-x,a[1]-z)<3))d[3].push([x,z,h,tipo])
}
export function murosInstitucionales(id,rect){
 for(const [x,z,X,Z] of nqs[id]?.v??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.22,Math.atan2(Z-z,X-x))
 for(const [tipo,x,z,a] of nqs[id]?.m??[]){
  if(tipo===0)rect(x,z,1.9,.5,a)
  else if(tipo===1)rect(x,z,.4,.4,a)
  else rect(x,z,1.7,.78,a)
 }
}
