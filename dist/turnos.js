// En celular no entra todo de golpe. Con buen wifi llegaban decenas de archivos en el mismo segundo y Safari los abría,
// descomprimía y mandaba a la GPU a la vez: ese pico, y no lo que ocupa el juego ya abierto, es lo que hay que evitar.
// Aquí hacen fila: seis descargas, contando hasta el último byte, y una imagen. En computador no se toca nada.
import {telefono} from './telefono.js'
// Cuánto se le aguanta a una descarga. En celular el reloj arranca cuando le toca el turno, no cuando se pide: en la fila se
// vencían sin haber salido.
export const conPlazo=ms=>telefono?{plazo:ms}:{signal:AbortSignal.timeout(ms)}
// Última descarga que terminó: mientras sigan llegando, ciudad.js no da la carga por perdida.
export const llegada={cuando:0}
// Para lo que el juego no puede dejar de tener: un corte corto de la red no tumba la carga, se vuelve a pedir.
export async function insistir(pedir,esperas=[1000,3000,6000,10000]){
 for(const ms of esperas)try{return await pedir()}catch{await new Promise(r=>setTimeout(r,ms))}
 return pedir()
}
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
  const listo=await turno({high:0,low:2}[opciones?.priority]??1),{plazo,alEmpezar,...resto}=opciones||{}
  if(plazo&&!resto.signal)resto.signal=AbortSignal.timeout(plazo)
  alEmpezar?.()
  // Al pasar de wifi a datos, seis conexiones colgadas no pueden frenar a todas las demás.
  const colgada=setTimeout(listo,20000)
  let r;try{r=await pedir(url,resto)}catch(e){listo();throw e}finally{clearTimeout(colgada)}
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
