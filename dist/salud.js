// Vida del jugador. Baja con los choques fuertes y con los disparos (según el
// arma); se recupera sola después de un rato sin daño. Al llegar a cero se
// pierde el 10 % de la plata (la cuenta del hospital) y se vuelve al inicio.
import {arsenal,ARMAS,pesos} from './arsenal.js'
import {tr} from './idioma.js'

const ESPERA=7,RECUPERA=3 // segundos sin daño antes de curar, puntos por segundo

export function salud({hud,say,p,alMorir}){
 let vida=100,ultimo=-1e9,muerto=false,reloj=0
 const estilo=document.createElement('style')
 estilo.textContent=`#vida{left:var(--mx);bottom:calc(var(--bot) + clamp(148px,15vw,216px) + 11px);width:clamp(148px,15vw,216px);
  display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;text-shadow:0 1px 3px #000a}
  #vida .barra{position:relative;flex:1;height:9px;border-radius:5px;background:#0b1518b3;border:1px solid #ffffff40;overflow:hidden}
  #vida .barra i{display:block;height:100%;width:100%;background:#4cd964;transition:width .25s,background .25s}
  #vida .barra u{position:absolute;left:0;bottom:0;height:3px;width:0;background:#5ab1ff;transition:width .25s}
  #vida.baja .barra i{background:#ff4d3d}#vida.media .barra i{background:#ffcc33}
  #motor{left:calc(var(--mx) + clamp(148px,15vw,216px) + 8px);bottom:calc(var(--bot) + clamp(148px,15vw,216px) + 8px);
   display:inline-flex;align-items:center;justify-content:center;width:24px;height:20px;border-radius:6px;
   background:#0b1518b3;border:1px solid #ffffff40;color:#4cd964;box-shadow:0 1px 4px #0008;transition:color .25s,border-color .25s}
  #motor[hidden]{display:none}#motor.media{color:#ffcc33;border-color:#ffcc3380}#motor.baja{color:#ff4d3d;border-color:#ff4d3d99}
  #motor.averia{animation:motorPulso 1s ease-in-out infinite}@keyframes motorPulso{50%{opacity:.45}}
  #golpeRojo{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .45s;
  background:radial-gradient(circle at 50% 50%,#0000 45%,#c0000099 100%)}
  #caida{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  background:#000d;color:#fff;font:900 34px system-ui;letter-spacing:.06em;text-transform:uppercase;opacity:0;pointer-events:none;transition:opacity .6s}
  #caida small{font:500 15px system-ui;letter-spacing:0;text-transform:none;opacity:.85}
  #plata{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 54px);font:800 24px system-ui;color:#7dff9b;
  text-shadow:0 2px 0 #0b3a1a,0 0 8px #000c;letter-spacing:.02em;transition:transform .2s}
  #plata.sube{transform:scale(1.18)}#plata.baja{color:#ff8a7a}
  @media(pointer:coarse),(max-width:730px){#plata{font-size:18px;right:calc(max(14px,env(safe-area-inset-right)) + 74px);top:calc(var(--top) + 58px)}#vida{bottom:auto;top:calc(var(--top) + 168px);width:112px}#motor{bottom:auto;top:calc(var(--top) + 165px);left:calc(var(--mx) + 118px)}}
  @media(max-width:360px),(max-height:480px){#vida{top:calc(var(--top) + 140px);width:96px}#motor{top:calc(var(--top) + 137px);left:calc(var(--mx) + 102px)}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='vida';caja.innerHTML='<span>♥</span><div class="barra"><i></i><u></u></div><span class="n">100</span>'
 hud.appendChild(caja)
 const motor=document.createElement('div')
 motor.id='motor';motor.hidden=true;motor.setAttribute('role','status')
 motor.innerHTML='<svg viewBox="0 0 24 20" width="16" height="14" fill="currentColor" aria-hidden="true"><path d="M7 3h8v2h-3v2h4l2 2h2V7h2v9h-2v-2h-2l-2 3H8l-2-2H4v-3H2.5v3H1V8h1.5v3H4V9l2-2h4V5H7V3z"/></svg>'
 hud.appendChild(motor)
 let ultimoAuto=null
 const rojo=document.createElement('div');rojo.id='golpeRojo';document.body.appendChild(rojo)
 const caida=document.createElement('div');caida.id='caida';document.body.appendChild(caida)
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
  caida.style.opacity=1
  setTimeout(()=>{
   alMorir?.()
   vida=100;muerto=false;pintar()
   caida.style.opacity=0
  },2600)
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
  },
  // Testigo de motor junto a la barra de salud: verde (>60 %), amarillo (31-60 %) y rojo (<=30 %).
  auto(estado){
   const n=estado==null?null:Math.max(0,Math.min(100,Math.round(estado)))
   if(n===ultimoAuto)return
   ultimoAuto=n
   motor.hidden=n===null
   if(n===null)return
   motor.classList.toggle('media',n>30&&n<=60)
   motor.classList.toggle('baja',n<=30)
   motor.classList.toggle('averia',n===0)
   const texto=n>0?tr('Estado {n} %',{n}):tr('Averiado')
   motor.title=texto
   motor.setAttribute('aria-label',texto)
  }
 }
}
