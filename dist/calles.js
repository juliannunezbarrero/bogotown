// Las dependencias de cada corredor se solicitan junto con la cartografía.
// Varias celdas comparten código, pero no los lienzos de sus anuncios.
const indice=new Map()
function registrar(numero,ids,cargar){
 const calle={numero,cargar}
 for(const id of ids.split(' ')){
  if(indice.has(id))throw Error('Dos corredores para '+id)
  indice.set(id,calle)
 }
}
registrar(92,'-3_1 -2_1 -1_1 0_1 1_1 2_1 3_1 4_1 5_1',()=>import('./calle92.js'))
registrar(94,'-3_-1 -3_0 -2_-1 -2_0 -1_-1 0_-1 1_-1 2_-1 3_-1 4_-1 4_0 5_-1 5_0',()=>import('./calle94.js'))
registrar(100,'-5_-3 -4_-3 -4_-2 -3_-3 -3_-2 -2_-3 -1_-4 -1_-3 0_-4 0_-3 1_-4 1_-3 2_-4 2_-3 3_-4 3_-3 4_-4 4_-3 5_-4 5_-3',()=>import('./calle100.js'))
registrar(85,'-2_3 -2_4 -1_3 -1_4 0_4 1_3 1_4 2_3 2_4 3_4 4_4 5_4',()=>import('./calle85.js'))
registrar(72,'0_9 1_9 1_10 2_9 2_10 3_9 3_10 4_10',()=>import('./calle72.js'))
registrar(116,'-4_-8 -3_-9 -3_-8 -2_-9 -2_-8 -1_-9 -1_-8 0_-9 1_-9 2_-10 2_-9 3_-10 3_-9 4_-10 4_-9 5_-10',()=>import('./calle116.js'))

export const calles={
 preparar(id){
  const c=indice.get(id)
  if(!c||c.mod)return
  return c.promesa??=c.cargar().then(mod=>{c.mod=mod},e=>{
   c.promesa=null
   console.warn('Se conserva el catastro de la calle '+c.numero,e)
  })
 },
 modelo(id){return indice.get(id)?.mod}
}
