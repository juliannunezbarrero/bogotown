// Sonido de TransMilenio: puertas, tarjeta y torniquete en la estación; motor
// apagado, rodadura y avisos a bordo. Usa la mezcla de sonidos.js. Los avisos
// son pistas cortas de calle/tm que se bajan cuando hacen falta.
import {cortesTM,claveRuta,GENERALES} from './avisosTM.js'
import {mueblesTM} from './pasosTM.js'
const {abs,cos,hypot,max,min,random,sin}=Math
const AVISO_PUERTA=2.7,CIERRE=1.25,ALCANCE=48

// Qué se dice y cuándo. Cada turno devuelve una lista de pistas, o nada:
// [archivo, segundo inicial, segundo final]. No toca el audio: se prueba solo.
export function guionTM(azar=random){
 let q=null,recorrido=null,desde=0,sale=-1,cerca=-1,consejo=-1,anunciada=false,previo=-1
 const nombre=p=>['e'+p.id,cortesTM[p.id]??0]
 return (bus,t,ocupado)=>{
  if(bus!==q){q=bus;desde=t;recorrido=null;sale=cerca=consejo=-1}
  if(!q)return null
  if(q.r!==recorrido){recorrido=q.r;anunciada=false;sale=cerca=consejo=-1}
  if(ocupado)return null
  const {paradas,ruta,destino,continuo}=q.r,A=paradas[q.indice],B=paradas[q.indice+1]
  if(q.p>0){
   if(anunciada||!ruta||t-desde<1.1||q.p<6)return null
   anunciada=true
   return [[claveRuta(ruta,destino)]]
  }
  if(!A)return null
  const falta=A.d-q.d
  if(sale!==q.indice){
   if(q.v<1.5)return null
   sale=q.indice
   // Con el andén siguiente encima no hay tiempo para las dos paradas.
   if(falta<230)cerca=q.indice
   const lista=[['e'+A.id]]
   if(B&&falta>150)lista.push(['siguiente'],nombre(B))
   else if(!B&&!continuo&&falta<230)lista.push(['g'+GENERALES])
   return lista
  }
  if(cerca!==q.indice&&falta<170){
   cerca=q.indice
   return !B&&!continuo?[['e'+A.id],['g'+GENERALES]]:[['e'+A.id]]
  }
  if(consejo!==q.indice&&falta>420&&falta<700){
   consejo=q.indice
   if(azar()>.45)return null
   let i=Math.floor(azar()*GENERALES);if(i===previo)i=(i+1)%GENERALES
   previo=i
   return [['g'+i]]
  }
  return null
 }
}

export function sonidosTM({ac,mezcla,exterior,pulso,bucle,lateral}){
 let precarga=null,indicePrecarga=-1,rutaPrecarga=null
 const pistas=new Map(),puertas=new WeakMap(),guion=guionTM()
 let velocidadPrevia=0
 let voz=null,cabina=null,rumor=null,dentro=null,turno=0,torniquete=null,pasos=null,cercana=null
 function pista(n){
  if(pistas.has(n)){const b=pistas.get(n);pistas.delete(n);pistas.set(n,b);return b}
  const b=fetch(new URL('./calle/tm/'+n+'.mp3',import.meta.url),{priority:'low'})
   .then(r=>{if(!r.ok)throw Error('Aviso '+n+' '+r.status);return r.arrayBuffer()})
   .then(d=>ac.decodeAudioData(d)).catch(e=>{pistas.delete(n);console.warn(e);return null})
  pistas.set(n,b)
  if(pistas.size>14)pistas.delete(pistas.keys().next().value)
  return b
 }
 function callar(inmediato=true){
  if(!voz)return
  const v=voz;voz=null
  if(v.vol){
   const t=ac.currentTime
   if(inmediato)v.vol.disconnect()
   else v.vol.gain.setTargetAtTime(0,t,.04)
   for(const f of v.fuentes)try{f.stop(inmediato?t:t+.22)}catch{}
  }
 }
 async function decir(lista,bus){
  const v=voz={fin:Infinity,fuentes:[],bus,r:bus.r,indice:bus.indice,parado:bus.p>0}
  const datos=await Promise.all(lista.map(([n])=>pista(n)))
  if(voz!==v)return
  if(datos.some(b=>!b)||v.r!==bus.r||v.indice!==bus.indice||v.parado!==(bus.p>0)){voz=null;return}
  let t=ac.currentTime+.05
  v.vol=ac.createGain();v.vol.gain.value=.5;v.vol.connect(mezcla)
  lista.forEach(([,desde=0,hasta],i)=>{
   const f=ac.createBufferSource(),largo=(hasta??datos[i].duration)-desde
   f.buffer=datos[i];f.connect(v.vol);f.start(t,desde,largo);v.fuentes.push(f);t+=largo-.12
  })
  v.fin=t+.12
 }
 // Un punto del mundo con su volumen y su lado.
 function punto(p,x,z,a,g=1,alcance=8){
  const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz),vol=ac.createGain(),pan=ac.createStereoPanner()
  vol.gain.value=g/(1+(d/alcance)**1.5);pan.pan.value=d<1?0:lateral(dx,dz,a)*min(1,d/4)
  vol.connect(pan).connect(mezcla)
  return vol
 }
 function pasar(p,x,z,a,conTarjeta){
  const s=punto(p,x,z,a,1,3.6),t=ac.currentTime
  if(conTarjeta){pulso(s,t,.13,.10,2093,2090,'sine',.004);pulso(s,t,.10,.02,4186,4180,'sine',.004)}
  // El brazo del torniquete suelta y engancha.
  const u=t+(conTarjeta?.28:.02)
  pulso(s,u,.05,.17,2500,900);pulso(s,u+.21,.045,.12,1900,700);pulso(s,u+.38,.08,.22,1500,420)
  pulso(s,u+.38,.09,.13,190,90,'triangle')
 }
 function abrir(p,x,z,a){
  const s=punto(p,x,z,a),t=ac.currentTime
  pulso(s,t,.42,.24,4200,1500,'ruido',.02);pulso(s,t+.05,.09,.2,170,70,'triangle')
  pulso(s,t+.10,.55,.07,620,470,'ruido',.12);pulso(s,t+.56,.09,.16,880,300)
 }
 function avisar(p,x,z,a){
  const s=punto(p,x,z,a,1,7),t=ac.currentTime
  for(let i=0;i<3;i++){pulso(s,t+i*.38,.2,.075,1250,1248,'square',.006);pulso(s,t+i*.38,.2,.05,2500,2496,'sine',.006)}
 }
 function cerrar(p,x,z,a){
  const s=punto(p,x,z,a),t=ac.currentTime
  pulso(s,t,.6,.08,470,640,'ruido',.1);pulso(s,t+.08,.36,.15,2600,1300,'ruido',.03)
  pulso(s,t+.68,.11,.3,900,210);pulso(s,t+.68,.13,.24,130,54,'triangle');pulso(s,t+.86,.5,.12,3600,1100,'ruido',.02)
 }
 function detenciones(p,a,detenidos,bordo,grabado){
  for(const {bus:q} of detenidos){
   const antes=puertas.get(q);puertas.set(q,q.p)
   // La flota sólo incluye buses parados en esta lista. La primera
   // llegada empieza con la estadía completa, no con una lectura en cero.
   const llegando=q.p>0&&q.p===q.estadia&&antes!==q.p
   if(antes===undefined&&!llegando)continue
   const c=q===bordo
   if(!c&&hypot(q.x-p.x,q.z-p.z)>ALCANCE)continue
   const u=sin(q.a),v=-cos(q.a),k=max(-8,min(8,(p.x-q.x)*u+(p.z-q.z)*v))
   const x=q.x+u*k+cos(q.a)*-1.3,z=q.z+v*k+sin(q.a)*-1.3
   if(llegando||antes<=0||q.p>antes+4){if(!grabado)abrir(p,x,z,a)}
   else if(antes>AVISO_PUERTA&&q.p<=AVISO_PUERTA)avisar(p,x,z,a)
   else if(!grabado&&antes>CIERRE&&q.p<=CIERRE)cerrar(p,x,z,a)
  }
 }
 function paso(p,a,estacion){
  if(estacion!==cercana){cercana=estacion;pasos=estacion?mueblesTM(estacion).pasos:null;torniquete=null}
  if(!pasos)return
  let hay=null
  for(const q of pasos){
   const dx=p.x-q[0],dz=p.z-q[1],s=dx*q[2]+dz*q[3]
   if(abs(s)<.6&&abs(dz*q[2]-dx*q[3])<.55){hay={q,s};break}
  }
  // Suena al llegar al lector, y una sola vez por paso.
  if(hay&&hay.q!==torniquete)pasar(p,hay.q[0],hay.q[1],a,hay.s<0)
  torniquete=hay?.q??null
 }
 // Si la mezcla de calle ya reproduce el interior y las puertas,
 // retirar los bucles de respaldo sin interrumpir el guion ni los pitos.
 function ambiente(t,p,tm,grabado){
  const q=grabado?null:tm.bus
  if(!!q!==!!dentro){
   exterior.gain.setTargetAtTime(q?.42:p.recinto?.28:1,t,.25)
   if(q)cabina={motor:bucle('ruido',mezcla,'lowpass',92,1.1),piso:bucle('ruido',mezcla,'bandpass',235,.8),lata:bucle('ruido',mezcla,'bandpass',2100,2.2)}
   else{
    for(const c of Object.values(cabina)){c.vol.setTargetAtTime(0,t,.08);c.parar(t+.5)}
    cabina=null
   }
  }
  if(q!==dentro)velocidadPrevia=q?.v??0
  dentro=q
  if(q){
   const v=q.v,acelera=max(0,v-velocidadPrevia);velocidadPrevia=v
   cabina.motor.vol.setTargetAtTime(.17+min(.11,acelera*1.4)+.006*v,t,.16)
   cabina.motor.hz.setTargetAtTime(78+v*5.2+acelera*150,t,.14)
   cabina.piso.vol.setTargetAtTime(min(.075,v*.0062),t,.15);cabina.piso.hz.setTargetAtTime(190+v*17,t,.2)
   cabina.lata.vol.setTargetAtTime(min(.011,v*.0009)*(.55+.45*sin(t*9.7)*sin(t*3.1)),t,.05)
  }
  // Conversaciones: tan llenas como esté la estación o el salón.
  const lleno=grabado?0:min(1,(tm.personas||0)/(q?26:45))
  if(lleno>0&&!rumor)rumor={bajo:bucle('ruido',mezcla,'bandpass',420,1.1),alto:bucle('ruido',mezcla,'bandpass',1050,1.7),libre:0}
  if(rumor){
   const baja=voz?.fin>t&&voz.vol?.6:1
   rumor.bajo.vol.setTargetAtTime(.034*lleno*baja*(.72+.2*sin(t*1.9)+.12*sin(t*3.7+1)),t,.12)
   rumor.alto.vol.setTargetAtTime(.017*lleno*baja*(.6+.4*sin(t*2.6)*sin(t*.9)),t,.1)
   rumor.alto.hz.setTargetAtTime(980+190*sin(t*2.7)+110*sin(t*5.9),t,.09)
   if(lleno>0)rumor.libre=t
   else if(grabado||t-rumor.libre>2){rumor.bajo.parar(t);rumor.alto.parar(t);rumor=null}
  }
 }
 function actualizar(t,p,tm,grabado=false){
  const a=p.a+(p.aim||0)
  // Cancelar incluso entre turnos de mezcla y al cambiar de bus sin
  // un cuadro intermedio en la estación.
  if(voz&&(voz.bus!==tm.bus||voz.r!==tm.bus.r))callar(false)
  detenciones(p,a,tm.detenidos,tm.bus,grabado)
  // A bordo manda el bus: el lector solo está en la estación.
  paso(p,a,tm.bus?null:tm.estacion)
  for(const q of tm.tarjetas){const d=hypot(q.x-p.x,q.z-p.z);if(d<16&&!tm.bus)pasar(p,q.x,q.z,a,q.entra)}
  tm.tarjetas.length=0
  if(t<turno)return
  turno=t+.05
  ambiente(t,p,tm,grabado)
  if(voz&&voz.fin<t)voz=null
  const lista=guion(tm.bus,t,!!voz)
  if(lista)void decir(lista,tm.bus)
  // Tener listos los nombres antes de que el bus arranque.
  if(tm.bus?.p>0&&(tm.bus!==precarga||tm.bus.indice!==indicePrecarga||tm.bus.r!==rutaPrecarga)){
   precarga=tm.bus;indicePrecarga=tm.bus.indice;rutaPrecarga=tm.bus.r
   const {paradas}=tm.bus.r
   for(const s of [paradas[tm.bus.indice],paradas[tm.bus.indice+1]])if(s)void pista('e'+s.id)
   void pista('siguiente')
  }
 }
 return {actualizar,callar,get hablando(){return !!voz}}
}
