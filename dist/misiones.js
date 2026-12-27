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
 sigma:{x:-272,z:-552,nombre:'el edificio Sigma'},
 americas:{x:-5345,z:10146,nombre:'Plaza de las Américas'},
 plazuela:{x:-4630.5,z:10151.8,nombre:'la Plazuela de las Américas'},
 punta:{x:3085,z:11716,nombre:'Punta del Este'},
 andino:{x:563,z:1023,nombre:'el Andino'},
 gimnasio:{x:575,z:1966,nombre:'el Gimnasio Moderno'},
 monserrate:{x:2954.4,z:7730.2,nombre:'el teleférico de Monserrate'},
 mirador:{x:2608.7,z:-1181.2,nombre:'el mirador de La Calera'},
 peaje:{x:4823.3,z:-829.9,nombre:'el peaje de Los Patios'},
 suba:{x:-6672.5,z:-2144.5,nombre:'Suba, en la Calle 127'},
 usaquen:{x:283.5,z:-3484,nombre:'la Calle 127 en Usaquén'}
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
  pasos:[carro(),{tipo:'seguir',duracion:60,texto:'Sigue al carro marcado sin acercarte mucho'}]},
 // Encargos largos o delicados: pagan mucho más.
 {id:'mudanza',titulo:'Trasteo en Kennedy',pago:45000,limite:170,sinChoques:true,
  personaje:{nombre:'Doña Marta',modelo:1,persona:'mujer09',x:-5341,z:10141},
  frase:'Me estoy trasteando para la Plazuela y la loza va atrás. Menos de tres minutos y sin un solo golpe, por favor.',
  pasos:[carro(),ir('plazuela',{texto:'Lleva las cajas a la Plazuela sin chocar'})]},
 {id:'caminata',titulo:'Mandado al centro comercial',pago:35000,
  personaje:{nombre:'Don Álvaro',modelo:0,persona:'hombre03',x:-4636,z:10153},
  frase:'Mijo, se me olvidó pagar un recibo en Plaza de las Américas. Vaya a pie, que allá no hay dónde parquear.',
  pasos:[ir('americas',{aPie:true,texto:'Llega a pie a Plaza de las Américas'})]},
 {id:'largo',titulo:'Del Sur a la montaña',pago:110000,domicilio:true,limite:900,
  personaje:{nombre:'Yesid',modelo:0,persona:'repartidor01',x:-5345,z:10139},
  frase:'Tengo un pedido grande para Punta del Este, al otro lado de la ciudad. Paga buenísimo si llega el carro entero.',
  pasos:[carro(),ir('punta',{texto:'Entrega el pedido en Punta del Este'})]},
 {id:'persecucion',titulo:'El carro sospechoso',pago:60000,
  personaje:{nombre:'Sargento Ruiz',modelo:2,persona:'hombre07',x:-5355,z:10152},
  frase:'Ese carro lleva toda la tarde dando vueltas al centro comercial. Sígalo minuto y medio sin que lo note.',
  pasos:[carro(),{tipo:'seguir',duracion:90,texto:'Sigue al carro marcado sin acercarte mucho'}]},
 {id:'teleferico',titulo:'Turistas al teleférico',pago:90000,domicilio:true,limite:480,
  personaje:{nombre:'Paola',modelo:1,persona:'mujer05',x:3089,z:11730},
  frase:'Mis primos quieren subir a Monserrate antes de que cierren. ¿Los lleva al teleférico sin estrellarnos?',
  pasos:[carro(),ir('monserrate',{texto:'Lleva a los primos al teleférico'})]},
 {id:'torres',titulo:'Regreso a Kennedy',pago:120000,limite:900,
  personaje:{nombre:'Don Ramiro',modelo:0,persona:'hombre12',x:3079,z:11727},
  frase:'Dejé las llaves del negocio donde mi hija, en la Plazuela. Cruzar toda la ciudad no es gratis: yo le reconozco.',
  pasos:[carro(),ir('plazuela',{texto:'Llega a la Plazuela de las Américas'})]},
 {id:'calera',titulo:'Atardecer en La Calera',pago:80000,limite:360,
  personaje:{nombre:'Camila',modelo:3,persona:'oficinaf04',x:561,z:1027},
  frase:'Quiero ver el atardecer desde La Calera y me quedan seis minutos de sol. ¿Arrancamos?',
  pasos:[carro(),ir('mirador',{texto:'Sube al mirador de La Calera'})]},
 {id:'peaje',titulo:'Sobre para el peaje',pago:55000,limite:200,
  personaje:{nombre:'Don Efraín',modelo:2,persona:'oficina06',x:2607,z:-1178},
  frase:'Mi compadre me espera en el peaje de Los Patios con una plata prestada. No lo haga esperar.',
  pasos:[carro(),ir('peaje',{texto:'Lleva el sobre al peaje de Los Patios'})]},
 {id:'ronda',titulo:'Ronda de cobros',pago:75000,limite:330,
  personaje:{nombre:'Don Jairo',modelo:0,persona:'hombre17',x:574,z:1969},
  frase:'Hoy toca cobrar en el Andino, el parque de la 93 y el Virrey. En el orden que quiera, pero antes de que cierren.',
  pasos:[carro(),{tipo:'varios',lugares:['andino','parque93','virrey'],texto:'Haz los 3 cobros'}]},
 {id:'suba',titulo:'Viaje hasta Suba',pago:150000,domicilio:true,sinChoques:true,limite:900,
  personaje:{nombre:'Doña Lucía',modelo:3,persona:'mujer14',x:578,z:1964},
  frase:'Mi nieta se gradúa en Suba y no confío en cualquiera. Lléveme sin un solo golpe y le pago como se merece.',
  pasos:[carro(),ir('suba',{texto:'Lleva a Doña Lucía a Suba sin chocar'})]},
 {id:'vueltas',titulo:'Piques del norte',pago:85000,limite:150,
  personaje:{nombre:'La Mona',modelo:1,persona:'mujer05',x:99,z:433},
  frase:'El Flaco es un principiante. Virrey, Andino, Gimnasio Moderno y Unilago en dos minutos y medio. ¿Puede?',
  pasos:[carro(),ir('andino',{texto:'Anillo 1: el Andino'}),ir('gimnasio',{texto:'Anillo 2: el Gimnasio Moderno'}),ir('unilago',{texto:'Meta: Unilago'})]},
 {id:'turista',titulo:'Guía por un día',pago:100000,domicilio:true,limite:720,
  personaje:{nombre:'Mister Jones',modelo:2,persona:'oficina05',x:560,z:1020},
  frase:'Good morning! Quiero conocer Monserrate, pero sin afanes y sin golpes. Pago en efectivo.',
  pasos:[carro(),ir('monserrate',{texto:'Lleva al turista al teleférico de Monserrate'})]},
 {id:'farmacia',titulo:'Domicilio: la droga',pago:65000,domicilio:true,limite:300,
  personaje:{nombre:'Doña Nubia',modelo:1,persona:'mujer09',x:-115,z:293},
  frase:'Mi mamá está en Usaquén sin la droga de la tensión. Es urgente, mijo, muévalo.',
  pasos:[carro(),ir('usaquen',{texto:'Entrega la droga en Usaquén'})]},
 {id:'museo',titulo:'El cuadro del museo',pago:70000,sinChoques:true,limite:240,
  personaje:{nombre:'Profesora Elena',modelo:3,persona:'oficinaf04',x:944,z:-37},
  frase:'Hay que llevar este cuadro al Gimnasio Moderno. Vale más que los dos juntos: ni un raspón.',
  pasos:[carro(),ir('gimnasio',{texto:'Lleva el cuadro sin chocar'})]}
]
const RADIO=14,CLAVE='bogotown.misiones',EMBUDO='bogotown.embudo'
// Un color por significado, igual en la calle y en los mapas: morado quien da un encargo,
// turquesa a dónde ir ahora y rojo a quién seguir.
// (En los mapas el destino viaja como '#ffdb61' y cartografia.colorMapa lo pinta turquesa.)
const MORADO=0xb05cff,DESTINO=0x64f5e0

export function misiones({T,scene,p,altura,say,hud,gente:personas,alCompletar}){
 let guardado={}
 try{guardado=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 let hechas=new Set((Array.isArray(guardado.hechas)?guardado.hechas:[]).filter(id=>MISIONES.some(m=>m.id===id)))
 if(hechas.size>=MISIONES.length)hechas.clear()
 let actual=null,paso=0,reloj=0,total=0,aviso=false,charla=null,pendientes=null,seguido=null,lejos=0
 // Cuántas veces se empezó, se terminó y se dejó cada misión en este navegador (para pruebas con gente).
 let embudo={}
 try{embudo=JSON.parse(localStorage.getItem(EMBUDO))||{}}catch{}
 function anotar(id,campo){
  const e=embudo[id]||(embudo[id]={inicios:0,logros:0,fallos:0})
  e[campo]++
  try{localStorage.setItem(EMBUDO,JSON.stringify(embudo))}catch{}
 }
 const api={sucio:true}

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
  #mision[hidden]{display:none}
  @media(pointer:coarse),(max-width:730px){
   #mision{right:var(--mx);top:calc(var(--top) + 132px);width:min(250px,calc(100vw - 166px));font-size:12px;padding:8px 10px}
   #mision b{font-size:13px}
   #mision:not(.activa) .obj,#mision:not(.activa) .meta{display:none}
   #mision:not(.activa){width:auto}
   #mision:not(.activa) b:before{content:'● ';color:#c99bff}
   #hud:has(#enLinea:not([hidden])) #mision,#hud:has(#lectura:not([hidden])) #mision{display:none}
   #charla{box-sizing:border-box;max-height:55dvh;overflow:auto;touch-action:pan-y}
   #charla .botones{flex-wrap:wrap}
   #charla{font-size:13px;bottom:calc(var(--bot) + 150px)}}
  @media(pointer:coarse) and (max-height:480px){#mision{top:calc(var(--top) + 96px)}}`
 document.head.appendChild(estilo)
 const panel=document.createElement('button')
 panel.id='mision';panel.title=tr('Misión actual')
 panel.onclick=e=>{e.stopPropagation();if(actual)cancelar();else say(tr('Busca los puntos morados del mapa y habla con la persona.'))}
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
  actual=q.m;paso=0;total=actual.limite||0;anotar(actual.id,'inicios');iniciarPaso()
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
  if(!actual){
   html=`<b>${tr('Misiones')}</b><div class="obj"><span class="morado">● ${tr('{n} encargos en los puntos morados',{n:MISIONES.filter(m=>!hechas.has(m.id)).length})}</span></div>`
  }else{
   const s=actual.pasos[paso]
   const seg=total>0?total:(s.limite||s.duracion)?reloj:null
   const t=seg===null?null:Math.max(0,Math.ceil(seg))
   const tiempo=t===null?'':`<span class="tiempo${t<=15?' apurado':''}">⏱ ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</span>`
   const n=actual.pasos.length
   html=`<b>${tr(actual.titulo)}</b><div class="obj">${texto(s)}</div><div class="meta"><span>${n>1?tr('Paso {n} de {total}',{n:paso+1,total:n}):''}${n>1&&dist!=null?' · ':''}${dist!=null?Math.round(dist)+' m':''}</span>${tiempo}</div>`
  }
  // Sin misión en marcha no hay letrero: los encargos se miran en el mapa.
  if(panel.hidden===!!actual)panel.hidden=!actual
  if(html!==ultimoPanel){panel.classList.toggle('activa',!!actual);panel.innerHTML=html;ultimoPanel=html}
 }

 api.actualizar=(dt,now)=>{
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

 api.fallar=motivo=>{if(actual)cancelar(motivo)}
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

 // Los encargos libres, para la sección Misiones del mapa: [nombre, pago, x, z, rumbo, inclinación].
 api.lista=()=>gente.filter(disponible).map(q=>[tr(q.m.titulo)+' · '+q.nombre,pesos(q.m.pago),q.g.position.x,q.g.position.z+3,0,.1])

 pintar()
 return api
}
