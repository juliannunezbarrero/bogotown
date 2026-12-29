// En qué parada conviene bajarse para llegar a un punto del mapa.
const {hypot,min}=Math
// Solo vale la pena si el bus acerca de verdad: menos de la mitad del camino que falta desde aquí.
const ACERCA=.5
// Y si desde la parada se puede seguir a pie, en metros.
const A_PIE=2000
// `desde` es la posición de la parada actual en el recorrido; `meta`, [x,z]. Devuelve {i,nombre,metros} o null.
export function bajada(r,desde,meta){
 const aqui=r.paradas[desde]
 if(!meta||!aqui)return null
 let mejor=null,menor=min(A_PIE,ACERCA*hypot(aqui.x-meta[0],aqui.z-meta[1]))
 for(let i=desde+1;i<r.paradas.length;i++){
  const s=r.paradas[i],d=hypot(s.x-meta[0],s.z-meta[1])
  if(d<menor){menor=d;mejor=i}
 }
 return mejor===null?null:{i:mejor,nombre:r.paradas[mejor].nombre,metros:menor}
}
