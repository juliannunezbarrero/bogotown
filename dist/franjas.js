// Subir una imagen grande a la GPU por franjas, una parte en cada turno ocioso. De una sola vez no cabe en el tramo de memoria que
// comparten la página y el proceso de la GPU: el hilo se queda esperando a que éste termine lo que tenga pendiente, 70 a 100 ms
// con la imagen del suelo lejano (23 MB). Los píxeles y los mipmaps son los mismos.
// La textura no se puede dibujar hasta que llegue el aviso: tiene las filas a medio poner.
import {plan} from './planificador.js'
const MINIMO=1024*1024,PORTURNO=2*1024*1024,CARGANDO=8*1024*1024
export function franjas(T,renderer){
 const cola=[]
 const cuerpo=t=>t.image,bytes=i=>i.width*i.height*4
 // Sólo imágenes ya abiertas, sin voltear, que Three guarda tal cual. Las demás suben como siempre.
 function sirve(t){
  const i=cuerpo(t),gl=renderer.getContext?.()
  return !!(gl?.texStorage2D&&renderer.initTexture&&renderer.state?.unbindTexture&&renderer.properties&&typeof ImageBitmap==='function'&&
   i instanceof ImageBitmap&&bytes(i)>MINIMO&&Math.max(i.width,i.height)<=renderer.capabilities.maxTextureSize&&
   !t.flipY&&!t.mipmaps.length&&t.format===T.RGBAFormat&&t.type===T.UnsignedByteType)
 }
 const textura=t=>renderer.properties.get(t).__webglTexture
 // Three crea la textura con sus parámetros y su memoria, sin mandar la imagen ni calcular los mipmaps de una imagen vacía.
 function reservar(e){
  const {t}=e,gl=renderer.getContext(),aviso=t.onUpdate,propia=Object.hasOwn(gl,'generateMipmap'),mipmaps=gl.generateMipmap
  t.onUpdate=null;t.source.dataReady=false;gl.generateMipmap=()=>{}
  try{t.needsUpdate=true;renderer.initTexture(t)}
  finally{
   t.source.dataReady=true;t.onUpdate=aviso
   if(propia)gl.generateMipmap=mipmaps;else delete gl.generateMipmap
  }
  e.gl=textura(t);e.fila=0
 }
 function enlazar(e,fn){
  const gl=renderer.getContext(),{state}=renderer
  state.activeTexture();state.bindTexture(gl.TEXTURE_2D,e.gl)
  try{fn(gl)}finally{state.unbindTexture()}
 }
 function escribir(e){
  const i=cuerpo(e.t),filas=Math.min(i.height-e.fila,Math.max(1,Math.floor((plan.enJuego?PORTURNO:CARGANDO)/(i.width*4))))
  enlazar(e,gl=>{
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)
   gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)
   gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE)
   gl.pixelStorei(gl.UNPACK_SKIP_ROWS,e.fila)
   try{gl.texSubImage2D(gl.TEXTURE_2D,0,0,e.fila,i.width,filas,gl.RGBA,gl.UNSIGNED_BYTE,i)}
   finally{gl.pixelStorei(gl.UNPACK_SKIP_ROWS,0)}
  })
  e.fila+=filas
 }
 function sacar(e){
  const k=cola.indexOf(e);if(k>=0)cola.splice(k,1)
  e.t.removeEventListener('dispose',e.soltar)
 }
 // listo(true) cuando ya se puede dibujar; listo(false) si toca subirla entera, como siempre. Si sueltan la textura antes, no avisa.
 function subir(t,listo){
  if(!sirve(t))return false
  const e={t,listo,gl:null,fila:0,soltar:()=>sacar(e)}
  t.addEventListener('dispose',e.soltar)
  cola.push(e)
  return true
 }
 // Un paso por turno: reservar, una franja o los mipmaps.
 function avanzar(){
  const e=cola[0]
  if(!e||renderer.getContext().isContextLost())return
  const a=performance.now()
  let fin=false,bien=true
  try{
   // Si se perdieron los gráficos a la mitad, la textura ya no existe: empezar de nuevo con la misma imagen.
   if(!e.gl||textura(e.t)!==e.gl)reservar(e)
   else if(e.fila<cuerpo(e.t).height)escribir(e)
   else{
    if(e.t.generateMipmaps)enlazar(e,gl=>gl.generateMipmap(gl.TEXTURE_2D))
    fin=true
   }
  }catch(error){console.warn('No se pudo subir una imagen por franjas.',error);fin=true;bien=false}
  plan.gastar(performance.now()-a)
  if(!fin)return
  sacar(e)
  if(!bien)e.t.needsUpdate=true
  e.listo(bien)
 }
 // La cola se apaga: lo que falte sube entero.
 function cerrar(){
  for(const e of [...cola]){sacar(e);e.t.needsUpdate=true;e.listo(false)}
 }
 return {subir,avanzar,cerrar,get pendientes(){return cola.length}}
}
