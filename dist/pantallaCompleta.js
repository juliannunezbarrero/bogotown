import {tr} from './idioma.js'
// El botón de pantalla completa, como el de los videos: cuatro esquinas que se abren o se cierran. Esc sale, y si el juego
// tenía el mouse también lo pausa (mirada.js). En iPhone no se puede. En iPad sí, pero Safari le pone una X encima
// y se sale al deslizar hacia abajo, que aquí es mirar: ahí tampoco sale el botón.
const ABRIR='M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',CERRAR='M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5'
export const sirve=(doc,nav)=>!!doc.fullscreenEnabled&&!/iPhone|iPad|iPod/.test(nav.userAgent)&&!(/Macintosh/.test(nav.userAgent)&&nav.maxTouchPoints>1)
export function pantallaCompleta(boton,doc=document,nav=navigator){
 if(boton.hidden=!sirve(doc,nav))return
 const pintar=()=>{
  const texto=tr(doc.fullscreenElement?'Salir de pantalla completa':'Pantalla completa')
  boton.querySelector('path').setAttribute('d',doc.fullscreenElement?CERRAR:ABRIR)
  boton.title=texto;boton.setAttribute('aria-label',texto)
 }
 // Si el navegador dice que no, todo queda como estaba.
 boton.onclick=()=>{(doc.fullscreenElement?doc.exitFullscreen():doc.documentElement.requestFullscreen({navigationUI:'hide'}))?.catch?.(()=>{});boton.blur()}
 doc.addEventListener('fullscreenchange',pintar);pintar()
}
