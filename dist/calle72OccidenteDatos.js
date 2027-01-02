// Intervenciones confirmadas de la Calle 72 occidental, agrupadas por celda.
// Fachada: {id,a:[x,z],b:[x,z],alto,color}; es una capa sobre el predio existente.
// Andén: {puntos:[[x,z],[x,z],[x,z],[x,z]],color}, vértices alrededor del área.
// Coordenadas en metros. Cada pieza se asigna a una sola celda.
export const fachadas={}
export const andenes={}
// Redondear la esquina oriental de la cuadra de la Serviteca. Se recorta
// hacia el interior de la manzana para conservar libre la calzada existente.
export function redondearAndenServiteca(d){
 for(const r of d[4]){
  const i=r.findIndex(([x,z])=>Math.abs(x+5942.7)<.05&&Math.abs(z-904.1)<.05)
  if(i<0)continue
  const a=r[(i+r.length-1)%r.length],v=r[i],c=r[(i+1)%r.length]
  if(Math.hypot(a[0]+5917.6,a[1]-781)>.2||Math.hypot(c[0]+6000.1,c[1]-893.2)>.2)continue
  const acercar=p=>{const l=Math.hypot(p[0]-v[0],p[1]-v[1]);return [v[0]+(p[0]-v[0])*3/l,v[1]+(p[1]-v[1])*3/l]}
  const A=acercar(a),C=acercar(c),curva=[]
  for(let k=0;k<=6;k++){
   const t=k/6,s=1-t
   curva.push([s*s*A[0]+2*s*t*v[0]+t*t*C[0],s*s*A[1]+2*s*t*v[1]+t*t*C[1]])
  }
  r.splice(i,1,...curva)
  return
 }
}
// Una caja de interbloqueo por cada calzada de la Cali, dentro del cruce.
// Esquinas aproximadas a partir de los ejes viales, en metros.
export const cajasCali72=[
 [[-6197,850.8],[-6187,852.8],[-6187,873.8],[-6197,871.8]],
 [[-6182.4,853.7],[-6172.4,855.7],[-6172.4,876.7],[-6182.4,874.7]]
]
// Evitar marcas de carril que entren en las cajas; se comprueban ambos extremos
// para que una raya larga no se quede a medias sobre la intersección.
export function rayaEnCajaCali72(x,z,X,Z){
 for(const c of cajasCali72)if(Math.min(x,X)<=c[1][0]+.2&&Math.max(x,X)>=c[0][0]-.2&&Math.min(z,Z)<=c[2][1]+.2&&Math.max(z,Z)>=c[0][1]-.2)return true
 return false
}
// Cebras aproximadas por calzada: extremo a extremo, con hueco en el
// separador. El cuarto acceso queda libre para el paso verde de bicicletas.
export const cebrasCali72=[
 [[-6205,850],[-6205,860]], [[-6205,864],[-6205,874]],
 [[-6197,845],[-6187,845]], [[-6182,845],[-6172,845]],
 [[-6197,883],[-6187,883]], [[-6182,883],[-6172,883]]
]
// Retazo de andén en el centro del cruce, con coordenadas ya en metros.
// Filtrar el polígono entero evita tocar los sardineles de los accesos.
const centroCruce=(x,z)=>x>=-6187.2&&x<=-6182&&z>=861&&z<=865.5
export function despejarCentroCali72(d){
 d[4]=d[4].filter(r=>!r.length||!r.every(([x,z])=>centroCruce(x,z)))
 d[5]=d[5].filter(([,x,z])=>!centroCruce(x,z))
}
// Sólo las franjas centrales próximas a la intersección; deja los árboles
// de los andenes exteriores y de las zonas verdes de las esquinas.
export function arbolEnSeparadorCali72(x,z){
 if(x>=-6187&&x<=-6180&&((z>=800&&z<=856)||(z>=871&&z<=915)))return true
 if(x>=-6220&&x<=-6197&&Math.abs(z-(862.1+.17*(x+6197)))<2)return true
 return x>=-6172&&x<=-6157&&Math.abs(z-(865.6+.2*(x+6172)))<2
}
// La ciclorruta original de esta celda cruza las dos calzadas de la 72.
export const celdasCalle72Occidente=new Set(['-24_4',...Object.keys(fachadas),...Object.keys(andenes)])
