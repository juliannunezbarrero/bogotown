// Locomoción y acciones de juego. Tanto los gestos como las teclas disparan
// el mismo estado. La integración vertical es independiente del FPS.
import {protagonista,vistaEquipo} from './protagonista.js'
import {sentar} from './jinete.js'
import {movimiento} from './salto.js'
import {seguimiento} from './seguimiento.js'
import {libre} from './impactos.js'
import {efectos} from './efectos.js'
import {arsenal,ARMAS,CALIBRES} from './arsenal.js'
import {tr} from './idioma.js'
const {sin,cos,min,max,hypot,exp,atan2}=Math
const $=id=>document.getElementById(id)
export {movimiento}
export function accion({T,scene,camera,p,altura,bloqueo,piso,say,contacto,invalidar,sonido,habilitado,activar,tercera,estatica,alDisparar,persona}){
 const fis=movimiento(p,altura,piso),fx=efectos(T,scene)
 let avatar=estatica?null:protagonista(T,scene,{persona,armasReales:true}),puesta=persona
 const destello=new T.Vector3()
 const primera=estatica?null:vistaEquipo(T,scene,camera,persona),desde=new T.Vector3()
 let acierto=0
 let sel=ARMAS[0],zoom=1
 const mirilla=document.createElement('div')
 mirilla.id='mirilla';mirilla.hidden=true
 mirilla.innerHTML='<i></i><b></b>'
 document.body.appendChild(mirilla)
 const estiloMira=document.createElement('style')
 estiloMira.textContent='#mirilla{position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(circle at 50% 50%,#0000 0 37vmin,#000c 37.4vmin 39vmin,#000 39.5vmin)}'+
  '#mirilla i,#mirilla b{position:absolute;left:50%;top:50%;background:#000c;transform:translate(-50%,-50%)}#mirilla i{width:74vmin;height:1.5px}#mirilla b{width:1.5px;height:74vmin}'
 document.head.appendChild(estiloMira)
 let listo=false,cam3=tercera,arma=0,combo=0,fase=-1,mirando=false,mantener=false,disparo=false
 let anteriorX=p.x,anteriorZ=p.z,rumbo=p.a,vel=0,temblor=0,recien=false
 // Gatillos del mando, aparte del ratón para que soltar uno no anule al otro.
 let bajo=false,progreso=0,apuntaTactil=false,guardia=0
 let gatillo=false,apretado=false,apunta=false
 const llevado=[0,0,0,0],direccion=new T.Vector3(),pos=new T.Vector3()
 const estado={agachado:0,descenso:0,x:p.x,y:0,z:p.z,a:rumbo,suelo:0,velocidad:0,salto:0,vertical:0,arma:0,ataque:-1,apuntar:false,visible:false,pitch:0,combo:0}
 const sueloCam=(x,z)=>altura(x,z)+piso.nivelCamara(x,z)
 const seg=seguimiento(T,camera,(x,z,r,y)=>piso.bloqueaCamara(x,z,r,y),sueloCam,()=>piso.techoCamara??Infinity)
 const menu=$('equipo'),mira=$('mira'),golpear=$('golpear'),saltar=$('saltar')
 const botones=Array.from(menu.querySelectorAll('button'))
 function UI(){
  if(visor)visor.hidden=false
  if(!arma)apuntarTactil(false)
  menu.dataset.arma=arma
  for(const [i,b] of botones.entries())b.setAttribute('aria-pressed',String(i===arma))
  $('nombreArma').textContent=sel.calibre?sel.nombre+' · '+arsenal.balas(sel.calibre):tr(sel.nombre);$('tocarAtaque').textContent=tr(arma?'Disparar':'Golpear')
  $('ojos').setAttribute('aria-label',tr(cam3?'Ver en primera persona':'Ver en tercera persona'))
  $('ojos').setAttribute('aria-pressed',String(cam3))
  $('accion73').style.setProperty('--activo',['#ffdd69','#70efe6','#ff9752'][arma])
  reticula()
 }
 function reticula(){
  mira.hidden=!!p.seat||!arma&&fase<0&&!estado.apuntar||estatica
  mira.classList.toggle('foco',mirando||apunta||apuntaTactil)
  mira.classList.toggle('acierto',acierto>0)
  mira.classList.toggle('emite',fase>=0&&fase<.45)
 }
 const preparado=avatar?.listo.then(()=>{listo=true;invalidar()}).catch(e=>{console.warn('Personaje',e);cam3=false;UI();say(tr('Vista en primera persona · vuelve a cargar para ver el personaje'))})
 // Cambio de ropa: la pinta nueva reemplaza al cuerpo cuando termina de cargar.
 let solicitud=0,mostrada=persona
 function retirar(a){
  scene.remove(a.raiz)
  // Los huesos son de la copia. Las geometrías y los mapas se comparten.
  const esqueletos=new Set()
  a.raiz.traverse(o=>{if(o.skeleton)esqueletos.add(o.skeleton)})
  for(const e of esqueletos)e.dispose()
 }
 function vestir(clave){
  if(!avatar||clave===puesta)return Promise.resolve()
  puesta=clave
  const turno=++solicitud
  if(clave===mostrada)return Promise.resolve()
  const nuevo=protagonista(T,scene,{persona:clave,armasReales:true})
  return nuevo.listo.then(()=>{
   if(turno!==solicitud){retirar(nuevo);return}
   retirar(avatar);avatar=nuevo;mostrada=clave
   primera?.vestir(clave);invalidar()
  },e=>{
   if(turno===solicitud)puesta=mostrada
   console.warn('Pinta',clave,e);retirar(nuevo)
  })
 }
 const postura=$('agachar'),visor=$('apuntarTactil')
 function agacharse(valor){
  bajo=valor
  postura?.setAttribute('aria-pressed',String(bajo))
 }
 function cambiarPostura(){
  if(!habilitado()||estatica||p.seat||p.puerta||fis.enVuelo||fis.trepando)return
  activar();agacharse(!bajo)
 }
 function apuntarTactil(valor){
  apuntaTactil=valor
  visor?.setAttribute('aria-pressed',String(valor))
 }
 function salto(){
  if(!habilitado()||p.seat)return
  agacharse(false);activar();fis.pedir()
 }
 function cambiar(i){
  if(!habilitado()||p.seat)return
  const propias=arsenal.propias()
  let nueva
  if(typeof i==='object')nueva=i
  else{
   const clase=(i+3)%3,deClase=propias.filter(a=>a.clase===clase)
   if(!deClase.length){say(tr(clase===1?'No tienes armas cortas · cómpralas en la armería':'No tienes armas largas · cómpralas en la armería'));return}
   // Repetir la tecla recorre las armas de esa clase
   nueva=sel.clase===clase?deClase[(deClase.indexOf(sel)+1)%deClase.length]:deClase[0]
  }
  if(nueva===sel&&typeof i!=='object')return
  activar();guardia=0;sel=nueva;arma=sel.clase;fase=-1;disparo=false;mantener=gatillo=false;temblor=0;UI()
  if(sel.calibre)say(tr('{arma} · {n} balas de {calibre}',{arma:sel.nombre,n:arsenal.balas(sel.calibre),calibre:tr(CALIBRES[sel.calibre].nombre)}))
  sonido(5)
 }
 // Q y la rueda recorren todas las armas que se tienen
 function rotar(paso){
  const propias=arsenal.propias()
  cambiar(propias[(propias.indexOf(sel)+paso+propias.length)%propias.length])
 }
 arsenal.alCambiar(()=>{if(!arsenal.tiene(sel.id)){sel=ARMAS[0];arma=0}UI()})
 function alternar(){
  if(!habilitado()||p.seat||estatica)return
  activar();cam3=!cam3;seg.reiniciar();invalidar();UI()
  say(tr(cam3?'Tercera persona':'Primera persona'))
 }
 function atacar(){
  if(!habilitado()||p.seat||estatica)return
  activar();mantener=true;recien=true
 }
 // Se llama en cada cuadro; el golpe o tiro suelto sale al apretar.
 function gatillos(dispara,apuntando){
  apunta=apuntando
  if(dispara===apretado)return
  apretado=dispara;gatillo=dispara&&habilitado()&&!p.seat&&!estatica
  if(gatillo){activar();recien=true}
 }
 function detener(){guardia=0;apuntarTactil(false);mantener=mirando=recien=gatillo=apunta=false;golpear.classList.remove('held');saltar.classList.remove('held')}
 function reiniciar(){
  agacharse(false);progreso=estado.agachado=estado.descenso=0
  p.puerta=null;detener();seg.reiniciar();fis.reiniciar();fx.limpiar();acierto=0;fase=-1;temblor=0;vel=0;rumbo=p.a
  anteriorX=p.x;anteriorZ=p.z;reticula()
 }
 function tecla(code){
  if(code==='KeyZ')cambiarPostura()
  if(code==='Space')salto()
  if(code==='KeyQ')rotar(1)
  if(code==='KeyJ')atacar()
  if(/^Digit[123]$/.test(code))cambiar(Number(code.at(-1))-1)
 }
 const view=$('game')
 view.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||!habilitado()||p.seat)return
  if(e.button===0)atacar()
  if(e.button===2){mirando=true;reticula()}
 })
 view.addEventListener('wheel',e=>{
  if(!habilitado()||p.seat||e.ctrlKey||!e.deltaY)return
  e.preventDefault()
  if(performance.now()-(view.ultimoCambio||0)>210){rotar(Math.sign(e.deltaY));view.ultimoCambio=performance.now()}
 },{passive:false})
 function soltar(e){
  if(e.pointerType!=='mouse')return
  if(e.type==='pointercancel')recien=mantener=false
  else if(!e.button)mantener=false
  if(e.button===2||e.type==='pointercancel')mirando=false
 }
 window.addEventListener('pointerup',soltar);window.addEventListener('pointercancel',soltar)
 window.addEventListener('keyup',e=>{if(e.code==='KeyJ')mantener=false})
 for(const [i,b] of botones.entries())b.onclick=()=>{b.blur();cambiar(i)}
 $('ojos').onclick=()=>{$('ojos').blur();alternar()}
 function pulsar(b,fn,fin){
  b.onpointerdown=e=>{if(!habilitado())return;e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');fn()}
  b.onlostpointercapture=()=>{b.classList.remove('held');fin?.()}
  b.onclick=e=>{if(e.detail===0){fn();fin?.()}}
 }
 if(postura)pulsar(postura,cambiarPostura)
 if(visor)pulsar(visor,()=>{apuntarTactil(!apuntaTactil)})
 pulsar(golpear,atacar,()=>{mantener=false});pulsar(saltar,salto)
 function preparar(dt){
  // Dentro de un bus en marcha solo cuentan los pasos dados en el salón.
  if(piso.arrastrar){
   const [x,z,a,y]=piso.arrastrar(llevado)
   if(y)fis.llevar(y)
   anteriorX+=x;anteriorZ+=z;rumbo+=a
  }
  const dx=p.x-anteriorX,dz=p.z-anteriorZ,dist=hypot(dx,dz)
  anteriorX=p.x;anteriorZ=p.z
  vel=dt>0&&dist<2?min(6,dist/dt):0
  if(!p.seat&&!piso.perfilSalto)fis.paso(dt)
  estado.impactoSuelo=fis.aterrizar()
  if(p.seat||p.puerta||fis.trepando||fis.enVuelo){
   if(bajo)agacharse(false)
   if(p.seat||p.puerta)progreso=0
  }
  // La misma curva mueve la pelvis, la cámara y el punto de salida.
  progreso=max(0,min(1,progreso+dt*(bajo?3.65:-3.25)))
  estado.agachado=progreso*progreso*(3-2*progreso)
  estado.descenso=.365*estado.agachado
  if((fase>=0||mantener||gatillo||recien)&&(p.seat||!habilitado())){detener();fase=-1}
  if(!p.seat&&(recien||(mantener||gatillo)&&sel.auto)&&fase<0){
   if(arsenal.usar(sel.calibre)){fase=0;combo=1-combo;disparo=false}
   else{say(tr('Sin munición de {calibre} · cómprala en la armería',{calibre:tr(CALIBRES[sel.calibre].nombre)}));mantener=gatillo=false;sonido(-1)}
   recien=false
  }
  if(fase>=0)fase+=dt/(arma?Math.max(sel.cadencia,.08):sel.cadencia)
  // Mantener el encare entre tiros cortos para que no oscile el hombro.
  guardia=arma&&fase>=0 ? .19 : max(0,guardia-dt)
  estado.encarando=!p.seat&&!p.puerta&&(mirando||apunta||apuntaTactil)
  const apuntar=estado.encarando||arma!==0&&!p.seat&&!p.puerta&&(mantener||gatillo||guardia>0)
  let objetivo=vel>.16&&!apuntar&&fase<0?atan2(dx,-dz):p.a
  if(vel<.16&&fase<0&&!apuntar&&Math.abs(atan2(sin(p.a-rumbo),cos(p.a-rumbo)))<.56)objetivo=rumbo
  const giro=atan2(sin(objetivo-rumbo),cos(objetivo-rumbo))
  const rapido=fase>=0||apuntar
  const limite=(rapido?23:vel>2?10:7.6)*dt
  rumbo+=max(-limite,min(limite,giro*(1-exp(-dt*(rapido?31:14)))))
  // El cuello acompaña la cámara antes de que la pelvis empiece a girar.
  estado.mirada=rapido?0:max(-.78,min(.78,atan2(sin(p.a-rumbo),cos(p.a-rumbo))))
  estado.lateral=dist>.0001&&apuntar?(dx*cos(rumbo)+dz*sin(rumbo))/dist:0
  estado.frontal=dist>.0001&&apuntar?(dx*sin(rumbo)-dz*cos(rumbo))/dist:1
  const suelo=altura(p.x,p.z)+piso.offset+piso.apoyo()+fis.apoyo
  Object.assign(estado,{x:p.x,y:suelo+fis.aire,z:p.z,a:rumbo,velocidad:vel,suelo,elevacion:fis.apoyo,obstaculo:fis.gesto,salto:fis.aire,trepando:fis.trepando,vertical:fis.vertical,ataque:fase,arma,modelo:ARMAS.indexOf(sel),combo,apuntar})
 }
 // retrato(camera): otra cámara mira al jugador, que se dibuja aunque se juegue en primera persona.
 let retrato=null,montado=null
 function colocar(dt){
  if(retrato&&listo&&!estatica&&!p.seat){estado.visible=true;retrato(camera);return true}
  if(!cam3||!listo||estatica||p.seat)return false
  estado.visible=seg.colocar(dt,p,estado)
  camera.position.y+=piso.nivelCamara(camera.position.x,camera.position.z)
  return true
 }
 // La retícula sigue la cámara también en tercera persona. Se comprueba
 // por separado el tramo desde el personaje para evitar atravesar esquinas.
 function impacto(){
  const u=sin(p.a),w=-cos(p.a),mano=(arma||combo?1:-1)*.20,y=estado.y+1.42-estado.descenso
  const x=p.x+.62*u-mano*w,z=p.z+.62*w+mano*u
  camera.getWorldDirection(direccion)
  const r=sel.alcance
  const adelante=max(0,-(camera.position.x-p.x)*u-(camera.position.z-p.z)*w)
  const horizontal=max(.37,hypot(direccion.x,direccion.z))
  if(arma){
   desde.copy(camera.position).addScaledVector(direccion,max(0,adelante-.2)/horizontal)
   pos.copy(camera.position).addScaledVector(direccion,(r+adelante)/horizontal)
  }else{
   desde.set(p.x,y,p.z);pos.set(p.x+r*u,y,p.z+r*w)
  }
  const objetivo=contacto?.(desde.x,desde.y,desde.z,pos.x,pos.y,pos.z,arma?.073:.29)
  if(objetivo)pos.lerpVectors(desde,pos,objetivo.t)
  const pared=!libre(altura,piso,p.x,y,p.z,pos.x,pos.y,pos.z,.09,pos)
  const tx=pos.x,ty=pos.y,tz=pos.z
  let delito=false
  if(!pared&&objetivo){
   delito=objetivo.golpe(sel.daño)==='delito'
   acierto=.18
  }
  if(arma){
   // Sólo cambia el origen visual. El impacto sigue usando la retícula
   // y la prueba de paredes desde el personaje.
   const modelo=(estado.visible?avatar?.raiz:zoom<2?camera:null)?.getObjectByName(sel.id)
   const boca=modelo?.visible&&modelo.parent?.visible&&modelo.userData.boca
   if(boca)modelo.localToWorld(destello.set(0,boca[0],boca[1]))
   else if(estado.visible)destello.set(x,y,z)
   else destello.set(camera.position.x+u*.54-.19*w,camera.position.y-.2,camera.position.z+w*.54+.19*u)
   fx.trazo(destello.x,destello.y,destello.z,tx,ty,tz,arma)
   alDisparar?.(estado.visible?x:camera.position.x,estado.visible?y:camera.position.y-.2,estado.visible?z:camera.position.z,tx,ty,tz,delito)
   if(pared||objetivo)fx.impacto(tx,ty,tz,arma)
  }else fx.impacto(pared||objetivo?tx:x+.36*u,pared||objetivo?ty:y,pared||objetivo?tz:z+.36*w,0)
  if(!objetivo||pared)piso.reaccion(p.x,p.z,tx,ty,tz,arma,u,w)
  sonido(arma,arma?sel.id:null);temblor=sel.retroceso*(1-.26*estado.agachado)
 }
 function animar(dt,poseInicio=null){
  if(!cam3&&!retrato||!listo||p.seat||estatica)estado.visible=false
  estado.puerta=p.puerta
  if(p.puerta&&listo&&cam3&&!estatica){
   const q=p.puerta,t=q.t/q.duracion
   const fase=q.entra?t:1-min(1,t*(1+min(2,Math.abs(q.v)*.17)))
   const tramo=(a,b)=>{const h=max(0,min(1,(fase-a)/(b-a)));return h*h*(3-2*h)}
   const acceso=tramo(0,.32),girar=tramo(.26,.82),k=tramo(.36,.91)
   const u=sin(q.a),w=cos(q.a),c=q.auto
   const baseX=q.entra?c.x:q.origenX,baseZ=q.entra?c.z:q.origenZ
   const lateral=q.lado*((c.semiancho||.9)+.42)
   const puertaX=baseX+lateral*w-.18*u,puertaZ=baseZ+lateral*u+.18*w
   const fueraX=q.entra?q.x:p.x,fueraZ=q.entra?q.z:p.z
   const dentro=tramo(.45,.97),arco=.22*sin(Math.PI*girar)
   estado.x=fueraX+(puertaX-fueraX)*acceso+(baseX+q.lado*.38*w-puertaX)*dentro+u*arco
   estado.z=fueraZ+(puertaZ-fueraZ)*acceso+(baseZ+q.lado*.38*u-puertaZ)*dentro-w*arco
   const frente=q.a-q.lado*1.33
   const delta=frente-q.fueraA
   estado.a=q.fueraA+Math.atan2(sin(delta),cos(delta))*acceso+q.lado*1.33*girar
   estado.visible=fase<.96
   estado.velocidad=min(2.8,Math.hypot(puertaX-fueraX,puertaZ-fueraZ)*3)*sin(acceso*Math.PI)
   q.pierna=tramo(.25,.62)-tramo(.67,.97)
   estado.arma=estado.modelo=0;estado.ataque=-1;estado.apuntar=false
   q.flexion=k;q.alcance=tramo(.09,.34)*(1-tramo(.54,.93))
   q.tropiezo=q.entra?0:min(1,Math.abs(q.v)/11)*sin(Math.PI*t)**2
  }
  estado.pitch=camera.rotation.x
  acierto=max(0,acierto-dt)
  // En bicicleta o moto va la misma persona; el piloto simple queda sólo mientras ella carga.
  const montura=p.seat?.ride&&!estatica?p.seat:null
  if(montado&&montado!==montura)sentar(montado,false)
  montado=montura
  if(montura&&avatar?.montar(dt,montura,p.v))sentar(montura,true)
  else{if(montura)sentar(montura,false);estado.fasePaso=avatar?.actualizar(dt,poseInicio?{...estado,...poseInicio}:estado)}
  // Mira telescópica: clic derecho con el Remington 700 acerca 4x
  const zoomMeta=sel.id==='r700'&&(mirando||apunta||apuntaTactil)&&!p.seat?4:1
  zoom+=(zoomMeta-zoom)*(1-exp(-dt*14))
  if(Math.abs(zoom-zoomMeta)<.01)zoom=zoomMeta
  if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix()}
  mirilla.hidden=zoom<2
  primera?.({visible:!poseInicio&&!estado.visible&&!p.seat&&zoom<2,arma,modelo:ARMAS.indexOf(sel),ataque:fase,apuntar:mirando||apunta||apuntaTactil,agachado:estado.agachado,velocidad:vel,dt})
  fx.actualizar(dt)
  if(fase>=0&&!disparo&&fase>=(arma?.25:.39)){
   disparo=true;impacto()
  }
  if(temblor>.0001){
   camera.rotateX(temblor);temblor*=exp(-26*dt)
  }
  if(fase>=1)fase=-1
  reticula()
 }
 UI()
 return {equipar:cambiar,get seleccion(){return sel},get figura(){return avatar?.raiz},marcha:fis,preparado,vestir,retratar(f){retrato=f;seg.reiniciar();invalidar()},tecla,gatillos,reiniciar,detener,colocar,animar,preparar,alternar,get salto(){return fis.salto},get cam3(){return cam3},get holgura(){return seg.holgura},get estado(){return estado}}
}
