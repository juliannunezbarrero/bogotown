// Los bordillos del mapa no distinguen el andén del separador. Por un separador
// angosto de autopista no camina nadie: ahí el tramo queda entre dos bordillos.
const {hypot,max,min}=Math
const RAPIDA=3,FRANJA=5,JUNTO=25,CELDA=32
const nunca=()=>false
// Devuelve (x,z,u,v)=>¿separador?, con (x,z) sobre el bordillo y (u,v) su dirección. La franja queda hacia (-v,u).
export function separadores(vias,bordes){
 const rapidas=[],otras=[]
 for(const via of vias??[])for(let i=1;i<via[3].length;i++)(via[1]===RAPIDA?rapidas:otras).push([...via[3][i-1],...via[3][i]])
 if(!rapidas.length)return nunca
 const rejilla=new Map(),clave=(i,j)=>i*4096+j,indice=v=>Math.floor(v/CELDA)
 for(const r of bordes)for(let i=1;i<r.length;i++){
  const [a,b]=r[i-1],[c,d]=r[i]
  for(let j=indice(min(a,c));j<=indice(max(a,c));j++)for(let k=indice(min(b,d));k<=indice(max(b,d));k++){
   if(!rejilla.has(clave(j,k)))rejilla.set(clave(j,k),[])
   rejilla.get(clave(j,k)).push([a,b,c,d])
  }
 }
 const cerca=(l,x,z)=>l.reduce((m,[a,b,c,d])=>{
  const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  return min(m,hypot(x-a-t*u,z-b-t*v))
 },Infinity)
 // ¿Hay otro bordillo a menos de FRANJA, mirando desde este hacia el andén?
 function angosta(x,z,p,q){
  const i0=indice(min(x,x+p*FRANJA)),i1=indice(max(x,x+p*FRANJA)),j0=indice(min(z,z+q*FRANJA)),j1=indice(max(z,z+q*FRANJA))
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const [a,b,c,d] of rejilla.get(clave(i,j))??[]){
   const dx=c-a,dz=d-b,det=dx*q-dz*p
   if(Math.abs(det)<1e-9)continue
   const t=(dx*(b-z)-dz*(a-x))/det,k=(p*(b-z)-q*(a-x))/det
   if(t>.3&&t<FRANJA&&k>=0&&k<=1)return true
  }
  return false
 }
 return (x,z,u,v)=>{
  if(!angosta(x,z,-v,u))return false
  const X=x-v,Z=z+u,d=cerca(rapidas,X,Z)
  return d<JUNTO&&d<cerca(otras,X,Z)
 }
}
