// Coordinates in metres, velocity in m/s. Heading increases clockwise.
import {bloqueo as blocked,calleCercana,ubicarAuto} from './espacio.js'
import {cars,traffic} from './cars.js'
import {rides,pose as poseRide,devolverPiloto} from './rides.js'
import {conducir,inercia,detenerGolpe,soltarEnMarcha} from './choques.js'
import {cierre,chocaCuerpo} from './calzadaCerrada.js'
import {apoyoMonumento,apoyoRosa,apoyoAndino,apoyoUnilago,apoyoNoroccidente,apoyoSantaAna,pisoMuelle} from './sedes.js'
export {blocked}
const {cos,sin,abs,hypot,min,max}=Math,clip=(x,a,b)=>min(b,max(a,x))
export const actor={x:5.45,z:-140.90,a:-1.45,pitch:.13,v:0,steer:0,seat:null,bob:0,height:1.955,aim:0}
// Plataforma comercial de Ak 15 con calle 93. Perfil continuo entre
// los cantos de las cinco gradas de 19007, suavizado en las dos esquinas.
const largo15=hypot(.4,13.3),u15=.4/largo15,v15=-13.3/largo15
function apoyoEsquina15(x,z){
 const dx=x-108.9,dz=z-28.49,s=dx*u15+dz*v15,d=dx*v15-dz*u15
 if(d<0||d>=2.475||s<-.15||s>largo15+.15)return 0
 return .66*clip((2.475-d)/1.55,0,1)*clip((min(s,largo15-s)+.15)/.4,0,1)
}
const origin={...actor}
let places
export function reset(){
 if(!places)places=cars.map(q=>[q.x,q.z,q.a,!!q.bahia])
 if(actor.seat?.tm)actor.seat.devolver(actor.seat)
 actor.puerta=null;actor.seat=null;actor.impacto=0;actor.vehiculoPrevio=null;soltar(actor)
 cars.forEach((q,i)=>{
  detenerGolpe(q)
  const [x,z,a,bahia]=places[i]
  Object.assign(q,{bahia,salud:100,desplazado:false,contacto:0,apoyo:0,inclinacionVial:undefined})
  if(q.pool){q.obj.visible=false;return}
  ubicarAuto(q,x,z,a);q.obj.visible=true
 })
 for(let i=rides.length-1;i>=0;i--)if(rides[i].delTrafico)devolverPiloto(actor,i)
 for(const q of rides){
  Object.assign(q,q.origen,{tomado:false,ocultaCapo:false,px:null,pz:null,nivel:0,vuelco:null})
  q.obj.visible=true
  poseRide(q)
 }
 Object.assign(actor,origin)
}
export function ocupado(c){
 if(!c)return false
 // En las dos ruedas "tomado" sólo indica si se dibuja el cuerpo sobre
 // el asiento. El piloto autónomo deja de estar activo al ceder el mando.
 // El que entra o sale de un parqueadero (guiado) lleva conductor aunque
 // pertenezca a la reserva de carros quietos.
 return c.ride?!!c.activo:!c.tomado&&(!!c.tm||!!c.guiado||traffic.includes(c))
}
// Medir al costado más cercano, incluyendo el remolque del articulado.
function distanciaBus(c){
 const dx=actor.x-c.x,dz=actor.z-c.z
 function distancia(a,desde,hasta){
  const f=dx*sin(a)-dz*cos(a)
  return hypot(dx*cos(a)+dz*sin(a),f-clip(f,desde,hasta))
 }
 if(c.tm)return min(distancia(c.a,0,10.6),distancia(c.b,-7.08,0))
 const l=c.contorno?.largo??5,e=c.contorno?.centro??0
 return distancia(c.a,-l-e,l-e)
}
export function closest(nivel=0,buses=[]){
 if(actor.avion?.cerca())return actor.avion
 let puntaje=Infinity,best=null
 for(const lista of [cars,traffic])for(const c of lista){
  if(c.salud===0||c.inactivo||c.obj.visible===false||abs((c.nivel||0)-nivel)>1.25)continue
  const x=c.x-actor.x,z=c.z-actor.z,r=lista===traffic&&!c.tomado?4.65:5.97
  if(c.bus){
   if(abs(x)>12||abs(z)>12)continue
   const valor=distanciaBus(c)
   if(valor<4.1&&valor<puntaje){puntaje=valor;best=c}
   continue
  }
  if(abs(x)>r||abs(z)>r)continue
  const d=hypot(x,z)
  if(d>r)continue
  const frente=x*sin(actor.a)-z*cos(actor.a)
  const valor=d-.34*frente
  if(valor<puntaje){puntaje=valor;best=c}
 }
 for(const c of buses){
  if(!c.tm||!c.disponible||!c.obj?.visible||c.salud===0||abs(c.offset-nivel)>1.25||
     abs(c.x-actor.x)>15||abs(c.z-actor.z)>15)continue
  // Se maneja desde la cabina: ofrecerlo solo junto al conductor, no en cada puerta.
  // El que ya se tomó se retoma desde cualquier lado.
  const valor=c.tomado?distanciaBus(c):hypot(c.x+9.7*sin(c.a)-.45*cos(c.a)-actor.x,c.z-9.7*cos(c.a)-.45*sin(c.a)-actor.z)
  if(valor<(c.tomado?4.1:2.3)&&valor<puntaje){puntaje=valor;best=c}
 }
 for(const c of rides){
  if(c.tomado||c.obj.visible===false||abs((c.nivel||0)-nivel)>1.25)continue
  const x=c.x-actor.x,z=c.z-actor.z
  if(abs(x)>2.8||abs(z)>2.8)continue
  const d=hypot(x,z),frente=x*sin(actor.a)-z*cos(actor.a),valor=d-.34*frente
  if(d<2.8&&valor<puntaje){puntaje=valor;best=c}
 }
 // Dar tiempo a alcanzar la acción cuando el piloto pasa junto al jugador.
 // La flota es pequeña y sólo se consulta a pie, al actualizar el aviso.
 const ligeros=actor.movilidad?.ligeros
 if(ligeros)for(const c of ligeros){
  if(!c.activo||c.vuelco||!c.obj.visible||abs((c.nivel||0)-nivel)>1.25)continue
  const x=c.x-actor.x,z=c.z-actor.z
  if(x*x+z*z>3.5**2)continue
  const valor=hypot(x,z)-.34*(x*sin(actor.a)-z*cos(actor.a))
  if(valor<puntaje){puntaje=valor;best=c}
 }
 return best
}
// La cabina pertenece al bus abordado, incluso si hay otro vehículo más cerca.
export function vehiculoAccion(piso){
 const bus=piso?.enBus
 if(!bus)return closest(piso?.offset||0,piso?.buses)
 return piso.enCabina&&bus.disponible&&bus.obj?.visible&&bus.salud!==0&&!bus.tomado?bus:null
}
export function enter(piso,alTomar,enMarcha=false){
 let p=actor,c=p.seat
 if(c?.avion){
  if(!c.puedeBajar())return 'Detén la avioneta en tierra para bajar'
  Object.assign(p,{seat:null,x:c.x-1.9*cos(c.a),z:c.z-1.9*sin(c.a),a:c.a-1.21,pitch:0,v:0,steer:0,aim:0})
  return ''
 }
 if(c){
  if(abs(p.v)>1.05&&(!enMarcha||c.bus||c.tm||c.ride))return 'Frena para poder bajar'
  const puertas=c.tm?[6.69,4.35,1.76,8.5]:c.bus?[c.bus.puerta,0,-2,2]:c.ride?[0,-.5,.5,-1,1]:[0,-1,1,-2,2]
  for(const side of c.bus?[1,-1]:[-1,1])for(const d of puertas){
   let x=c.x+side*(c.ride?.85:c.tm||c.bus?2.04:1.72)*cos(c.a)+d*sin(c.a),z=c.z+side*(c.ride?.85:c.tm||c.bus?2.04:1.72)*sin(c.a)-d*cos(c.a)
   if(blocked(x,z,.31,null,true,c.nivel||0)||piso&&!piso.permiteAuto(x,z,c.a,c))continue
   if(c.ride){c.tomado=false;c.ocultaCapo=false;poseRide(c)}
   soltar(p);p.vehiculoPrevio=null
   if(c.tm){c.v=0;c.ocultaCapo=false}
   else if(!c.ride)ubicarAuto(c,c.x,c.z,c.a)
   c.obj.visible=true
   if(abs(p.v)>1.05)soltarEnMarcha(c,p.v)
   Object.assign(p,{seat:null,x,z,a:c.a-side*1.21,pitch:-.12,v:0,steer:0,aim:0})
   return ''
  }
  return 'Acércate a un espacio libre'
 }
 if(piso?.enBus&&!piso.enCabina)return 'Baja en la próxima estación, o ve hasta la cabina para manejar'
 c=vehiculoAccion(piso)
 if(!c)return 'Acércate a un vehículo'
 if(c.avion){c.subir();return ''}
 if(c.ride){
  if(c.vuelco&&blocked(c.x,c.z,.42,null,true,c.nivel||0))return 'Despeja el vehículo para poder levantarlo'
  if(ocupado(c)){
   // Transferir el mismo objeto antes del siguiente paso de tráfico.
   // Así no se mueve por la ruta ni se detecta a sí mismo como obstáculo.
   const flota=p.movilidad.ligeros
   flota.splice(flota.indexOf(c),1)
   c.activo=false;c.marcha=0;c.ruta=null;c.origenLigero=null;c.delTrafico=true
   rides.push(c)
   alTomar?.(c.x,c.z,c.a,c.nivel||0)
  }
  // El piloto de una moto levantada no debe heredar la pose de caída.
  if(c.vuelco){
   const datos=c.obj.userData
   if(c.vuelco.articulado)datos.articular(c.vuelco,0,0,0)
   datos.rider.position.set(0,0,0)
   datos.rider.rotation.set(0,0,0)
   datos.rider.scale.setScalar(1)
  }
  c.vuelco=null;c.tomado=true;c.nivel=piso?.offset||0;poseRide(c)
  Object.assign(p,{seat:c,x:c.x,z:c.z,a:c.a,pitch:0,steer:0,aim:0,v:0});return ''
 }
 if(c.tm){
  if(!c.tomado)alTomar?.(c.x+8*sin(c.a),c.z-8*cos(c.a),c.a,c.offset)
  c.tomar(c)
  Object.assign(p,{seat:c,x:c.x,z:c.z,a:c.a,pitch:0,steer:0,aim:0,v:0})
  return ''
 }
 if(ocupado(c)){
  c.tomado=true;c.marcha=0
  alTomar?.(c.x,c.z,c.a,c.nivel||0)
 }
 detenerGolpe(c);c.bahia=false;c.contacto=0;c.desplazado=true
 Object.assign(p,{seat:c,x:c.x,z:c.z,a:c.a,pitch:0,steer:0,aim:0,v:0})
 ubicarAuto(c,c.x,c.z,c.a)
 return ''
}
// La batalla manda a baja velocidad. En carretera se limita la aceleración
// lateral y se filtra el volante para poder corregir el rumbo con teclado.
function dinamica(p,c,dt,f,s,freno,agua=0){
 const bici=c.ride&&(c.tipo==='bike'||c.tipo==='ebike')
 const bus=c.tm||c.bus
 const van=!c.ride&&(bus||c.especial||c.semilargo>2.62)
 const batalla=bus?(c.tm?5.37:clip((c.dimensiones?.w??2.5)-(c.dimensiones?.z??-2.5),4,6.5)):c.sport?2.65:clip(((c.dimensiones?.w??1.34)-(c.dimensiones?.z??-1.34))*(c.obj.scale?.z||1),1,4.4)
 const velocidad=abs(p.v),anterior=p.v
 const propio=bus?POR_BUS[c.real]:bici?null:rendimiento(c)
 const maxSpeed=propio?propio[0]:bus?16.7:c.ride?(bici?10:21):c.sport?28:van?17:c.suv?20:19
 const asistencia=!bus&&!c.ride
 const estado=asistencia?clip((c.salud??100)/50,0,1):1
 const potencia=propio?propio[1]:bus?3.65:c.ride?(bici?2.65:6.2):c.sport?9.2:van?4.45:c.suv?5.7:6.6
 let friccion=(bici?.46:c.ride?.72:.95)+.006*p.v*p.v
 const gravedad=clip(9.81*sin(c.inclinacionVial??c.obj.rotation.x),-4.25,4.25)
 const opuesto=f*p.v<0,detener=freno||opuesto
 // Al cerrar el volante, soltar el acelerador antes de frenar progresivamente.
 const cerrar=asistencia?clip((abs(p.steer)-.32)/.68,0,1):0
 const correccion=clip((velocidad-7.3)*cerrar/3,0,1)
 const fuerza=detener?0:(.42+.58*estado)*(1-correccion)*f*(f<0?(bici?1.9:4.6):potencia)*(1-.28*velocidad/maxSpeed)
 if(!detener)friccion+=correccion*5.8
 const retencion=freno?(bici?6:c.ride?9:van?10:14):opuesto?abs(f)*(bici?4.8:van?7:10):0
 // La pendiente actúa también durante el frenado. A mayor velocidad,
 // una película de agua resta más adherencia al neumático.
 const suelo=1-agua*(.24+.17*min(1,velocidad/25))
 const traccion=min(potencia,9.8)*suelo
 const motor=clip(fuerza,-traccion,traccion)
 const frenada=min(retencion,9.4+1.8*max(0,1-velocidad/6))
 const siguiente=p.v+(motor-((f||velocidad>.55)?gravedad:0))*dt
 p.v=clip(Math.sign(siguiente)*max(0,abs(siguiente)-(frenada*suelo+friccion)*dt),-(bici?1.7:c.ride||bus?3:7),maxSpeed)
 if(detener&&anterior*p.v<=0)p.v=0
 const ritmo=asistencia?(s*p.steer<=0?18:15/(1+.02*velocidad)):s*p.steer<=0?10.6:(c.ride?10:8.7)/(1+.036*velocidad)
 p.steer+=(s-p.steer)*(1-Math.exp(-ritmo*dt))
 const agarre=propio?propio[2]:bus?3.9:bici?3.6:c.ride?6.7:c.sport?9:van?5.2:c.suv?6.4:7.4
 const curva=(asistencia?.85:c.ride?.66:.69)/batalla
 // Elipse de adherencia. El ABS reserva margen para corregir el rumbo.
 const uso=min(asistencia?.61:.93,(detener?frenada:abs(motor)/suelo)/10)
 const lateralMax=agarre*(asistencia?1.54:1)*suelo*Math.sqrt(1-uso*uso)
 const k=p.steer*curva/hypot(1,curva*p.v*p.v/lateralMax)
 p.volante=Math.atan(k*batalla)
 const lateral=p.v*p.v*k,acel=clip((p.v-anterior)/max(.001,dt),-10,8)
 // Dos resortes amortiguados, con pasos de hasta 8,3 ms. La carrocería
 // de una camioneta tarda más en asentarse que la de un deportivo.
 const omega=c.sport?17:van||c.suv?10:13
 const pasos=max(1,Math.ceil(dt*120)),h=dt/pasos
 for(let i=0;i<pasos;i++){
  p.vBalance+=h*omega*(omega*(lateral-p.balance)-1.36*p.vBalance)
  p.vEmpuje+=h*omega*(omega*(acel-p.empuje)-1.48*p.vEmpuje)
  p.balance+=h*p.vBalance
  p.empuje+=h*p.vEmpuje
 }
 p.arrastre+=(clip(k*p.v*.14,-.16,.16)-p.arrastre)*(1-Math.exp(-dt*5))
 return k*p.v*dt
}
function soltar(p){
 p.vBalance=p.vEmpuje=p.balance=p.empuje=p.arrastre=p.volante=0
}
// Cada modelo anda distinto: [velocidad máxima en m/s, potencia, agarre].
// Lo que más corre es un carro (el deportivo y después el Tesla); las motos
// grandes quedan entre los sedanes rápidos y los carros de ciudad.
const POR_MODELO={
 sparkgt:[17.8,5.9,7.2],stepway:[19.2,6.1,6.7],aveofamily:[18.7,5.8,6.9],
 // Ciudad y entrada
 picanto3:[15.5,4.9,7.2],twingo:[14.5,4.5,7],grandi10:[16,5.1,7.2],hb20:[17,5.5,7.4],dolphin:[17.5,6.8,7.3],
 swift:[18.5,6.4,7.9],polo:[18.5,6.2,7.8],
 // Sedanes
 logan2:[18,5.7,7.1],symbol:[17.5,5.5,7.1],corsa:[17,5.3,7],mazda3:[22.5,7.7,8.1],
 // Crossover y camionetas
 ecosport:[18,5.5,6.6],vitara:[18.5,5.8,6.7],spin:[17,5,6.3],corollacross:[20,6.4,7],modely:[25.5,9.6,7.7],
 duster1:[19,5.7,6.5],sportage4:[20.5,6.3,6.7],tucson:[20.5,6.3,6.7],cx5:[21.5,6.9,7.1],
 fortuner:[21,6.2,6.2],prado150:[22,6.6,6.3],
 // Platones
 hilux8:[19.5,5.6,5.9],frontier:[19.5,5.5,5.9],ranger:[20.5,6,6],
 // Carga y pasajeros
 kangoo:[16.5,4.6,5.6],h1:[17,4.5,5.3],trafic:[16.5,4.3,5.2],ducato:[15.5,4,5],n300:[13.5,3.6,4.8],
 nhr:[13.5,3.2,4.6],sprinter:[15,3.5,4.6]
}
const POR_MOTO={
 'AKT NKD 125':[17,5.2,6.6],'Yamaha XTZ 150':[20.5,6.5,6.8],'Bajaj Pulsar NS200':[23.5,7.35,7.1],
 'Honda PCX 160':[18.5,5.9,6.6],'Motoneta':[18.5,5.9,6.6],'Yamaha YBR 125':[17.5,5.4,6.6],'Street 150':[17.5,5.4,6.6],'Trail':[20,6.2,6.9],
 'Honda Super Cub':[15.5,4.7,6.3],'Motoneta clásica':[15.5,4.7,6.3],'Naked 200':[21,6.6,6.9],'Naked 150':[23,7.2,7.1],
 'Rappi reparto en moto':[17.5,5.3,6.4],'Bajaj Pulsar 135':[21,6.6,6.9],'Yamaha FZ16':[23,7.2,7.1]}
const DEPORTIVO=[31,10.4,9.2],TAXI=[17.5,5.6,7.2]
// El de carretera pesa 16 toneladas: arranca despacio y sólo corre en recta larga.
const POR_BUS={intermunicipal:[22,2.4,3.4]}
function rendimiento(c){
 // La reserva de parqueados reutiliza un mismo objeto para distintos modelos.
 return c.sport?DEPORTIVO:c.ride?POR_MOTO[c.modelo]||null:c.taxi?TAXI:POR_MODELO[c.real||c.claveLocal]||null
}
export function step(dt,f,s,brake,run,piso,marcha,agua=0,postura){
 let p=actor,c=p.seat,hit=0
 if(c?.avion)return c.paso(dt)
 inercia(dt,p,piso)
 if(c){
  if(c.ride)c.nivel=piso?.offset||0
  if(c.salud===0){f=0;brake=true}
  if(p.vehiculoPrevio!==c){soltar(p);p.vehiculoPrevio=c}
  const giro=dinamica(p,c,dt,f,s,brake,agua),a=p.a+giro
  const x=p.x+sin(a-giro*.5)*p.v*dt,z=p.z-cos(a-giro*.5)*p.v*dt
  // Entre dos monturas se conserva la separación. Un automóvil transmite
  // parte de su impulso al piloto una vez confirmado el movimiento.
  if(c.tm){
   hit=conducir(p,x,z,a,piso,dt)
   if(hit){p.v=c.v=0;soltar(p)}
   else{p.x=x;p.z=z;p.a=a}
   return hit
  }
  hit=c.ride&&p.movilidad?.invade(c,x,z,a)?1:conducir(p,x,z,a,piso,dt)
  if(hit){p.v=0;soltar(p);ubicarAuto(c,p.x,p.z,p.a)}
  else{
   p.x=x;p.z=z;p.a=a
   if(c.ride){c.x=x;c.z=z;c.a=a;poseRide(c)}else ubicarAuto(c,x,z,a)
   // ubicarAuto restablece la rasante en cada paso. Nunca realimentar
   // la suspensión visual al cálculo de gravedad ni al de colisiones.
   if(c.inclinacionVial==null)c.inclinacionVial=c.obj.rotation.x
   c.obj.rotation.x+=p.empuje*(c.ride?.0021:c.sport?.0016:.0027)
   c.obj.rotation.z+=(c.ride?-Math.atan(p.balance/9.81)*.76:p.balance*(c.sport?.002:c.suv?.005:.0037))
   if(c.wheels)for(let w of c.wheels)w.rotation.x-=dt*p.v/.357
  }
 }else{
  // A pie: caminata a 1,7 m/s y, con Shift (o la palanca a fondo), carrera a 5,25 m/s.
  const bajo=postura?.agachado||0,apuntar=postura?.apuntar
  const normal=apuntar?1.54:run?5.25:1.7
  const speed=(normal+((apuntar ? .83 : 1.04)-normal)*bajo)/max(1,hypot(f,s))
  const vx=speed*(sin(p.a)*f+cos(p.a)*s),vz=speed*(-cos(p.a)*f+sin(p.a)*s)
  const pasoPie=marcha?.desplazar?.(dt,vx,vz,agua)
  let x=p.x+dt*(pasoPie?.x??vx),z=p.z+dt*(pasoPie?.z??vz)
  const salida=p.puerta
  if(salida&&!salida.entra&&salida.v){
   // El momento pasa a los pasos de recuperación, con el mismo barrido
   // de obstáculos que usa el jugador a pie.
   const ds=dt*clip(salida.v,-7,7)*Math.exp(-3.6*salida.t)
   x+=sin(salida.a)*ds;z-=cos(salida.a)*ds
  }
  const cruce=marcha?.iniciar(dt,x-p.x,z-p.z)
  if(cruce){x=p.x+cruce.u*cruce.paso;z=p.z+cruce.w*cruce.paso}
  const paso=marcha?.libre||piso?.libre||blocked
  const libre=cierre.gente&&abs(p.nivel||0)<.9?(X,Z,r)=>paso(X,Z,r)||+chocaCuerpo(X,Z,r,p.x,p.z):paso
  const hx=libre(x,p.z,.29),sx=hx?p.x:x
  // Al detenerse o desplazarse solo en X, ambas consultas son idénticas.
  const hz=sx===x&&z===p.z?hx:libre(sx,z,.29)
  marcha?.chocar?.(hx,hz)
  if(hx===2||hz===2)hit=2
  let walk=hypot(hx?0:x-p.x,hz?0:z-p.z)
  if(!hx)p.x=x;if(!hz)p.z=z
  p.velocidad=dt?walk/dt:0
  if(!marcha?.enVuelo)p.bob+=walk*(p.velocidad>2.3?3.82:6.7)
  piso?.actualizarPiso()
  const norte=piso?.sinAnden?.(p.x,p.z)
  let target=(norte?1.642+Math.max(.188,piso.apoyo?.()??.188):calleCercana(p.x,p.z)[0]<0?1.83:1.955)+(walk>.0001&&!marcha?.enVuelo?.023*sin(p.bob):0)
  if(p.x>106&&p.x<110&&p.z>14&&p.z<29)target+=apoyoEsquina15(p.x,p.z)
  else if(p.x>409&&p.x<556&&p.z>968&&p.z<1111)target+=apoyoAndino(p.x,p.z)
  else if(p.x>200&&p.x<470&&p.z>1190&&p.z<1300)target+=apoyoRosa(p.x,p.z)
  else if(p.x>39&&p.x<89&&p.z>1426&&p.z<1547)target+=apoyoUnilago(p.x,p.z)
  else if(p.x> -580&&p.x< -362&&p.z> -670&&p.z< -520)target+=apoyoNoroccidente(p.x,p.z)
  else if(p.z>8975&&p.z<8987&&p.x>1696&&p.x<1708)target+=apoyoMonumento(p.x,p.z)
  else if(p.x>800&&p.x<960&&p.z> -2260&&p.z< -2040)target+=apoyoSantaAna(p.x,p.z)
  else if(p.x> -2412&&p.x< -2384&&p.z>276&&p.z<320||p.x> -2389&&p.x< -2370&&p.z>11848&&p.z<11866||p.x>1230&&p.x<1248&&p.z> -1626&&p.z< -1593){const y=pisoMuelle?.(p.x,p.z);if(y!=null)target+=y-.315} // teatros de la ciudad
  else if(p.x>290&&p.x<318&&p.z>2810&&p.z<2828||p.x>455&&p.x<472&&p.z>5984&&p.z<6011||p.x>1655&&p.x<1670&&p.z>5902&&p.z<5914||p.x>206&&p.x<228&&p.z>2845&&p.z<2896){const y=pisoMuelle?.(p.x,p.z);if(y!=null)target+=y-.315} // teatros de Chapinero
  else if(p.x< -4965&&p.x> -4991||p.x< -1600&&p.x> -1780&&p.z>3480&&p.z<3800||p.x< -4055&&p.x> -4230&&p.z>3225&&p.z<3365||p.x< -3520&&p.x> -3990&&p.z>3180&&p.z<3815||p.x>1910&&p.x<1956&&p.z>9030&&p.z<9044||p.x>2565&&p.x<2660&&p.z>8228&&p.z<8335||p.x>886&&p.x<980&&p.z>8850&&p.z<8908||p.x>520&&p.x<560&&p.z>8262&&p.z<8402||p.x>1655&&p.x<1667&&p.z>10153&&p.z<10160||p.x>994&&p.x<1350&&p.z>9100&&p.z<9503||p.x>2528&&p.x<2670&&p.z>8595&&p.z<8912||p.x< -8419&&p.x> -8449&&(p.z< -1482&&p.z> -1498||p.z< -1295&&p.z> -1313)||p.x< -2255&&p.x> -2350&&p.z>14195&&p.z<14310||p.x< -8285&&p.x> -8337&&p.z>8460&&p.z<8533||p.x< -7056&&p.x> -7153&&p.z>9321&&p.z<9418||p.x>3250&&p.x<3285&&p.z>23985&&p.z<24010){
   const y=pisoMuelle?.(p.x,p.z)
   if(y!=null)target+=y-.315
  }
  p.height+=(target-p.height)*(1-Math.exp(-14*dt))
  marcha?.terminar()
 }
 return hit
}
