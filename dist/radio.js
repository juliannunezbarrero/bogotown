// Radio de emisoras reales de Bogotá al volante, con una rueda para elegirlas; en pantalla táctil, además, un
// selector de flechas. Cada una se oye en vivo desde su propio servidor, en un solo <audio> fuera del AudioContext: algunas no mandan CORS.
import {tr} from './idioma.js'
const {abs,atan2,sin,cos,hypot,round,floor,random,max,min,sign,PI}=Math
const SWT='https://playerservices.streamtheworld.com/api/livestream-redirect/',RTVC='https://streaming.rtvc.gov.co/'
// Las de streamtheworld publican en Triton (XML) la canción que suena.
const TRITON=m=>'https://np.tritondigital.com/public/nowplaying?mountName='+m+'&numberToFetch=1&eventType=track'
// [nombre, color, dirección, logo en emisoras/, sonoridad, dónde se pregunta la canción]. El color sale del logo;
// los logos son marcas de sus dueños (CREDITS.md). Las que no traen la última no la publican: sólo va su nombre.
// Agregar o cambiar una emisora es una fila: la rueda se reparte sola y los gustos van por el nombre del logo.
// La sonoridad es la integrada, en LUFS, medida el 2026-12-25 con «ffmpeg -t 70 -i <dirección> -af ebur128 -f null -»
// en dos muestras de 45 a 70 s. Hay que repetirla si una emisora suena más o menos que las demás.
// El orden es el de la rueda de GTA V: rock, pop, hip hop, hablada, country, latina, clásicos, hablada, jazz y
// mundo, experimental e indie.
export const EMISORAS=[
 ['Radioacktiva 97.9','#24e4b4',SWT+'RADIO_ACTIVA.mp3','radioacktiva',-12.3,TRITON('RADIO_ACTIVA')],
 ['La X 103.9','#ffffff','https://s5.radio.co/s980fc5249/listen','lax',-7.8,'https://public.radio.co/api/v2/s980fc5249/track/current'],
 // Su señal conserva el nombre de la emisora que había antes en el 99.9.
 ['Caracol Estéreo 99.9','#ff8a3d',SWT+'WRADIO.mp3','caracolestereo',-13.2,TRITON('WRADIO')],
 ['LOS40 100.4','#6b7ff0',SWT+'LOS40_COLOMBIA.mp3','los40',-13.3,TRITON('LOS40_COLOMBIA')],
 ['Vibra 104.9','#b45ae0',SWT+'VIBRA.mp3','vibra',-9.0,TRITON('VIBRA')],
 ['La Mega 90.9','#b4e448','https://mdstrm.com/audio/632c9ae6660fef03fe3855fe/icecast.audio','lamega',-11.5],
 ['La FM 94.9','#3d9cf5','https://mdstrm.com/audio/632c9b23d1dcd7027f32f7fe/icecast.audio','lafm',-21.0],
 ['Caracol Radio 100.9','#e8414a',SWT+'CARACOL_RADIO.mp3','caracolradio',-12.7,TRITON('CARACOL_RADIO')],
 ['Blu Radio 89.9','#00b4f0',SWT+'BLURADIO.mp3','bluradio',-20.1],
 ['Radio Uno 88.9','#ffdd00','https://mdstrm.com/audio/632c9bbcaa9ace684913b81b/icecast.audio','radiouno',-9.7],
 ['La Kalle 96.9','#a531ff',SWT+'LA_KALLE.mp3','lakalle',-15.9],
 ['Candela 101.9','#ffc933',SWT+'CANDELAESTEREO.mp3','candela',-16.6,TRITON('CANDELAESTEREO')],
 ['Olímpica 105.9','#ff7a00',SWT+'OLP_BOGOTA.mp3','olimpica',-14.3,TRITON('OLP_BOGOTA')],
 ['Tropicana 102.9','#ee1f2a',SWT+'TROPICANA.mp3','tropicana',-13.2,TRITON('TROPICANA')],
 ['El Sol 105.4','#ffe600','https://mdstrm.com/audio/632c9b89aa9ace684913b815/icecast.audio','elsol',-7.8],
 // La del reproductor de ejercito.mil.co.
 ['Colombia Estéreo 93.4','#c9a227','https://radiolatina.info/8154/stream','colombiaestereo',-20.1],
 ['Radio Nacional 95.9','#24b4c0',RTVC+'Radio_Radionacional/Radionacional.stream/playlist.m3u8','nacional',-14.7],
 ['Radio UNAL 98.5','#f5c518','https://radio.unal.edu.co/streaming/bogota/;stream.mp3','unal',-11.9],
 ['LAUD 90.4','#c8373d','https://listas.udistrital.edu.co:8443/laud','laud',-11.6],
 ['Radiónica 99.1','#e43090',RTVC+'Radio_Radionica/Radionica.stream/playlist.m3u8','radionica',-21.4]
]
// Qué oye el dueño de cada carro. Las claves son los modelos de control.js y cinco clases que mandan sobre el
// modelo: avioneta, deportivo, taxi, moto y bus. Quedan en índices de EMISORAS.
export const GUSTOS={}
for(const [claves,logos] of [
 ['taxi ambulancia','olimpica candela caracolradio lakalle radiouno elsol'],
 ['prado150 fortuner','caracolradio lax caracolestereo bluradio lafm'],
 ['modely dolphin','radionica unal laud'],
 ['picanto3 swift grandi10 twingo hb20','los40 lamega'],
 ['mazda3 polo','lax radioacktiva caracolestereo'],
 ['logan2 symbol corsa','tropicana vibra olimpica'],
 ['duster1 sportage4 tucson cx5 corollacross vitara ecosport spin','vibra los40 caracolradio bluradio lafm'],
 ['hilux8 frontier ranger','candela olimpica nacional lakalle radiouno colombiaestereo'],
 ['nhr n300 kangoo h1 trafic ducato sprinter','candela olimpica nacional lakalle radiouno'],
 ['moto','lamega radioacktiva'],
 ['deportivo','los40 lax'],
 ['bus','olimpica candela tropicana lakalle radiouno elsol'],
 ['avioneta','caracolradio nacional lax']
]){
 const gusto=logos.split(' ').map(logo=>EMISORAS.findIndex(e=>e[3]===logo))
 for(const clave of claves.split(' '))GUSTOS[clave]=gusto
}
const N=EMISORAS.length,CASILLAS=N+1,PLAZO=1e4,SOSTENIDA=250,CLAVE='bogotown.radio'
// Todas al mismo volumen: cada una se corrige desde su sonoridad hasta OBJETIVO, con BASE para la que ya esté ahí,
// bajo para que se oigan el motor y el pito. No pasa por el AudioContext (algunas no mandan CORS y quedarían mudas);
// en el iPhone el navegador ignora audio.volume y suenan como vienen.
const BASE=.35,OBJETIVO=-13
export const volumenDe=i=>min(1,BASE*10**((OBJETIVO-EMISORAS[i][4])/20))
// Bicicletas no. Una avioneta estrellada, tampoco.
export const tieneRadio=c=>!!c&&c.tipo!=='bike'&&c.tipo!=='ebike'&&!c.averiada
// Casilla de la rueda en esa dirección, desde arriba y como el reloj. La última apaga.
export const casilla=(x,y)=>(round(atan2(x,-y)/(2*PI)*CASILLAS)+CASILLAS)%CASILLAS
// Para elegir como en GTA V: la marcada no se mueve hasta que se apunte a más de HOLGURA casillas de su centro. Con
// la palanca además camina hasta allá, RAPIDO segundos por casilla y FINO en la última, para poder parar justo. La
// palanca cuenta desde INCLINADA; si va de vuelta al centro (cae más de CAIDA por segundo) no mueve nada.
const HOLGURA=.8,RAPIDO=.03,FINO=.14,INCLINADA=.7,CAIDA=.8
// Nueve de cada diez veces suena una de las del dueño; la otra, o si no tiene gustos anotados, cualquiera.
export function sortear(c,azar){
 const gusto=GUSTOS[c.avion?'avioneta':c.sport?'deportivo':c.taxi?'taxi':c.ride?'moto':c.bus?'bus':c.real]
 return gusto&&azar()<.9?gusto[floor(azar()*gusto.length)]:floor(azar()*N)
}
// Título y artista por separado, o null si no hay canción, si empezó hace más de 10 minutos o si sólo repite la
// emisora. Triton llega en XML y Radio.co en JSON; «ahora», en milisegundos. Son textos de terceros: sólo van a
// textContent.
// LARGO sólo es un límite de seguridad: lo que no cabe gira.
const VIGENCIA=6e5,LARGO=160
const llano=t=>t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
const recortar=t=>t.length>LARGO?t.slice(0,LARGO-1)+'…':t
export function leerCancion(texto,emisora,ahora){
 let titulo,artista,desde
 if(texto[0]==='{'){
  const d=JSON.parse(texto).data
  titulo=d?.title;artista=d?.track_artist;desde=Date.parse(d?.start_time)
 }else{
  const n=new DOMParser().parseFromString(texto,'text/xml').querySelector('nowplaying-info')
  if(!n||n.getAttribute('type')==='ad')return null
  const de={}
  for(const q of n.querySelectorAll('property'))de[q.getAttribute('name')]=q.textContent
  titulo=de.cue_title;artista=de.track_artist_name;desde=n.getAttribute('timestamp')*1000
 }
 titulo=String(titulo??'').trim();artista=String(artista??'').trim()
 const propios=[emisora,emisora.replace(/ \d+\.\d$/,'')].map(llano)
 if(!titulo||propios.includes(llano(titulo))||!(abs(ahora-desde)<VIGENCIA))return null
 if(propios.includes(llano(artista)))artista=''
 if(artista){
  // Olímpica repite el artista dentro del título.
  const resto=titulo.endsWith(artista)?titulo.slice(0,-artista.length).match(/^(.*?)\s*[-–]\s*$/):
   titulo.startsWith(artista)?titulo.slice(artista.length).match(/^\s*[-–]\s*(.*)$/):null
  if(resto?.[1])titulo=resto[1]
 }
 // Algunas pegan los artistas con una coma («Randy,J Balvin»); la de los millares se queda.
 return {titulo:recortar(titulo),artista:recortar(artista.replace(/,(?=[^\s\d])/g,', '))}
}
// El nombre y, si lo trae, el dial.
const partir=nombre=>nombre.match(/^(.*?)(?: (\d+\.\d))?$/)
// Para texto sobre el fondo oscuro: el color de la emisora, aclarado si no llega a 4,5 a 1.
const lineal=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4
export const tinta=color=>{
 const [r,g,b]=[1,3,5].map(i=>lineal(parseInt(color.slice(i,i+2),16)))
 return .2126*r+.7152*g+.0722*b<.33?'color-mix(in srgb,'+color+',#fff 40%)':color
}
// Escribe sólo si cambia, y dice si cambió.
const poner=(nodo,texto)=>{if(nodo.textContent===texto)return false;nodo.textContent=texto;return true}
const guardar=i=>{try{localStorage.setItem(CLAVE,i<0?'apagada':EMISORAS[i][0])}catch{}}

// La radio entre emisoras, como quien mueve el dial: soplo de 300 a 5000 Hz cuyo volumen y brillo derivan al
// azar, con alguna caída o subida de señal y un silbido de sintonía de vez en cuando. A esa banda le bastan 16 kHz.
// Entera tarda de 15 a 35 ms en hacerse: va por partes, con un respiro en cada «yield». «corto» es medio segundo
// parejo y sin silbidos, que se hace de una vez. buffer.entradas: desde dónde se puede entrar sin caer en un bajón.
const HZ=16000,DURA=7,EMPALME=HZ/10
export function*ruidoDeRadio(ac,corto=false){
 const n=HZ*(corto?.5:DURA),d=new Float32Array(n+EMPALME),entradas=[]
 // Pasaaltos fijo a 300 Hz y pasabajos que se mueve entre 2200 y 5000 Hz, ambos de segundo orden.
 const w=2*PI*300/HZ,q=sin(w)/1.414,k=cos(w),b=(1+k)/2/(1+q),a1=-2*k/(1+q),a2=(1-q)/(1+q)
 let x1=0,x2=0,y1=0,y2=0,z1=0,z2=0,c0=0,c1=0,c2=0
 let ini=0,fin=0,nivel0=1,nivel=1,corte0=3500,corte=3500
 for(let i=0;i<d.length;i++){
  if(i===fin){
   // Cada tramo dura de 0,2 a 0,9 s y termina en un volumen y un brillo nuevos.
   const s=random()
   ini=i;fin=corto?d.length:i+round(HZ*(.2+.7*random()));nivel0=nivel;corte0=corte
   nivel=corto?1:s<.12?.2+.25*random():s<.22?1.35+.3*random():.65+.55*random();corte=corto?3500:2200+2800*random()
   if(i>=EMPALME&&i<n&&nivel0>=.65&&nivel>=.65)entradas.push(i)
  }
  const u=(1-cos(PI*(i-ini)/(fin-ini)))/2
  if(!(i&63)){
   const v=2*PI*(corte0+(corte-corte0)*u)/HZ,p=sin(v)/1.414,m=cos(v)
   c0=(1-m)/2/(1+p);c1=-2*m/(1+p);c2=(1-p)/(1+p)
  }
  const x=random()*2-1,y=b*(x-2*x1+x2)-a1*y1-a2*y2,z=c0*(y+2*y1+y2)-c1*z1-c2*z2
  x2=x1;x1=x;y2=y1;y1=y;z2=z1;z1=z
  d[i]=z*.6*(nivel0+(nivel-nivel0)*u)
  if((i&8191)===8191)yield
 }
 // De uno a tres silbidos por vuelta: cuándo, qué tono, hacia dónde barre y cuánto dura, al azar.
 for(let r=corto?0:1+floor(random()*3);r--;){
  const largo=round(HZ*(.35+random())),desde=EMPALME+floor(random()*(n-EMPALME-largo))
  const paso=(random()<.5?.45+.2*random():1.5+random())**(1/largo),alto=.04+.05*random()
  let f=700+1600*random(),fase=0
  for(let i=0;i<largo;i++){
   const e=sin(PI*i/largo);fase+=2*PI*f/HZ;f*=paso
   d[desde+i]+=sin(fase)*alto*e*e
  }
  yield
 }
 // La cola se funde con el comienzo: el bucle empalma sin salto.
 for(let i=0;i<EMPALME;i++){const t=i/EMPALME*PI/2;d[i]=d[i]*sin(t)+d[n+i]*cos(t)}
 const buffer=ac.createBuffer(1,n,HZ)
 buffer.getChannelData(0).set(d.subarray(0,n))
 buffer.entradas=entradas.length?entradas:[0]
 return buffer
}
// Volumen de la estática: bien por debajo de la emisora. Entra en 40 ms y sale en 0,15 s para que no chasquee.
// Al sonar la emisora se queda ESPERA más: «playing» llega hasta 0,2 s antes de que se oiga.
const VOLUMEN=.07,ENTRADA=.04,SALIDA=.15,ESPERA=.25
// La canción se pregunta cada CADA con un LIMITE por pedido; CARTEL es lo que dura a la vista.
const CADA=25e3,LIMITE=5e3,CARTEL=4e3
// Lo que gira espera PAUSA para que se lea el comienzo; con ello el aviso dura una vuelta, hasta TOPE.
const PAUSA=1300,TOPE=12e3
// Táctil: LARGA es lo que se mantiene el botón para abrir la rueda; DIAL, la espera para conectar después de la
// última flecha; SELECTOR, lo que dura abierto sin tocarlo.
const LARGA=400,DIAL=400,SELECTOR=5e3

export function radioAlVolante(doc,{p,puede,say,movil,azar=random,memoria=new WeakMap(),contexto=()=>null,pedir=(url,op)=>fetch(url,op),cargarHls=()=>import('./hls.light.min.mjs').then(m=>m.default)}){
 const audio=doc.createElement('audio')
 audio.preload='none'
 // elegida: la última que escogió el jugador, la única que se guarda. actual: la de este carro, -1 apagada.
 // sonando: la que tiene puesta el <audio>. vez: descarta respuestas viejas.
 let elegida=leer(),actual=elegida,sonando=-1,vez=0,plazo=0,fallos=0,sinGesto=false,hls=null,carro=null
 let abierta=false,porTecla=false,apuntada=false,marcada=-1,sostenida=0,rx=0,ry=0,conLogos=false
 // buscando: todavía no suena. avisando: el aviso está a la vista.
 let buscando=false,avisando=false,reloj=0,ruido=null,borrador=null,tejido=null,fuente=null,volumen=null
 // cancion: la que suena ahora, sin historial. errores: fallos seguidos al preguntarla en la emisora conErrores.
 let vuelta=0,cancion=null,sondeo=0,pedido=null,errores=0,conErrores=-1,hora=null
 // pico: lo más inclinada que venía la palanca. tramo: tiempo juntado para el siguiente paso. giro: rueda del ratón.
 let pico=0,tramo=0,giro=0
 // El selector táctil. ultima: la que vuelve al prender. espera: el dial todavía se está moviendo.
 // sonado: el <audio> ya tocó alguna vez.
 let selector=false,oculta=0,espera=0,ultima=-1,larga=0,fueLarga=false,desliza=null,sonado=false

 function leer(){
  let v=null
  try{v=localStorage.getItem(CLAVE)}catch{}
  // Por el nombre sin dial: quien la guardó cuando no lo llevaba no la pierde.
  const i=v?EMISORAS.findIndex(e=>partir(e[0])[1]===partir(v)[1]):-1
  if(i>=0||v==='apagada')return i
  // La primera vez: en el computador una al azar; en el celular apagada, por los datos.
  if(movil)return -1
  return floor(azar()*N)
 }

 // ---- La emisora de cada carro ----
 // Se anota en memoria, nunca en el navegador: una sola anotación por carro, que se va con él.
 function anotar(){
  if(!tieneRadio(carro)||carro.tm)return
  let a=memoria.get(carro)
  if(!a)memoria.set(carro,a={})
  a.placa=carro.num;a.emisora=actual
 }
 // Al subirse: el conocido sigue como quedó; el del garaje o el TransMilenio, con la elegida; uno ajeno, con la de
 // su dueño, salvo en el celular con la radio apagada. Con otra placa, el mismo objeto es otro carro.
 function subirse(){
  const a=memoria.get(carro)
  actual=a&&a.placa===carro.num?a.emisora:carro.garaje||carro.tm||movil&&elegida<0?elegida:sortear(carro,azar)
  fallos=0;anotar()
 }

 // ---- Mientras no suena: aviso y estática ----
 function prender(entrada=ENTRADA){
  const ac=contexto()
  if(!ac||fuente)return
  if(!ruido)tejer(ac)
  // Si todavía se está haciendo, suena ya uno corto.
  const buffer=ruido||(borrador??=deUnaVez(ac)),t=ac.currentTime
  fuente=ac.createBufferSource();fuente.buffer=buffer;fuente.loop=true
  volumen=ac.createGain();volumen.gain.setValueAtTime(0,t);volumen.gain.linearRampToValueAtTime(VOLUMEN,t+entrada)
  // Cada vez suena distinta: entra por un punto al azar y a un paso un poco distinto.
  fuente.playbackRate.value=.94+.12*random()
  fuente.connect(volumen);volumen.connect(ac.destination);fuente.start(0,buffer.entradas[floor(random()*buffer.entradas.length)]/HZ)
 }
 function deUnaVez(ac){
  const g=ruidoDeRadio(ac,true)
  let r
  do r=g.next();while(!r.done)
  return r.value
 }
 // El soplo se hace una sola vez, una parte en cada turno para no dar un tirón.
 function tejer(ac){
  if(tejido)return
  tejido=ruidoDeRadio(ac)
  const paso=()=>{
   const {value,done}=tejido.next()
   if(!done)return setTimeout(paso,0)
   ruido=value;borrador=null
   // Si estaba sonando el corto, se cruza con el completo.
   if(buscando){apagar();prender(SALIDA)}
  }
  setTimeout(paso,0)
 }
 function apagar(espera=0){
  if(!fuente)return
  const t=contexto().currentTime,g=volumen.gain,v=g.value
  g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.setValueAtTime(v,t+espera);g.linearRampToValueAtTime(0,t+espera+SALIDA)
  fuente.stop(t+espera+SALIDA);fuente=null
 }
 // Con canción, la emisora queda de rótulo sobre ella; sin canción, su nombre grande con el estado debajo.
 // Devuelve lo que tarda una vuelta de lo que gira, o 0.
 function mostrar(i,estado='',c=null){
  const [nombre,color,,archivo]=EMISORAS[i],ruta='emisoras/'+archivo+'.webp'
  // Mientras llega el logo sale el nombre solo.
  if(logoAviso.getAttribute('src')!==ruta){logoAviso.hidden=true;logoAviso.setAttribute('src',ruta)}
  // Sólo si cambia: reescribir lo mismo haría que el lector de pantalla lo repitiera.
  const cambio=poner(nombreAviso,nombre)|escribir(rotuloTitulo,c?.titulo??'')|escribir(rotuloArtista,c?c.artista:estado),estaba=avisando
  aviso.classList[c?'add':'remove']('conCancion');aviso.style.setProperty('--tinta',tinta(color))
  asomar()
  if(cambio||!estaba)medirAviso()
  return vuelta
 }
 // Aparece en el mismo cuadro; sólo al irse se desvanece.
 function asomar(){
  if(!selector)aviso.classList.remove('selector')
  else poder.setAttribute('aria-label',tr(actual<0?'Prender la radio':'Apagar la radio'))
  clearTimeout(reloj);avisando=true;aviso.style.transition='none';aviso.classList.add('visible')
 }
 // Sólo con el selector: apagada no hay aviso que mostrar.
 function apagada(){
  poner(nombreAviso,APAGAR[0]);escribir(rotuloTitulo,'');escribir(rotuloArtista,'')
  logoAviso.hidden=true;logoAviso.removeAttribute('src')
  aviso.classList.remove('conCancion');asomar();medirAviso()
 }
 // Al irse se queda quieto donde va; los giros se quitan cuando ya no se ve.
 function ocultar(){
  // Con el selector abierto se queda.
  if(selector)return
  avisando=false;aviso.style.transition='';aviso.classList.remove('visible')
  for(const r of enAviso)for(const a of r.giros)a.pause()
 }
 function buscar(i){buscando=true;pintarCancion();mostrar(i,tr('Sintonizando…'));prender()}
 // Ya suena: queda el nombre un momento, como los demás avisos.
 function sono(i){
  if(!buscando)return
  buscando=false;apagar(ESPERA);pintarCancion()
  const dura=mostrar(i,'',cancion)
  reloj=setTimeout(ocultar,cancion?cartel(dura):2310)
 }
 function callar(){buscando=false;apagar();clearTimeout(reloj);ocultar()}

 // ---- Artista y canción ----
 // En la rueda sólo va la de la emisora marcada, si es la que está sonando.
 function pintarCancion(){
  const c=marcada===sonando&&!buscando?cancion:null
  if((escribir(giraTitulo,c?.titulo??'')|escribir(giraArtista,c?.artista??''))&&abierta)girar(enRueda)
 }
 // Una vuelta completa y un momento más para volver a leer el comienzo.
 const cartel=dura=>min(TOPE,max(CARTEL,dura+500))
 // Canción nueva: a la rueda y, unos segundos, al aviso.
 function estrenar(i,c){
  if(c?.titulo===cancion?.titulo&&c?.artista===cancion?.artista)return
  cancion=c;pintarCancion()
  if(!c||buscando)return
  const dura=mostrar(i,'',c)
  reloj=setTimeout(ocultar,cartel(dura))
 }
 // Un solo reloj y un solo pedido a la vez: mientras se pide, el reloj lo corta; después espera al siguiente.
 function consultar(i,v){
  const corte=pedido=new AbortController()
  sondeo=setTimeout(()=>corte.abort(),LIMITE)
  // La hora la da el servidor del juego, una sola vez: el reloj del equipo puede estar mal y las emisoras no dejan
  // leer su «Date» desde el navegador. Si no se consigue, se usa la del equipo.
  hora??=pedir(import.meta.url,{method:'HEAD',cache:'no-store'}).then(r=>Date.parse(r.headers.get('date'))-Date.now()||0).catch(()=>0)
  const dato=pedir(EMISORAS[i][5],{signal:corte.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
   .then(r=>{if(!r.ok)throw Error(r.status);return r.text()})
  // Un fallo no toca el audio ni se avisa.
  Promise.all([dato,hora]).then(([texto,desfase])=>{
   if(v!==vez)return
   estrenar(i,leerCancion(texto,EMISORAS[i][0],Date.now()+desfase));errores=0
  }).catch(()=>{
   if(v===vez&&++errores>=3)estrenar(i,null)
  }).finally(()=>{
   if(v!==vez)return
   clearTimeout(sondeo);pedido=null
   sondeo=errores<3?setTimeout(()=>consultar(i,v),CADA):0
  })
 }

 // ---- Sonido ----
 function cortar(){
  vez++;clearTimeout(plazo);plazo=0;sonando=-1
  clearTimeout(sondeo);sondeo=0;pedido?.abort();pedido=null;cancion=null;pintarCancion()
  hls?.destroy();hls=null
  audio.onplaying=audio.onwaiting=audio.onstalled=audio.onerror=audio.onended=null
  // Pausar no basta: sin quitar la dirección seguiría descargando.
  audio.pause();audio.removeAttribute('src');audio.load()
 }
 function abrir(i){
  const v=vez,url=EMISORAS[i][2]
  sonando=ultima=i;sonado=true;audio.volume=volumenDe(i)
  // Al cambiar de emisora se vuelve a intentar.
  if(i!==conErrores){conErrores=i;errores=0}
  const esperar=()=>{
   if(v!==vez)return
   plazo||=setTimeout(()=>caer(v),PLAZO);buscar(i)
  }
  const tocar=()=>audio.play()?.catch(e=>{
   if(v!==vez)return
   // Sin un gesto del jugador el navegador no deja sonar: no es culpa de la emisora.
   if(e.name==='NotAllowedError'){cortar();callar();sinGesto=true}else caer(v)
  })
  audio.onplaying=()=>{
   if(v!==vez)return
   clearTimeout(plazo);plazo=0;fallos=0;sono(i)
   if(EMISORAS[i][5]&&!sondeo&&errores<3)consultar(i,v)
  }
  audio.onwaiting=esperar
  // «stalled» también llega con audio de sobra guardado: sólo cuenta si ya no hay qué oír.
  audio.onstalled=()=>{if(audio.readyState<3)esperar()}
  audio.onerror=audio.onended=()=>caer(v)
  esperar()
  const directo=()=>{audio.src=url;tocar()}
  // hls.js va primero: Chromium dice «maybe» al HLS nativo y con estas dos emisoras no lo sabe leer.
  // El nativo queda para donde hls.js no corre, como un iPhone sin MediaSource.
  if(url.endsWith('.m3u8'))cargarHls().then(Hls=>{
   if(v!==vez)return
   if(!Hls.isSupported())return audio.canPlayType('application/vnd.apple.mpegurl')?directo():caer(v)
   hls=new Hls()
   hls.on(Hls.Events.ERROR,(_,d)=>{if(d.fatal)caer(v)})
   hls.loadSource(url);hls.attachMedia(audio);tocar()
  }).catch(()=>caer(v))
  else directo()
 }
 // No respondió: se pasa a la siguiente. Si ya van todas, se apaga.
 function caer(v){
  if(v!==vez)return
  const mala=sonando
  cortar()
  if(++fallos>=N){actual=-1;fallos=0;say(tr('Ninguna emisora responde. Radio apagada'))}
  else{actual=(mala+1)%N;anotar();say(tr('{mala} no responde. Va {otra}',{mala:EMISORAS[mala][0],otra:EMISORAS[actual][0]}))}
  sincronizar()
 }
 // Se llama en cada cuadro y al cambiar lo que decide si suena. No crea nada si todo sigue igual.
 function sincronizar(){
  // El soplo se va haciendo apenas hay contexto de audio, aunque se vaya a pie.
  if(!tejido){const ac=contexto();if(ac)tejer(ac)}
  const c=p.seat
  if(c!==carro){
   carro=c;cerrar();boton.hidden=!tieneRadio(c)
   if(tieneRadio(c)){cargarLogos();subirse()}
  }
  else if(c?.averiada)cerrar()
  const suena=!sinGesto&&actual>=0&&tieneRadio(c)&&puede()
  if(espera&&!suena){clearTimeout(espera);espera=0}
  const quiere=suena&&!espera?actual:-1
  // Al saltar de una caída a la siguiente no pasa por aquí: la estática sigue sin cortarse.
  if(quiere<0&&!espera&&(buscando||avisando&&!selector)){callar();if(selector&&actual<0)apagada()}
  if(quiere===sonando)return
  if(sonando>=0)cortar()
  if(quiere>=0)abrir(quiere)
 }
 function elegir(i){
  sinGesto=false;elegida=i;guardar(i)
  if(i!==actual){actual=i;fallos=0;if(i<0&&!selector)say(tr('Radio apagada'))}
  anotar();sincronizar()
 }

 // ---- Lo que no cabe, gira ----
 // Como en los radios de carro. Cada rótulo es una caja con una cinta: el texto y, para dar la vuelta, su copia.
 const vista=doc.defaultView
 function rotulo(caja,dosLineas=false){
  const cinta=doc.createElement('span'),texto=doc.createElement('span'),copia=doc.createElement('span')
  copia.setAttribute('aria-hidden','true');cinta.append(texto,copia);caja.append(cinta);caja.hidden=true
  return {caja,cinta,texto,copia,dosLineas,giros:[]}
 }
 function escribir(r,texto){r.caja.hidden=!texto;return poner(r.texto,texto)}
 function detener(grupo){
  for(const r of grupo){
   for(const a of r.giros)a.cancel()
   r.giros.length=0;r.caja.classList.remove('gira');poner(r.copia,'')
  }
 }
 // Mide una vez y pone a girar lo que se desborda; devuelve lo que tarda la vuelta, en ms, o 0. Arrancan juntos y a
 // la misma velocidad: el corto espera al largo.
 function girar(grupo){
  detener(grupo)
  if(vista?.matchMedia('(prefers-reduced-motion:reduce)').matches)return 0
  const largos=grupo.filter(({caja,dosLineas})=>dosLineas?caja.scrollHeight>caja.clientHeight+1:caja.scrollWidth>caja.clientWidth)
  if(!largos.length)return 0
  for(const r of largos){r.caja.classList.add('gira');poner(r.copia,'  •  '+r.texto.textContent)}
  // 45 px/s en 720p, y en proporción con la pantalla.
  const rapidez=max(40,vista?min(vista.innerWidth,vista.innerHeight)/16:0)
  const pasos=largos.map(r=>r.copia.getBoundingClientRect().width),dura=PAUSA+max(...pasos)/rapidez*1000
  largos.forEach((r,i)=>{
   const anda=pasos[i]/rapidez*1000,ini=PAUSA/dura,fin=(PAUSA+anda)/dura,borde=min(500,anda/4)/dura
   const inicio={transform:'translateX(0)'},final={transform:'translateX(-'+pasos[i]+'px)'},opciones={duration:dura,iterations:Infinity}
   // El borde izquierdo sólo se desvanece mientras hay letras escondidas: en la pausa, la primera va entera.
   const quieto={maskPosition:'-1.2em 0',maskSize:'calc(100% + 1.2em) 100%'},andando={maskPosition:'0em 0',maskSize:'calc(100% + 0em) 100%'}
   r.giros.push(r.cinta.animate([inicio,{...inicio,offset:ini},{...final,offset:fin},final],opciones),
    r.caja.animate([quieto,{...quieto,offset:ini},{...andando,offset:ini+borde},{...andando,offset:fin-borde},{...quieto,offset:fin},quieto],opciones))
  })
  return dura
 }
 // Con la rueda abierta el aviso no se ve: no gira.
 function medirAviso(){
  if(abierta){detener(enAviso);vuelta=0}
  else if(avisando)vuelta=girar(enAviso)
 }
 vista?.addEventListener('resize',()=>{if(abierta)girar(enRueda);medirAviso()})

 // ---- Rueda ----
 // Con clic basta, salvo para un segundo dedo (el otro va en el gas): ése no produce clic.
 const alTocar=(nodo,f)=>{nodo.onclick=f;nodo.onpointerup=e=>{if(e.isPrimary===false)f(e)}}
 // «Radio apagada» lleva el signo de apagado; su nombre sale al centro.
 const APAGADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v8M7.8 6.9a7.5 7.5 0 1 0 8.4 0"/></svg>'
 const APAGAR=[tr('Radio apagada'),'#b0b8ba'],rueda=doc.createElement('div'),centro=doc.createElement('output')
 rueda.id='rueda';rueda.hidden=true
 rueda.setAttribute('role','dialog');rueda.setAttribute('aria-label',tr('Radio'))
 const botones=[...EMISORAS,APAGAR].map(([nombre,color],i)=>{
  const b=doc.createElement('button'),[,marca,dial='']=partir(nombre)
  b.type='button';b.setAttribute('aria-label',nombre)
  b.innerHTML=i===N?APAGADO:'<span>'+marca+'</span><small>'+dial+'</small>'
  b.style.setProperty('--color',color)
  b.style.setProperty('--x',sin(i*2*PI/CASILLAS));b.style.setProperty('--y',-cos(i*2*PI/CASILLAS))
  alTocar(b,()=>{cerrar();elegir(i<N?i:-1)})
  return b
 })
 // Arriba la emisora con su dial; debajo, lo que suena.
 const titulo=doc.createElement('span'),marcaRueda=doc.createElement('b'),dialRueda=doc.createElement('small')
 const debajo=doc.createElement('small'),tituloRueda=doc.createElement('b'),artistaRueda=doc.createElement('small')
 titulo.append(marcaRueda,' ',dialRueda);debajo.append(tituloRueda,artistaRueda);centro.append(titulo,debajo)
 const giraTitulo=rotulo(tituloRueda,true),giraArtista=rotulo(artistaRueda),enRueda=[giraTitulo,giraArtista]
 rueda.append(...botones,centro)
 alTocar(rueda,e=>{if(e.target===rueda)cerrar()})
 doc.body.append(rueda)
 const boton=doc.createElement('button')
 boton.type='button';boton.id='botonRadio';boton.className='round';boton.hidden=true;boton.textContent=tr('Radio')
 // Un toque abre o cierra el selector; mantenido, la rueda. Si tras mantenerlo aún llega un clic al botón, no cuenta.
 const tocado=()=>{
  if(fueLarga){fueLarga=false;return}
  if(selector)cerrarSelector();else abrirSelector()
 }
 boton.onpointerdown=()=>{
  fueLarga=false;clearTimeout(larga)
  larga=setTimeout(()=>{fueLarga=true;cerrarSelector();if(desplegar())botones[marcada].focus({preventScroll:true})},LARGA)
 }
 boton.onpointerup=e=>{clearTimeout(larga);if(e.isPrimary===false)tocado()}
 boton.onpointercancel=()=>clearTimeout(larga)
 // Sin esto, al soltar el toque largo el navegador hace clic en lo que la rueda dejó bajo el dedo: una ficha o el fondo.
 boton.ontouchend=e=>{if(fueLarga){fueLarga=false;e.preventDefault()}}
 boton.oncontextmenu=e=>e.preventDefault()
 boton.onclick=tocado
 // El aviso de la emisora. «status» lo anuncia a los lectores de pantalla.
 const aviso=doc.createElement('div'),logoAviso=doc.createElement('img'),textos=doc.createElement('span'),nombreAviso=doc.createElement('b'),tituloAviso=doc.createElement('strong'),estadoAviso=doc.createElement('small')
 aviso.id='avisoRadio';aviso.setAttribute('role','status')
 logoAviso.alt='';logoAviso.onload=()=>{logoAviso.hidden=false;medirAviso()};logoAviso.onerror=()=>{logoAviso.hidden=true}
 textos.append(nombreAviso,tituloAviso,estadoAviso)
 // Los controles del selector van en la misma pastilla; sin él no se ven.
 const control=(nombre,trazo,f)=>{
  const b=doc.createElement('button')
  b.type='button';b.setAttribute('aria-label',nombre)
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+trazo+'"/></svg>'
  alTocar(b,f)
  return b
 }
 const anterior=control(tr('Emisora anterior'),'M14.5 6l-6 6 6 6',()=>girarDial(-1))
 const posterior=control(tr('Emisora siguiente'),'M9.5 6l6 6-6 6',()=>girarDial(1))
 const poder=control(tr('Apagar la radio'),'M12 4v8M7.8 6.9a7.5 7.5 0 1 0 8.4 0',()=>encender()),controles=[anterior,posterior,poder]
 aviso.append(anterior,logoAviso,textos,posterior,poder)
 // También se pasa deslizando a los lados.
 aviso.onpointerdown=e=>{desliza=controles.includes(e.target)?null:e.clientX;aplazar()}
 aviso.onpointerup=e=>{
  const dx=desliza===null?0:e.clientX-desliza
  desliza=null
  if(selector&&abs(dx)>40)girarDial(dx<0?1:-1)
 }
 aviso.onpointercancel=()=>{desliza=null}
 const rotuloTitulo=rotulo(tituloAviso),rotuloArtista=rotulo(estadoAviso),enAviso=[rotuloTitulo,rotuloArtista]
 aviso.ontransitionend=()=>{if(!avisando)detener(enAviso)}

 // Se piden al subirse o al abrir la rueda, nunca al arrancar. Si uno falla queda su nombre en texto.
 function cargarLogos(){
  if(conLogos)return
  conLogos=true
  EMISORAS.forEach(([,,,logo],i)=>{
   const img=doc.createElement('img')
   img.alt='';img.onload=()=>botones[i].classList.add('conLogo');img.onerror=()=>img.remove()
   img.src='emisoras/'+logo+'.webp';botones[i].append(img)
  })
 }
 function marcar(i){
  marcada=i
  for(let j=0;j<CASILLAS;j++)botones[j].setAttribute('aria-pressed',String(j===i))
  const [nombre,color]=EMISORAS[i]||APAGAR
  const [,marca,dial='']=partir(nombre)
  poner(marcaRueda,marca);poner(dialRueda,dial)
  rueda.style.setProperty('--color',color);rueda.style.setProperty('--tinta',tinta(color));pintarCancion()
 }
 function desplegar(){
  if(!tieneRadio(p.seat))return false
  cargarLogos()
  abierta=true;apuntada=false;pico=tramo=giro=0
  marcar(actual<0?N:actual);rueda.hidden=false
  medirAviso();girar(enRueda)
  return true
 }
 // Casillas, con signo y por el lado corto, desde la marcada hasta donde se apunta.
 function lejos(x,y){
  const d=atan2(x,-y)/(2*PI)*CASILLAS-marcada
  return d-CASILLAS*round(d/CASILLAS)
 }
 // El ratón salta directo.
 function apuntar(x,y){
  if(!abierta)return
  apuntada=true
  if(abs(lejos(x,y))>HOLGURA)marcar(casilla(x,y))
 }
 function paso(d){apuntada=true;marcar((marcada+d+CASILLAS)%CASILLAS)}
 // La palanca del mando, en cada cuadro.
 function palanca(x,y,dt){
  if(!abierta)return
  const r=hypot(x,y)
  pico=max(r,pico-CAIDA*dt)
  const d=r<INCLINADA||r<pico-.1?0:lejos(x,y)
  if(abs(d)<=HOLGURA){tramo=0;return}
  const pide=abs(d)>1.5?RAPIDO:FINO
  tramo+=dt
  if(tramo<pide)return
  // Lo que sobra cuenta para el siguiente, sin adelantar más de un paso.
  tramo=min(tramo-pide,pide)
  paso(sign(d))
 }
 function cerrar(){
  clearTimeout(sostenida);sostenida=0
  clearTimeout(larga);clearTimeout(espera);espera=0;cerrarSelector()
  const estaba=abierta
  abierta=porTecla=false;rueda.hidden=true
  // Cerrada no queda nada girando en ella, y el aviso, si sigue, vuelve a empezar.
  if(estaba){detener(enRueda);medirAviso()}
 }
 function confirmar(){
  if(!abierta)return
  const i=marcada,cambia=apuntada
  cerrar()
  if(cambia)elegir(i<N?i:-1)
 }
 // ---- Selector táctil ----
 function aplazar(){clearTimeout(oculta);if(selector)oculta=setTimeout(cerrarSelector,SELECTOR)}
 function abrirSelector(){
  if(!tieneRadio(p.seat))return
  cargarLogos()
  selector=true;aviso.classList.add('selector')
  if(actual<0)apagada()
  else{mostrar(actual,buscando?tr('Sintonizando…'):'',buscando?null:cancion);medirAviso()}
  aplazar()
 }
 function cerrarSelector(){
  if(!selector)return
  selector=false;clearTimeout(oculta);clearTimeout(reloj);ocultar()
 }
 // Las flechas cambian de una vez el nombre y el logo, dan la vuelta y no pasan por «apagada»; se conecta sólo la
 // última, y mientras tanto suena la estática.
 function girarDial(d){
  if(!tieneRadio(p.seat))return
  const base=actual<0?ultima:actual,i=base<0?(d>0?0:N-1):(base+d+N)%N
  // La primera vez se conecta ya, dentro del toque: el iPhone no deja empezar a sonar después.
  const ya=sinGesto||!sonado
  sinGesto=false;elegida=actual=i;guardar(i);fallos=0;anotar()
  cortar();buscar(i);aplazar()
  clearTimeout(espera);espera=0
  if(ya)sincronizar();else espera=setTimeout(()=>{espera=0;sincronizar()},DIAL)
 }
 function encender(){
  clearTimeout(espera);espera=0;aplazar()
  if(actual<0)return elegir(ultima<0?sortear(p.seat,azar):ultima)
  ultima=actual;elegir(-1);apagada()
 }
 // Q: un toque pasa a la siguiente; sostenida abre la rueda y el ratón elige por dirección.
 function tecla(){
  if(abierta||sostenida||!tieneRadio(p.seat))return
  rx=ry=0
  sostenida=setTimeout(()=>{sostenida=0;porTecla=desplegar()},SOSTENIDA)
 }
 const siguiente=()=>elegir((actual+1)%N)
 function soltarTecla(){
  if(sostenida){cerrar();siguiente()}
  else if(porTecla)confirmar()
 }
 doc.addEventListener('mousemove',e=>{
  if(!porTecla)return
  rx+=e.movementX;ry+=e.movementY
  const r=hypot(rx,ry)
  if(r<25)return
  // Como una palanca: se recorta para que devolverse cueste poco.
  if(r>170){rx*=170/r;ry*=170/r}
  apuntar(rx,ry)
 })
 // Con la rueda abierta, la del ratón pasa de a una; un panel táctil, cada 50 px.
 doc.addEventListener('wheel',e=>{
  if(!abierta)return
  e.preventDefault();e.stopPropagation()
  giro+=e.deltaY*(e.deltaMode?33:1)
  if(abs(giro)<50)return
  paso(sign(giro));giro=rx=ry=0
 },{capture:true,passive:false})
 return {
  sincronizar,abrir:desplegar,apuntar,palanca,confirmar,cerrar,tecla,soltarTecla,siguiente,boton,aviso,
  hay:()=>tieneRadio(p.seat),
  // El navegador pidió un gesto: con este se intenta otra vez.
  gesto(){if(sinGesto){sinGesto=false;sincronizar()}},
  get abierta(){return abierta}
 }
}
