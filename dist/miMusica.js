// «Mi música»: el jugador pega un enlace de YouTube o Spotify y suena en una ventanita mientras va en carro.
// Son los reproductores oficiales en un marco: no se piden claves ni cuentas. Se pueden minimizar para
// que sólo suenen.
import {tr} from './idioma.js'
const CLAVE='bogotown.musica',ID=/^[\w-]{6,64}$/
// Del enlace sólo se usan el tipo y los identificadores ya revisados; la dirección del marco se arma aquí.
export function guardarMusica(texto){
 try{localStorage.setItem(CLAVE,texto.trim());localStorage.setItem(CLAVE+'.apagada','0')}catch{}
}
export function leerEnlace(texto){
 let url
 try{url=new URL(String(texto).trim().replace(/^(?!https?:\/\/)/i,'https://'))}catch{return null}
 const sitio=url.hostname.replace(/^(www|m|music)\./,''),partes=url.pathname.split('/').filter(Boolean)
 if(sitio==='open.spotify.com'){
  if(partes[0]?.startsWith('intl-'))partes.shift()
  const [tipo,id]=partes
  if(!['track','album','playlist','artist','episode','show'].includes(tipo)||!ID.test(id||''))return null
  return {alto:80,src:'https://open.spotify.com/embed/'+tipo+'/'+id}
 }
 let video=null
 if(sitio==='youtu.be')video=partes[0]
 else if(sitio==='youtube.com')video=['shorts','live','embed'].includes(partes[0])?partes[1]:url.searchParams.get('v')
 else return null
 const lista=url.searchParams.get('list')
 video=ID.test(video||'')?video:null
 if(!video&&!ID.test(lista||''))return null
 return {alto:200,src:'https://www.youtube-nocookie.com/embed/'+(video||'videoseries')+'?autoplay=1'+(ID.test(lista||'')?'&list='+lista:'')}
}
// Sólo suena dentro de un carro: al bajarse se quita el reproductor y al volver a subir se pone otra vez.
// La primera vez que el jugador se sube, se le invita a poner su música; después se cambia en Pausa.
export function miMusica({enCarro,soltar},doc=document){
 const seccion=doc.querySelector('#musica')
 if(!seccion)return
 const campo=seccion.querySelector('input'),[poner,quitar]=seccion.querySelectorAll('button'),nota=seccion.querySelector('small')
 const leer=c=>{try{return localStorage.getItem(c)}catch{return null}}
 const guardar=(c,v)=>{try{localStorage.setItem(c,v)}catch{}}
 let elegido=leerEnlace(leer(CLAVE)||''),encendida=leer(CLAVE+'.apagada')!=='1',invitado=leer(CLAVE+'.invitado')==='1'
 let caja=null,invitacion=null
 const desmontar=()=>{caja?.remove();caja=null}
 const cerrarInvitacion=()=>{invitacion?.remove();invitacion=null}
 function apagar(){encendida=false;guardar(CLAVE+'.apagada','1');desmontar();quitar.hidden=true}
 function montar(){
  caja=doc.createElement('div');caja.id='reproductor'
  const x=doc.createElement('button');x.textContent='×';x.setAttribute('aria-label',tr('Quitar'));x.onclick=apagar
  const marco=doc.createElement('iframe')
  marco.title=tr('Mi música');marco.height=elegido.alto;marco.allow='autoplay; encrypted-media'
  // Sin origen, YouTube se niega a reproducir.
  marco.referrerPolicy='strict-origin-when-cross-origin';marco.src=elegido.src
  const botones=doc.createElement('div'),menos=doc.createElement('button')
  // Minimizado sólo suena. Spotify arranca abierto porque hay que darle reproducir; YouTube arranca solo.
  // Ojo: YouTube pide que su video quede a la vista, y puede bloquear un reproductor escondido.
  const spotify=elegido.src.includes('spotify'),guardado=leer(CLAVE+'.mini')
  let minimizado=guardado?guardado==='1':!spotify
  if(spotify)caja.className='spotify'
  menos.setAttribute('aria-label',tr('Minimizar'))
  const pintar=()=>{caja.classList.toggle('mini',minimizado);menos.textContent=minimizado?'♪':'–'}
  menos.onclick=()=>{minimizado=!minimizado;guardar(CLAVE+'.mini',minimizado?'1':'0');pintar()};pintar()
  botones.append(menos)
  botones.append(x);caja.append(botones,marco);doc.body.append(caja)
 }
 // Devuelve si el enlace sirvió. Con el jugador a pie queda guardado para cuando se suba.
 function escoger(texto){
  const enlace=leerEnlace(texto)
  if(!enlace)return false
  elegido=enlace;encendida=true;campo.value=texto.trim();quitar.hidden=false
  guardarMusica(texto)
  desmontar();if(enCarro())montar()
  nota.textContent=tr(caja?'Suena en la ventanita de la derecha.':'Sonará cuando te subas a un carro.')
  return true
 }
 const MAL='Ese enlace no es de YouTube ni de Spotify.'
 // Las letras que se escriben aquí no son órdenes del juego (P reanudaría, E bajaría del carro).
 const escribir=(entrada,aceptar)=>entrada.onkeydown=e=>{if(e.key==='Escape')return;e.stopPropagation();if(e.key==='Enter')aceptar()}
 function invitar(){
  invitado=true;guardar(CLAVE+'.invitado','1');soltar()
  invitacion=doc.createElement('div');invitacion.id='invitaMusica';invitacion.setAttribute('role','dialog')
  const crear=(tipo,texto)=>{const n=doc.createElement(tipo);n.textContent=texto;return n}
  const titulo=crear('b',tr('¿Quieres poner tu música?')),entrada=campo.cloneNode(),botones=doc.createElement('div')
  const si=crear('button',tr('Poner')),no=crear('button',tr('Ahora no')),aviso=crear('small',tr('Después la cambias en Pausa, en Mi música.'))
  const aceptar=()=>{if(escoger(entrada.value))cerrarInvitacion();else aviso.textContent=tr(MAL)}
  entrada.value='';si.onclick=aceptar;no.onclick=cerrarInvitacion;escribir(entrada,aceptar)
  botones.append(si,no);invitacion.append(titulo,entrada,botones,aviso);doc.body.append(invitacion)
 }
 function revisar(){
  if(!enCarro()){desmontar();cerrarInvitacion();return}
  if(!elegido){if(!invitado)invitar()}
  else if(encendida&&!caja)montar()
 }
 campo.value=leer(CLAVE)||'';quitar.hidden=!(elegido&&encendida)
 const sonar=()=>{if(!escoger(campo.value))nota.textContent=tr(MAL)}
 poner.onclick=sonar;quitar.onclick=apagar;escribir(campo,sonar)
 // Tras usar el reproductor, el teclado vuelve al juego con un clic afuera.
 doc.addEventListener('pointerdown',()=>{if(doc.activeElement?.tagName==='IFRAME'){doc.activeElement.blur();window.focus()}},true)
 setInterval(revisar,300)
}
