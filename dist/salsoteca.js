// La Clave, salsoteca de la Zona Rosa: se entra hablando con quien cuida la
// puerta. Adentro se baila siguiendo la canción, se pide en la barra y el DJ
// cambia de ritmo. El local está en interiorSalsoteca.js, las luces y la gente
// en pistaSalsoteca.js y la cuenta del baile en retoBaile.js.
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {doble,glifo} from './leyendas.js'
import {visita,atender,volverAlAnden} from './visita.js'
import {CANCIONES,tocadiscos} from './musicaSalsoteca.js'
import {reto} from './retoBaile.js'

const TONO='#ff3d7a',LEMA='Salsa, cumbia y pista hasta tarde.'
const PORTERO={nombre:'Wílmer',modelo:0,persona:'hombre04',x:302,z:796}
export const CARTA=[
 {id:'agua',nombre:'Agua',precio:3000,vida:10},
 {id:'lulada',nombre:'Lulada',precio:8000,vida:30},
 {id:'aguapanela',nombre:'Aguapanela con queso',precio:9000,vida:40},
 {id:'picada',nombre:'Picada para la mesa',precio:28000,vida:100}
]
// La misma canción vuelve a pagar a los diez minutos.
const DESCANSO=600000
const TECLAS={ArrowLeft:0,KeyA:0,ArrowDown:1,KeyS:1,ArrowUp:2,KeyW:2,ArrowRight:3,KeyD:3}
const COLORES=['#ff3d7a','#46d8ff','#ffb44d','#8dff7a'],GIROS=[Math.PI,Math.PI/2,-Math.PI/2,0],VISTA=2 // segundos que se ve venir una flecha

// contexto: el AudioContext, o null en silencio. palanca: el stick izquierdo
// de un mando, {f,side}. vida: la del jugador, de 0 a 100.
export function salsoteca({hud,say,gente,liberar,alPagar,curar,vida,contexto,palanca,p,mundo}){
 const estilo=document.createElement('style')
 estilo.textContent=`#salsoteca{right:max(14px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);width:min(400px,94vw);max-height:84vh;overflow:auto;pointer-events:auto;
  background:#170a14ef;border:2px solid ${TONO};border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #salsoteca header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #salsoteca h3{margin:0;font-size:18px;color:#ffc2d6}#salsoteca .plata{font-weight:700;color:var(--lime)}#salsoteca p{margin:0 0 10px}
  #salsoteca .fila{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding:7px 0;border-top:1px solid #ffffff14}
  #salsoteca .fila small{display:block;opacity:.65;font-size:12px}
  #salsoteca button{padding:6px 12px;border-radius:16px;background:${TONO};color:#2a0614;font-weight:600;min-width:78px}
  #salsoteca button:disabled{background:#ffffff1a;color:#fff9;cursor:default}#salsoteca .salir{background:#ffffff26;color:#fff;min-width:0}
  #baile{right:max(5vw,env(safe-area-inset-right));top:84px;width:270px;height:min(420px,calc(100vh - 110px));pointer-events:auto;touch-action:none;border-radius:18px}
  body.bailando #accion73,body.bailando #hint,body.bailando #mini,body.bailando #misiones,body.bailando #mision,body.bailando #camello,body.bailando #pad{visibility:hidden}
  @media(max-width:710px){#salsoteca{font-size:12px;padding:12px;left:50%;right:auto;transform:translate(-50%,-50%)}#baile{right:auto;left:50%;top:auto;bottom:12px;transform:translateX(-50%);height:44vh}body.bailando #action{bottom:calc(44vh + 24px)}}
  @media(max-height:480px){#baile{top:4vh;height:92vh}}`
 document.head.appendChild(estilo)
 const caja=document.createElement('div');caja.id='salsoteca';caja.hidden=true
 for(const e of ['pointerdown','click'])caja.addEventListener(e,e=>e.stopPropagation())
 const lienzo=document.createElement('canvas');lienzo.id='baile';lienzo.hidden=true
 hud.appendChild(caja);hud.appendChild(lienzo)

 // uso: qué se está usando adentro. baile: el reto en curso. panel: 'barra', 'dj' o 'fin'.
 let sala=null,uso=null,baile=null,panel=null,cuerpo=null
 const disco=tocadiscos(contexto),pagadas=new Map()
 const portero=gente.crear({...PORTERO,color:0xff3d7a,etiqueta:tr('Entrar a {lugar}',{lugar:'La Clave'}),alHablar(){local.entrar(this,'salsoteca')}})
 const local=visita({mundo,p,say,
  async preparar(interior){
   if(!sala){
    const {pista,OBSTACULOS}=await import('./pistaSalsoteca.js')
    // Las parejas no se atraviesan. El plano es uno solo y se recorre una vez.
    if(!sala){sala=pista({...mundo,g:interior.g});interior.plano.solidos.push(...OBSTACULOS)}
   }
   await sala.cargar()
  },
  alEntrar(q,interior){atender(q,interior);disco.poner(disco.id);say('La Clave · '+tr(LEMA))},
  alSalir(q){cerrar();disco.parar();sala?.apagar();volverAlAnden(q)},
  alFallar(){say(tr(mundo.puede?.()?'Con la policía detrás no te dejan entrar':'No se pudo abrir el local. Intenta otra vez.'))}})

 // ---- Aviso del andén ----
 // Tablero de dos caras junto al portero. Se arma al acercarse por primera vez.
 let aviso=null
 function anunciar(){
  if(aviso){aviso.visible=portero.g.visible;if(portero.cota==null)aviso.position.y=portero.g.position.y;return}
  if(Math.hypot(portero.x-p.x,portero.z-p.z)>90)return
  const {T,scene}=mundo,c=document.createElement('canvas');c.width=256;c.height=448
  const g=c.getContext('2d');g.fillStyle='#160a12';g.fillRect(0,0,256,448);g.textAlign='center';g.lineJoin='round'
  const neon=(t,y,fuente,color,ancho)=>{g.font=fuente;g.shadowColor=g.strokeStyle=color;g.shadowBlur=20;g.lineWidth=ancho;g.strokeText(t,128,y);g.shadowBlur=0;g.strokeStyle='#fff3f6';g.lineWidth=ancho*.4;g.strokeText(t,128,y)}
  g.strokeStyle=TONO;g.lineWidth=6;g.strokeRect(12,12,232,424)
  neon('La',110,'italic bold 84px Georgia',TONO,7);neon('Clave',196,'italic bold 84px Georgia',TONO,7);neon('SALSA',280,'bold 40px Arial','#46d8ff',4);neon('CUMBIA',330,'bold 40px Arial','#ffb44d',4)
  g.fillStyle='#f3ead7';g.font='22px Arial';g.fillText('entrada libre',128,392)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const cara=new T.MeshBasicMaterial({map}),canto=new T.MeshBasicMaterial({color:0x2a1420})
  aviso=new T.Mesh(new T.BoxGeometry(.72,1.26,.08),[canto,canto,canto,canto,cara,cara]);aviso.name='Aviso de La Clave'
  aviso.geometry.translate(0,.75,0);aviso.userData.sinPiso=true
  aviso.position.set(portero.x-.85,portero.g.position.y,portero.z-1.5);scene.add(aviso)
 }

 // ---- Paneles ----
 function mostrar(cual){panel=cual;pintar();caja.hidden=false;liberar?.()}
 function pintar(){
  if(!panel)return
  const cabeza=t=>`<header><h3>${t}</h3><span class="plata">${pesos(arsenal.plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>`
  if(panel==='barra')caja.innerHTML=cabeza(tr('La barra'))+CARTA.map(q=>`<div class="fila"><div><b>${tr(q.nombre)}</b><small>${pesos(q.precio)} · ${tr('+{n} de vida',{n:q.vida})}</small></div><button data-cosa="${q.id}" ${arsenal.plata<q.precio?'disabled':''}>${tr('Pedir')}</button></div>`).join('')
  else if(panel==='dj')caja.innerHTML=cabeza(tr('La cabina'))+Object.entries(CANCIONES).map(([id,q])=>`<div class="fila"><div><b>${tr(q.nombre)}</b><small>${tr(q.ritmo)}</small></div><button data-cancion="${id}" ${disco.id===id?'disabled':''}>${tr(disco.id===id?'Sonando':'Poner')}</button></div>`).join('')
  else{
   const {nota,mejor,pago,repetida}=baile.final
   caja.innerHTML=cabeza(tr(nota>=.85?'¡Qué tumbao!':nota>=.6?'¡Eso, con ganas!':'Le faltó sabor'))+`<p>${tr('Aciertos {n} % · racha de {r}',{n:Math.round(nota*100),r:mejor})}</p>
    <p>${pago?tr('La casa te paga {plata}.',{plata:pesos(pago)}):tr(repetida?'La casa ya te pagó por esta canción. Pídele otra al DJ o vuelve en un rato.':'Con 60 % o más la casa te paga.')}</p><button data-otra="1">${tr('Otra vez')}</button>`
  }
  caja.querySelector('.salir').onclick=cerrar
  for(const b of caja.querySelectorAll('[data-cosa]'))b.onclick=()=>pedir(b.dataset.cosa)
  for(const b of caja.querySelectorAll('[data-cancion]'))b.onclick=()=>{disco.poner(b.dataset.cancion);pintar()}
  for(const b of caja.querySelectorAll('[data-otra]'))b.onclick=empezar
 }
 function pedir(id){
  const q=CARTA.find(q=>q.id===id)
  if(vida()>=100){say(tr('Estás lleno: no te cabe nada más'));return}
  if(!arsenal.pagar(q.precio))return
  curar(q.vida);alPagar?.();say(tr('{cosa} · +{n} de vida',{cosa:tr(q.nombre),n:q.vida}))
 }
 arsenal.alCambiar(()=>{if(!caja.hidden)pintar()})
 function cerrar(){
  if(!uso)return
  if(baile){cuerpo?.soltar();cuerpo=null;baile=null;ocultar();local.retrato(false)}
  uso=null;panel=null;caja.hidden=true
 }

 // ---- Baile ----
 function empezar(){
  const {ppm,cada}=disco.cancion
  // La primera flecha llega a los tres segundos, al comenzar una frase.
  const desde=Math.ceil((disco.pulso+3*ppm/60)/8)*8
  baile={reto:reto({desde,ppm,cada}),cancion:disco.id,aviso:'',avisoHasta:0,vuelta:-1,energia:.6,tropiezo:0,final:null,stick:-1}
  panel=null;caja.hidden=true;lienzo.hidden=false;document.body.classList.add('bailando');liberar?.()
 }
 function ocultar(){lienzo.hidden=true;document.body.classList.remove('bailando')}
 function golpear(lado){
  if(!baile||baile.final)return
  const antes=baile.reto.racha,r=baile.reto.pulsar(lado,disco.pulso)
  baile.toque=lado;baile.toqueHasta=performance.now()+120
  if(r)avisar(r==='perfecto'?'¡Perfecto!':'¡Bien!')
  else if(antes)tropezar()
  // Cada ocho seguidas, una vuelta.
  if(r&&baile.reto.racha%8===0)baile.vuelta=0
 }
 function avisar(t){baile.aviso=tr(t);baile.avisoHasta=performance.now()+500}
 function tropezar(){avisar('¡Uy!');baile.tropiezo=.5}
 // Antes que el resto del juego: bailando, las flechas no mueven al jugador.
 globalThis.addEventListener?.('keydown',e=>{
  if(!baile||baile.final||!(e.code in TECLAS)||e.metaKey||e.ctrlKey||e.altKey)return
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat)golpear(TECLAS[e.code])
 },true)
 lienzo.addEventListener('pointerdown',e=>{
  e.stopPropagation();e.preventDefault()
  const r=lienzo.getBoundingClientRect();golpear(Math.max(0,Math.min(3,Math.floor((e.clientX-r.left)/r.width*4))))
 })
 function bailar(dt){
  const b=baile,pulso=disco.pulso,ahora=performance.now()
  if(!b.final){
   const s=palanca?.(),lado=!s||Math.max(Math.abs(s.f),Math.abs(s.side))<.6?-1:Math.abs(s.side)>Math.abs(s.f)?(s.side<0?0:3):s.f>0?2:1
   if(lado>=0&&lado!==b.stick)golpear(lado)
   b.stick=lado
   const racha=b.reto.racha,fin=b.reto.avanzar(pulso)
   if(racha&&!b.reto.racha)tropezar()
   if(fin)terminar()
   else dibujar(b,pulso,ahora)
  }
  const meta=b.final?.7:.6+.4*Math.min(1,b.reto.racha/8)
  b.tropiezo=Math.max(0,b.tropiezo-dt);b.energia+=((b.tropiezo?.25:meta)-b.energia)*Math.min(1,dt*5)
  if(b.vuelta>=0){b.vuelta+=dt*disco.cancion.ppm/60/(b.cancion==='salsa'?7:3.5);if(b.vuelta>=1)b.vuelta=-1}
 }
 function terminar(){
  const {nota,mejor,premio}=baile.reto,ahora=performance.now(),repetida=premio>0&&ahora<(pagadas.get(baile.cancion)??-1)
  const pago=repetida?0:premio
  baile.final={nota,mejor,pago,repetida};ocultar()
  if(pago){pagadas.set(baile.cancion,ahora+DESCANSO);arsenal.sumar(pago);alPagar?.()}
  mostrar('fin')
 }
 function dibujar(b,pulso,ahora){
  const e=Math.min(2,globalThis.devicePixelRatio||1),W=lienzo.clientWidth||280,H=lienzo.clientHeight||400
  if(lienzo.width!==Math.round(W*e)||lienzo.height!==Math.round(H*e)){lienzo.width=Math.round(W*e);lienzo.height=Math.round(H*e)}
  const g=lienzo.getContext('2d'),carril=W/4,linea=H-62,P=60/disco.cancion.ppm,r=Math.min(24,carril*.36)
  g.setTransform(e,0,0,e,0,0);g.clearRect(0,0,W,H);g.fillStyle='rgba(18,8,16,.88)';g.beginPath();g.roundRect(0,0,W,H,18);g.fill()
  const golpe=Math.exp(-5*(pulso%1))
  for(let i=0;i<4;i++){
   const x=(i+.5)*carril,toca=b.toque===i&&ahora<b.toqueHasta
   g.fillStyle=toca?COLORES[i]+'55':'rgba(255,255,255,.04)';g.fillRect(i*carril+3,54,carril-6,H-66)
   g.globalAlpha=toca?1:.45+.35*golpe;flecha(g,x,linea,r+(toca?3:0),i,null,COLORES[i]);g.globalAlpha=1
  }
  for(const q of b.reto.notas){
   const falta=(q.p-pulso)*P
   if(falta>VISTA)break
   if(q.estado&&q.estado!=='fallo')continue
   const y=linea-(linea-70)*falta/VISTA;if(y>H-14)continue
   g.globalAlpha=q.estado?.25:Math.min(1,(VISTA-falta)*4);flecha(g,(q.lado+.5)*carril,y,r,q.lado,COLORES[q.lado]);g.globalAlpha=1
  }
  g.textAlign='center';g.fillStyle='#fff'
  if(pulso<b.reto.notas[0].p){g.font='600 13px system-ui';renglones(g,tr('Oprime cada flecha cuando llegue a la línea'),W/2,24,W-24)}
  else{
   g.font='700 16px system-ui';g.fillText(ahora<b.avisoHasta?b.aviso:b.reto.racha>1?tr('Racha {n}',{n:b.reto.racha}):'',W/2,26)
   g.fillStyle='#ffffff22';g.fillRect(16,38,W-32,5);g.fillStyle=TONO;g.fillRect(16,38,(W-32)*Math.min(1,b.reto.nota),5)
  }
 }
 function renglones(g,t,x,y,ancho){
  let l='';for(const s of t.split(' ')){if(l&&g.measureText(l+' '+s).width>ancho){g.fillText(l,x,y);l=s;y+=18}else l=l?l+' '+s:s}g.fillText(l,x,y)
 }
 function flecha(g,x,y,r,lado,relleno,borde){
  g.save();g.translate(x,y);g.rotate(GIROS[lado]);g.beginPath()
  g.moveTo(r,0);g.lineTo(.05*r,-.9*r);g.lineTo(.05*r,-.38*r);g.lineTo(-.9*r,-.38*r);g.lineTo(-.9*r,.38*r);g.lineTo(.05*r,.38*r);g.lineTo(.05*r,.9*r);g.closePath()
  if(relleno){g.fillStyle=relleno;g.fill()}else{g.lineWidth=2.5;g.strokeStyle=borde;g.stroke()}
  g.restore()
 }

 return {
  // E adentro: cierra lo abierto o usa lo que esté al alcance.
  usar(){
   if(local.cambiando)return true
   if(!local.plano)return false
   if(uso){cerrar();return true}
   const q=local.cercano()
   if(q?.id==='puerta')local.salir()
   else if(q){
    uso=q
    if(q.id==='bailar'){local.retrato(true);empezar()}
    else mostrar(q.id)
   }
   return true
  },
  cancelar(){cerrar();local.cancelar()},
  actualizar(dt){
   local.actualizar(dt);anunciar()
   if(!local.plano||!sala)return
   if(uso&&local.cercano()?.id!==uso.id)cerrar()
   disco.actualizar(dt)
   if(baile)bailar(dt)
   let dueto=null
   if(baile){
    // La figura cambia si se cambia de ropa; se busca su esqueleto una vez.
    const figura=mundo.jugador.figura
    if(figura&&cuerpo?.figura!==figura)cuerpo=sala.cuerpo(figura)
    if(cuerpo)dueto={baila:cuerpo,u:local.plano.retrato.u,v:local.plano.retrato.v,energia:baile.energia,vuelta:baile.vuelta}
   }
   sala.actualizar(dt,disco.pulso,disco.id,dueto,baile&&!baile.final?Math.min(1,baile.reto.racha/12):0)
  },
  etiqueta(){const q=local.cercano();return uso?tr(baile&&!baile.final?'Dejar de bailar':'Cerrar'):q?tr(q.etiqueta):null},
  get adentro(){return !!local.plano},
  get lugar(){const q=local.plano;return q?q.nombre+' · '+q.piso:''},
  get ocupado(){return !!uso||local.cambiando},
  // Para las pruebas.
  get baile(){return baile},get disco(){return disco},
  mini(map,p,scale){if(Math.hypot(portero.x-p.x,portero.z-p.z)<600)puntoMini(map,p,portero.x,portero.z,scale,TONO)},
  puntos:()=>[{x:portero.x,z:portero.z,nombre:'La Clave',color:TONO}]
 }
}
