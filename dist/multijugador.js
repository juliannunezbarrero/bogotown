// Multijugador: los jugadores de una misma sala se ven caminar y manejar, y se
// pueden disparar. Caben 50 por sala. El servidor (servidor/src/plaza.js) junta las posiciones de todos y las reparte.
// Cada navegador manda la suya hasta 10 veces por segundo y decide si le dio a otro
// (sin árbitro: es para jugar entre amigos).
// Los carros de los demás son carros de verdad (autoInvitado) y su gente, el mismo personaje del jugador. Los que no
// alcanzan cupo de personaje, o cuyo modelo no ha bajado, son la misma persona en su versión liviana (figurasSala.js).
import {alturaRemota} from './salto.js'
import {entradaCilindro} from './impactos.js'
import {arsenal,pesos,ARMAS} from './arsenal.js'
import {protagonista} from './protagonista.js'
import {sueloDePie} from './personajes.js'
import {cars,autoInvitado,revestirAuto,ubicarAuto} from './cars.js'
import {monturaAjena,quitarMonturaAjena,pose} from './rides.js'
import {sentar} from './jinete.js'
import {telefono} from './telefono.js'
import {figurasSala} from './figurasSala.js'
import {enSala,tocaAuto} from './espacio.js'
import {semilla,iniciarCaida,posarCaida,libreParaCaer,personaJugador} from './enemigos.js'
import {tr,sinIdioma} from './idioma.js'
import {doble,glifo,segun} from './leyendas.js'

const opciones=new URLSearchParams(location.search)
const SERVIDOR='wss://salas.bogo.town'
function preferencia(clave){
 try{return localStorage.getItem('bogotown.'+clave)||''}catch{return ''}
}
const ENVIO=.1,PREMIO=2000,CUPO=50
// Se dibuja con un pequeño atraso, entre dos posiciones conocidas: así el paso y los carros van parejos aunque la red no.
const ATRASO=.14,ADELANTO=.25
// Personajes completos a la vez, los más cercanos. Cada uno son unos miles de triángulos y su propio esqueleto, así que
// el cupo baja solo si el equipo no llega a unos 40 cuadros por segundo y vuelve a subir si le sobra.
const PERSONAJES=telefono?[4,8]:[8,28],CERCA=140,LEJOS=420
// Medio ancho y medio largo de quien va a pie o en moto, para chocar (tocaAuto, en espacio.js).
const PERSONA_CHOQUE={ancho:.2,largo:.2,centro:0},MOTO_CHOQUE={ancho:.36,largo:.98,centro:0}
const COLORES=['#ff5c5c','#4fc3ff','#ffd84f','#7dff9b','#ff8cf0','#4f7dff','#c6ff4f','#4fffe0']

export function multijugador({T,scene,p,altura,piso,say,hud,salud,sonar,liberar,ir}){
 let ws=null,yo=null,nombre=preferencia('nombre'),sala=opciones.get('sala')||preferencia('sala')||'parche'
 let reloj=0,tiempo=0,envio=0,reintento=0,ultimaPose='',enviada=0,ultimaFicha='',ultimoTiro=0,bajas=0,caido=false,estado=null,visto=0,buscarAmigo=false
 // Los que ya estaban al entrar: sólo el recién llegado se corre.
 const antes=new Set()
 const otros=new Map()

 // ---- Interfaz ----
 const estilo=document.createElement('style')
 estilo.textContent=`#abrirSala{left:var(--mx);top:calc(var(--top) + 70px);border-radius:18px;background:#0b1518d9;color:#90d9ff;padding:8px 14px;font-size:13px;font-weight:650;z-index:5}
  #enLinea{left:var(--mx);top:calc(var(--top) + 109px);max-height:calc(100dvh - 161px);overflow:auto;touch-action:pan-y;z-index:5;background:#0b1518d9;border-radius:14px;padding:9px 12px;font-size:13px;
  min-width:170px;max-width:240px;box-shadow:0 3px 13px #0005;pointer-events:auto}
  #enLinea b{color:#4fc3ff}#enLinea button{padding:5px 11px;border-radius:14px;background:#4fc3ff;color:#06202c;font-weight:700;margin-top:6px}
  #enLinea button.gris{background:#ffffff26;color:#fff}#enLinea ul{list-style:none;margin:6px 0 0;padding:0}
  #enLinea button.ir{margin:0 0 0 6px;padding:2px 9px}#enLinea li{display:flex;justify-content:space-between;gap:10px}#enLinea li i{font-style:normal;opacity:.8}
  #enLinea input{box-sizing:border-box;width:100%;margin-top:5px;padding:6px 8px;border-radius:9px;border:1px solid #ffffff40;background:#0006;color:#fff;font:inherit}
  #enLinea small{display:block;opacity:.7;margin-top:4px}
  @media(pointer:coarse),(max-width:730px){
   #abrirSala{left:auto;right:var(--mx);top:calc(var(--top) + 97px);padding:7px 12px;font-size:12px}
   #enLinea{left:auto;right:var(--mx);top:calc(var(--top) + 131px);max-height:calc(100dvh - var(--top) - 161px)}
   #enLinea input{font-size:16px}
  }
  /* Celular acostado: no hay alto para otra fila, así que el botón va junto a los de arriba. */
  @media(pointer:coarse) and (max-height:480px){
   #abrirSala{left:auto;right:calc(max(14px,env(safe-area-inset-right)) + 194px);top:calc(var(--top) + 6px)}
   #enLinea{left:auto;right:var(--mx);top:calc(var(--top) + 96px);max-height:calc(100dvh - var(--top) - 126px)}
  }`
 document.head.appendChild(estilo)
 const panel=document.createElement('div')
 panel.id='enLinea'
 const abrir=document.createElement('button')
 abrir.id='abrirSala';abrir.setAttribute('aria-controls',panel.id)
 function mostrar(abierto){
  panel.hidden=!abierto
  abrir.setAttribute('aria-expanded',String(abierto))
  abrir.textContent=abierto?tr('Ocultar panel ×'):yo?tr('Mi sala'):tr('Jugar en línea')
 }
 abrir.onclick=()=>mostrar(panel.hidden)
 hud.appendChild(abrir)
 mostrar(opciones.has('sala'))
 // Que escribir el nombre no mueva al jugador ni dispare atajos
 for(const ev of ['keydown','keyup'])panel.addEventListener(ev,e=>e.stopPropagation())
 panel.addEventListener('pointerdown',e=>e.stopPropagation())
 hud.appendChild(panel)

 function pintar(){
  if(!ws){
   panel.innerHTML=`<b>${tr('Jugar en línea')}</b>
    <input class="nombre" placeholder="${tr('Tu nombre')}" maxlength="18" value="${esc(nombre)}">
    <input class="sala" placeholder="${tr('Sala')}" maxlength="32" value="${esc(sala)}">
    <button class="entrar">${tr('Entrar')}</button><small>${tr('Al entrar compartes tu nombre y posición en el juego con los demás de la sala.')}</small>`
   panel.querySelector('.entrar').onclick=()=>{
    nombre=panel.querySelector('.nombre').value.trim().slice(0,18)||tr('Jugador')
    sala=(panel.querySelector('.sala').value.trim().toLowerCase().replace(/[^\w-]/g,'')||'parche').slice(0,32)
    try{localStorage.setItem('bogotown.nombre',nombre);localStorage.setItem('bogotown.sala',sala)}catch{}
    buscarAmigo=true;conectar(true)
   }
   return
  }
  const lista=[...otros.values()].sort((a,b)=>(b.bajas||0)-(a.bajas||0)||a.nombre.localeCompare(b.nombre)).map(o=>`<li><span style="color:${o.color}">${esc(o.nombre||'…')}</span><i>${tr('{n} bajas',{n:o.bajas||0})} <button class="ir" data-id="${esc(o.id)}">${tr('Ir')}</button></i></li>`).join('')
  panel.innerHTML=`<b>${tr('Sala {sala}',{sala:esc(sala)})}</b> · ${yo?tr('{n} en línea',{n:otros.size+1}):tr('conectando…')}
   <ul><li><span>${tr('{nombre} (tú)',{nombre:esc(nombre)})}</span><i>${tr('{n} bajas',{n:bajas})}</i></li>${lista}</ul>
   <button class="partida">${partida?tr('Partida en juego'):tr('Empezar partida (10 bajas · 5 min)')}</button>
   <button class="invitar">${tr('Copiar invitación')}</button> <button class="gris salir">${tr('Salir')}</button>`
  panel.querySelector('.invitar').onclick=()=>{
   const url=new URL(location.href);url.pathname=sinIdioma(url.pathname);url.search='?sala='+encodeURIComponent(sala)
   navigator.clipboard?.writeText(url.href).then(()=>say(tr('Invitación copiada: {url}',{url:url.href})),()=>say(url.href))
  }
  panel.querySelector('.salir').onclick=()=>desconectar(false)
  for(const b of panel.querySelectorAll('.ir'))b.onclick=()=>{
   const o=otros.get(b.dataset.id)
   if(!o?.listo){say(tr('Todavía no se sabe dónde está'));return}
   irCon(o)
  }
  const boton=panel.querySelector('.partida')
  boton.disabled=!!partida
  boton.onclick=()=>{if(partida||!yo)return;enviar({t:'partida',dura:300,meta:10});empezarPartida(300,10,'')}
 }
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))

 // ---- Partida: todos contra todos a N bajas o hasta que se acabe el tiempo ----
 let partida=null
 const marcador=document.createElement('div')
 marcador.id='marcador';marcador.hidden=true
 hud.appendChild(marcador)
 const final=document.createElement('div')
 final.id='finPartida';final.hidden=true
 document.body.appendChild(final)
 estilo.textContent+=`#marcador{left:50%;top:var(--top);transform:translateX(-50%);background:#0b1518e0;border-radius:14px;padding:7px 14px;font-size:13px;
  display:flex;gap:12px;align-items:center;box-shadow:0 3px 13px #0006;white-space:nowrap}
  #marcador b{color:#ffdb61;font-variant-numeric:tabular-nums}#marcador span{font-weight:700}
  #finPartida{position:fixed;inset:0;z-index:55;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#000c;color:#fff;font:900 40px system-ui;text-transform:uppercase;letter-spacing:.05em}
  #finPartida ol{font:600 18px system-ui;text-transform:none;letter-spacing:0;margin:0;padding-left:24px}
  #finPartida button{font:700 15px system-ui;padding:9px 18px;border-radius:18px;background:#4fc3ff;color:#06202c;border:0;cursor:pointer}
  @media(max-width:730px){#marcador{top:calc(var(--top) + 40px);font-size:11px;gap:8px}}`
 // ' (tú)' marca la fila propia y se compara en español; sólo cambia al pintarla.
 const visible=j=>j.nombre.endsWith(' (tú)')?tr('{nombre} (tú)',{nombre:j.nombre.slice(0,-5)}):j.nombre
 function tabla(){
  return [{nombre:nombre+' (tú)',bajas,color:'#fff'},...[...otros.values()].map(o=>({nombre:o.nombre||'…',bajas:o.bajas||0,color:o.color}))].sort((a,b)=>b.bajas-a.bajas)
 }
 function empezarPartida(dura,meta,quien){
  partida={resta:dura,meta}
  bajas=0;for(const o of otros.values())o.bajas=0
  final.hidden=true
  const datos={quien,meta,min:Math.round(dura/60)}
  say(quien?tr('{quien} empezó una partida: el primero en {meta} bajas gana ({min} min)',datos):tr('Empezó una partida: el primero en {meta} bajas gana ({min} min)',datos))
  pintar()
 }
 function actualizarPartida(dt){
  if(!partida){marcador.hidden=true;return}
  partida.resta-=dt
  const t=tabla(),lider=t[0]
  marcador.hidden=false
  const s=Math.max(0,Math.ceil(partida.resta))
  const html=`<b>⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b>`+t.slice(0,4).map(j=>`<span style="color:${j.color}">${esc(visible(j))} ${j.bajas}</span>`).join('')+`<i>${tr('a {meta}',{meta:partida.meta})}</i>`
  if(marcador.innerHTML!==html)marcador.innerHTML=html
  if(partida.resta<=0||lider.bajas>=partida.meta){
   const empate=t.length>1&&t[1].bajas===lider.bajas
   final.innerHTML=`${empate?tr('Empate'):tr('Ganó {nombre}',{nombre:esc(lider.nombre.replace(' (tú)',''))})}<ol>${t.map(j=>`<li>${esc(visible(j))} · ${tr('{n} bajas',{n:j.bajas})}</li>`).join('')}</ol><button>${tr('Seguir jugando')} ${glifo('A')}</button>`
   final.querySelector('button').onclick=()=>{final.hidden=true}
   final.hidden=false
   partida=null;marcador.hidden=true
   if(!empate&&lider.nombre.endsWith('(tú)')){arsenal.sumar(10000);say(tr('¡Ganaste la partida! +{plata}',{plata:pesos(10000)}))}
  }
 }

 // ---- Chat en pantalla ----
 // Enter abre la caja, Enter envía, Esc cierra. Los mensajes se desvanecen solos.
 const RAPIDAS=[tr('¡Voy por ti!'),'😂','GG',tr('¡Ayuda!'),tr('¿Dónde están?'),tr('Nos vemos en el Parque de la 93')]
 const chat=document.createElement('div')
 chat.id='chat';chat.innerHTML=`<ul></ul><form hidden><input maxlength="120" autocomplete="off"><div class="rapidas"></div></form>`
 hud.appendChild(chat)
 const lista=chat.querySelector('ul'),form=chat.querySelector('form'),caja=form.querySelector('input')
 for(const r of RAPIDAS){const b=document.createElement('button');b.type='button';b.textContent=r;b.onclick=()=>{mandar(r);cerrarChat()};form.querySelector('.rapidas').appendChild(b)}
 // Con mando no hay Esc: un botón para cerrar.
 const sinChat=document.createElement('button');sinChat.type='button';sinChat.className='cerrar solo-mando';sinChat.innerHTML=tr('Cerrar')+' '+glifo('B');sinChat.onclick=()=>cerrarChat();form.querySelector('.rapidas').appendChild(sinChat)
 estilo.textContent+=`#chat{left:var(--mx);bottom:calc(var(--bot) + clamp(148px,15vw,216px) + 41px);width:min(380px,70vw);pointer-events:none;font-size:13px}
  #chat ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px}
  #chat li{background:#0b1518c4;border-radius:10px;padding:4px 9px;width:fit-content;max-width:100%;text-shadow:0 1px 2px #000;transition:opacity 1s;overflow-wrap:anywhere}
  #chat li.viejo{opacity:0}#chat li b{margin-right:6px}
  #chat form{pointer-events:auto;margin-top:6px}#chat input{box-sizing:border-box;width:100%;padding:8px 11px;border-radius:12px;border:1px solid #4fc3ff;background:#0b1518ee;color:#fff;font:inherit;font-size:14px;outline:none}
  #chat .rapidas{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}#chat .rapidas button{padding:4px 9px;border-radius:12px;background:#4fc3ff33;color:#fff;font-size:12px}
  #chat .abrir{pointer-events:auto;margin-top:5px;padding:5px 10px;border-radius:12px;background:#0b1518d9;color:#9fe6ff;font-size:12px}
  @media(pointer:coarse),(max-width:730px){#chat{bottom:auto;top:calc(var(--top) + 193px);width:min(300px,60vw);font-size:11px}#chat input{font-size:16px}}
  @media(max-height:550px){#chat{top:calc(var(--top) + 48px);left:50%;transform:translateX(-50%);width:42vw}#chat ul{max-height:18vh;overflow:hidden;justify-content:flex-end}}`
 // Botón para abrir el chat en celulares (sin tecla Enter a la mano)
 const abrirChat=document.createElement('button');abrirChat.className='abrir';abrirChat.innerHTML=doble('💬 Chat (Enter)','💬 Chat');abrirChat.hidden=true
 abrirChat.onclick=e=>{e.stopPropagation();mostrarChat()}
 chat.appendChild(abrirChat)
 function linea(quien,texto,color){
  const li=document.createElement('li')
  li.innerHTML=(quien?`<b style="color:${color}">${esc(quien)}</b>`:'')+`<span${quien?'':` style="color:${color}"`}>${esc(texto)}</span>`
  lista.appendChild(li)
  while(lista.children.length>7)lista.firstChild.remove()
  setTimeout(()=>li.classList.add('viejo'),12000)
  setTimeout(()=>li.remove(),13200)
 }
 function mandar(texto){
  texto=texto.trim().slice(0,120)
  if(!texto||!yo)return
  enviar({t:'chat',texto})
  linea(nombre,texto,'#ffffff')
 }
 function mostrarChat(){
  if(!yo)return
  liberar?.()
  form.hidden=false;caja.value='';caja.placeholder=segun(tr('Escribe y presiona Enter · Esc para cerrar'),tr('Elige una frase'));caja.focus()
 }
 function cerrarChat(){form.hidden=true;caja.blur()}
 form.onsubmit=e=>{e.preventDefault();mandar(caja.value);cerrarChat()}
 // Mientras se escribe, las teclas no mueven al jugador
 for(const ev of ['keydown','keyup'])form.addEventListener(ev,e=>{e.stopPropagation();if(ev==='keydown'&&e.key==='Escape'){e.preventDefault();cerrarChat()}})
 form.addEventListener('pointerdown',e=>e.stopPropagation())
 addEventListener('keydown',e=>{
  if(e.key!=='Enter'||!yo||!form.hidden||e.repeat)return
  const el=document.activeElement
  if(el&&(el.tagName==='INPUT'||el.tagName==='TEXTAREA'))return
  e.preventDefault();mostrarChat()
 })

 // ---- Red ----
 function limpiarSala(){
  for(const o of otros.values())quitar(o)
  otros.clear();antes.clear()
  partida=null;bajas=0;marcador.hidden=final.hidden=true
  abrirChat.hidden=true;cerrarChat();caja.value=''
  lista.replaceChildren()
 }
 // Con la sala llena el servidor rechaza la conexión antes de abrirla, igual que si no hay red. En los dos casos se
 // prueban las salas -2 a -5 y se vuelve a la pedida. Quien ya había entrado espera la suya, para no separarse.
 let pedida='',intento=1,entro=false
 function conectar(nueva){
  desconectar(true)
  if(nueva){pedida=sala;intento=1;entro=false}
  let w,abrio=false
  try{w=new WebSocket(SERVIDOR+'/plaza/'+encodeURIComponent(sala))}catch{pintar();say(tr('No se pudo conectar a la sala'));return}
  ws=w;yo=null;pintar()
  w.onmessage=e=>{if(ws!==w||typeof e.data!=='string'||e.data.length>32768)return;let m;try{m=JSON.parse(e.data)}catch{return};recibir(m)}
  w.onopen=()=>{abrio=true}
  w.onclose=e=>{
   if(ws!==w)return
   if(e?.code===1008){desconectar(false);say(tr('La sala cerró tu conexión por mandar demasiados mensajes'));return}
   const otra=!abrio&&!entro&&globalThis.navigator?.onLine!==false
   if(otra){intento=intento%5+1;sala=intento>1?pedida.slice(0,30)+'-'+intento:pedida}
   limpiarSala();yo=null;mostrar(!panel.hidden);pintar()
   // Reintenta en silencio si se cayó la conexión
   reintento=setTimeout(()=>{if(ws===w)conectar()},otra&&intento>1?250:2500)
  }
  w.onerror=()=>{}
 }
 function desconectar(silencio){
  clearTimeout(reintento)
  const w=ws;ws=null;yo=null
  try{w?.close()}catch{}
  limpiarSala()
  if(!silencio){sala=pedida||sala;mostrar(false);pintar();say(tr('Saliste de la sala'))}
 }
 function enviar(m){if(ws?.readyState===1)ws.send(JSON.stringify(m))}
 // Lo que cambia poco va aparte: en qué anda (carro, moto, bus) y sus bajas.
 function vehiculo(c){
  if(!c)return ''
  if(c.avion)return 'a'
  if(c.tm)return 'c/dual/c8102e/TM 001/0'
  if(c.ride)return 'm/'+(c.spec??c.id??3)
  const color=(c.pintura?.color?.getHex()??0xd8d8d5).toString(16)
  return c.sport?'s/'+color:'c/'+(c.real||'logan2')+'/'+color+'/'+(c.num||'BOG 093')+'/'+(c.taxi?1:0)
 }
 function enviarFicha(){
  // La vida va con la ficha: quien pega ve cuánto le queda al otro.
  const ve=vehiculo(p.seat),v=Math.max(0,Math.min(100,Math.ceil(salud.vida??100))),clave=ve+' '+bajas+' '+v
  if(clave===ultimaFicha)return
  ultimaFicha=clave;enviar({t:'f',ve,b:bajas,v})
 }
 function enviarPosicion(quieto){
  const c=p.seat,propio=estado,n=(v,k)=>+(+v||0).toFixed(k)
  enviarFicha()
  // Sentado en una silla del bus va un 2 donde va el 1 de apuntar, y el rumbo es el del cuerpo y no el de la vista.
  // Así el paquete conserva sus once números, que es lo que acepta la sala.
  const sentado=!c&&propio?.sentado>.5
  const d=[n(p.x,2),n(p.z,2),n(piso.offset,2),c?n(c.avion?c.nivel:0,1):n(piso.apoyo()+(propio?.elevacion||0),3),n(c?c.a??p.a:sentado?propio.a:p.a,3),quieto?0:n(p.v,2),c?1:0,
   propio?.modelo>0?propio.modelo:0,sentado?2:propio?.apuntar?1:0,n(propio?.pitch,2),quieto?0:n(propio?.salto,2)]
  // Quien está quieto sólo avisa una vez por segundo.
  const clave=d.join()
  if(clave===ultimaPose&&performance.now()-enviada<950)return
  ultimaPose=clave;enviada=performance.now()
  enviar({t:'p',d})
 }
 // El juego se detiene en pausa, al viajar y con la pestaña oculta. Sin este
 // latido los demás no ven a quien entró así, o lo ven caminando en el sitio.
 setInterval(()=>{if(yo&&reloj===visto)enviarPosicion(true);visto=reloj},1000)?.unref?.()
 // Delante de otro jugador, en diagonal: de frente, el cuerpo propio lo tapa.
 function frente(m,giro=.55,d=3){
  const a=m.a+giro
  return [m.x+Math.sin(a)*d,m.z-Math.cos(a)*d,a+Math.PI+(giro<0?-.4:.4)]
 }
 function irCon(o){
  const [x,z,a]=frente(o.meta)
  mostrar(false);ir?.(x,z,a,tr('Con {nombre}',{nombre:o.nombre||tr('tu amigo')}))
 }
 // Si coinciden en el mismo punto, quien llega de último queda a la vista del
 // otro, en el andén si se puede.
 function separar(m){
  if(p.seat||m.s||Math.abs((piso.offset||0)-m.n)>.5||Math.hypot(p.x-m.x,p.z-m.z)>1.2)return
  const giros=[.55,-.55,.9,-.9,1.4,-1.4,2,-2,2.6,-2.6]
  for(const anden of [true,false])for(const giro of giros){
   const [x,z,a]=frente(m,giro),[cx,cz]=frente(m,giro,1.5)
   if(anden&&sueloDePie(altura,x,z)-altura(x,z)<.1)continue
   if(!libreParaCaer(x,z)||!libreParaCaer(cx,cz))continue
   Object.assign(p,{x,z,a});return
  }
 }
 // Al entrar se llega donde hay más gente junta, no donde el primero de la lista.
 function dondeEstan(){
  let mejor=null,puntos=-1
  for(const o of otros.values()){
   if(!o.listo||o.ve==='a')continue
   let n=0;for(const q of otros.values())if(q!==o&&q.listo&&Math.hypot(q.meta.x-o.meta.x,q.meta.z-o.meta.z)<80)n++
   if(o.meta.s)n-=.5
   if(n>puntos){puntos=n;mejor=o}
  }
  return mejor
 }
 function acercarse(){
  if(!buscarAmigo||p.seat)return
  const o=dondeEstan();if(!o)return
  buscarAmigo=false
  if(Math.hypot(p.x-o.meta.x,p.z-o.meta.z)>25)irCon(o)
 }
 function posicion(o,d){
  if(!Array.isArray(d)||d.length!==11||!d.every(Number.isFinite)||Math.abs(d[0])>15500||Math.abs(d[1])>25000)return
  const [x,z,n,h,a,v,s,m,ap,pi,sa]=d
  Object.assign(o.meta,{x,z,n,h:h>=-2&&h<=(s?4000:12)?h:null,a,v,s:!!s,m:Number.isInteger(m)&&m>=0&&m<ARMAS.length?m:0,ap:!!ap&&ap!==2,se:ap===2&&!s,
   pi:Math.max(-1.6,Math.min(1.6,pi)),sa:Math.max(0,Math.min(32,sa))})
  const llega=performance.now()/1000,ultima=o.camino.at(-1)
  // La red entrega unas antes y otras después, aunque salieron parejas. Se les devuelve el compás: si no, el carro que
  // va derecho se ve a tirones.
  const espera=ultima?llega-ultima.t:0
  if(ultima&&espera<.35)o.compas+=(Math.max(.05,Math.min(.25,espera))-o.compas)*.1
  const debia=ultima?ultima.t+o.compas:llega,t=ultima&&Math.abs(llega-debia)<.09?debia+(llega-debia)*.12:llega
  // Un salto grande (murió, viajó con el mapa) no se recorre: empieza de nuevo allá.
  if(ultima&&Math.hypot(x-ultima.x,z-ultima.z)>40){o.camino.length=0;o.salto=true}
  o.camino.push({t,x,z,a,n})
  if(o.camino.length>12)o.camino.shift()
  if(!o.listo){
   o.listo=true;Object.assign(o.ahora,{x,z,a,n,v,s:!!s})
   if(antes.delete(o.id))separar(o.meta)
  }
 }
 function ficha(o,f){
  if(!f||typeof f.ve!=='string')return
  const b=Number.isSafeInteger(f.b)&&f.b>=0?f.b:0
  o.ve=f.ve.slice(0,40)
  if(b!==o.bajas){o.bajas=b;pintar()}
  const v=Number.isInteger(f.v)&&f.v>=0&&f.v<=100?f.v:100
  if(v!==o.vida){if(v<o.vida)o.dolor=1;o.vida=v;etiquetar(o)}
 }
 function recibir(m){
  if(!m||typeof m.t!=='string'||(m.t!=='hola'&&!yo))return
  if(m.t==='hola'){
   if(yo||m.de||typeof m.id!=='string'||!Array.isArray(m.jugadores)||m.jugadores.length>=CUPO||
      m.jugadores.some(j=>typeof j?.id!=='string'||typeof j.nombre!=='string'))return
   yo=m.id;mostrar(false);ultimaPose=ultimaFicha='';enviar({t:'entrar',nombre});enviarPosicion()
   for(const j of m.jugadores){antes.add(j.id);const o=otro(j.id);o.nombre=j.nombre.slice(0,18);etiquetar(o);ficha(o,j.f);posicion(o,j.d)}
   const desviada=!entro&&sala!==pedida;entro=true
   say(desviada?tr('No se pudo entrar a {llena}. Quedaste en la sala {sala}.',{llena:pedida,sala}):m.jugadores.length>6?tr('Entraste a la sala {sala} · {n} en línea',{sala,n:m.jugadores.length+1}):
    m.jugadores.length?tr('Entraste a la sala {sala} · {nombres}',{sala,nombres:m.jugadores.map(j=>j.nombre).join(', ')}):
    tr('Entraste a la sala {sala} · invita a tus amigos',{sala}))
   pintar();acercarse();return
  }
  if(m.t==='l'){
   if(Array.isArray(m.j))for(const [id,...d] of m.j)if(typeof id==='string'&&id&&id!==yo&&id.length<=32&&(otros.has(id)||otros.size<CUPO-1))posicion(otro(id),d)
   acercarse();return
  }
  if(!yo||typeof m.de!=='string'||!m.de||m.de===yo||m.de.length>32)return
  if(!otros.has(m.de)&&(otros.size>=CUPO-1||m.t!=='entrar'))return
  if(m.t==='entrar'&&typeof m.nombre!=='string')return
  if(m.t==='chat'&&!(typeof m.texto==='string'&&m.texto.trim()&&m.texto.length<=120))return
  if(m.t==='partida'&&!(Number.isFinite(m.dura)&&m.dura>0&&m.dura<=1800&&Number.isInteger(m.meta)&&m.meta>0&&m.meta<=100))return
  if(m.t==='tiro'&&(trazos.length>=64||![m.x,m.y,m.z,m.tx,m.ty,m.tz].every(Number.isFinite)))return
  // Con mucha gente, las entradas y salidas sólo van al chat: el aviso grande no pararía.
  const anunciar=(o,texto)=>{if(otros.size<=8)say(texto);linea('',texto,'#9fe6ff')}
  if(m.t==='sale'){const o=otros.get(m.de);if(o){if(o.nombre)anunciar(o,tr('{nombre} salió',{nombre:o.nombre}));quitar(o);otros.delete(m.de);pintar()}return}
  const o=otro(m.de)
  if(m.t==='entrar'){const nuevo=!o.nombre;o.nombre=m.nombre.slice(0,18);etiquetar(o);if(nuevo)anunciar(o,tr('{nombre} entró a la sala',{nombre:o.nombre}));pintar()}
  else if(m.t==='f')ficha(o,m)
  else if(m.t==='tiro'){trazo(m);o.ataque=0;sonar?.(ARMAS[o.meta.m]?.id,{x:+m.x,z:+m.z})}
  else if(m.t==='puno')o.ataque=0
  else if(m.t==='cae'){o.caida=0.001;linea('',tr('{nombre} cayó',{nombre:o.nombre||tr('Alguien')}),'#ff8a7a')}
  else if(m.t==='chat')linea(o.nombre||'…',m.texto.slice(0,120),o.color)
  else if(m.t==='partida')empezarPartida(m.dura,m.meta,o.nombre)
  else if(m.t==='golpe'){
   const antes=salud.muerto
   // Los puños pegan completo, como a los peatones; las balas, a la mitad.
   salud.dañar(Math.min(120,+m.daño||0)*(m.p?1:.5),tr(m.c?'Te atropelló {nombre}':'Te dio {nombre}',{nombre:o.nombre||tr('alguien')}))
   sacudir(m.c)
   if(!antes&&salud.muerto)enviar({t:'baja',a:m.de})
  }
  else if(m.t==='baja'){
   bajas++;arsenal.sumar(PREMIO);enviarFicha()
   linea('',tr('Le diste de baja a {nombre}',{nombre:o.nombre||tr('alguien')}),'#ffdb61')
   say(tr('¡Le diste de baja a {nombre}! +{plata}',{nombre:o.nombre||tr('alguien'),plata:pesos(PREMIO)}));pintar()
  }
 }

 // ---- Avatares de los demás ----
 // Usan el mismo personaje que el jugador local (mismo tamaño, arma y animaciones).
 function otro(id){
  let o=otros.get(id)
  if(o)return o
  const color=COLORES[semilla(id)%COLORES.length],g=new T.Group()
  g.visible=false;scene.add(g)
  o={id,nombre:'',color,g,persona:personaJugador(id),av:null,figura:null,fase:semilla(id)%97/97,movil:null,ve:'',puesto:'',ataque:-1,caida:0,tumbo:null,camino:[],compas:.1,salto:false,
   meta:{x:0,z:0,n:0,h:0,a:0,v:0,s:false,m:0,ap:false,se:false,pi:0,sa:0},sienta:0,ahora:{x:0,z:0,n:0,a:0,v:0,vx:0,vz:0},listo:false,bajas:0,lejos:0,vida:100,dolor:0,cuerpo:{x:0,z:0,a:0,nivel:0,contorno:PERSONA_CHOQUE},atropello:-9}
  otros.set(id,o)
  etiquetar(o);figuras.pedir()
  return o
 }
 // ---- En qué anda cada uno ----
 const libres=[]
 // El cupé no tiene malla de catálogo: se copia el del juego, con sus piezas a la vista y su color.
 function cupe(color){
  const fuente=cars.find(q=>q.sport&&q.silueta);if(!fuente)return null
  const obj=fuente.obj.clone(),pintura=fuente.pintura?.clone();pintura?.color.setHex(color)
  obj.traverse(q=>{q.matrixAutoUpdate=q.matrixWorldAutoUpdate=true;q.visible=q.name!=='cupé';if(q.isMesh&&pintura&&q.material===fuente.pintura)q.material=pintura})
  obj.visible=true;obj.matrixAutoUpdate=true;scene.add(obj)
  return {obj,mover(x,z,a,n){obj.position.set(x,altura(x,z)+n+.187,z);obj.rotation.set(0,-a,0,'YXZ');obj.matrixWorldNeedsUpdate=true},soltar(){scene.remove(obj);pintura?.dispose()}}
 }
 function montar(ve){
  const [clase,a,b,placa,taxi]=ve.split('/')
  if(clase==='m'){
   const q=monturaAjena(Number(a)|0)
   return q&&{obj:q.obj,montura:q,contorno:MOTO_CHOQUE,mover(x,z,g,n){q.nivel=n;Object.assign(q,{x,z,a:g});pose(q)},soltar(){quitarMonturaAjena(q)}}
  }
  const color=parseInt(clase==='s'?a:b,16),tinte=color>=0&&color<=0xffffff?color:0xd8d8d5
  if(clase==='s'){const q=cupe(tinte);if(q)return q}
  else if(clase!=='c')return null
  const q=libres.pop()??autoInvitado();if(!q)return null
  const num=/^[A-Z]{2,3} \d{3}$/.test(placa)?placa:'BOG 093'
  if(clase==='s'||!revestirAuto(q,a,tinte,num,taxi==='1'))revestirAuto(q,'logan2',tinte,num)
  return {obj:q.obj,contorno:q.contorno,provisional:clase==='s',mover(x,z,g,n){q.nivel=n;ubicarAuto(q,x,z,g)},soltar(){q.obj.visible=false;q.x=q.z=1e5;libres.push(q)}}
 }
 function vehiculoDe(o){
  const ve=o.meta.s?o.ve:''
  // El cupé baja aparte y puede no estar todavía: mientras tanto va en otro carro de su color.
  if(o.movil?.provisional&&cars.some(q=>q.sport&&q.silueta))o.puesto=''
  if(ve!==o.puesto){o.movil?.soltar();o.puesto=ve;o.movil=ve?montar(ve):null}
  return o.movil
 }
 // ---- Cupo de personajes y figuras ----
 const figuras=figurasSala({T,scene,cupo:CUPO})
 // A quien va en bicicleta o moto se le ve entero; en carro no.
 const seVe=o=>!o.meta.s||!!o.movil?.montura
 let revision=0,cupo=telefono?6:16,ritmo=16,paciencia=3
 function soltarPersonaje(o){
  if(!o.av)return
  scene.remove(o.av.raiz);o.av.raiz.traverse(q=>q.skeleton?.dispose());o.av=null
 }
 function repartirPersonajes(dt){
  for(const o of otros.values())o.lejos=o.listo?Math.hypot(o.ahora.x-p.x,o.ahora.z-p.z):Infinity
  ritmo+=(Math.min(100,dt*1000)-ritmo)*Math.min(1,dt*1.5)
  if((paciencia-=dt)<0){paciencia=1.5;cupo=Math.max(PERSONAJES[0],Math.min(PERSONAJES[1],cupo+(ritmo>26?-4:ritmo<20?2:0)))}
  if((revision-=dt)>0)return
  revision=.2
  const cola=[...otros.values()].filter(o=>o.listo&&seVe(o)&&o.lejos<CERCA+(o.av?15:0)).sort((a,b)=>a.lejos-(a.av?4:0)-b.lejos+(b.av?4:0)).slice(0,cupo)
  const con=new Set(cola)
  // Uno por turno: armar un personaje toma varios milisegundos.
  const falta=cola.find(o=>!o.av)
  if(falta)falta.av=protagonista(T,scene,{persona:falta.persona})
  const sobran=[...otros.values()].filter(o=>o.av&&!con.has(o)).sort((a,b)=>b.lejos-a.lejos)
  for(const o of sobran){
   if(o.av.raiz)o.av.raiz.visible=false
   if(seVe(o)||sobran.length>4)soltarPersonaje(o)
  }
 }
 function etiquetar(o){
  if(o.etiqueta){o.g.remove(o.etiqueta);o.etiqueta.material.map.dispose();o.etiqueta.material.dispose()}
  const c=document.createElement('canvas');c.width=256;c.height=64
  const x=c.getContext('2d')
  x.font='bold 34px system-ui';x.textAlign='center';x.textBaseline='middle'
  x.lineWidth=7;x.strokeStyle='#000c';x.strokeText(o.nombre||'…',128,28);x.fillStyle=o.color;x.fillText(o.nombre||'…',128,28)
  // Sin heridas no hay barra.
  if(o.vida<100&&o.vida>0){x.fillStyle='#0b1518d9';x.fillRect(78,50,100,11);x.fillStyle=o.vida>60?'#4cd964':o.vida>30?'#ffcc33':'#ff4d3d';x.fillRect(80,52,96*o.vida/100,7)}
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,fog:false}))
  s.scale.set(1.6,.4,1);s.position.y=2.25;s.renderOrder=20
  o.etiqueta=s;o.g.add(s)
 }
 function quitar(o){
  scene.remove(o.g);soltarPersonaje(o);o.movil?.soltar();o.movil=null
  o.etiqueta.material.map.dispose();o.etiqueta.material.dispose()
 }

 // Línea breve que muestra los tiros de los demás
 const trazos=[]
 function trazo(m){
  const g=new T.BufferGeometry().setFromPoints([new T.Vector3(+m.x,+m.y,+m.z),new T.Vector3(+m.tx,+m.ty,+m.tz)])
  const l=new T.Line(g,new T.LineBasicMaterial({color:0xffe9a0,transparent:true,opacity:.9}))
  scene.add(l);trazos.push({l,t:.12})
 }

 // Rayo de una bala contra los demás jugadores (cilindro de pie, caja en carro).
 // Misma firma que tocarPeaton: devuelve {t,golpe(daño)} con t en [0,1] del tramo.
 function tocar(x,y,z,tx,ty,tz,radio=0){
  if(!yo)return null
  let mejor=null
  const u=tx-x,v=ty-y,w=tz-z
  for(const o of otros.values()){
   if(!o.listo||o.caida)continue
   const P=o.g.position,r=(o.ahora.s?1.6:.38)+radio,alto=o.ahora.s?1.6:(o.av?.medidas?.coronilla??1.82)+.03
   const t=entradaCilindro(x-P.x,y-P.y,z-P.z,u,v,w,r,alto)
   if(t>1)continue
   if(!mejor||t<mejor.t)mejor={t,o}
  }
  if(!mejor)return null
  let usado=false
  return {t:mejor.t,golpe(daño){if(usado)return;usado=true;golpear(mejor.o,daño,!estado?.arma)}}
 }
 function golpear(o,daño,puno){
  o.dolor=1;enviar({t:'golpe',a:o.id,daño,...puno&&{p:1}})
 }
 // Atropellar o embestir: lo decide quien maneja, con lo que ve en su pantalla. c es hacia dónde sale el otro y con qué fuerza.
 function embestir(o,v,daño){
  const s=Math.sin(p.seat.a??p.a)*Math.sign(p.v||vPrevia),w=-Math.cos(p.seat.a??p.a)*Math.sign(p.v||vPrevia)
  o.atropello=tiempo;o.dolor=1
  enviar({t:'golpe',a:o.id,daño:Math.round(Math.min(120,daño)),p:1,c:[+s.toFixed(2),+w.toFixed(2),+Math.min(30,v).toFixed(1)]})
 }
 // Lo que recibe el golpeado: a pie sale despedido; manejando, el carro acusa el golpe.
 let empuje=null
 function sacudir(c){
  if(!Array.isArray(c)||c.length!==3||!c.every(Number.isFinite))return
  const f=Math.max(0,Math.min(30,c[2])),L=Math.hypot(c[0],c[1])||1,x=c[0]/L,z=c[1]/L
  if(p.seat){
   if(p.seat.avion)return
   const a=p.seat.a??p.a
   p.v+=(x*Math.sin(a)-z*Math.cos(a))*f*.35;p.impacto=Math.max(p.impacto||0,Math.min(6.5,f*.6))
  }else if(f>2)empuje={x:x*Math.min(9,f*.6),z:z*Math.min(9,f*.6)}
 }
 // ---- Cuerpos: nadie atraviesa a nadie ----
 // Con quien ya se está encima no se choca, para que dos no queden trabados: a pie, uno se corre hasta soltarse.
 let faseGolpe=-1,vPrevia=0
 function chocar(dt){
  enSala.length=0
  if(!yo){empuje=null;return}
  const libre=(x,z)=>!(piso.libre?.(x,z,.29)??false)
  if(empuje){
   const x=p.x+empuje.x*dt,z=p.z+empuje.z*dt,k=Math.exp(-dt*3.6)
   if(!p.seat&&!salud.muerto&&libre(x,z)){p.x=x;p.z=z;empuje.x*=k;empuje.z*=k;if(Math.hypot(empuje.x,empuje.z)<.4)empuje=null}else empuje=null
  }
  const c=p.seat,mio=c&&{x:p.x,z:p.z,a:c.a??p.a,contorno:c.contorno??(c.ride?MOTO_CHOQUE:null)},nivel=piso.offset||0
  const v=Math.max(Math.abs(p.v||0),Math.abs(vPrevia));vPrevia=c?p.v||0:0
  if(c?.avion)return
  for(const o of otros.values()){
   const q=o.cuerpo,a=o.ahora
   if(!o.listo||o.caida||o.ve==='a'&&a.s||o.lejos>60)continue
   Object.assign(q,{x:a.x,z:a.z,a:a.a,nivel:a.n,contorno:a.s?o.movil?.contorno??null:PERSONA_CHOQUE})
   // Un choque es uno hasta que los dos carros se separan medio segundo, o alguno se baja o cambia de nivel.
   if(c&&a.s&&Math.abs(nivel-a.n)<=1.2&&Math.hypot(q.x-p.x,q.z-p.z)<(mio.contorno?.largo??2.24)+(q.contorno?.largo??2.24)+.7)o.suelto=0
   else if(o.pegado&&(o.suelto+=dt)>.5)o.pegado=false
   if(Math.abs(nivel-a.n)>1.2){enSala.push(q);continue}
   if(!c){
    if(!tocaAuto(q,p.x,p.z,.25)){enSala.push(q);continue}
    const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz)||1,paso=Math.min(.12,dt*(2.4+a.v*(a.s?1:0))),ux=d<.02?1:dx/d,uz=d<.02?0:dz/d
    if(libre(p.x+ux*paso,p.z+uz*paso)){p.x+=ux*paso;p.z+=uz*paso}
    continue
   }
   const u=Math.sin(mio.a),w=-Math.cos(mio.a),reposo=tiempo-o.atropello>1
   if(a.s){
    if(![-1.4,0,1.4].some(t=>tocaAuto(q,p.x+u*t,p.z+w*t,.85)))enSala.push(q)
    const lado=Math.sign(vPrevia||p.v||1),frente=(c.contorno?.largo??(c.ride?.98:2.24))-.7
    // De frente contra el otro: contra una moto, al piloto le va peor.
    if(tocaAuto(q,p.x+u*frente*lado,p.z+w*frente*lado,1.25)){
     const cierra=(u*lado*v-a.vx)*(q.x-p.x)+(w*lado*v-a.vz)*(q.z-p.z)
     if(v>4&&reposo&&!o.pegado&&cierra>0){o.pegado=true;embestir(o,v,v*(q.contorno===MOTO_CHOQUE?6:2))}
    }
   }else if(v>3&&reposo&&tocaAuto(mio,q.x,q.z,.3)){
    // A 45 km/h no se levanta. La moto pega la mitad.
    embestir(o,v,v*(c.ride?4:8));p.v*=.88
    p.golpeUrbano={tipo:'peaton',fuerza:v,parqueada:false,caida:v>6,x:q.x,z:q.z};p.impacto=Math.max(p.impacto||0,Math.min(6.5,v*.74))
   }
  }
 }

 pintar()
 // Las invitaciones rellenan la sala. Solo Entrar inicia la conexión.

 // Minimapa: un triángulo del color de cada jugador apuntando hacia donde mira.
 // Si está fuera del círculo, una flecha en el borde con su color.
 function mini(map,scale){
  for(const o of otros.values()){
   if(!o.listo)continue
   const a=o.ahora,dx=(a.x-p.x)*scale,dz=(a.z-p.z)*scale,r=Math.hypot(dx,dz)
   map.save();map.setTransform(1,0,0,1,0,0);map.translate(220,220)
   map.lineWidth=5;map.strokeStyle='#0b1518';map.fillStyle=o.caida?'#888':o.color
   if(r<185){
    map.translate(dx,dz);map.rotate(a.a)
    map.beginPath();map.moveTo(0,-19);map.lineTo(14,14);map.lineTo(0,8);map.lineTo(-14,14);map.closePath()
    map.stroke();map.fill()
   }else{
    map.rotate(Math.atan2(dz,dx));map.translate(186,0)
    map.beginPath();map.arc(0,0,11,0,Math.PI*2);map.stroke();map.fill()
   }
   map.restore()
  }
 }
 return {
  tocar,mini,
  // Para el mapa grande (G)
  puntos:()=>[...otros.values()].filter(o=>o.listo).map(o=>({x:o.ahora.x,z:o.ahora.z,nombre:o.nombre||'…',color:o.color})),
  get activo(){return !!yo},
  // Los que van manejando, para que la ciclovía no ponga niños cerca.
  motores(lista){for(const o of otros.values())if(o.listo&&o.ahora.s)lista.push(o.ahora)},
  // Llamado por accion.js en cada disparo propio
  tiro(x,y,z,tx,ty,tz){if(yo&&performance.now()-ultimoTiro>35&&(ultimoTiro=performance.now()))enviar({t:'tiro',x:+x.toFixed(2),y:+y.toFixed(2),z:+z.toFixed(2),tx:+tx.toFixed(2),ty:+ty.toFixed(2),tz:+tz.toFixed(2)})},
  actualizar(dt,propio){
   reloj+=dt;estado=propio
   // Avisar a la sala cuando uno cae, para que los demás lo vean tumbado
   if(yo&&salud.muerto&&!caido){caido=true;enviar({t:'cae'})}
   if(!salud.muerto)caido=false
   if(yo&&(envio-=dt)<=0){
    envio=ENVIO
    enviarPosicion()
   }
   // El puño no deja rastro como la bala: se avisa para que los demás vean el golpe.
   const fase=!p.seat&&propio?.arma===0?propio.ataque:-1
   if(yo&&fase>=0&&(faseGolpe<0||fase<faseGolpe))enviar({t:'puno'})
   faseGolpe=fase
   actualizarPartida(dt)
   if(abrirChat.hidden===!!yo){abrirChat.hidden=!yo;if(!yo)cerrarChat()}
   const k=1-Math.exp(-dt*10),fino=1-Math.exp(-dt*22),ya=performance.now()/1000
   // El reloj avanza con los cuadros, no con el instante en que corre este código.
   tiempo+=dt;tiempo=Math.abs(ya-tiempo)>.25?ya:tiempo+(ya-tiempo)*.04
   const ahora=tiempo
   repartirPersonajes(dt)
   if(otros.size)figuras.pedir()
   figuras.empezar(p.x,altura(p.x,p.z),p.z)
   for(const o of otros.values()){
    if(!o.listo){o.g.visible=false;continue}
    const a=o.ahora,m=o.meta,c=o.camino,t=ahora-ATRASO
    while(c.length>2&&c[1].t<=t)c.shift()
    const A=c[0],B=c[1]??A,giro=(x,y)=>Math.atan2(Math.sin(y-x),Math.cos(y-x))
    // Entre las dos posiciones conocidas; si la siguiente no ha llegado, seguir derecho un momento.
    const f=B.t>A.t?Math.max(0,Math.min(1+ADELANTO/(B.t-A.t),(t-A.t)/(B.t-A.t))):1
    const x=A.x+(B.x-A.x)*f,z=A.z+(B.z-A.z)*f,n=A.n+(B.n-A.n)*Math.min(1,f),rumbo=A.a+giro(A.a,B.a)*Math.min(1,f)
    if(o.salto||Math.hypot(x-a.x,z-a.z)>40){Object.assign(a,{x,z,n,a:rumbo});a.pie=null;o.caida=0;o.salto=false}
    const xa=a.x,za=a.z
    a.x+=(x-a.x)*fino;a.z+=(z-a.z)*fino;a.n+=(n-a.n)*k;a.a+=giro(a.a,rumbo)*fino
    a.s=m.s
    // El paso sale de lo que avanza en pantalla: a pie el juego no manda su velocidad, y así los zapatos no resbalan.
    if(dt>0){
     const k=1-Math.exp(-dt*14)
     a.v+=(Math.min(9,Math.hypot(a.x-xa,a.z-za)/dt)-a.v)*k;a.vx+=((a.x-xa)/dt-a.vx)*k;a.vz+=((a.z-za)/dt-a.vz)*k
    }
    // La calzada (carros) y el piso que pisa el otro: su propio apoyo si lo manda.
    const suelo=altura(a.x,a.z)+a.n
    // Interpolar la suma una sola vez. Al dejar un tablero, el nivel
    // desciende lo mismo que sube el vuelo en el mismo paquete.
    const apoyo=a.s?0:m.h??(Math.abs(m.n)>.01?.191:sueloDePie(altura,a.x,a.z)-altura(a.x,a.z))
    a.pie=a.s?m.n:alturaRemota(a.pie,m.n,apoyo,m.sa,k)
    const volando=a.s&&o.ve==='a'
    const pie=volando?suelo+(m.h||0):a.s?suelo:suelo-a.n+a.pie
    o.g.visible=o.lejos<LEJOS*(volando?4:1)
    o.g.position.set(a.x,pie,a.z)
    const movil=vehiculoDe(o)
    if(movil){movil.obj.visible=o.lejos<530;if(movil.obj.visible)movil.mover(a.x,a.z,a.a,a.n)}
    // Disparo: la misma fase de ataque que usa el jugador local
    const arma=ARMAS[m.m]||ARMAS[0]
    if(o.ataque>=0){o.ataque+=dt/Math.max(arma.cadencia,.08);if(o.ataque>=1)o.ataque=-1}
    // Caída al morir (la misma de los enemigos) y tendido hasta reaparecer
    if(o.caida>0)o.caida=Math.min(8,o.caida+dt)
    if(o.caida>=8)o.caida=0
    if(!o.caida)o.tumbo=null
    else o.tumbo??=iniciarCaida(a.x,a.z,a.a,libreParaCaer,semilla(o.id))
    const q=o.tumbo,tumbado=q?Math.min(1,q.th/q.max):0,av=o.av
    // Al recibir un golpe se dobla hacia atrás un instante.
    o.dolor=Math.max(0,o.dolor-dt*3.2);const sacude=Math.sin(Math.PI*o.dolor)
    const montura=a.s?movil?.montura:null
    // Sentado en el bus: baja a la silla como el jugador local y no da pasos aunque el bus lo lleve.
    o.sienta+=((m.se&&!q?1:0)-o.sienta)*(1-Math.exp(-dt*5));if(o.sienta<.002)o.sienta=0
    if(montura)sentar(montura,!!av?.montar?.(dt,montura,a.v))
    else if(av&&!q?.quieto){
     // La vuelta del paso es una sola: al cambiar de figura a personaje sigue el mismo pie adelante.
     o.fase=av.actualizar(dt,{x:a.x,y:pie,z:a.z,a:q?a.a+q.giro*Math.min(1,q.t/.4):a.a,visible:!a.s,velocidad:q||o.sienta>.5?0:a.v,desde:o.fase,sentado:o.sienta,
      salto:m.sa||0,vertical:0,ataque:q?-1:o.ataque,arma:q?0:arma.clase,modelo:m.m,apuntar:!q&&m.ap,pitch:m.pi,combo:0})??o.fase
     if(q)posarCaida(av,q,Math.min(.1,dt),pie,(x,z)=>sueloDePie(altura,x,z))
     else if(av.raiz)av.raiz.rotation.x=-.2*sacude
    }
    if(!a.s&&!av?.raiz.visible&&o.lejos<LEJOS){
     // Sin huesos que doblar, cae de una pieza.
     if(q)q.th=Math.max(q.th,q.max*Math.min(1,o.caida/.75)**2)
     figuras.poner(o,dt,a.x,pie,a.z,q?a.a+q.giro*Math.min(1,o.caida/.4):a.a,q?0:a.v,q?q.th*q.lado:.2*sacude)
    }
    // El nombre crece con la distancia para que se alcance a leer.
    const alto=(av?.medidas?.coronilla??figuras.alto(o))+.3,tam=Math.max(.5,Math.min(9,(o.lejos+4)*.075))
    o.etiqueta.scale.set(1.6*tam,.4*tam,1);o.etiqueta.visible=o.lejos<(telefono?160:260)*(volando?4:1)
    o.etiqueta.position.y=(a.s?volando?3:movil?.obj.userData.ride?2:1.9:alto+(.55-alto)*tumbado-.41*o.sienta)+.2*tam
   }
   figuras.terminar();chocar(dt)
   for(let i=trazos.length-1;i>=0;i--){
    const q=trazos[i];q.t-=dt;q.l.material.opacity=Math.max(0,q.t/.12)
    if(q.t<=0){scene.remove(q.l);q.l.geometry.dispose();q.l.material.dispose();trazos.splice(i,1)}
   }
  }
 }
}
