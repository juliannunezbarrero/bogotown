// Piezas específicas de la Calle 72 occidental. Los datos se cargan por celda.
import {fachadas,andenes,cajasCali72,cebrasCali72} from './calle72OccidenteDatos.js'
export {despejarCentroCali72,rayaEnCajaCali72,arbolEnSeparadorCali72,redondearAndenServiteca} from './calle72OccidenteDatos.js'

// Las capas no sustituyen el edificio ni modifican sus colisiones.
export const sustituye=()=>false

// Identifica sólo el segmento que cruza la 72; ciudad.js pinta de verde sus
// intersecciones con el asfalto y conserva la ciclorruta fuera de la calzada.
export function ciclorutaPintada(x,z,X,Z){
 const cerca=(a,b,c,d)=>Math.hypot(a-c,b-d)<.5
 return cerca(x,z,-6169.9,878.6)&&cerca(X,Z,-6168.9,854.1)||
  cerca(X,Z,-6169.9,878.6)&&cerca(x,z,-6168.9,854.1)
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(t.id==='-24_4'&&n){
  // Pintura vial sin material nuevo: dos contornos, cada uno con sus diagonales. La altura
  // coincide con las demás marcas de la calzada, por encima del asfalto.
  const linea=(a,c)=>{
   const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz),x=-dz/l*.1,z=dx/l*.1
   b.face('paint',[[a[0]+x,.208,a[1]+z],[c[0]+x,.208,c[1]+z],[c[0]-x,.208,c[1]-z],[a[0]-x,.208,a[1]-z]],0xd3ad40)
  }
  for(const caja of cajasCali72){
   for(let i=0;i<4;i++)linea(caja[i],caja[(i+1)%4])
   linea(caja[0],caja[2]);linea(caja[1],caja[3])
   yield
  }
  // Rectángulos blancos sobre cada calzada; ni el separador ni el cruce
  // de bicicleta se cubren. El lote reúne las caras en el material existente.
  for(const [a,c] of cebrasCali72){
   const dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz),u=dx/l,v=dz/l,x=-v*1.6,z=u*1.6
   for(let s=.2;s<l-.2;s+=1.25){
    const e=Math.min(s+.65,l-.2),P=(t,k)=>[a[0]+u*t+x*k,.203,a[1]+v*t+z*k]
    b.face('paint',[P(s,1),P(e,1),P(e,-1),P(s,-1)],0xd9d6c6)
   }
   yield
  }
 }
 for(const f of fachadas[t.id]??[]){
  const [x,z]=f.a,[X,Z]=f.b
  // Las alturas de b.face son relativas al terreno en cada vértice.
  b.face('solid',[[x,0,z],[X,0,Z],[X,f.alto,Z],[x,f.alto,z]],f.color)
  yield
 }
 for(const a of andenes[t.id]??[]){
  // Capa visual sobre el suelo; no modifica el obstáculo ni la vía existente.
  b.face('solid',a.puntos.map(([x,z])=>[x,.02,z]),a.color)
  yield
 }
}
