import {arsenal,ARMAS} from './arsenal.js'
import {tr} from './idioma.js'

// La rueda usa el inventario de la partida. Una clase vacía sigue visible
// para que el jugador sepa dónde conseguirla.
export function ruedaArmas(jugador,disponible){
 const abrir=document.querySelector('#abrirRueda'),panel=document.querySelector('#rueda')
 const disco=panel.querySelector('.disco'),centro=panel.querySelector('strong'),detalle=panel.querySelector('small')
 const iconos=document.querySelectorAll('#equipo svg')
 const perfiles={
  model10:'M2 8h9l1-2h5l1 2h3v4h-4l2 7h-5l-2-6H9V11H2Z M10 8v4m3-4v4',
  glock17:'M2 7h19v5h-4l2 7h-5l-2-7H2Z M9 12v3h4',
  beretta92:'M2 9h3V7h14l3 5h-5l3 7h-5l-3-7H2Z M8 12v3h5',
  deagle:'M1 7h18l3 6h-5l3 6h-6l-3-6H1Z M4 10h12',
  uzi:'M2 10h4V7h13v6h-5v7h-4v-7H6v-2H2 M18 10l4 5v3',
  mp5:'M1 10h4V8h11v4h-3l2 5h-3l-2-5H8l-2 6H3l2-6 M16 9h6v6l-6-3',
  r870:'M1 9h16l6 3v4l-8-4H5v-1H1Z M4 12h7v2H4Z',
  ak47:'M1 10h4l2-2h9v4l6 1v4l-7-4-2 4-2-1 1-4H9q0 5-4 7l-2-2q3-2 3-5H1Z',
  galil:'M1 10h4V8h11v3l6-1v6l-7-3-1 4h-2v-5h-2l-1 6H6l1-6H1Z M8 8V6h6v2',
  r700:'M1 10h13l8 3v4l-8-4-2 2h-2v-3H1Z M7 6h8v2H7Z M10 8v2'
 }
 let lista=[],indice=0,x=0,y=0,tecla=false
 const nombre=a=>a.calibre?a.nombre:tr(a.nombre)
 function marcar(i){
  indice=(i+lista.length)%lista.length
  const a=lista[indice]
  for(const [j,b] of [...disco.children].entries())b.setAttribute('aria-pressed',String(j===indice))
  centro.textContent=nombre(a)
  detalle.textContent=a.calibre?tr(a.tipo)+' · '+(a.bloqueada?tr('Disponible en la armería'):tr('{n} balas',{n:arsenal.balas(a.calibre)})):tr('Cuerpo a cuerpo')
  disco.style.setProperty('--direccion',360*indice/lista.length+'deg')
 }
 function cerrar(elegir=false){
  if(panel.hidden)return
  panel.hidden=true
  abrir.setAttribute('aria-expanded','false')
  const a=lista[indice]
  if(elegir&&disponible()&&!a.bloqueada&&arsenal.tiene(a.id)&&jugador.seleccion!==a)jugador.equipar(a)
 }
 function mostrar(tab){
  if(!disponible())return
  jugador.detener()
  tecla=tab;x=y=0
  lista=ARMAS.map(a=>arsenal.tiene(a.id)?a:{...a,bloqueada:true})
  disco.replaceChildren()
  disco.style.setProperty('--arco',180/lista.length+'deg')
  lista.forEach((a,i)=>{
   const b=document.createElement('button'),r=2*Math.PI*i/lista.length
   b.style.left=50+39*Math.sin(r)+'%';b.style.top=50-39*Math.cos(r)+'%'
   b.title=nombre(a);b.setAttribute('aria-label',b.title)
   b.setAttribute('aria-disabled',String(!!a.bloqueada))
   const icono=iconos[a.clase].cloneNode(true)
   if(perfiles[a.id])icono.querySelector('path').setAttribute('d',perfiles[a.id])
   b.append(icono)
   const n=document.createElement('span')
   n.textContent=a.bloqueada?'×':a.calibre?arsenal.balas(a.calibre):'∞'
   b.append(n)
   b.onclick=()=>{marcar(i);if(!a.bloqueada)cerrar(true)}
   disco.append(b)
  })
  marcar(Math.max(0,lista.indexOf(jugador.seleccion)))
  panel.hidden=false
  abrir.setAttribute('aria-expanded','true')
 }
 abrir.onclick=()=>{abrir.blur();mostrar(false)}
 panel.onclick=e=>{if(e.target===panel||e.target===disco)cerrar()}
 function capturar(e){e.preventDefault();e.stopImmediatePropagation()}
 window.addEventListener('keydown',e=>{
  if(e.code==='Tab'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey&&disponible()&&!e.target.closest?.('input,textarea,[contenteditable=true]')){
   capturar(e)
   if(!e.repeat&&panel.hidden)mostrar(true)
   return
  }
  if(panel.hidden)return
  capturar(e)
  if(e.code==='Escape')cerrar()
  else if(e.code==='Enter')cerrar(true)
  else if(/^Arrow/.test(e.code))marcar(indice+(['ArrowUp','ArrowRight'].includes(e.code)?1:-1))
  else if(/^Digit[123]$/.test(e.code))marcar(Math.max(0,lista.findIndex(a=>!a.bloqueada&&a.clase===Number(e.code.at(-1))-1)))
 },true)
 window.addEventListener('keyup',e=>{if(e.code==='Tab'&&tecla)cerrar(true)},true)
 window.addEventListener('mousemove',e=>{
  if(panel.hidden)return
  e.stopImmediatePropagation()
  if(document.pointerLockElement){
   x+=e.movementX;y+=e.movementY
   const k=Math.max(1,Math.hypot(x,y)/65)
   x/=k;y/=k
  }else{x=e.clientX-innerWidth/2;y=e.clientY-innerHeight/2}
  if(Math.hypot(x,y)<14)return
  const i=Math.round(Math.atan2(x,-y)*lista.length/(2*Math.PI))
  if((i+lista.length)%lista.length!==indice)marcar(i)
 },true)
 window.addEventListener('wheel',e=>{
  if(panel.hidden||!e.deltaY)return
  capturar(e);marcar(indice+Math.sign(e.deltaY))
 },{capture:true,passive:false})
 window.addEventListener('pointerdown',e=>{
  if(panel.hidden)return
  if(document.pointerLockElement||e.button===2){capturar(e);cerrar(e.button===0)}
 },true)
 window.addEventListener('blur',()=>cerrar())
 return ()=>{if(!panel.hidden&&!disponible())cerrar()}
}
