// Multijugador: los jugadores de una misma sala se ven caminar y manejar, y se
// pueden disparar. El servidor (servidor/ en este repo, Cloudflare) solo reenvía.
// Cada navegador manda su posición 10 veces por segundo y decide si le dio a otro
// (sin árbitro: es para jugar entre amigos).
import {alturaRemota} from './salto.js'
import {entradaCilindro} from './impactos.js'
import {arsenal,pesos,ARMAS} from './arsenal.js'
import {protagonista} from './protagonista.js'
import {sueloDePie} from './personajes.js'
import {cars} from './cars.js'
import {semilla,iniciarCaida,posarCaida,libreParaCaer,personaJugador} from './enemigos.js'
import {tr,sinIdioma} from './idioma.js'
import {doble,glifo,segun} from './leyendas.js'

const opciones=new URLSearchParams(location.search)
const SERVIDOR='wss://salas.bogo.town'
function preferencia(clave){
 try{return localStorage.getItem('bogotown.'+clave)||''}catch{return ''}
}
const ENVIO=.1,PREMIO=2000
const COLORES=['#ff5c5c','#4fc3ff','#ffd84f','#7dff9b','#ff8cf0','#4f7dff','#c6ff4f','#4fffe0']

export function multijugador({T,scene,p,altura,piso,say,hud,salud,sonar,liberar,ir}){
 let ws=null,yo=null,nombre=preferencia('nombre'),sala=opciones.get('sala')||preferencia('sala')||'parche'
 let reloj=0,envio=0,reintento=0,bajas=0,caido=false,estado=null,visto=0,buscarAmigo=false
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
  const lista=[...otros.values()].map(o=>`<li><span style="color:${o.color}">${esc(o.nombre||'…')}</span><i>${tr('{n} bajas',{n:o.bajas||0})} <button class="ir" data-id="${esc(o.id)}">${tr('Ir')}</button></i></li>`).join('')
  panel.innerHTML=`<b>${tr('Sala {sala}',{sala:esc(sala)})}</b> · ${yo?tr('en línea'):tr('conectando…')}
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
  try{w=new WebSocket(SERVIDOR+'/sala/'+encodeURIComponent(sala))}catch{pintar();say(tr('No se pudo conectar a la sala'));return}
  ws=w;yo=null;pintar()
  w.onmessage=e=>{if(ws!==w||typeof e.data!=='string'||e.data.length>8192)return;let m;try{m=JSON.parse(e.data)}catch{return};recibir(m)}
  w.onopen=()=>{abrio=true}
  w.onclose=()=>{
   if(ws!==w)return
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
 function enviarPosicion(quieto){
  const c=p.seat,propio=estado
  enviar({t:'pos',x:+p.x.toFixed(2),z:+p.z.toFixed(2),n:+(piso.offset||0).toFixed(2),h:c?0:+(piso.apoyo()+(propio?.elevacion||0)).toFixed(3),a:+(c?c.a??p.a:p.a).toFixed(3),v:quieto?0:+(p.v||0).toFixed(2),s:c?1:0,b:bajas,
   m:propio?.modelo>0?propio.modelo:0,ap:propio?.apuntar?1:0,pi:+(propio?.pitch||0).toFixed(2),sa:quieto?0:+(propio?.salto||0).toFixed(2),
   ci:c&&Number.isInteger(c.id)?c.id:-1,cc:c?.pintura?.color?c.pintura.color.getHex():-1,cs:c?.sport?1:0})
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
 function recibir(m){
  if(!m||typeof m.t!=='string'||(m.t!=='hola'&&!yo))return
  if(m.t==='hola'){
   if(yo||m.de||typeof m.id!=='string'||!Array.isArray(m.jugadores)||m.jugadores.length>15||
      m.jugadores.some(j=>typeof j?.id!=='string'||typeof j.nombre!=='string'))return
   yo=m.id;mostrar(false);enviar({t:'entrar',nombre});enviarPosicion()
   for(const j of m.jugadores){antes.add(j.id);const o=otro(j.id);o.nombre=j.nombre.slice(0,18);etiquetar(o)}
   const desviada=!entro&&sala!==pedida;entro=true
   say(desviada?tr('No se pudo entrar a {llena}. Quedaste en la sala {sala}.',{llena:pedida,sala}):m.jugadores.length?tr('Entraste a la sala {sala} · {nombres}',{sala,nombres:m.jugadores.map(j=>j.nombre).join(', ')}):
    tr('Entraste a la sala {sala} · invita a tus amigos',{sala}))
   pintar();return
  }
  if(!yo||typeof m.de!=='string'||!m.de||m.de===yo||m.de.length>32)return
  if(!otros.has(m.de)&&(otros.size>=15||!['entrar','pos'].includes(m.t)))return
  if(m.t==='entrar'&&typeof m.nombre!=='string')return
  if(m.t==='pos'){
   if(![m.x,m.z,m.n,m.v,m.a].every(Number.isFinite)||Math.abs(m.x)>15500||Math.abs(m.z)>25000)return
   m.b=Number.isSafeInteger(m.b)&&m.b>=0?m.b:0
   m.m=Number.isInteger(m.m)&&m.m>=0&&m.m<ARMAS.length?m.m:0
   m.pi=Number.isFinite(m.pi)?Math.max(-1.6,Math.min(1.6,m.pi)):0
   m.sa=Number.isFinite(m.sa)?Math.max(0,Math.min(32,m.sa)):0
   m.ci=Number.isInteger(m.ci)&&m.ci>=0&&m.ci<64?m.ci:-1
   m.cc=Number.isInteger(m.cc)&&m.cc>=0&&m.cc<=0xffffff?m.cc:-1
  }
  if(m.t==='chat'&&!(typeof m.texto==='string'&&m.texto.trim()&&m.texto.length<=120))return
  if(m.t==='partida'&&!(Number.isFinite(m.dura)&&m.dura>0&&m.dura<=1800&&Number.isInteger(m.meta)&&m.meta>0&&m.meta<=100))return
  if(m.t==='tiro'&&(trazos.length>=64||![m.x,m.y,m.z,m.tx,m.ty,m.tz].every(Number.isFinite)))return
  if(m.t==='sale'){const o=otros.get(m.de);if(o){const aviso=tr('{nombre} salió',{nombre:o.nombre});say(aviso);linea('',aviso,'#9fe6ff');quitar(o);otros.delete(m.de);pintar()}return}
  const o=otro(m.de)
  if(m.t==='entrar'){
   enviarPosicion(reloj===visto)
   const nuevo=!o.nombre;o.nombre=m.nombre.slice(0,18);etiquetar(o);if(nuevo){say(tr('{nombre} entró a la sala',{nombre:m.nombre}));linea('',tr('{nombre} entró a la sala',{nombre:o.nombre}),'#9fe6ff')}pintar()}
  else if(m.t==='pos'){
   Object.assign(o.meta,{x:+m.x||0,z:+m.z||0,n:+m.n||0,h:Number.isFinite(m.h)&&m.h>=-2&&m.h<=12?m.h:null,a:+m.a||0,v:+m.v||0,s:!!m.s,b:m.b||0,m:m.m,ap:!!m.ap,pi:m.pi,sa:m.sa,ci:m.ci,cc:m.cc,cs:!!m.cs})
   if(!o.listo){
    o.listo=true;Object.assign(o.ahora,o.meta)
    if(antes.delete(m.de)){
     separar(o.meta)
     // Cada uno empieza en otra manzana: al oprimir Entrar se llega junto al
     // primero que ya estaba. Reconectarse no mueve a nadie.
     if(buscarAmigo&&!p.seat&&Math.hypot(p.x-o.meta.x,p.z-o.meta.z)>25)irCon(o)
     buscarAmigo=false
    }
   }
   if((m.b||0)!==o.bajas){o.bajas=m.b||0;pintar()}
  }
  else if(m.t==='tiro'){trazo(m);o.ataque=0;sonar?.(ARMAS[o.meta.m]?.id,{x:+m.x,z:+m.z})}
  else if(m.t==='cae'){o.caida=0.001;linea('',tr('{nombre} cayó',{nombre:o.nombre||tr('Alguien')}),'#ff8a7a')}
  else if(m.t==='chat')linea(o.nombre||'…',m.texto.slice(0,120),o.color)
  else if(m.t==='partida')empezarPartida(m.dura,m.meta,o.nombre)
  else if(m.t==='golpe'){
   const antes=salud.muerto
   salud.dañar(Math.min(120,+m.daño||0)*.5,tr('Te dio {nombre}',{nombre:o.nombre||tr('alguien')}))
   if(!antes&&salud.muerto)enviar({t:'baja',a:m.de})
  }
  else if(m.t==='baja'){
   bajas++;arsenal.sumar(PREMIO)
   linea('',tr('Le diste de baja a {nombre}',{nombre:o.nombre||tr('alguien')}),'#ffdb61')
   say(tr('¡Le diste de baja a {nombre}! +{plata}',{nombre:o.nombre||tr('alguien'),plata:pesos(PREMIO)}));pintar()
  }
 }

 // ---- Avatares de los demás ----
 // Usan el mismo personaje que el jugador local (mismo tamaño, arma y animaciones).
 function otro(id){
  let o=otros.get(id)
  if(o)return o
  const color=COLORES[[...id].reduce((s,c)=>s+c.charCodeAt(0),0)%COLORES.length]
  const g=new T.Group()
  // Carro sencillo de respaldo si no hay un carro igual cargado en este computador
  const carro=new T.Mesh(new T.BoxGeometry(1.8,1.25,4.2),new T.MeshStandardMaterial({color,roughness:.5,metalness:.2}))
  carro.position.y=.75;carro.visible=false;carro.castShadow=true
  const cabina=new T.Mesh(new T.BoxGeometry(1.6,.6,2),new T.MeshStandardMaterial({color:0x1b2730,roughness:.2,metalness:.5}))
  cabina.position.set(0,.9,-.2);carro.add(cabina)
  g.add(carro)
  scene.add(g)
  const persona=personaJugador(id,new Set([...otros.values()].map(o=>o.persona)))
  o={id,nombre:'',color,g,carro,persona,av:protagonista(T,scene,{persona}),auto:null,claveAuto:'',ataque:-1,caida:0,tumbo:null,
   meta:{x:0,z:0,n:0,a:0,v:0,s:false,m:0,ap:false,pi:0,sa:0,ci:-1,cc:-1},ahora:{x:0,z:0,n:0,a:0,v:0},listo:false,bajas:0}
  otros.set(id,o)
  etiquetar(o)
  return o
 }
 // Clona un carro del mismo modelo que ya esté armado en detalle en este computador
 // y le pone la pintura del otro jugador.
 function autoPara(o,ci,cc,cs){
  const clave=ci+'/'+cc+'/'+cs
  if(o.claveAuto===clave)return o.auto
  if(o.auto){scene.remove(o.auto);o.auto.traverse(q=>{if(q.userData.pinturaPropia)q.material.dispose()})}
  o.auto=null;o.claveAuto=clave
  const armado=q=>q.detalles?.length>0
  const fuente=cars.find(q=>!!q.sport===cs&&q.id===ci&&armado(q))||cars.find(q=>!!q.sport===cs&&armado(q))
  // Sin un carro armado todavía se reintenta en el siguiente cuadro
  if(!fuente){o.claveAuto='';return null}
  const copia=fuente.obj.clone()
  copia.visible=true
  copia.traverse(q=>{
   // El carro de origen apaga el detalle y deja de recalcular matrices cuando
   // queda lejos: la copia heredaba eso y solo se le veía la sombra del piso.
   q.matrixWorldAutoUpdate=true
   // Los ejes del deportivo son grupos que el origen también apaga de lejos
   if(!q.isMesh)q.visible=true
   else{
    q.matrixAutoUpdate=true;q.frustumCulled=false
    // Se ven el detalle y la sombra de contacto; las siluetas lejanas, no
    const tipo=q.userData.pieza
    q.visible=!tipo||tipo==='detalle'
   }
   if(q.name==='chapa'&&cc>=0){q.material=q.material.clone();q.material.color.setHex(cc);q.userData.pinturaPropia=true}
   if(q.name==='persona')q.visible=true
   // El vidrio del juego usa un sombreado propio que no sirve en una copia
   if(q.name==='luna'){q.material=new T.MeshPhongMaterial({color:0x1d2a33,specular:0x8899aa,shininess:80,transparent:true,opacity:.82});q.userData.pinturaPropia=true}
  })
  copia.matrixAutoUpdate=true
  scene.add(copia)
  o.auto=copia
  return copia
 }
 function etiquetar(o){
  if(o.etiqueta){o.g.remove(o.etiqueta);o.etiqueta.material.map.dispose();o.etiqueta.material.dispose()}
  const c=document.createElement('canvas');c.width=256;c.height=64
  const x=c.getContext('2d')
  x.font='bold 34px system-ui';x.textAlign='center';x.textBaseline='middle'
  x.lineWidth=7;x.strokeStyle='#000c';x.strokeText(o.nombre||'…',128,32);x.fillStyle=o.color;x.fillText(o.nombre||'…',128,32)
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,fog:false}))
  s.scale.set(1.6,.4,1);s.position.y=2.25;s.renderOrder=20
  o.etiqueta=s;o.g.add(s)
 }
 function quitar(o){
  scene.remove(o.g)
  if(o.av.raiz)scene.remove(o.av.raiz)
  if(o.auto)scene.remove(o.auto)
  o.carro.traverse(q=>{q.geometry?.dispose();q.material?.dispose()})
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
   const P=o.g.position,r=(o.ahora.s?1.6:.38)+radio,alto=o.ahora.s?1.6:(o.av.medidas?.coronilla??1.82)+.03
   const t=entradaCilindro(x-P.x,y-P.y,z-P.z,u,v,w,r,alto)
   if(t>1)continue
   if(!mejor||t<mejor.t)mejor={t,o}
  }
  if(!mejor)return null
  let usado=false
  return {t:mejor.t,golpe(daño){if(usado)return;usado=true;enviar({t:'golpe',a:mejor.o.id,daño})}}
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
  // Llamado por accion.js en cada disparo propio
  tiro(x,y,z,tx,ty,tz){if(yo)enviar({t:'tiro',x:+x.toFixed(2),y:+y.toFixed(2),z:+z.toFixed(2),tx:+tx.toFixed(2),ty:+ty.toFixed(2),tz:+tz.toFixed(2)})},
  actualizar(dt,propio){
   reloj+=dt;estado=propio
   // Avisar a la sala cuando uno cae, para que los demás lo vean tumbado
   if(yo&&salud.muerto&&!caido){caido=true;enviar({t:'cae'})}
   if(!salud.muerto)caido=false
   if(yo&&(envio-=dt)<=0){
    envio=ENVIO
    enviarPosicion()
   }
   actualizarPartida(dt)
   if(abrirChat.hidden===!!yo){abrirChat.hidden=!yo;if(!yo)cerrarChat()}
   const k=1-Math.exp(-dt*10)
   for(const o of otros.values()){
    if(!o.listo){o.g.visible=false;if(o.av.raiz)o.av.raiz.visible=false;continue}
    const a=o.ahora,m=o.meta
    a.x+=(m.x-a.x)*k;a.z+=(m.z-a.z)*k;a.n+=(m.n-a.n)*k
    a.a+=Math.atan2(Math.sin(m.a-a.a),Math.cos(m.a-a.a))*k
    a.s=m.s;a.v=m.v
    // Si se teletransportó (murió, viajó con el mapa) no se desliza por la ciudad
    if(Math.hypot(m.x-a.x,m.z-a.z)>40){a.x=m.x;a.z=m.z;a.n=m.n;a.pie=null;o.caida=0}
    // La calzada (carros) y el piso que pisa el otro: su propio apoyo si lo manda;
    // si es una versión anterior, la misma regla del jugador.
    const suelo=altura(a.x,a.z)+a.n
    // Interpolar la suma una sola vez. Al dejar un tablero, el nivel
    // desciende lo mismo que sube el vuelo en el mismo paquete.
    const apoyo=a.s?0:m.h??(Math.abs(m.n)>.01?.191:sueloDePie(altura,a.x,a.z)-altura(a.x,a.z))
    a.pie=a.s?m.n:alturaRemota(a.pie,m.n,apoyo,m.sa,k)
    const pie=a.s?suelo:suelo-a.n+a.pie
    o.g.visible=true
    o.g.position.set(a.x,pie,a.z)
    o.g.rotation.y=Math.PI-a.a
    // Carro: el mismo modelo y color que maneja el otro, o la caja de respaldo
    const auto=a.s?autoPara(o,m.ci,m.cc,!!m.cs):null
    if(o.auto)o.auto.visible=!!auto
    o.carro.visible=a.s&&!auto
    // Los carros del juego solo recalculan su matriz cuando se les avisa
    if(auto){auto.position.set(a.x,suelo+.187,a.z);auto.rotation.set(0,-a.a,0,'YXZ');auto.matrixWorldNeedsUpdate=true}
    // Disparo: la misma fase de ataque que usa el jugador local
    const arma=ARMAS[m.m]||ARMAS[0]
    if(o.ataque>=0){o.ataque+=dt/Math.max(arma.cadencia,.08);if(o.ataque>=1)o.ataque=-1}
    // Caída al morir (la misma de los enemigos) y tendido hasta reaparecer
    if(o.caida>0)o.caida=Math.min(8,o.caida+dt)
    if(o.caida>=8)o.caida=0
    if(!o.caida)o.tumbo=null
    else o.tumbo??=iniciarCaida(a.x,a.z,a.a,libreParaCaer,semilla(o.id))
    const c=o.tumbo,tumbado=c?Math.min(1,c.th/c.max):0
    if(!c?.quieto){
     o.av.actualizar(dt,{x:a.x,y:pie,z:a.z,a:c?a.a+c.giro*Math.min(1,c.t/.4):a.a,visible:!a.s,velocidad:c?0:Math.abs(a.v),
      salto:m.sa||0,vertical:0,ataque:c?-1:o.ataque,arma:c?0:arma.clase,modelo:m.m,apuntar:!c&&m.ap,pitch:m.pi,combo:0})
     if(c)posarCaida(o.av,c,Math.min(.1,dt),pie,(x,z)=>sueloDePie(altura,x,z))
     else if(o.av.raiz)o.av.raiz.rotation.x=0
    }
    const alto=(o.av.medidas?.coronilla??1.75)+.5
    o.etiqueta.position.y=a.s?2.1:alto+(.75-alto)*tumbado
   }
   for(let i=trazos.length-1;i>=0;i--){
    const q=trazos[i];q.t-=dt;q.l.material.opacity=Math.max(0,q.t/.12)
    if(q.t<=0){scene.remove(q.l);q.l.geometry.dispose();q.l.material.dispose();trazos.splice(i,1)}
   }
  }
 }
}
