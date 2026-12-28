// Turno de conductor de TransMilenio. Al volante de un articulado y metido en el carril, K empieza un turno: el bus
// toma una de las rutas que de verdad pasan por ahí y hay que parar en sus estaciones, arrimar al andén, esperar a que
// la gente baje y suba, y seguir. En el camino pasan cosas (eventosTM.js) y al final pagan según el servicio.
// Las estaciones, las paradas y los pasajeros son los de la flota: aquí solo se decide cuándo abren las puertas.
import {cajas,desvio,muestra,posar,proyectar} from './marchaTM.js'
import {PARADAS,RANGOS,calidadArrimo,elegirRuta,estrellasDe,liquidar,pagaParada,plazo,rangoDe} from './turnoTM.js'
import {esNoche,programa} from './peligroTM.js'
import {panelTM,marcaTM} from './panelTM.js'
import {eventosTM} from './eventosTM.js'
import {esperaPaso} from './calzadaCerrada.js'
import {ocupaTroncal} from './espacio.js'
import {apartar} from './choques.js'
import {puntoMini} from './personajes.js'
import {arsenal,pesos} from './arsenal.js'
import {segun} from './leyendas.js'
import {tr} from './idioma.js'
import {tactil} from './telefono.js'
const {abs,atan2,cos,floor,hypot,max,min,round,sin,sqrt}=Math
const dif=(a,b)=>atan2(sin(a-b),cos(a-b)),limitar=(x,a,b)=>min(b,max(a,x))
const CLAVE='bogotown.troncal',COLOR='#ffc93c',AMARILLO=0xffc93c,VERDE=0x4cd964
const LEJOS=14

const pr=[0,0],pose={}
export function conductorTM(ctx){
 const {T,scene,p,hud,say,piso,altura,malos,ley,salud,ruidos,Batch,ocupado=()=>false,hora=()=>12,alCambiar}=ctx,C=piso.conductor
 let registro={}
 try{registro=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
 const total={turnos:registro.turnos|0,paradas:registro.paradas|0,pasajeros:registro.pasajeros|0,ganado:registro.ganado||0,defendidos:registro.defendidos|0,mejor:registro.mejor|0}
 const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(total))}catch{}}
 const marca=marcaTM({T,scene}),panel=panelTM({hud,opcion:n=>opcion(n)})
 // s: el turno en curso. fase: ruta | arrimo | puertas | cierre
 let s=null,resumen=0,pendiente=null,pintado=0,cercana=null,revisar=0
 const eventos=eventosTM({T,scene,p,piso,malos,salud,ruidos,say,Batch,turno:()=>total.turnos,
  animo:n=>animo(n),cobrar:n=>{if(s)s.propinas+=n},descontar(n){if(!s||s.paradas+s.propinas<n)return false;s.propinas-=n;return true},herido(){if(s)s.heridos++},defendido(){if(s)s.defendidos++;total.defendidos++},fracaso:m=>{if(s)s.fracaso=m}})
 function animo(n){
  if(!s)return
  s.animo=limitar(s.animo+n,0,100);s.nota=(n>0?'+':'−')+abs(round(n));s.notaT=3
 }

 // ---- Empezar y terminar ----
 function empezar(){
  const q=p.seat
  if(!C||!q?.tm)return
  if(q.salud===0)return say(tr('Este bus está averiado. Busca otro.'))
  if(ocupado())return say(tr('Termina primero la misión.'))
  if(ley.estrellas>1)return say(tr('Con la policía detrás nadie se te sube.'))
  const rango=rangoDe(total.turnos),e=elegirRuta(C.red,p.x,p.z,p.a,q.r,PARADAS[rango])
  if(!e)return say(tr('Lleva el bus al carril de TransMilenio, en el sentido de la vía, para empezar el turno.'))
  // Con el uniforme puesto y el bus en su ruta, la patrulla que venía por el robo pasa de largo.
  if(ley.estrellas)ley.limpiar()
  const noche=esNoche(hora())
  q.servicio=true;q.p=0;q.fijo=false;q.cede=Infinity
  C.soltarPuesto(q);C.asignar(q,e.r,e.d)
  s={q,plan:e.paradas,i:0,fase:'ruta',base:-e.d,k:0,t:0,resta:0,lat:0,sep:0,rango,noche,animo:80,nota:'',notaT:0,
   pasa:programa(e.paradas.map(v=>v.peligro),noche),evento:null,cuando:0,
   paradas:0,propinas:0,pasajeros:0,hechas:0,aTiempo:0,perfectas:0,omitidas:0,heridos:0,defendidos:0,
   fuera:0,desviado:0,brusco:0,bajan:0,suben:0,listo:0,suelto:false,error:0,fracaso:null,busca:0,desde:null,avance:0,hondo:0,atasco:0,despeja:0}
  q.guia=guia;q.carril=carril;eventos.tomar(q);resumen=0
  salir(0,true)
  say(tr('Turno en la ruta {ruta} hacia {destino} · {n} paradas',{ruta:e.r.ruta||'TM',destino:e.r.destino,n:s.plan.length}))
  alCambiar?.();pintar(true)
 }
 // Empieza el tramo hacia la parada i.
 function salir(i,primera=false){
  const {q,plan}=s,v=plan[i]
  s.i=i;s.fase='ruta';s.t=0;s.resta=plazo(v.k-s.k)+(primera?6:0);s.evento=primera?null:s.pasa[i-1]
  s.cuando=s.evento==='atraco'?min(9,max(4,(v.k-s.k)/60)):2.4
  q.indice=v.r===q.r?v.j:q.r.paradas.length
  posar(v.r,v.parada.d,pose);s.meta={x:pose.x,z:pose.z,a:pose.a,b:pose.b}
  marca.color(AMARILLO);marca.lado(v.parada.lado<0?-1:1)
  marca.poner(s.meta,altura(pose.x,pose.z)+.19)
 }
 function soltarBus(){
  const {q}=s
  q.p=0;q.fijo=false;q.guia=q.carril=null;q.mira=false;C.soltarPuesto(q)
  eventos.soltar();marca.quitar()
  // De pie en el salón todavía lo sostiene el bus: el servicio acaba cuando se baje o vuelva al volante.
  if(p.seat!==q&&piso.enBus===q)pendiente=q
  else q.servicio=false
  s=null;panel.ocultar();alCambiar?.()
 }
 function terminar(motivo,paga=true,completo=false){
  if(!s)return
  const d=s,plata=paga?liquidar({...d,completo}):0,estrellas=paga?estrellasDe(d):0
  soltarBus()
  if(plata)arsenal.sumar(plata)
  total.ganado+=plata;total.pasajeros+=d.pasajeros;total.paradas+=d.hechas
  const antes=rangoDe(total.turnos)
  if(completo){total.turnos++;total.mejor=max(total.mejor,plata)}
  guardar()
  if(!paga||!d.hechas){say(motivo);return}
  const ahora=rangoDe(total.turnos)
  panel.resumen({titulo:completo?tr('¡Turno terminado!'):motivo,estrellas,total:plata,
   lineas:[[tr('Paradas'),d.hechas+'/'+d.plan.length],[tr('A tiempo'),d.aTiempo],[tr('Arrimos perfectos'),d.perfectas],[tr('Pasajeros'),d.pasajeros],
    ...d.propinas?[[tr('Propinas y premios'),pesos(d.propinas)]]:[],...d.defendidos?[[tr('Atracos frenados'),d.defendidos]]:[],...d.heridos?[[tr('Pasajeros heridos'),d.heridos]]:[]],
   nota:ahora>antes?tr('Ascendiste a {rango}',{rango:tr(RANGOS[ahora])}):completo?segun(tactil?tr('Toca el aviso para otro turno'):tr('K para otro turno'),tr('Cruceta ↓ para otro turno')):''})
  if(completo)ruidos?.compra?.()
  resumen=13
 }
 function alternar(){if(s)terminar(tr('Dejaste el turno a medias'));else empezar()}

 // ---- En el carril ----
 const otra=[0,0]
 function ubicar(dt){
  const {q}=s
  let r=q.r
  if(s.sep>LEJOS&&(s.busca-=dt)<=0){
   // Se salió del carril y puede volver más adelante o más atrás: buscarlo en toda la ruta, de vez en cuando.
   s.busca=.6
   if(proyectar(r,p.x,p.z,0,r.largo,pr)<8)q.d=pr[0]
  }
  let sep=proyectar(r,p.x,p.z,max(0,q.d-45),min(r.largo,q.d+45),pr)
  if(r.continuo&&q.d>r.largo-45){
   const t=r.siguiente,v=proyectar(t,p.x,p.z,0,45,otra)
   if(v<sep-.02||pr[0]>=r.largo-.05&&otra[0]>.05){
    s.base+=r.largo;C.asignar(q,t,otra[0]);r=t;sep=v;pr[0]=otra[0];pr[1]=otra[1]
    const parada=s.plan[s.i];q.indice=parada.r===r?parada.j:r.paradas.length
   }
  }
  q.d=pr[0];s.sep=sep;s.lat=pr[1]-desvio(r,q.d);s.k=s.base+q.d
 }
 // Ayuda al volante: sin tocar A ni D, el bus sigue su carril y se arrima solo a la estación.
 const mira=[0,0],curva=[[0,0],[0,0],[0,0],[0,0],[0,0]]
 function guia(p){
  if(!s||p.v<.6||s.sep>LEJOS/2)return 0
  const {q}=s
  // Antes de una curva cerrada suelta el acelerador: a 50 no cabe un articulado en el retorno de la 80.
  let tope=Infinity
  for(let i=0;i<5;i++)muestra(q.r,q.d+12*i,curva[i])
  for(let i=1;i<4;i++){
   const a=curva[i-1],b=curva[i],c=curva[i+1],k=abs(dif(atan2(c[0]-b[0],b[1]-c[1]),atan2(b[0]-a[0],a[1]-b[1])))/12
   if(k>.012)tope=min(tope,sqrt(max(20,2/k)+7*12*(i-1)))
  }
  q.tope=tope
  muestra(q.r,q.d+max(8.3,.9*p.v),mira)
  const e=dif(atan2(mira[0]-p.x,p.z-mira[1]),p.a)
  return abs(e)>.7?0:limitar(e*3.4,-1,1)
 }
 // Mientras vaya por su carril no lo frenan los separadores, los pasos bajo puentes ni los andenes por donde sí pasa la flota.
 const punto=[0,0]
 function carril(x,z){
  const {q}=s
  if(proyectar(q.r,x,z,max(0,q.d-22),min(q.r.largo,q.d+22),punto)>LEJOS)return false
  // Junto al andén el margen es corto para no meterse en la estación. Seguir derecho o volver al carril siempre se puede.
  const lat=abs(punto[1]-desvio(q.r,punto[0]))
  return lat<(abs(s.falta)<70?.8:2.4)||lat<3.6&&lat<abs(s.lat)+.002
 }
 // Atascado contra algo por fuera del carril: después de insistir tres segundos con el acelerador, el bus vuelve a su vía.
 function rescatar(dt){
  const {q}=s
  s.atasco=q.pide>.2&&abs(p.v)<.3?s.atasco+dt:0
  if(s.atasco>1.2)s.despeja=6
  if((s.despeja-=dt)>0&&q.pide>.2&&p.v<4)apartar(q,dt)
  if(s.atasco<3)return
  s.atasco=1.5
  posar(q.r,q.d,pose)
  if(hypot(pose.x-p.x,pose.z-p.z)<.5&&abs(dif(pose.a,p.a))<.08)return
  for(const [x,z,a,l] of cajas(pose))for(const t of [-1,-.5,0,.5,1])if(ocupaTroncal(x+t*l*sin(a),z-t*l*cos(a),1.3,q,q.nivel))return
  p.x=q.x=pose.x;p.z=q.z=pose.z;p.a=q.a=pose.a;q.b=pose.b;p.v=q.v=0;s.atasco=0
  say(tr('De vuelta en el carril'))
 }
 const enParada=()=>s.plan[s.i].parada.puesto
 const estorba=()=>{const b=enParada()?.bus;return b&&b!==s.q&&b.activo?b:null}

 function ruta(dt){
  const {q}=s,v=s.plan[s.i],falta=v.k-s.k,sentado=p.seat===q
  s.falta=falta
  if(sentado)rescatar(dt)
  // Otro bus en la misma parada: que se apure, y mientras tanto no corre el tiempo.
  const b=falta<90&&estorba()
  if(b&&b.p>5)b.p=5
  q.cede=abs(q.nivel||0)<1?esperaPaso(q.x,q.z,sin(q.a),-cos(q.a),9.9):Infinity
  if(!b&&!eventos.atraco&&sentado&&q.cede>12)s.resta-=dt
  if(s.sep>LEJOS){
   s.desviado+=dt
   if(s.desviado>3&&s.desviado-dt<=3){animo(-6);say(tr('Te saliste de la ruta. Vuelve al carril.'))}
   if(s.desviado>28)return terminar(tr('Te saliste de la ruta: otro conductor siguió con el recorrido'))
  }else s.desviado=max(0,s.desviado-2*dt)
  if(s.evento&&s.t>s.cuando&&falta>90){
   const e=s.evento;s.evento=null
   eventos.iniciar(e,{nivel:s.plan[max(0,s.i-1)].peligro,rango:s.rango,noche:s.noche})
  }
  if(falta<-LEJOS){
   s.omitidas++;animo(-12);say(tr('¡Se pasó la parada! {nombre} quedó atrás.',{nombre:v.parada.nombre}))
   eventos.llegar(false);eventos.bajar()
   if(s.i+1>=s.plan.length)return terminar(tr('Turno terminado'),true,s.hechas>=s.plan.length/2)
   return salir(s.i+1)
  }
  if(falta<80)marca.alto(altura(s.meta.x,s.meta.z)+.19+(abs(q.nivel||0)>.3?q.nivel:0))
  marca.color(abs(falta)<4&&abs(s.lat)<1.2?VERDE:AMARILLO)
  if(sentado&&!b&&abs(p.v)<.35&&abs(falta)<7&&abs(s.lat)<2.2&&cos(p.a-s.meta.a)>.985){
   s.fase='arrimo';s.t=0;s.error=falta;q.fijo=true;p.v=0;s.desde={x:p.x,z:p.z,a:p.a,b:q.b}
  }
 }
 // El último metro lo hace solo, para que las puertas del bus casen con las de la estación.
 function arrimo(){
  const {q,desde:a,meta:m}=s,u=min(1,s.t/(.35+abs(s.error)*.16)),k=u*u*(3-2*u)
  p.x=q.x=a.x+(m.x-a.x)*k;p.z=q.z=a.z+(m.z-a.z)*k;p.a=q.a=a.a+dif(m.a,a.a)*k;q.b=a.b+dif(m.b,a.b)*k;p.v=q.v=0
  if(u<1)return
  const v=s.plan[s.i],puesto=v.parada.puesto,calidad=calidadArrimo(s.error),aTiempo=s.resta>=0
  q.d=v.parada.d;q.indice=v.j+1;q.ocupa=puesto;puesto.bus=q;q.cola=20;q.p=q.estadia=600
  s.fase='puertas';s.t=0;s.listo=0;s.suelto=false;s.hondo=0;s.antes=null;s.simula=null;s.calidad=calidad;s.llego=aTiempo;s.montados=0
  s.hechas++;if(aTiempo)s.aTiempo++;if(calidad===2)s.perfectas++
  animo([-2,1,3][calidad]+(aTiempo?1:-4))
  marca.quitar()
  const e=eventos.tipo
  eventos.llegar(aTiempo)
  if(!e)say(tr(calidad===2?'¡Arrimo perfecto!':calidad?'Buen arrimo':'Quedó corrido, pero sirve')+(aTiempo?'':' · '+tr('llegaste tarde')))
 }
 function contar(dt){
  const c=C.viajeros.embarque(s.q)
  if(c&&!c.vacio){s.bajan=c.bajan;s.suben=c.suben;s.simula=null}
  else if(s.t>3.2){
   // Sin figuras en la estación (equipos lentos, puertas que no casan) la gente se cuenta sin verla.
   s.simula??={bajan:3+floor(Math.random()*6),suben:4+floor(Math.random()*7),t:0}
   const m=s.simula
   if((m.t-=dt)<=0){m.t=.55;if(m.bajan)m.bajan--;else if(m.suben)m.suben--}
   s.bajan=m.bajan;s.suben=m.suben
  }
  if(s.antes)s.montados+=max(0,s.antes.suben-s.suben)
  else if(c||s.simula)s.antes={bajan:0,suben:0}
  if(s.antes){s.antes.bajan=s.bajan;s.antes.suben=s.suben}
  return !!s.antes
 }
 function puertas(dt){
  const {q}=s,ultima=s.i===s.plan.length-1,sentado=p.seat===q
  q.p=max(30,600-s.t)
  const cuenta=contar(dt),libre=cuenta&&!s.bajan&&!s.suben
  s.listo=libre&&s.t>3.5?s.listo+dt:0
  if(s.t>1&&!s.bajo){s.bajo=true;if(eventos.artista)eventos.bajar()}
  if(s.t>2.4&&!s.subio){s.subio=true;if(!ultima)eventos.subir(s.pasa[s.i])}
  if(!q.arranca)s.suelto=true
  s.hondo=q.arranca&&s.suelto?s.hondo+dt:0
  // Acelerar cierra: de una si ya no falta nadie; si falta gente, hay que insistir.
  if(s.listo>.7?ultima||s.hondo>0:s.t>2.5&&s.hondo>.9&&sentado){
   if(!libre){
    if(s.bajan){animo(-3-min(6,s.bajan));say(tr('¡Falta gente por bajar!'))}
    else{animo(-2-min(5,s.suben));say(tr('Dejaste gente en el andén'))}
   }
   const n=s.montados
   s.pasajeros+=n;s.paradas+=pagaParada({pasajeros:n,aTiempo:s.llego,calidad:s.calidad})
   s.fase='cierre';s.t=0;q.p=1.9;s.bajo=s.subio=false
  }
 }
 function cierre(dt){
  const {q}=s
  q.p=max(0,q.p-dt)
  if(q.p>0)return
  q.fijo=false;C.soltarPuesto(q);C.viajeros.asustar(q,false)
  if(s.i===s.plan.length-1)return terminar(tr('Turno terminado'),true,true)
  salir(s.i+1)
 }

 // ---- Cada cuadro ----
 function actualizar(dt,now){
  if(pendiente&&(p.seat===pendiente||piso.enBus!==pendiente)){pendiente.servicio=false;pendiente=null;alCambiar?.()}
  if(resumen>0&&((resumen-=dt)<=0||!s&&p.seat==null&&resumen<9))resumen=0,panel.ocultar()
  if(!s)return
  const {q}=s
  if(s.fracaso)return terminar(s.fracaso,false)
  if(ley.estrellas>2)return terminar(tr('¡Con la policía encima se acabó el turno!'),false)
  if(ocupado())return terminar(tr('Dejaste el turno por la misión'),false)
  if(q.salud===0)return terminar(tr('Se varó el bus: se acabó el turno'),false)
  if(s.animo<=0)return terminar(tr('Los pasajeros se quejaron y te bajaron del turno'),false)
  const sentado=p.seat===q
  if(!sentado&&piso.enBus!==q){
   if((s.fuera+=dt)>30)return terminar(tr('Dejaste el bus botado'),false)
  }else s.fuera=0
  if(sentado)eventos.despejar()
  s.t+=dt;s.notaT-=dt;s.brusco-=dt
  if(q.brusco){
   q.brusco=false
   if(s.brusco<=0){s.brusco=3;eventos.frenazo();if(!eventos.atraco)animo(-4)}
  }
  if(s.fase==='ruta'){if(sentado)ubicar(dt);ruta(dt)}
  else if(s.fase==='arrimo')arrimo()
  else if(s.fase==='puertas')puertas(dt)
  else cierre(dt)
  if(!s)return
  eventos.actualizar(dt)
  if(marca.visible)marca.brillo(.2+.08*sin(now/330))
  if((pintado-=dt)<=0)pintar()
 }
 function objetivo(){
  const {q}=s
  if(s.fuera>0)return tr('Vuelve al bus ({n} s)',{n:Math.ceil(30-s.fuera)})
  if(p.seat!==q&&!eventos.atraco)return tr('Ve a la cabina y dale E para volver al volante')
  if(s.fase==='arrimo')return tr('Arrimando al andén…')
  if(s.fase==='cierre')return tr('Cerrando puertas…')
  if(s.fase==='puertas')return s.listo>.7?tactil?tr('Listo: acelera para cerrar y arrancar'):segun(tr('Listo: W para cerrar puertas y arrancar'),tr('Listo: RT para cerrar puertas y arrancar')):
   s.antes?tr('Bajan {a} · Suben {b}',{a:s.bajan,b:s.suben}):tr('Abriendo puertas…')
  if(s.desviado>1)return tr('Vuelve al carril de TransMilenio')
  if(s.falta<90&&estorba())return tr('Espera: hay otro bus en la parada')
  if(q.cede<12)return tr('Espera: está pasando la ciclovía')
  return s.falta<45?tr('Frena dentro del marco amarillo'):tr('Sigue por el carril hasta la estación')
 }
 const vista={}
 function pintar(){
  pintado=.12
  const v=s.plan[s.i],{q}=s
  Object.assign(vista,{ruta:q.r.ruta,destino:q.r.destino,i:s.i,n:s.plan.length,parada:v.parada.nombre,peligro:v.peligro,objetivo:objetivo(),
   falta:s.fase==='ruta'&&s.falta!=null?max(0,round(s.falta/(s.falta>200?10:1))*(s.falta>200?10:1)):null,resta:s.fase==='ruta'?floor(s.resta):null,
   plata:s.paradas+s.propinas,animo:round(s.animo),nota:s.notaT>0?s.nota:'',evento:eventos.bloque()})
  panel.turno(vista)
  if(s.fase!=='ruta'||!(s.falta<42)||p.seat!==q||s.desviado>1)return panel.regla(null)
  const f=s.falta
  panel.regla(f,f>7?tr('Adelante · {n} m',{n:round(f)}):f<-7?tr('Te pasaste {n} m: da reversa',{n:round(-f)}):abs(s.lat)>=2.2?tr('Arrímate más al andén'):tr('¡Ahí! Frena del todo'))
 }
 function opcion(n){return !!s&&p.seat===s.q&&eventos.opcion(n)}

 // Aviso para empezar, en la pastilla de trabajos.js. La ruta se busca dos veces por segundo.
 function aviso(){
  if(!C||s||resumen>0)return null
  if(performance.now()>revisar){revisar=performance.now()+500;cercana=elegirRuta(C.red,p.x,p.z,p.a,p.seat?.r,PARADAS[rangoDe(total.turnos)])}
  return cercana?{lista:true,ruta:cercana.r}:{lista:false}
 }
 return {
  alternar,actualizar,aviso,opcion,
  choque(v){if(s&&v>3){animo(-min(16,3+v));if(eventos.tipo==='mareo')eventos.frenazo()}},
  fallar(){if(s)terminar(tr('Se acabó el turno'),false);if(pendiente){pendiente.servicio=false;pendiente=null}panel.ocultar();resumen=0},
  // La línea de la ruta y la parada que sigue, sobre el minimapa.
  mini(map,scale){
   if(!s)return
   const {q}=s,v=s.plan[s.i],hasta=112/scale*2
   map.save();map.setTransform(1,0,0,1,0,0);map.translate(220,220);map.beginPath()
   for(let d=0;d<=hasta;d+=9){muestra(q.r,q.d+d,mira);map.lineTo((mira[0]-p.x)*scale,(mira[1]-p.z)*scale)}
   map.lineWidth=9;map.lineCap=map.lineJoin='round';map.strokeStyle='#ffc93cb0';map.stroke();map.restore()
   puntoMini(map,p,v.parada.x,v.parada.z,scale,COLOR)
  },
  puntos(){return s?s.plan.slice(s.i).map((v,i)=>({x:v.parada.x,z:v.parada.z,nombre:i?v.parada.nombre:tr('Próxima parada: {nombre}',{nombre:v.parada.nombre}),color:i?'#ffe39a':COLOR})):[]},
  get activo(){return !!s},get resumiendo(){return resumen>0},get bus(){return s?.q??pendiente},
  get defendiendo(){return !!s&&eventos.atraco},
  total,estado:()=>s,eventos
 }
}
