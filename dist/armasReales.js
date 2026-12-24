// Cada vista comparte la promesa y la geometría de una misma arma.
// El catálogo y los binarios sólo se piden al equiparla.
import {geometria} from './autosReales.js'
const pedidas=new Map()
let lista
async function leer(ruta,convertir){
 for(let intento=0;intento<3;intento++){
  if(intento)await new Promise(f=>setTimeout(f,1500*intento))
  const control=new AbortController(),limite=setTimeout(()=>control.abort(),8000)
  try{
   const r=await fetch(ruta,{signal:control.signal})
   if(!r.ok)throw Error(ruta)
   return await convertir(r)
  }catch(e){
   if(intento===2)console.warn('Modelo no disponible',ruta,e)
  }finally{clearTimeout(limite)}
 }
 return null
}
async function bajar(id){
 const indice=await (lista??=leer('armas/indice.json',r=>r.json()))
 const meta=indice?.[id]
 if(!meta?.partes)return null
 return leer('armas/'+id+'.bin',async r=>{
  const datos=await r.arrayBuffer(),partes={}
  for(const [parte,tabla] of Object.entries(meta.partes)){
   if(tabla[0]+tabla[1]*16+tabla[2]*2>datos.byteLength)throw Error('Malla de arma incompleta')
   partes[parte]=geometria(datos,0,tabla,meta.escala,false)
  }
  return {partes,meta}
 })
}
export function armaReal(id){
 if(!pedidas.has(id))pedidas.set(id,bajar(id))
 return pedidas.get(id)
}
