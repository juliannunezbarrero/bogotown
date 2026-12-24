// Celulares y tabletas de verdad: iPhone, iPad y Android. Un computador con pantalla táctil también es «pointer: coarse», pero
// tiene memoria de sobra y no lleva estos recortes. El iPad dice ser un Mac: lo delatan los dedos.
export const esTelefono=(nav=globalThis.navigator)=>{
 const ua=nav?.userAgent||''
 return /iPhone|iPad|iPod|Android/.test(ua)||/Macintosh/.test(ua)&&nav.maxTouchPoints>1
}
export const telefono=typeof globalThis.HTMLElement==='function'&&esTelefono()
