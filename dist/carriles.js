// Comprueba las rutas al formarlas. Una persona puede atravesar la
// ciclorruta, pero debe caminar en paralelo por la franja peatonal.
export const ciclorrutas=new Map() // las líneas enteras de cada celda, para las bicicletas (bicisCiclorruta.js)
export function carriles(){
 const celdas=new Map(),tramos=new Map(),clave=(x,z)=>Math.floor(x/32)*2048+Math.floor(z/32)
 function retirar(id){
  ciclorrutas.delete(id)
  const refs=celdas.get(id)
  if(!refs)return
  for(const [k,s] of refs){
   const lista=tramos.get(k)
   lista.delete(s)
   if(!lista.size)tramos.delete(k)
  }
  celdas.delete(id)
 }
 function registrar(id,zonas){
  retirar(id)
  const indices=[],lineas=zonas.filter(([tipo,r])=>tipo===7&&r.length>1).map(([,r])=>r)
  if(lineas.length)ciclorrutas.set(id,lineas)
  for(const [tipo,r] of zonas)if(tipo===7)for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],[a,b]=r[i],dx=a-x,dz=b-z,d2=dx*dx+dz*dz
   if(!d2)continue
   const s={x,z,dx,dz,d2}
   for(let j=Math.floor((Math.min(x,a)-1.6)/32);j<=Math.floor((Math.max(x,a)+1.6)/32);j++)
   for(let k=Math.floor((Math.min(z,b)-1.6)/32);k<=Math.floor((Math.max(z,b)+1.6)/32);k++){
    const indice=j*2048+k
    if(!tramos.has(indice))tramos.set(indice,new Set())
    tramos.get(indice).add(s)
    indices.push([indice,s])
   }
  }
  if(indices.length)celdas.set(id,indices)
 }
 function paralelo(x,z,u,v){
  const lista=tramos.get(clave(x,z))
  if(lista)for(const s of lista){
   const dot=u*s.dx+v*s.dz
   if(dot*dot<s.d2*.5)continue
   const X=x-s.x,Z=z-s.z,t=Math.max(0,Math.min(1,(X*s.dx+Z*s.dz)/s.d2))
   if((X-t*s.dx)**2+(Z-t*s.dz)**2<1.52**2)return true
  }
  return false
 }
 return {registrar,retirar,paralelo}
}

// Conservar la línea original siempre que esté despejada. Sólo en caso de
// conflicto probar los otros dos márgenes del mismo andén de 2,57 m.
export function rutaPeatonal(x,z,u,v,a,b,ancho,bloqueo,paralelo){
 const ruta={A:x-v*ancho,B:z+u*ancho,start:a,fin:a,ancho}
 let conflicto=false
 for(let k=0;k<3;k++){
  if(k&&!conflicto)break
  const d=k===0?ancho:k===1?2.11:.57
  const A=x-v*d,B=z+u*d
  let libre=a
  for(let t=a;t<=b;t+=.57){
   const X=A+t*u,Z=B+t*v
   if(paralelo(X,Z,u,v)){libre=t+.57;conflicto=true;continue}
   if(bloqueo(X,Z,.36,null,false))libre=t+.57
   if(t-libre>ruta.fin-ruta.start){
    ruta.A=A;ruta.B=B;ruta.start=libre;ruta.fin=t;ruta.ancho=d
   }
  }
  if(ruta.fin-ruta.start>b-a-.58)break
 }
 return ruta
}
