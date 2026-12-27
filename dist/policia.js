// Policía y nivel de búsqueda (0 a 5 estrellas).
// Cada delito suma "calor"; las estrellas salen del calor. Con estrellas llegan
// patrullas con sirena. Si vas en carro, siguen tu recorrido hasta que
// te detengas y puedan bajarse. Mientras más estrellas, más patrullas y mejores armas.
// La búsqueda se apaga al perder el contacto visual. Para capturar al jugador
// hace falta alcanzarlo a pie y que esté quieto.
import {basePatrulla,distintivosPatrulla} from './cars.js'
import {calleCercana,bloqueo,cabeAuto,patrullas} from './espacio.js'
import {rutaPolicial} from './persecucion.js'
import {arsenal,pesos} from './arsenal.js'
import {tr} from './idioma.js'

const UMBRAL=[0,1,110,240,400,600]          // calor mínimo para 1..5 estrellas
// Un único cargo por impacto. La gravedad prima sobre el número de balas.
const DELITO={atraco:85,fuga:110,disparo:35,peaton:115,herida:20,bajaPeaton:240,robo:80,policia:245,bajaPolicia:400}
const ARMAS_NIVEL=[null,['beretta92'],['beretta92','glock17'],['glock17','mp5'],['mp5','galil'],['galil','galil']]

export function policia({T,scene,p,altura,say,hud,salud,enemigos,ruidos,alCapturar,armado,despejado,accesible=()=>true}){
 const guardias=[]
 const ruta=rutaPolicial(p,cabeAuto,despejado)
 let avisoX=p.x,avisoZ=p.z,refuerzo=false,desdeAviso=0
 let proximoCierre=8
 let calor=0,estrellas=0,sinVer=0,espera=4,captura=0,llego=false

 // ---- Interfaz: estrellas bajo la plata ----
 const estilo=document.createElement('style')
 estilo.textContent=`#estrellas{right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 84px);font-size:22px;letter-spacing:2px;
  text-shadow:0 2px 0 #000,0 0 6px #000c;pointer-events:none;transition:opacity .2s}
  #estrellas i{font-style:normal;color:#ffffff38}#estrellas i.on{color:#ffd23f}
  #estrellas.parpadea i.on{animation:parpadeo .5s steps(2) infinite}@keyframes parpadeo{50%{color:#ffffff60}}
  #hud:has(#estrellas:not([hidden])) #mision{top:calc(var(--top) + 122px)}
  @media(pointer:coarse),(max-width:730px){#estrellas{font-size:17px;right:var(--mx);top:calc(var(--top) + 130px)}
   #hud:has(#estrellas:not([hidden])) #mision{top:calc(var(--top) + 156px)}}
  @media(pointer:coarse) and (max-height:480px){#estrellas{top:calc(var(--top) + 91px)}#hud:has(#estrellas:not([hidden])) #mision{top:calc(var(--top) + 113px)}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div');caja.id='estrellas';caja.hidden=true
 hud.appendChild(caja)
 let ultimo=0,parpadea=false
 function pintar(){
  const animar=estrellas>0&&sinVer>2
  if(animar!==parpadea){parpadea=animar;caja.classList.toggle('parpadea',animar)}
  if(ultimo===estrellas)return
  ultimo=estrellas
  caja.hidden=!estrellas
  const html=[1,2,3,4,5].map(n=>`<i class="${n<=estrellas?'on':''}">★</i>`).join('')
  caja.innerHTML=html
 }

 // ---- Delitos ----
 function crimen(tipo){
  if(salud.muerto)return
  avisoX=p.x;avisoZ=p.z;desdeAviso=0
  if(tipo==='bajaPolicia'){refuerzo=true;espera=Math.min(espera,3)}
  const antes=estrellas
  calor=Math.min(900,calor+(DELITO[tipo]||40))
  estrellas=UMBRAL.reduce((n,u,i)=>calor>=u&&i?i:n,0)
  if(estrellas>antes){
   const vehiculo=p.seat?.ride?(p.seat.tipo==='bike'?'una bicicleta':'una moto'):p.seat?.tm||p.seat?.bus?'un bus':'un carro'
   say(antes?tr('¡Más policías en camino!'):tipo==='robo'?tr('¡Robaste {vehiculo}! La policía te busca',{vehiculo:tr(vehiculo)}):tr('¡La policía te busca!'))
   espera=Math.min(espera,antes?3:5)
  }
  sinVer=0;pintar()
 }
 function limpiar(motivo){
  ruta.limpiar();proximoCierre=8
  calor=0;estrellas=0;sinVer=0;captura=0;llego=false;espera=4
  refuerzo=false;desdeAviso=0
  for(const e of guardias){
   enemigos.quitar(e)
   e.puesto.agente=null
   if(e.puesto.g)e.puesto.g.visible=true
  }
  guardias.length=0
  while(patrullas.length)quitarPatrulla(patrullas.at(-1))
  if(motivo)say(motivo)
  pintar()
 }

 // ---- Patrullas ----
 // Un carro armado del juego, pintado de blanco con franja verde y balizas
 function carroPolicia(fuente){
  // Copiar solo el modelo cercano. No heredar la visibilidad del lote a distancia.
  const g=new T.Group(),recursos=[]
  for(const pieza of fuente.detalles){
   if(pieza.name==='persona')continue
   const m=pieza.clone(false)
   m.visible=m.matrixWorldAutoUpdate=true
   if(m.name==='chapa'){
    m.material=m.material.clone()
    // Three no copia los enlaces del shader al clonar el material.
    m.material.onBeforeCompile=pieza.material.onBeforeCompile
    m.material.customProgramCacheKey=pieza.material.customProgramCacheKey
    m.material.color.setHex(0xf2f4f1)
    recursos.push(m.material)
   }else if(m.name==='rin'||m.name==='faro'){
    // No copiar el movimiento de las ruedas ni los intermitentes del donante.
    m.material=m.material.clone()
    recursos.push(m.material)
   }else if(m.name==='luna'){
    m.material=new T.MeshPhongMaterial({color:0x1d2a33,specular:0x8899aa,shininess:80,transparent:true,opacity:.82})
    recursos.push(m.material)
   }
   g.add(m)
  }
  if(fuente.sombra){const sombra=fuente.sombra.clone(false);sombra.visible=true;g.add(sombra)}
  // Sobre una malla real la franja y el letrero siguen la carrocería y la
  // baliza va sobre el techo; en el carro generado, la caja de siempre. Las
  // geometrías medidas y la tinta son compartidas: solo se libera lo propio.
  const verde=new T.MeshStandardMaterial({color:0x17693a}),propios=distintivosPatrulla(fuente)
  let alto=1.62,largo=-.1
  recursos.push(verde)
  if(propios){
   g.add(new T.Mesh(propios.franja,verde))
   if(propios.letrero)g.add(new T.Mesh(propios.letrero,propios.tinta))
   alto=propios.techo[0]+.06;largo=propios.techo[1]
  }else{
   const franja=new T.Mesh(new T.BoxGeometry(1.86,.16,3.4),verde)
   franja.position.y=.78;g.add(franja);recursos.push(franja.geometry)
  }
  const roja=new T.Mesh(new T.BoxGeometry(.5,.14,.22),new T.MeshBasicMaterial({color:0xff2020}))
  const azul=new T.Mesh(new T.BoxGeometry(.5,.14,.22),new T.MeshBasicMaterial({color:0x2050ff}))
  roja.position.set(-.3,alto,largo);azul.position.set(.3,alto,largo);g.add(roja,azul)
  for(const m of [roja,azul])recursos.push(m.geometry,m.material)
  g.userData={roja,azul,recursos}
  scene.add(g)
  return g
 }
 // Busca un punto de calle libre a cierta distancia del jugador
 function puntoDeCalle(min,max,fuente){
  const caja={contorno:fuente.contorno}
  for(let i=0;i<160;i++){
   const r=min+Math.random()*(max-min),t=Math.random()*Math.PI*2
   const x=avisoX+Math.sin(t)*r,z=avisoZ-Math.cos(t)*r
   const [d,,a]=calleCercana(x,z)
   // d es la distancia al borde de la vía: negativa dentro de la calzada
   if(!(d<-.98)||bloqueo(x,z,2.4,null,true)||cabeAuto(x,z,a,caja,0))continue
   const dx=Math.cos(a)*1.9,dz=Math.sin(a)*1.9
   if(bloqueo(x+dx,z+dz,.32)||bloqueo(x-dx,z-dz,.32))continue
   return {x,z,a}
  }
  return null
 }
 // La patrulla llega andando por la calle y frena a ~2,6 m/s² hasta el punto
 // (28 m desde 12 m/s, o 16 m desde 9 m/s). Todo el camino debe ser calzada
 // donde quepa el carro, sin paredes ni carros parqueados (el tráfico se revisa
 // al salir). Si no hay camino en ningún sentido, aparece parqueada.
 const FRENO=2.6
 function camino(punto,a,L,fuente){
  const fx=Math.sin(a),fz=-Math.cos(a)
  for(let s=4;s<=L;s+=4){
   const x=punto.x-fx*s,z=punto.z-fz*s
   if(!(calleCercana(x,z)[0]<-.98)||cabeAuto(x,z,a,{contorno:fuente.contorno},0)||Math.hypot(x-p.x,z-p.z)<5)return false
  }
  return true
 }
 function agente(x,z,arma,nivel){
  const e=enemigos.crear({nombre:'Policía',persona:'policia01',x,z,arma,vida:80+nivel*15,precision:.75+nivel*.07,color:'#5ab1ff'})
  e.persigue=true;e.policia=true;e.radioVision=75
  e.parar=()=>estrellas<=2&&!p.seat?1.6:p.seat?6:9
  e.dispara=()=>estrellas>=3||!!p.seat||!!armado?.()
  return e
 }
 // Relevar la figura de ambientación por un solo actor de la persecución.
 function incorporar(q){
  if(q.agente)return q.agente
  const e=agente(q.x,q.z,'beretta92',1)
  enemigos.activar(e,true);e.a=q.a;e.puesto=q
  q.g.visible=false;q.agente=e;q.alarma=0
  guardias.push(e)
  return e
 }
 // Verificar un corredor continuo delante del jugador. El retén se
 // desplaza hacia un borde para dejar al menos un carril de escape.
 function reten(){
  const fuente=basePatrulla()
  if(!fuente)return false
  const u=Math.sin(p.a),v=Math.cos(p.a),caja={contorno:fuente.contorno}
  const distancia=Math.min(95,Math.max(48,p.v*4.3))
  for(let d=6;d<distancia;d+=5){
   if(calleCercana(p.x+d*u,p.z-d*v)[0]>-.65)return false
  }
  for(let d=distancia;d<distancia+24;d+=6){
   const X=p.x+u*d,Z=p.z-v*d
   const [borde,,eje]=calleCercana(X,Z)
   if(!(borde<-.9)||Math.abs(Math.cos(eje-p.a))<.94)continue
   for(const lado of [1,-1]){
    const a=p.a+lado*1.08,x=X+lado*v*.95,z=Z+lado*u*.95
    const libreX=X-lado*v*3.65,libreZ=Z-lado*u*3.65
    if(calleCercana(libreX,libreZ)[0]>-1.1||cabeAuto(libreX,libreZ,p.a,caja,0))continue
    if(calleCercana(x+lado*v*2,z+lado*u*2)[0]>-.45||cabeAuto(x,z,a,caja,0)||p.movilidad?.invade(caja,x,z,a,true,0))continue
    return nuevaPatrulla(false,false,{x,z,a,reten:true},fuente)
   }
  }
  return false
 }
 function nuevaPatrulla(enMarcha,segunda,cierre,modelo){
  const fuente=modelo||basePatrulla()
  if(!fuente)return false
  let punto=enMarcha?ruta.salida(fuente,segunda):cierre,rumbo=punto?.a??0,llegada=0
  if(!enMarcha&&!cierre){
   // Para la llegada a pie, preferir un punto con vía libre para frenar.
   busca:for(let i=0;i<6;i++){
    const q=puntoDeCalle(26,60,fuente)
    if(!q)continue
    punto??=q;rumbo=punto.a
    for(const L of [28,16])for(const a of [q.a,q.a+Math.PI])if(camino(q,a,L,fuente)){punto=q;rumbo=a;llegada=L;break busca}
   }
  }
  if(!punto)return false
  const g=carroPolicia(fuente)
  if(!g)return false
  const armas=ARMAS_NIVEL[estrellas]
  // Los policías vienen adentro; se bajan al detenerse el carro.
  const agentes=[0,1].map(i=>agente(punto.x,punto.z,armas[i]??armas[0],estrellas))
  const q={...punto,a:rumbo,contorno:fuente.contorno,nivel:punto.nivel||0,g,agentes,sirena:ruidos.sirena(),t:0,llegada,fin:{x:punto.x,z:punto.z}}
  if(enMarcha){situar(q);llego=true}
  else moverPatrulla(q,0)
  patrullas.push(q)
  return true
 }
 function situar(q){
  q.suelo=altura(q.x,q.z)+q.nivel+.187
  q.g.position.set(q.x,q.suelo,q.z);q.g.rotation.set(0,-q.a,0)
 }
 // Posición durante la llegada, frenando parejo: falta L·(1-t/T)² con T=√(2L/a).
 function moverPatrulla(q,dt){
  const T=Math.sqrt(2*q.llegada/FRENO)
  q.llega=Math.min(T,(q.llega||0)+dt)
  const falta=q.llegada?q.llegada*(1-q.llega/T)**2:0
  q.x=q.fin.x-Math.sin(q.a)*falta;q.z=q.fin.z+Math.cos(q.a)*falta
  situar(q)
  if(falta>0||q.bajaron)return
  desembarcar(q)
 }
 function desembarcar(q){
  // Detenida: conductor por la izquierda y copiloto por la derecha, en las
  // puertas delanteras; si un lado da contra algo, ambos por el otro.
  q.bajaron=true;llego=true
  const fx=Math.sin(q.a),fz=-Math.cos(q.a),rx=Math.cos(q.a),rz=Math.sin(q.a)
  const libre=lado=>!bloqueo(q.x+rx*lado*1.7,q.z+rz*lado*1.7,.3,q)
  q.agentes.forEach((e,i)=>{
   let lado=i?1:-1,atras=0
   if(!libre(lado)&&libre(-lado)){lado=-lado;atras=i*.9}
   e.x=q.x+rx*lado*1.02+fx*(.3-atras);e.z=q.z+rz*lado*1.02+fz*(.3-atras)
   enemigos.activar(e,true)
   e.rastroX=avisoX;e.rastroZ=avisoZ
   e.a=Math.atan2(rx*lado,-rz*lado)
   e.salir={ux:rx*lado,uz:rz*lado,t:.6}
  })
 }
 function quitarPatrulla(q){
  q.sirena.parar()
  scene.remove(q.g)
  // La carrocería comparte geometrías y acabados con el auto original.
  for(const recurso of q.g.userData.recursos)recurso.dispose()
  for(const e of q.agentes)enemigos.quitar(e)
  patrullas.splice(patrullas.indexOf(q),1)
 }

 function actualizar(dt,quieto){
  if(!estrellas)return
  if(salud.muerto){limpiar();return}
  // Patrullas: balizas, sirena y limpieza de las que quedaron lejos
  ruta.registrar()
  const radio=llego&&sinVer===0
  let equipos=0,enRuta=0,visto=false,alcance=false
  function revisar(e){
   if(!enemigos.vivo(e)||e.salir)return
   if(e.ve)visto=true
   if(!p.seat&&quieto&&!alcance&&Math.hypot(e.x-p.x,e.z-p.z)<2.4&&accesible(e))alcance=true
  }
  for(const e of guardias)revisar(e)
  for(let i=patrullas.length-1;i>=0;i--){
   const q=patrullas[i]
   q.t+=dt
   if(!q.bajaron){
    if(q.seguimiento){
     const bajar=ruta.avanzar(q,dt,estrellas,radio)
     situar(q)
     if(q.seguimiento.ve)visto=true
     if(bajar)desembarcar(q)
     else enRuta++
    }else moverPatrulla(q,dt)
   }
   const on=Math.floor(q.t*4)%2
   q.g.userData.roja.visible=!!on;q.g.userData.azul.visible=!on
   q.sirena.mover(q.g.position.x,q.g.position.z)
   const d=Math.hypot(q.g.position.x-p.x,q.g.position.z-p.z)
   if(d>170){quitarPatrulla(q);continue}
   if(!q.bajaron||q.agentes.some(enemigos.vivo))equipos++
   else{
    // No retirar el coche bajo la animación de caída ni agotar los cupos.
    q.inactiva=(q.inactiva||0)+dt
    if(q.inactiva>6){quitarPatrulla(q);continue}
   }
   for(const e of q.agentes)revisar(e)
  }
  desdeAviso+=dt
  if(visto){
   avisoX=p.x;avisoZ=p.z
   for(const e of enemigos.lista)if(e.policia&&enemigos.vivo(e)){e.rastroX=avisoX;e.rastroZ=avisoZ}
  }
  // Evitar una búsqueda eterna si no hay calzada donde llegue una patrulla.
  if(visto||!llego&&desdeAviso<8)sinVer=0
  else sinVer+=dt
  if(sinVer>8+estrellas*4)return limpiar(tr('Les perdiste el rastro a los tombos'))
  espera-=dt
  // Una baja pide un relevo al último lugar comunicado, incluso sin testigos
  // vivos. Si el jugador se oculta, el aviso no se repite indefinidamente.
  const enMarcha=!!p.seat&&Math.abs(p.v)>2
  if(enMarcha&&visto&&!enRuta)espera=Math.min(espera,1)
  if(enMarcha&&estrellas>=2&&visto&&p.v>6&&!p.seat.avion&&Math.abs(p.nivel||0)<.35){
   proximoCierre-=dt
   if(proximoCierre<=0&&patrullas.length<6&&!patrullas.some(q=>q.reten)){
    const colocado=reten()
    proximoCierre=colocado?32-3*estrellas:1.25
    if(colocado)say(tr('Bloqueo policial adelante'))
   }
  }
  // Un equipo a pie no debe impedir que salga la primera unidad móvil.
  // Con dos en ruta basta, incluso a cinco estrellas.
  const falta=enMarcha?enRuta<Math.min(2,estrellas):equipos<estrellas
  const comunicado=enMarcha?sinVer===0:sinVer<2||refuerzo
  if(espera<=0&&falta&&patrullas.length<6&&comunicado){
   if(nuevaPatrulla(enMarcha,enRuta>0)){espera=Math.max(5,14-estrellas*2);refuerzo=false}
   else espera=.75
  }
  if(alcance){
   captura+=dt
   if(captura>1.4){
    const multa=Math.round(arsenal.plata*.15/100)*100
    if(multa)arsenal.sumar(-multa)
    limpiar(multa?tr('¡Te capturaron! Pagaste {plata} de multa',{plata:pesos(multa)}):tr('¡Te capturaron!'))
    alCapturar?.()
    return
   }
  }else captura=0
  pintar()
 }

 // Radio potencial de detección. Las paredes todavía cortan la visión.
 function radar(g,proyectar,s,plano=1){
  if(!estrellas)return
  g.save()
  function disco(x,z,radio,ve,color){
   const [u,v]=proyectar(x,z),r=radio*s
   if(r>0){
    g.beginPath();g.ellipse(u,v,r,r*plano,0,0,Math.PI*2)
    g.fillStyle=color+'14';g.fill()
    g.setLineDash(ve?[]:[5,5]);g.strokeStyle=color+'bf';g.lineWidth=1.8;g.stroke()
   }
   g.setLineDash([]);g.beginPath();g.arc(u,v,5,0,Math.PI*2)
   g.fillStyle=color;g.fill();g.lineWidth=1.5;g.strokeStyle='#fff';g.stroke()
  }
  for(const q of patrullas){
   const busca=!q.bajaron&&q.seguimiento
   disco(q.g.position.x,q.g.position.z,busca?ruta.radioVision:0,busca?.ve,q.reten?'#ff694c':busca?.ve?'#ff526a':'#519aff')
  }
  for(const e of enemigos.lista)if(e.policia&&!e.salir&&enemigos.vivo(e))disco(e.x,e.z,e.radioVision||75,e.ve,e.ve?'#ff526a':'#519aff')
  if(sinVer>.2){
   const [x,y]=proyectar(avisoX,avisoZ)
   g.strokeStyle='#ffbd59';g.lineWidth=2.5;g.beginPath()
   g.moveTo(x-6,y-6);g.lineTo(x+6,y+6);g.moveTo(x-6,y+6);g.lineTo(x+6,y-6);g.stroke()
  }
  g.restore()
 }
 return {
  crimen,limpiar,actualizar,incorporar,radar,
  get estrellas(){return estrellas},
  // Para el taller: hay policías cerca que todavía te siguen el rastro
  get visto(){return estrellas>0&&sinVer<3},
  // Para el minimapa: patrullas en azul
  mini(map,scale,punto){for(const q of patrullas)punto(map,p,q.g.position.x,q.g.position.z,scale,q.reten?'#ff694c':'#3d7dff')}
 }
}
