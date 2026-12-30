// Sigue el dedo aunque se salga del botón y avisa una vez cuando suelta. Se espera también en la ventana: con el ratón capturado (celulares y
// tabletas en modo de computador) el navegador se niega a seguirlo, y Safari de iPhone, si el sistema cancela el toque apenas empieza, manda
// pointercancel sin lostpointercapture: el gas quedaba hundido hasta volver a tocarlo. `soltar` puede llegar dos veces.
export function seguirDedo(elemento,id,soltar){
 const fin=e=>{
  if(e.pointerId!==id)return
  for(const tipo of ['pointerup','pointercancel'])globalThis.removeEventListener(tipo,fin,true)
  soltar?.(e)
 }
 for(const tipo of ['pointerup','pointercancel'])globalThis.addEventListener(tipo,fin,true)
 try{elemento.setPointerCapture(id)}catch{}
}
