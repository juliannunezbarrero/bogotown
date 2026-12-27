// El panel de ajustes antes de empezar. Sale antes de pedir juego.js y sólo escribe las preferencias
// que el juego ya lee al cargar: así lo escogido vale desde la primera cuadra, sin recargar.
import {tr} from './idioma.js'
import {leerEnlace,guardarMusica} from './miMusica.js'
import {CLIENTE,cargarGoogle,conectar,perfil} from './nube.js'
const G='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#ea4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285f4" d="M47 24.6c0-1.600-.1-3.100-.4-4.600H24v9h12.900c-.6 3-2.3 5.500-4.8 7.200l7.700 6c4.500-4.2 7.200-10.400 7.200-17.600z"/><path fill="#fbbc05" d="M10.5 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600z"/><path fill="#34a853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.7-6c-2.1 1.400-4.900 2.3-8.2 2.3-6.300 0-11.600-4.200-13.500-9.9l-8 6.200C6.500 42.6 14.600 48 24 48z"/></svg>'
// Primer paso: la cuenta. Los ajustes salen después de entrar (o de seguir sin cuenta).
// El paso sólo aparece si el sitio tiene su identificador de Google.
function cuenta(doc,panel,alSeguir){
 if(!CLIENTE)return alSeguir()
 const caja=doc.createElement('div'),foto=doc.createElement('img'),nota=doc.createElement('p')
 const boton=doc.createElement('button'),sin=doc.createElement('button'),texto=doc.createElement('span')
 const yo=perfil()
 caja.id='entrada';boton.type=sin.type='button';boton.id='conGoogle';sin.id='sinCuenta';boton.disabled=true
 foto.alt='';foto.referrerPolicy='no-referrer';foto.hidden=!yo?.foto;if(yo?.foto)foto.src=yo.foto
 texto.textContent=yo?.nombre?tr('Continuar como {nombre}',{nombre:yo.nombre}):tr('Continuar con Google')
 boton.innerHTML=G;boton.append(texto)
 sin.textContent=tr('Jugar sin cuenta')
 nota.textContent=tr('Guarda tu plata, casas y vehículos para seguir en cualquier equipo.')
 caja.append(foto,boton,nota,sin)
 panel.querySelector('#inicioTitulo').after(caja)
 panel.classList.add('entrando')
 const seguir=()=>{panel.classList.remove('entrando');alSeguir()}
 sin.onclick=()=>{caja.remove();seguir()}
 cargarGoogle(doc).then(()=>{boton.disabled=false},()=>{nota.textContent=tr('No se pudo cargar el inicio de Google.')})
 boton.onclick=async()=>{
  boton.disabled=true
  try{
   const r=await conectar(async()=>confirm(tr('Ya hay una partida en tu cuenta de Google. ¿Usarla en lugar de la de este equipo?')))
   const ya=perfil()
   if(ya?.foto){foto.src=ya.foto;foto.hidden=false}
   caja.classList.add('dentro');boton.remove();sin.remove()
   nota.textContent=(ya?.nombre?tr('Hola, {nombre}.',{nombre:ya.nombre})+' ':'')+tr(r==='traida'?'Cargamos tu partida guardada.':'Tu partida quedó guardada en tu cuenta.')
   seguir()
  }catch(e){
   console.warn('Google',e);boton.disabled=false
   nota.textContent=tr('No se pudo iniciar sesión. Inténtalo otra vez.')
  }
 }
}
// Hombre o mujer: se guarda antes de pedir el juego, que es cuando se lee.
function personaje(doc,antesDe){
 const caja=doc.createElement('fieldset'),titulo=doc.createElement('legend'),fila=doc.createElement('div')
 caja.id='genero';titulo.textContent=tr('Tu personaje')
 let actual='hombre'
 try{actual=localStorage.getItem('bogotown.genero')==='mujer'?'mujer':'hombre'}catch{}
 for(const [valor,nombre] of [['hombre','Hombre'],['mujer','Mujer']]){
  const rotulo=doc.createElement('label'),radio=doc.createElement('input'),foto=doc.createElement('img'),texto=doc.createElement('span')
  radio.type='radio';radio.name='inicio-genero';radio.value=valor;radio.checked=valor===actual
  radio.onchange=()=>{try{localStorage.setItem('bogotown.genero',valor)}catch{}}
  foto.src='personaje-'+valor+'.webp';foto.alt='';texto.textContent=tr(nombre)
  rotulo.append(radio,foto,texto);fila.append(rotulo)
 }
 caja.append(titulo,fila);antesDe.before(caja)
}
// Una recarga del propio juego (idioma, calidad, gráficos perdidos) no vuelve a preguntar.
const SIN_PANEL='bogota.sinPanel'
const NOTAS={
 calidad:{auto:'Se ajusta sola a tu equipo.',baja:'Para equipos modestos: se ve menos lejos y con menos detalle.',
  fluida:'Más fluidez, con menos detalle en la imagen y los reflejos.',equilibrada:'Un punto medio entre fluidez e imagen.',alta:'La mejor imagen. Pide un equipo potente.'},
 ahorro:{auto:'Sin corriente, limita a 30 cuadros por segundo.',si:'Siempre a 30 cuadros por segundo.',no:'Sin tope de cuadros por segundo.'}
}
export const omitirPanel=()=>{try{sessionStorage.setItem(SIN_PANEL,'1')}catch{}}
export function guardarAjuste(nombre,valor,almacen){
 almacen.setItem('bogota.'+nombre,valor)
 if(nombre!=='calidad')return
 // La resolución se guarda como desde la pausa (juego.js): escala.js la lee antes de crear el lienzo.
 if(valor==='auto')almacen.removeItem('bogota.resolucion')
 else almacen.setItem('bogota.resolucion',valor==='alta'?'maxima':valor==='baja'?'auto':'reconstruida')
}
// Poca memoria, pocos núcleos o gráfica integrada antigua: se propone Baja sin que el jugador tenga que saberlo.
export function equipoModesto({memoria,nucleos,grafica=''}){
 return memoria<=4||nucleos<=4||/swiftshader|llvmpipe|basic render|intel.*(u?hd graphics|gma)/i.test(grafica)
}
function medirEquipo(doc){
 let grafica=''
 try{
  const gl=doc.createElement('canvas').getContext('webgl2'),info=gl.getExtension('WEBGL_debug_renderer_info')
  if(info)grafica=String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
 }catch{}
 return equipoModesto({memoria:navigator.deviceMemory,nucleos:navigator.hardwareConcurrency,grafica})
}
export function panelInicio(doc=document){
 const panel=doc.querySelector('#inicio'),carga=doc.querySelector('#loading')
 const q=new URLSearchParams(location.search)
 let saltar=false
 try{saltar=sessionStorage.getItem(SIN_PANEL)==='1';sessionStorage.removeItem(SIN_PANEL)}catch{}
 // Los enlaces de prueba o con calidad puesta, y los navegadores manejados por un guion, entran derecho.
 if(saltar||q.has('calidad')||q.has('pruebas')||navigator.webdriver){panel.remove();return Promise.resolve()}
 const movil=matchMedia('(pointer:coarse)').matches
 for(const nombre of ['calidad','ahorro']){
  let valor=null
  try{valor=localStorage.getItem('bogota.'+nombre)||(nombre==='calidad'&&localStorage.getItem('bogota.resolucion')==='maxima'?'alta':null)}catch{}
  const radios=[...panel.querySelectorAll('input[name=inicio-'+nombre+']')],nota=radios[0].closest('fieldset').querySelector('small')
  // En el celular sólo cambian algo Automática y Alta.
  const hay=radios.filter(r=>{const sirve=!(movil&&['baja','fluida','equilibrada'].includes(r.value));if(!sirve)r.parentNode.remove();return sirve})
  // Quien no ha escogido calidad en un equipo modesto empieza en Baja.
  const propuesta=nombre==='calidad'&&!valor&&!movil&&medirEquipo(doc)
  if(propuesta){valor='baja';try{guardarAjuste(nombre,valor,localStorage)}catch{}}
  if(!hay.some(r=>r.value===valor))valor='auto'
  for(const r of hay){
   r.checked=r.value===valor
   r.onchange=()=>{
    nota.textContent=tr(NOTAS[nombre][r.value])
    try{guardarAjuste(nombre,r.value,localStorage)}catch{}
   }
  }
  nota.textContent=tr(propuesta?'Tu equipo parece modesto: te dejamos en Baja para que no se trabe.':NOTAS[nombre][valor])
 }
 const musica=panel.querySelector('input[type=url]'),aviso=musica.closest('fieldset').querySelector('small')
 let antes=''
 try{antes=localStorage.getItem('bogotown.musica')||''}catch{}
 musica.value=antes
 carga.classList.add('ajustando');panel.hidden=false
 const jugar=panel.querySelector('#jugar')
 // La partida de la nube puede traer otro personaje: se pinta después de entrar.
 cuenta(doc,panel,()=>{personaje(doc,panel.querySelector('fieldset'));jugar.focus()})
 return new Promise(listo=>{
  jugar.onclick=()=>{
   const texto=musica.value.trim()
   // Vacío o sin cambios no toca lo guardado; un enlace que no sirve se avisa antes de entrar.
   if(texto&&texto!==antes){
    if(!leerEnlace(texto)){aviso.textContent=tr('Ese enlace no es de YouTube ni de Spotify.');return}
    guardarMusica(texto)
   }
   panel.remove();carga.classList.remove('ajustando');listo()
  }
  musica.onkeydown=e=>{if(e.key==='Enter')jugar.onclick()}
 })
}
