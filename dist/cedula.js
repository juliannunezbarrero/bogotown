// Cédula de Bogotown: un número y una clave para seguir la partida en cualquier equipo. Se saca con el registrador, frente al
// Palacio Liévano, y se entra desde la pausa. Es opcional: sin cédula todo sigue guardado en este navegador, como siempre.
// El juego usa los mismos datos de localStorage de siempre. Al entrar, la partida que había aquí se aparta (INVITADO) y vuelve
// al salir; nunca se mezclan, para que nadie duplique plata. Al servidor (servidor/src/cedula.js) no se le manda un saldo sino
// cada movimiento con su motivo, numerado y en orden; los que no alcanzan a llegar quedan en cola y se repiten sin cobrar doble.
// Los cinco datos son de una sola partida a la vez: la pestaña que ya no la tiene deja de escribir (congelar).
// La clave no sale del navegador: se manda lo que da PBKDF2, distinto para cada número.
import {arsenal,pesos} from './arsenal.js'
import {PERSONA} from './protagonista.js'
import {tr,region} from './idioma.js'
import {doble,glifo} from './leyendas.js'

const {hostname}=globalThis.location??{}
// Quien prueba en su computador usa su propio servidor (cd servidor && npx wrangler dev), nunca el de verdad.
const SERVIDOR=/^(localhost|127\.0\.0\.1)$/.test(hostname)?'http://localhost:8787':'https://salas.bogo.town'
const CLAVE='bogotown.cedula',INVITADO='bogotown.invitado',AVISO='bogotown.avisoCedula',COLOR='#ffd447'
const LLAVES=['arsenal','ropero','casas','misiones','trabajos'],CADA=120e3,VUELTAS=600000,COLA=400
const ALCALDIA={x:1646.4,z:8957}
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const poner=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}
// El que ya puso para jugar en línea.
const nombreEnLinea=()=>{try{return localStorage.getItem('bogotown.nombre')||''}catch{return ''}}
export const mostrarNumero=n=>'BOG-'+n.slice(0,4)+'-'+n.slice(4)
export const leerNumero=t=>{const n=String(t).replace(/\D/g,'');return /^[1-9]\d{7}$/.test(n)?n:null}
export const nuevoNumero=()=>String(1e7+crypto.getRandomValues(new Uint32Array(1))[0]%9e7)
// Lo que se adivina de primeras.
export function claveDebil(c,numero=''){
 return c.length<8||new Set(c).size<4||/^(?:clave|contrase|password|bogota|bogotown|qwerty|12345|87654|98765)/i.test(c)||!!numero&&c.replace(/\D/g,'').includes(numero)
}
export async function derivar(clave,numero){
 const t=new TextEncoder(),base=await crypto.subtle.importKey('raw',t.encode(clave.normalize('NFC')),'PBKDF2',false,['deriveBits'])
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:t.encode('bogotown:'+numero),iterations:VUELTAS},base,256)
 return [...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')
}

// ---- Entre lo que guarda el juego y lo que guarda el servidor ----
// Lo comprado lo sabe el servidor (cosas); el resto (balas, garaje, misiones hechas) va tal cual en datos.
const PREFIJO={arsenal:['armas','arma:'],ropero:['pintas','pinta:'],casas:['propias','casa:']}
export function recoger(leerLlave=k=>leer('bogotown.'+k)){
 const datos={},cosas=[]
 for(const k of LLAVES){
  const v={...leerLlave(k)},[campo,pre]=PREFIJO[k]??[]
  if(campo){for(const id of Array.isArray(v[campo])?v[campo]:[])cosas.push(pre+id);delete v[campo]}
  delete v.plata
  datos[k]=v
 }
 return {datos,cosas}
}
export function repartir({plata,cosas,datos}){
 const r={}
 for(const k of LLAVES){
  r[k]={...datos?.[k]}
  const [campo,pre]=PREFIJO[k]??[]
  if(campo)r[k][campo]=cosas.filter(c=>c.startsWith(pre)).map(c=>c.slice(pre.length))
 }
 r.arsenal.plata=plata
 return r
}

export function cedula({hud,say,gente,liberar,ir,pedir=globalThis.fetch?.bind(globalThis),recargar=()=>location.reload()}){
 let yo=leer(CLAVE),enviando=Promise.resolve(),ultimosDatos='',avisado=false,fuera=false,insistir=false,gravado=false
 const pestaña=nuevoNumero()
 if(!leerNumero(yo?.numero??'')||typeof yo.ficha!=='string')yo=null
 else{yo.cola=Array.isArray(yo.cola)?yo.cola:[];yo.pestaña=pestaña;poner(CLAVE,yo)}

 const cargada=yo?.numero??null
 // Entre cambiar de partida y volver a cargar, el juego sigue andando con la de antes: un disparo la escribiría encima de la nueva.
 // Todos los módulos guardan con localStorage.setItem, así que se cierra ahí para esos cinco datos.
 const escribir=globalThis.Storage?.prototype.setItem,DEL_JUEGO=new Set(LLAVES.map(k=>'bogotown.'+k))
 const congelar=si=>{if(escribir)Storage.prototype.setItem=si?function(k,v){if(!DEL_JUEGO.has(k))escribir.call(this,k,v)}:escribir}

 // text/plain evita la pregunta previa del navegador en cada envío.
 async function llamar(accion,m,keepalive=false){
  try{
   const r=await pedir(SERVIDOR+'/cedula/'+accion,{method:'POST',body:JSON.stringify(m),keepalive,signal:AbortSignal.timeout?.(15e3)}),j=await r.json()
   return {estado:r.status,...j}
  }catch{return {estado:0}}
 }
 // Cambiar de partida: se escribe lo guardado y se vuelve a cargar, como al cambiar de idioma. Así cada módulo lee lo suyo.
 function cambiar(partida,aviso){
  congelar(false);for(const k of LLAVES)poner('bogotown.'+k,partida?.[k]);congelar(true)
  try{sessionStorage.setItem(AVISO,aviso)}catch{}
  recargar()
 }
 function empezar(r){
  // Si ya hay una apartada, lo que está a la vista es de una cédula y no de quien juega sin ella.
  if(!leer(INVITADO))poner(INVITADO,Object.fromEntries(LLAVES.map(k=>[k,leer('bogotown.'+k)])))
  const {numero,nombre,temporada,ultimo,fin}=r.cuenta
  yo=null // Lo que pase mientras recarga ya no es de esta partida.
  poner(CLAVE,{numero,nombre,temporada,ultimo,fin,ficha:r.ficha,cola:[]})
  cambiar(repartir(r.cuenta),tr('Hola, {nombre}. Tienes {plata}',{nombre,plata:pesos(r.cuenta.plata)}))
 }
 function salir(aviso){
  yo=null;poner(CLAVE,null)
  const antes=leer(INVITADO);poner(INVITADO,null);cambiar(antes,aviso)
 }

 // La temporada que conoce esta pestaña ya terminó.
 const cerrada=()=>yo.fin<=Date.now()
 arsenal.alMover((n,motivo)=>{
  if(!yo||!n)return
  const e=[Math.max(yo.ultimo,yo.cola.at(-1)?.[0]??0)+1,motivo,n]
  if(cerrada())e.push(1)
  yo.cola.push(e)
  // Pasado el límite del día se guarda enseguida, para que la DIAN llegue detrás del pago y no dos minutos después.
  if(gravado&&n>0)setTimeout(guardar,2500).unref?.()
  if(yo.cola.length>COLA)yo.cola.shift()
  poner(CLAVE,yo)
 })

 // Guarda si hay algo nuevo y dice si quedó guardado. Un envío a la vez y en fila: el orden es el que evita cobros dobles.
 const guardar=salida=>enviando=enviando.then(()=>enviar(salida===true)).catch(e=>{console.warn('Cédula',e);return false})
 const suma=cola=>cola.reduce((s,[,,n])=>s+n,0)
 async function enviar(salida){
  if(!yo)return true
  const {datos,cosas}=recoger(),texto=JSON.stringify(datos)
  if(avisado&&!yo.cola.length&&texto===ultimosDatos&&!cerrada())return true
  const mio=yo,r=await llamar('guardar',{numero:mio.numero,ficha:mio.ficha,temporada:mio.temporada,eventos:mio.cola.slice(0,100),datos},salida)
  if(yo!==mio)return false
  if(r.estado===401){
   const perdido=suma(mio.cola)
   salir(perdido>0?tr('Entraste con tu cédula en otro equipo. Los últimos {plata} que ganaste aquí no alcanzaron a guardarse.',{plata:pesos(perdido)}):tr('Entraste con tu cédula en otro equipo. Aquí sigue la partida de este navegador.'))
   return false
  }
  if(r.estado!==200||!r.cuenta){avisado=false;pintar();return false}
  avisado=true;ultimosDatos=texto
  const {cuenta}=r
  if(cuenta.temporada!==mio.temporada){
   const cola=mio.cola.filter(([i,,,despues])=>i>cuenta.ultimo&&despues)
   poner(CLAVE,{...mio,temporada:cuenta.temporada,ultimo:cuenta.ultimo,fin:cuenta.fin,cola});yo=null
   cambiar(repartir({...cuenta,plata:Math.max(0,cuenta.plata+suma(cola))}),tr('Empezó una temporada nueva: todos arrancan de cero'))
   return true
  }
  const mandado=suma(mio.cola.filter(([i,,n])=>n>0&&i<=cuenta.ultimo))
  mio.ultimo=cuenta.ultimo;mio.fin=cuenta.fin;mio.pasadas=cuenta.pasadas
  mio.cola=mio.cola.filter(([i])=>i>cuenta.ultimo);poner(CLAVE,mio)
  if(r.tope){gravado=true;dian(r.tope)}else if(mandado>0)gravado=false
  // Manda el servidor. Lo que sigue en cola todavía no lo ha visto.
  const saldo=Math.max(0,cuenta.plata+suma(mio.cola))
  if(saldo!==arsenal.plata)arsenal.cuadrar(saldo)
  const suyas=new Set([...cuenta.cosas,...mio.cola.map(([,m])=>m)])
  if(cosas.some(c=>!suyas.has(c)&&c!=='arma:punos'&&c!=='pinta:'+PERSONA)){
   yo=null;cambiar(repartir({...cuenta,plata:saldo}),tr('Una compra no alcanzó a pagarse y se devolvió'))
   return true
  }
  if(!mio.cola.length)insistir=false
  pintar()
  return true
 }

 // ---- Interfaz ----
 const estilo=document.createElement('style')
 estilo.textContent=`#cedula{left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,94vw);max-height:min(84vh,calc(100dvh - 24px));overflow:auto;touch-action:pan-y;overscroll-behavior:contain;pointer-events:auto;
  background:#0b1a20f2;border:2px solid ${COLOR};border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px;z-index:6}
  .cedula h3{margin:0 0 8px;font-size:18px;color:${COLOR}}.cedula p{margin:0 0 10px;line-height:1.45}
  .cedula form{display:grid;gap:8px;margin:0}.cedula label{display:grid;gap:3px;font-size:12px;opacity:.9}
  .cedula input{box-sizing:border-box;width:100%;padding:9px 11px;border-radius:9px;border:1px solid #ffffff40;background:#0006;color:#fff;font:16px system-ui}
  .cedula .numero{font:700 22px ui-monospace,monospace;letter-spacing:.06em;color:#fff}.cedula .codigo{font:700 17px ui-monospace,monospace;letter-spacing:.05em;color:${COLOR};user-select:all}
  .cedula button{padding:9px 15px;border-radius:16px;background:${COLOR};color:#221a00;font-weight:700}.cedula button.gris{background:#ffffff26;color:#fff}
  .cedula button:disabled{opacity:.5;cursor:default}.cedula .fila{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}.cedula .mal{color:#ff9c8c}.cedula .mal:empty{display:none}
  #dian{left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);width:min(400px,44vw);pointer-events:none;background:#0b1a20f2;border:2px solid ${COLOR};border-radius:14px;padding:10px 14px;box-shadow:0 8px 30px #000a;font-size:13px;z-index:6}#dian p{margin:0}#dian h3{font-size:15px;margin-bottom:4px}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='cedula';caja.className='cedula';caja.hidden=true;caja.setAttribute('role','dialog')
 for(const ev of ['pointerdown','click'])caja.addEventListener(ev,e=>e.stopPropagation())
 hud.appendChild(caja)
 // La DIAN: lo que se gane pasado el límite del día se queda en la ciudad. El aviso común dura dos segundos y esto hay que leerlo.
 const recibo=document.createElement('div');let guardarRecibo
 recibo.id='dian';recibo.className='cedula';recibo.hidden=true;recibo.setAttribute('role','status');hud.appendChild(recibo)
 function dian(n){
  recibo.innerHTML=`<h3>DIAN</h3><p>${tr('Hoy ya ganaste demasiado. Estos {plata} se quedan en Bogotá, en agradecimiento por dejarte ganar plata en ella. Mañana vuelves a ganar.',{plata:pesos(n)})}</p>`
  recibo.hidden=false;clearTimeout(guardarRecibo);guardarRecibo=setTimeout(()=>{recibo.hidden=true},9000);guardarRecibo.unref?.()
 }
 const pausa=document.createElement('details'),dentro=document.createElement('div')
 pausa.name='pausa';pausa.id='menuCedula';dentro.className='cedula'
 const titulo=document.createElement('summary');titulo.textContent=tr('Tu cédula')
 pausa.append(titulo,dentro);document.querySelector('#graficos')?.before(pausa)
 // Escribir no mueve al jugador ni dispara atajos. Esc cierra lo que esté abierto: aquí la registraduría, y en la pausa la pausa.
 for(const el of [caja,dentro])for(const ev of ['keydown','keyup'])el.addEventListener(ev,e=>{
  if(e.key!=='Escape')e.stopPropagation()
  else if(el===caja){e.stopPropagation();e.preventDefault();if(ev==='keydown')cerrar()}
 })
 pausa.addEventListener('toggle',()=>{if(pausa.open)pintar()})

 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
 const fallo=r=>r.estado===429?tr('Demasiados intentos. Espera {n} segundos.',{n:r.espera||60}):r.estado===401?tr('El número o la clave no coinciden.'):tr('La registraduría no contesta. Intenta en un rato.')
 const seguro=()=>!!globalThis.crypto?.subtle
 let modo='entrar',porGuardar=null
 // Un formulario que se apaga mientras trabaja y muestra el error donde se escribe.
 function formulario(el,hacer){
  const f=el.querySelector('form'),mal=el.querySelector('.mal')
  f.onsubmit=async e=>{
   e.preventDefault();mal.textContent=''
   if(!seguro()){mal.textContent=tr('Este navegador no puede cifrar la clave. Abre el juego en bogo.town.');return}
   const botones=[...f.querySelectorAll('button')];for(const b of botones)b.disabled=true
   try{const error=await hacer(Object.fromEntries(new FormData(f)));if(error)mal.textContent=error}
   finally{for(const b of botones)b.disabled=false}
  }
 }
 const campo=(nombre,texto,extra)=>`<label>${texto}<input name="${nombre}" ${extra}></label>`
 function carnet(el){
  const fin=yo.fin&&new Date(yo.fin-1).toLocaleDateString(region,{day:'numeric',month:'long',timeZone:'America/Bogota'}),mejor=Math.max(0,...(yo.pasadas??[]).map(t=>t.plata))
  el.innerHTML=`<p class="numero">${mostrarNumero(yo.numero)}</p><p><b>${esc(yo.nombre)}</b> · ${pesos(arsenal.plata)}</p>
   <p>${avisado?tr('Tu partida se guarda sola y te sigue a cualquier equipo.'):tr('Sin conexión con la registraduría. Lo que ganes se guarda al volver.')}${fin?' '+tr('La temporada termina el {fecha}.',{fecha:fin}):''}${mejor?' '+tr('Tu mejor temporada: {plata}.',{plata:pesos(mejor)}):''}</p>
   <div class="fila"><button class="gris salirCedula">${insistir?tr('Salir sin guardar lo último'):tr('Cerrar sesión')}</button></div>`
  el.querySelector('.salirCedula').onclick=async e=>{
   e.currentTarget.disabled=true
   const bien=await guardar()
   if(!yo)return
   // Salir borra lo que no se haya guardado: se avisa y hay que insistir.
   if((!bien||yo.cola.length)&&!insistir){insistir=true;say(tr('Todavía no se guarda lo último que hiciste'));return el===caja?pintarCaja():pintarPausa()}
   salir(tr('Cerraste sesión. Volvió la partida de este navegador.'))
  }
 }
 // Otra pestaña sigue con la partida. Volver a cargar esta la trae para acá.
 function relevada(el){
  el.innerHTML=`<p>${tr('Abriste el juego en otra pestaña. Lo que hagas en esta ya no se guarda.')}</p><div class="fila"><button class="seguir">${tr('Seguir aquí')}</button></div>`
  el.querySelector('.seguir').onclick=()=>recargar()
 }
 function pintarPausa(){
  if(porGuardar)return codigo(dentro,porGuardar)
  if(fuera)return relevada(dentro)
  if(yo)return carnet(dentro)
  const olvido=modo==='olvido'
  dentro.innerHTML=`<p>${tr('Con una cédula sigues tu partida en cualquier computador o celular.')}</p><form>
   ${campo('numero',tr('Número'),'required inputmode="numeric" autocomplete="username" placeholder="BOG-0000-0000" maxlength="16"')}
   ${olvido?campo('rescate',tr('Código de recuperación'),'required autocomplete="off" maxlength="24"'):''}
   ${campo('clave',olvido?tr('Clave nueva'):tr('Clave'),`required type="password" maxlength="64" autocomplete="${olvido?'new-password':'current-password'}"`)}
   <p class="mal" role="alert"></p><div class="fila"><button>${olvido?tr('Cambiar la clave'):tr('Entrar')}</button><button type="button" class="gris otro">${olvido?tr('Volver'):tr('Olvidé mi clave')}</button></div></form>
   <p style="margin-top:14px">${tr('¿No tienes? Te la dan en la Alcaldía, en la Plaza de Bolívar.')}</p><div class="fila"><button class="gris alcaldia">${tr('Ir a la Alcaldía')}</button></div>`
  dentro.querySelector('.otro').onclick=()=>{modo=olvido?'entrar':'olvido';pintarPausa()}
  dentro.querySelector('.alcaldia').onclick=()=>ir(ALCALDIA.x-.6,ALCALDIA.z+2.2,0,tr('la Alcaldía'))
  formulario(dentro,async m=>{
   const numero=leerNumero(m.numero)
   if(!numero)return tr('El número tiene ocho cifras, como BOG-4827-1936.')
   if(olvido&&claveDebil(m.clave,numero))return tr('Esa clave es muy fácil. Usa ocho letras o números que no se repitan.')
   const clave=await derivar(m.clave,numero)
   const r=await llamar(olvido?'rescatar':'entrar',{numero,clave,...olvido&&{rescate:m.rescate.toLowerCase().replace(/[^0-9a-z]/g,'')}})
   if(r.estado!==200||!r.cuenta)return olvido&&r.estado===401?tr('El número o el código no coinciden.'):fallo(r)
   modo='entrar'
   if(olvido)codigo(dentro,r);else empezar(r)
  })
 }
 // El código sólo se ve una vez: sigue en pantalla, y en la pausa, hasta que la persona diga que lo guardó.
 function codigo(el,r){
  porGuardar=r
  const c=r.rescate.match(/.{4}/g).join('-')
  el.innerHTML=`<h3>${tr('Guarda estos datos')}</h3><p class="numero">${mostrarNumero(r.cuenta.numero)}</p><p>${tr('Si olvidas la clave, sólo este código la recupera. No lo volvemos a mostrar:')}</p><p class="codigo">${c}</p>
   <div class="fila"><button class="gris copiar">${tr('Copiar')}</button><button class="listo">${tr('Ya lo guardé')}</button></div>`
  el.querySelector('.copiar').onclick=()=>navigator.clipboard?.writeText(mostrarNumero(r.cuenta.numero)+' · '+c).then(()=>say(tr('Copiado')),()=>{})
  el.querySelector('.listo').onclick=()=>empezar(r)
 }

 // ---- El registrador, frente a la Alcaldía Mayor ----
 const panel={q:null,e(){cerrar()},raton:true,cerrar(){if(!porGuardar)caja.hidden=true}}
 const cerrar=()=>{if(porGuardar)return;gente.soltar(panel);panel.cerrar()}
 const registrador=gente.crear({nombre:'Registrador',modelo:2,persona:'oficina05',...ALCALDIA,color:0xffd447,etiqueta:yo?tr('Ver tu cédula'):tr('Sacar la cédula'),alHablar(){panel.q=this;pintarCaja();caja.hidden=false;gente.abrir(panel);liberar?.()}})
 let propuesto=nuevoNumero()
 function pintarCaja(){
  if(porGuardar)return codigo(caja,porGuardar)
  const boton=`<button type="button" class="gris cerrarCedula">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button>`
  if(yo||fuera){(yo?carnet:relevada)(caja);caja.querySelector('.fila').insertAdjacentHTML('beforeend',boton)}
  else{
   caja.innerHTML=`<h3>${tr('Registraduría de Bogotown')}</h3><p>${tr('Este es tu número. Ponle una clave que recuerdes y que no uses en otra parte.')}</p><form>
    ${campo('numero',tr('Número'),`readonly autocomplete="username" class="numero" value="${mostrarNumero(propuesto)}"`)}
    ${campo('nombre',tr('Tu nombre'),`autocomplete="off" maxlength="18" value="${esc(nombreEnLinea())}"`)}
    ${campo('clave',tr('Clave (ocho o más)'),'required type="password" autocomplete="new-password" maxlength="64"')}
    ${campo('repetida',tr('Repite la clave'),'required type="password" autocomplete="new-password" maxlength="64"')}
    <p class="mal" role="alert"></p><div class="fila"><button>${tr('Sacar la cédula')}</button>${boton}</div></form>
    <p style="margin:12px 0 0;font-size:12px;opacity:.8">${tr('Es sólo del juego: nunca pongas tu cédula de verdad. Empiezas de cero en la temporada; la partida de este navegador queda guardada aparte.')}</p>`
   formulario(caja,async m=>{
    if(m.clave!==m.repetida)return tr('Las dos claves no son iguales.')
    if(claveDebil(m.clave,propuesto))return tr('Esa clave es muy fácil. Usa ocho letras o números que no se repitan.')
    const r=await llamar('crear',{numero:propuesto,nombre:m.nombre,clave:await derivar(m.clave,propuesto)})
    if(r.estado===409){propuesto=nuevoNumero();caja.querySelector('[name=numero]').value=mostrarNumero(propuesto);return tr('Ese número ya tiene dueño. Te dimos otro: vuelve a intentar.')}
    if(r.estado!==200||!r.cuenta)return fallo(r)
    codigo(caja,r)
   })
  }
  caja.querySelector('.cerrarCedula').onclick=cerrar
 }
 function pintar(){
  registrador.etiqueta=yo?tr('Ver tu cédula'):tr('Sacar la cédula')
  // No se repinta un formulario en el que alguien puede estar escribiendo.
  if((yo||fuera)&&pausa.open)pintarPausa();else if(!yo&&pausa.open&&(porGuardar||!dentro.querySelector('form')))pintarPausa()
 }

 try{const t=sessionStorage.getItem(AVISO);if(t){sessionStorage.removeItem(AVISO);say(t)}}catch{}
 // Otra pestaña entró, salió o abrió esta misma cédula: manda la última, y esta deja de escribir hasta que digan «Seguir aquí».
 // No se recarga sola, porque le quitaría la partida a la que se está usando.
 globalThis.addEventListener?.('storage',e=>{
  if(e.key!==CLAVE||fuera)return
  const v=leer(CLAVE)
  if((v?.numero??null)===cargada&&(!yo||v?.pestaña===pestaña))return
  congelar(true);yo=null;fuera=true
  say(tr('Abriste el juego en otra pestaña. Lo que hagas en esta ya no se guarda.'));pintar()
 })
 const alEsconder=()=>{if(document.visibilityState==='hidden')guardar(true)}
 document.addEventListener?.('visibilitychange',alEsconder);globalThis.addEventListener?.('pagehide',()=>guardar(true))
 const reloj=setInterval(guardar,CADA);reloj.unref?.()
 guardar()
 return {guardar,get numero(){return yo?.numero??null}}
}
