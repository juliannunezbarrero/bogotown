// Distancias en metros y reloj de simulación. Los cruces inferidos comparten
// fase por intersección, también cuando la ruta cambia de celda.
import {cierre,esperaPaso,hallado} from './calzadaCerrada.js'
import {haySemaforo} from './semaforosDatos.js'
import {esperaTren,LIBRE,pasosTren} from './calzadaCerrada.js'
const {abs,sin,cos,min,max,sqrt,round}=Math
const chico=[
 {x:95.9,z:1.9,u:0,v:-1,radio:7,desfase:0,peatonal:true},
 {x:96.8,z:-229.74,u:0,v:-1,radio:9,desfase:19,peatonal:true}
]
// Tiempos de simulación en segundos. El ciclo termina con el despeje de
// la segunda vía y, en Chicó, un turno exclusivo para las dos cebras.
const normal={verde:16,transversal:10},avenida={verde:22,transversal:14}
const ambar=3,despeje=2,pasoPeatonal=10
export function planSemaforo(e){
 if(e.peatonal)return exclusivo
 if(e.salida)return salida
 return e.avenida?amplio:urbano
}
function plan({verde,transversal},peatones=0){
 const inicio=verde+ambar+despeje,fin=inicio+transversal
 const paso=fin+ambar+despeje
 return {verde,inicio,fin,paso,ciclo:paso+(peatones?peatones+despeje:0)}
}
// Salida de glorieta: sólo se detiene mientras cruza el peatón. Dura lo
// mismo que el plan de avenida para no desfasarse de las entradas.
const salida=plan({verde:29,transversal:7})
const urbano=plan(normal),amplio=plan(avenida),exclusivo=plan(normal,pasoPeatonal)
export function fase(t,e,principal){
 const p=planSemaforo(e),f=(t+e.desfase)%p.ciclo
 // 0 rojo, 1 amarillo, 2 verde.
 return principal?(f<p.verde?2:f<p.verde+ambar?1:0):(f<p.inicio?0:f<p.fin?2:f<p.fin+ambar?1:0)
}
export function verdePeatonal(t,e,principal){
 const p=planSemaforo(e),f=(t+e.desfase)%p.ciclo
 if(e.peatonal)return f>=p.paso&&f<p.paso+pasoPeatonal?p.paso+pasoPeatonal-f:0
 return principal?(f>=p.inicio&&f<p.fin?p.fin-f:0):max(0,p.verde-f)
}
function aproximacion(d){
 return d<=.045?0:min(sqrt(6.5*d),d*1.74)
}
export function crearMovilidad(trafico,estacionados){
 let reloj=0,red=[],cx=Infinity,cz=Infinity
 const cruces=chico.slice(),ligeros=[],accesos=[]
 // Los peatones se cargan por proximidad. La 93B puede aparecer antes
 // que la 93, así que cada cruce debe tener su propio estado desde el inicio.
 const personas=chico.map(()=>({activo:false,x:0,z:0}))
 // Las dos listas son fijas: recorrerlas sin crear un arreglo por consulta.
 // Pasajeros de TransMilenio que van sobre una cebra; los pone pisos.js.
 const caminantes=[]
 // Quien trabaja entre los carros detenidos: el malabarista se anota aquí mientras está en la calzada.
 const artistas=[]
 const grupos=[ligeros,personas,caminantes,artistas]
 // Sólo los accidentados ocupan esta lista. El resto de los peatones
 // nunca se recorre por cada vehículo ni por cada subpaso de conducción.
 const caidos=[]
 function registrarCaida(q,ruedas){
  caidos.push({q,ruedas,r:ruedas?q.vuelco:q.reaccion})
 }
 function reconstruir(nodos,regulado=haySemaforo){
  red=[];cx=Infinity
  for(const n of nodos.values()){
   const entradas=n.entradas??n.salidas
   if(entradas.length<2||abs(n.x-96)<25&&(abs(n.z-2)<25||abs(n.z+230)<25))continue
   let a=null
   const ramas=[]
   for(const s of entradas)if(!s.nivelRuta&&!s.subterraneo&&s.tipo>=1){
    if(!ramas.some(r=>r.u*s.u+r.v*s.v>.95))ramas.push(s)
    if(s.tipo>=2&&(!a||s.ancho>a.ancho||s.ancho===a.ancho&&s.nombre<a.nombre))a=s
   }
   if(!a)continue
   // Omitir bifurcaciones, retornos y pasos a desnivel.
   const b=ramas.find(s=>abs(a.u*s.v-a.v*s.u)>.81)
   if(!b)continue
   // Sólo donde la red oficial tiene semáforo: ni orejas ni calles que
   // desembocan en una autopista.
   if(!regulado(n.x,n.z))continue
   const x=n.x,z=n.z
   red.push({x,z,u:a.u,v:a.v,avenida:true,radio:min(10,max(5.6,a.ancho+.9,b.ancho+.9)),
    entradas:ramas.map(({u,v,ancho})=>({u,v,ancho})),desfase:abs(round(x*.37+z*.11))%46})
  }
  red.sort((a,b)=>a.x-b.x||a.z-b.z)
 }
 function avanzar(p,dt){
  reloj+=dt
  for(let i=caidos.length-1;i>=0;i--){
   const {q,ruedas,r}=caidos[i]
   if(ruedas?!q.activo||q.vuelco!==r||r.reincorporado:q.reaccion!==r||!q.g?.visible)caidos.splice(i,1)
  }
  if((p.x-cx)**2+(p.z-cz)**2<225)return
  cx=p.x;cz=p.z;cruces.length=2
  for(const e of red){
   if((e.x-cx)**2+(e.z-cz)**2>165**2)continue
   if(cruces.some(o=>(e.x-o.x)**2+(e.z-o.z)**2<26**2))continue
   cruces.push(e)
  }
 }
 // Parada del bus con la puerta delantera frente a los refugios de la 15 (r=3).
 // Marca propia: recogiendo queda solo para los taxis. Afuera no para.
 function parada(q,r){
  if(q.salidaBus>reloj){q.enParada=true;return 0}
  q.enParada=false
  if(r||q.r!==3||!q.paraderos||q.proximaParada>reloj)return Infinity
  let d=Infinity
  for(const z of q.paraderos){const e=q.z-q.bus.puerta-z;if(e>-.25&&e<d)d=e}
  if(d>26)return Infinity
  if(d<.22&&q.marcha<.6){
   q.salidaBus=reloj+6+(q.bus.numero.charCodeAt(q.bus.numero.length-1)%5)/2;q.proximaParada=q.salidaBus+4;q.enParada=true
   return 0
  }
  return aproximacion(d)
 }
 function servicio(q,r){
  if(q.bus)return parada(q,r)
  if(!q.taxi||q.ride)return Infinity
  // Recogida en el carril derecho de la 15. Fuera del núcleo sólo se
  // admite en tramos urbanos rectos con espacio a la derecha.
  if(q.salidaTaxi>reloj){q.recogiendo=true;return 0}
  q.recogiendo=false
  if(q.proximoTaxi>reloj)return Infinity
  let d=Infinity
  if(!r&&q.r===3)d=q.z+103
  if(r){
   const paso=r.pasos[r.i],s=paso.s
   if(!s.unico||s.ancho<4||s.tipo>2||s.l<58||s.nivelRuta||s.subterraneo)return Infinity
   d=paso.inicio+s.l*.62-r.d
  }
  if(d<-.25||d>26)return Infinity
  if(d<.22&&q.marcha<.6){
   q.salidaTaxi=reloj+4.6;q.proximoTaxi=reloj+48;q.recogiendo=true
   return 0
  }
  return aproximacion(d)
 }
 // ¿Hay una fila quieta justo después del cruce de la ciclovía que está a d metros?
 function sinSalida(q,u,v,largo,d){
  if(d>16)return false
  const raya=d+largo,hasta=raya+4.4+2*hallado.paso.medio+2*largo+1
  for(const o of trafico){
   if(o===q||o.obj?.visible===false||abs(o.nivel||0)>.9||(o.marcha??0)>1.5)continue
   const dx=o.x-q.x,dz=o.z-q.z,f=dx*u+dz*v
   if(f>raya&&f-(o.contorno?.largo??2.24)<hasta&&abs(dx*v-dz*u)<1.7&&sin(o.a)*u-cos(o.a)*v>.6)return true
  }
  return false
 }
 // ¿Cabe completo después de los rieles, que empiezan a d metros? Con el semáforo en rojo, la fila entera va a quedar quieta.
 function cabeTrasTren(q,u,v,largo,d,rojo){
  if(d>16)return true
  let fin=rojo
  for(const lista of [trafico,ligeros])for(const o of lista){
   if(o===q||o.obj?.visible===false||lista===ligeros&&!o.activo||abs(o.nivel||0)>.9)continue
   const dx=o.x-q.x,dz=o.z-q.z,f=dx*u+dz*v
   if(f<=largo||f>45||abs(dx*v-dz*u)>1.7||sin(o.a)*u-cos(o.a)*v<.6)continue
   const m=lista===ligeros?1:o.contorno?.largo??2.24
   if(rojo<Infinity&&f-largo<rojo)fin-=2*m+1.7
   else if((o.marcha??0)<2.5)fin=min(fin,f-m-largo-1)
  }
  return fin>=d+LIBRE+2*largo
 }
 function regular(q,r){
  q.enFila=false;q.hastaRojo=Infinity
  if(abs(q.nivel||0)>.7||q.nivelRuta||q.subterraneo)return Infinity
  const u=sin(q.a),v=-cos(q.a),largo=q.ride?1:(q.contorno?.largo??2.24)-(q.contorno?.centro??0)
  let tope=servicio(q,r)
  // En el mapa cada acceso usa la normal de su línea de detención. Una vía
  // paralela, la calzada opuesta y un carro que ya entró quedan fuera.
  const lista=accesos.length?accesos:cruces
  let proximo=null,distancia=Infinity,rojo=Infinity,principal=false
  for(const a of lista){
   const dx=a.x-q.x,dz=a.z-q.z
   if(abs(dx)>55||abs(dz)>55)continue
   const e=a.cruce??a,dirigido=!!a.cruce
   const U=dirigido?a.u:u,V=dirigido?a.v:v
   if(dirigido&&u*U+v*V<.8)continue
   const d=dx*U+dz*V-(dirigido?0:e.radio)-largo
   if(d<-.55||d>=rojo||abs(dx*V-dz*U)>(dirigido?a.ancho:e.radio-.25))continue
   const eje=dirigido?a.principal:abs(e.u*u+e.v*v)>.71
   const color=fase(reloj,e,eje)
   if(color===0)rojo=d
   else if(color===1&&d<distancia){proximo=e;distancia=d;principal=eje}
  }
  if(proximo&&distancia<rojo){
   // Una decisión por amarillo, aunque se recargue la celda. El vehículo
   // debe poder franquear la línea antes del rojo para comprometerse.
   const plan=planSemaforo(proximo)
   const fin=reloj-(reloj+proximo.desfase)%plan.ciclo+(principal?plan.verde:plan.fin)+ambar
   if(q.ambarX!==proximo.x||q.ambarZ!==proximo.z||abs(q.venceAmbar-fin)>.001){
    q.ambarX=proximo.x;q.ambarZ=proximo.z;q.venceAmbar=fin
    const velocidad=max(0,r?.v??q.marcha??0)
    q.pasar=velocidad>1&&distancia<velocidad**2/7+.4&&distancia+.55<velocidad*(fin-reloj)
   }
   // Comprometerse a pasar en amarillo no da vía libre en el siguiente cruce.
   if(!q.pasar)rojo=distancia
  }
  // En emergencia se pasa el rojo, pero bajando la velocidad; los demás le ceden el cruce (transito.js).
  if(rojo<Infinity&&q.emergencia)tope=min(tope,rojo<18?7:Infinity)
  else if(rojo<Infinity){
   q.hastaRojo=max(0,rojo)
   tope=min(tope,aproximacion(rojo))
  }
  // Ciclovía: con la gente cruzando manda el guardián, también para las emergencias.
  if(cierre.pasos){
   // Quien ya no alcanza a frenar termina de pasar: el aviso llega unos segundos antes que la gente.
   const vel=max(0,r?.v??q.marcha??0)
   let d=esperaPaso(q.x,q.z,u,v,largo)
   // Con el paso abierto tampoco entra si al otro lado no cabe: nadie se queda parado encima de la ciclovía.
   if(d===Infinity&&!sinSalida(q,u,v,largo,d=esperaPaso(q.x,q.z,u,v,largo,true)))d=Infinity
   if(d<Infinity&&d+.4>=vel*vel/7){q.hastaRojo=min(q.hastaRojo,max(0,d));tope=min(tope,aproximacion(max(0,d)))}
  }
  // Paso a nivel cerrado: nadie entra a la vía, tampoco las emergencias. Quien ya no alcanza a frenar termina de pasar.
  if(pasosTren.length){
   const vel=max(0,r?.v??q.marcha??0)
   let d=esperaTren(q.x,q.z,u,v,largo)
   // Abierto tampoco entra si va a quedar en fila sobre los rieles: por el semáforo o por los de adelante.
   if(d===Infinity){d=esperaTren(q.x,q.z,u,v,largo,true);if(d<Infinity&&cabeTrasTren(q,u,v,largo,d,rojo))d=Infinity}
   if(d<Infinity&&d+.4>=vel*vel/7){q.hastaRojo=min(q.hastaRojo,max(0,d));tope=min(tope,aproximacion(max(0,d)))}
  }
  // El piloto puede terminar fuera del carril en que quedó la montura.
  // Dejar margen para que se incorpore y no iniciar maniobras de empuje.
  for(let i=0;i<caidos.length;i++){
   const {q:o,ruedas,r}=caidos[i]
   if(q===o||abs(o.nivel||0)>1)continue
   const dx=(ruedas?r.px:o.px)-q.x,dz=(ruedas?r.pz:o.pz)-q.z
   const f=dx*u+dz*v
   if(f<=0||f>36||abs(dx*v-dz*u)>(q.ride?.45:q.contorno?.ancho??.96)+1.05)continue
   tope=min(tope,aproximacion(f-largo-1.65))
  }
  // Mantener libre el paso mientras la última persona termina de cruzar.
  for(const grupo of grupos)for(const o of grupo){
   // La lista de personas queda con huecos si solo uno de los cruces está cerca.
   if(!o||o===q||!o.activo||grupo===caminantes&&abs((o.nivel||0)-(q.nivel||0))>2.4)continue // quien cruza sobre un puente no frena a los de abajo
   const dx=o.x-q.x,dz=o.z-q.z,f=dx*u+dz*v
   // Una moto a la altura de la puerta va al lado, no adelante: si los dos se esperan, ninguno arranca.
   if(f<=(o.ride?largo:0)||f>25||abs(dx*v-dz*u)>(q.ride?1.04:(q.contorno?.ancho??.96)+.53))continue
   tope=min(tope,aproximacion(f-largo-(o.ride?1.7:1.05)))
  }
  q.enFila=tope<.8
  return tope
 }
 function cruzar(q,dt,p){
  const e=chico[q.cruce]
  const o=personas[q.cruce]
  // Esperar en el bordillo hasta tener tiempo de cruzar de una vez.
  const origen=q.f===0||q.f===1
  let espera=origen&&verdePeatonal(reloj,e,true)<q.len/q.vel
  const t=1-abs(1-q.f),x=q.x+(q.u-q.x)*t
  if(!espera&&origen){
   for(const a of trafico){
    if(a.obj.visible&&abs(a.nivel||0)<1&&abs(a.x-e.x)<6&&abs(a.z-q.z)<5){espera=true;break}
   }
  }
  if(p.seat&&abs(p.nivel||0)<1&&abs(p.x-x)<3.2&&abs(p.z-q.z)<4)espera=true
  if(!espera)q.f=min(Math.floor(q.f)+1,q.f+dt*q.vel/q.len)%2
  o.activo=!origen;o.x=x;o.z=q.z
  q.espera=espera
  q.suelo=.19+.115*max(0,1-min(t,1-t)*q.len/1.35)
 }
 function pasajero(q,dt){
  const taxi=trafico.find(t=>t.taxi&&t.r===3&&!t.exterior&&!t.tomado&&t.recogiendo&&abs(t.z+103)<.5)
  if(taxi){
   q.f=min(1,q.f+dt*q.vel/q.len)
   q.regreso=reloj+18
  }else if(reloj>=(q.regreso||0))q.f=0
  q.espera=!taxi
  return q.f>=1
 }
 function invade(c,x,z,a,aparicion=false,nivel=c.nivel||0){
  if(abs(nivel)>1)return false
  for(const o of ligeros){
   if(!o.activo)continue
   const dx=o.x-x,dz=o.z-z
   if(abs(dx)>6||abs(dz)>6)continue
   const u=sin(a),v=cos(a)
   const ancho=(c.ride?.42:c.contorno?.ancho??.98)+.44
   const largo=(c.ride?1:c.contorno?.largo??2.24)+.98
   if(abs(dx*v+dz*u)<ancho&&abs(dx*u-dz*v+(c.contorno?.centro??0))<largo&&
      (aparicion||dx*dx+dz*dz<(o.x-c.x)**2+(o.z-c.z)**2))return true
  }
  return false
 }
 return {postes:0,registrarCaida,invade,avanzar,reconstruir,regular,cruzar,pasajero,cruces,accesos,ligeros,caminantes,artistas,trafico,estacionados,get reloj(){return reloj}}
}
