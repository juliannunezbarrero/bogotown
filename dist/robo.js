// Robo de vehículos por pasos: revisar el carro, abrirlo, prenderlo y perder el rastreador.
//  - Con alguien al volante: se llega a la puerta y se saca. Unos se dejan, otros forcejean o aceleran. Al que se baja se le ve salir
//    halado por la puerta, caer y pararse (vida.js). De la moto y la bicicleta se tumba de un empujón.
//  - Parqueado: la ficha dice qué cerradura, alarma y rastreador trae. La ganzúa abre en silencio, el
//    vidrio roto es rápido y dispara la alarma, y los de llave inteligente piden un clonador.
//  - Ya adentro, los de llave común se prenden haciendo puente.
//  - El rastreador avisa a la policía si se anda muy despacio.
// Lo que ya se le hizo vive en c.robo ({forzado,abierto,apagado…}); se borra cuando el carro se recicla.
import {tr} from './idioma.js'
import {segun,doble,glifo} from './leyendas.js'
import {pesos} from './arsenal.js'
import {tactil} from './telefono.js'
const {abs,sin,cos,min,max,hypot,atan2}=Math
const limitar=(x,a,b)=>min(b,max(a,x))

// ---- Ficha de cada carro ----
// Por malla (autosReales.js): nombre, gama y valor comercial aproximado, usado, en millones de pesos. Gama 0: viejo o básico; 1: llave con
// chip y alarma; 2: llave inteligente, sin chapa que forzar.
const MODELOS={
 twingo:['Renault Twingo',0,14],corsa:['Chevrolet Corsa',0,20],symbol:['Renault Symbol',0,22],n300:['Chevrolet Damas',0,28],
 logan2:['Renault Logan',0,34],kangoo:['Renault Kangoo',0,40],nhr:['Chevrolet NPR',0,90],spin:['Chevrolet Spin',1,48],
 grandi10:['Hyundai Grand i10',1,42],hb20:['Hyundai HB20',1,55],picanto3:['Kia Picanto',1,45],polo:['Volkswagen Polo',1,62],
 swift:['Suzuki Swift',1,62],ecosport:['Ford EcoSport',1,58],duster1:['Renault Duster',1,52],vitara:['Suzuki Vitara',1,88],
 frontier:['Nissan Frontier',1,120],hilux8:['Toyota Hilux',1,165],h1:['Hyundai H1',1,85],trafic:['Renault Trafic',1,90],
 ducato:['Fiat Ducato',1,110],sprinter:['Mercedes-Benz Sprinter',1,190],
 mazda3:['Mazda 3',2,80],dolphin:['BYD Dolphin',2,95],sportage4:['Kia Sportage',2,95],tucson:['Hyundai Tucson',2,100],
 cx5:['Mazda CX-5',2,110],corollacross:['Toyota Corolla Cross',2,120],ranger:['Ford Ranger',2,150],fortuner:['Toyota Fortuner',2,185],
 prado150:['Toyota Prado',2,230],modely:['Tesla Model Y',2,190]
}
// En pesos colombianos de verdad. El taller paga la mitad de lo que valen porque son robados.
const ROBADO=.5
const cerrar=n=>Math.round(n/1e5)*1e5
// Número estable entre 0 y 1: el mismo carro, con su placa, siempre trae la misma seguridad.
function suerte(texto,sal){
 let n=2166136261^sal
 for(let i=0;i<texto.length;i++)n=Math.imul(n^texto.charCodeAt(i),16777619)
 n=Math.imul(n^n>>>15,2246822519);n=Math.imul(n^n>>>13,3266489917)
 return ((n^n>>>16)>>>0)/4294967296
}
export function ficha(c){
 const [nombre,gama,millones]=MODELOS[c.real]??(c.suv?['Camioneta',1,70]:['Automóvil',0,35])
 const vale=millones*1e6*(c.salud??100)/100,placa=String(c.num??''),clave=(c.real||'')+placa,s=n=>suerte(clave,n)
 return {
  nombre,placa,gama,vale:cerrar(vale),valor:cerrar(vale*ROBADO),
  cerradura:gama===2?'inteligente':gama===0&&s(1)<.35?'abierta':'llave',
  alarma:gama===2||s(2)<(gama?.6:.15),
  rastreador:gama===2&&s(3)<.55
 }
}

// ---- Minijuego: llevar una o dos agujas a su punto y sostenerlas ----
// Las agujas van de -1 a 1. Con una, el punto no se ve: sólo cambia el color. Con dos, hay que casarlas
// a la vez. Soltar el punto no lo pierde todo: la carga baja de a poco.
export function agujas({ejes=1,tolerancia=.09,llenar=1.5,saltos=1,azar=Math.random}={}){
 const v=Array(ejes).fill(0),meta=Array(ejes).fill(0)
 let carga=0,quedan=saltos
 const sortear=()=>{for(let i=0;i<ejes;i++)do meta[i]=-.8+1.6*azar();while(abs(meta[i]-v[i])<.35)}
 for(let i=0;i<ejes;i++)v[i]=i?.9:-.9
 sortear()
 const cerca=i=>max(0,1-abs(v[i]-meta[i])/.5)
 return {
  v,meta,cerca,
  get carga(){return carga},
  get puesta(){return v.every((x,i)=>abs(x-meta[i])<=tolerancia)},
  mover(...d){for(let i=0;i<ejes;i++)v[i]=limitar(v[i]+(d[i]||0),-1,1)},
  // true cuando termina
  paso(dt){
   if(!this.puesta){carga=max(0,carga-dt*.3);return false}
   carga+=dt/llenar
   // El seguro cede por partes: tras cada una hay que volver a buscar el punto.
   if(quedan&&carga>=1-quedan/(saltos+1)){quedan--;sortear();return false}
   return carga>=1
  }
 }
}

// ---- Rastreador: se llena andando despacio y se apaga tras un rato andando rápido ----
export const LENTO=20/3.6
export function rastreador({aviso=6,apagar=55}={}){
 let nivel=0,resta=apagar,gracia=9
 return {
  get nivel(){return nivel},get resta(){return resta},
  // 'aviso' cuando delata, 'libre' cuando pierde la señal
  paso(dt,v){
   if(gracia>0&&abs(v)<LENTO){gracia-=dt;return null}
   if(abs(v)<LENTO)nivel+=dt/aviso
   else{gracia=0;nivel=max(0,nivel-dt/3);resta-=dt}
   if(resta<=0)return 'libre'
   if(nivel<1)return null
   nivel=0;gracia=20
   return 'aviso'
  }
 }
}

// ---- Herramientas, con la billetera de arsenal.js ----
export const HERRAMIENTAS={
 ganzua:{nombre:'Ganzúa',nota:'Abre los de llave sin romper nada ni disparar la alarma.',precio:80000},
 clonador:{nombre:'Clonador de llaves',nota:'Abre y prende los de llave inteligente.',precio:6000000}
}
const CLAVE='bogotown.herramientas'
function caja(){
 let d=[]
 try{d=JSON.parse(localStorage.getItem(CLAVE))||[]}catch{}
 const propias=new Set(Array.isArray(d)?d.filter(k=>k in HERRAMIENTAS):[])
 return {tiene:k=>propias.has(k),guardar(k){propias.add(k);try{localStorage.setItem(CLAVE,JSON.stringify([...propias]))}catch{}}}
}
export const herramientas=caja()

const CERRADURAS={abierta:'Sin seguro',llave:'Llave común',inteligente:'Llave inteligente'}
const TOQUES=6
// Segundos desde que se agarra al conductor: cuándo sale y cuándo queda libre la silla.
const SACAR={carro:{sale:.3,sube:1.3},rueda:{sale:.24,sube:.92}}
const curva=t=>t<0?0:t>1?1:t*t*(3-2*t)

// tomar(): entrega el vehículo con las reglas de control.js y devuelve si se pudo.
// sacar(): el conductor queda en la calle y el vehículo sin nadie, todavía sin subirse.
// salir(): se baja del carro que no prendió. liberar() y retomar(): soltar el ratón para la ficha y volver a tomarlo.
export function robos({hud,p,gente,say,ley,ruidos,jugador,alarmar,vidrio,ocupado,sacar,tomar,salir,liberar,retomar,azar=Math.random}){
 const estilo=document.createElement('style')
 estilo.textContent=`#robo{z-index:6;left:50%;bottom:calc(var(--bot) + 12px);transform:translateX(-50%);width:min(570px,94vw);pointer-events:auto;
  background:#0d1420f0;border:2px solid #ff6fb1;border-radius:18px;padding:13px 16px;box-shadow:0 8px 30px #000a;font-size:14px}
  #robo header{display:flex;justify-content:space-between;align-items:center;gap:10px}
  #robo h3{margin:0;font-size:17px;color:#ffc2de}#robo h3 small{display:block;font-size:12px;font-weight:500;color:#fffa}
  #robo dl{display:flex;flex-wrap:wrap;justify-content:space-between;gap:7px 16px;margin:10px 0}
  #robo dt{font-size:11px;opacity:.65}#robo dd{margin:0;font-weight:650}#robo dd.mal{color:#ff8a80}#robo dd.bien{color:#8ff0c0}
  #robo .op{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:2px 11px;width:100%;text-align:left;padding:8px 11px;margin-top:6px;border-radius:12px;background:#ff6fb12e;color:#fff}
  #robo .op b,#robo .op small{grid-column:2}#robo .op small{opacity:.75;font-size:12px}#robo .op kbd{grid-row:1/3}#robo .op:disabled{background:#ffffff12;color:#fff8;cursor:default}
  #robo .salir{padding:6px 13px;border-radius:16px;background:#ffffff26;color:#fff}
  body:has(#robo:not([hidden])) #dock{visibility:hidden}
  #robando{left:50%;bottom:calc(var(--bot) + 116px);transform:translateX(-50%);text-align:center;pointer-events:none;background:#0d1420c9;border-radius:18px;padding:11px 20px;font-size:14px;max-width:94vw}
  #robando b{display:block;margin-bottom:5px;font-size:15px}#robando .aros{display:flex;gap:20px;justify-content:center}
  #robando svg{width:92px;height:92px;stroke:none;overflow:visible}#robando svg[hidden]{display:none}
  #robando .barra,#rastreo .barra{height:7px;border-radius:4px;background:#ffffff2b;overflow:hidden;margin:8px 0 7px}
  #robando .barra i,#rastreo .barra i{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:left;background:#ff6fb1}
  #rastreo{left:50%;top:calc(var(--top) + 8px);transform:translateX(-50%);width:min(290px,70vw);text-align:center;background:#1c0d10d9;border-radius:14px;padding:8px 15px;font-size:13px;pointer-events:none}
  #rastreo .barra i{background:#ff5247}#rastreo .barra{margin:5px 0 0}
  @media(pointer:coarse){#robo{bottom:auto;top:calc(var(--top) + 56px);font-size:13px}#robando{bottom:auto;top:26%}#rastreo{top:calc(var(--top) + 52px)}}`
 document.head.appendChild(estilo)
 const crear=(id,html='')=>{const e=document.createElement('div');e.id=id;e.hidden=true;e.innerHTML=html;hud.appendChild(e);return e}
 const aro='<svg viewBox="-50 -50 100 100"><circle r="40" fill="none" stroke="#ffffff30" stroke-width="7"/><path class="meta" d="M-7,-40.5A41,41 0 0 1 7,-40.5" fill="none" stroke="#fff" stroke-width="11"/><path class="aguja" d="M0,-47L6,-31H-6Z"/><circle class="centro" r="13"/></svg>'
 const panel=crear('robo'),juego=crear('robando',`<b></b><div class="aros">${aro}${aro}</div><div class="barra"><i></i></div><span></span>`),aviso=crear('rastreo',`<span></span><div class="barra"><i></i></div>`)
 for(const n of ['pointerdown','click'])panel.addEventListener(n,e=>e.stopPropagation())
 const titulo=juego.querySelector('b'),pista=juego.querySelector('span'),barra=juego.querySelector('i'),fila=juego.querySelector('.aros')
 const aros=Array.from(juego.querySelectorAll('svg'),s=>({s,meta:s.querySelector('.meta'),aguja:s.querySelector('.aguja'),centro:s.querySelector('.centro')}))
 const barraRastreo=aviso.querySelector('i'),textoRastreo=aviso.querySelector('span')

 // En curso: {c,f,fase,t,...}. Fases: menu, llegar, ganzua, clonar, vidrio, sacar, jalar, puente.
 let e=null,rastreo=null,sonando=null
 const control={f:0,side:0,correr:false}
 const poner=(nodo,texto)=>{if(nodo.textContent!==texto)nodo.textContent=texto}

 // ---- Puerta del lado en que está el jugador ----
 function puerta(c){
  const u=sin(c.a),w=-cos(c.a),dx=p.x-c.x,dz=p.z-c.z,lado=dx*cos(c.a)+dz*sin(c.a)<0?-1:1
  const ancho=(c.ride?.3:c.semiancho??.95)+.47,frente=c.ride?0:.25
  return {x:c.x+lado*ancho*cos(c.a)+frente*u,z:c.z+lado*ancho*sin(c.a)+frente*w,a:atan2(-lado*cos(c.a),lado*sin(c.a))}
 }
 function mostrar(texto,ayuda,ejes=0){
  juego.hidden=false
  poner(titulo,texto);poner(pista,ayuda);fila.hidden=!ejes;fila.style.display=ejes?'':'none'
  aros.forEach((q,i)=>{q.s.style.display=i<ejes?'':'none';q.meta.style.display=ejes>1?'':'none'})
  barra.style.transform='scaleX(0)'
 }
 function pintar(){
  const g=e?.agujas
  if(!g)return
  for(let i=0;i<g.v.length;i++){
   const k=g.cerca(i),q=aros[i],tono=`rgb(255,${Math.round(238-127*k)},${Math.round(244-67*k)})`
   q.aguja.setAttribute('transform',`rotate(${(g.v[i]*125).toFixed(1)})`)
   q.meta.setAttribute('transform',`rotate(${(g.meta[i]*125).toFixed(1)})`)
   q.aguja.style.fill=q.centro.style.fill=tono;q.centro.style.opacity=String(.25+.75*k*k)
  }
  barra.style.transform=`scaleX(${min(1,g.carga).toFixed(3)})`
 }
 function terminar(){
  if(e?.c)e.c.forcejeo=0
  e=null;control.f=control.side=0
  juego.hidden=true;jugador.ocupar(null)
 }

 // ---- Alarma ----
 function sonar(c){
  callar();c.robo??={}
  sonando={c,t:0,pito:0,avisado:false}
 }
 function callar(){if(sonando){if(sonando.c.robo)sonando.c.robo.alarma=0;sonando=null}}
 function pasoAlarma(dt){
  const q=sonando
  if(!q)return
  q.t+=dt
  if(!q.c.robo||q.t>16||q.c.obj?.visible===false||hypot(q.c.x-p.x,q.c.z-p.z)>140)return callar()
  q.c.robo.alarma=q.t%.8<.4?1:0
  if(q.t>=q.pito){q.pito=q.t+.8;ruidos.pito(q.c,q.c,.38)}
  // Da unos segundos de ventaja: si no se ha prendido y alguien la oye, llaman a la policía.
  if(!q.avisado&&q.t>6){q.avisado=true;if(alarmar(q.c.x,q.c.z,45))ley.crimen('robo')}
 }

 // ---- Pasos ----
 function abrirPuerta(c){
  (c.robo??={}).forzado=true
  terminar()
  if(!tomar(c,false))return
  if(c.robo.abierto)return
  puente(c)
 }
 function puente(c){
  (c.robo??={}).apagado=true
  e={c,f:ficha(c),fase:'puente',t:0,agujas:c.ride?agujas({llenar:1.1,saltos:0,tolerancia:.12,azar}):agujas({ejes:2,llenar:1.6,saltos:0,tolerancia:.11,azar})}
  mostrar(tr('Haz el puente'),c.ride?ayudaUna():segun(tactil?tr('Desliza el dedo para casar los dos aros y sostenlos'):tr('Casa los dos aros y sostenlos: ratón, o A D y W S'),tr('Casa los dos aros y sostenlos con las palancas')),e.agujas.v.length)
  pintar()
 }
 const ayudaUna=()=>segun(tactil?tr('Desliza el dedo hasta el punto rosado y sostenlo'):tr('Busca el punto rosado y sostenlo: ratón, o A D'),tr('Busca el punto rosado y sostenlo con la palanca'))
 function prender(c){
  const f=ficha(c)
  c.robo={abierto:true,forzado:true,robado:true}
  if(sonando?.c===c)callar()
  terminar()
  ruidos.arranque(c)
  if(!c.ride&&f.rastreador&&!c.robo.sinRastreador){
   rastreo={c,r:rastreador()}
   say(tr('¡Prendió! Trae rastreador: no bajes de {n} km/h',{n:Math.round(LENTO*3.6)}))
  }else say(tr('¡Prendió! Es todo tuyo'))
 }
 function empezar(op){
  const c=e.c,f=e.f
  cerrarPanel();retomar?.()
  e={c,f,fase:'llegar',luego:op,t:0,junto:0}
 }
 function llegado(){
  const c=e.c,op=e.luego
  e.t=0;e.fase=op;jugador.ocupar(e.puerta.a)
  if(op==='abrir')return abrirPuerta(c)
  if(op==='vidrio'){jugador.golpe();return}
  if(op==='ganzua'){e.agujas=agujas({azar});mostrar(tr('Forzando la chapa'),ayudaUna(),1)}
  if(op==='clonar'){e.agujas=agujas({llenar:2.1,saltos:0,tolerancia:.08,azar});mostrar(tr('Clonando la llave'),ayudaUna(),1)}
  if(op==='sacar'){
   // Con un arma en la mano nadie se pone a pelear.
   const n=jugador.estado.arma>0?0:azar()
   // En bicicleta no hay motor con qué volarse ni puerta de dónde agarrarse.
   e.actitud=n<.7||c.tipo==='bike'?'cede':n<.88&&!c.ride?'pelea':'huye'
   if(e.actitud==='pelea'){e.toques=0;mostrar(tr('¡Se resiste!'),segun(tactil?tr('Toca el botón varias veces'):tr('Pulsa E varias veces'),tr('Pulsa Y varias veces')))}
  }
  pintar()
 }
 // Lo agarra, lo saca y se sube cuando ya no estorba.
 function agarrar(){
  const c=e.c,m=SACAR[c.ride?'rueda':'carro']
  juego.hidden=true
  Object.assign(e,{fase:'jalar',t:0,m,fuera:false,actitud:null})
 }
 function escapar(c,texto){
  c.forcejeo=0;c.huye=(p.movilidad?.reloj??0)+7
  terminar();say(texto)
 }
 // Se puede oír el vidrio aunque el carro no tenga alarma.
 function romper(){
  const {c,f}=e,q=puerta(c)
  ruidos.vidrio();vidrio?.(c,q)
  const oido=alarmar(p.x,p.z,24)
  if(f.alarma)sonar(c)
  else if(oido&&azar()<.5)ley.crimen('robo')
 }
 function terminarAgujas(){
  const {c,fase}=e
  if(fase==='puente')return prender(c)
  // En silencio, pero no invisible: de vez en cuando un vecino se da cuenta.
  if(azar()<.18&&alarmar(p.x,p.z,9)){ley.crimen('robo')}
  if(fase==='clonar'){(c.robo??={}).forzado=c.robo.abierto=true;terminar();if(tomar(c,false))prender(c);return}
  abrirPuerta(c)
 }

 // ---- Ficha del carro ----
 const dialogo={q:null,raton:true,e:()=>cancelar(),cerrar(){panel.hidden=true;if(e?.fase==='menu')terminar()}}
 function cerrarPanel(){panel.hidden=true;gente.soltar(dialogo)}
 function opciones(c,f){
  const falta=k=>tr('Se compra en los talleres por {precio}',{precio:pesos(HERRAMIENTAS[k].precio)})
  if(f.cerradura==='inteligente'){
   const hay=herramientas.tiene('clonador')
   return [['clonar',tr('Clonar la llave'),hay?tr('Abre y prende sin hacer ruido'):falta('clonador'),hay]]
  }
  const hay=herramientas.tiene('ganzua')
  return [['ganzua',tr('Usar la ganzúa'),hay?tr('En silencio, pero toma tiempo'):falta('ganzua'),hay],
   ['vidrio',tr('Romper el vidrio'),f.alarma?tr('Rápido, pero dispara la alarma'):tr('Rápido, pero hace ruido'),true]]
 }
 function abrirFicha(c,f){
  const dato=(nombre,valor,clase='')=>`<div><dt>${tr(nombre)}</dt><dd class="${clase}">${valor}</dd></div>`
  const lista=opciones(c,f)
  panel.innerHTML=`<header><h3>${tr(f.nombre)}<small>${f.placa}</small></h3><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>
   <dl>${dato('Chapa',tr(CERRADURAS[f.cerradura]))}${dato('Alarma',tr(f.alarma?'Sí':'No'),f.alarma?'mal':'bien')}${dato('Rastreador',tr(f.rastreador?'Sí':'No'),f.rastreador?'mal':'bien')}${dato('Vale',pesos(f.vale))}${dato('Pagan',pesos(f.valor))}</dl>
   ${lista.map(([id,texto,nota,hay],i)=>`<button class="op" data-op="${id}" ${hay?'':'disabled'}><kbd class="solo-teclas">${i+1}</kbd><b>${texto}</b><small>${nota}</small></button>`).join('')}`
  panel.querySelector('.salir').onclick=cancelar
  for(const b of panel.querySelectorAll('.op'))b.onclick=()=>{if(e?.fase==='menu')empezar(b.dataset.op)}
  e={c,f,fase:'menu',t:0}
  panel.hidden=false;gente.abrir(dialogo);liberar?.()
 }
 addEventListener('keydown',ev=>{
  if(panel.hidden||ev.repeat||!/^Digit[1-3]$/.test(ev.code))return
  ev.preventDefault();ev.stopImmediatePropagation()
  panel.querySelectorAll('.op')[Number(ev.code.at(-1))-1]?.click()
 },true)

 function cancelar(){
  const sentado=e?.fase==='puente'&&p.seat===e.c
  cerrarPanel();terminar()
  if(sentado)salir()
 }
 const robable=c=>!(!c||c.avion||c.tm||c.bus||c.sport||c.garaje||c.guiado||c.robo?.abierto||c.tomado&&!c.ride||c.salud===0||c.real==='ambulancia'&&!ocupado(c)||
  // Las del tráfico andan con "tomado" puesto: ahí sólo dice si se dibuja el piloto.
  c.ride&&(c.vuelco||!ocupado(c)&&(c.tomado||c.tipo!=='moto'||c.delTrafico)))
 // La acción (E) sobre el vehículo más cercano. false: no hay nada que forzar y se sube como siempre.
 function intentar(c){
  if(!robable(c))return false
  if(c.ride&&!ocupado(c)){
   e={c,fase:'llegar',luego:'abrir',t:0,junto:0}
   return true
  }
  if(ocupado(c)){
   if(max(c.vel||0,c.marcha||0)>6.5){say(tr('Va muy rápido: espera a que frene'));return true}
   e={c,fase:'llegar',luego:'sacar',t:0,junto:0}
   return true
  }
  const f=ficha(c)
  if(c.robo?.forzado||f.cerradura==='abierta')e={c,f,fase:'llegar',luego:'abrir',t:0,junto:0}
  else abrirFicha(c,f)
  return true
 }
 // E mientras algo está en curso: forcejea o desiste.
 function usar(){
  if(!e)return false
  if(e.fase==='sacar'&&e.actitud==='pelea'){e.toques++;barra.style.transform=`scaleX(${min(1,e.toques/TOQUES)})`;jugador.golpe();return true}
  if(e.fase==='sacar'||e.fase==='jalar')return true
  cancelar();return true
 }

 function caminar(dt){
  const q=e.puerta=puerta(e.c),dx=q.x-p.x,dz=q.z-p.z,d=hypot(dx,dz)
  // Contra un andén o una pared se sigue desde donde se alcance a tocar la puerta.
  e.quieto=e.previo!==undefined&&e.previo-d<dt*.4?(e.quieto||0)+dt:0;e.previo=d
  if(d<.16||e.quieto>.25&&d<1.15)return llegado()
  if(e.t>3.2||e.quieto>.9){terminar();say(tr('Acércate más a la puerta'));return}
  const a=atan2(dx,-dz)-p.a,k=min(1,d/.35)
  control.f=cos(a)*k;control.side=sin(a)*k;control.correr=d>1.3
 }
 function actualizar(dt){
  pasoAlarma(dt);pasoRastreo(dt)
  if(!e)return
  const c=e.c
  e.t+=dt;control.f=control.side=0;control.correr=false
  const adentro=e.fase==='puente'
  if(adentro?p.seat!==c:p.seat||c.obj?.visible===false||hypot(c.x-p.x,c.z-p.z)>7.5)return cancelar()
  if(e.fase==='menu')return
  if(e.luego==='sacar'&&!e.fuera){
   if(!ocupado(c)||c.vuelco)return cancelar()
   // El tráfico (movilidad.js) lo sostiene quieto mientras tanto.
   c.forcejeo=(p.movilidad?.reloj??0)+.4
  }
  if(e.fase==='llegar')return caminar(dt)
  if(e.fase==='vidrio'){
   if(!e.roto&&e.t>.2){e.roto=true;romper()}
   if(e.t>.75)abrirPuerta(c)
   return
  }
  if(e.fase==='jalar'){
   const {sale,sube}=e.m,k=curva((e.t-sale+.14)/.26)*(1-curva((e.t-sale-.22)/.4))
   jugador.tirar(c.ride?-k:k)
   if(!e.fuera&&e.t>=sale){
    e.fuera=true;c.forcejeo=0
    // Con un arma encima nadie se queda a reclamar.
    const lado=(p.x-c.x)*cos(c.a)+(p.z-c.z)*sin(c.a)<0?-1:1
    sacar(c,{auto:c,ride:!!c.ride,ancho:c.semiancho,lado:c.ride?-lado:lado,animo:jugador.estado.arma>0||azar()<.5?'huye':'reclama'})
    c.robo={abierto:true,robado:true}
   }
   if(e.t>=sube){terminar();tomar(c,true)}
   return
  }
  if(e.fase==='sacar'){
   if(e.actitud==='cede'&&e.t>(c.ride?.06:.3))return agarrar()
   if(e.actitud==='huye'&&e.t>.45)return escapar(c,tr('¡Aceleró y se te voló!'))
   if(e.actitud==='pelea'){
    if(e.toques>=TOQUES)return agarrar()
    if(e.t>3.4)return escapar(c,tr('No se dejó bajar y arrancó'))
   }
   return
  }
  const lista=e.agujas.paso(dt)
  pintar()
  if(lista)terminarAgujas()
 }
 // Palanca, teclas y arrastre van al mismo par de agujas: a los lados la primera, arriba y abajo la segunda.
 const jugando=()=>!!e?.agujas
 function leer(side,f,dt){if(jugando())e.agujas.mover(side*dt*1.05,f*dt*1.05)}
 function arrastrar(dx,dy,tactil){
  if(!jugando())return false
  const k=tactil?1/150:1/330
  e.agujas.mover(dx*k,-dy*k);return true
 }

 function pasoRastreo(dt){
  const q=rastreo
  const ver=!!q&&p.seat===q.c
  if(aviso.hidden===ver)aviso.hidden=!ver
  if(!q)return
  if(q.c.salud===0||q.c.obj?.visible===false&&p.seat!==q.c){rastreo=null;return}
  if(!ver)return
  const r=q.r.paso(dt,p.v)
  if(r==='libre'){q.c.robo.sinRastreador=true;rastreo=null;aviso.hidden=true;say(tr('Rastreador sin señal: quedó limpio'));return}
  if(r==='aviso')ley.crimen('rastreo')
  barraRastreo.style.transform=`scaleX(${q.r.nivel.toFixed(3)})`
  poner(textoRastreo,tr(abs(p.v)<LENTO?'¡Acelera! El rastreador está avisando':'Rastreador · se apaga en {n} s',{n:Math.ceil(q.r.resta)}))
 }

 return {
  intentar,usar,actualizar,leer,arrastrar,cancelar,control,
  limpiar(){cancelar();callar();rastreo=null;aviso.hidden=true},
  // Ni se camina ni se maneja mientras tanto.
  get activo(){return !!e&&e.fase!=='menu'},
  // Ya lo tiene agarrado: no hay nada que oprimir.
  get sacando(){return e?.fase==='jalar'},
  // Lo que dice el botón de acción mientras tanto, y el que ofrece junto a un vehículo cerrado (o null).
  get etiqueta(){return tr(e?.actitud==='pelea'?'Forcejear':'Desistir')},
  rotulo:c=>!robable(c)||ocupado(c)?null:tr(c.ride?'Robar moto':'Robar carro'),
  // La cámara sigue libre salvo cuando el arrastre mueve las agujas.
  get jugando(){return jugando()},
  // Por qué no lo compran, o null si se puede vender.
  reparo(c){
   if(!c?.robo?.robado||c.garaje)return tr('Sólo compro carros sin dueño conocido.')
   if(ley.estrellas)return tr('Con la policía detrás no compro nada.')
   if(ficha(c).rastreador&&!c.robo.sinRastreador)return tr('Trae rastreador. Piérdelo andando rápido y vuelve.')
   return null
  }
 }
}
