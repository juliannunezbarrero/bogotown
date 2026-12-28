// Celulares y tabletas de verdad: iPhone, iPad y Android. Un computador con pantalla táctil también es «pointer: coarse», pero
// tiene memoria de sobra y no lleva estos recortes. El iPad dice ser un Mac: lo delatan los dedos.
export const esTelefono=(nav=globalThis.navigator)=>{
 const ua=nav?.userAgent||''
 return /iPhone|iPad|iPod|Android/.test(ua)||/Macintosh/.test(ua)&&nav.maxTouchPoints>1
}
export const telefono=typeof globalThis.HTMLElement==='function'&&esTelefono()
export const tactil=!!globalThis.matchMedia?.('(pointer:coarse)').matches
// Un computador con 4 GB o menos dibuja lo mismo que un celular: con lo de computador, la mayoría de esas partidas no llega a 20 cuadros
// por segundo (Windows, dic-2026). Chrome y Edge dicen la memoria; Firefox y Safari no, y siguen igual. ?liviana=1 lo prueba en
// cualquier equipo y ?liviana=0 lo quita.
export const pocaMemoria=(nav=globalThis.navigator,busqueda=globalThis.location?.search)=>{
 const q=new URLSearchParams(busqueda).get('liviana')
 return q!==null?q!=='0':nav?.deviceMemory<=4
}
export const liviana=typeof globalThis.HTMLElement==='function'&&!telefono&&pocaMemoria()
// Cuánto se dibuja: lo leen render.js y quienes ponen gente. Los controles, los letreros de teclas y el sonido miran `tactil`; lo que
// depende de cómo maneja la memoria el navegador de un celular mira `telefono`.
export const mobile=tactil||liviana
