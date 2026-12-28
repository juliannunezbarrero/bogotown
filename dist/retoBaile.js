// Reto de baile: flechas que caen con la música. Solo la cuenta; el dibujo y
// las teclas están en salsoteca.js. Los tiempos van en pulsos de la canción.
export const LADOS=['izquierda','abajo','arriba','derecha']
const PERFECTO=.085,BIEN=.18 // segundos de margen
export const PREMIOS=[[.85,8000],[.6,4000]]
export function reto({desde,ppm,cada,azar=Math.random,total=36}){
 const P=60/ppm,notas=[]
 let p=desde,previo=-1
 for(let i=0;i<total;i++){
  let lado=Math.floor(azar()*4)
  // Nada de tres seguidas iguales, que se leen como una sola.
  if(lado===previo&&lado===notas[i-2]?.lado)lado=(lado+1)%4
  notas.push({p,lado,estado:null});previo=lado
  // Cada cuatro flechas, un respiro.
  p+=cada*(i%4===3?2:1)
 }
 let racha=0,mejor=0,puntos=0,i0=0
 const fallar=q=>{q.estado='fallo';racha=0}
 return {
  notas,fin:notas.at(-1).p+cada*2,
  // La flecha más cercana de ese lado. Devuelve cómo salió, o null si no había.
  pulsar(lado,pulso){
   let q=null
   for(let i=i0;i<notas.length&&(notas[i].p-pulso)*P<BIEN;i++)
    if(!notas[i].estado&&notas[i].lado===lado&&Math.abs(notas[i].p-pulso)*P<=BIEN){q=notas[i];break}
   if(!q){racha=0;return null}
   const bien=Math.abs(q.p-pulso)*P
   q.estado=bien<=PERFECTO?'perfecto':'bien'
   puntos+=bien<=PERFECTO?1:.7;racha++;mejor=Math.max(mejor,racha)
   return q.estado
  },
  // Las que pasaron de largo. true cuando se acabó.
  avanzar(pulso){
   while(i0<notas.length&&(notas[i0].estado||(pulso-notas[i0].p)*P>BIEN)){if(!notas[i0].estado)fallar(notas[i0]);i0++}
   return pulso>=this.fin
  },
  get racha(){return racha},get mejor(){return mejor},
  get nota(){return puntos/notas.length},
  get premio(){return PREMIOS.find(([n])=>puntos/notas.length>=n)?.[1]??0}
 }
}
