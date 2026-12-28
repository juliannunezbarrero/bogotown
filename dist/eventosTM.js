// Lo que pasa a bordo mientras el jugador maneja un turno de TransMilenio (conductorTM.js): gente que canta o vende,
// pasajeros con afán o mareados, y atracos. En un atraco el jugador frena, se para del puesto y pelea en el pasillo.
// Los ladrones son enemigos de enemigos.js con las piernas puestas en el bus: aquí se les dice por dónde caminar.
import {POSE} from './figurasTM.js'
import {libreBus,PISO_BUS} from './interiorArticulado.js'
import {arsenal,pesos} from './arsenal.js'
import {cantar,ensayar,aplaudir,GENEROS} from './musicaBus.js'
import {tr} from './idioma.js'
const {abs,atan2,cos,exp,floor,hypot,max,min,sin}=Math
const PASILLO=-.25,CADA=6.5,HERIDOS_MAX=3
const dif=(a,b)=>atan2(sin(a-b),cos(a-b))
const azar=l=>l[floor(Math.random()*l.length)]
// Se traducen al mostrarlas; prueba_conductorTM.mjs revisa que todas tengan versión en inglés.
export const FRASES={
 canta:['Buenas tardes, damas y caballeros. Les traigo un temita.','Permiso, mi gente. Una canción y no los molesto más.','Vengo a alegrarles el viaje. La voluntad es suya.'],
 bien:['¡Otra, otra! El bus entero aplaudió.','Hasta la señora de adelante cantó.'],
 mal:['Desafinó hasta el pito. Se bajó sin una moneda.','La gente se puso los audífonos.'],
 echado:['Se bajó en la parada. El bus quedó en silencio.'],
 vende:['Le vengo ofreciendo la deliciosa chocolatina, a mil la unidad.','Lleve el maní, la papita, el bombombum.','Una arepita calientica para el camino.','Agua, gaseosa, agua bien fría.'],
 mareo:['¡Señor conductor, vaya suavecito, que me siento mal!','Con cuidado, por favor, que voy mareada.'],
 afan:['¡Hágale, que llego tarde a la entrevista!','Conductor, si llega a tiempo le doy una propina.'],
 atraco:['¡Quietos todos! ¡Esto es un atraco!','¡Los celulares, rápido, y nadie se mueve!','¡Se me quedan todos calladitos!'],
 robo:['Le quitaron el celular a un pasajero','Le robaron la billetera a una señora','Le arrancaron el bolso a un pasajero'],
 gracias:['¡Gracias, conductor! ¡Un aplauso!','¡Ese es mi conductor!','¡Qué berraquera, conductor!']
}
const PERSONAS=['hombre17','hombre07','repartidor01','obrero01']
const MERCANCIA=[1000,1500,2500,2000]

// Guitarra y caja de dulces, en ejes de quien las lleva: x a su izquierda, z al frente, desde los pies.
function utileria({T,Batch,scene}){
 const g={guitarra:new T.Group(),caja:new T.Group()},p=.93
 let b=new Batch(g.guitarra,false)
 b.rod('solid','#a5642c',[-.13,p+.17,.12],[-.13,p+.17,.21],.175,.175,14)
 b.rod('solid','#a5642c',[.06,p+.23,.125],[.06,p+.23,.205],.13,.13,12)
 b.rod('solid','#2a1a10',[.0,p+.21,.208],[.0,p+.21,.214],.05,.05,10)
 b.rod('solid','#4a2d1b',[.14,p+.26,.2],[.56,p+.43,.2],.024,.02,6)
 b.rod('solid','#2a1a10',[.55,p+.425,.2],[.68,p+.475,.18],.036,.03,6)
 b.rod('solid','#1c1c1e',[-.2,p+.22,.1],[.1,p+.52,-.09],.012,.012,5)
 b.finish()
 b=new Batch(g.caja,false)
 b.box('solid','#b98a4e',.06,p+.16,.25,.42,.1,.26)
 for(let i=0;i<10;i++)b.box('solid',['#c8322f','#e8b52a','#3b6fb0','#5b2f1d','#4f9a4a'][i%5],-.1+(i%5)*.08,p+.23,i<5?.19:.31,.06,.05,.1)
 b.box('solid','#c8322f',-.17,p+.36,.42,.1,.03,.04)
 b.finish()
 for(const o of Object.values(g)){o.visible=false;scene.add(o)}
 return g
}

export function eventosTM(ctx){
 const {p,piso,malos,salud,ruidos,say,animo,cobrar}=ctx,{viajeros,viaje}=piso.conductor
 let q=null,tipo=null,t=0,artista=null,musica=null,datos=null,ladrones=[],golpe=0,victimas=0,heridos=0,utiles=null,sacudida=0
 const aBordo=()=>!p.seat&&piso.enBus===q
 const sonido=()=>ruidos?.banda?.()??null

 // ---- Ladrones ----
 const suelo=(x,z)=>{const g=q?.modelo?.grupo;return g?g.position.y+PISO_BUS-viaje.local(q,0,x,z)[1]*sin(g.rotation.x):0}
 const bordo={
  piso:suelo,
  libre(x,z){const c=viaje.local(q,0,x,z)[1]>0?1:0,[u,v]=viaje.local(q,c,x,z);return libreBus(c,u,v,.12)},
  ve:e=>e.aturdido<=0&&aBordo(),
  llevar(e){const [x,z]=viaje.mundo(q,e.cuerpo,e.u,e.w);e.x=x;e.z=z;if(e.vida<=0)e.a=e.rumbo+(e.cuerpo?q.b:q.a)},
  // Camina por el pasillo hasta su objetivo: el pasajero que va a robar o el conductor que se le vino encima.
  mover(e,dt,d){
   e.aturdido=max(0,e.aturdido-dt)
   let mu=e.u,mw=e.w,mira=null,rapido=1.35
   if(e.aturdido>0){e.herido=max(e.herido,.14)}
   else if(aBordo()){
    const [pu,pw]=viaje.local(q,e.cuerpo,p.x,p.z)
    mira=atan2(pu-e.u,e.w-pw);rapido=2.1
    const otro=ladrones.find(o=>o!==e&&o.vida>0&&o.cuerpo===e.cuerpo&&abs(o.w-pw)<abs(e.w-pw)&&abs(o.w-e.w)<.85)
    const cerca=e.arma.clase?3.4:1.02
    if(!otro&&d>cerca){mu=pu;mw=pw}
    else if(d<.72){mu=PASILLO;mw=e.w+(e.w<pw?-1:1);rapido=1.6} // Cuerpo a cuerpo retrocede: nadie se mete dentro de nadie.
   }else if(p.seat===q){
    const v=viajeros.victima(q,e.w+e.lado*.8)
    if(v&&v.cuerpo===e.cuerpo){mu=PASILLO;mw=v.lz;if(abs(mw-e.w)<.35)mira=atan2(v.lx-e.u,e.w-v.lz)}
    else{mu=PASILLO;mw=e.cuerpo?.9:-8.1}
   }
   let du=mu-e.u,dw=mw-e.w
   if(abs(dw)>.7)du=PASILLO-e.u
   const l=hypot(du,dw),s=min(l,rapido*dt)
   e.vel=0
   if(l>.05){
    const u=e.u+du/l*s,w=e.w+dw/l*s
    if(libreBus(e.cuerpo,u,w,.19)){e.u=u;e.w=w;e.vel=s/dt}
    else if(libreBus(e.cuerpo,e.u,w,.19)){e.w=w;e.vel=s/dt}
    else if(libreBus(e.cuerpo,u,e.w,.19)){e.u=u;e.vel=s/dt}
    mira??=atan2(du,-dw)
   }
   if(e.vel<.3&&e.vel>0)e.vel=.3
   // El fuelle: el mismo punto visto desde la otra caja.
   if(e.cuerpo?e.w<-.05:e.w>.05){const [x,z]=viaje.mundo(q,e.cuerpo,e.u,e.w);e.cuerpo=1-e.cuerpo;[e.u,e.w]=viaje.local(q,e.cuerpo,x,z)}
   if(mira!=null)e.rumbo+=dif(mira,e.rumbo)*(1-exp(-dt*9))
   const [x,z]=viaje.mundo(q,e.cuerpo,e.u,e.w);e.x=x;e.z=z;e.a=e.rumbo+(e.cuerpo?q.b:q.a);e.tor=0
  }
 }
 function quitar(){for(const e of ladrones)malos.quitar(e);ladrones=[]}
 function asaltar(nivel,rango,noche){
  const n=Math.random()<[0,.12,.4,.65][nivel]+.12*rango?2:1
  for(let i=0;i<n;i++){
   const {cuerpo,x,z}=viajeros.relevo(q,i?-5.4:-2.6),armado=i===0&&nivel>1&&Math.random()<.12+.13*rango+(noche?.1:0)
   const e=malos.crear({nombre:tr('Ladrón'),persona:PERSONAS[(ctx.turno()+i+victimas)%PERSONAS.length],x:0,z:0,arma:armado?'model10':'punos',
    vida:armado?58:68+8*rango,precision:.5,fuerza:8+rango*1.5,abordo:bordo,cuerpo,u:x,w:z,rumbo:Math.PI,aturdido:0,herido:0,alMorir:caer})
   bordo.llevar(e);ladrones.push(e);malos.activar(e,true);e.lado=i?1:-1
  }
  golpe=CADA*.75;victimas=0;datos={total:n,quedan:n,armados:ladrones.filter(e=>e.arma.clase).length}
  viajeros.asustar(q,true);ruidos?.gesto?.(5)
  say(tr(azar(FRASES.atraco)))
 }
 function caer(){
  if(!datos)return
  datos.quedan=ladrones.filter(e=>e.vida>0).length
  if(datos.quedan)return say(tr('Uno menos. Falta {n}',{n:datos.quedan}))
  viajeros.asustar(q,false);aplaudir(sonido())
  const premio=round(12000+5000*datos.total+(datos.armados?6000:0))
  ctx.defendido();animo(12);cobrar(premio,'propinas')
  say(tr(azar(FRASES.gracias))+' +'+pesos(premio))
  tipo='calma';t=0
 }
 const round=n=>Math.round(n/100)*100
 function robar(){
  golpe=CADA;victimas++
  const e=ladrones.find(o=>o.vida>0&&o.aturdido<=0)
  if(!e){golpe=1.5;return}
  const v=viajeros.victima(q,e.w)
  if(v)v.robado=true
  if(victimas%3===0){
   heridos++;animo(-9);ctx.herido()
   say(heridos>=HERIDOS_MAX?tr('Hirieron a otro pasajero'):tr('¡Hirieron a un pasajero! Frena y párate a defenderlos'))
   if(heridos>=HERIDOS_MAX)ctx.fracaso(tr('Hubo demasiados heridos: suspendieron la ruta'))
  }else{animo(-5);say(tr(azar(FRASES.robo)))}
 }

 // ---- Lo demás ----
 function terminar(){
  musica?.parar();musica=null
  if(utiles)utiles.guitarra.visible=utiles.caja.visible=false
  if(q)viajeros.asustar(q,false)
  quitar();tipo=datos=null
 }
 // Quien canta o vende se sube con los demás, mientras las puertas están abiertas.
 function subir(cual){
  if(cual!=='canta'&&cual!=='vende'||artista)return
  utiles??=utileria(ctx)
  const rapea=cual==='canta'&&Math.random()<.34
  artista=viajeros.artista(q,{m:floor(Math.random()*6),z:-5.3,gesto:cual==='vende'?POSE.ofrece:rapea?POSE.ofrece:POSE.guitarra,ritmo:rapea?1.5:1})
  if(artista)artista.util=cual==='vende'?'caja':rapea?null:'guitarra'
  datos={genero:rapea?'rap':GENEROS[floor(Math.random()*2)],afina:Math.random()<.58}
  if(cual==='canta')ensayar(sonido(),datos.genero,datos.afina)
 }
 function bajar(){
  if(artista?.vivo)viajeros.despedir(artista)
  artista=null
 }
 function iniciar(cual,{nivel=1,rango=0,noche=false}={}){
  tipo=cual;t=0
  if(cual==='atraco')return asaltar(nivel,rango,noche)
  if(cual==='canta'){
   const {afina,genero}=datos??{afina:true,genero:GENEROS[0]}
   datos={afina,genero,elige:0};musica=cantar(sonido(),genero,afina)
  }else if(cual==='vende')datos={frase:floor(Math.random()*FRASES.vende.length),elige:0}
  else datos={falla:false}
  say(tr(cual==='vende'?FRASES.vende[datos.frase]:azar(FRASES[cual])))
 }
 function opcion(n){
  if(!datos||datos.elige||tipo!=='canta'&&tipo!=='vende')return false
  datos.elige=n
  if(tipo==='vende'){
   const precio=MERCANCIA[datos.frase]
   if(n===1){
    // Sin plata en el bolsillo se descuenta de lo que va del turno.
    if(!arsenal.pagar(precio)&&!ctx.descontar(precio)){datos.elige=0;say(tr('No te alcanza: cuesta {plata}',{plata:pesos(precio)}));return true}
    salud.curar(18);ruidos?.compra?.();animo(3);say(tr('Compraste por {plata} · +18 de vida',{plata:pesos(precio)}))
   }else say(tr('Bueno, conductor, que le rinda.'))
  }else if(n===2){
   musica?.parar();musica=null
   if(utiles)artista&&(artista.gesto=POSE.ofrece)
   animo(datos.afina?-5:4);say(tr(azar(FRASES.echado)))
  }
  return true
 }
 // Al llegar a una parada se cierra lo que venía pasando.
 function llegar(aTiempo){
  const era=tipo,d=datos
  if(era==='atraco'){
   animo(-14);say(tr('Los ladrones se bajaron corriendo con lo robado'));terminar();return
  }
  if(era==='canta'&&d.elige!==2){
   if(d.afina){animo(9);aplaudir(sonido());const n=round(1500+Math.random()*2500);cobrar(n,'propinas');say(tr(azar(FRASES.bien))+' +'+pesos(n))}
   else{animo(-7);say(tr(azar(FRASES.mal)))}
  }else if(era==='mareo'&&!d.falla){animo(6);cobrar(3000,'propinas');say(tr('Gracias por ir suave. Aquí tiene: {plata}',{plata:pesos(3000)}))}
  else if(era==='afan'){
   if(aTiempo){animo(4);cobrar(4000,'propinas');say(tr('¡Alcancé a llegar! Tome: {plata}',{plata:pesos(4000)}))}
   else{animo(-4);say(tr('Ya no llegué a la entrevista…'))}
  }
  terminar()
 }
 // Un frenazo tumba a los ladrones, y marea a quien iba mal.
 function frenazo(){
  if(tipo==='mareo'&&!datos.falla){datos.falla=true;animo(-7);say(tr('¡Uy! El pasajero mareado no aguantó'))}
  if(tipo!=='atraco'||sacudida>0)return
  sacudida=4
  let alguno=false
  for(const e of ladrones)if(e.vida>0){e.aturdido=2.4;malos.golpear(e,min(16,e.vida-6));alguno=true}
  if(alguno)say(tr('¡El frenazo los tumbó! Párate y defiende a los pasajeros'))
 }
 function actualizar(dt){
  if(!q)return
  t+=dt;sacudida=max(0,sacudida-dt)
  if(tipo==='atraco'&&datos.quedan&&p.seat===q&&!salud.muerto&&(golpe-=dt)<=0)robar()
  if(tipo==='mareo'&&!datos.falla&&abs(p.v)>14.2&&p.seat===q&&(datos.rapido=(datos.rapido||0)+dt)>2.5){datos.falla=true;animo(-7);say(tr('Ibas muy rápido: el pasajero mareado no aguantó'))}
  const u=artista?.vivo&&artista.util&&utiles[artista.util]
  if(utiles)for(const o of [utiles.guitarra,utiles.caja])o.visible=o===u&&!!q.modelo?.grupo.visible&&!!artista.marco
  if(u?.visible){
   const E=artista.marco
   u.position.set(E[12]+E[0]*artista.lx+E[4]*artista.ly+E[8]*artista.lz,E[13]+E[1]*artista.lx+E[5]*artista.ly+E[9]*artista.lz,E[14]+E[2]*artista.lx+E[6]*artista.ly+E[10]*artista.lz)
   u.rotation.y=artista.a-atan2(E[2],E[0]);u.scale.setScalar(artista.escala)
  }
 }
 // Lo que muestra el tablero del turno. Con `opciones`, los botones 1 y 2.
 const vista={icono:'',titulo:'',texto:'',alerta:false,opciones:null}
 const DEJAR=['Dejar que cante','Que se baje'],COMPRAR=['Comprar','No, gracias']
 function bloque(){
  if(!tipo||tipo==='calma'&&t>5)return null
  Object.assign(vista,{alerta:false,opciones:null})
  if(tipo==='atraco'){
   vista.icono='🚨';vista.alerta=true;vista.titulo=tr('¡Atraco a bordo!')
   vista.texto=aBordo()?tr('Defiende a los pasajeros · quedan {n}',{n:datos.quedan}):abs(p.v)>1?tr('Frena el bus y párate con E a defenderlos'):tr('Párate con E y defiéndelos')
  }else if(tipo==='calma'){vista.icono='👏';vista.titulo=tr('¡Los defendiste!');vista.texto=p.seat?tr('Sigue la ruta'):tr('Vuelve a la cabina y dale E al volante')}
  else if(tipo==='canta'){
   vista.icono=datos.genero==='rap'?'🎤':'🎸';vista.titulo=tr('Alguien se subió a cantar')
   // Sin sonido no hay cómo juzgar de oído: se dice cómo va.
   vista.texto=datos.elige===2?tr('Se baja en la próxima'):datos.elige||t>6&&!sonido()?tr(datos.afina?'Canta bonito':'Desafina bastante'):tr('Óyelo: ¿canta bien?')
   if(!datos.elige)vista.opciones=DEJAR
  }else if(tipo==='vende'){
   vista.icono='🍫';vista.titulo=tr('Alguien se subió a vender');vista.texto=datos.elige?tr('Se baja en la próxima'):tr(FRASES.vende[datos.frase])
   if(!datos.elige){COMPRAR.precio=MERCANCIA[datos.frase];vista.opciones=COMPRAR}
  }else if(tipo==='mareo'){vista.icono='🤢';vista.titulo=tr('Un pasajero va mareado');vista.texto=datos.falla?tr('No aguantó'):tr('Ve por debajo de 50 km/h y sin freno de mano')}
  else{vista.icono='⏱';vista.titulo=tr('Alguien va tarde');vista.texto=tr('Llega a tiempo y te da propina')}
  return vista
 }
 return {
  tomar(bus){q=bus;heridos=0},subir,bajar,iniciar,opcion,llegar,frenazo,actualizar,bloque,
  soltar(){terminar();bajar();q=null},
  get tipo(){return tipo==='calma'?null:tipo},get atraco(){return tipo==='atraco'&&!!datos?.quedan},get ladrones(){return ladrones},get artista(){return artista},
  // Al volver al volante ya se llevaron a los que quedaron en el piso.
  despejar(){if(tipo!=='atraco'&&ladrones.length)quitar()}
 }
}
