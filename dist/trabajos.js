// Trabajos repetibles ("camellos"). Con K (o tocando el aviso) estando al
// volante se empieza a trabajar con el vehículo que se tenga:
//  taxi        carreras de taxi: recoger a un pasajero y llevarlo
//  moto o bici domicilios contra el reloj: recoger el pedido y entregarlo
//  ambulancia  recoger a un paciente y llevarlo a urgencias contra el reloj;
//              de vez en cuando, una encomienda, que en Bogotá también se ha visto
//  otro carro  viajes de plataforma (pagan más en un deportivo)
// Los destinos salen al azar alrededor del jugador, en cualquier parte de la
// ciudad: paradas con nombre cuando hay una a buena distancia y, si no, un
// punto de calle. El destino lejano se ajusta a la calzada cuando su sector
// ya está cargado. Los viajes se encadenan y la racha sube la paga.
import {cierre} from './calzadaCerrada.js'
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {calleCercana,bloqueo} from './espacio.js'
import {interiorMapa} from './cobertura.js'
import {tr} from './idioma.js'
import {segun} from './leyendas.js'
import {hospitalPara} from './urgencias.js'

const TIPOS={
 taxi:{nombre:'Taxista',base:3500,metro:13,min:350,max:1300,
  recoger:'Recoge al pasajero',llevar:'Lleva al pasajero',
  sube:['Buenas, ¿me lleva a {d}?','Hágale pues, a {d}, por favor.','Voy para {d}, pero sin afán.','A {d}. ¿Usted sí conoce la ruta?'],
  llega:['Por aquí está bien, gracias.','Listo, vecino. Que le rinda.','Quédese con las vueltas.']},
 domicilio:{nombre:'Domiciliario',base:2500,metro:10,min:260,max:950,reloj:true,
  recoger:'Recoge el pedido',llevar:'Entrega el pedido',
  sube:['Pedido listo: va para {d}. ¡Que llegue caliente!','Sale un corrientazo para {d}.','Dos hamburguesas para {d}. ¡Vuele!'],
  llega:['¡Qué rapidez! Gracias.','Por fin, tenía un hambre…','Gracias, parce.']},
 // desde: a qué distancia espera el paciente; min: lo menos que queda el hospital.
 ambulancia:{nombre:'Conductor de ambulancia',base:6000,metro:14,min:450,desde:[150,420],reloj:true,hospital:true,
  recoger:'Recoge al paciente',llevar:'Lleva al paciente',espera:'¡Por aquí! Gracias por venir.',
  sinClientes:'No hay emergencias por aquí. Prueba en otra calle.',abandono:'Otra ambulancia recogió al paciente',
  tarde:'llegó tarde: media paga',rapido:'bono por rapidez',
  sube:['Paciente a bordo. Vamos para {d}.','Está estable, pero no hay tiempo que perder: {d}.','Avisé a urgencias: nos esperan en {d}.'],
  llega:['Ya lo están atendiendo. Gracias.','Paciente entregado en urgencias.','Quedó en buenas manos.']},
 app:{nombre:'Conductor de plataforma',base:3000,metro:11,min:350,max:1300,
  recoger:'Recoge al usuario',llevar:'Lleva al usuario',
  sube:['¿Viaje para {d}? Hágale.','Buenas. Voy para {d}.','A {d}, y si puede sin tanto hueco.'],
  llega:['Gracias, le pongo cinco estrellas.','Aquí me quedo, gracias.','Listo, buen viaje.']}
}
// Encargo ocasional de la ambulancia: sin reloj, pero los golpes se descuentan.
const ICONOS={taxi:'🚕',domicilio:'🛵',ambulancia:'🚑',app:'🚗'}
const ENCOMIENDA={nombre:'Conductor de ambulancia',base:8000,metro:12,min:450,max:1300,desde:[150,420],
 recoger:'Recoge la encomienda',llevar:'Entrega la encomienda',espera:'¡Acá, acá! Es un paquetico no más.',
 sinClientes:TIPOS.ambulancia.sinClientes,abandono:'Se quedaron con la encomienda',
 sube:['Es un paquetico para {d}. Usted que va sin trancón…','Va para {d}. Si preguntan, es material médico.','Me hace el cruce hasta {d}, ¿sí? Es delicado.'],
 llega:['¡Llegó en ambulancia! Qué servicio.','Uy, pensé que le había pasado algo a alguien.','Gracias, y aquí no ha pasado nada.']}
const PERSONAS=['mujer05','hombre12','oficina05','mujer11']
const CLAVE='bogotown.trabajos',AZUL=0x35d0ff,COLOR='#35d0ff'
const RADIO=10,QUIETO=1.3
const azar=l=>l[Math.floor(Math.random()*l.length)]

export function trabajos({T,scene,p,altura,say,hud,gente,paradas=[],ocupado=()=>false,buscado=()=>0}){
 let registro={}
 try{registro=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const totales={viajes:registro.viajes|0,ganado:registro.ganado||0,racha:registro.racha|0}
 // t: tipo; fase: 'recoger' | 'llevar' | 'pausa'
 let t=null,fase='',origen=null,destino=null,racha=0,turno={viajes:0,ganado:0},reloj=0,limite=0,golpes=0,fuera=0,pausa=0,ajuste=0,carro=null,recorrido=0,encomienda=false
 const oficio=()=>encomienda?ENCOMIENDA:TIPOS[t]
 const api={sucio:false}

 const tactil=!!globalThis.matchMedia?.('(pointer:coarse)').matches
 const estilo=document.createElement('style')
 estilo.textContent=`#trabajo{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 96px);width:min(280px,60vw);pointer-events:auto;
  background:#06191fd9;border:1px solid #35d0ff66;border-radius:16px;padding:12px 15px;text-align:left;box-shadow:0 3px 13px #0005;font-size:14px;line-height:1.35}
  #trabajo b{display:block;font-size:15px;color:#7fe2ff}#trabajo .obj{margin-top:4px}
  #trabajo .meta{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-size:12px;opacity:.85}
  #trabajo .tiempo.apurado{color:#ff7a6b;font-weight:700}
  #trabajo:not(.activo){display:flex;align-items:center;gap:11px;width:auto;max-width:min(360px,calc(100vw - 30px));padding:8px 8px 8px 10px;border-radius:999px;border-color:#ffffff24;background:#0f0b2ae6}
  #trabajo .ico{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:50%;background:#ffffff14;font-size:20px}
  #trabajo:not(.activo) .txt{min-width:0}#trabajo:not(.activo) b{font-size:14px;color:#fff}
  #trabajo small{display:block;font-size:11px;opacity:.7;line-height:1.25}
  #trabajo .cta{display:flex;align-items:center;gap:6px;flex:none;padding:8px 14px;border-radius:999px;background:linear-gradient(135deg,#ff8a3d,#ff3d81);color:#fff;font-weight:800;font-size:13px}
  #trabajo .cta kbd{padding:1px 6px;border-radius:5px;background:#fff;color:#1a1030;font:inherit;font-size:11px}
  #trabajo[hidden]{display:none}
  #hud:has(#estrellas:not([hidden])) #trabajo{top:calc(var(--top) + 122px)}
  #hud:has(#trabajo:not([hidden])) #mision{display:none}
  @media(pointer:coarse),(max-width:730px){
   #trabajo{right:var(--mx);top:calc(var(--top) + 132px);max-width:calc(100vw - 166px);width:min(250px,calc(100vw - 166px));font-size:12px;padding:8px 10px}
   #trabajo b{font-size:13px}
   #trabajo:not(.activo){padding:6px}#trabajo:not(.activo) small{display:none}#trabajo .ico{width:30px;height:30px;font-size:16px}
   #hud:has(#estrellas:not([hidden])) #trabajo{top:calc(var(--top) + 156px)}
   #hud:has(#enLinea:not([hidden])) #trabajo,#hud:has(#lectura:not([hidden])) #trabajo{display:none}}
  @media(pointer:coarse) and (max-height:480px){#trabajo{top:calc(var(--top) + 96px)}#hud:has(#estrellas:not([hidden])) #trabajo{top:calc(var(--top) + 113px)}}`
 document.head.appendChild(estilo)
 const panel=document.createElement('button')
 panel.id='trabajo';panel.hidden=true;panel.title=tr('Trabajo')
 panel.onclick=e=>{e.stopPropagation();alternar()}
 hud.appendChild(panel)

 // Una persona de cuatro, que se mueve de recogida en entrega.
 const clientes=PERSONAS.map(persona=>gente.crear({nombre:'Cliente',modelo:1,persona,x:0,z:0,color:AZUL,ver:false,
  etiqueta:tr('Saludar'),activo(){return this.ver},alHablar(){say(tr(oficio()?.espera||'Estoy esperando a que llegue mi viaje.'))}}))
 let cliente=null
 function parar(q,x,z){
  q.x=x;q.z=z;q.g.position.set(x,altura(x,z),z)
  q.piso=null;q.intentos=0;q.espera=0;q.orientado=false;q.ver=true
 }
 function ocultar(){for(const q of clientes)q.ver=false}

 const marca=new T.Group()
 const columna=new T.Mesh(new T.CylinderGeometry(2,2,60,24,1,true),
  new T.MeshBasicMaterial({color:AZUL,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,fog:false}))
 columna.position.y=30
 const aro=new T.Mesh(new T.TorusGeometry(RADIO*.6,.32,8,48),new T.MeshBasicMaterial({color:AZUL,fog:false}))
 aro.rotation.x=-Math.PI/2;aro.position.y=.4
 marca.add(columna,aro);marca.visible=false;scene.add(marca)

 const tipoDe=c=>c.ride?'domicilio':c.taxi?'taxi':c.real==='ambulancia'?'ambulancia':'app'
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(totales))}catch{}}

 // Punto de calzada libre entre rmin y rmax metros de (cx, cz).
 function puntoVia(cx,cz,rmin,rmax,intentos=60){
  for(let i=0;i<intentos;i++){
   const r=rmin+Math.random()*(rmax-rmin),g=Math.random()*Math.PI*2
   const x=cx+Math.sin(g)*r,z=cz-Math.cos(g)*r
   if(!interiorMapa(x,z,12)||cierre.dentro?.(x,z))continue
   const [d,nombre,a]=calleCercana(x,z)
   // d es la distancia al borde de la vía: negativa dentro de la calzada
   if(!(d<-1.6)||!Number.isFinite(a)||bloqueo(x,z,1.2,null,false))continue
   return {x,z,a,nombre:typeof nombre==='string'&&nombre!=='Bogotá'?nombre:''}
  }
  return null
 }
 // Andén junto a un punto de calzada, para que espere la persona.
 function anden(v){
  const ux=Math.cos(v.a),uz=Math.sin(v.a)
  for(let k=2;k<=14;k+=.5)for(const s of [1,-1]){
   const x=v.x+ux*s*k,z=v.z+uz*s*k
   if(calleCercana(x,z)[0]>.7&&!bloqueo(x,z,.35,null,true))return {x,z}
  }
  return null
 }
 // Destino: una parada con nombre a buena distancia o un rumbo al azar.
 function elegirDestino(desde,cfg){
  if(cfg.hospital){
   const [nombre,x,z]=hospitalPara(desde.x,desde.z,cfg.min)
   return {x,z,x0:x,z0:z,nombre,propio:true,fijo:true,intentos:0}
  }
  const lejos=paradas.map(([nombre,,x,z])=>({nombre,x,z,d:Math.hypot(x-desde.x,z-desde.z)}))
   .filter(q=>q.d>=cfg.min&&q.d<=cfg.max*1.25&&interiorMapa(q.x,q.z,12))
  if(lejos.length&&Math.random()<.6){
   const q=azar(lejos)
   return {x:q.x,z:q.z,x0:q.x,z0:q.z,nombre:q.nombre,propio:true,fijo:false,intentos:0}
  }
  for(let i=0;i<40;i++){
   const r=cfg.min+Math.random()*(cfg.max-cfg.min),g=Math.random()*Math.PI*2
   const x=desde.x+Math.sin(g)*r,z=desde.z-Math.cos(g)*r
   if(interiorMapa(x,z,60))return {x,z,x0:x,z0:z,nombre:'',fijo:false,intentos:0}
  }
  return null
 }
 // Llevar el destino a la calzada cuando su sector ya tiene calles.
 function ajustar(d){
  // Una parada puede quedar en una plaza: ampliar la búsqueda de calzada.
  const v=puntoVia(d.x0,d.z0,0,Math.min(220,(d.propio?45:75)+d.intentos*14),24)
  d.intentos++
  if(!v)return false
  d.x=v.x;d.z=v.z;d.a=v.a;d.fijo=true
  if(!d.propio&&v.nombre)d.nombre=v.nombre
  return true
 }
 const nombreDe=d=>d.nombre?(d.propio?d.nombre:tr('la {via}',{via:d.nombre.replace(/^la\s+/i,'')})):tr('el punto del mapa')

 function colocar(d){
  marca.visible=!!d
  if(d)marca.position.set(d.x,altura(d.x,d.z),d.z)
  api.sucio=true
 }
 function nuevoViaje(){
  // El primer viaje del turno siempre es un paciente.
  encomienda=t==='ambulancia'&&turno.viajes>0&&Math.random()<.35
  const cfg=oficio()
  const sinClientes=cfg.sinClientes||'No hay clientes por aquí. Prueba en otra calle.'
  origen=puntoVia(p.x,p.z,...(cfg.desde||[70,280]))
  if(!origen)return terminar(tr(sinClientes))
  destino=elegirDestino(origen,cfg)
  if(!destino)return terminar(tr(sinClientes))
  if(!destino.fijo)ajustar(destino)
  fase='recoger';golpes=0;ajuste=0
  cliente=azar(clientes);ocultar()
  const a=anden(origen)
  if(a)parar(cliente,a.x,a.z)
  colocar(origen)
  say(tr('{oficio} · {tarea} a {n} m',{oficio:tr(cfg.nombre),tarea:tr(cfg.recoger),n:Math.round(Math.hypot(origen.x-p.x,origen.z-p.z))}))
 }
 function recoger(){
  const cfg=oficio()
  fase='llevar';reloj=0;recorrido=Math.hypot(destino.x-origen.x,destino.z-origen.z)
  // Domicilios: el tiempo sale de la distancia y de lo que corre el vehículo.
  limite=cfg.reloj?24+recorrido/(carro.tipo==='moto'||t==='ambulancia'?7.5:4.2):0
  ocultar();colocar(destino)
  say(tr(azar(cfg.sube),{d:nombreDe(destino)}))
 }
 function entregar(){
  const cfg=oficio()
  let pago=cfg.base+cfg.metro*recorrido,nota=''
  if(t==='app'&&carro.sport){pago*=1.5;nota=' · '+tr('viaje de lujo')}
  if(cfg.reloj){
   if(reloj>limite){pago*=.5;nota=' · '+tr(cfg.tarde||'llegó frío: media paga')}
   else if(reloj<limite*.7){pago+=3000;nota=' · '+tr(cfg.rapido||'propina por rápido')}
  }else{
   if(golpes){pago*=Math.max(.4,1-.15*golpes);nota=' · '+tr('menos por los golpes')}
   else if(reloj<12+recorrido/9){pago*=1.2;nota=' · '+tr('propina')}
  }
  racha++
  const bono=Math.min(.5,.1*(racha-1))
  pago=Math.round(pago*(1+bono)/100)*100
  arsenal.sumar(pago)
  turno.viajes++;turno.ganado+=pago
  totales.viajes++;totales.ganado+=pago;totales.racha=Math.max(totales.racha,racha);guardar()
  // El paciente entra a urgencias; no se queda en el andén.
  const a=!cfg.hospital&&destino.fijo&&anden(destino)
  if(a&&cliente)parar(cliente,a.x,a.z)
  say('+'+pesos(pago)+nota+(bono?' · '+tr('racha ×{n}',{n:racha}):'')+' · '+tr(azar(cfg.llega)))
  fase='pausa';pausa=2.6;colocar(null)
 }
 function empezar(){
  if(!p.seat||p.seat.avion)return say(segun(tr('Súbete a un taxi, una moto o un carro para trabajar (K).'),tr('Súbete a un taxi, una moto o un carro para trabajar (Cruceta ↓).')))
  if(p.seat.salud===0)return say(tr('Este carro está averiado. Busca otro.'))
  if(ocupado())return say(tr('Termina primero la misión.'))
  if(buscado())return say(tr('Con la policía detrás nadie se te sube.'))
  t=tipoDe(p.seat);carro=p.seat;racha=0;fuera=0;turno={viajes:0,ganado:0}
  nuevoViaje();pintar()
 }
 function terminar(motivo){
  const plata=pesos(turno.ganado)
  const hecho=!turno.viajes?'':' · '+(turno.viajes===1?tr('Turno: 1 viaje, {plata}',{plata}):tr('Turno: {n} viajes, {plata}',{n:turno.viajes,plata}))
  t=null;encomienda=false;fase='';origen=destino=carro=null;ocultar();colocar(null)
  say((motivo||tr('Terminaste tu turno'))+hecho);pintar()
 }
 function alternar(){if(t)terminar();else empezar()}

 let ultimo=''
 function pintar(dist){
  let html,ver=true
  if(!t){
   // Aviso para empezar: al volante, sin misión y casi quieto.
   ver=!!p.seat&&!p.seat.avion&&!ocupado()&&!buscado()&&Math.abs(p.v)<3
   const tipo=ver?tipoDe(p.seat):''
   html=ver?`<span class="ico">${ICONOS[tipo]||'💼'}</span><span class="txt"><b>${tr(TIPOS[tipo].nombre)}</b><small>${tr('Gana plata con este vehículo')}${tipo==='ambulancia'&&!tactil?' · '+tr('B: sirena'):''}</small></span><span class="cta">${segun(tactil?tr('Empezar'):'<kbd>K</kbd> '+tr('Empezar'),tr('Cruceta ↓'))}</span>`:''
  }else{
   const cfg=oficio(),llevar=fase==='llevar'
   const resta=llevar&&limite?Math.ceil(limite-reloj):null
   const tiempo=resta===null?'':`<span class="tiempo${resta<=12?' apurado':''}">⏱ ${resta<0?tr('tarde'):Math.floor(resta/60)+':'+String(resta%60).padStart(2,'0')}</span>`
   const obj=fase==='pausa'?tr('Buscando el siguiente viaje…'):fuera>0?tr('Vuelve al vehículo ({n} s)',{n:Math.ceil(15-fuera)}):
    llevar?tr('{tarea} a {d}',{tarea:tr(cfg.llevar),d:nombreDe(destino)}):tr(cfg.recoger)
   html=`<b>${tr(cfg.nombre)}${racha?' · '+tr('racha {n}',{n:racha}):''}</b><div class="obj">${obj}</div><div class="meta"><span>${dist!=null?Math.round(dist)+' m':''}</span>${tiempo}<span>${pesos(turno.ganado)}</span></div>`
  }
  if(panel.hidden===ver)panel.hidden=!ver
  if(html!==ultimo){panel.classList.toggle('activo',!!t);panel.innerHTML=html;ultimo=html}
 }

 api.actualizar=(dt,now)=>{
  if(!t){pintar();return}
  if(buscado())return terminar(tr('¡Con la policía encima se acabó el turno!'))
  if(ocupado())return terminar(tr('Dejaste el turno por la misión'))
  if(p.seat!==carro){
   // Otro vehículo del mismo oficio sirve; si no, hay 15 s para volver.
   if(p.seat&&tipoDe(p.seat)===t&&fase!=='llevar'){carro=p.seat;fuera=0}
   else{fuera+=dt;if(fuera>15)return terminar(fase==='llevar'?tr(oficio().abandono||'Dejaste botado al cliente'):tr('Dejaste el vehículo'))}
  }else fuera=0
  if(carro.salud===0)return terminar(tr('Se te varó el vehículo'))
  const k=1+.12*Math.sin(now/260)
  aro.scale.set(k,k,k);columna.material.opacity=.2+.1*Math.sin(now/400)
  if(fase==='pausa'){
   pausa-=dt
   if(pausa<=0)nuevoViaje()
   if(t)pintar()
   return
  }
  const meta=fase==='recoger'?origen:destino
  let dist=Math.hypot(meta.x-p.x,meta.z-p.z)
  if(fase==='llevar'){
   reloj+=dt
   // El destino lejano se termina de ubicar al acercarse.
   if(!destino.fijo&&dist<420&&(ajuste-=dt)<=0){
    ajuste=.7
    if(ajustar(destino)){
     colocar(destino)
     dist=Math.hypot(destino.x-p.x,destino.z-p.z)
    }
    else if(dist<70&&destino.intentos>8)destino.fijo=destino.amplio=true
   }
  }
  const quieto=Math.abs(p.v)<QUIETO&&p.seat===carro
  if(quieto&&meta.fijo!==false&&dist<(meta.amplio?32:RADIO)){
   if(fase==='recoger')recoger();else entregar()
  }
  pintar(dist)
 }
 api.choque=v=>{if(t&&fase==='llevar'&&v>4){golpes++;if(t!=='domicilio'&&golpes<4)say(tr('¡Uy, con cuidado!'))}}
 api.fallar=()=>{if(t)terminar(tr('Se acabó el turno'))}
 api.alternar=alternar
 // A dónde hay que ir ahora: a recoger o a entregar.
 Object.defineProperty(api,'meta',{get:()=>!t||fase==='pausa'?null:fase==='recoger'?origen:destino})
 Object.defineProperty(api,'activo',{get:()=>!!t})
 api.mini=(map,scale)=>{
  api.sucio=!!t
  if(!t||fase==='pausa')return
  const d=fase==='recoger'?origen:destino
  puntoMini(map,p,d.x,d.z,scale,COLOR)
 }
 api.puntos=()=>{
  if(!t||fase==='pausa')return []
  const d=fase==='recoger'?origen:destino
  return [{x:d.x,z:d.z,nombre:fase==='recoger'?tr('Recogida'):tr('Destino'),color:COLOR}]
 }
 api.totales=totales
 // Para pruebas: en qué va el turno.
 api.estado=()=>({tipo:t,encomienda,fase,origen,destino,racha,turno,limite,reloj,cliente:cliente?.ver?[cliente.x,cliente.z]:null})
 globalThis.__camello=api
 return api
}
