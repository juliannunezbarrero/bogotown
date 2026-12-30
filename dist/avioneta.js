// Avioneta de Guaymaral. Fase 0: primer vuelo, tras ?avioneta=1.
// Metros, segundos y radianes. El rumbo crece hacia la derecha, como en control.js.
// No importa three ni la escena: las recibe, para poder probar la física en Node.
import {modeloAvioneta} from './modeloAvioneta.js'
import {tableroVuelo} from './tableroAvioneta.js'
import {motorAvioneta} from './motorAvioneta.js'
import {explosion} from './explosion.js'
import {tr,region} from './idioma.js'
import {segun as segunMando,usando} from './leyendas.js'
const {sin,cos,atan2,hypot,abs,min,max,exp,sqrt,PI}=Math
const clip=(x,a,b)=>min(b,max(a,x)),giro=a=>atan2(sin(a),cos(a)),G=9.81

export const FICHA={
 masa:1050,S:16.2,envergadura:11,CL0:.30,CLa:5,CLmax:1.6,CD0:.032,k:.057,
 potencia:150000,helice:.75,empuje:2400,batalla:1.65,rodadura:.05,freno:.34
}
export {choqueAereo as choca} from './choqueAereo.js'
// Umbral 11 de la pista real, 12 m adentro y sobre el eje (guaymaralDatos.js). La repite PISTA en juego.js.
export const CABECERA=[-8898.3,-12468.9,1.3272,0]
export const densidad=y=>.95*exp(-y/9500)
// Un motor atmosférico pierde potencia con la densidad (Gagg y Ferrar).
// A la altura de la Sabana entrega el 75 %. Sin esto subiría casi al doble.
const respiro=y=>1.132*densidad(y)/1.225-.132
export function empuje(v,y,gas){
 return gas*respiro(y)*min(FICHA.empuje,FICHA.potencia*FICHA.helice/max(v,1))
}
// En pantalla táctil hay una palanca y dos pedales: arriba sube, a los lados inclina, y en tierra gira y frena. No hay cómo
// corregir a dos manos, así que al soltarla se nivela sola, y no deja tirar de la nariz sin velocidad.
const dedo={gas:0,timon:0,cabeceo:0,alabeo:0,freno:false}
export function mandoDedo(e,arriba,lado,frena,m){
 const V=hypot(e.u,e.w),fino=v=>v*abs(v)
 dedo.gas=m?.gas||0;dedo.freno=!!m?.freno||e.tierra&&frena
 dedo.timon=(m?.timon||0)+(e.tierra?lado:0)
 let nariz=fino(arriba),giro=fino(lado)
 if(!e.tierra){
  if(abs(arriba)<.08)nariz=clip((.05-e.cabeceo)*2.2,-.5,.5)
  // Por debajo de unos 62 nudos sostiene la nariz baja hasta recuperar velocidad.
  const tope=clip((V-29)/7,-.6,1)-max(0,e.cabeceo-.2)*4
  nariz=min(nariz,e.perdida?-.8:tope)
  if(abs(lado)<.08)giro=clip(-e.alabeo*1.8,-.7,.7)
  else if(abs(e.alabeo)>.7&&e.alabeo*lado>0)giro=0
 }
 dedo.cabeceo=(m?.cabeceo||0)+nariz;dedo.alabeo=(m?.alabeo||0)+(e.tierra?0:giro)
 return dedo
}
const ANGULO=(FICHA.CLmax-FICHA.CL0)/FICHA.CLa
export function sustentacion(alfa){
 const f=FICHA
 if(alfa>ANGULO)return max(.75,f.CLmax-6*(alfa-ANGULO))
 return max(-.9,f.CL0+f.CLa*alfa)
}
export function resistencia(CL,alfa){
 return FICHA.CD0+FICHA.k*CL*CL+1.4*max(0,abs(alfa)-ANGULO)
}
export const nuevoEstado=(x,z,a,y)=>({x,z,y,a,u:0,w:0,cabeceo:0,alabeo:0,gas:0,rueda:0,tierra:true,toque:null,perdida:false})

// Masa puntual: u es la velocidad horizontal en el rumbo y w la vertical.
// La actitud sigue a los mandos con un retardo de primer orden.
export function avanzar(e,m,dt,suelo,pendiente){
 const f=FICHA,W=f.masa*G
 e.toque=null
 e.gas=clip(e.gas+m.gas*.5*dt,0,1)
 const V=hypot(e.u,e.w),q=.5*densidad(e.y)*V*V*f.S
 const mando=clip(V/32,0,1)**2
 const T=empuje(V,e.y,e.gas)
 if(e.tierra){
  const g=pendiente(e.x,e.z,e.a),base=Math.atan(g)
  let rel=e.cabeceo-base
  // La nariz se levanta sólo cuando el elevador ya tiene aire.
  const meta=V>21?max(0,m.cabeceo)*.215*clip((V-21)/6,0,1):0
  rel+=(meta-rel)*(1-exp(-dt*2.6))
  e.cabeceo=base+rel
  e.alabeo*=exp(-dt*6)
  const CL=sustentacion(rel),L=q*CL,D=q*resistencia(CL,rel),N=max(0,W-L-T*sin(rel))
  const roce=(f.rodadura+(m.freno?f.freno:0))*N
  const activa=T*cos(rel)-D*Math.sign(e.u)-W*sin(base)
  if(abs(e.u)<.12&&abs(activa)<=roce)e.u=0
  else{
   const antes=e.u,signo=Math.sign(e.u)||Math.sign(activa)
   e.u+=(activa-signo*roce)/f.masa*dt
   if(antes*e.u<0)e.u=0
  }
  e.rueda+=(m.timon-e.rueda)*(1-exp(-dt*5))
  // Rueda de nariz: giro cerrado al rodar, limitado a 2 m/s² laterales.
  const curva=.5/f.batalla
  e.a+=e.rueda*curva/hypot(1,curva*e.u*e.u/2)*e.u*dt
  e.x+=sin(e.a)*e.u*dt;e.z-=cos(e.a)*e.u*dt
  e.y=suelo(e.x,e.z);e.w=e.u*g
  e.perdida=false
  if(L*cos(base)+T*sin(e.cabeceo)>W&&rel>.02){e.tierra=false;e.y+=.02}
  return e
 }
 const senda=atan2(e.w,max(e.u,.1)),alfa=clip((e.cabeceo-senda)/max(.5,cos(e.alabeo)),-.6,.9)
 e.perdida=alfa>ANGULO
 const CL=sustentacion(alfa),L=q*CL,D=q*resistencia(CL,alfa)
 const s=sin(senda),c=cos(senda)
 e.u=max(0,e.u+(T*cos(e.cabeceo)-D*c-L*cos(e.alabeo)*s)/f.masa*dt)
 e.w+=((T*sin(e.cabeceo)-D*s+L*cos(e.alabeo)*c)/f.masa-G)*dt
 // Viraje coordinado. El pedal añade una guiñada pequeña.
 e.rueda+=(m.timon-e.rueda)*(1-exp(-dt*3))
 e.a=giro(e.a+(L*sin(e.alabeo)/(f.masa*max(e.u,12))+e.rueda*.09*mando)*dt)
 // En pérdida la nariz cae aunque se tire del mando.
 const ritmo=m.cabeceo*.34*mando-(e.perdida?.34+1.2*(alfa-ANGULO):0)
 e.cabeceo=clip(e.cabeceo+ritmo*dt,-.75,.62)
 // El alabeo se conserva. Por debajo de 6° se nivela solo.
 const nivelar=!m.alabeo&&abs(e.alabeo)<.105?-e.alabeo*1.6:0
 e.alabeo=clip(e.alabeo+(m.alabeo*.8*mando+nivelar)*dt,-1.05,1.05)
 e.x+=sin(e.a)*e.u*dt;e.z-=cos(e.a)*e.u*dt;e.y+=e.w*dt
 const piso=suelo(e.x,e.z)
 if(e.y<=piso){
  const g=pendiente(e.x,e.z,e.a),golpe=max(0,e.u*g-e.w)
  e.y=piso
  const fuerte=golpe>4||abs(e.alabeo)>.21||e.cabeceo-Math.atan(g)<-.1
  e.toque={golpe,tipo:fuerte?'siniestro':golpe>=2?'rebote':'bien'}
  if(fuerte){e.u=e.w=0;e.tierra=true}
  else if(golpe>=2)e.w=e.u*g+.4*golpe
  else{e.tierra=true;e.w=e.u*g}
 }
 return e
}

export function crear({T,scene,camera,p,altura,pendiente,cargarPagina,enMapa,say,alSiniestro,alEstrellarse,choca,hud,invalidar,mats,audio}){
 // Con teclado, con mando o con los dedos.
 const segun=(teclas,mando,dedos)=>c.dedos&&!usando?dedos:segunMando(teclas,mando)
 const {g:obj,animar,piloto:figura,pintarCabina,silueta}=modeloAvioneta(T,mats)
 const fuego=explosion(T,scene)
 obj.name='Avioneta';obj.rotation.order='YXZ';scene.add(obj)
 const perfilSol={auto:true,malla:silueta,radio:6}
 function proyectar(sol){
  if(c.nivel>=25||!obj.visible){
   if(perfilSol.sol)perfilSol.sol.visible=false
   return
  }
  const q=camera.position
  sol.incluir(obj,perfilSol,(c.x-q.x)**2+(c.z-q.z)**2)
 }
 const {caja:panel,aviso:tablero,pintar}=tableroVuelo(hud)
 const suelo=(x,z)=>altura(x,z)+.083,rampa=(x,z,a)=>pendiente(x,z,a,4)
 const c={avion:true,ride:false,modelo:'Monomotor Sabana 180',tipo:'avioneta',obj,nivel:0,salud:100,
  semilargo:4,semiancho:5.7,vista:0,distancia:12,dimensiones:{x:-5.5,w:4.8,z:-2.9},mandos:{gas:0,timon:0,cabeceo:0,alabeo:0,freno:false},e:null,piloto:null}
 let muerte=null,camA=0,camB=0,camG=0,rpm=0,motor=null,espera=0,paginas=0,reloj=0,ultimoAviso=0
 function colocar(){
  const e=c.e
  Object.assign(c,{x:e.x,z:e.z,a:e.a})
  c.nivel=e.tierra?0:max(0,e.y-suelo(e.x,e.z))
  obj.position.set(e.x,e.y,e.z);obj.rotation.set(e.cabeceo,-e.a,-e.alabeo)
  if(p.seat===c)Object.assign(p,{x:e.x,z:e.z,a:e.a,v:e.u,steer:0})
 }
 // Sitio donde espera y al que vuelve: la cabecera de Guaymaral u otro que le den.
 let puesto=CABECERA
 function reponer(nuevo){
  if(nuevo!==undefined)puesto=nuevo||CABECERA
  const [x,z,a]=puesto
  c.piloto=null
  c.e=nuevoEstado(x,z,a,suelo(x,z));c.e.cabeceo=Math.atan(rampa(x,z,a))
  espera=0;muerte=null;fuego.apagar();obj.visible=true;camA=a;camB=camG=0;c.vista=0;figura.visible=true;invalidar?.();colocar()
 }
 c.subir=()=>{
  Object.assign(p,{seat:c,pitch:0,aim:0,v:0,steer:0,balance:0,empuje:0,arrastre:0,volante:0});camA=c.e.a;colocar()
 }
 c.puedeBajar=()=>!espera&&c.e.tierra&&abs(c.e.u)<.6
 c.cerca=()=>c.e.tierra&&!espera&&hypot(p.x-c.x,p.z-c.z)<5.5
 c.leer=(k,m)=>{
  const v=(a,b,n=0)=>clip(Number(!!k[a])-Number(!!k[b])+n,-1,1)
  // Flecha abajo es tirar del mando: sube la nariz. m: lo que pide el mando, analógico.
  Object.assign(c.mandos,{gas:v('KeyW','KeyS',m?.gas),timon:v('KeyD','KeyA',m?.timon),cabeceo:v('ArrowDown','ArrowUp',m?.cabeceo),
   alabeo:v('ArrowRight','ArrowLeft',m?.alabeo),freno:!!(k.Space||m?.freno)})
 }
 c.paso=dt=>{
  if(espera)return 0
  const {x,z,y,a}=c.e
  if(c.piloto)c.piloto.paso(c.e,dt)
  else avanzar(c.e,c.mandos,dt,suelo,rampa)
  // Rodando también se choca: rápido se estrella, despacio rebota y se puede girar. Sólo cuenta si un
  // instante antes estaba libre: si la cuadra cargó con el avión ya metido en algo, puede salir.
  const e=c.e,t=e.toque,golpe=!c.piloto&&!!choca?.(e),nuevo=golpe&&e.tierra&&!choca({...e,x,z,y,a})
  const edificio=golpe&&(!e.tierra||nuevo&&e.u>8)
  if(nuevo&&!edificio){
   Object.assign(e,{x,z,y,a,gas:0,u:e.u>0?-max(1.5,.35*e.u):0})
   say(segun(tr('Chocaste rodando · Gira con A o D y vuelve a acelerar'),tr('Chocaste rodando · Gira con LB o RB y vuelve a acelerar'),tr('Chocaste rodando · Gira con la palanca y vuelve a acelerar')))
  }
  // Contra un edificio, o contra el suelo a más de 8 m/s, no se sale vivo. Se queda ahí hasta reponer().
  if(alEstrellarse&&(edificio||t?.tipo==='siniestro'&&t.golpe>8)){
   espera=Infinity;fuego.estallar(e.x-1.5*sin(e.a),e.y+1.5,e.z+1.5*cos(e.a),edificio?[-sin(e.a),.15,cos(e.a)]:[.4*sin(e.a),.6,-.4*cos(e.a)]);fuego.sonar(audio?.())
   e.gas=e.u=e.w=0;c.vista=0;obj.visible=false;p.aim=p.pitch=0;invalidar?.();colocar()
   // Primero se ve la explosión; la pantalla de muerte llega después.
   muerte={t:0,causa:tr(edificio?'Te estrellaste contra un edificio':'Te estrellaste contra el suelo')}
   return 0
  }
  if(t?.tipo==='siniestro'){
   espera=2.4;c.e.gas=0
   say(tr('Aterrizaje demasiado fuerte · Vuelves a la cabecera'))
  }else if(t?.tipo==='rebote')say(tr('Toque duro · {n} m/s',{n:t.golpe.toFixed(1).replace('.',region==='es-CO'?',':'.')}))
  else if(t)say(tr('Buen toque'))
  colocar()
  return 0
 }
 // C: persecución, cabina y ala.
 const ojo=new T.Vector3(),giroVista=new T.Quaternion(),ejeX=new T.Vector3(1,0,0),ejeY=new T.Vector3(0,1,0)
 c.cambiarVista=()=>{c.vista=(c.vista+1)%3;figura.visible=c.vista!==1;p.aim=p.pitch=0;invalidar?.()}
 c.camara=dt=>{
  const e=c.e,k=1-exp(-dt*3.2)
  camA+=giro(e.a-camA)*k
  camB+=((e.tierra?0:.55*atan2(e.w,max(e.u,8)))-camB)*k
  camG+=((e.tierra?0:e.alabeo)*.16-camG)*k
  if(abs(e.u)>4){p.aim-=giro(p.aim)*(1-exp(-dt*1.2));p.pitch*=exp(-dt*1.2)}
  if(c.vista){
   obj.updateMatrixWorld()
   ojo.set(...(c.vista===1?[-.27,1.80,-.06]:[5.0,3.35,5.6])).applyMatrix4(obj.matrixWorld)
   camera.position.copy(ojo);camera.quaternion.copy(obj.quaternion)
   camera.quaternion.multiply(giroVista.setFromAxisAngle(ejeY,-p.aim+(c.vista===2?.42:0)))
   camera.quaternion.multiply(giroVista.setFromAxisAngle(ejeX,p.pitch-(c.vista===1?.03:.16)))
   camera.position.y=max(camera.position.y,altura(ojo.x,ojo.z)+.4)
  }else{
   const a=camA+p.aim,b=clip(camB+p.pitch,-1,1),d=c.distancia+(muerte?26*(1-exp(-muerte.t*1.6)):0)
   const x=e.x-d*sin(a)*cos(b),z=e.z+d*cos(a)*cos(b),y=max(e.y+3.7-d*sin(b),altura(x,z)+1.1)
   camera.position.set(x,y,z)
   camera.lookAt(e.x+3*sin(a),e.y+1.9,e.z-3*cos(a))
   camera.rotateZ(-camG)
  }
  // El bucle suma el relieve bajo la cámara. Aquí la cota ya es absoluta.
  camera.position.y-=altura(camera.position.x,camera.position.z)
 }
 function consejo(){
  const e=c.e,m=c.mandos
  if(c.piloto)return segun(tr('VUELO AUTOMÁTICO · Las teclas no mandan'),tr('VUELO AUTOMÁTICO · Los controles no mandan'),tr('VUELO AUTOMÁTICO · Los controles no mandan'))
  if(!e.tierra)return e.perdida?segun(tr('Suelta ↓ y baja la nariz con ↑'),tr('Baja la nariz: empuja el stick izquierdo'),tr('Sin velocidad: mantén Gas'))
   :segun(tr('↓ sube la nariz · ↑ la baja · ← → inclinan'),tr('Stick atrás sube la nariz · adelante la baja · a los lados inclina'),tr('Palanca arriba sube · abajo baja · a los lados gira'))
  if(e.u>=34)return segun(tr('YA: mantén ↓ y suéltala al despegar'),tr('YA: hala el stick izquierdo y suéltalo al despegar'),tr('¡YA! Palanca hacia arriba'))
  if(m.freno&&e.gas>0)return segun(tr('Suelta Espacio: estás frenando'),tr('Suelta LT: estás frenando'),tr('Suelta Freno: estás frenando'))
  if(e.gas<.95)return segun(tr('Mantén W hasta POT 100 %'),tr('Mantén RT hasta POT 100 %'),tr('Mantén Gas hasta POT 100 %'))
  return segun(tr('Acelerando: con {n} kt mantén ↓ para despegar',{n:Math.round(34*1.94384)}),tr('Acelerando: con {n} kt hala el stick izquierdo para despegar',{n:Math.round(34*1.94384)}),tr('Acelerando: a {n} nudos, palanca hacia arriba',{n:Math.round(34*1.94384)}))
 }
 function instrumentos(){
  const e=c.e,V=hypot(e.u,e.w)
  const datos={vel:V*1.94384,alt:(2550+e.y)*3.28084,suelo:max(0,e.y-altura(e.x,e.z)),vario:e.w*196.85,rumbo:((e.a*180/PI+27.25)%360+360)%360,
   gas:e.gas,cabeceo:e.cabeceo,alabeo:e.alabeo,perdida:e.perdida,mandos:c.mandos}
  if(c.vista===1)pintarCabina(datos)
  pintar(datos)
  const texto=consejo()
  if(!window.resultadoVuelo&&tablero.textContent!==texto)tablero.textContent=texto
 }
 // Una vez por cuadro, dentro o fuera de la avioneta.
 function actualizar(dt){
  const e=c.e,ocupada=p.seat===c
  panel.hidden=!ocupada
  figura.visible=ocupada&&c.vista!==1
  // Al viajar por el mapa en pleno vuelo no puede quedar colgada del aire.
  if(!ocupada&&(!e.tierra||espera)){reponer();return}
  fuego.actualizar(dt)
  if(muerte&&(muerte.t+=dt)>2.4&&!muerte.dicho){muerte.dicho=true;alEstrellarse(muerte.causa)}
  if(espera&&(espera-=dt)<=0){espera=0;alSiniestro()}
  if(!ocupada&&e.gas){e.gas=0;e.u=0}
  if(!ocupada&&e.y!==suelo(e.x,e.z)){e.y=suelo(e.x,e.z);colocar()}
  reloj+=dt
  // En ralentí a 700 rpm mientras hay piloto. La hélice se frena al bajar.
  rpm+=((ocupada&&!espera?700+1850*e.gas+3.4*e.u*(1-e.gas):0)-rpm)*(1-exp(-dt*(ocupada?2.6:1.1)))
  animar(dt,c.mandos,rpm*PI/30,e.u,e.tierra)
  const ac=audio?.()
  if(ac&&(motor||ac.state==='running')){motor??=motorAvioneta(ac);motor(rpm,e.gas,ocupada?hypot(e.u,e.w):0,c.vista===1)}
  if(!ocupada)return
  if(reloj-ultimoAviso>.05){ultimoAviso=reloj;instrumentos()}
  // Pedir el relieve fino por delante: al llegar puede mover el suelo 20 m.
  if(reloj>paginas){
   paginas=reloj+.5
   for(const t of [0,4,9]){
    const x=e.x+sin(e.a)*e.u*t,z=e.z-cos(e.a)*e.u*t
    if(enMapa(x,z))cargarPagina(x,z).catch(()=>{})
   }
  }
 }
 let alta=false
 const lejosDeLaCalle=()=>alta=p.seat===c&&c.nivel>(alta?70:90)
 reponer()
 p.avion=c
 return {c,actualizar,reponer,get puesto(){return puesto},tablero,lejosDeLaCalle,proyectar,get alturaVuelo(){return p.seat===c?c.nivel:0}}
}
