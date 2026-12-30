// Idioma de la interfaz. Los textos se escriben en español en el código y tr() los busca en
// ingles.js; si falta uno, sale en español. Los letreros, las vías y las voces de la calle no
// pasan por aquí: Bogotá habla español.
//   tr('Ganaste {plata}',{plata:pesos(n)})
const CLAVE='bogotown.idioma'
// Las partidas guardadas con un prefijo anterior pasan a éste la primera vez. Este módulo es el primero que carga. Nada se borra.
if(typeof HTMLElement==='function')try{
 const PARTIDA=['arsenal','misiones','embudo','casas','idioma','sonido','nombre','sala','ropero','trabajos']
 for(const vieja of Object.keys(localStorage)){
  const punto=vieja.indexOf('.'),corta=vieja.slice(punto+1)
  if(punto>0&&PARTIDA.includes(corta)&&localStorage.getItem('bogotown.'+corta)===null)localStorage.setItem('bogotown.'+corta,localStorage.getItem(vieja))
 }
}catch{}
// Manda el enlace (?idioma=en, o la portada en inglés /en), luego lo que eligió el jugador y luego el primero que se pueda de
// los que pide el navegador, que los toma del sistema. Si no pide ninguno de los dos, español.
export function elegirIdioma({guardado,enlace,navegador=[]}={}){
 const corto=v=>String(v||'').toLowerCase().split(/[-_]/)[0],hay=v=>v==='es'||v==='en'
 return [enlace,guardado,...navegador].map(corto).find(hay)||'es'
}
// La portada en inglés, en.html, la escribe source/versionar_modulos.py a partir de index.html.
const EN=/\/en(\.html)?$/
// El mismo sitio sin idioma fijo, para que cada quien lo abra en el suyo.
export const sinIdioma=ruta=>ruta.replace(EN,'/')
// Las pruebas de Node traen un `navigator` en inglés y documentos de mentira: ahí siempre español.
const nav=typeof HTMLElement==='function'?navigator:null
let guardado=''
try{guardado=nav?localStorage.getItem(CLAVE):''}catch{}
export const idioma=elegirIdioma({guardado,enlace:nav&&(new URLSearchParams(location.search).get('idioma')||(EN.test(location.pathname)?'en':'')),
 navegador:nav?nav.languages?.length?nav.languages:[nav.language]:[]})
let textos=null
if(idioma==='en')try{textos=(await import('./ingles.js')).default}catch(e){console.warn(e)}
export const region=textos?'en-US':'es-CO'
export function tr(texto,datos){
 const s=textos?.[texto]??texto
 return datos?s.replace(/\{(\w+)\}/g,(m,k)=>k in datos?datos[k]:m):s
}
// Lo que dice un personaje en su cuadro: en inglés se oye en español y se lee la traducción.
export const habla=texto=>textos?.[texto]?`<span lang="es">${texto}</span><br><i class="subtitulo">${textos[texto]}</i>`:texto

// Los textos fijos de index.html, y el selector de la pausa y de la pantalla de carga.
export function traducirPagina(raiz=document.body){
 document.documentElement.lang=idioma
 if(textos){
  const nodos=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT)
  while(nodos.nextNode()){
   const n=nodos.currentNode,s=n.data.trim()
   if(textos[s])n.data=n.data.replace(s,()=>textos[s])
  }
  for(const a of ['aria-label','title','placeholder'])for(const e of raiz.querySelectorAll('['+a+']')){
   const s=e.getAttribute(a);if(textos[s])e.setAttribute(a,textos[s])
  }
  for(const e of raiz.querySelectorAll('[data-en]'))e.href=e.dataset.en
 }
 for(const b of raiz.querySelectorAll('[data-idioma]')){
  b.setAttribute('aria-pressed',b.dataset.idioma===idioma)
  b.onclick=()=>cambiarIdioma(b.dataset.idioma)
 }
}
// Los textos se arman al cargar cada módulo: cambiar de idioma vuelve a cargar la página.
// juego.js oye el evento para guardar dónde iba el jugador.
export function cambiarIdioma(nuevo){
 if(nuevo===idioma)return
 try{localStorage.setItem(CLAVE,nuevo)}catch{}
 dispatchEvent(new Event('cambio-idioma'))
 const url=new URL(location.href)
 url.pathname=sinIdioma(url.pathname)
 // Sin almacenamiento (ventana privada estricta), el enlace lleva el idioma.
 let guardo=false;try{guardo=localStorage.getItem(CLAVE)===nuevo}catch{}
 if(guardo)url.searchParams.delete('idioma');else url.searchParams.set('idioma',nuevo)
 if(url.href===location.href)location.reload();else location.replace(url)
}
