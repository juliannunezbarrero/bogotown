// Radio colombiana para vehículos en Bogotown.
// Usa señales HTTPS públicas en vivo bajo demanda (sin descargar nada al inicio).
import {tr} from './idioma.js'

// TransMilenio y SITP (zonal/dual) son vehículos del distrito y no llevan radio; los intermunicipales sí.
export const tieneRadio=c=>!!c&&!c.ride&&!c.avion&&!c.tm&&!(c.bus&&c.bus.servicio!=='intermunicipal')

// Quita la cabecera ID3v2 de los segmentos AAC de Radiónica para decodificarlos con Web Audio.
export function quitarId3(buf){
 if(!buf||buf.byteLength<10)return buf
 const b=new Uint8Array(buf)
 if(b[0]!==0x49||b[1]!==0x44||b[2]!==0x33)return buf
 const tam=10+(((b[6]&0x7f)<<21)|((b[7]&0x7f)<<14)|((b[8]&0x7f)<<7)|(b[9]&0x7f))
 return tam<b.byteLength?buf.slice(tam):buf
}

export const EMISORAS=[
 {
  id:'tropicana',
  tecla:1,
  nombre:'Tropicana Bogotá',
  corto:'Tropicana',
  dial:'102.9 FM',
  genero:'Salsa y tropical',
  color:'#ff7a00',
  fondo:'#261504',
  urls:[
   'https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANA_SC',
   'https://playerservices.streamtheworld.com/api/livestream-redirect/TROPICANAAAC.aac'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#ff7a00"/><circle cx="32" cy="30" r="19" fill="#ffd21e"/><path d="M12 40q20-8 40 0v12q-20 4-40 0Z" fill="#0d7a3e"/><path d="M31 43q1-14-3-22" stroke="#5a3310" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M28 21q-10-4-15 3 8-1 15 1Zm0 0q9-8 17-3-9 0-17 3Zm0 0q-9-9-11-12 7 3 11 10Zm0 0q11-1 16 7-8-4-16-4Z" fill="#0e8f45"/><rect x="14" y="45" width="36" height="10" rx="4" fill="#b91c1c"/><text x="32" y="52.6" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="6.4" letter-spacing=".4" fill="#fff">TROPICANA</text></svg>'
 },
 {
  id:'candela',
  tecla:2,
  nombre:'Candela Estéreo',
  corto:'Candela',
  dial:'101.9 FM',
  genero:'Tropical y popular',
  color:'#e31e24',
  fondo:'#2b090b',
  urls:[
   'https://playerservices.streamtheworld.com/api/livestream-redirect/CANDELAESTEREO_SC',
   'https://playerservices.streamtheworld.com/api/livestream-redirect/CANDELAESTEREOAAC.aac'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#991b1b"/><circle cx="32" cy="32" r="24" fill="#e31e24"/><path d="M33 9c5 8 15 14 14 27 0 9-7 16-15 16s-15-7-15-16c0-7 4-13 8-17 0 5 2 8 5 9-2-7 0-14 3-19Z" fill="#ff9f0a"/><path d="M32 23c3 5 8 9 8 16 0 5-3.5 9-8 9s-8-4-8-9c0-4 2.5-8 5-10 0 3 1.5 5 3 5-1-4-1-8 0-11Z" fill="#fff066"/><text x="32" y="56" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="7.5" fill="#fff">CANDELA</text></svg>'
 },
 {
  id:'elsol',
  tecla:3,
  nombre:'El Sol Bogotá',
  corto:'El Sol',
  dial:'105.4 FM',
  genero:'Salsa',
  color:'#f59e0b',
  fondo:'#291804',
  urls:[
   'https://mdstrm.com/audio/632c9b89aa9ace684913b815/icecast.audio'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#d97706"/><g fill="#fde047"><polygon points="32,5 36,16 28,16"/><polygon points="32,59 36,48 28,48"/><polygon points="5,32 16,28 16,36"/><polygon points="59,32 48,28 48,36"/><polygon points="13,13 22,17 17,22"/><polygon points="51,13 42,17 47,22"/><polygon points="13,51 22,47 17,42"/><polygon points="51,51 42,47 47,42"/></g><circle cx="32" cy="32" r="15" fill="#ffedd5"/><circle cx="32" cy="32" r="12.5" fill="#f59e0b"/><text x="32" y="36" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="11" fill="#fff">SOL</text></svg>'
 },
 {
  id:'lamega',
  tecla:4,
  nombre:'La Mega Bogotá',
  corto:'La Mega',
  dial:'90.9 FM',
  genero:'Urbana y pop',
  color:'#e6007e',
  fondo:'#240826',
  urls:[
   'https://mdstrm.com/audio/632c9ae6660fef03fe3855fe/icecast.audio'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#1e0824"/><path d="M8 18 56 11v34L8 52Z" fill="#e6007e"/><path d="M12 48 52 42v4L12 52Z" fill="#facc15"/><text x="32" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-style="italic" font-weight="900" font-size="23" letter-spacing="-1" fill="#fff">LM</text></svg>'
 },
 {
  id:'lakalle',
  tecla:5,
  nombre:'La Kalle',
  corto:'La Kalle',
  dial:'96.9 FM',
  genero:'Popular y vallenato',
  color:'#facc15',
  fondo:'#241f06',
  urls:[
   'https://playerservices.streamtheworld.com/api/livestream-redirect/LA_KALLE_SC',
   'https://playerservices.streamtheworld.com/api/livestream-redirect/LA_KALLE.mp3'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#111111"/><polygon points="32,6 58,32 32,58 6,32" fill="#facc15"/><polygon points="32,12 52,32 32,52 12,32" fill="#111111"/><rect x="18" y="42" width="28" height="4" rx="2" fill="#e31e24"/><text x="32" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="24" fill="#facc15">K</text></svg>'
 },
 {
  id:'radionica',
  tecla:6,
  nombre:'Radiónica',
  corto:'Radiónica',
  dial:'99.1 FM',
  genero:'Rock y alternativa',
  color:'#e11d48',
  fondo:'#1f070d',
  hls:true,
  urls:[
   'https://streaming.rtvc.gov.co/Radio_Radionica/Radionica.stream/playlist.m3u8'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#18070c"/><circle cx="32" cy="30" r="5" fill="#fff"/><path d="M23 21a13 13 0 0 0 0 18m18-18a13 13 0 0 1 0 18" stroke="#e11d48" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M16 14a23 23 0 0 0 0 32m32-32a23 23 0 0 1 0 32" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M32 35v19m-9 0h18" stroke="#fff" stroke-width="3.8" stroke-linecap="round" fill="none"/></svg>'
 },
 {
  id:'bluradio',
  tecla:7,
  nombre:'Blu Radio',
  corto:'Blu Radio',
  dial:'89.9 FM',
  genero:'Noticias y opinión',
  color:'#0091ea',
  fondo:'#061d30',
  urls:[
   'https://playerservices.streamtheworld.com/api/livestream-redirect/BLURADIO_SC',
   'https://playerservices.streamtheworld.com/api/livestream-redirect/BLURADIO.mp3'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#003d73"/><circle cx="32" cy="32" r="24" fill="#0091ea"/><text x="32" y="38.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="18.5" letter-spacing=".5" fill="#fff">BLU</text></svg>'
 },
 {
  id:'caracol',
  tecla:8,
  nombre:'Caracol Radio',
  corto:'Caracol',
  dial:'100.9 FM',
  genero:'Noticias y deportes',
  color:'#f5c400',
  fondo:'#071936',
  urls:[
   'https://playerservices.streamtheworld.com/api/livestream-redirect/CARACOL_RADIO_SC',
   'https://playerservices.streamtheworld.com/api/livestream-redirect/CARACOL_RADIOAAC.aac'
  ],
  logo:'<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0b2248"/><circle cx="32" cy="32" r="22" fill="none" stroke="#1d4ed8" stroke-width="2"/><path d="M32 32a4 4 0 0 1 4-4 7 7 0 0 1 7 7 11 11 0 0 1-11 11 15 15 0 0 1-15-15 19 19 0 0 1 19-19 22 22 0 0 1 16 7" stroke="#f5c400" stroke-width="5" stroke-linecap="round" fill="none"/></svg>'
 }
]

// Semilla determinista por placa o posición para que cada vehículo conserve su gusto radial.
function semillaVehiculo(c){
 const placa=String(c?.num||'')
 let h=0
 if(placa){
  for(let i=0;i<placa.length;i++)h=(h*31+placa.charCodeAt(i))|0
 }else{
  h=Math.round((c?.x||0)*7+(c?.z||0)*13)
 }
 return Math.abs(h)
}

export function emisoraParaVehiculo(c,hora=12){
 const h=hora<0||!Number.isFinite(hora)?12:((hora%24)+24)%24
 let lista
 if(c?.taxi){
  if(h>=5&&h<11.5)lista=[6,7]
  else if(h>=11.5&&h<19)lista=[0,1,2]
  else lista=[1,2,4]
 }else if(c?.sport){
  lista=[3,5]
 }else if(c?.bus){
  lista=h>=5&&h<10?[6,7,1]:[0,2,4]
 }else if(c?.suv||c?.especial){
  lista=h>=5&&h<9.5?[6,7,4]:[4,0,2,1]
 }else{
  lista=h>=5&&h<9.5?[6,7,3,5]:[3,5,0,2,1]
 }
 return lista[semillaVehiculo(c)%lista.length]
}

export function radioColombia({hud,contexto,activarSonido,puedeSonar,crearAudio=()=>new Audio(),pedir=globalThis.fetch?.bind(globalThis)}={}){
 let encendida=false,indice=-1,estado='apagada',vehiculo=null
 let sonidoHabilitado=true,activoStream=false,activoIndice=-1,turno=0
 const volumen=.42
 let audio=null,hlsCtrl=null,hlsTimer=null,proximoTiempo=0
 let temporizadorCompacto=null,temporizadorOcultar=null,temporizadorFallo=null
 const fuentesHls=new Set()

 const permiteSonar=()=>typeof puedeSonar==='function'?!!puedeSonar():sonidoHabilitado

 // Interfaz flotante en el HUD (solo se crea si existe #hud).
 let el=null,elLogo=null,elNombre=null,elMeta=null,elEstadoTexto=null,elApagar=null,elDial=null
 let botonesDial=[]
 if(hud?.ownerDocument){
  const doc=hud.ownerDocument
  el=doc.createElement('section')
  el.id='radioHud'
  el.setAttribute('role','region')
  el.setAttribute('aria-label',tr('Radio'))
  el.hidden=true

  const cabeza=doc.createElement('div')
  cabeza.className='radio-cabeza'

  elLogo=doc.createElement('div')
  elLogo.className='radio-logo'

  const info=doc.createElement('div')
  info.className='radio-info'
  elNombre=doc.createElement('strong')
  elNombre.className='radio-nombre'
  elMeta=doc.createElement('span')
  elMeta.className='radio-meta'
  info.append(elNombre,elMeta)

  const est=doc.createElement('span')
  est.className='radio-estado'
  est.setAttribute('aria-live','polite')
  const punto=doc.createElement('i')
  punto.setAttribute('aria-hidden','true')
  elEstadoTexto=doc.createElement('span')
  est.append(punto,elEstadoTexto)

  elApagar=doc.createElement('button')
  elApagar.type='button'
  elApagar.className='radio-apagar'
  elApagar.setAttribute('aria-label',tr('Apagar radio'))
  elApagar.textContent='×'
  elApagar.onclick=e=>{e.stopPropagation();apagar()}

  cabeza.append(elLogo,info,est,elApagar)
  cabeza.onclick=()=>{
   if(!encendida||!el.classList.contains('compacto'))return
   el.classList.remove('compacto')
   programarCompacto()
  }

  elDial=doc.createElement('div')
  elDial.className='radio-dial'
  elDial.setAttribute('role','group')
  elDial.setAttribute('aria-label',tr('Emisoras de radio'))

  botonesDial=EMISORAS.map((e,i)=>{
   const b=doc.createElement('button')
   b.type='button'
   b.dataset.i=String(i)
   b.setAttribute('aria-pressed','false')
   const num=doc.createElement('kbd')
   num.textContent=String(e.tecla)
   const txt=doc.createElement('span')
   txt.textContent=e.corto
   b.append(num,txt)
   b.onclick=ev=>{ev.stopPropagation();if(vehiculo)elegir(i,vehiculo)}
   elDial.append(b)
   return b
  })

  const offBtn=doc.createElement('button')
  offBtn.type='button'
  offBtn.className='radio-btn-off'
  const offKbd=doc.createElement('kbd')
  offKbd.textContent='0'
  const offTxt=doc.createElement('span')
  offTxt.textContent=tr('Apagar')
  offBtn.append(offKbd,offTxt)
  offBtn.onclick=ev=>{ev.stopPropagation();apagar()}
  elDial.append(offBtn)

  el.append(cabeza,elDial)
  hud.append(el)
 }

 function textoEstado(){
  if(estado==='vivo')return tr('En vivo')
  if(estado==='sintonizando')return tr('Sintonizando…')
  if(estado==='sin_senal')return tr('Sin señal')
  return tr('Radio apagada')
 }

 function pintarHud(){
  if(!el)return
  const e=indice>=0?EMISORAS[indice]:null
  el.dataset.estado=estado
  el.style.setProperty('--radio-color',e?e.color:'#94a3b8')
  el.style.setProperty('--radio-fondo',e?e.fondo:'#0e1b20')
  if(e){
   elLogo.innerHTML=e.logo
   elNombre.textContent=e.nombre
   elMeta.textContent=`${e.dial} · ${tr(e.genero)}`
   el.title=estado==='sin_senal'?tr('Sin señal · intenta otra emisora'):`${e.nombre} · ${e.dial}`
  }
  elEstadoTexto.textContent=textoEstado()
  for(let i=0;i<botonesDial.length;i++)botonesDial[i].setAttribute('aria-pressed',String(encendida&&i===indice))
 }

 function limpiarTimersHud(){
  clearTimeout(temporizadorCompacto);temporizadorCompacto=null
  clearTimeout(temporizadorOcultar);temporizadorOcultar=null
 }

 function programarCompacto(){
  clearTimeout(temporizadorCompacto)
  if(!el||!encendida)return
  temporizadorCompacto=setTimeout(()=>{if(encendida&&el)el.classList.add('compacto')},4500)
 }

 function estatica(){
  const ac=contexto?.()
  if(!ac||ac.state!=='running'||!permiteSonar()||typeof ac.createBuffer!=='function')return
  try{
   const t=ac.currentTime,len=Math.max(1,Math.floor(ac.sampleRate*.16))
   const buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=Math.random()*2-1
   const src=ac.createBufferSource(),filtro=ac.createBiquadFilter(),env=ac.createGain()
   src.buffer=buf
   filtro.type='bandpass';filtro.Q.value=1.1
   filtro.frequency.setValueAtTime(1500,t);filtro.frequency.exponentialRampToValueAtTime(2200,t+.16)
   env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.045,t+.015);env.gain.exponentialRampToValueAtTime(.0001,t+.16)
   src.connect(filtro).connect(env).connect(ac.destination)
   src.start(t);src.stop(t+.17)
  }catch{}
 }

 function detenerHls(){
  if(hlsTimer){clearTimeout(hlsTimer);hlsTimer=null}
  if(hlsCtrl){hlsCtrl.abort();hlsCtrl=null}
  for(const f of fuentesHls){try{f.stop()}catch{}}
  fuentesHls.clear()
  proximoTiempo=0
 }

 function detenerStream(){
  turno++
  activoStream=false
  activoIndice=-1
  clearTimeout(temporizadorFallo);temporizadorFallo=null
  detenerHls()
  if(audio){
   audio.onplaying=audio.onerror=audio.onwaiting=audio.onstalled=null
   try{audio.pause()}catch{}
   try{audio.removeAttribute?.('src');audio.src='';audio.load?.()}catch{}
  }
 }

 function asegurarAudio(){
  if(!audio){
   audio=crearAudio()
   audio.preload='none'
  }
  return audio
 }

 function marcarSinSenal(miTurno){
  if(miTurno!==turno)return
  clearTimeout(temporizadorFallo);temporizadorFallo=null
  detenerHls()
  if(audio){
   audio.onplaying=audio.onerror=audio.onwaiting=audio.onstalled=null
   try{audio.pause()}catch{}
  }
  activoStream=false
  activoIndice=-1
  estado='sin_senal'
  pintarHud()
 }

 function reproducirDirecto(e,miTurno,intento=0){
  if(miTurno!==turno)return
  if(intento>=e.urls.length){marcarSinSenal(miTurno);return}
  const a=asegurarAudio()
  clearTimeout(temporizadorFallo)
  const fallar=()=>{
   if(miTurno!==turno)return
   clearTimeout(temporizadorFallo);temporizadorFallo=null
   reproducirDirecto(e,miTurno,intento+1)
  }
  a.onplaying=()=>{
   if(miTurno!==turno)return
   clearTimeout(temporizadorFallo);temporizadorFallo=null
   estado='vivo'
   pintarHud()
  }
  a.onwaiting=a.onstalled=()=>{
   if(miTurno!==turno||estado!=='vivo')return
   estado='sintonizando'
   pintarHud()
  }
  a.onerror=fallar
  a.volume=volumen
  a.src=e.urls[intento]
  temporizadorFallo=setTimeout(fallar,8000)
  try{
   const res=a.play?.()
   res?.catch?.(err=>{
    if(miTurno!==turno||err?.name==='AbortError')return
    // Un bloqueo de reproducción automática no implica señal caída; esperar gesto o error.
    if(err?.name==='NotAllowedError'){clearTimeout(temporizadorFallo);temporizadorFallo=null;return}
    fallar()
   })
  }catch{fallar()}
 }

 async function reproducirHls(e,miTurno){
  if(!pedir){marcarSinSenal(miTurno);return}
  const ac=contexto?.()
  if(!ac||typeof ac.decodeAudioData!=='function'||typeof ac.createBufferSource!=='function'){
   marcarSinSenal(miTurno);return
  }
  const ctrl=new AbortController()
  hlsCtrl=ctrl
  const vistos=new Set()
  const baseUrl=e.urls[0]
  try{
   ac.resume?.()?.catch?.(()=>{})
   const r1=await pedir(baseUrl,{signal:ctrl.signal})
   if(!r1?.ok)throw Error('HLS '+r1?.status)
   const m3u=await r1.text()
   const sub=m3u.split(/\r?\n/).map(l=>l.trim()).find(l=>l&&!l.startsWith('#'))
   if(!sub)throw Error('Sin chunklist')
   const chunkUrl=new URL(sub,baseUrl).href
   let primero=true

   const cargarCiclo=async()=>{
    if(miTurno!==turno||ctrl.signal.aborted)return
    try{
     const r2=await pedir(chunkUrl,{signal:ctrl.signal})
     if(!r2?.ok)throw Error('Chunklist '+r2?.status)
     const lista=(await r2.text()).split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith('#'))
     const nuevos=lista.filter(s=>!vistos.has(s))
     const seleccion=primero?nuevos.slice(-2):nuevos.slice(-1)
     primero=false
     for(const seg of seleccion){
      if(miTurno!==turno||ctrl.signal.aborted)return
      vistos.add(seg)
      if(vistos.size>32){const viejo=vistos.values().next().value;vistos.delete(viejo)}
      const rSeg=await pedir(new URL(seg,chunkUrl).href,{signal:ctrl.signal})
      if(!rSeg?.ok)throw Error('Segmento '+rSeg?.status)
      const limpio=quitarId3(await rSeg.arrayBuffer())
      if(miTurno!==turno||ctrl.signal.aborted)return
      const decoded=await ac.decodeAudioData(limpio)
      if(miTurno!==turno||ctrl.signal.aborted)return
      const src=ac.createBufferSource(),g=ac.createGain()
      src.buffer=decoded
      g.gain.value=volumen
      src.connect(g).connect(ac.destination)
      const t=Math.max((ac.currentTime||0)+.05,proximoTiempo)
      fuentesHls.add(src)
      src.onended=()=>{fuentesHls.delete(src)}
      src.start(t)
      proximoTiempo=t+(decoded.duration||0)
      if(estado!=='vivo'){estado='vivo';pintarHud()}
     }
     if(miTurno===turno&&!ctrl.signal.aborted){
      hlsTimer=setTimeout(()=>void cargarCiclo(),4500)
     }
    }catch(err){
     if(err?.name==='AbortError'||ctrl.signal.aborted||miTurno!==turno)return
     marcarSinSenal(miTurno)
    }
   }
   await cargarCiclo()
  }catch(err){
   if(err?.name==='AbortError'||ctrl.signal.aborted||miTurno!==turno)return
   marcarSinSenal(miTurno)
  }
 }

 function iniciar(conEstatica=true){
  if(!encendida||indice<0||!tieneRadio(vehiculo))return
  detenerStream()
  const miTurno=turno
  activoStream=true
  activoIndice=indice
  estado='sintonizando'
  pintarHud()
  if(conEstatica)estatica()
  const e=EMISORAS[indice]
  if(e.hls){
   const a=asegurarAudio()
   const nativoHls=!!a.canPlayType?.('application/vnd.apple.mpegurl')
   if(nativoHls)reproducirDirecto(e,miTurno,0)
   else void reproducirHls(e,miTurno)
   return
  }
  reproducirDirecto(e,miTurno,0)
 }

 function mostrarExpandido(){
  if(!el)return
  limpiarTimersHud()
  el.hidden=false
  el.classList.remove('compacto')
  pintarHud()
  programarCompacto()
 }

 function elegir(i,c){
  if(!tieneRadio(c)||!(i>=0&&i<EMISORAS.length))return
  vehiculo=c
  c.emisora=i
  encendida=true
  indice=i
  estado='sintonizando'
  mostrarExpandido()
  activarSonido?.()
  if(permiteSonar()&&!(activoStream&&activoIndice===i))iniciar(true)
 }

 function alternar(c,hora=12){
  if(!tieneRadio(c))return
  if(encendida){apagar();return}
  const i=Number.isInteger(c.emisora)&&c.emisora>=0&&c.emisora<EMISORAS.length?c.emisora:emisoraParaVehiculo(c,hora)
  elegir(i,c)
 }

 function apagar(silencioso=false){
  encendida=false
  detenerStream()
  estado='apagada'
  limpiarTimersHud()
  if(!el)return
  pintarHud()
  if(silencioso){el.hidden=true;return}
  el.hidden=false
  el.classList.add('compacto')
  temporizadorOcultar=setTimeout(()=>{if(!encendida&&el)el.hidden=true},1600)
 }

 function actualizarVehiculo(c,hora=12){
  if(!tieneRadio(c)){
   vehiculo=null
   detenerStream()
   limpiarTimersHud()
   if(el)el.hidden=true
   return
  }
  if(c===vehiculo){
   if(encendida&&!activoStream&&permiteSonar())iniciar(false)
   return
  }
  vehiculo=c
  if(!encendida){
   limpiarTimersHud()
   if(el)el.hidden=true
   return
  }
  const i=Number.isInteger(c.emisora)&&c.emisora>=0&&c.emisora<EMISORAS.length?c.emisora:emisoraParaVehiculo(c,hora)
  c.emisora=i
  indice=i
  mostrarExpandido()
  if(permiteSonar())iniciar(true)
 }

 function sincronizar(activo){
  sonidoHabilitado=!!activo
  if(!sonidoHabilitado){
   detenerStream()
   if(encendida&&indice>=0){estado='apagada';pintarHud()}
   return
  }
  if(encendida&&!activoStream&&tieneRadio(vehiculo)&&indice>=0)iniciar(false)
 }

 function estadoActual(){
  return {encendida,indice,estado,emisora:indice>=0?EMISORAS[indice]:null}
 }

 return {alternar,elegir,apagar,actualizarVehiculo,sincronizar,estadoActual}
}
