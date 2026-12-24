// En celular no entra todo de golpe. Con buen wifi llegaban decenas de archivos en el mismo segundo y Safari los abría,
// descomprimía y mandaba a la GPU a la vez: ese pico, y no lo que ocupa el juego ya abierto, es lo que hay que evitar.
// Aquí hacen fila: seis descargas, contando hasta el último byte, y una imagen. En computador no se toca nada.
import {telefono} from './telefono.js'
// Última descarga que terminó: mientras sigan llegando, ciudad.js no da la carga por perdida.
export const llegada={cuando:0}
export function turnos(maximo){
 let activos=0;const colas=[[],[],[]]
 const soltar=()=>{activos--;const q=colas.find(c=>c.length);q?.shift()()}
 // urgencia: 0 primero, 2 de último. Devuelve la función que libera el turno; llamarla dos veces no hace nada.
 return async(urgencia=1)=>{
  if(activos>=maximo)await new Promise(r=>colas[urgencia].push(r))
  activos++
  let mio=true
  return ()=>{if(mio){mio=false;soltar()}}
 }
}
export function repartirDescargas(global,maximo){
 const pedir=global.fetch.bind(global),turno=turnos(maximo)
 global.fetch=async(url,opciones)=>{
  const listo=await turno({high:0,low:2}[opciones?.priority]??1)
  let r;try{r=await pedir(url,opciones)}catch(e){listo();throw e}
  if(!r.ok||!r.body){listo();return r}
  // El turno se devuelve cuando termina de llegar, no con el encabezado. Si nadie lee la respuesta, a los 15 s.
  const seguro=setTimeout(listo,15000),fin=()=>{clearTimeout(seguro);llegada.cuando=performance.now();listo()}
  for(const k of ['arrayBuffer','json','text','blob']){
   const leer=r[k].bind(r)
   r[k]=async()=>{try{return await leer()}finally{fin()}}
  }
  const {body}=r
  Object.defineProperty(r,'body',{get(){return {pipeThrough:(...a)=>body.pipeThrough(new TransformStream({flush:fin})).pipeThrough(...a)}}})
  return r
 }
}
export function repartirImagenes(global,maximo){
 if(typeof global.createImageBitmap!=='function')return
 const abrir=global.createImageBitmap.bind(global),turno=turnos(maximo)
 global.createImageBitmap=async(...a)=>{const listo=await turno();try{return await abrir(...a)}finally{listo()}}
}
if(telefono){
 repartirDescargas(globalThis,6)
 repartirImagenes(globalThis,1)
}
