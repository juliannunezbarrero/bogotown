import {redAgua} from './aguaDatos.js'
import {ejeVirrey} from './cauces.js'
import {albercas} from './avenidaJimenezDatos.js'
import {musicaT} from './zonaTMusica.js'

const {max,min,abs,hypot,sin,cos,random}=Math
const unidad=x=>max(0,min(1,x))
const pistas={
 abrir:[40.1,.72],freno:[.2,1.42],puerta:[1.8,1.44],llanta:[3.4,2.08],maleta:[5.6,3.2],
 mirla:[9,2.76],canto:[12,2.76],cabina:[15,5.6],agua:[20.8,5.6],hojas:[26.6,6.6],voces:[33.4,6.5]
}
let descarga
async function abrir(){
 const r=await fetch(new URL('./calle/paisaje01.mp3',import.meta.url),{priority:'low'})
 if(!r.ok)throw Error('Paisaje '+r.status)
 const buffer=await new OfflineAudioContext(1,1,24000).decodeAudioData(await r.arrayBuffer())
 const canal=buffer.getChannelData(0)
 let pico=0
 for(let i=1;i<.17*buffer.sampleRate;i++)if(abs(canal[i])>abs(canal[pico]))pico=i
 if(buffer.duration<40.82||abs(canal[pico])<.1)throw Error('Paisaje incompleto')
 return {buffer,ajuste:pico/buffer.sampleRate-.05}
}
export const cargarPaisaje=()=>descarga??=abrir().catch(()=>null)

// Proyección sobre el cauce dibujado. Sólo se examinan celdas al alcance
// del oído. Los polígonos de agua quieta no producen sonido de corriente.
export function corriente(x,z){
 let distancia=20,dx=0,dz=0
 function linea(puntos,ancho){
  for(let i=1;i<puntos.length;i++){
   const [a,b]=puntos[i-1],[c,d]=puntos[i],u=c-a,v=d-b
   const k=unidad(((x-a)*u+(z-b)*v)/(u*u+v*v||1))
   const X=a+k*u-x,Z=b+k*v-z,h=hypot(X,Z)-ancho/2
   if(h<distancia){distancia=h;dx=X;dz=Z}
  }
 }
 if(x> -590&&x<1180&&z>415&&z<565)linea(ejeVirrey,7)
 if(x>1430&&x<2520&&z>7870&&z<8630)for(const [a,b,c,d,ancho] of albercas)linea([[a,b],[c,d]],ancho)
 for(let i=Math.round((x-26)/256);i<=Math.round((x+26)/256);i++)
  for(let j=Math.round((z+115-26)/256);j<=Math.round((z+115+26)/256);j++){
   const rios=redAgua[i+'_'+j]
   if(rios)for(const [ancho,,puntos] of rios)if(ancho)linea(puntos,ancho)
  }
 return {dx,dz,peso:unidad(1-distancia/20)**2}
}

export function paisajeSonoro(ac,mezcla,mobile){
 let banco,proxima=0,maleta=0,proximaRueda=0,proximoFreno=0,proximaPuerta=0
 let rodando=null,vecinas
 let px=Infinity,pz=Infinity,agua,hojas=0,publico=0,panVoces=0
 const capas=new Map(),eventos=new Map()
 const presupuesto=mobile?3:5,barT=musicaT(ac,mezcla)
 // La música de los clubes se trae al acercarse: no pesa en la entrada.
 let clubes=null,pideClubes=false
 function efecto(nombre,t,nivel,pan=0,ritmo=1,fin=pan,propio=false){
  if(!banco||nivel<.003)return false
  // El bus abordado tiene prioridad incluso con las tres voces móviles ocupadas.
  // Fundir primero un efecto exterior y reutilizar su plaza sin sumar otra.
  if(eventos.size>=presupuesto){
   if(!propio)return false
   let salida=eventos.keys().next().value
   for(const [fuente,e] of eventos)if(!e.propio){salida=fuente;break}
   const {g,s}=eventos.get(salida)
   if(rodando?.s===s)rodando=null
   g.gain.setTargetAtTime(0,t,.002)
   t+=.012
   salida.stop(t)
   eventos.delete(salida)
  }
  const [inicio,largo]=pistas[nombre],f=ac.createBufferSource(),g=ac.createGain(),s=ac.createStereoPanner()
  f.buffer=banco.buffer;f.playbackRate.value=ritmo
  s.pan.setValueAtTime(pan,t)
  if(pan!==fin)s.pan.linearRampToValueAtTime(fin,t+largo/ritmo)
  g.gain.value=nivel
  f.connect(g).connect(s).connect(mezcla)
  eventos.set(f,{propio,g,s})
  f.onended=()=>{eventos.delete(f);s.disconnect()}
  f.start(t,banco.ajuste+inicio,largo)
  if(nombre==='llanta')rodando={s,g,nivel,fin:t+largo/ritmo}
  return true
 }
 // Sólo suenan las capas locales. Las que salen se paran tras el fundido.
 function capa(nombre,t,nivel,pan=0,ritmo=1){
  let q=capas.get(nombre)
  if(nivel<.002){
   if(q){
    q.g.gain.setTargetAtTime(0,t,.065);q.f.stop(t+.4)
    capas.delete(nombre)
   }
   return
  }
  if(!q){
   const [inicio,largo]=pistas[nombre],f=ac.createBufferSource(),g=ac.createGain(),s=ac.createStereoPanner()
   f.buffer=banco.buffer;f.loop=true
   f.loopStart=banco.ajuste+inicio;f.loopEnd=f.loopStart+largo
   f.playbackRate.value=ritmo;g.gain.value=0;s.pan.value=pan
   f.connect(g).connect(s).connect(mezcla)
   f.onended=()=>s.disconnect()
   f.start(t,f.loopStart+random()*largo)
   capas.set(nombre,q={f,g,s})
  }
  q.g.gain.setTargetAtTime(nivel,t,.22)
  q.s.pan.setTargetAtTime(pan,t,.14)
  q.f.playbackRate.setTargetAtTime(ritmo,t,.3)
 }
 function detener(){
  for(const f of eventos.keys())f.stop()
  eventos.clear()
  for(const {f} of capas.values())f.stop()
  capas.clear()
  barT(ac.currentTime,0,0)
  clubes?.detener()
  rodando=null;px=pz=Infinity;proxima=maleta=0
 }
 function actualizar(t,p,entorno,bus,verde,aviso,piso,tm){
  if(!banco||t<proxima)return
  proxima=t+(mobile?.27:.185)
  const dentro=!!p.recinto&&!p.seat,auto=p.seat&&!p.seat.ride
  const cabina=bus||auto&&(p.seat.tm||p.seat.bus)
  const calle=!dentro&&!cabina&&!auto&&(p.nivel??0)>-1.2
  const a=p.a+(p.aim||0),u=cos(a),v=sin(a)
  if(calle){
   if((px-p.x)**2+(pz-p.z)**2>4||vecinas!==entorno||!agua){
    vecinas=entorno
    px=p.x;pz=p.z;agua=corriente(px,pz)
    hojas=0
    if(entorno)for(const sector of entorno)for(const arbol of sector[3]??[]){
     const x=arbol[0]-px,z=arbol[1]-pz
     if(abs(x)<21&&abs(z)<21)hojas+=unidad(1-(x*x+z*z)/441)*.16
    }
   }
   let suma=0,lado=0
   for(const q of p.movilidad?.peatones??[]){
    if(q.reflejo||q.salud===0||q.reaccion||q.alarma)continue
    const x=q.px-p.x,z=q.pz-p.z,d=x*x+z*z
    if(!(d<324))continue
    const peso=1-d/324
    suma+=peso;lado+=peso*(x*u+z*v)/max(2,Math.sqrt(d))
   }
   publico=unidad((suma-1.65)/6)
   panVoces=.63*lado/max(1,suma)
  }else{px=Infinity;vecinas=null}
  const brisa=calle?unidad(hojas+(verde?.35:0)):0
  const caudal=calle?agua.peso:0
  let gente=0
  // La T1 ya mezcla la multitud y las maletas según la sala.
  if(dentro)gente=p.recinto.sonoro?0:(aviso?.22:.65)
  else if(bus)gente=tm?unidad(tm.personas/26)*(aviso?.32:1):.27
  else if(calle)gente=max(tm?.estacion?unidad(tm.personas/45):piso?.estacion?.32:0,publico,piso?.zonaT?.rumor??0)
  // Dos fondos a lo sumo. En una multitud se oye menos el viento.
  const rumor=.054*gente*(.89+.11*sin(t*.78))
  const ramas=brisa*(.032+.005*sin(t*.56))
  const aguaLocal=caudal*.073
  const viento=aguaLocal>=.002&&rumor>=.002?0:ramas
  capa('hojas',t,viento,.24*sin(t*.31),.92+.06*sin(t*.29))
  // Bares de la Zona T: bajito, y casi nada desde un carro.
  const bar=piso?.zonaT,bx=(bar?.x??0)-p.x,bz=(bar?.z??0)-p.z
  barT(t,bar&&!dentro?bar.musica*(calle?.085:.03):0,.6*(bx*u+bz*v)/max(6,hypot(bx,bz)))
  // Techno en Video Club y house en O.D.E.M.: suben al acercarse a la puerta.
  const suenan=piso?.clubes?.()
  if(suenan&&!pideClubes&&(suenan[0].nivel>0||suenan[1].nivel>0)){pideClubes=true;import('./clubesMusica.js').then(m=>{clubes=m.musicaClubes(ac,mezcla)}).catch(()=>{pideClubes=false})}
  if(suenan)clubes?.actualizar(t,p,suenan,u,v,!calle||dentro)
  capa('agua',t,aguaLocal,calle?.82*(agua.dx*u+agua.dz*v)/max(5,hypot(agua.dx,agua.dz)):0)
  capa('voces',t,rumor,calle?panVoces:0,.97+.042*sin(t*.54))
  const velocidad=unidad(abs(bus?.v??p.v??0)/13)
  capa('cabina',t,cabina?.105+.102*velocidad:0,0,.72+.39*velocidad)
  if(!dentro||p.recinto.sonoro)maleta=0
  else if(!maleta)maleta=t+2+random()*3
  else if(!aviso&&t>=maleta){
   const lado=random()>.5?.75:-.75
   efecto('maleta',t,.061,lado,.9+random()*.2,-lado)
   maleta=t+13+random()*16
  }
 }
 // Los tiempos de espera limitan las repeticiones del tráfico exterior.
 function freno(t,nivel,pan,propio=false){
  if(!banco)return false
  if((propio||t>=proximoFreno)&&efecto('freno',t,.235*nivel,pan,.9+random()*.22,pan,propio))proximoFreno=t+.46
  return true
 }
 function puerta(t,nivel,pan,abre,propio=false){
  if((propio||t>=proximaPuerta)&&efecto(abre?'abrir':'puerta',t,(abre?.105:.216)*nivel,pan,1.14+random()*.08,pan,propio))proximaPuerta=t+.65
 }
 function pasada(t,nivel,pan,v,q){
  if(t>=proximaRueda&&efecto('llanta',t,.125*nivel,pan,.91+unidad(v/22)*.34)){
   rodando.auto=q
   proximaRueda=t+1.25
  }
 }
 // Seguir al coche incluso si el oyente gira o el vehículo frena.
 function seguir(t,p,a,interior){
  if(!rodando)return
  const {s,g,nivel,auto,fin}=rodando
  if(t>=fin){rodando=null;return}
  const x=auto.x-p.x,z=auto.z-p.z,d=hypot(x,z)
  const peso=interior||auto.inactivo||!auto.obj.visible?0:unidad((21-d)/13)*unidad(abs(auto.marcha||0)/7)
  g.gain.setTargetAtTime(peso*nivel,t,.056)
  s.pan.setTargetAtTime((x*cos(a)+z*sin(a))/max(1,d),t,.036)
 }
 return {actualizar,efecto,detener,freno,puerta,pasada,seguir,instalar(b){banco=b}}
}
