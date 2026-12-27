import {tr} from './idioma.js'

const claves=['misiones','arsenal','casas','ropero','trabajos','aspecto','posicion'].map(k=>'bogotown.'+k)
export function posicionGuardada(){
 try{return localStorage.getItem('bogotown.posicion')||''}catch{return ''}
}
export function iniciarDeNuevo(){
 try{
  const nueva=sessionStorage.getItem('bogotown.nueva')==='1'
  sessionStorage.removeItem('bogotown.nueva')
  return nueva
 }catch{return false}
}
function reiniciar(){
 const copia=new Map()
 try{
  for(const k of claves)copia.set(k,localStorage.getItem(k))
  // Objetos vacíos evitan que la migración recupere datos de versiones anteriores.
  for(const k of claves)localStorage.setItem(k,k==='bogotown.posicion'?'':'{}')
  sessionStorage.removeItem('bogotown.regreso')
  sessionStorage.setItem('bogotown.nueva','1')
  const url=new URL(location.href)
  for(const k of ['lugar','calle','visita'])url.searchParams.delete(k)
  document.querySelector('#loading').dispatchEvent(new Event('reiniciar-partida'))
  location.replace(url.href)
 }catch{
  for(const [k,v] of copia)try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}
  alert(tr('No se pudo iniciar una partida nueva.'))
 }
}

// El tráfico y los peatones siguen en el mundo del jugador.
export function principal({T,panel,datos,entrar,p,camera,jugador,blocked,calleCercana}){
 const $=s=>document.querySelector(s),menu=$('#principal'),ayuda=$('#help'),volver=$('#volverInicio')
 const grupo=$('#partidas'),pregunta=$('#confirmarInicio'),seguir=$('#seguirInicio'),nueva=$('#nuevaInicio'),ajustes=$('#ajustesInicio')
 const eventos=new AbortController(),opt={signal:eventos.signal}
 let terminado=false
 panel.classList.add('principal');menu.hidden=false
 $('#datosInicio').textContent=datos
 seguir.focus({preventScroll:true})
 function opciones(abierta){
  ayuda.hidden=!abierta;ayuda.classList.toggle('desdeInicio',abierta)
  volver.hidden=!abierta;menu.inert=abierta
  if(abierta){
   for(const d of ayuda.querySelectorAll('details'))d.open=d.id==='graficos'
   $('#opcionesPausa').scrollTop=0;volver.focus()
  }else ajustes.focus()
 }
 function confirmar(si){
  pregunta.hidden=!si;grupo.hidden=si
  if(si)$('#cancelarInicio').focus()
  else nueva.focus()
 }
 seguir.onclick=()=>{
  if(terminado)return
  terminado=true;eventos.abort();menu.inert=true
  panel.classList.add('enlaceJuego')
  for(const boton of menu.querySelectorAll('button'))boton.onclick=null
  volver.onclick=null
 }
 nueva.onclick=()=>confirmar(true)
 $('#borrarInicio').onclick=reiniciar
 $('#cancelarInicio').onclick=()=>confirmar(false)
 ajustes.onclick=()=>opciones(true)
 volver.onclick=()=>opciones(false)
 ayuda.addEventListener('click',e=>{
  if(e.target===ayuda){e.stopImmediatePropagation();opciones(false)}
 },{...opt,capture:true})
 window.addEventListener('keydown',e=>{
  if(e.code==='Escape'){
   if(!ayuda.hidden)opciones(false)
   else if(!pregunta.hidden)confirmar(false)
  }else if(!ayuda.hidden)return
  else if(['ArrowDown','ArrowUp'].includes(e.code)){
   const lista=[...(grupo.hidden?pregunta:grupo).querySelectorAll('button')]
   lista[(lista.indexOf(document.activeElement)+(e.code==='ArrowUp'?-1:1)+lista.length)%lista.length].focus()
  }else return
  e.preventDefault();e.stopImmediatePropagation()
 },{...opt,capture:true})

 const quieto=matchMedia('(prefers-reduced-motion:reduce)')
 const destino=new T.Vector3(),giro=new T.Quaternion(),pose={}
 const suavizar=x=>x*x*(3-2*x)
 let tiempo=0,fase=0
 // Encuadre hacia la calle con espacio para la cámara, sin atravesar fachadas.
 let eje=p.a,mejor=-Infinity,espacio=1.88
 for(let i=-6;i<=6;i++){
  const a=p.a+i*.33,x=Math.sin(a),z=-Math.cos(a)
  const pared=[.55,1,1.35,1.65,2.1].find(d=>blocked(p.x-d*x,p.z-d*z,.14,null,false,0,true,null,true))
  if(pared&&pared<1.35)continue
  // Buscar calzada en la zona libre entre el menú y el protagonista.
  const r=a-.13,u=Math.sin(r),v=-Math.cos(r)
  let puntos=0
  for(const d of [3,6,10,16,25,40]){
   const X=p.x+d*u,Z=p.z+d*v
   if(blocked(X,Z,.1,null,false,0,true,null,true))break
   // La distancia es negativa dentro de la calzada.
   const distancia=calleCercana(X,Z)[0]
   puntos+=1+4/(1+.38*Math.max(0,distancia))+(distancia<0?3:0)
  }
  // Penalizar encuadres que apuntan hacia el interior de la manzana.
  const borde=calleCercana(p.x+x*5,p.z+z*5)[0]
  puntos-=Math.abs(i)*.16+(pared?1:0)+Math.min(12,Math.max(0,borde)*2.5)
  if(puntos>mejor){mejor=puntos;eje=a;espacio=(pared||2.2)-.22}
 }
 return {
  get saliendo(){return terminado},
  get listo(){return fase>=1},
  plano(dt){
   if(!quieto.matches)tiempo+=dt
   if(terminado)fase=quieto.matches?1:Math.min(1,fase+dt/2.35)
   if(fase===1)return null
   destino.copy(camera.position);giro.copy(camera.quaternion)
   const u=suavizar(fase),arco=Math.sin(Math.PI*u),t=tiempo
   const a=eje+.085*Math.sin(t*.29),dx=Math.sin(a),dz=-Math.cos(a)
   const y=jugador.estado.y,vertical=camera.aspect<1
   const d=Math.min(espacio,(vertical?1.74:1.44)+.07*Math.sin(.43*t))
   const lado=vertical?0:-.46*d*Math.tan(camera.fov*Math.PI/360)*Math.min(2,camera.aspect)
   camera.position.set(p.x-dx*d,y+1.29+.04*Math.sin(.51*t),p.z-dz*d)
   camera.lookAt(p.x-dz*lado,y+(vertical?.91:1.19),p.z+dx*lado)
   camera.position.lerp(destino,u)
   camera.position.y+=arco*(jugador.cam3?1.16:.38)
   // Conservar al personaje en cuadro mientras sube la grúa.
   if(jugador.cam3){
    camera.lookAt(p.x-dz*lado*(1-u),y+(vertical?.91:1.19),p.z+dx*lado*(1-u))
    camera.quaternion.slerp(giro,suavizar(Math.max(0,(u-.58)/.42)))
   }else camera.quaternion.slerp(giro,u)
   const frente=eje+Math.PI+.32
   const giroActor=jugador.estado.a-frente
   const paso=suavizar(Math.min(1,fase*1.24))
   pose.a=frente+Math.atan2(Math.sin(giroActor),Math.cos(giroActor))*paso
   pose.mirada=(.31*Math.sin(t*.78)+.14*Math.sin(t*1.67))*(1-paso)
   pose.pitch=.045*Math.cos(t*.91)*(1-paso)
   pose.visible=jugador.cam3||fase<.62
   return pose
  },
  finalizar(){
   menu.hidden=true;menu.inert=false;panel.classList.remove('principal','enlaceJuego');entrar()
  }
 }
}
