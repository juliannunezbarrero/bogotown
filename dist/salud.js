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
  #golpeRojo{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .45s;
  background:radial-gradient(circle at 50% 50%,#0000 45%,#c0000099 100%)}
  #caida{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  background:#000d;color:#fff;font:900 34px system-ui;letter-spacing:.06em;text-transform:uppercase;opacity:0;pointer-events:none;transition:opacity .6s}
  #caida small{font:500 15px system-ui;letter-spacing:0;text-transform:none;opacity:.85}
  #plata{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 54px);font:800 24px system-ui;color:#7dff9b;
  text-shadow:0 2px 0 #0b3a1a,0 0 8px #000c;letter-spacing:.02em;transition:transform .2s}
  #plata.sube{transform:scale(1.18)}#plata.baja{color:#ff8a7a}
  @media(pointer:coarse),(max-width:730px){#plata{font-size:18px;right:calc(max(14px,env(safe-area-inset-right)) + 74px);top:calc(var(--top) + 58px)}#vida{bottom:auto;top:calc(var(--top) + 168px);width:112px}}
  @media(max-width:360px),(max-height:480px){#vida{top:calc(var(--top) + 140px);width:96px}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='vida';caja.innerHTML='<span>♥</span><div class="barra"><i></i><u></u></div><span class="n">100</span>'
 hud.appendChild(caja)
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
  // p.impacto es la velocidad del golpe en m/s. No duele por debajo de 7 m/s (~25 km/h) a pie ni de 5 (~18 km/h) en un carro,
  // que recibe casi todo: a 80 km/h quita unos 21 puntos y a 100, unos 28. En moto o bicicleta el cuerpo va al aire: más del doble.
  choque(v){
   const n=p.seat?.ride?(v-4)*2.6:p.seat?(v-5)*1.25:(v-7)*4.5
   if(!(n>0))return
   dañar(n,tr(p.seat?'Chocaste muy fuerte':'Te diste muy duro'),true)
  },
  // Una moto o bicicleta que lo atropella o se le estrella encima: a pie duele mucho, dentro de un carro es una sacudida.
  atropello(v,tipo){
   const k=tipo==='bike'?.6:1
   dañar(k*(p.seat?.ride?(v-3)*2.2:p.seat?v*.4:(v-2)*3),tr(p.seat?'Chocaste muy fuerte':tipo==='bike'?'Te atropelló una bicicleta':'Te atropelló una moto'),true)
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
