// Encargos con personajes. Cada uno lo da un personaje parado en la ciudad, marcado con
// un rombo sobre la cabeza y un punto morado en el minimapa.
// Se habla con E (o el botón de acción) estando a pie y cerca.
// Las coordenadas son las del juego (metros; x hacia la 15, z hacia la 93B).
//
// Tipos de paso:
//  ir       llegar a un lugar (aPie, limite en segundos, radio)
//  carro    subirse a cualquier carro
//  varios   pasar por varios lugares en cualquier orden
//  seguir   seguir a un carro del tráfico sin perderlo ni pegarse
// Opciones: limite (total), sinChoques y domicilio (paga según el carro).
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {traffic} from './cars.js'
import {tr,habla} from './idioma.js'
import {doble,glifo,segun} from './leyendas.js'

const LUGARES={
 parque93:{x:393,z:-139.2,nombre:'Parque de la 93'},
 virrey:{x:94.9,z:432.1,nombre:'Parque El Virrey'},
 torre90:{x:-112,z:289,nombre:'Torre de la 90'},
 calle100:{x:1001.41,z:-999.5,nombre:'Calle 100'},
 unilago:{x:96.39,z:1536.3,nombre:'Unilago'},
 terrazas:{x:511.96,z:-181.44,nombre:'las terrazas de la 93'},
 alameda:{x:744.4,z:-116.6,nombre:'la alameda'},
 museo:{x:944,z:-45,nombre:'el Museo del Chicó'},
 oficina93:{x:389.27,z:-140.2,nombre:'la oficina del jefe'},
 sigma:{x:-272,z:-552,nombre:'el edificio Sigma'}
}
const ir=(lugar,extra={})=>({tipo:'ir',lugar,...extra})
const carro=()=>({tipo:'carro'})
// modelo: 0 casual hombre, 1 casual mujer, 2 ejecutivo, 3 ejecutiva. persona: archivo
// de una persona realista (calle/*.bin); sin ella sale una de la clase `modelo`.
const MISIONES=[
 {id:'paseo',titulo:'Primer paseo',pago:5000,
  personaje:{nombre:'Don Hernando',modelo:0,persona:'hombre03',x:-8.9,z:-164.5},
  frase:'¡Quiubo, mijo! ¿Me hace un favor? Camine hasta el Parque de la 93 y me cuenta si ya pusieron el árbol de Navidad.',
  pasos:[ir('parque93',{aPie:true,texto:'Llega a pie al Parque de la 93'})]},
 {id:'reloj',titulo:'Contra el reloj',pago:15000,
  personaje:{nombre:'Valentina',modelo:1,persona:'mujer05',x:395,z:-148.45},
  frase:'¡Voy tardísimo para una cita en el Virrey! Consiga carro y lléveme ese recado en menos de 75 segundos.',
  pasos:[carro(),ir('virrey',{limite:75,texto:'Llega al Parque El Virrey'})]},
 {id:'almuerzo',titulo:'Domicilio: almuerzo',pago:12000,domicilio:true,
  personaje:{nombre:'Doña Gloria',modelo:1,persona:'mujer09',x:511.96,z:-181.44},
  frase:'Tengo un ajiaco que tiene que llegar calientico a la Torre de la 90. Tiene 2 minutos, y no me lo vaya a voltear.',
  pasos:[carro(),ir('torre90',{limite:120,texto:'Entrega el ajiaco en la Torre de la 90'})]},
 {id:'urgente',titulo:'Domicilio: urgente',pago:25000,domicilio:true,
  personaje:{nombre:'Doctor Ramírez',modelo:2,persona:'oficina06',x:-16,z:-234},
  frase:'Estos documentos tienen que estar firmados en la Calle 100 ya mismo. Le pago bien si llegan sin un rayón.',
  pasos:[carro(),ir('calle100',{limite:110,texto:'Entrega los documentos en la Calle 100'})]},
 {id:'norte',titulo:'Vuelta al norte',pago:30000,
  personaje:{nombre:'Catalina',modelo:3,persona:'oficinaf04',x:412,z:1100},
  frase:'Dicen que nadie va del Andino a Unilago en menos de 70 segundos. ¿Se le mide?',
  pasos:[carro(),ir('unilago',{limite:70,texto:'Llega a Unilago'})]},
 {id:'tinto',titulo:'El tinto del jefe',pago:14000,sinChoques:true,
  personaje:{nombre:'Andrés',modelo:2,persona:'oficina05',x:-30,z:-234.47},
  frase:'Mi jefe está en la 93 y si no le llega el tinto caliente me echa. Tiene 75 segundos. Y ojo: un solo totazo y se riega.',
  pasos:[ir('oficina93',{limite:75,texto:'Lleva el tinto a la oficina de la 93 sin chocar'})]},
 {id:'abuela',titulo:'Taxi para la abuela',pago:22000,domicilio:true,
  personaje:{nombre:'Doña Inés',modelo:3,persona:'mujer14',x:90.6,z:1530},
  frase:'Mijito, ¿me lleva a misa en la Calle 100? Pero despacito, que yo no estoy pa’ esos sustos. Le pago según cómo llegue el carro.',
  pasos:[carro(),ir('calle100',{limite:220,texto:'Lleva a Doña Inés a la Calle 100 (maneja suave)'})]},
 {id:'piques',titulo:'Piques en la 93',pago:28000,limite:100,
  personaje:{nombre:'El Flaco',modelo:0,persona:'hombre17',x:58,z:-236.57},
  frase:'¿Usted sí maneja o qué? Pase por el parque, las terrazas, la alameda y el museo en menos de 100 segundos y le pago.',
  pasos:[carro(),ir('parque93',{texto:'Anillo 1: Parque de la 93'}),ir('terrazas',{texto:'Anillo 2: las terrazas'}),
   ir('alameda',{texto:'Anillo 3: la alameda'}),ir('museo',{texto:'Meta: el Museo del Chicó'})]},
 {id:'mensajero',titulo:'Mensajero',pago:26000,limite:170,
  personaje:{nombre:'Lucho',modelo:0,persona:'repartidor01',x:87.9,z:-205.88},
  frase:'Se me enfermó el otro mensajero. Tengo tres paquetes: Virrey, Torre de la 90 y el Sigma. En el orden que quiera, pero en menos de 3 minutos.',
  pasos:[{tipo:'varios',lugares:['virrey','torre90','sigma'],texto:'Entrega los 3 paquetes'}]},
 {id:'vigilancia',titulo:'Vigilancia',pago:24000,
  personaje:{nombre:'Detective Rojas',modelo:2,persona:'hombre07',x:-76,z:-223.53},
  frase:'Necesito que siga a un carro sin que lo pille. Ni muy cerca ni muy lejos. Un minuto, y me cuenta para dónde va.',
  pasos:[carro(),{tipo:'seguir',duracion:60,texto:'Sigue al carro marcado sin acercarte mucho'}]}
]
// Segundos que dura la oferta de repetir una misión perdida.
const REPETIR=90
const RADIO=14,CLAVE='bogotown.misiones',EMBUDO='bogotown.embudo'
// Un color por significado, igual en la calle y en los mapas: morado quien da un encargo,
// turquesa a dónde ir ahora y rojo a quién seguir.
// (En los mapas el destino viaja como '#ffdb61' y cartografia.colorMapa lo pinta turquesa.)
const MORADO=0xb05cff,DESTINO=0x64f5e0

export function misiones({T,scene,p,altura,say,hud,gente:personas,alCompletar,alReintentar}){
 let guardado={}
 try{guardado=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 let hechas=new Set((Array.isArray(guardado.hechas)?guardado.hechas:[]).filter(id=>MISIONES.some(m=>m.id===id)))
 if(hechas.size>=MISIONES.length)hechas.clear()
 // perdida: la última que se falló sin querer. Se ofrece repetirla sin ir a buscar a quien la dio.
 let perdida=null,quedan=0
 let actual=null,paso=0,reloj=0,total=0,aviso=false,charla=null,pendientes=null,seguido=null,lejos=0
 // Cuántas veces se empezó, se terminó y se dejó cada misión en este navegador (para pruebas con gente).
 let embudo={}
 try{embudo=JSON.parse(localStorage.getItem(EMBUDO))||{}}catch{}
 function anotar(id,campo){
  const e=embudo[id]||(embudo[id]={inicios:0,logros:0,fallos:0})
  e[campo]++
  try{localStorage.setItem(EMBUDO,JSON.stringify(embudo))}catch{}
 }
 const api={sucio:true},tactil=!!globalThis.matchMedia?.('(pointer:coarse)').matches

 // ---- Interfaz: panel de misión y cuadro de diálogo ----
 const estilo=document.createElement('style')
 estilo.textContent=`#mision{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 96px);width:min(280px,60vw);
  background:#0b1518d9;border-radius:16px;padding:12px 15px;text-align:left;box-shadow:0 3px 13px #0005;font-size:14px;line-height:1.35}
  #mision b{display:block;font-size:15px;color:var(--lime)}#mision .obj{margin-top:4px}
  #mision .meta{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-size:12px;opacity:.85}
  #mision .tiempo.apurado{color:#ff7a6b;font-weight:700}#mision.activa .obj:before{content:'◆ ';color:#64f5e0}#mision .morado{color:#c99bff}
  #charla{left:50%;bottom:calc(var(--bot) + 90px);transform:translateX(-50%);width:min(520px,88vw);pointer-events:auto;
  background:#120c1ce8;border:2px solid #b05cff;border-radius:18px;padding:15px 18px;box-shadow:0 6px 24px #0008;font-size:15px;line-height:1.45}
  #charla b{color:#d3adff;font-size:16px}#charla p{margin:6px 0 12px}#charla p [lang=es]{font-size:.88em;opacity:.68}#charla .subtitulo{font-style:normal}#charla .pago{font-size:13px;opacity:.85}
  #charla .botones{display:flex;gap:10px;justify-content:flex-end;align-items:center}
  #charla button{padding:8px 16px;border-radius:20px;background:#ffffff1f;font-weight:600}#charla button.si{background:#b05cff;color:#fff}
  @media(pointer:coarse),(max-width:730px){
   #mision{right:var(--mx);top:calc(var(--top) + 132px);width:min(250px,calc(100vw - 166px));font-size:12px;padding:8px 10px}
   #mision b{font-size:13px}
   #mision:not(.activa) .obj,#mision:not(.activa) .meta{display:none}
   #mision:not(.activa){width:auto}
   #mision:not(.activa):not(.repetir) b:before{content:'● ';color:#c99bff}
   #hud:has(#enLinea:not([hidden])) #mision,#hud:has(#lectura:not([hidden])) #mision{display:none}
   #charla{box-sizing:border-box;max-height:55dvh;overflow:auto;touch-action:pan-y}
   #charla .botones{flex-wrap:wrap}
   #charla{font-size:13px;bottom:calc(var(--bot) + 150px)}}
  @media(pointer:coarse) and (max-height:480px){#mision{top:calc(var(--top) + 96px)}}`
 document.head.appendChild(estilo)
 const panel=document.createElement('button')
 panel.id='mision';panel.title=tr('Misión actual')
 panel.onclick=e=>{e.stopPropagation();if(actual)cancelar();else if(perdida)alReintentar?.();else say(tr('Busca los puntos morados del mapa y habla con la persona.'))}
 hud.appendChild(panel)
 const cuadro=document.createElement('div')
 cuadro.id='charla';cuadro.hidden=true
 hud.appendChild(cuadro)

 // ---- Disponibilidad ----
 const libre=m=>!actual&&!hechas.has(m.id)
 const gente=MISIONES.map(m=>personas.crear({...m.personaje,color:MORADO,m,
  activo:()=>libre(m),alHablar(){abrirCharla(this.m)}}))
 function disponible(q){return libre(q.m)}

 // ---- Marcadores ----
 function marcador(){
  const g=new T.Group()
  const columna=new T.Mesh(new T.CylinderGeometry(2.2,2.2,60,24,1,true),
   new T.MeshBasicMaterial({color:DESTINO,transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide,fog:false}))
  columna.position.y=30
  const aro=new T.Mesh(new T.TorusGeometry(RADIO*.55,.35,8,48),new T.MeshBasicMaterial({color:DESTINO,fog:false}))
  aro.rotation.x=-Math.PI/2;aro.position.y=.4
  g.add(columna,aro);g.visible=false;g.userData={columna,aro}
  scene.add(g)
  return g
 }
 const metas=[marcador(),marcador(),marcador()]
 const flecha=new T.Mesh(new T.ConeGeometry(.7,1.4,4),new T.MeshBasicMaterial({color:0xff4d3d,fog:false}))
 flecha.rotation.x=Math.PI;flecha.visible=false;scene.add(flecha)

 function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({hechas:[...hechas]}))}catch{}}
 const lugar=k=>typeof k==='string'?LUGARES[k]:k
 // Lugares activos del paso (para marcadores, minimapa y mapa grande)
 function destinos(){
  const s=actual?.pasos[paso]
  if(!s)return []
  if(s.tipo==='ir')return [lugar(s.lugar)]
  if(s.tipo==='varios')return [...pendientes].map(lugar)
  return []
 }
 function colocarMetas(){
  const lista=destinos()
  metas.forEach((g,i)=>{const d=lista[i];g.visible=!!d;if(d){g.position.set(d.x,altura(d.x,d.z),d.z)}})
  api.sucio=true
 }
 function texto(s){
  if(s.tipo==='carro')return segun(tr('Consigue un carro (E junto a uno)'),tr('Consigue un carro (Y junto a uno)'))
  if(s.tipo==='varios')return tr('{texto} · faltan {n}',{texto:tr(s.texto)||tr('Pasa por todos los puntos'),n:pendientes.size})
  return tr(s.texto)||tr('Llega a {lugar}',{lugar:tr(lugar(s.lugar).nombre)})
 }

 // ---- Diálogos ----
 function abrirCharla(m){
  charla=gente[MISIONES.indexOf(m)]
  cuadro.innerHTML=`<b>${m.personaje.nombre}</b><p>${habla(m.frase)}</p><div class="botones"><span class="pago">${tr(m.titulo)} · ${tr('paga {plata}',{plata:pesos(m.pago)})}</span><button class="no">${tr('Ahora no')} ${glifo('B')}</button><button class="si">${doble(tr('Acepto (E)'),tr('Acepto')+' '+glifo('A'))}</button></div>`
  cuadro.hidden=false
  cuadro.querySelector('.si').onclick=e=>{e.stopPropagation();aceptar()}
  cuadro.querySelector('.no').onclick=e=>{e.stopPropagation();cerrarCharla()}
  personas.abrir(dialogo)
 }
 const dialogo={get q(){return charla},e(){aceptar()},cerrar(){charla=null;cuadro.hidden=true}}
 function cerrarCharla(){personas.soltar(dialogo);dialogo.cerrar()}
 function aceptar(){
  const q=charla;if(!q)return
  cerrarCharla()
  empezar(q.m)
 }
 function empezar(m){
  perdida=null
  actual=m;paso=0;total=actual.limite||0;anotar(actual.id,'inicios');iniciarPaso()
  if(actual)say(tr(actual.titulo)+' · '+texto(actual.pasos[0]))
 }

 // ---- Pasos ----
 function iniciarPaso(){
  const s=actual.pasos[paso]
  aviso=false;reloj=s.limite||s.duracion||0;lejos=0
  if(s.tipo==='varios')pendientes=new Set(s.lugares)
  if(s.tipo==='seguir'){
   // El carro del tráfico más cercano que no sea el propio
   seguido=traffic.filter(c=>c!==p.seat&&c.obj?.visible!==false).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]||null
   if(!seguido)return cancelar(tr('No hay carros que seguir por aquí. Intenta en una calle con tráfico.'))
  }
  colocarMetas();pintar()
 }
 function limpiarPaso(){seguido=null;flecha.visible=false}
 function avanzar(){
  paso++
  if(paso>=actual.pasos.length)return completar()
  iniciarPaso();if(actual)say(texto(actual.pasos[paso]))
 }
 function cancelar(motivo){
  const m=actual
  if(charla)cerrarCharla()
  if(m)anotar(m.id,'fallos')
  // Dejarla a propósito, con el panel, no pasa motivo.
  perdida=motivo&&m?m:null;quedan=REPETIR
  actual=null;limpiarPaso();for(const g of metas)g.visible=false;api.sucio=true
  say(motivo||tr('Misión cancelada. {nombre} te sigue esperando.',{nombre:m?.personaje.nombre||tr('El personaje')}));pintar()
 }
 function completar(){
  const m=actual
  let pago=m.pago
  if(m.domicilio&&p.seat){const salud=p.seat.salud??100;pago*=.4+.6*salud/100}
  pago=Math.round(pago/100)*100
  let extra=''
  hechas.add(m.id)
  if(hechas.size>=MISIONES.length){hechas.clear();extra=tr(' · ¡Hiciste todos los encargos! Vuelven a empezar.')}
  guardar();arsenal.sumar(pago);anotar(m.id,'logros');alCompletar?.(m.id)
  say(tr('¡Misión cumplida! +{plata}',{plata:pesos(pago)})+extra)
  actual=null;limpiarPaso();for(const g of metas)g.visible=false;api.sucio=true;pintar()
 }

 let ultimoPanel=''
 function pintar(dist){
  let html
  if(!actual&&perdida){
   html=`<b>↻ ${tr('Reintentar')}${segun(tactil?'':' (R)','')}</b><div class="obj">${tr(perdida.titulo)}</div>`
  }else if(!actual){
   html=`<b>${tr('Misiones')}</b><div class="obj"><span class="morado">● ${tr('{n} encargos en los puntos morados',{n:MISIONES.filter(m=>!hechas.has(m.id)).length})}</span></div>`
  }else{
   const s=actual.pasos[paso]
   const seg=total>0?total:(s.limite||s.duracion)?reloj:null
   const t=seg===null?null:Math.max(0,Math.ceil(seg))
   const tiempo=t===null?'':`<span class="tiempo${t<=15?' apurado':''}">⏱ ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</span>`
   const n=actual.pasos.length
   html=`<b>${tr(actual.titulo)}</b><div class="obj">${texto(s)}</div><div class="meta"><span>${n>1?tr('Paso {n} de {total}',{n:paso+1,total:n}):''}${n>1&&dist!=null?' · ':''}${dist!=null?Math.round(dist)+' m':''}</span>${tiempo}</div>`
  }
  if(html!==ultimoPanel){panel.classList.toggle('activa',!!actual);panel.classList.toggle('repetir',!actual&&!!perdida);panel.innerHTML=html;ultimoPanel=html}
 }

 api.actualizar=(dt,now)=>{
  if(perdida&&!actual&&(quedan-=dt)<=0)perdida=null
  if(!actual){pintar();return}
  const s=actual.pasos[paso]
  const k=1+.12*Math.sin(now/260)
  for(const g of metas){g.userData.aro.scale.set(k,k,k);g.userData.columna.material.opacity=.2+.1*Math.sin(now/400)}
  if(actual.limite){total-=dt;if(total<=0)return cancelar(tr('Se acabó el tiempo. Vuelve donde {nombre} para reintentar.',{nombre:actual.personaje.nombre}))}
  let dist=null
  // Solo se exige carro después del paso en que se consigue
  const requiereCarro=!s.aPie&&actual.pasos.slice(0,paso).some(q=>q.tipo==='carro')
  if(s.tipo==='carro'){
   if(p.seat){paso++;say(tr('¡Listo! {texto}',{texto:texto(actual.pasos[paso])}));iniciarPaso();return}
  }else if(s.tipo==='seguir'){
   if(!seguido||!traffic.includes(seguido)||seguido.obj?.visible===false)return cancelar(tr('Le perdiste el rastro al carro.'))
   dist=Math.hypot(seguido.x-p.x,seguido.z-p.z)
   flecha.visible=true;flecha.position.set(seguido.x,altura(seguido.x,seguido.z)+3.2+.25*Math.sin(now/200),seguido.z)
   if(dist<7)return cancelar(tr('Te pegaste mucho: el del carro te pilló.'))
   if(dist>75){lejos+=dt;if(!aviso){say(tr('¡Te estás quedando! Acércate al carro'));aviso=true}if(lejos>6)return cancelar(tr('Le perdiste el rastro al carro.'))}
   else{lejos=0;aviso=false}
   reloj-=dt
   if(reloj<=0)return avanzar()
  }else{
   // ir o varios
   const lista=s.tipo==='varios'?[...pendientes]:[s.lugar]
   dist=Math.min(...lista.map(q=>{const d=lugar(q);return Math.hypot(d.x-p.x,d.z-p.z)}))
   if(s.limite){reloj-=dt;if(reloj<=0)return cancelar(tr('Se acabó el tiempo. Vuelve donde {nombre} para reintentar.',{nombre:actual.personaje.nombre}))}
   if(requiereCarro&&!p.seat){if(!aviso){say(tr('Vuelve a un carro para seguir'));aviso=true}}
   else if(s.aPie&&p.seat&&dist<RADIO){if(!aviso){say(tr('Esta misión es a pie: bájate del carro'));aviso=true}}
   else{
    aviso=false
    for(const q of lista){
     const d=lugar(q)
     if(Math.hypot(d.x-p.x,d.z-p.z)<(s.radio||RADIO)){
      if(s.tipo==='varios'){
       pendientes.delete(q)
       if(pendientes.size){say(tr('Entregado en {lugar} · faltan {n}',{lugar:tr(d.nombre),n:pendientes.size}));colocarMetas();break}
      }
      return avanzar()
     }
    }
   }
  }
  pintar(dist)
 }

 api.fallar=(motivo,repetible=true)=>{if(actual){cancelar(motivo);if(!repetible){perdida=null;pintar()}}}
 // Lo que se puede repetir ya: la que va en marcha o la que se acaba de perder. Se empieza al lado de quien la da.
 api.repetible=()=>{
  const m=actual||perdida
  return m&&{titulo:tr(m.titulo),x:m.personaje.x,z:m.personaje.z,nombre:m.personaje.nombre,
   empezar(){if(actual)anotar(actual.id,'fallos');if(charla)cerrarCharla();limpiarPaso();empezar(m);if(actual)say(tr(m.titulo)+' · '+texto(actual.pasos[0]))}}
 }
 Object.defineProperty(api,'activa',{get:()=>!!actual})
 // Lo llama juego.js en cada choque fuerte (v en m/s)
 api.choque=v=>{
  if(actual?.sinChoques&&v>3)cancelar(tr('¡Se regó el tinto! Vuelve donde {nombre} para reintentar.',{nombre:actual.personaje.nombre}))}

 // Minimapa: morado encargos, amarillo destinos, rojo el carro a seguir
 api.mini=(map,scale)=>{
  api.sucio=false
  if(!actual){
   for(const q of gente)if(disponible(q))puntoMini(map,p,q.g.position.x,q.g.position.z,scale,'#b05cff')
   return
  }
  for(const d of destinos())puntoMini(map,p,d.x,d.z,scale,'#ffdb61',true)
  const s=actual.pasos[paso]
  if(s.tipo==='seguir'&&seguido)puntoMini(map,p,seguido.x,seguido.z,scale,'#ff4d3d')
  api.sucio=true
 }

 // Puntos para el plano grande de la ciudad (G)
 api.puntos=()=>{
  if(actual)return destinos().map(d=>({...d,nombre:tr(d.nombre),color:'#ffdb61',clave:true}))
  return gente.filter(disponible).map(q=>({x:q.g.position.x,z:q.g.position.z,nombre:q.nombre,color:'#b05cff'}))
 }

 pintar()
 return api
}
