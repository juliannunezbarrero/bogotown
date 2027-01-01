// Vida del jugador. Baja con los choques fuertes y con los disparos (según el
// arma); se recupera sola después de un rato sin daño. Al llegar a cero se
// pierde el 10 % de la plata (la cuenta del hospital) y se vuelve al inicio.
import {arsenal,ARMAS,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {glifo} from './leyendas.js'

const ESPERA=7,RECUPERA=3 // segundos sin daño antes de curar, puntos por segundo
// Al caer: lo que tarda en aceptar teclas (para no saltarse la pantalla con la que se venía oprimiendo), lo que dura si no se toca
// nada y lo que dura cuando además hay una misión para repetir.
const PRONTO=600,SOLO=2600,CONMISION=9000

// alCaer: al perder la vida. alMorir: al seguir. reintento(): la misión que se puede repetir, o nada; alReintentar: cuando se escoge eso.
// pronto(): milisegundos antes de poder seguir.
export function salud({hud,say,p,alMorir,alCaer,reintento,alReintentar,pronto=()=>PRONTO}){
 let vida=100,ultimo=-1e9,muerto=false,reloj=0
 const estilo=document.createElement('style')
 estilo.textContent=`#vida{left:var(--mx);bottom:calc(var(--bot) + clamp(148px,15vw,216px) + 11px);width:clamp(148px,15vw,216px);
  display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;text-shadow:0 1px 3px #000a}
  #vida .barra{position:relative;flex:1;height:9px;border-radius:5px;background:#0b1518b3;border:1px solid #ffffff40;overflow:hidden}
  #vida .barra i{display:block;height:100%;width:100%;background:#4cd964;transition:width .25s,background .25s}
  #vida .barra u{position:absolute;left:0;bottom:0;height:3px;width:0;background:#5ab1ff;transition:width .25s}
  #vida.baja .barra i{background:#ff4d3d}#vida.media .barra i{background:#ffcc33}
  #golpeRojo{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .45s;
  background:radial-gradient(circle at 50% 50%,#0000 45%,#c0000099 100%)}
  #caida{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  padding:16px;text-align:center;background:#000d;color:#fff;font:900 clamp(24px,5vw,38px)/1.15 system-ui;letter-spacing:.06em;text-transform:uppercase;animation:caer .3s}
  @keyframes caer{from{opacity:0}}
  #caida small{font:500 16px/1.4 system-ui;letter-spacing:0;text-transform:none}
  #caida .botones{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:14px}
  #caida button{min-height:52px;padding:12px 24px;border-radius:28px;background:#33403e;color:#fff;font:700 17px system-ui;letter-spacing:0;text-transform:none}
  #caida button:first-child{background:var(--lime);color:#172322}#caida button:focus-visible{outline:3px solid #fff;outline-offset:3px}
  #caida button kbd{margin-left:8px;border-color:currentColor}@media(pointer:coarse){#caida button kbd.solo-teclas{display:none}}
  #plata{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 54px);font:800 24px system-ui;color:#7dff9b;
  text-shadow:0 2px 0 #0b3a1a,0 0 8px #000c;letter-spacing:.02em;transition:transform .2s}
  #plata.sube{transform:scale(1.18)}#plata.baja{color:#ff8a7a}
  @media(pointer:coarse),(max-width:730px){#plata{font-size:18px;right:calc(max(14px,env(safe-area-inset-right)) + 74px);top:calc(var(--top) + 58px)}#vida{bottom:auto;top:calc(var(--top) + 168px);width:112px}}
  @media(max-width:360px),(max-height:480px){#vida{top:calc(var(--top) + 140px);width:96px}}
  @media(prefers-reduced-motion:reduce){#caida{animation:none}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='vida';caja.innerHTML='<span>♥</span><div class="barra"><i></i><u></u></div><span class="n">100</span>'
 hud.appendChild(caja)
 const rojo=document.createElement('div');rojo.id='golpeRojo';document.body.appendChild(rojo)
 const caida=document.createElement('div');caida.id='caida';caida.hidden=true;caida.setAttribute('role','alertdialog');caida.setAttribute('aria-label',tr('Quedaste fuera de combate'));document.body.appendChild(caida)
 const plata=document.createElement('div');plata.id='plata';hud.appendChild(plata)
 let antes=arsenal.plata
 function pintarPlata(){
  const n=arsenal.plata
  plata.textContent=pesos(n)
  if(n!==antes){
   plata.classList.remove('sube','baja');void plata.offsetWidth
   plata.classList.add(n>antes?'sube':'baja');setTimeout(()=>plata.classList.remove('sube','baja'),600)
   antes=n
  }
 }
 arsenal.alCambiar(pintarPlata);pintarPlata()
 const barra=caja.querySelector('i'),numero=caja.querySelector('.n'),blindaje=caja.querySelector('u')
 arsenal.alCambiar(()=>{blindaje.style.width=arsenal.chaleco+'%'})

 function pintar(){
  barra.style.width=vida+'%';numero.textContent=Math.ceil(vida);blindaje.style.width=arsenal.chaleco+'%'
  caja.classList.toggle('baja',vida<=30);caja.classList.toggle('media',vida>30&&vida<=60)
 }
 // El chaleco absorbe el 60 % de balas y golpes, no de los choques.
 function dañar(n,causa,choque=false){
  if(muerto||!(n>0))return
  if(!choque&&arsenal.chaleco>0)n-=arsenal.gastarChaleco(n*.6)
  vida=Math.max(0,vida-n);ultimo=reloj
  rojo.style.transition='none';rojo.style.opacity=Math.min(1,.35+n/60)
  requestAnimationFrame(()=>{rojo.style.transition='';rojo.style.opacity=0})
  pintar()
  if(vida<=0)morir(causa)
 }
 function morir(causa){
  muerto=true
  const cuenta=Math.round(arsenal.plata*.1/100)*100
  if(cuenta)arsenal.sumar(-cuenta)
  arsenal.gastarChaleco(100)
  caida.textContent=tr('Quedaste fuera de combate')
  const razon=document.createElement('small')
  razon.textContent=(causa||'')+(cuenta?' · '+tr('El hospital te cobró {plata}',{plata:pesos(cuenta)}):'')
  caida.appendChild(razon)
  alCaer?.()
  const mision=reintento?.(),desde=performance.now(),dura=mision?CONMISION:SOLO
  const botones=document.createElement('div');botones.className='botones'
  const boton=(clase,texto,tecla,mando,repetir)=>{
   const b=document.createElement('button');b.type='button';b.className=clase
   b.innerHTML='<span></span><kbd class="solo-teclas"></kbd>'+glifo(mando)
   b.querySelector('span').textContent=texto;b.querySelector('kbd').textContent=tecla
   b.onclick=()=>seguir(repetir);botones.appendChild(b)
   return b
  }
  const principal=mision&&boton('reintentar',tr('Reintentar: {mision}',{mision}),'R','A',true)
  const otro=boton('seguir',tr('Seguir'),mision?'Esc':tr('Espacio'),mision?'B':'A',false)
  caida.appendChild(botones);caida.hidden=false
  ;(principal||otro).focus?.({preventScroll:true})
  const reloj2=setTimeout(()=>seguir(false,true),dura)
  let listo=false
  function seguir(repetir,solo){
   if(listo||!solo&&performance.now()-desde<pronto())return
   listo=true;clearTimeout(reloj2);removeEventListener('keydown',tecla,true)
   // La pantalla de viaje entra en el mismo cuadro en que ésta sale.
   if(repetir)alReintentar?.();else alMorir?.()
   vida=100;muerto=false;pintar()
   caida.hidden=true
  }
  // Antes que el juego: caído no se camina ni se abre la pausa.
  function tecla(e){
   if(e.metaKey||e.ctrlKey||e.altKey||e.code==='Tab')return
   e.stopImmediatePropagation()
   if(/^(Space|Enter|Arrow\w+|Escape)$/.test(e.code))e.preventDefault()
   if(e.repeat)return
   if(e.code==='KeyR'&&mision)seguir(true)
   else if(e.code==='Space'||e.code==='Enter')seguir(!!mision&&document.activeElement!==otro)
   else if(e.code==='Escape'||e.code==='KeyE'&&!mision)seguir(false)
  }
  addEventListener('keydown',tecla,true)
 }
 pintar()
 return {
  get vida(){return vida},
  get muerto(){return muerto},
  dañar,
  // Sin argumento llena la vida; con n, suma esos puntos.
  curar(n=100){if(!muerto){vida=Math.min(100,vida+n);pintar()}},
  // p.impacto es la velocidad del golpe en m/s. No duele por debajo de 7 m/s (~25 km/h) a pie ni de 9 (~32 km/h) en un vehículo,
  // que recibe casi todo: a 80 km/h quita unos 19 puntos y a 100, unos 26.
  choque(v){
   const n=p.seat?(v-9)*1.4:(v-7)*4.5
   if(!(n>0))return
   dañar(n,tr(p.seat?'Chocaste muy fuerte':'Te diste muy duro'),true)
  },
  // Para cuando alguien le dispare al jugador (policía, multijugador): la mitad del daño del arma
  disparo(id){
   const a=ARMAS.find(q=>q.id===id)
   if(a)dañar(a.daño*.5,a.clase?tr('Te dispararon con una {arma}',{arma:a.nombre}):tr('Te dispararon con los puños'))
  },
  actualizar(dt){
   reloj+=dt
   if(!muerto&&vida<100&&reloj-ultimo>ESPERA){vida=Math.min(100,vida+RECUPERA*dt);pintar()}
  }
 }
}
