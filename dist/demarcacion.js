// Semiancho en metros. Cada división se mide desde el eje de la calzada.
// Los tramos sin pintura (calles locales, ramales estrechos) conservan
// su propia distribución de circulación y estacionamiento.
export function numeroCarriles(ancho,clase){
 return clase&&ancho>=3?Math.max(2,Math.round(2*ancho/3.52)):1
}
