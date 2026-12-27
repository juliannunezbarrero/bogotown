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
import {parrilla} from './parrilla.js'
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
const vuelta=()=>[
 ir({x:517,z:-138.7,nombre:'Calle 93'},{texto:'Cruza la Calle 93 hacia la 11'}),
 ir({x:544.9,z:-212,nombre:'Carrera 11'},{texto:'Gira por la 11 hacia la 93B'}),
 ir({x:389,z:-230,nombre:'Calle 93B'},{texto:'Sigue por la 93B hasta la 13'}),
 ir({x:358.4,z:-159,nombre:'Carrera 13'},{texto:'Baja por la 13 y regresa al parque'})]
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
 {id:'circuito93',titulo:'Dos vueltas al parque',pago:36000,limite:175,oro:115,motor:true,
  personaje:{nombre:'Valeria',modelo:1,persona:'mujer07',x:419,z:-147.8},
  frase:'Dos vueltas al Parque de la 93. Sigue los ocho controles en orden y cruza la meta antes de que se acabe el tiempo.',
  vueltas:2,pasos:[carro(),ir('parque93',{texto:'Cruza la salida de la 93'}),...vuelta(),ir('parque93',{texto:'Comienza la segunda vuelta'}),...vuelta(),ir('parque93',{texto:'Cruza la meta de la 93'})]},
 {id:'sprint15',titulo:'Sprint de la Quince',pago:32000,limite:160,oro:100,motor:true,
  personaje:{nombre:'Nico',modelo:0,persona:'hombre04',x:91,z:1514},
  frase:'De Unilago al Virrey por la Quince. Pasa por los controles y mejora tu marca para llevarte el bono.',
  vueltas:1,pasos:[carro(),ir({x:100.1,z:1460,nombre:'Unilago'},{texto:'Toma la Quince hacia el norte'}),
   ir({x:109.1,z:949.5,nombre:'Carrera 15'},{texto:'Sigue por la Quince hasta el control'}),
   ir('virrey',{texto:'Meta en el Virrey'})]},
 {id:'rastreo',titulo:'A la caza del mensajero',pago:42000,limite:140,oro:85,motor:true,
  personaje:{nombre:'Sofía',modelo:1,persona:'mujer08',x:377,z:-148},
  frase:'Alcanza el carro marcado y mantente a menos de 15 metros durante cuatro segundos. Después lleva el informe al parque.',
  pasos:[carro(),{tipo:'interceptar',texto:'Alcanza el carro y mantén la distancia por debajo de 15 m'},ir('parque93',{texto:'Entrega el informe en la 93'})]},
 {id:'fuga',titulo:'Sin dejar rastro',pago:54000,limite:335,oro:245,motor:true,
  personaje:{nombre:'Ramiro',modelo:0,persona:'hombre12',x:41,z:-235.6},
  frase:'Al subir al carro te buscará la policía. Pasa por la Torre de la 90 y llega al Virrey sin estrellas. Si te capturan, hay multa.',
  pasos:[carro(),ir('torre90',{texto:'Evade las patrullas y pasa por la Torre de la 90'}),ir('virrey',{texto:'Pierde las estrellas y llega al Virrey'})]},
 {id:'orientacion',titulo:'Relevo a pie',pago:18000,limite:115,oro:82,
  personaje:{nombre:'Luisa',modelo:1,persona:'mujer11',x:498,z:-148},
  frase:'Corre a las terrazas, recoge el testigo y vuelve al costado sur del parque. Todo el recorrido es a pie.',
  pasos:[ir('terrazas',{aPie:true,texto:'Recoge el testigo en las terrazas'}),ir('parque93',{aPie:true,texto:'Entrega el testigo al sur del parque'})]},
 {id:'onda1',capitulo:1,titulo:'La cinta escondida',pago:12000,
  personaje:{nombre:'Lina',modelo:1,persona:'mujer08',x:-8.9,z:-144.8},
  frase:'Anoche silenciaron la emisora del barrio. En el parque de la Noventa y Tres escondí la grabación.',
  respuesta:'¿En el parque? Listo, voy a pie. Si alguien me sigue, le aviso.',
  pasos:[ir('parque93',{aPie:true,texto:'Recoge la cinta a pie en el Parque de la 93'})]},
 {id:'onda2',capitulo:2,anterior:'onda1',titulo:'Dos copias',pago:25000,limite:235,
  personaje:{nombre:'Lina',modelo:1,persona:'mujer08',x:401,z:-148.45},
  frase:'Se oye una placa en la cinta. Hay dos copias de respaldo. Toca recogerlas antes de que las borren.',
  respuesta:'Yo paso por la torre y por el Virrey. Usted consiga una antena.',
  pasos:[{tipo:'varios',lugares:['torre90','virrey'],texto:'Recoge las copias en la Torre de la 90 y el Virrey'}]},
 {id:'onda3',capitulo:3,anterior:'onda2',titulo:'Al aire',pago:48000,limite:195,
  personaje:{nombre:'Mateo',modelo:0,persona:'hombre12',x:94.9,z:432.1},
  frase:'Ya tengo la prueba. Lleva la cinta a la antena de la calle cien. Hoy nos van a escuchar.',
  respuesta:'Voy en carro. Cuando llegue a la antena, abra el micrófono y cuéntelo todo.',
  pasos:[carro(),ir('calle100',{texto:'Lleva la cinta a la antena de la Calle 100'})]}
]
const RADIO=14,CLAVE='bogotown.misiones',EMBUDO='bogotown.embudo'
// Un color por significado, igual en la calle y en los mapas: morado quien da un encargo,
// turquesa a dónde ir ahora y rojo a quién seguir.
// (En los mapas el destino viaja como '#ffdb61' y cartografia.colorMapa lo pinta turquesa.)
const MORADO=0xb05cff,DESTINO=0x64f5e0

export function misiones({T,scene,p,altura,say,hud,gente:personas,alCompletar,ley,donante,cine}){
 let carrera=null
 let guardado={}
 try{guardado=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const marcas=guardado.marcas&&typeof guardado.marcas==='object'?guardado.marcas:{}
 let transcurrido=0,distanciaInicial=0,contacto=0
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
 const libre=m=>!actual&&!hechas.has(m.id)&&(!m.anterior||hechas.has(m.anterior))
 const gente=MISIONES.map(m=>personas.crear({...m.personaje,color:m.capitulo?0xffbd59:MORADO,m,
  activo:()=>libre(m),alHablar(){abrirCharla(this.m)}}))
 function disponible(q){return libre(q.m)}
 api.disponibles=()=>gente.filter(disponible).map(({m})=>({
  capitulo:m.capitulo,nombre:m.personaje.nombre,titulo:tr(m.titulo),pago:pesos(m.pago),x:m.personaje.x,z:m.personaje.z,
  bono:m.oro?tr('Bono de {plata} en {n} s',{plata:pesos(m.pago/4),n:m.oro}):''
 }))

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

 function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({hechas:[...hechas],marcas}))}catch{}}
 const lugar=k=>typeof k==='string'?LUGARES[k]:k
 // Lugares activos del paso (para marcadores, minimapa y mapa grande)
 function destinos(){
  const s=actual?.pasos[paso]
  if(!s)return []
  if(s.tipo==='ir')return [lugar(s.lugar)]
  if(s.tipo==='varios')return [...pendientes].map(lugar)
  return []
 }
 api.guia=()=>{
  const s=actual?.pasos[paso]
  if(!s)return null
  if(s.tipo==='seguir'||s.tipo==='interceptar')return seguido
  if(s.tipo==='carro')return api.buscarCarro?.()
  if(s.tipo==='ir')return lugar(s.lugar)
  let mejor=null,d=Infinity
  for(const id of pendientes){
   const q=lugar(id),r=(q.x-p.x)**2+(q.z-p.z)**2
   if(r<d){d=r;mejor=q}
  }
  return mejor
 }
 function colocarMetas(){
  const lista=destinos()
  metas.forEach((g,i)=>{const d=lista[i];g.visible=!!d;if(d){g.position.set(d.x,altura(d.x,d.z),d.z)}})
  api.sucio=true
 }
 function texto(s){
  if(s.tipo==='carro')return segun(tr('Consigue un carro (E junto a uno)'),tr('Consigue un carro (Y junto a uno)'))
  if(s.tipo==='interceptar')return tr(s.texto)+' · '+Math.floor(contacto)+' / 4 s'
  if(s.tipo==='varios')return tr('{texto} · faltan {n}',{texto:tr(s.texto)||tr('Pasa por todos los puntos'),n:pendientes.size})
  return tr(s.texto)||tr('Llega a {lugar}',{lugar:tr(lugar(s.lugar).nombre)})
 }

 // ---- Diálogos ----
 function abrirCharla(m){
  charla=gente[MISIONES.indexOf(m)]
  cuadro.innerHTML=`<b>${m.personaje.nombre}</b><p>${habla(m.frase)}</p>${m.oro?'<p>'+tr('Bono de {plata} en {n} s',{plata:pesos(m.pago/4),n:m.oro})+'</p>':''}<div class="botones"><span class="pago">${tr(m.titulo)} · ${tr('paga {plata}',{plata:pesos(m.pago)})}</span><button class="no">${tr('Ahora no')} ${glifo('B')}</button><button class="si">${doble(tr('Acepto (E)'),tr('Acepto')+' '+glifo('A'))}</button></div>`
  cuadro.hidden=false
  cuadro.querySelector('.si').onclick=e=>{e.stopPropagation();aceptar()}
  cuadro.querySelector('.no').onclick=e=>{e.stopPropagation();cerrarCharla()}
  personas.abrir(dialogo)
  if(m.capitulo)cine?.abrir(m,charla,cuadro)
 }
 const dialogo={get raton(){return !!charla?.m.capitulo},get q(){return charla},e(){aceptar()},cerrar(){cine?.cerrar();charla=null;cuadro.hidden=true}}
 function cerrarCharla(){personas.soltar(dialogo);dialogo.cerrar()}
 function aceptar(){
  const q=charla;if(!q)return
  cerrarCharla()
  transcurrido=0;actual=q.m;paso=0;total=actual.limite||0;anotar(actual.id,'inicios');iniciarPaso()
  if(actual)say(tr(actual.titulo)+' · '+texto(actual.pasos[0]))
 }

 // ---- Pasos ----
 function iniciarPaso(){
  const s=actual.pasos[paso]
  distanciaInicial=0
  aviso=false;reloj=s.limite||s.duracion||0;lejos=0
  if(s.tipo==='varios')pendientes=new Set(s.lugares)
  if(actual.vueltas&&paso===2){
   carrera=parrilla(actual.vueltas===2,T,scene,altura,donante,traffic)
   carrera.actualizar(p,0,0)
  }
  if(actual.id==='fuga'&&paso===1)ley.crimen('fuga')
  if(s.tipo==='interceptar'){
   contacto=0
   let mejor=Infinity
   for(const c of traffic){
    if(c===p.seat||c.tomado||c.desplazado||c.obj?.visible===false||c.bus)continue
    const d=Math.hypot(c.x-p.x,c.z-p.z)
    if(d<18||d>105)continue
    const valor=Math.abs(d-45)+(c.marcha>1?0:25)
    if(valor<mejor){mejor=valor;seguido=c}
   }
   if(!seguido)return cancelar(tr('No hay carros que seguir por aquí. Intenta en una calle con tráfico.'))
  }
  if(s.tipo==='seguir'){
   // El carro del tráfico más cercano que no sea el propio
   seguido=traffic.filter(c=>c!==p.seat&&c.obj?.visible!==false).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]||null
   if(!seguido)return cancelar(tr('No hay carros que seguir por aquí. Intenta en una calle con tráfico.'))
  }
  colocarMetas();pintar()
 }
 function limpiarPaso(){carrera?.retirar();carrera=null;seguido=null;flecha.visible=false}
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
  const bono=m.oro&&transcurrido<=m.oro?m.pago/4:0
  pago+=bono
  const tiempo=Math.round(transcurrido*10)/10
  const record=!marcas[m.id]||tiempo<marcas[m.id]
  if(record)marcas[m.id]=tiempo
  let extra=' · '+tr(record?'Mejor tiempo {n} s':'Tiempo {n} s',{n:tiempo})
  if(carrera)extra=' · '+tr('Posición')+' '+carrera.puesto+'/4'+extra
  if(bono)extra+=' · '+tr('Bono incluido {plata}',{plata:pesos(bono)})
  hechas.add(m.id)
  if(hechas.size>=MISIONES.length){hechas.clear();extra+=tr(' · ¡Hiciste todos los encargos! Vuelven a empezar.')}
  guardar();arsenal.sumar(pago);anotar(m.id,'logros');alCompletar?.(m.id)
  say(tr('¡Misión cumplida! +{plata}',{plata:pesos(pago)})+extra)
  actual=null;limpiarPaso();for(const g of metas)g.visible=false;api.sucio=true;pintar()
  if(m.capitulo)cine?.epilogo(m.capitulo)
 }

 let ultimoPanel=''
 function pintar(dist){
  let html
  if(!actual){
   html=`<b>${tr('Misiones')}</b><div class="obj"><span class="morado">● ${tr('{n} encargos en los puntos morados',{n:MISIONES.filter(m=>!m.capitulo&&libre(m)).length})}</span></div>`
  }else{
   const s=actual.pasos[paso]
   const seg=total>0?total:(s.limite||s.duracion)?reloj:null
   const t=seg===null?null:Math.max(0,Math.ceil(seg))
   const tiempo=t===null?'':`<span class="tiempo${t<=15?' apurado':''}">⏱ ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</span>`
   const n=actual.pasos.length
   // El indicador avanza con el trayecto, los puntos entregados o el
   // tiempo de seguimiento. Actualizar sólo por puntos porcentuales.
   if(dist!=null&&!distanciaInicial)distanciaInicial=Math.max(1,dist)
   const fraccion=s.tipo==='varios'?1-pendientes.size/s.lugares.length:
    s.tipo==='interceptar'?contacto/4:s.tipo==='seguir'?1-reloj/s.duracion:s.tipo==='ir'&&distanciaInicial?1-dist/distanciaInicial:0
   const progreso=Math.floor(100*(paso+Math.max(0,Math.min(1,fraccion)))/n)
   html=`<b>${tr(actual.titulo)}</b><div class="obj">${texto(s)}</div><div class="meta"><span>${n>1&&!carrera?tr('Paso {n} de {total}',{n:paso+1,total:n}):''}${n>1&&!carrera&&dist!=null?' · ':''}${dist!=null?Math.round(dist)+' m':''}</span>${tiempo}</div><span class="progreso"><i style="width:${progreso}%"></i></span>`
  }
  if(carrera)html+='<div class="puestos"><span>'+tr('Posición')+'<strong>'+carrera.puesto+'/4</strong></span><span>'+tr('Vuelta')+'<strong>'+carrera.vuelta()+'/'+actual.vueltas+'</strong></span></div>'
  if(actual){
   const mejor=Number(marcas[actual.id])
   html+='<div class="meta"><span>'+pesos(actual.pago+(actual.oro&&transcurrido<=actual.oro?actual.pago/4:0))+'</span><span>'+(mejor?tr('Mejor tiempo {n} s',{n:mejor}):'')+'</span></div>'
  }
  if(html!==ultimoPanel){panel.classList.toggle('activa',!!actual);panel.innerHTML=html;ultimoPanel=html}
 }

 api.actualizar=(dt,now)=>{
  if(!actual){pintar();return}
  const s=actual.pasos[paso]
  transcurrido+=dt
  const k=1+.12*Math.sin(now/260)
  for(const g of metas){g.userData.aro.scale.set(k,k,k);g.userData.columna.material.opacity=.2+.1*Math.sin(now/400)}
  if(actual.limite){total-=dt;if(total<=0)return cancelar(tr('Se acabó el tiempo. Vuelve donde {nombre} para reintentar.',{nombre:actual.personaje.nombre}))}
  let dist=null
  // Solo se exige carro después del paso en que se consigue
  const requiereCarro=!s.aPie&&actual.pasos.slice(0,paso).some(q=>q.tipo==='carro')
  if(actual.id==='orientacion'&&p.seat)return cancelar(tr('El relevo se corre a pie.'))
  if(actual.motor&&paso>0&&!p.seat)return cancelar(tr('Abandonaste el vehículo.'))
  if(actual.motor&&p.seat?.salud===0)return cancelar(tr('Se te varó el vehículo'))
  if(carrera)carrera.actualizar(p,dt,paso-2)
  if(s.tipo==='carro'){
   if(actual.motor&&p.seat&&(p.seat.ride||p.seat.bus||p.seat.tm||p.seat.avion))return cancelar(tr('Para este reto necesitas un carro.'))
   if(p.seat){paso++;say(tr('¡Listo! {texto}',{texto:texto(actual.pasos[paso])}));iniciarPaso();return}
  }else if(s.tipo==='seguir'||s.tipo==='interceptar'){
   if(!seguido||!traffic.includes(seguido)||seguido.obj?.visible===false)return cancelar(tr('Le perdiste el rastro al carro.'))
   dist=Math.hypot(seguido.x-p.x,seguido.z-p.z)
   flecha.visible=true;flecha.position.set(seguido.x,altura(seguido.x,seguido.z)+3.2+.25*Math.sin(now/200),seguido.z)
   if(s.tipo==='interceptar'){
    if(seguido.tomado||seguido.desplazado||dist>140)return cancelar(tr('Le perdiste el rastro al carro.'))
    contacto=dist<=15?contacto+dt:0
    if(contacto>=4){limpiarPaso();return avanzar()}
    pintar(dist);return
   }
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
   if(actual.id==='fuga'&&paso===2&&ley.estrellas){pintar(dist);return}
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
   for(const q of gente)if(disponible(q))puntoMini(map,p,q.g.position.x,q.g.position.z,scale,q.m.capitulo?'#ffbd59':'#b05cff',!!q.m.capitulo)
   return
  }
  if(carrera)for(const r of carrera.rivales)if(r.g.visible)puntoMini(map,p,r.x,r.z,scale,r.color)
  for(const d of destinos())puntoMini(map,p,d.x,d.z,scale,'#ffdb61',true)
  const s=actual.pasos[paso]
  if((s.tipo==='seguir'||s.tipo==='interceptar')&&seguido)puntoMini(map,p,seguido.x,seguido.z,scale,'#ff4d3d')
  api.sucio=true
 }

 // Puntos para el plano grande de la ciudad (G)
 api.puntos=()=>{
  if(actual&&['seguir','interceptar','carro'].includes(actual.pasos[paso]?.tipo)){
   const q=api.guia()
   return q?[{x:q.x,z:q.z,nombre:tr('Destino'),color:'#ffdb61',clave:true}]:[]
  }
  if(actual)return destinos().map(d=>({...d,nombre:tr(d.nombre),color:'#ffdb61',clave:true}))
  return gente.filter(disponible).map(q=>({x:q.g.position.x,z:q.g.position.z,nombre:q.m.capitulo?tr(q.m.titulo):q.nombre,color:q.m.capitulo?'#ffbd59':'#b05cff',clave:!!q.m.capitulo}))
 }

 pintar()
 return api
}
