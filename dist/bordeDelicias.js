// Faldones del borde oriental, detrás de la Calle 60 (8_14) y del Politécnico (8_16): el suelo de la cuadra termina hasta 40 m
// por encima de la malla de los cerros y, desde el aire, se veía la hoja cortada. Bajan del borde hasta quedar por debajo de
// esa malla. Cada uno va de a hacia c, con el vacío a la izquierda.
import {lejana} from './relieve.js'
import {sectorUrbano} from './urbana.js'
export const faldones={
 '8_14':[[[1920,3341],[2176,3341]],[[2176,3341],[2176,3597]]],
 '8_16':[[[2176,3853],[2176,4109]]]
}
// Prado del norte oriental, donde el mapa se acaba en terreno llano (Jardines de Paz, Rosario y Casamata). Desde la calle, entre el borde
// de la cuadra y la malla de los cerros, que se descarta a menos de 215 m del ojo y se hunde hasta los 380, no había nada: una cuña
// blanca al ras del pasto. Cada cuadra dibuja las vecinas que faltan: del borde bajan en 64 m hasta quedar justo por debajo de la malla.
export const praderas={
 '-14_-44':['-14_-45','-14_-46','-13_-45','-13_-46','-12_-45'],'-13_-43':['-13_-44','-12_-44','-11_-44','-12_-43','-11_-43'],
 '-13_-42':['-12_-42','-11_-42','-10_-42'],'-13_-41':['-12_-41','-11_-41','-12_-40','-11_-40']
}
const esta=(i,j)=>sectorUrbano(i,j)
function pradera(b,id,n,altura){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,N=n===2&&[[-1,0],[1,0],[0,-1],[0,1]].some(([a,c])=>esta(i+a,j+c))?8:4,L=256/N
 // Junto a una cuadra que existe manda su relieve; lejos de ella, la malla lejana menos 40 cm.
 const V=(u,v)=>{
  const x=X+u*L,z=Z+v*L;let d=1e9
  for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if((a||c)&&esta(i+a,j+c)){const x0=X+a*256,z0=Z+c*256;d=Math.min(d,Math.hypot(Math.max(0,x0-x,x-x0-256),Math.max(0,z0-z,z-z0-256)))}
  const w=Math.min(1,d/64),h=altura(x,z);return [x,(lejana(x,z)-.4-h)*w+.07*(1-w),z]
 }
 for(let u=0;u<N;u++)for(let v=0;v<N;v++)b.face('grass',[V(u,v),V(u,v+1),V(u+1,v+1),V(u+1,v)],0x99d49d,[u*L/7,v*L/7,u*L/7,(v+1)*L/7,(u+1)*L/7,(v+1)*L/7,(u+1)*L/7,v*L/7])
 // Faldón corto contra la cuadra vecina: donde el pasto de acá queda más alto que el de allá, tapa la rendija.
 if(N===8)for(const [a,c,P] of [[-1,0,q=>[0,N-q]],[1,0,q=>[N,q]],[0,-1,q=>[q,0]],[0,1,q=>[N-q,N]]])if(esta(i+a,j+c))for(let q=0;q<N;q++){
  const A=V(...P(q)),B=V(...P(q+1));b.face('grass',[A,B,[B[0],B[1]-1.4,B[2]],[A[0],A[1]-1.4,A[2]]],0x99d49d,[0,0,L/7,0,L/7,.2,0,.2])
 }
}
export function dibujar(b,t,n,datos,altura){
 for(const id of praderas[t.id]??[])pradera(b,id,n,altura)
 const paso=[32,16,8][n],pie=(x,z)=>Math.min(altura(x,z),lejana(x,z))-23-altura(x,z)
 for(const [[x0,z0],[x1,z1]] of faldones[t.id]??[]){
  const l=Math.hypot(x1-x0,z1-z0),u=(x1-x0)/l,v=(z1-z0)/l
  for(let s=0;s<l;s+=paso){
   const e=s+paso,A=[x0+u*s,z0+v*s],C=[x0+u*e,z0+v*e],a=pie(...A),c=pie(...C)
   b.face('grass',[[A[0],a,A[1]],[A[0],.14,A[1]],[C[0],.14,C[1]],[C[0],c,C[1]]],0x54754f,[s/7,a/7,s/7,0,e/7,0,e/7,c/7])
  }
 }
}
