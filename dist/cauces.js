// Eje de la quebrada tomado de los sectores 2 y 3 de la malla de ciudad.
export const ejeVirrey=[[-562.8,533.6],[-533.6,525],[-489.6,512.1],[-447.5,507.2],[-409.8,495],[-384,490.8],
 [-381.4,490.4],[-138.5,489.3],[-128,489.1],[16.9,486.8],[34,485.2],[68.5,470.6],[76.6,469.1],
 [102.8,468.3],[128,468],[294.7,466.5],[384,463.7],[621.3,456.3],[640,455.3],[655.3,454.4],
 [896,453.5],[910.9,453.5],[943.4,457.3],[1001.4,452.5],[1030.5,453.7],[1127.4,452.4],[1152,449.9],[1156.2,449.5]]

// ¿El borde de una cinta de agua da a tierra? Muchos ríos vienen dos veces, como línea y como lámina más
// ancha: dentro de la lámina el bordillo de la línea quedaba flotando en medio del cauce.
export function bordeSeco(laminas,x,z){
 for(const r of laminas){
  let s=false
  for(let i=0,j=r.length-1;i<r.length;j=i++){
   const [a,b]=r[i],[c,d]=r[j]
   if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s
  }
  if(s)return false
 }
 return true
}
