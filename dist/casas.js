// Casas del jugador. Cada una tiene un portero en la entrada (E para entrar),
// un ropero con la ropa comprada (ropero.js) y un garaje en la calle del frente.
// Las que traen interior (casaInterior.js) se recorren a pie: cama, clóset,
// llaves del garaje y puerta. Las demás, y la compra, usan el panel de la portería.
//  - Comprar: se paga una vez con la plata de las misiones y los trabajos.
//  - Descansar: recupera la vida y deja esa casa como punto de reaparición.
//  - Garaje: parquear un carro en los cupos del frente y bajarse lo guarda.
//    Sigue ahí aunque se cierre el juego. Sacarlo de la cuadra libera el cupo.
// Todo se guarda en localStorage.
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {ropero,PINTAS,TIENDAS} from './ropero.js'
import {cars,perfilesCarro} from './cars.js'
import {ubicarAuto} from './espacio.js'
import {tr,idioma} from './idioma.js'
import {doble,glifo} from './leyendas.js'

const {sin,cos,hypot,PI}=Math
// portero: dónde se para. garaje: primer cupo sobre la calzada (x, z, rumbo) y
// separación entre cupos, que siguen en fila hacia adelante.
export const CASAS=[
 {id:'niza',nombre:'Apartaestudio en Arboleda de Sotileza',corto:'Apartaestudio de Niza',lugar:'Niza · Calle 128B',precio:120000,cupos:1,interior:'niza',
  nota:'Un ambiente, torre de ladrillo y un cupo de parqueo.',
  portero:{nombre:'Don Aníbal',modelo:2,persona:'vigilante01',x:-4218.25,z:-2918.12},
  garaje:{x:-4205.81,z:-2919.45,a:1.752,paso:6.2}},
 {id:'chico',nombre:'Apartamento en el Chicó',corto:'Apartamento del Chicó',lugar:'Chicó · a dos cuadras del Parque de la 93',precio:450000,cupos:3,
  nota:'Tres alcobas, balcón a la calle y tres cupos.',
  portero:{nombre:'Don Evaristo',modelo:2,persona:'vigilante01',x:6.8,z:-130.5},
  garaje:{x:2.2,z:-110,a:0,paso:6.4}},
 {id:'lagartos',nombre:'Penthouse en Los Lagartos',corto:'Penthouse de Los Lagartos',lugar:'Calle 119 · junto al Club Los Lagartos',precio:1200000,cupos:6,
  nota:'Último piso en edificio de ladrillo, a una cuadra del club, con seis cupos al frente.',
  portero:{nombre:'Don Hipólito',modelo:2,persona:'vigilante01',x:-4410,z:-1368.5},
  garaje:{x:-4401.7,z:-1360.3,a:-1.4244,paso:6.2}},
 {id:'plazuela',nombre:'Apartamento en la Plazuela de las Américas',corto:'Apartamento de la Plazuela',lugar:'Kennedy · Calle 22 Sur',precio:300000,cupos:2,
  nota:'En el conjunto de ladrillo de la II etapa, con dos cupos.',
  portero:{nombre:'Don Wilson',modelo:2,persona:'vigilante01',x:-4634.4,z:10158},
  garaje:{x:-4629.1,z:10156.8,a:2.172,paso:6.4}},
 {id:'punta',nombre:'Apartamento en Punta del Este',corto:'Apartamento de Punta del Este',lugar:'San Cristóbal · Calle 13 Sur',precio:700000,cupos:4,
  nota:'En las torres frente a la montaña, con cuatro cupos.',
  portero:{nombre:'Don Fabio',modelo:2,persona:'vigilante01',x:3115,z:11733.9},
  garaje:{x:3111.3,z:11731.8,a:1.077,paso:6.4}}
]
const CLAVE='bogotown.casas',AZUL=0x4cc9f0,TONO='#4cc9f0',VENTA='#9fb3bd'
const casaDe=id=>CASAS.find(c=>c.id===id)
export function cupo(casa,i){
 const g=casa.garaje
 return {x:g.x+i*g.paso*sin(g.a),z:g.z-i*g.paso*cos(g.a),a:g.a}
}
function leer(){
 let d={}
 try{d=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const propias=(Array.isArray(d.propias)?d.propias:[]).filter(casaDe),garajes={}
 for(const c of CASAS){
  const g=Array.isArray(d.garajes?.[c.id])?d.garajes[c.id]:[]
  garajes[c.id]=Array.from({length:c.cupos},(_,i)=>{
   const r=g[i]
   if(!propias.includes(c.id)||!r||typeof r.sport!=='boolean'||!Number.isInteger(r.perfil))return null
   return {...r,salud:Number.isFinite(r.salud)?Math.max(0,Math.min(100,r.salud)):100,
    color:Number.isInteger(r.color)?r.color:null}
  })
 }
 // Dónde duerme cada vehículo comprado en el concesionario: nombre → casa.
 const vehiculos=Object.fromEntries(Object.entries(d.vehiculos||{}).filter(([,id])=>propias.includes(id)))
 return {propias,ultima:propias.includes(d.ultima)?d.ultima:propias.at(-1)||null,garajes,vehiculos}
}
export function puertaVisita(id){
 const c=casaDe(id)
 return c?.interior?puertaDe(c):null
}
// Al abrir el juego o al caer se vuelve a la última casa propia.
export function llegadaCasa(){
 const c=casaDe(leer().ultima)
 return c?puertaDe(c):null
}
// En la calle, junto a la portería: allí se reaparece y allí se sale del interior.
function puertaDe(c){
 const g=c.garaje
 // Entre la portería y el garaje, mirando a lo largo de la calle
 const dx=g.x-c.portero.x,dz=g.z-c.portero.z,d=hypot(dx,dz),t=Math.min(.6,2.8/d)
 return {x:c.portero.x+dx*t,z:c.portero.z+dz*t,a:g.a,nombre:tr(c.corto)}
}
const nombreAuto=r=>r.sport?tr('Deportivo'):r.taxi?tr('Taxi'):perfilesCarro[r.perfil]?.[0]||tr('Carro')
// Dentro de una frase: 'el apartaestudio de Niza'. En inglés empieza por el barrio y no se baja.
const enFrase=c=>idioma==='en'?tr(c.corto):c.corto[0].toLowerCase()+c.corto.slice(1)

// auto(): último carro que manejó el jugador. curar(n): vida. vestir: lo hace ropero.alCambiar en ropa.js.
// mundo: lo que necesitan los interiores ({T,scene,mats,altura,piso,camera,renderer,jugador,invalidar})
// y puede(), que devuelve por qué no se puede entrar ahora (policía, combate) o nada.
// flota(): los vehículos comprados (concesionario.js). Ocupan cupo igual que los parqueados.
// Edificio de ladrillo al atardecer para la tarjeta de venta (dibujo propio).
const FACHADA='<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#3a2352" d="M0 120V86l40-22 36 20 44-30 40 34V120zM260 120V74l38 18 42-34 60 40v22z"/><path fill="#8c3b2e" d="M140 120V30h120v90z"/><path fill="#6d2a22" d="M134 24h132v9H134z"/><g fill="#ffd98a"><path d="M154 42h20v14h-20zM190 42h20v14h-20zM226 42h20v14h-20zM154 66h20v14h-20zM226 66h20v14h-20zM190 66h20v14h-20z"/></g><path fill="#241433" d="M150 90h44v30h-44z"/><path fill="#e9e3f5" d="M204 92h46v28h-46z"/><path stroke="#9a90b5" stroke-width="2" d="M204 99h46M204 106h46M204 113h46"/></svg>'

export function casas({hud,say,gente,liberar,p,auto,curar,alPagar,parqueo,mundo,flota}){
 const estado=leer()
 const estilo=document.createElement('style')
 estilo.textContent=`#casa{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:84vh;overflow:auto;pointer-events:auto;
  background:#08161cef;border:2px solid ${TONO};border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #casa header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #casa h3{margin:0;font-size:18px;color:#bfeeff}#casa .plata{font-weight:700;color:var(--lime)}
  #casa p{margin:0 0 10px;opacity:.85}
  #casa h4{margin:12px 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  #casa .fila{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #ffffff14}
  #casa .fila small{display:block;opacity:.65;font-size:12px}
  #casa .fila.falta{opacity:.5}
  #casa button{padding:6px 13px;border-radius:16px;background:${TONO};color:#04222e;font-weight:600;min-width:86px}
  #casa button:disabled{background:#ffffff1a;color:#fff9;cursor:default}
  #casa .salir,#casa .suave{background:#ffffff26;color:#fff;min-width:0}
  #casa.lado{left:auto;right:max(14px,env(safe-area-inset-right));transform:translateY(-50%);width:min(430px,94vw)}
  #fundido{position:fixed;inset:0;background:#05080a;opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:30;display:grid;place-items:center;color:#cfe7ef;font:600 15px system-ui;letter-spacing:.04em}
  #casa .fachada{position:relative;height:120px;margin:4px 0 12px;border-radius:16px;overflow:hidden;background:linear-gradient(#2b1d5e,#ff6a5c 78%,#ffc15a)}
  #casa .fachada svg{position:absolute;left:0;bottom:0;width:100%;height:100%}
  #casa .fachada span{position:absolute;left:10px;top:10px;padding:3px 11px;border-radius:999px;background:#fff;color:#1a1030;font-weight:800;font-size:12px}
  #casa .rasgos{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px}#casa .rasgos span{padding:6px 11px;border-radius:999px;background:#ffffff14;font-size:12px}
  #casa .compra{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:16px;background:#ffffff0f;border:1px solid #ffffff1c}
  #casa .compra small{display:block;opacity:.65;font-size:11px;text-transform:uppercase;letter-spacing:.1em}#casa .compra b{font-size:24px}
  #casa .compra button{padding:11px 18px;border-radius:13px;font-weight:800}
  @media(max-width:710px){#casa .fachada{height:84px}#casa .compra b{font-size:18px}#casa{font-size:12px;padding:12px}#casa.lado{left:50%;right:auto;transform:translate(-50%,-50%)}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='casa';caja.hidden=true
 caja.addEventListener('pointerdown',e=>e.stopPropagation())
 caja.addEventListener('click',e=>e.stopPropagation())
 hud.appendChild(caja)
 const fundido=document.createElement('div')
 fundido.id='fundido';document.body.appendChild(fundido)
 // Fundido a negro (1) o de vuelta (0); espera a que termine.
 function fundir(v,texto=''){
  fundido.textContent=texto;fundido.style.opacity=v
  return new Promise(r=>setTimeout(r,v?330:60))
 }

 function guardar(){
  try{localStorage.setItem(CLAVE,JSON.stringify(estado))}catch{}
 }
 const propia=c=>estado.propias.includes(c.id)
 let actual=null
 const porteros=CASAS.map(c=>{
  const q=gente.crear({...c.portero,casa:c,color:AZUL,alHablar(){propia(c)&&c.interior&&mundo?entrar(this):abrir(this)}})
  Object.defineProperty(q,'etiqueta',{get:()=>propia(c)?tr('Entrar a tu casa'):tr('Ver el {casa}',{casa:enFrase(c)})})
  return q
 })
 const panel={get q(){return actual},e:cerrar,raton:true,cerrar(){caja.hidden=true;actual=null}}
 function abrir(q){
  actual=q
  // Entrar a una casa propia la deja como punto de reaparición.
  if(propia(q.casa)&&estado.ultima!==q.casa.id){estado.ultima=q.casa.id;guardar()}
  pintar();caja.hidden=false;gente.abrir(panel);liberar?.()
 }
 function cerrar(){gente.soltar(panel);panel.cerrar()}

 // ---- Interior ----
 // sistema: casaInterior.js, cargado con la primera entrada. dentro: la casa recorrida.
 // modo: panel abierto adentro ('ropero' frente al clóset o 'llaves' junto a la puerta).
 let sistema=null,dentro=null,modo=null,cambiando=false
 // Un viaje puede empezar mientras se descarga el piso o durante el fundido.
 // Solo la transición vigente puede mover al jugador o cambiar la pantalla.
 let turno=0
 function cancelar(){
  cerrarAdentro()
  if(!cambiando)return
  turno++;cambiando=false;fundir(0)
 }
 async function terminar(t){
  if(t!==turno)return
  await fundir(0)
  if(t===turno)cambiando=false
 }
 async function entrar(q,visita=false){
  const c=q.casa,no=mundo.puede?.()
  if(no){say(no);return}
  if(cambiando||dentro||p.seat)return
  const t=++turno
  cambiando=true;cerrar()
  try{
   await fundir(1,tr('Subiendo al {casa}…',{casa:enFrase(c)}))
   if(t!==turno)return
   if(!sistema){
    const {interiorCasa}=await import('./casaInterior.js')
    if(t!==turno)return
    sistema=interiorCasa({...mundo,p})
   }
   const interior=await sistema.cargar(c.interior)
   if(t!==turno||p.seat)return
   const impedimento=mundo.puede?.()
   if(impedimento){say(impedimento);return}
   sistema.entrar(interior)
   dentro=c
   if(!visita&&estado.ultima!==c.id){estado.ultima=c.id;guardar()}
   say(tr(c.corto)+' · '+tr(sistema.adentro.piso)+(propia(c)?'':' · '+tr('Visita')))
  }catch(e){
   if(t!==turno)return
   console.warn('Interior de la casa',e);say(tr('No se pudo abrir el apartamento · usa la portería'))
   if(!visita)abrir(q)
  }finally{await terminar(t)}
 }
 async function salirCasa(){
  if(cambiando||!dentro)return
  const t=++turno,c=dentro,P=puertaDe(c)
  cambiando=true;cerrarAdentro()
  try{
   await fundir(1)
   if(t!==turno||!sistema.adentro)return
   sistema.salir(P.x,P.z,P.a);dentro=null
   say(tr(c.lugar))
  }finally{await terminar(t)}
 }
 async function descansar(){
  if(cambiando||!dentro)return
  const t=++turno
  cambiando=true
  try{
   await fundir(1,tr('Descansando…'));await new Promise(r=>setTimeout(r,520))
   if(t!==turno||!sistema.adentro)return
   curar?.(100);estado.ultima=dentro.id;guardar()
   say(tr('Descansaste · vida al 100 % y partida guardada'))
  }finally{await terminar(t)}
 }
 function abrirAdentro(m){
  modo=m;caja.classList.toggle('lado',m==='ropero')
  if(m==='ropero')sistema.retrato(true)
  pintar();caja.hidden=false;liberar?.()
 }
 function cerrarAdentro(){
  if(!modo)return
  if(modo==='ropero')sistema?.retrato(false)
  modo=null;caja.hidden=true;caja.classList.remove('lado')
 }
 // E adentro: cierra el panel o usa lo que esté al alcance. Siempre se queda con la tecla.
 function usar(){
  if(cambiando)return true
  if(!sistema?.adentro)return false
  if(modo){cerrarAdentro();return true}
  const q=sistema.cercano()
  if(q?.id==='puerta')salirCasa()
  else if(q&&!propia(dentro)&&q.id!=='closet')say(tr('Solo para propietarios · Puedes comprar en portería'))
  else if(q?.id==='cama')descansar()
  else if(q?.id==='closet')abrirAdentro('ropero')
  else if(q?.id==='llaves')abrirAdentro('llaves')
  return true
 }

 // ---- Garaje ----
 // vivos: carro del juego que representa cada registro guardado.
 const vivos=new Map()
 let reloj=0
 // El deportivo no tiene pintura propia: se guarda sin color.
 const guardable=c=>c&&!c.avion&&!c.ride&&!c.tm&&!c.bus&&c.obj&&(c.sport||c.pintura?.color)
 const propioDeLaCalle=c=>cars.includes(c)&&!c.pool
 function registro(c){
  return {placa:c.num,especial:!!c.especial,real:c.real||null,perfil:c.perfilGeometria??-1,familia:c.id,color:c.pintura?.color?c.pintura.color.getHex():null,sport:!!c.sport,taxi:!!c.taxi,salud:Math.round(c.salud??100)}
 }
 const coincide=(c,r)=>!!c.sport===!!r.sport&&!!c.taxi===!!r.taxi&&(r.sport||(r.real?c.real===r.real:c.perfilGeometria===r.perfil))
 // Un carro de la ciudad que haga de el guardado: el mismo modelo si hay, lejos del jugador.
 function prestar(r){
  // Usar una reserva fuera de circulación, con el modelo exacto, incluso
  // cuando no hay un ejemplar en la calle. El deportivo es único.
  if(parqueo&&r.real&&!r.sport&&!r.especial&&perfilesCarro.some(f=>f[6]===r.real)){
   const prestado=parqueo.prestar({modelo:r.real,color:r.color??0x888888,taxi:r.taxi,placa:r.placa||'BOG 106'})
   if(prestado)return prestado
  }
  const libres=cars.filter(c=>c!==cars.at(-1)&&c!==p.seat&&c!==auto?.()&&!c.pool&&!c.garaje&&c.obj&&(c.sport||c.pintura?.color)&&coincide(c,r))
  if(!libres.length)return null
  const lejos=c=>hypot(c.x-p.x,c.z-p.z)
  libres.sort((a,b)=>lejos(b)-lejos(a))
  return libres[0]
 }
 function colocar(c,L,r){
  c.desplazado=false;c.apoyo=0;c.inclinacionVial=undefined;c.contacto=0;c.vuelco=null;c.bahia=false
  if(r){
   c.salud=r.salud??100
   if(r.color!=null&&c.pintura?.color){if(c.repintar)c.repintar(r.color);else c.pintura.color.setHex(r.color)}
  }
  ubicarAuto(c,L.x,L.z,L.a);c.obj.visible=true
 }
 function soltar(casa,i,aviso){
  const r=estado.garajes[casa.id][i]
  if(!r)return
  const c=vivos.get(r)
  if(c?.garaje===r)c.garaje=null
  vivos.delete(r);estado.garajes[casa.id][i]=null;guardar()
  if(aviso)say(aviso)
  if(actual||modo)pintar()
 }
 function revisar(usado=null){
  if(!estado.propias.length)return
  for(const casa of CASAS){
   if(!propia(casa))continue
   const lista=estado.garajes[casa.id],centro=cupo(casa,(casa.cupos-1)/2)
   const d=hypot(p.x-centro.x,p.z-centro.z)
   if(d>280&&!p.seat?.garaje&&!usado?.garaje)continue
   for(let i=0;i<casa.cupos;i++){
    const r=lista[i]
    if(!r)continue
    const L=cupo(casa,i)
    let c=vivos.get(r)
    if(c&&c.garaje!==r){vivos.delete(r);c=null}
    if(c&&(p.seat===c||usado===c)){
     // Lo sacó de la cuadra: el cupo queda libre.
     if(hypot(c.x-L.x,c.z-L.z)>22)soltar(casa,i,tr('Sacaste el {carro} del garaje · el cupo quedó libre',{carro:nombreAuto(r)}))
     else if(usado===c){
      Object.assign(r,registro(c));guardar();colocar(c,L)
     }
     continue
    }
    if(d>160)continue
    const corrido=c?hypot(c.x-L.x,c.z-L.z):0
    // Los carros del tráfico y los parqueados de relleno se reciclan al alejarse:
    // si ya no está en su cupo, lo reemplaza uno de la ciudad.
    if(c&&(!c.obj.visible||c.garaje!==r||(corrido>3&&!propioDeLaCalle(c)))){if(c.garaje===r)c.garaje=null;vivos.delete(r);c=null}
    if(!c){
     c=prestar(r)
     if(!c)continue
     vivos.set(r,c);c.garaje=r;colocar(c,L,r)
    }else if(corrido>1.2&&Math.abs(c.v||0)<.2)colocar(c,L)
   }
   // Guardar el carro del que se acaba de bajar, si quedó en la zona del garaje.
   if(p.seat||!guardable(usado)||usado.garaje)continue
   // Sólo al bajarse. Mantener libre un cupo liberado desde la portería.
   let mejor=-1,distancia=Infinity,cerca=false
   for(let i=0;i<casa.cupos;i++){
    const L=cupo(casa,i),dd=hypot(usado.x-L.x,usado.z-L.z)
    if(dd<9)cerca=true
    if(!lista[i]&&dd<distancia){mejor=i;distancia=dd}
   }
   if(!cerca)continue
   if(mejor<0||libres(casa)<1){say(tr('Garaje lleno: saca un carro o libera un cupo en la portería'));continue}
   const r=registro(usado)
   lista[mejor]=r;vivos.set(r,usado);usado.garaje=r;guardar()
   colocar(usado,cupo(casa,mejor))
   say(tr('{carro} guardado en el garaje · cupo {i} de {n}',{carro:nombreAuto(r),i:mejor+1,n:casa.cupos}))
   if(actual||modo)pintar()
  }
 }

 // ---- Cupos ----
 const comprados=id=>Object.values(estado.vehiculos).filter(v=>v===id).length
 const libres=c=>c.cupos-estado.garajes[c.id].filter(Boolean).length-comprados(c.id)
 // Primero la casa donde se vive; después, cualquiera con espacio.
 const hueco=()=>[casaDe(estado.ultima),...CASAS].find(c=>c&&propia(c)&&libres(c)>0)||null
 function alojar(nombre){
  const c=hueco()
  if(!c)return false
  estado.vehiculos[nombre]=c.id;guardar();return true
 }
 // Los comprados antes de tener garaje se acomodan en cuanto haya dónde.
 function repartir(){
  for(const v of flota?.()?.tuyos()||[])if(!estado.vehiculos[v.nombre]&&!alojar(v.nombre))break
 }
 function quitar(nombre){delete estado.vehiculos[nombre];guardar();repartir()}
 function filasFlota(c){
  repartir()
  const lista=(flota?.()?.tuyos()||[]).filter(v=>estado.vehiculos[v.nombre]===c.id)
  if(!lista.length)return `<p>${tr('Lo que compres en el concesionario se guarda aquí.')}</p>`
  return lista.map(v=>`<div class="fila"><div><b>${v.nombre}</b><small>${tr('Se vende por {plata}',{plata:pesos(v.venta)})}</small></div>
   <button data-sacar="${v.nombre}">${tr('Sacar')}</button><button class="suave" data-vender="${v.nombre}">${tr('Vender')}</button></div>`).join('')
 }

 // ---- Portería ----
 function pintar(){
  if(!actual&&!modo)return
  const c=modo?dentro:actual.casa,plata=arsenal.plata
  const cabeza=`<header><h3>${tr(c.nombre)}</h3><span class="plata">${pesos(plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>`
  if(modo){pintarAdentro(c,estado.garajes[c.id]);return}
  if(!propia(c)){
   caja.innerHTML=`${cabeza}<p>${tr(c.lugar)}. ${tr(c.nota)}</p>
    <div class="oferta"><div class="fachada">${FACHADA}<span>${tr('Se vende')}</span></div>
     <div class="rasgos"><span>🚗 ${c.cupos===1?tr('Garaje: 1 cupo'):tr('Garaje: {n} cupos',{n:c.cupos})}</span><span>👕 ${tr('Ropero')}</span><span>📍 ${tr('Reapareces aquí')}</span></div>
     <div class="compra"><div><small>${tr('Precio')}</small><b>${pesos(c.precio)}</b></div><button data-op="comprar" ${plata<c.precio?'disabled':''}>${plata<c.precio?tr('Te faltan {plata}',{plata:pesos(c.precio-plata)}):tr('Comprar esta casa')}</button></div></div>`
   caja.querySelector('.salir').onclick=cerrar
   caja.querySelector('[data-op=comprar]').onclick=()=>{
    if(propia(c)||!arsenal.pagar(c.precio))return pintar()
    estado.propias.push(c.id);estado.ultima=c.id;guardar();alPagar?.();repartir()
    say(tr('¡{casa} es tuyo! Parquea al frente para guardar el carro.',{casa:tr(c.corto)}));pintar()
   }
   return
  }
  const lista=estado.garajes[c.id]
  const tengo=ropero.propias().length
  caja.innerHTML=`${cabeza}<p>${tr(c.lugar)}. ${tr('Aquí reapareces si te tumban y aquí queda guardado tu avance.')}</p>
   ${c.interior&&mundo?`<div class="fila"><div><b>${tr('Subir al apartamento')}</b><small>${tr('Cama, clóset y llaves del garaje.')}</small></div><span></span><button data-op="entrar">${tr('Entrar')}</button></div>`:''}
   <div class="fila"><div><b>${tr('Descansar')}</b><small>${tr('Recupera toda la vida.')}</small></div><span></span><button data-op="descansar">${tr('Descansar')}</button></div>
   <h4>${tr('Tus vehículos')}</h4>${filasFlota(c)}
   <h4>${tr('Garaje · {i} de {n}',{i:c.cupos-libres(c),n:c.cupos})}</h4>${filasGaraje(c,lista)}
   <h4>${tr('Ropero · {i} de {n} pintas',{i:tengo,n:PINTAS.length})}</h4>${filasRopa()}`
  caja.querySelector('[data-op=descansar]').onclick=()=>{curar?.(100);say(tr('Descansaste · vida al 100 % y partida guardada'))}
  const subir=caja.querySelector('[data-op=entrar]')
  if(subir){const q=actual;subir.onclick=()=>entrar(q)}
  enlazar(c)
 }
 const filasGaraje=(c,lista)=>lista.map((r,i)=>`<div class="fila"><div><b>${tr('Cupo {n}',{n:i+1})}</b><small>${r?tr('{carro} · al {n} %',{carro:nombreAuto(r),n:r.salud??100}):tr('Libre: parquea un carro al frente y bájate')}</small></div><span></span>
   <button class="suave" data-cupo="${i}" ${r?'':'disabled'}>${tr('Liberar')}</button></div>`).join('')
 function filasRopa(){
  return PINTAS.map(q=>{
   const tiene=ropero.tiene(q.id),puesta=ropero.puesta===q.id
   const donde=TIENDAS.find(t=>t.id===q.tienda)
   return `<div class="fila${tiene?'':' falta'}"><div><b>${tr(q.nombre)}</b><small>${tiene?(puesta?tr('La llevas puesta'):q.nota?tr(q.nota):tr('En el ropero')):tr('Se consigue en {tienda} ({lugar}) · {plata}',{tienda:donde.nombre,lugar:donde.lugar,plata:pesos(q.precio)})}</small></div><span></span>
    <button data-pinta="${q.id}" ${!tiene||puesta?'disabled':''}>${puesta?tr('Puesta'):tiene?tr('Ponérmela'):tr('Falta')}</button></div>`
  }).join('')
 }
 // Paneles del interior: el clóset (mismas reglas del ropero) y el tablero de llaves.
 function pintarAdentro(c,lista){
  const cabeza=t=>`<header><h3>${t}</h3><span class="plata">${pesos(arsenal.plata)}</span><button class="salir">${doble(tr('Cerrar (E)'),tr('Cerrar')+' '+glifo('B'))}</button></header>`
  if(modo==='ropero')caja.innerHTML=`${cabeza(tr('Clóset'))}<p>${tr('Lo que compras en las tiendas de ropa queda colgado aquí.')}</p>
   <h4>${tr('Ropero · {i} de {n} pintas',{i:ropero.propias().length,n:PINTAS.length})}</h4>${filasRopa()}`
  else caja.innerHTML=`${cabeza(tr('Llaves del garaje'))}<p>${tr(c.lugar)}. ${tr('Parquea al frente y bájate para guardar un carro.')}</p>
   <h4>${tr('Tus vehículos')}</h4>${filasFlota(c)}
   <h4>${tr('Garaje · {i} de {n}',{i:c.cupos-libres(c),n:c.cupos})}</h4>${filasGaraje(c,lista)}`
  enlazar(c)
 }
 function enlazar(c){
  caja.querySelector('.salir').onclick=()=>modo?cerrarAdentro():cerrar()
  for(const b of caja.querySelectorAll('[data-cupo]'))b.onclick=()=>soltar(c,+b.dataset.cupo,tr('Cupo liberado: el carro queda en la calle'))
  for(const b of caja.querySelectorAll('[data-vender]'))b.onclick=()=>{
   if(flota().vender(b.dataset.vender))quitar(b.dataset.vender)
   pintar()
  }
  for(const b of caja.querySelectorAll('[data-sacar]'))b.onclick=()=>{
   // Sale al primer cupo del frente que no tenga un carro parqueado.
   const i=Math.max(0,estado.garajes[c.id].findIndex(r=>!r))
   if(!flota().sacar(b.dataset.sacar,cupo(c,i)))return say(tr('No puedes sacar el que estás manejando'))
   say(tr('Ya está afuera: {nombre}',{nombre:b.dataset.sacar}));if(modo)cerrarAdentro();else cerrar()
  }
  for(const b of caja.querySelectorAll('[data-pinta]'))b.onclick=()=>{
   const error=ropero.poner(b.dataset.pinta)
   say(error?tr(error):tr('Te cambiaste de ropa'));pintar()
  }
 }
 arsenal.alCambiar(()=>{if(!caja.hidden)pintar()})
 ropero.alCambiar(()=>{if(!caja.hidden)pintar()})

 return {
  estacionar(c){revisar(c)},
  hueco,alojar,quitar,
  cupos(){
   repartir()
   const mias=CASAS.filter(propia)
   return {total:mias.reduce((s,c)=>s+c.cupos,0),usados:mias.reduce((s,c)=>s+c.cupos-libres(c),0)}
  },
  actualizar(dt){
   if(estado.propias.length&&(reloj-=dt)<=0){reloj=.35;revisar()}
   sistema?.actualizar(dt)
   if(dentro&&!sistema.adentro&&!cambiando){dentro=null;cerrarAdentro()}
   // El panel de adentro se cierra al alejarse de lo que lo abrió.
   if(modo&&sistema.cercano()?.id!==(modo==='ropero'?'closet':'llaves'))cerrarAdentro()
  },
  usar,cancelar,
  visitar(id){
   const q=porteros.find(q=>q.casa.id===id&&q.casa.interior)
   if(q&&mundo)return entrar(q,true)
  },
  // Etiqueta del botón de acción adentro (null: nada al alcance).
  etiqueta(){
   if(!sistema?.adentro)return null
   if(modo)return tr('Cerrar')
   const q=sistema.cercano()
   return q&&!propia(dentro)&&(q.id==='cama'||q.id==='llaves')?tr('Solo para propietarios'):q?.etiqueta?tr(q.etiqueta):null
  },
  get adentro(){return !!sistema?.adentro},
  get lugar(){return sistema?.adentro?tr(sistema.adentro.nombre)+' · '+tr(sistema.adentro.piso):''},
  get ocupado(){return !!modo||cambiando},
  get tiene(){return estado.propias.length>0},
  llegada:llegadaCasa,
  mini(map,p,scale){for(const q of porteros)if(propia(q.casa)||Math.hypot(q.x-p.x,q.z-p.z)<600)puntoMini(map,p,q.x,q.z,scale,propia(q.casa)?TONO:VENTA)},
  puntos:()=>porteros.map(q=>({x:q.x,z:q.z,nombre:propia(q.casa)?tr('Tu casa'):tr('Casa en venta'),color:propia(q.casa)?TONO:VENTA})),
  // Para pruebas
  estado:()=>estado,vivos
 }
}
