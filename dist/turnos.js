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
// Las pausas de la carga esperaban siempre al cuadro siguiente. Con la pestaña oculta no hay cuadros: quien se iba a otra pestaña
// mientras cargaba volvía y encontraba todo donde lo dejó. En computador la carga sigue entonces por mensajes, que el navegador no
// frena. El celular espera como antes: en segundo plano el sistema le quita los gráficos a la página, y seguir armando sólo
// adelantaba ese cierre.
const oculta=()=>!telefono&&globalThis.document?.hidden===true
let canal=null,seguidas=0,previo=0
const espera=[]
// f corre en el cuadro siguiente. Si la pestaña está oculta, o se oculta mientras tanto, corre con el reloj.
export function alCuadro(f){
 let libre=true,plazo=0
 const una=t=>{if(libre){libre=false;clearTimeout(plazo);f(t)}}
 const mirar=()=>{if(oculta())una(performance.now());else plazo=setTimeout(mirar,250)}
 if(!telefono)plazo=setTimeout(mirar,oculta()?0:250)
 requestAnimationFrame(una)
}
// Pausa entre dos tramos de la carga. Tras cincuenta vueltas seguidas sin trabajo sólo falta la red: ahí se espera al reloj.
export const cuadro=()=>new Promise(r=>{
 if(!oculta())return alCuadro(r)
 const t=performance.now();seguidas=t-previo<1?seguidas+1:0;previo=t
 if(seguidas>50){seguidas=0;setTimeout(r,20);return}
 if(!canal){canal=new MessageChannel();canal.port1.onmessage=()=>espera.shift()?.()}
 espera.push(r);canal.port2.postMessage(0)
})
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
// Chrome descomprime la imagen aparte, pero la reduce (resizeWidth) en el hilo que la pidió: 30 a 80 ms de un cuadro en un Galaxy S22.
// La pide un ayudante y llega terminada, sin copiarla. Si falla o se cuelga, se abre aquí como siempre: las imágenes van de a una y
// una sin respuesta dejaba la carga esperando.
export function abrirAparte(global,plazo=10000){
 if(typeof global.createImageBitmap!=='function'||typeof global.Worker!=='function')return
 const abrir=global.createImageBitmap.bind(global),esperan=new Map()
 let hilo=null,n=0
 const aqui=()=>{hilo?.terminate();hilo=null;for(const [k,e] of esperan){esperan.delete(k);clearTimeout(e.reloj);abrir(e.archivo,e.opciones).then(e.listo,e.mal)}}
 try{
  const url=URL.createObjectURL(new Blob(['onmessage=async({data:[k,archivo,opciones]})=>{try{const i=await createImageBitmap(archivo,opciones);postMessage([k,i],[i])}catch{postMessage([k,null])}}'],{type:'text/javascript'}))
  hilo=new global.Worker(url,{name:'Imágenes'})
  hilo.onmessage=({data:[k,imagen]})=>{
   URL.revokeObjectURL(url)
   const e=esperan.get(k);if(!esperan.delete(k)){imagen?.close();return}
   clearTimeout(e.reloj)
   if(imagen)e.listo(imagen);else abrir(e.archivo,e.opciones).then(e.listo,e.mal)
  }
  hilo.onerror=hilo.onmessageerror=e=>{e.preventDefault?.();aqui()}
 }catch{hilo=null}
 global.createImageBitmap=(archivo,opciones,...recorte)=>!hilo||recorte.length||!(archivo instanceof Blob)?abrir(archivo,...opciones===undefined?[]:[opciones],...recorte):
  new Promise((listo,mal)=>{esperan.set(++n,{archivo,opciones,listo,mal,reloj:setTimeout(aqui,plazo)});try{hilo.postMessage([n,archivo,opciones])}catch{aqui()}})
}
if(telefono){
 repartirDescargas(globalThis,6)
 // Medido sólo en Android: en iPhone y iPad las imágenes se abren como antes.
 if(/Android/.test(navigator.userAgent))abrirAparte(globalThis)
 repartirImagenes(globalThis,1)
}
