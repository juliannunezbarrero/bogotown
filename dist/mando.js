// Mando estándar (Xbox y compatibles, Gamepad API) con los controles de GTA V. Tiene estado
// propio y no escribe en las teclas: soltar uno no anula al otro. Se lee una vez por cuadro,
// también en pausa y con menús abiertos.
import {tr} from './idioma.js'
import {usando,usar,glifo} from './leyendas.js'
import {mandoTeclado} from './mandoTeclado.js'
import {perfiles} from './mandoPerfiles.js'
const {abs,hypot,max,min}=Math
const A=0,B=1,X=2,Y=3,LB=4,RB=5,LT=6,RT=7,VISTA=8,MENU=9,L3=10,R3=11,ARRIBA=12,ABAJO=13,IZQ=14,DER=15
// Zona muerta de las palancas; con teclado o ratón deben pasar de DESPIERTA, y así la deriva no cuenta.
const ZONA=.15,DESPIERTA=.35

// Paneles que toman el mando, del que va encima al de debajo: el panel, lo que lo cierra y el foco inicial.
const MENUS=[
 ['#tecladoMando'],['#creditos','#creditos .cerrar','.cerrar'],['#finPartida','#finPartida button'],['#help','#close','#close'],['#barrio','#cerrarMapa'],
 ['#tienda','#tienda .salir'],['#ropa','#ropa .salir'],['#taller','#taller .salir'],['#casa','#casa .salir'],
 ['#charla','#charla .no','.si'],['#chat form','#chat .cerrar'],['#enLinea','#abrirSala','.entrar'],
 ['#loading']
]
const linea=(botones,texto)=>'<span>'+botones.split(' ').map(glifo).join('')+' '+texto+'</span>'
function leyendaDe(cual){
 const menu=()=>linea('A',tr('Elegir'))+linea('B',tr('Volver'))+linea('↕',tr('Mover'))
 if(cual==='menu')return menu()
 if(cual==='pausa')return menu()+linea('R',tr('Desplazar'))
 if(cual==='carga')return linea('A',tr('Elegir'))+linea('↕',tr('Mover'))
 if(cual==='teclado')return linea('A',tr('Elegir'))+linea('X',tr('Borrar'))+linea('Y',tr('Espacio'))+linea('Menu',tr('Aceptar'))+linea('B',tr('Cerrar'))
 if(cual==='duda')return linea('A',tr('Viajar'))+linea('B',tr('Quedarme'))
 const foto=cual.startsWith('foto')
 return (foto?'':linea('L',tr('Mover'))+linea('RT LT',tr('Zoom')))+linea('A',tr('Elegir'))+linea('↕',tr('Destinos'))+
  linea('LB RB',tr('Vista'))+(foto?'':linea('L3',tr('Mi posición')))+
  (cual.endsWith('Sel')?linea('X',tr('Marcar'))+linea('Y',tr('Viajar')):'')+linea('B',tr('Cerrar'))
}

// Zona muerta radial, reescalada para que al salir de ella se empiece desde cero.
export function zonaMuerta(x,y,sale){
 const r=hypot(x,y),k=r>ZONA?min(1,(r-ZONA)/(1-ZONA))/r:0
 sale.x=x*k;sale.y=y*k
 return sale
}

// De la página y no de cada mando(): la carga y el juego tienen el suyo y comparten el panel de créditos.
let vuelta=null
export function mando(doc,a){
 const ventana=doc.defaultView,p=a.p
 // px, py: dónde estaba la palanca la última vez que contó como entrada.
 const izq={x:0,y:0,px:0,py:0},der={x:0,y:0,px:0,py:0},vuelo={gas:0,timon:0,cabeceo:0,alabeo:0,freno:false}
 const mapa={lx:0,ly:0,rx:0,ry:0,zoom:0,dx:0,dy:0,a:0,b:0,x:0,y:0,lb:0,rb:0,l3:0,menu:0}
 // antes: botón hundido. bloqueado: se ignora hasta soltarlo. nuevo: se hundió en este cuadro.
 // heredado: venía hundido al abrirse el menú.
 const antes=new Uint8Array(17),bloqueado=new Uint8Array(17),nuevo=new Uint8Array(17),heredado=new Uint8Array(17)
 let hay=true,raro=null,activo=-1,puesto=false,bloquear=false,montado=false,camino=0,cuando=0
 // sosten: lo que falta para que la cruceta izquierda abra la rueda de la radio. rueda: la abrió el mando.
 let sosten=0,rueda=false
 let menu=null,foco=null,clave=null,fx=0,fy=0,direccion=0,espera=0,sostenido=0,leyendo=null
 const s={f:0,side:0,correr:false,freno:false,vuelo,leer,soltar}
 const admite=perfiles(ventana.navigator),teclado=mandoTeclado(doc),creditos=doc.querySelector('#creditos')
 mapa.escribir=campo=>teclado.abrir(campo)
 ventana.addEventListener('gamepadconnected',()=>{hay=true})

 function modo(mando){
  camino=0
  if(usando===mando&&doc.body.classList.contains('mando')===mando)return
  usar(mando);doc.body.classList.toggle('mando',mando)
 }
 doc.addEventListener('keydown',e=>{
  modo(false)
  if(e.key==='Escape'&&!creditos.hidden){cerrarCreditos();e.stopPropagation();return}
  const campo=teclado.campo
  if(!campo)return
  // Teclado de verdad con el de pantalla abierto: se cierra y la tecla llega al campo.
  teclado.cerrar();e.stopPropagation()
  campo.dispatchEvent(new e.constructor('keydown',e))
 },true)
 // Al soltar y no al hundir: cambiar de leyendas mueve botones, y el clic debe caer donde se apuntó.
 const otro=()=>modo(false)
 doc.addEventListener('pointerup',otro,true);doc.addEventListener('pointercancel',otro,true)
 // También al soltar la tecla: el mapa se queda con algunas al hundirlas.
 doc.addEventListener('keyup',otro,true)
 // Con mando, los créditos se abren dentro del juego: el navegador puede bloquear otra pestaña.
 function abrirCreditos(src){
  if(creditos.hidden)vuelta=doc.activeElement
  let papel=creditos.querySelector('iframe')
  if(!papel){papel=doc.createElement('iframe');papel.title=tr('Créditos y datos');creditos.append(papel)}
  papel.src=src;creditos.hidden=false
 }
 // El foco regresa a quien los abrió.
 function cerrarCreditos(){creditos.hidden=true;vuelta?.focus()}
 doc.addEventListener('click',e=>{
  const enlace=usando&&e.target.closest?.('a[href="datos.html"],a[href="autos/creditos.html"]')
  if(enlace&&!e.defaultPrevented){e.preventDefault();abrirCreditos(enlace.getAttribute('href'))}
 },true)
 creditos.onclick=e=>{
  const b=e.target.closest('button')
  if(b?.dataset.src)abrirCreditos(b.dataset.src)
  else if(b)cerrarCreditos()
 }
 // Un roce del ratón no cambia las leyendas: hay que moverlo unos píxeles.
 doc.addEventListener('mousemove',e=>{
  if(!usando)return
  if(e.timeStamp-cuando>300)camino=0
  cuando=e.timeStamp;camino+=abs(e.movementX||0)+abs(e.movementY||0)
  if(camino>8)modo(false)
 },true)

 function quieto(){
  s.f=s.side=vuelo.gas=vuelo.timon=vuelo.cabeceo=vuelo.alabeo=0
  s.correr=s.freno=vuelo.freno=false
  a.atacar(false,false)
  sosten=0
  if(rueda){rueda=false;a.radio.cerrar()}
 }
 // Lo que siga hundido no vuelve a actuar hasta soltarlo.
 function soltar(){quieto();bloquear=true}
 function aprieta(g){
  for(let i=0;i<g.buttons.length;i++)if(g.buttons[i].pressed)return true
  return false
 }
 function conectado(){
  if(!hay)return null
  // Sin Gamepad API, o bloqueada por el sitio que lo enmarca, se juega igual con lo demás.
  let lista;try{lista=ventana.navigator.getGamepads()}catch{hay=false;return null}
  let alguno=false,actual=null,otro=null
  for(let i=0;i<lista.length;i++){
   const g=lista[i]
   if(!g?.connected)continue
   if(!admite(g)){alguno=true;continue}
   if(g.index===activo)actual=g
   else if(!otro||!aprieta(otro)&&aprieta(g))otro=g
  }
  // Manda el último en el que se apretó algo. Si es uno solo que el sistema muestra dos veces, no salta de uno a otro.
  if(actual&&!(otro&&aprieta(otro)&&!aprieta(actual)))return actual
  // Si se fue el que mandaba, este cuadro queda sin mando: suelta todo y pausa aunque haya otro.
  if(!actual&&activo>=0){activo=-1;return null}
  if(otro){activo=otro.index;return otro}
  // Uno que no se admite no va a servir después: se avisa una vez y no se vuelve a buscar hasta que llegue otro.
  hay=false;if(alguno)raro??=true
  return null
 }
 function palanca(x,y,sale){
  const r=hypot(x,y)
  if(r>DESPIERTA&&abs(x-sale.px)+abs(y-sale.py)>.2){modo(true);sale.px=x;sale.py=y}
  else if(r<=DESPIERTA)sale.px=sale.py=0
  if(usando||r>DESPIERTA)zonaMuerta(x,y,sale)
  else sale.x=sale.y=0
 }
 function leer(dt){
  const g=conectado()
  if(!g){
   if(puesto){
    const jugando=usando&&!menu&&a.disponible()
    puesto=false;quieto();salir();teclado.cerrar();modo(false)
    antes.fill(0);bloqueado.fill(0);bloquear=false
    if(jugando)a.desconectado()
   }
   if(raro&&a.disponible()){raro=false;a.incompatible()}
   return
  }
  if(doc.hidden||!doc.hasFocus()||!a.disponible()){soltar();leyenda(null);return}
  if(!puesto){puesto=true;a.avisar()}
  for(let i=0;i<17;i++){
   const b=g.buttons[i],d=b&&(b.pressed||b.value>.1)?1:0
   if(!d)bloqueado[i]=heredado[i]=0
   else if(bloquear)bloqueado[i]=antes[i]=1
   nuevo[i]=d&&!antes[i]?1:0
   antes[i]=d
   // Sólo cuenta como entrada apretar: un botón mantenido no le quita el turno al teclado.
   if(nuevo[i])modo(true)
  }
  bloquear=false
  palanca(g.axes[0],g.axes[1],izq);palanca(g.axes[2],g.axes[3],der)
  if(teclado.campo&&!teclado.campo.getClientRects().length)teclado.cerrar()
  for(let i=0;i<MENUS.length;i++){
   const raiz=doc.querySelector(MENUS[i][0])
   // Con la interfaz oculta, lo que vive en ella no se ve.
   if(raiz&&!raiz.hidden&&!(a.limpia()&&raiz.closest('#hud'))){enMenu(MENUS[i],raiz,g,dt);return}
  }
  if(menu)salir()
  jugar(g,dt)
 }
 function salir(){menu=null;resaltar(null);leyenda(null)}

 const gatillo=(g,i,ignorado)=>antes[i]&&!ignorado[i]?max(0,(g.buttons[i].value-.1)/.9):0
 const hundido=i=>antes[i]&&!bloqueado[i]
 function jugar(g,dt){
  const carro=!!p.seat,avion=!!p.seat?.avion
  // Al bajarse, el gatillo con que se aceleraba no debe disparar.
  if(montado&&!carro)bloqueado.set(antes)
  montado=carro
  if(nuevo[B]&&a.limpia()){bloqueado[B]=1;a.interfaz()}
  if(nuevo[MENU])return a.pausa()
  if(nuevo[ARRIBA])return a.mapa()
  const lt=gatillo(g,LT,bloqueado),rt=gatillo(g,RT,bloqueado),apunta=!carro&&lt>.25
  s.f=!carro?0-izq.y:avion?0:rt-lt
  s.side=avion?0:izq.x
  s.correr=!carro&&!!hundido(A)
  s.freno=carro&&!avion&&!!hundido(RB)
  // Palanca hacia atrás sube la nariz, como la flecha abajo.
  vuelo.gas=avion?rt-lt:0
  vuelo.cabeceo=avion?izq.y:0
  vuelo.alabeo=avion?izq.x:0
  vuelo.timon=avion?!!hundido(RB)-!!hundido(LB):0
  vuelo.freno=avion&&lt>.1
  a.atacar(!carro&&(rt>.25||!!hundido(B)),apunta)
  // Respuesta cuadrática: fina cerca del centro. En píxeles de ratón por segundo.
  const r=hypot(der.x,der.y)*(apunta?.4:1)
  // En un vehículo con radio, la cruceta izquierda es la de la radio, como en GTA V: un toque pasa a la siguiente
  // y sostenida abre la rueda. Ocultar la interfaz queda en la pausa.
  if(nuevo[IZQ]){if(a.radio?.hay())sosten=.25;else a.interfaz()}
  if(sosten){
   if(!hundido(IZQ)){sosten=0;a.radio.siguiente()}
   else if(!a.radio.hay())sosten=0
   else if((sosten-=dt)<=0){sosten=0;rueda=a.radio.abrir()}
  }
  if(rueda){
   // La pudieron cerrar el dedo o la pausa.
   if(!a.radio.abierta)rueda=false
   else if(!a.radio.hay()){rueda=false;a.radio.cerrar()}
   else if(!hundido(IZQ)){rueda=false;a.radio.confirmar()}
   else a.radio.palanca(der.x,der.y,dt)
  }
  if(r&&!a.radio?.abierta)a.mirar(der.x*r*1300*dt,der.y*r*850*dt)
  if(nuevo[VISTA])a.camara()
  if(nuevo[R3])a.panorama()
  if(nuevo[ABAJO])a.camello()
  if(carro){if(nuevo[L3]&&!avion)a.pito()}
  else{
   if(nuevo[X])a.saltar()
   if(nuevo[LB])a.arma()
  }
  if(nuevo[Y]||nuevo[DER])a.usar()
 }

 // ---- Menús: un solo recorrido de foco para todos ----
 // Los enlaces a otros sitios quedan fuera: el navegador no deja abrirlos con el mando.
 const sirve=e=>!e.disabled&&!e.getAttribute('href')?.startsWith('http')&&(e.checkVisibility?.()??true)
 const opciones=raiz=>Array.from(raiz.querySelectorAll('button,summary,input,a[href]')).filter(sirve)
 // Para volver al mismo control cuando una tienda repinta el panel.
 const firma=e=>e.id||(e.getAttribute('class')||'')+JSON.stringify(e.dataset)
 function resaltar(e){
  if(foco===e)return
  if(foco){foco.classList.remove('foco-mando');if(!e)foco.blur()}
  foco=e
  if(!e)return
  clave=firma(e);e.classList.add('foco-mando');e.focus({preventScroll:true});e.scrollIntoView?.({block:'nearest'})
  const r=e.getBoundingClientRect()
  fx=(r.left+r.right)/2;fy=(r.top+r.bottom)/2
 }
 function cercano(lista){
  let mejor=null,menor=Infinity
  for(const e of lista){
   const r=e.getBoundingClientRect(),d=hypot((r.left+r.right)/2-fx,(r.top+r.bottom)/2-fy)
   if(d<menor){menor=d;mejor=e}
  }
  return mejor
 }
 // El control más cercano en esa dirección; cuenta más estar en la misma fila o columna.
 function vecino(lista,de,dx,dy){
  const o=de.getBoundingClientRect()
  let mejor=null,menor=Infinity
  for(const e of lista){
   if(e===de)continue
   const r=e.getBoundingClientRect()
   const lado=(r.left+r.right-o.left-o.right)/2,alto=(r.top+r.bottom-o.top-o.bottom)/2
   const avance=dx?lado*dx:alto*dy
   if(avance<=1)continue
   const hueco=dx?max(0,r.top-o.bottom,o.top-r.bottom):max(0,r.left-o.right,o.left-r.right)
   // A los lados manda la fila: saltar a otra sólo si en la propia no hay nada.
   const v=avance+hueco*(dx?20:3)+abs(dx?alto:lado)*.2
   if(v<menor){menor=v;mejor=e}
  }
  return mejor
 }
 function leyenda(cual){
  if(cual===leyendo)return
  leyendo=cual
  const nodo=doc.querySelector('#leyenda')
  nodo.hidden=!cual
  if(cual)nodo.innerHTML=leyendaDe(cual)
 }
 function enMenu([,cerrar,inicial],raiz,g,dt){
  quieto();bloqueado.set(antes)
  const enMapa=raiz.id==='barrio'
  // ±2 arriba y abajo, ±1 a los lados. En el mapa la palanca mueve el cursor y no el foco.
  const dy=antes[ABAJO]-antes[ARRIBA]||(!enMapa&&(izq.y>.5)-(izq.y<-.5))
  const dx=antes[DER]-antes[IZQ]||(!enMapa&&(izq.x>.5)-(izq.x<-.5))
  const hacia=dy*2||dx
  let mueve=0
  if(menu!==raiz){
   resaltar(null);menu=raiz;clave=null;heredado.set(antes)
   // Lo que ya venía hundido no mueve nada; lo que se aprieta en este cuadro, sí.
   direccion=hacia;espera=Infinity
   if(nuevo[ARRIBA]||nuevo[ABAJO]||nuevo[IZQ]||nuevo[DER])mueve=hacia
  }else if(hacia!==direccion){mueve=direccion=hacia;espera=.35;sostenido=0}
  else if(hacia&&(sostenido+=dt,(espera-=dt)<=0)){mueve=hacia;espera=enMapa&&sostenido>1.5?.03:.09}
  if(!usando)return
  if(enMapa){
   mapa.lx=izq.x;mapa.ly=izq.y;mapa.rx=der.x;mapa.ry=der.y
   mapa.zoom=gatillo(g,RT,heredado)-gatillo(g,LT,heredado)
   mapa.dy=abs(mueve)===2?mueve/2:0;mapa.dx=abs(mueve)===1?mueve:0
   mapa.a=nuevo[A];mapa.b=nuevo[B];mapa.x=nuevo[X];mapa.y=nuevo[Y]
   mapa.lb=nuevo[LB];mapa.rb=nuevo[RB];mapa.l3=nuevo[L3];mapa.menu=nuevo[MENU]
   leyenda(a.enMapa(dt,mapa)||null)
   return
  }
  leyenda(raiz.id==='help'||raiz===creditos?'pausa':raiz.id==='tecladoMando'?'teclado':raiz.id==='loading'?'carga':'menu')
  const escribiendo=raiz.id==='tecladoMando'
  if(escribiendo){
   if(nuevo[X])teclado.pulsar('borrar')
   if(nuevo[Y])teclado.pulsar('espacio')
   if(nuevo[MENU]){teclado.pulsar('aceptar');return}
   if(nuevo[B]){teclado.cerrar();return}
  }else if(raiz===creditos){
   if(nuevo[MENU]){cerrarCreditos();return}
   creditos.querySelector('iframe')?.contentWindow?.scrollBy(0,der.y*900*dt)
  }else if(nuevo[MENU]){a.pausa();return}
  if(nuevo[B]){
   // En la pausa, primero se cierra la sección abierta.
   const abierta=foco?.closest('details[open]')
   if(abierta){abierta.open=false;resaltar(abierta.querySelector('summary'))}
   else if(cerrar)doc.querySelector(cerrar)?.click()
   return
  }
  // Sin foco (menú recién abierto o panel repintado) se pone antes de atender el botón.
  if(!foco?.isConnected||!raiz.contains(foco)||!sirve(foco)){
   const lista=opciones(raiz)
   let e
   if(clave===null){
    const actual=lista.indexOf(doc.activeElement)
    e=actual<0?inicial&&raiz.querySelector(inicial):lista[actual]
    if(!e||!sirve(e))e=lista.find(q=>!q.classList.contains('salir'))||lista[0]
   }else{
    const mismos=lista.filter(q=>firma(q)===clave)
    e=cercano(mismos.length?mismos:lista)
   }
   resaltar(e||null)
   if(!e)return
  }
  // El stick derecho desplaza los textos largos.
  if(der.y)(raiz.querySelector('#panel')||raiz).scrollBy(0,der.y*900*dt)
  if(mueve){
   const lateral=abs(mueve)===1
   if(foco.type==='range'&&lateral){
    if(mueve>0)foco.stepUp();else foco.stepDown()
    foco.dispatchEvent(new Event('input'));foco.dispatchEvent(new Event('change'))
   }else{
    const lista=opciones(raiz)
    let e=vecino(lista,foco,lateral?mueve:0,lateral?0:mueve/2)
    if(e){
     // Como con las flechas: dentro del grupo mover elige; al entrar, va a la opción marcada.
     const grupo=e.type==='radio'&&foco.type==='radio'&&e.name===foco.name
     if(e.type==='radio'&&!grupo)e=lista.find(q=>q.type==='radio'&&q.name===e.name&&q.checked)||e
     resaltar(e)
     if(grupo)e.click()
    }
   }
  }
  if(nuevo[A]){
   if(foco.type==='text'||foco.type==='search')teclado.abrir(foco)
   else foco.click()
  }
 }
 return Object.assign(s,{salir})
}

// La carga es anterior al juego: idioma, créditos y «Volver a intentar» se atienden desde aquí.
export function mandoCarga(doc){
 const carga=doc.querySelector('#loading'),estado=doc.querySelector('#status'),nada=()=>{}
 const m=mando(doc,{p:{},disponible:()=>true,limpia:()=>false,avisar:nada,incompatible:nada,desconectado:nada,atacar:nada,pausa:nada})
 let jugado=false,abierto=false,andando=false
 // Sólo gasta cuadros con la portada a la vista.
 function paso(){
  andando=!carga.hidden
  if(!andando)jugado=true
  // Al viajar también sale la portada, pero ahí no hay nada que elegir salvo que falle.
  if(!carga.hidden&&(!jugado||estado.querySelector('a'))){abierto=true;m.leer(1/60)}
  else if(abierto){abierto=false;m.salir()}
  if(andando)doc.defaultView.requestAnimationFrame(paso)
 }
 new MutationObserver(()=>{if(!andando)paso()}).observe(carga,{attributes:true,attributeFilter:['hidden']})
 paso()
}
