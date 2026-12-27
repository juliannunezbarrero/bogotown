// Dónde empieza el jugador: un punto al azar de tres manzanas con mucho detalle,
// siempre con el cupé parqueado a unos pasos.
// Contornos en metros del mapa del juego, por dentro de los andenes.
export const ZONAS=[
 {clave:'parque',nombre:'Parque de la 93',contorno:[[367,-223],[541,-223],[541,-147],[365,-147]]},
 // El andén del centro comercial sobre la carrera 12, hasta la plazoleta de la 82.
 {clave:'andino',nombre:'Andino',contorno:[[411,1102],[437,985],[460,985],[452,1010],[440,1050],[434,1080],[430,1102]]},
 // La boca de la peatonal y el andén occidental de la 12.
 {clave:'zonat',nombre:'Zona T',contorno:[[385,1021],[409,1021],[419,985],[436,985],[412,1075],[398,1075],[404,1040],[385,1038]]}
]
export function dentro(x,z,contorno){
 let si=false
 for(let i=0,j=contorno.length-1;i<contorno.length;j=i++){
  const [a,b]=contorno[i],[c,d]=contorno[j]
  if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si
 }
 return si
}
export function puntoEn({contorno},azar=Math.random){
 const xs=contorno.map(q=>q[0]),zs=contorno.map(q=>q[1])
 const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 for(;;){
  const x=x0+(x1-x0)*azar(),z=z0+(z1-z0)*azar()
  if(dentro(x,z,contorno))return [x,z]
 }
}
export const zonaAlAzar=(azar=Math.random)=>ZONAS[Math.min(ZONAS.length-1,Math.floor(azar()*ZONAS.length))]

// Del andén al eje del cupé. Más cerca no podría salir manejando (margenAuto en
// espacio.js) y más lejos el tráfico no tiene por dónde pasarle.
const BORDE=.8
// calle(x,z) da la distancia al borde de la calzada, negativa sobre ella;
// eje(x,z), el rumbo de la vía y si es de un sentido; cabe(x,z,a), si el cupé entra.
export function aparicion({calle,eje,cabe,bloqueado}){
 // Junto al bordillo más cercano, sobre la calzada y en el sentido del carril.
 function orilla(x,z,lejos){
  const cerca=calle(x,z)
  if(cerca>lejos||cerca<0)return null
  const e=.3,gx=calle(x+e,z)-calle(x-e,z),gz=calle(x,z+e)-calle(x,z-e),l=Math.hypot(gx,gz)
  if(l<.1)return null
  const nx=gx/l,nz=gz/l,X=x-nx*(cerca+BORDE),Z=z-nz*(cerca+BORDE)
  if(Math.abs(calle(X,Z)+BORDE)>.05)return null
  const via=eje(X,Z)
  // En una vía de un solo carril el cupé tranca a todos los que vienen detrás.
  if(!via||via.unica&&via.ancho<3.5)return null
  // Los carros van por la derecha: el andén queda al lado del copiloto.
  const derecha=Math.cos(via.rumbo)*nx+Math.sin(via.rumbo)*nz
  return {x:X,z:Z,a:via.rumbo+(!via.unica&&derecha<0?Math.PI:0)}
 }
 // Sitio para el cupé a la vista de quien está en (x,z), corriéndolo por la vía
 // si ya hay otro carro.
 function cupe(x,z,lejos=18){
  const base=orilla(x,z,lejos)
  if(!base)return null
  const u=Math.sin(base.a),v=-Math.cos(base.a)
  // Del lado del andén. Si ahí aparece otra calzada, hay una esquina: cerca de
  // ella el tráfico no alcanza a adelantar al cupé y se arma trancón.
  const nx=(x-base.x)/Math.hypot(x-base.x,z-base.z),nz=(z-base.z)/Math.hypot(x-base.x,z-base.z)
  const esquina=q=>{for(let s=-14;s<=18;s+=2)if(calle(q.x+u*s+nx*2.2,q.z+v*s+nz*2.2)<.3)return true;return false}
  for(const t of [0,2,-2,4,-4,6,-6,8,-8,11,-11]){
   const q={x:base.x+u*t,z:base.z+v*t,a:base.a},d=Math.hypot(q.x-x,q.z-z)
   if(d<3.6||d>lejos+3||Math.abs(calle(q.x,q.z)+BORDE)>.05||!cabe(q.x,q.z,q.a)||esquina(q))continue
   let libre=true
   for(let s=1;s<d-2.6&&libre;s+=.6)libre=!bloqueado(x+(q.x-x)*s/d,z+(q.z-z)*s/d,.3)
   if(libre)return q
  }
  return null
 }
 // Mirando hacia el cupé, un poco de lado para que el cuerpo no lo tape.
 const mirar=(x,z,q)=>Math.atan2(q.x-x,z-q.z)-.3
 function buscar(zona,azar=Math.random,intentos=400){
  for(let n=0;n<intentos;n++){
   const [x,z]=puntoEn(zona,azar)
   const borde=calle(x,z)
   if(borde<1.2||borde>9||bloqueado(x,z,.45))continue
   let holgado=true
   for(let k=0;k<8&&holgado;k++)holgado=!bloqueado(x+1.1*Math.cos(k*Math.PI/4),z+1.1*Math.sin(k*Math.PI/4),.3)
   if(!holgado)continue
   const q=cupe(x,z,9)
   // Preferir un punto dentro del alcance de interacción con la puerta.
   if(q&&(n>=intentos*.75||Math.hypot(q.x-x,q.z-z)<5.35))return {x,z,a:mirar(x,z,q),cupe:q}
  }
  return null
 }
 return {cupe,buscar}
}
