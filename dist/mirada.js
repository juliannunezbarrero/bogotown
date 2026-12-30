import {seguirDedo} from './dedo.js'
// Clic en la escena o primera pulsación de movimiento. El control se
// solicita en el gesto del usuario, nunca al cargar, enfocar o cerrar un menú.
// Chrome rechaza la captura durante algo más de un segundo después de Escape. Mientras tanto se
// sigue el cursor, que se acaba en el borde de la pantalla: por eso cada clic o tecla vuelve a pedirla.
const REINTENTO=600
// Sin captura, el cursor en la orilla sigue girando: hasta esta velocidad, en píxeles por segundo.
const ORILLA=.05,GIRO=900
export function mirada(view,{disponible,mover,cambiar,pausar,limpia}){
 const doc=view.ownerDocument
 let modo='libre',intento=0,arrastre=null,ultimo=null,reciente=-Infinity,escape=-Infinity,pedido=-Infinity,orilla=0
 const bloqueado=()=>doc.pointerLockElement===view
 function estado(nuevo){
  if(nuevo===modo)return
  modo=nuevo;ultimo=null;orilla=0
  view.classList.toggle('relativo',nuevo==='limitado')
  cambiar()
 }
 function soltar(){
  ++intento
  arrastre=null;reciente=-Infinity
  estado('libre')
  if(bloqueado())doc.exitPointerLock()
 }
 function rechazo(id){
  if(id!==intento||modo!=='pidiendo')return
  estado(disponible()&&!doc.pointerLockElement?'limitado':'libre')
 }
 function tomar(){
  if(!disponible()||doc.pointerLockElement||modo!=='libre'&&modo!=='limitado'||arrastre)return
  // Al reintentar no se suelta la mirada: sigue el cursor hasta que haya captura.
  if(modo==='limitado'&&(!view.requestPointerLock||performance.now()-pedido<REINTENTO))return
  pedido=performance.now()
  const id=++intento
  if(modo==='libre')estado('pidiendo')
  if(!view.requestPointerLock)return rechazo(id)
  try{
   const promesa=view.requestPointerLock()
   promesa?.catch(()=>rechazo(id))
  }catch{rechazo(id)}
 }
 doc.addEventListener('pointerlockerror',()=>rechazo(intento))
 doc.addEventListener('pointerlockchange',()=>{
  if(bloqueado()){
   if(!disponible()||modo==='libre'){soltar();return}
   estado('capturado')
  }else if(modo==='capturado'){
   // El navegador puede consumir Escape sin entregar keydown a la página.
   soltar()
   if(disponible()){
    escape=performance.now()
    pausar()
   }
  }
 })
 function rotar(dx,dy,tactil=false){
  if(!(dx||dy)||!Number.isFinite(dx+dy)||!disponible())return
  if(!tactil)reciente=performance.now()
  mover(dx,dy,tactil)
 }
 doc.addEventListener('mousemove',e=>{
  if(modo==='capturado'&&bloqueado())rotar(e.movementX,e.movementY)
 })
 view.addEventListener('pointerdown',e=>{
  if(!disponible()||e.button!==0)return
  if(e.pointerType==='mouse'){
   if(!limpia())tomar()
   return
  }
  if(arrastre||bloqueado())return
  arrastre={x:e.clientX,y:e.clientY,id:e.pointerId}
  seguirDedo(view,e.pointerId)
 })
 view.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){
   // En marcos o navegadores sin Pointer Lock, seguir el ratón dentro
   // del lienzo, sin exigir que el botón permanezca pulsado.
   if(modo==='limitado'&&!bloqueado()){
    if(ultimo)rotar(e.clientX-ultimo.x,e.clientY-ultimo.y)
    ultimo={x:e.clientX,y:e.clientY}
    const ancho=view.clientWidth,m=ancho*ORILLA
    orilla=ancho?Math.max(0,1-(ancho-1-e.clientX)/m)-Math.max(0,1-e.clientX/m):0
   }
   return
  }
  if(!arrastre||e.pointerId!==arrastre.id)return
  rotar(e.clientX-arrastre.x,e.clientY-arrastre.y,true)
  arrastre.x=e.clientX;arrastre.y=e.clientY
 })
 view.addEventListener('pointerleave',()=>{ultimo=null;orilla=0})
 function terminar(e){if(arrastre?.id===e.pointerId)arrastre=null}
 for(const tipo of ['lostpointercapture','pointercancel','pointerup'])view.addEventListener(tipo,terminar)
 return {
  tomar,soltar,rotar,
  // Cada cuadro: con el cursor en la orilla no quedan píxeles que recorrer y la vista se trababa.
  avanzar(dt){if(orilla&&modo==='limitado')rotar(orilla*GIRO*dt,0)},
  get activa(){return modo==='capturado'||modo==='limitado'},
  get mirando(){return !!arrastre||performance.now()-reciente<850},
  get escapeReciente(){return performance.now()-escape<180}
 }
}

// Convención de la cámara del juego. El azimut positivo gira hacia la
// derecha. En carro la vista tiene un azimut independiente del vehículo.
export function orientar(p,dx,dy,tactil){
 const k=tactil?-3.35/Math.min(innerWidth,innerHeight+350):.00215
 if(p.seat)p.aim+=dx*k
 else p.a+=dx*k
 p.pitch=Math.min(p.seat?.41:1.45,Math.max(p.seat?-.46:-1.28,p.pitch-dy*k))
}
