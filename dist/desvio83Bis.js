// Demarcación del desvío de la Calle 72 a la Transversal 83 Bis.
// Complementa el trazado de la red vial con pintura y acabado del separador.
export const sustituye=()=>false
export function* dibujar(b,t,n){
 if(t.id!=='-24_4'||!n)return
 const linea=(a,c,ancho=.12)=>{
  const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz),x=-dz/l*ancho/2,z=dx/l*ancho/2
  b.face('paint',[[a[0]+x,.208,a[1]+z],[c[0]+x,.208,c[1]+z],[c[0]-x,.208,c[1]-z],[a[0]-x,.208,a[1]-z]],0xe1e0d7)
 }
 // Punta entre las dos trayectorias y dos chevrones junto al separador.
 const punta=[-6025.4,891.6],iz=[-6032.4,885.6],de=[-6030.6,887.8]
 linea(punta,iz,.18);linea(punta,de,.18)
 for(const [a,c] of [[[-6028.4,888.8],[-6029.7,888.2]],[[-6030.1,887.4],[-6031.4,886.8]]])linea(a,c,.42)
 yield
 if(n===2){
  // Tachas pequeñas agrupadas en el extremo de la punta pintada.
  for(let fila=0;fila<4;fila++)for(let col=0;col<3;col++){
   const x=-6029.35-fila*.55-col*.23,z=888.35-fila*.43+col*.18,s=.055
   b.face('paint',[[x-s,.21,z-s],[x-s,.21,z+s],[x+s,.21,z+s],[x+s,.21,z-s]],0xe8ded0)
  }
 }
 yield
}
