import {cargarPaisaje,paisajeSonoro} from './paisajeSonoro.js'
import {coberturaEn} from './sueloPintado.js'
import {sonidosTM} from './sonidosTM.js'
import {sonidoTerminal} from './sonidoTerminal.js'
import {perfilMotor} from './motoresSonido.js'
// Mezcla de calle en Web Audio. El banco es opcional y nunca bloquea el juego.
// Sus cortes se producen con source/mezcla_calle.py.
let descarga
// Bucles independientes de aceleración y retención a ~5570 rpm.
// El motor normal sigue disponible aunque la descarga opcional falle.
let descargaV8
const descargasMotor=new Map(),muestrasMotor=new Map()
async function abrirV8(){
 const r=await fetch(new URL('./calle/v8.bin',import.meta.url),{priority:'low'})
 if(!r.ok)throw Error('V8 '+r.status)
 const bytes=new DataView(await r.arrayBuffer())
 if(bytes.byteLength!==102400)throw Error('Muestras V8 incompletas')
 let i=0
 return [26368,24832].map(length=>{
  const b=new AudioBuffer({length,sampleRate:24000,numberOfChannels:1})
  const d=b.getChannelData(0)
  for(let j=0;j<length;j++,i+=2)d[j]=bytes.getInt16(i,true)/32768
  return b
 })
}
async function abrirMotor(archivo){
 if(!archivo||archivo==='./calle/v8.bin')return null
 if(muestrasMotor.has(archivo))return muestrasMotor.get(archivo)
 if(!descargasMotor.has(archivo)){
  descargasMotor.set(archivo,(async()=>{
   const r=await fetch(new URL(archivo,import.meta.url),{priority:'low'})
   if(!r.ok)throw Error('Motor '+r.status)
   const bytes=new DataView(await r.arrayBuffer())
   const length=bytes.byteLength>>1
   if(length<1000)throw Error('Muestra de motor incompleta')
   const b=new AudioBuffer({length,sampleRate:24000,numberOfChannels:1})
   const d=b.getChannelData(0)
   for(let j=0;j<length;j++)d[j]=bytes.getInt16(j*2,true)/32768
   muestrasMotor.set(archivo,b)
   return b
  })().catch(()=>null))
 }
 return descargasMotor.get(archivo)
}
async function abrirBanco(){
 const r=await fetch(new URL('./calle/sonido815.mp3',import.meta.url),{priority:'low'})
 if(!r.ok)throw Error('Audio '+r.status)
 const bytes=await r.arrayBuffer()
 const c=new OfflineAudioContext(1,1,24000)
 const buffer=await c.decodeAudioData(bytes)
 if(buffer.duration<36.82)throw Error('Banco de sonido incompleto')
 // Algunos decodificadores conservan el relleno inicial del MP3. Buscar
 // el pulso de referencia fuera de la zona que se escucha en el juego.
 const datos=buffer.getChannelData(0)
 let pico=0
 for(let i=1;i<.18*buffer.sampleRate;i++)if(Math.abs(datos[i])>Math.abs(datos[pico]))pico=i
 // Preparar la rodadura y el motor del conductor una vez por descarga.
 const ruido=c.createBuffer(1,96000,48000)
 llenarRuido(ruido)
 const ajuste=pico/buffer.sampleRate-.05
 return {buffer,ajuste,ruido,conductor:escapeContinuo(c,datos,ajuste)}
}

// Las calzadas y los senderos tienen prioridad sobre el polígono de césped.
// Sólo se consulta cerca de una pisada y se usan sectores ya cargados.
export function superficieSonora(x,z,distancia,entorno){
 if(distancia<0)return 2
 if(distancia<1.65||!entorno)return 0
 let verde=false
 for(const sector of entorno)for(const [tipo,r,piso] of sector[2]){
  if(tipo===6||tipo===7||tipo===8){
   const radio=tipo===6?.87:tipo===7?1.18:2.45
   for(let i=1;i<r.length;i++){
    const a=r[i-1],b=r[i],u=b[0]-a[0],v=b[1]-a[1],dx=x-a[0],dz=z-a[1]
    const k=limitar((dx*u+dz*v)/(u*u+v*v||1))
    if((dx-u*k)**2+(dz-v*k)**2<radio*radio)return 0
   }
  }else if(tipo===1||tipo===2||tipo===5){
   let dentro=false
   for(let i=0,j=r.length-1;i<r.length;j=i++){
    const a=r[i],b=r[j]
    if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])dentro=!dentro
   }
   if(dentro){
    // La tierra y el recebo de un predio amortiguan la pisada como el césped.
    if(tipo===5&&piso!=='tierra'&&piso!=='recebo')return 0
    verde=true
   }
  }
 }
 // Laderas y potreros pintados (sueloPintado.js) suenan como césped, también los de tierra.
 return verde||coberturaEn(x,z)?1:0
}

// Perfiles de armas: ruido y golpe en Hz, cola y duración en segundos.
const ARMAS={
 model10:{g:.9,ruido:3000,cola:.32,golpe:90,dur:.22,eco:.35},
 glock17:{g:.7,ruido:5200,cola:.14,golpe:150,dur:.1,eco:.2},
 beretta92:{g:.72,ruido:4600,cola:.16,golpe:140,dur:.11,eco:.22},
 uzi:{g:.5,ruido:6000,cola:.08,golpe:180,dur:.06,eco:.1},
 r870:{g:1,ruido:1800,cola:.45,golpe:60,dur:.3,eco:.45},
 deagle:{g:1,ruido:2600,cola:.4,golpe:70,dur:.28,eco:.45},
 mp5:{g:.5,ruido:6500,cola:.07,golpe:200,dur:.05,eco:.08},
 ak47:{g:.85,ruido:3800,cola:.15,golpe:110,dur:.1,eco:.25,chasquido:.25},
 galil:{g:.8,ruido:4500,cola:.13,golpe:120,dur:.09,eco:.22,chasquido:.22},
 r700:{g:.8,ruido:7000,cola:.2,golpe:55,dur:.35,eco:.75,chasquido:.5}
}

function llenarRuido(buffer){
 const d=buffer.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
}
// El banco contiene una aceleración de 1,9 s, no un régimen estable.
// Conservar su textura en fragmentos solapados sin repetir la subida de
// revoluciones. La nota la marcan los pulsos y la velocidad de reproducción.
function escapeContinuo(c,datos,ajuste){
 const hz=12000,paso=hz/80
 const b=c.createBuffer(1,8*hz,hz),d=b.getChannelData(0)
 // Cada par de fragmentos cruza con potencia constante. El último se
 // solapa con el primero para que el empalme tampoco golpee al acelerar.
 const inicio=Math.round((15.4+ajuste)*24000),salto=hz*.05
 const ventana=Float32Array.from({length:2*salto},(_,i)=>Math.sin(Math.PI*i/(2*salto)))
 for(let j=0;j<d.length;j+=salto){
  const origen=inicio+Math.floor(Math.random()*(1.9*24000-4*salto))
  for(let i=0;i<ventana.length;i++)d[(j+i)%d.length]+=.42*ventana[i]*datos[origen+2*i]
 }
 const pulso=Float32Array.from({length:paso},(_,i)=>{
  const a=i*2*Math.PI/paso
  return .13*Math.sin(a)+.079*Math.sin(2*a-.5)+.042*Math.sin(3*a-.8)+.015*Math.sin(5*a)
 })
 const cilindros=[1,.83,.95,.88],pulsos=d.length/paso
 let inicioPulso=0
 for(let k=0;k<pulsos;k++){
  const fin=(k+1)*paso+(k===pulsos-1?0:Math.round(4*Math.random()-2))
  const presion=cilindros[k%4]*(.93+.14*Math.random())
  for(let j=inicioPulso;j<fin;j++)d[j]+=presion*pulso[Math.floor((j-inicioPulso)*paso/(fin-inicioPulso))]
  inicioPulso=fin
 }
 return b
}
function combustion(c){
 const b=c.createBuffer(1,48000,24000),d=b.getChannelData(0)
 let i=0
 for(let k=0;k<120;k++){
  const fin=k===119?d.length:Math.round((k+1)*400+13*(Math.random()-.5))
  const presion=[1,.69,.91,.76][k%4]*(.84+Math.random()*.3)
  for(let j=i;j<fin;j++){
   const u=(j-i)/(fin-i),a=2*Math.PI*u
   const escape=Math.sin(a)+.64*Math.sin(2*a)+.38*Math.sin(3*a)+.21*Math.sin(5*a)
   const roce=(Math.random()-.5)*Math.min(1,u*55)
   d[j]=presion*(escape*.49+roce*.7)*Math.exp(-3.1*u)
  }
  i=fin
 }
 // Eliminar la componente continua de la envolvente de combustión.
 let suma=0
 for(const x of d)suma+=x
 for(let j=0;j<d.length;j++)d[j]-=suma/d.length
 return b
}
const limitar=x=>Math.max(0,Math.min(1,x))
const bici=q=>q?.tipo==='bike'||q?.tipo==='ebike'
const lateral=(dx,dz,a)=>Math.max(-.92,Math.min(.92,(dx*Math.cos(a)+dz*Math.sin(a))/Math.max(1,Math.hypot(dx,dz))))

// Índices de las voces en source/eldorado/avisos.json, en orden de pista.
const HABLA=[1,3,5,2,1,4,6,0,0,0,0,3,0,0,4,1,6,2]
export function elegirAviso(pendientes,ultimaVoz,azar=Math.random){
 if(!pendientes.length)for(let i=1;i<=HABLA.length;i++)pendientes.push(i)
 // Si una voz supera la mitad, debe sonar ya para poder intercalar las demás.
 // De lo contrario el azar puede dejar varios avisos de la terminal al final.
 const cuenta=[]
 let obligada=-1
 for(const n of pendientes){
  const voz=HABLA[n-1]
  cuenta[voz]=(cuenta[voz]||0)+1
  if(cuenta[voz]*2>pendientes.length)obligada=voz
 }
 const opciones=pendientes.filter(n=>HABLA[n-1]!==ultimaVoz&&(obligada<0||obligada===ultimaVoz||HABLA[n-1]===obligada))
 const lista=opciones.length?opciones:pendientes
 return lista[Math.floor(azar()*lista.length)]
}

export function sonidos({contexto,oyente,mobile=false,distanciaCalle,piso}){
 let detalles,paisaje,cristal,abordo=null
 let muestrasV8,banco,exterior,rebote,material=0,verde=false,px=Infinity,pz=Infinity
 const ultimos=new Int8Array(6).fill(-1)
 let bucles=[]
 async function cargar(){
  const ambiente=cargarPaisaje().then(b=>{detalles=b;paisaje?.instalar(b)})
  if(!descarga)descarga=abrirBanco().catch(()=>null)
  if(!descargaV8)descargaV8=abrirV8().catch(()=>null)
  descargaV8.then(b=>{muestrasV8=b})
  banco=await descarga
  if(banco)for(const adaptar of bucles)adaptar()
  bucles=[]
  await Promise.all([descargaV8,ambiente])
  return !!banco
 }
 function muestra(destino,t,inicio,duracion,g,ritmo=1){
  if(!banco)return false
  const src=ac.createBufferSource(),vol=ac.createGain()
  src.buffer=banco.buffer;src.playbackRate.value=ritmo;vol.gain.value=g
  src.connect(vol).connect(destino)
  src.start(t,banco.ajuste+inicio,duracion)
  return true
 }
 let ruido,eco,ac,mezcla,cilindros,propio,patinaje,calle
 // El tránsito pasa por un filtro propio: desde un edificio se oye apagado.
 let volumenTrafico,enCasa=false,adentro=false,proximoAviso=0,voceo=null,porSonar=[]
 const terminal=sonidoTerminal({mobile,muestra,pulso,lateral})
 let flota,proximaCalle=0,proximoPito=0,proximaAve=0,ultimoPito=-1
 let troncal,paso=0,pie=1,aire=false,marcha=0,cambio=0,vehiculo=null
 function preparar(c){
  if(ac===c)return
  detenerAviso()
  ac=c;bucles=[];v8=null;motorFamilia=null;archivoFamilia=null;motorElectrico=null
  saludPrevia=100;proximaFalla=0;proximoIntento=0;bacheFalla=0
  // Limitar suavemente los picos de disparos y choques simultáneos, sin
  // realzar los sonidos de fondo entre eventos.
  mezcla=c.createWaveShaper()
  mezcla.curve=Float32Array.from({length:2049},(_,i)=>.91*Math.tanh((i-1024)/1024))
  mezcla.connect(c.destination)
  paisaje=paisajeSonoro(c,mezcla,mobile)
  paisaje.instalar(detalles)
  // El cerramiento atenúa la calle sin apagar los pasos, la sirena
  // ni los sonidos del propio vehículo.
  cristal=c.createBiquadFilter();cristal.type='lowpass'
  cristal.frequency.value=16000;cristal.Q.value=-3
  // Reflexiones tempranas cortas. Sólo la calle y los pasos entran en
  // estos dos retornos. Los avisos, la sirena y las armas tienen salida propia.
  exterior=c.createGain();exterior.connect(mezcla)
  volumenTrafico=c.createGain();volumenTrafico.connect(cristal);cristal.connect(exterior)
  rebote=c.createGain();rebote.gain.value=.025
  const pared=c.createBiquadFilter()
  pared.frequency.value=2300;pared.type='lowpass'
  exterior.connect(rebote).connect(pared)
  for(const lado of [-1,1]){
   const demora=c.createDelay(.12),pan=c.createStereoPanner()
   demora.delayTime.value=lado===1?.077:.043;pan.pan.value=.67*lado
   pared.connect(demora).connect(pan).connect(mezcla)
  }
  ruido=banco?.ruido??c.createBuffer(1,c.sampleRate*2,c.sampleRate)
  if(!banco)llenarRuido(ruido)
  const retardo=c.createDelay(1),vuelta=c.createGain(),filtro=c.createBiquadFilter()
  retardo.delayTime.value=.116;vuelta.gain.value=.13;filtro.type='lowpass';filtro.frequency.value=1300
  retardo.connect(filtro).connect(vuelta).connect(retardo)
  filtro.connect(mezcla)
  eco=retardo

  cilindros=banco?null:combustion(c)
  propio=motor(mezcla,b=>({buffer:b.conductor}))
  patinaje=bucle(ruido,mezcla,'bandpass',1170,4)
  flota=Array.from({length:mobile?3:6},(_,i)=>{
   const pan=c.createStereoPanner()
   pan.connect(volumenTrafico)
   return {pan,motor:motor(pan,i%2?tramo(17.5,1.7):tramo(15.4,1.9)),auto:null}
  })
  // Dos puntos de escucha del mismo ambiente, con fases y velocidades distintas.
  calle=[-1,1].map(lado=>{
   const pan=c.createStereoPanner()
   pan.pan.value=.74*lado;pan.connect(mezcla)
   const viento=bucle(ruido,pan,'lowpass',460,.65,tramo(19.4,15.4))
   viento.velocidad.value=1+lado*.13
   return viento
  })
  proximaAve=2+Math.random()*5
  troncal=sonidosTM({ac:c,mezcla,exterior,pulso,lateral,bucle:(b,...resto)=>bucle(ruido,...resto)})
  enCasa=adentro=false
 }
 function despejar(){
  volumenTrafico.gain.cancelScheduledValues(0);volumenTrafico.gain.value=1
 }
 // Apaga el aviso en curso, o el que se está descargando, al salir, viajar o silenciar.
 function detenerAviso(suave=false){
  if(!suave)paisaje?.detener()
  const q=voceo;voceo=null
  if(!suave)troncal?.callar()
  // En seco (pausa, viaje, silencio) también calla el edificio; al volver entra de nuevo.
  if(!suave&&terminal.activo){terminal.cortar();adentro=false;despejar()}
  q?.solicitud?.abort()
  if(!q?.fuente)return
  // Al pausar el contexto se congela: cortar en seco para que no quede una cola.
  if(!suave){try{q.fuente.stop()}catch{}q.vol.disconnect();return}
  const t=ac.currentTime
  q.vol.gain.setTargetAtTime(0,t,.14)
  try{q.fuente.stop(t+.7)}catch{}
 }
 function recinto(t,p){
  // El apartamento filtra el tráfico sin activar el ambiente del aeropuerto.
  const casa=!!piso?.alojado&&!p.seat
  if(enCasa!==casa){
   enCasa=casa
   volumenTrafico.gain.setTargetAtTime(casa?.15:1,t,.35)
  }
  const r=p.seat||casa?null:p.recinto
  if(!r&&!adentro)return
  if(!r){
   detenerAviso(true);adentro=false;terminal.salir(t)
   if(!casa)volumenTrafico.gain.setTargetAtTime(1,t,.35)
   return
  }
  if(!adentro){
   adentro=true;if(proximoAviso<t)proximoAviso=t+7+Math.random()*8
   // Las pisadas siguen a su nivel; la calle queda detrás del vidrio.
   volumenTrafico.gain.setTargetAtTime(.3,t,.35)
   terminal.entrar(ac,mezcla,ruido,t)
  }
  terminal.actualizar(t,p,r.sonoro,voceo?.fin>t)
  if(t>proximoAviso){
   // Se corrige al saber cuánto dura; si la descarga falla, se reintenta luego.
   proximoAviso=t+60
   void anunciar()
  }
 }
 // Avisos pregrabados, con el timbre y el eco del hall en la misma pista.
 // Cada uno se descarga cuando va a sonar y no se repite hasta agotar la serie.
 let ultimaVoz=-1
 async function anunciar(){
  if(voceo)return
  const n=elegirAviso(porSonar,ultimaVoz)
  const turno=voceo={solicitud:new AbortController()},ctx=ac
  try{
   const r=await fetch(new URL('./calle/aviso'+String(n).padStart(2,'0')+'.mp3?v=2',import.meta.url),{priority:'low',signal:turno.solicitud.signal})
   if(!r.ok)throw Error('Aviso '+r.status)
   const datos=await r.arrayBuffer()
   turno.solicitud=null
   if(voceo!==turno)return
   const buffer=await ctx.decodeAudioData(datos)
   if(voceo!==turno||!adentro||contexto()!==ctx){if(voceo===turno)voceo=null;return}
   const fuente=ac.createBufferSource(),vol=ac.createGain(),t=ac.currentTime
   fuente.buffer=buffer;vol.gain.value=.38;fuente.connect(vol).connect(mezcla)
   turno.vol=vol;turno.fuente=fuente;turno.fin=t+buffer.duration
   fuente.onended=()=>{vol.disconnect();if(voceo===turno)voceo=null}
   fuente.start(t)
   porSonar.splice(porSonar.indexOf(n),1)
   ultimaVoz=HABLA[n-1]
   proximoAviso=turno.fin+28+Math.random()*40
  }catch(e){
   // Una cancelación conserva el aviso. Un archivo dañado no paraliza la serie.
   if(voceo===turno){voceo=null;porSonar.splice(porSonar.indexOf(n),1);console.warn(e)}
  }
 }
 function campana(){
  const c=contexto();if(!c)return
  preparar(c);pulso(mezcla,c.currentTime,1.1,.07,1046.5,1045,'sine',.006);pulso(mezcla,c.currentTime+.16,1.2,.06,880,879,'sine',.006)
 }
 function tramo(inicio,duracion){
  return b=>({buffer:b.buffer,desde:inicio+b.ajuste,duracion})
 }
 function bucle(buffer,destino,tipo,hz,q=.65,pista){
  const filtro=ac.createBiquadFilter(),vol=ac.createGain()
  vol.gain.value=0
  filtro.type=tipo;filtro.frequency.value=hz;filtro.Q.value=q
  filtro.connect(vol).connect(destino)
  const canal={vol:vol.gain,hz:filtro.frequency}
  let previa
  function iniciar(){
   const real=banco&&pista?.(banco),t=ac.currentTime
   const fuente=ac.createBufferSource(),peso=ac.createGain()
   fuente.buffer=real?.buffer??buffer
   fuente.loop=true
   const desde=real?.desde??0,largo=real?.duracion??fuente.buffer.duration
   fuente.loopStart=desde;fuente.loopEnd=desde+largo
   fuente.connect(peso).connect(filtro)
   if(previa){
    previa.peso.gain.setValueAtTime(1,t);previa.peso.gain.linearRampToValueAtTime(0,t+.12)
    previa.fuente.stop(t+.13)
    peso.gain.setValueAtTime(0,t);peso.gain.linearRampToValueAtTime(1,t+.12)
    fuente.playbackRate.value=canal.velocidad.value
   }
   fuente.start(t,desde+Math.random()*largo)
   previa={fuente,peso};canal.velocidad=fuente.playbackRate
  }
  iniciar()
  if(pista&&!banco)bucles.push(iniciar)
  canal.parar=t=>previa.fuente.stop(t)
  return canal
 }
 function motor(destino,pista){
  const escape=bucle(cilindros,destino,'lowpass',480,.65,pista)
  const rueda=bucle(ruido,destino,'bandpass',860)
  return {escape,rueda}
 }
 function rodar(m,t,rpm,fuerza,brillo,rodadura,tono){
  m.escape.velocidad.setTargetAtTime(rpm,t,.085)
  m.escape.hz.setTargetAtTime(brillo,t,.08)
  m.escape.vol.setTargetAtTime(fuerza,t,.064)
  m.rueda.vol.setTargetAtTime(rodadura,t,.07)
  m.rueda.hz.setTargetAtTime(tono,t,.1)
 }
 // Una sola envolvente por golpe, roce o tono. Todas las fuentes de eventos
 // se detienen en el reloj de audio, que también se detiene al pausar.
 function pulso(destino,t,duracion,nivel,inicio,fin,tipo='ruido',ataque=.004){
  const env=ac.createGain()
  let fuente,tono
  if(tipo==='ruido'){
   fuente=ac.createBufferSource();fuente.buffer=ruido
   const filtro=ac.createBiquadFilter()
   filtro.type='bandpass';filtro.Q.value=.74
   tono=filtro.frequency
   fuente.connect(filtro).connect(env);fuente.start(t,Math.random())
  }else{
   fuente=ac.createOscillator();fuente.type=tipo
   tono=fuente.frequency
   fuente.connect(env);fuente.start(t)
  }
  tono.setValueAtTime(inicio,t);tono.exponentialRampToValueAtTime(fin,t+duracion)
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(nivel,t+ataque)
  env.gain.exponentialRampToValueAtTime(.00001,t+duracion)
  env.connect(destino);fuente.stop(t+duracion+.01)
 }
 function gesto(i){
  const c=contexto();if(!c)return
  preparar(c)
  const t=c.currentTime
  if(i===5){pulso(mezcla,t,.075,.03,622,880,'triangle');return}
  pulso(mezcla,t,.15,.19,2100,320)
  pulso(mezcla,t,.16,.13,167,39,'triangle',.014)
 }
 function choque(fuerza,golpe){
  const c=contexto();if(!c)return
  preparar(c)
  const t=c.currentTime,g=.23+.77*limitar(fuerza/14)
  if(golpe&&fuerza<=6.5){
   // Un solo evento corto. Sin bucles, motores ni nodos permanentes nuevos.
   const bici=golpe.tipo==='bike',persona=golpe.tipo==='peaton'
   pulso(exterior,t,.2,.48*g,bici?165:108,42,'sine')
   if(!persona)pulso(exterior,t+.018,bici?.23:.16,.25*g,bici?1380:580,bici?760:230,'triangle')
   if(golpe.caida)pulso(exterior,t+.24,persona?.23:.51,(persona?.09:.23)*g,persona?700:2300,230)
   return
  }
  if(muestra(exterior,t,7.7,.58,.69*g,1.1-.24*g)){
   if(fuerza>6)pulso(exterior,t+.09,.41,.16*g,3400,640)
   return
  }
  pulso(mezcla,t,.43,.44*g,125,36,'sine')
  pulso(mezcla,t,.33,.78*g,3200,340)
  pulso(mezcla,t+.052,.24,.3*g,760,180)
  if(fuerza>6)pulso(mezcla,t+.12,.49,.19*g,6200,1100)
 }
 function encenderMotor(t,q,perfil){
  if(bici(q))return
  if(q.salud===0){fallaArranque(t,perfil);return}
  const e=perfil.encendido
  if(e.tipo==='electrico'){
   pulso(mezcla,t+.16,.24,.065,e.tono,e.tono*1.02,'sine',.015)
   pulso(mezcla,t+.28,.3,.055,e.tono*1.5,e.tono*1.52,'sine',.015)
   return
  }
  const tono=e.tono||1,golpes=e.golpes||4,paso=e.tipo==='diesel'?.14:e.tipo==='moto'?.075:.105
  // Giro del motor de arranque seguido de la explosión inicial al encender.
  for(let i=0;i<golpes;i++){
   const ti=t+.14+i*paso
   pulso(mezcla,ti,paso*.82,e.tipo==='diesel'?.16:.11,95*tono,62*tono,'sawtooth',.012)
   pulso(mezcla,ti,paso*.65,.07,480*tono,260*tono,'ruido',.008)
  }
  const fin=t+.14+golpes*paso
  if(e.tipo==='v8'){
   pulso(mezcla,fin,.48,.22,185,95,'sawtooth',.02)
   pulso(mezcla,fin+.03,.52,.17,1200,420,'ruido',.02)
   if(banco)muestra(mezcla,fin-.05,8.5,1.2,.14,1.16)
  }else if(e.tipo==='diesel'){
   pulso(mezcla,fin,.42,.2,78*tono,52*tono,'sawtooth',.025)
   pulso(mezcla,fin+.02,.38,.12,420,180,'ruido',.02)
  }else if(e.tipo==='moto'){
   pulso(mezcla,fin,.26,.15,240,145,'sawtooth',.012)
   pulso(mezcla,fin+.01,.24,.09,1850,740,'ruido',.01)
  }else{
   pulso(mezcla,fin,.34,.14,118*tono,76*tono,'triangle',.018)
   if(banco)muestra(mezcla,fin-.04,8.5,1.1,.13,tono)
  }
 }
 function fallaArranque(t,perfil){
  if(perfil.electrico){
   pulso(mezcla,t+.05,.11,.08,420,310,'square',.008)
   pulso(mezcla,t+.2,.13,.08,310,240,'square',.008)
   return
  }
  const tono=perfil.encendido?.tono||1
  // Intento débil de arranque que no logra prender.
  for(let i=0;i<3;i++){
   const ti=t+.05+i*.15
   pulso(mezcla,ti,.11,.13,86*tono,48*tono,'sawtooth',.014)
   pulso(mezcla,ti+.02,.08,.075,720*tono,320*tono,'ruido',.006)
  }
 }
 function sonidoCambio(t,perfil,subiendo){
  const c=perfil.cambio
  if(!c||c.tipo==='ninguno')return
  if(c.tipo==='deportivo'){
   pulso(mezcla,t,.075,.14,subiendo?190:240,95,'sawtooth',.005)
   pulso(mezcla,t,.09,c.soplo,c.hz,480,'ruido',.008)
  }else if(c.tipo==='turbo'||c.tipo==='neumatico'){
   // Descarga de turbo o caja neumática en camionetas, camiones y buses.
   pulso(mezcla,t,.18,c.soplo,c.hz,c.hz*.36,'ruido',.018)
   pulso(mezcla,t+.015,.08,.08,115,62,'triangle',.008)
  }else if(c.tipo==='moto'){
   pulso(mezcla,t,.05,.09,1150,520,'triangle',.004)
   pulso(mezcla,t,.06,c.soplo,c.hz,720,'ruido',.006)
  }else{
   pulso(mezcla,t,.07,.055,145,82,'triangle',.006)
   pulso(mezcla,t,.085,c.soplo,c.hz,260,'ruido',.01)
  }
 }
 function golpeFalla(t,perfil,severa){
  if(perfil.electrico){
   pulso(mezcla,t,.12,severa?.09:.055,680,460,'square',.008)
   return
  }
  const tono=perfil.falla?.tono||1
  // Tos del escape / fallo de cilindro y golpeteo metálico leve.
  pulso(mezcla,t,severa?.16:.11,(severa?.18:.11),135*tono,48*tono,'sawtooth',.008)
  pulso(mezcla,t+.015,severa?.14:.09,(severa?.15:.085),920*tono,240*tono,'ruido',.006)
  if(severa)pulso(mezcla,t+.045,.07,.07,2100,980,'triangle',.004)
 }
 function puerta(q,subir){
  const c=contexto();if(!c)return
  preparar(c)
  const t=c.currentTime
  const perfil=perfilMotor(q)
  if(subir&&perfil.archivo)void abrirMotor(perfil.archivo)
  if(banco&&!q.ride){
   muestra(exterior,t,6.1,.76,.32)
   muestra(exterior,t+.48,7,.51,.51,q.suv?.9:1)
   if(subir)encenderMotor(t+.18,q,perfil)
   return
  }
  pulso(mezcla,t,.085,.16,3900,1450)
  if(!q.ride){
   pulso(mezcla,t+.082,.22,.32,1250,180)
   pulso(mezcla,t+.085,.25,.19,116,52,'sine')
  }
  if(subir&&!bici(q))encenderMotor(t+.08,q,perfil)
 }
 function pito(q,pos){
  const c=contexto();if(!c||!q)return
  preparar(c)
  const t=c.currentTime
  if(t-ultimoPito<.45)return
  ultimoPito=t
  const {entrada}=salida(c,t,pos,pos?.063:.082)
  if(bici(q)){
   pulso(entrada,t,.68,.82,1930,1930,'sine')
   pulso(entrada,t+.07,.45,.42,2950,2950,'sine')
   return
  }
  const f=q.suv?345:q.taxi?430:q.ride?510:396
  for(const hz of [f,f*1.24])pulso(entrada,t,.29,.74,hz,hz*.986,'sawtooth',.13)
 }
 function pisada(t,g,lado=pie){
  const pan=ac.createStereoPanner()
  pan.pan.value=.067*lado;pie=-lado;pan.connect(exterior)
  // Tres tomas por pie y por piso, sin repetir la anterior.
  const grupo=2*material+(lado>0?1:0)
  const opcion=(ultimos[grupo]+1+Math.floor(Math.random()*(ultimos[grupo]<0?3:2)))%3
  ultimos[grupo]=opcion
  const ritmo=.945+Math.random()*.098
  const fuerza=g*(.93+.14*Math.random())*(adentro?2.6:1)
  if(muestra(pan,t,.2+.32*(grupo*3+opcion),.28,.043*fuerza,ritmo))return
  // Respaldo silencioso si la descarga falla. Sin el golpe de seno grave.
  pulso(pan,t,.14,.043*fuerza,520*ritmo,180,'ruido',.011)
  pulso(pan,t+.044,.18,.012*fuerza,2240*ritmo,510,'ruido',.018)
 }
 let faseAnterior=null,apoyoDesde=0
 function caminar(t,dt,estado){
  const v=estado.velocidad
  const fase=estado.fasePaso
  const previo=faseAnterior
  faseAnterior=fase??null
  if(estado.salto>0){
   aire=true;paso=0
  }else if(aire){
   pisada(t,1.38);pisada(t+.067,.57)
   aire=false;apoyoDesde=t+.16
  }else if(v>.12&&t>=apoyoDesde){
   const g=.67+.083*v
   if(fase!=null){
    // Los apoyos de carrera.js cruzan 1/4 y 3/4 del ciclo.
    if(previo!=null){
     const avance=(fase-previo+1)%1
     if(avance>0&&avance<.5){
      for(const contacto of [.25,.75]){
       const delta=(contacto-previo+1)%1
       if(delta>0&&delta<=avance)pisada(t,g,contacto===.25?-1:1)
      }
     }
    }
   }else{
    // Primera persona, sin esqueleto visible.
    paso+=dt*Math.min(3.4,v/(.63+v*.15))
    if(paso>=1){paso-=1;pisada(t,g)}
   }
  }else paso=.68
 }
 // Voces dedicadas del vehículo del jugador (V8, bucle real por familia y motor eléctrico).
 let v8,motorFamilia=null,archivoFamilia=null,motorElectrico=null
 let saludPrevia=100,proximaFalla=0,proximoIntento=0,bacheFalla=0
 function apagarV8(t){
  if(!v8)return
  for(const canal of v8){
   canal.vol.setTargetAtTime(0,t,.026)
   canal.parar(t+.14)
  }
  v8=null
 }
 function apagarMotorFamilia(t){
  if(motorFamilia){
   motorFamilia.vol.setTargetAtTime(0,t,.03)
   motorFamilia.parar(t+.14)
   motorFamilia=null;archivoFamilia=null
  }
  if(motorElectrico){
   motorElectrico.vol.setTargetAtTime(0,t,.03)
   try{motorElectrico.o1.stop(t+.14);motorElectrico.o2.stop(t+.14)}catch{}
   motorElectrico=null
  }
 }
 function asegurarElectrico(t){
  if(motorElectrico)return motorElectrico
  const o1=ac.createOscillator(),o2=ac.createOscillator(),filtro=ac.createBiquadFilter(),vol=ac.createGain()
  o1.type='sine';o2.type='sine'
  o1.frequency.value=82;o2.frequency.value=123
  filtro.type='lowpass';filtro.frequency.value=420;vol.gain.value=0
  const sub=ac.createGain();sub.gain.value=.14
  o1.connect(filtro);o2.connect(sub).connect(filtro);filtro.connect(vol).connect(mezcla)
  o1.start(t);o2.start(t)
  motorElectrico={o1,o2,hz:filtro.frequency,vol:vol.gain}
  return motorElectrico
 }
 function deportivo(t,v,acelerar,vivo,reversa,perfil,misfire){
  if(!v8)v8=muestrasV8.map(b=>bucle(b,mezcla,'lowpass',1500))
  const anterior=marcha
  // Relaciones más largas a fondo. Al levantar el pie no cambia de
  // golpe el tono: la velocidad de las ruedas sigue mandando en la caja.
  if(reversa)marcha=0
  else if(t>=cambio){
   if(v>[11.7,20.3,27.4,Infinity][marcha])marcha++
   else if(marcha&&v<[0,8.2,15.2,22.6][marcha])marcha--
  }
  if(marcha!==anterior){
   cambio=t+.16
   if(vivo)sonidoCambio(t,perfil,marcha>anterior)
  }
  const corte=limitar((cambio-t)/.065)
  const gas=acelerar*(1-corte)
  const caidaFalla=1-.35*misfire
  const rpm=Math.min(7250,Math.max(975+45*Math.sin(13*t)+22*Math.sin(19*t),
   940+v*[489,289,214,142][marcha])+gas*620*limitar(1-v/6))*caidaFalla
  const vueltas=limitar((rpm-1050)/2000)
  const pie=.09+.91*gas
  const nivel=vivo?(1-.37*corte)*(1-.4*misfire)*(.19+.14*vueltas):0
  const [acelera,retiene]=v8
  acelera.vol.setTargetAtTime(nivel*pie,t,.052)
  retiene.vol.setTargetAtTime(nivel*(1-pie)*.85,t,.075)
  for(const canal of v8){
   canal.velocidad.setTargetAtTime(rpm/5570,t,.065)
   canal.hz.setTargetAtTime(1100+rpm*.42+gas*1600,t,.09)
  }
  // Un fondo grave y un poco de rodadura. La capa de ralentí se
  // retira progresivamente para no duplicar el tono del escape.
  rodar(propio,t,.65+.000098*rpm,vivo?.119*(1-.9*vueltas):0,285+rpm*.045,
   .046*limitar(v/22),440+v*32)
 }
 let velocidadAnterior=0,empuje=0
 function conducir(t,dt,p,gas,freno){
  const q=p.seat,v=Math.abs(p.v),pedal=bici(q)
  const perfil=perfilMotor(q)
  const acelerar=gas*p.v>=0&&!freno?Math.abs(gas):0
  const salud=q.salud??100
  const vivo=!pedal&&salud>0
  // Falla de motor y ahogo cuando la salud cae o se intenta acelerar con el motor muerto.
  if(!pedal){
   if(saludPrevia>0&&salud===0){
    golpeFalla(t,perfil,true)
    bacheFalla=.3
   }
   saludPrevia=salud
   if(salud===0&&acelerar>.1&&t>=proximoIntento){
    fallaArranque(t,perfil)
    proximoIntento=t+1.15
   }else if(vivo&&salud<perfil.falla.umbral){
    const severa=salud<perfil.falla.severa
    if(t>=proximaFalla){
     golpeFalla(t,perfil,severa)
     bacheFalla=severa?.22:.13
     const base=severa?.45:1.35
     proximaFalla=t+base+Math.random()*(severa?.55:1.4)/(1+acelerar*.8)
    }
   }
   bacheFalla=Math.max(0,bacheFalla-dt)
  }
  const misfire=limitar(bacheFalla*4)
  if(q.sport&&muestrasV8){
   apagarMotorFamilia(t)
   deportivo(t,v,acelerar,vivo,p.v<0,perfil,misfire)
  }else if(!pedal&&perfil.electrico){
   apagarV8(t)
   if(motorFamilia){motorFamilia.vol.setTargetAtTime(0,t,.03);motorFamilia.parar(t+.14);motorFamilia=null;archivoFamilia=null}
   const ev=asegurarElectrico(t)
   const fBase=(78+v*8.5+acelerar*15)*perfil.tonoBase*(1-.2*misfire)
   ev.o1.frequency.setTargetAtTime(fBase,t,.07)
   ev.o2.frequency.setTargetAtTime(fBase*1.5,t,.07)
   ev.hz.setTargetAtTime(perfil.filtroBase+v*22+acelerar*130,t,.08)
   const nivelEv=vivo?perfil.ganancia*(.14+.86*limitar(v/16+acelerar*.5))*(1-.35*misfire):0
   ev.vol.setTargetAtTime(nivelEv,t,.06)
   rodar(propio,t,1,0,480,.052*limitar(v/18),520+v*42)
  }else{
   apagarV8(t)
   if(motorElectrico){apagarMotorFamilia(t)}
   // Cambios de marcha según las relaciones propias de cada familia.
   const limites=perfil.limites,rel=perfil.relaciones
   const anterior=marcha
   if(p.v<0)marcha=0
   else if(perfil.marchas){
    const maxM=rel.length-1
    if(marcha<maxM&&v>limites[marcha+1]){marcha++;cambio=t+perfil.cambio.corte}
    else if(marcha>0&&v<limites[marcha]-1.4){marcha--;cambio=t+perfil.cambio.corte*.85}
    if(marcha!==anterior&&vivo)sonidoCambio(t,perfil,marcha>anterior)
   }
   // Al llegar al límite de velocidad se mantiene el régimen sin
   // insistir en la misma carga de salida. Filtrar pendientes y golpes.
   const avance=limitar((v-velocidadAnterior)/Math.max(.001,dt*1.6))
   velocidadAnterior=v
   empuje+=(avance-empuje)*(1-Math.exp(-dt*3))
   const corte=perfil.marchas?limitar((cambio-t)/Math.max(.05,perfil.cambio.corte)):0
   const carga=acelerar*(1-corte*.75)
   const aspereza=vivo&&salud<perfil.falla.umbral?.055*Math.sin(t*29)*(1-salud/perfil.falla.umbral):0
   const rpm=(.48+v*rel[Math.min(marcha,rel.length-1)]+.29*carga)*perfil.tonoBase*(1-.3*misfire+aspereza)
   const muestraReal=!pedal&&perfil.archivo?muestrasMotor.get(perfil.archivo):null
   if(!pedal&&perfil.archivo&&!muestraReal)void abrirMotor(perfil.archivo)
   if(muestraReal){
    if(archivoFamilia!==perfil.archivo){
     apagarMotorFamilia(t)
     motorFamilia=bucle(muestraReal,mezcla,'lowpass',perfil.filtroBase,.68)
     archivoFamilia=perfil.archivo
    }
    const nivel=vivo?(perfil.ganancia+.032*rpm+(.055+.052*empuje)*carga)*(1-.28*corte)*(1-.4*misfire):0
    motorFamilia.velocidad.setTargetAtTime(Math.max(.35,rpm),t,.07)
    motorFamilia.hz.setTargetAtTime(perfil.filtroBase+(280+250*empuje)*carga+210*rpm,t,.08)
    motorFamilia.vol.setTargetAtTime(nivel,t,.055)
    rodar(propio,t,rpm,0,perfil.filtroBase,.049*limitar(v/19),480+v*39)
   }else{
    if(motorFamilia)apagarMotorFamilia(t)
    const fuerza=!vivo?0:(.151+.031*rpm+(.055+.056*empuje)*carga)*(1-.28*corte)*(1-.4*misfire)
    rodar(propio,t,rpm,fuerza,perfil.filtroBase+(260+240*empuje)*carga+180*rpm,
     (pedal?.026:.049)*limitar(v/(pedal?9:19)),(pedal?845:480)+v*39)
   }
  }
  const derrape=limitar(Math.max(freno||gas*p.v<0?(v-2)/9:0,(v*Math.abs(p.steer)-8)/7))
  patinaje.vol.setTargetAtTime(derrape*.24,t,.05)
  patinaje.hz.setTargetAtTime(870+v*24+110*Math.sin(t*28),t,.03)
 }
 // Asignar cada carro a la misma voz hasta que salga de la selección. Una
 // pequeña ventaja para los ya audibles evita intercambios a cada cuadro.
 const cerca=[]
 function transito(t,p,autos,tarde,buses){
  const a=p.a+(p.aim||0)
  cerca.length=0
  const ligeros=p.movilidad?.ligeros
  const tunel=limitar(-(p.nivel||0)/4)
  const cerrado=abordo||p.seat&&!p.seat.ride
  paisaje.seguir(t,p,a,adentro||enCasa||cerrado)
  cristal.frequency.setTargetAtTime(enCasa?520:adentro?650:cerrado?1350+(abordo?.apertura||0)*5500:16000,t,.14)
  rebote.gain.setTargetAtTime(adentro?.21:abordo?.065:(verde?.009:.034)+tunel*.17,t,.22)
  for(const lista of [autos,buses,ligeros||[]])for(const q of lista){
   const bus=lista===buses,ligero=lista===ligeros
   if(!q||q===p.seat)continue
   if(bus?!q.disponible:ligero?!q.activo||q.vuelco?.caida:q.tomado||q.inactivo||q.reincorporar||!q.obj.visible||q.salud===0)continue
   const dx=q.x-p.x,dz=q.z-p.z,d2=dx*dx+dz*dz
   if(d2>=65*65)continue
   const dy=((bus?q.offset:q.nivel)||0)-(p.nivel||0),d=Math.sqrt(d2+dy*dy)
   const voz=flota.find(f=>f.auto===q)
   cerca.push({q,bus,ligero,dx,dz,d,voz,peso:q===abordo?-1:d*(voz?.83:1)*(bus?.65:ligero&&!bici(q)?.71:1)})
  }
  cerca.sort((a,b)=>a.peso-b.peso)
  if(cerca.length>flota.length)cerca.length=flota.length
  for(const f of flota)if(f.auto&&!cerca.some(o=>o.voz===f)){
   f.auto=null
   f.motor.escape.vol.setTargetAtTime(0,t,.06)
   f.motor.rueda.vol.setTargetAtTime(0,t,.06)
  }
  for(const {q,bus,ligero,dx,dz,d,voz} of cerca){
   const f=voz||flota.find(o=>!o.auto),v=bus?q.v:Math.abs(q.marcha||0)
   const radial=voz?(d-f.d)/Math.max(.01,t-f.t):0
   const doppler=1-Math.max(-36,Math.min(36,radial))/343
   f.auto=q;f.d=d;f.t=t
   const frente=(dx*Math.sin(a)-dz*Math.cos(a))/Math.max(1,d)
   const pantalla=1-.38*Math.max(0,-frente)
   const desnivel=Math.abs(((bus?q.offset:q.nivel)||0)-(p.nivel||0))
   const nivel=q===abordo?1:(cerrado?.46:1)*(1-d/65)/(1+d/9)*(desnivel>3?.38:1)
   const pasada=1+.21*limitar(-radial/12)

   const pan=q===abordo?0:lateral(dx,dz,a)
   f.pan.pan.setTargetAtTime(pan,t,.051)
   if(ligero){
    if(bici(q))rodar(f.motor,t,1,0,430,nivel*limitar(v/5)*.027,960*pantalla)
    else{
     const tono=.82+.108*v+.025*Math.sin(t*3)
     rodar(f.motor,t,tono*doppler,nivel*(.094+.012*v)*pasada,
      2180*pantalla/(1+d*.036),nivel*limitar(v/12)*.125,(860+v*54)*pantalla)
    }
    continue
   }
   if(bus||q.bus){
    const propio=q===abordo,dentro=propio&&detalles,escucha=nivel*(adentro?.15:1)
    rodar(f.motor,t,(.394+.041*v)*doppler,nivel*(dentro?.033:.21+.008*v),
     790/(1+d*.026),nivel*limitar(v/11)*(dentro?.013:.155),(610+v*47)/(1+d*.023))
    // Seguir la apertura física. Un bus ya abierto que entra en el
    // radio de escucha no debe simular otra llegada.
    const apertura=q.apertura??0
    if(voz&&q.p>0){
     if(f.apertura<=.01&&apertura>.01)paisaje.puerta(t,escucha,pan,true,propio)
     if(f.apertura>=.99&&apertura<.99)paisaje.puerta(t,escucha,pan,false,propio)
    }
    f.apertura=apertura
    // La descarga neumática solo se dispara al parar, nunca al entrar
    // al alcance de un articulado que ya está detenido.
    if(voz&&f.enMarcha&&v<.15){
     if(!paisaje.freno(t,escucha,pan,propio)){
      pulso(f.pan,t,.72,.26*nivel,3250,780,'ruido',.054)
      pulso(f.pan,t+.045,.45,.21*nivel,960,290,'ruido',.031)
     }
     f.enMarcha=false
    }
    if(!voz||v>1.8)f.enMarcha=v>1.8
    continue
   }
   // Anticipar el punto de máximo nivel de la toma. La rueda pasa
   // una sola vez por aproximación, sin dispararla en el tráfico lento.
   if(!voz||radial>2)f.paso=false
   if(voz&&!f.paso&&!cerrado&&!adentro&&!enCasa&&desnivel<2&&v>8&&radial< -6&&d<v*1.12&&d>v*.45&&Math.abs(pan)>.55){
    paisaje.pasada(t,limitar(v/16),pan,v,q);f.paso=true
   }
   const perfilT=perfilMotor(q)
   const nivelMotor=perfilT.electrico?nivel*.015:nivel*(.09+.01*v)*pasada
   rodar(f.motor,t,(.49+v*.093)*perfilT.tonoBase*doppler,
    nivelMotor,1190*pantalla/(1+d*.041),nivel*limitar(v/11)*(detalles?.092:.164),(790+v*61)*pantalla/(1+d*.029))
   if(t>proximoPito&&v<.3&&d<25&&q.esperaCircuito>1.8){
    pito(q,q);proximoPito=t+12+Math.random()*17
   }
  }
  for(let i=0;i<calle.length;i++){
   const viento=calle[i],onda=Math.sin(t*.49+i*2)
   viento.hz.setTargetAtTime((banco?1670+360*onda:440+120*onda)*(1-.59*tunel),t,.6)
   viento.vol.setTargetAtTime((.025+.004*onda)*(cerrado?.16:adentro||enCasa?.1:verde?.43:1),t,.5)
  }
  if(t>proximaAve&&!p.seat&&!abordo&&!adentro&&!enCasa&&p.nivel>=-1){
   const lado=Math.random()*1.6-.8
   if(!detalles||!verde||Math.random()<.37){
    const pan=ac.createStereoPanner()
    pan.pan.value=lado;pan.connect(mezcla)
    const recorte=[10.1,11.8,13.6][Math.floor(Math.random()*3)]
    muestra(pan,t,recorte,1.64,verde?.039:.015,.91+Math.random()*.18)
   }else paisaje.efecto(Math.random()<.5?'mirla':'canto',t,.029,lado,.94+Math.random()*.12)
   proximaAve=t+(verde?4:11)+Math.random()*(verde?7:15)+(tarde?9:0)
  }
 }
 function actualizar(dt,p,estado,gas,freno,autos,tarde,buses=[],entorno,tm){
  const c=contexto();if(!c||c.state!=='running')return
  preparar(c)
  const t=c.currentTime
  abordo=piso?.enBus??null
  if(vehiculo!==p.seat){
   apagarV8(t);apagarMotorFamilia(t)
   velocidadAnterior=Math.abs(p.v);empuje=0
   vehiculo=p.seat;apoyoDesde=0;marcha=cambio=paso=0;aire=false;faseAnterior=null
   saludPrevia=vehiculo?.salud??100;proximaFalla=proximoIntento=bacheFalla=0
   if(!vehiculo){
    propio.escape.vol.setTargetAtTime(0,t,.085)
    propio.rueda.vol.setTargetAtTime(0,t,.06)
    patinaje.vol.setTargetAtTime(0,t,.04)
   }
  }
  if(vehiculo){verde=false;px=Infinity;conducir(t,dt,p,gas,freno)}
  else{
   if((px-p.x)**2+(pz-p.z)**2>.75**2||adentro!==!!p.recinto){
    px=p.x;pz=p.z
    material=p.recinto||Math.abs(p.nivel||0)>.8?2:superficieSonora(px,pz,distanciaCalle?.(px,pz)??Infinity,entorno)
    verde=material===1
   }
   caminar(t,dt,estado)
  }
  recinto(t,p)
  if(tm)troncal.actualizar(t,p,tm,!!detalles)
  if(t>=proximaCalle){
   proximaCalle=t+(mobile?.10:.065)
   transito(t,p,autos,tarde,buses)
   paisaje.actualizar(t,p,entorno,abordo,verde,voceo?.fin>t||troncal.hablando,piso,tm)
  }
 }
 // Cadena de salida con volumen, paneo y filtro según dónde suena
 function salida(c,t,pos,volumen){
  const vol=c.createGain(),pan=c.createStereoPanner(),lejos=c.createBiquadFilter()
  lejos.type='lowpass'
  let g=volumen,p=0,f=18000
  if(pos){
   const o=oyente(),dx=pos.x-o.x,dz=pos.z-o.z,d=Math.hypot(dx,dz)
   g*=1/(1+d/14)
   f=Math.max(900,18000/(1+d/25))
   // Ángulo relativo a hacia donde mira el jugador (0 hacia -z)
   p=lateral(dx,dz,o.a)
  }
  vol.gain.value=g;pan.pan.value=p;lejos.frequency.value=f
  vol.connect(lejos).connect(pan).connect(mezcla)
  return {entrada:vol,envio:pan}
 }
 function disparo(id,pos){
  const c=contexto();if(!c)return
  preparar(c)
  const a=ARMAS[id];if(!a)return
  const t=c.currentTime,{entrada,envio}=salida(c,t,pos,.58*a.g)
  const toma=a.golpe<85?2:a.golpe<135?1:0
  const timbre=Math.pow(a.golpe/[155,106,67][toma],.58)*(.966+Math.random()*.068)
  const real=muestra(entrada,t,35+toma*.63,toma?.56:.39,1.02,timbre)
  // Estallido
  const src=c.createBufferSource(),filtro=c.createBiquadFilter(),env=c.createGain()
  src.buffer=ruido;src.playbackRate.value=.9+Math.random()*.2
  filtro.type='lowpass';filtro.frequency.setValueAtTime(a.ruido,t);filtro.frequency.exponentialRampToValueAtTime(180,t+a.cola)
  env.gain.setValueAtTime(real?.34:.88,t);env.gain.exponentialRampToValueAtTime(.0001,t+a.cola)
  src.connect(filtro).connect(env).connect(entrada);src.start(t,Math.random()*.5);src.stop(t+a.cola+.02)
  // Golpe grave
  const o=c.createOscillator(),og=c.createGain()
  o.type='sine';o.frequency.setValueAtTime(a.golpe*2.2,t);o.frequency.exponentialRampToValueAtTime(a.golpe*.5,t+a.dur)
  og.gain.setValueAtTime(real?.22:.43,t);og.gain.exponentialRampToValueAtTime(.0001,t+a.dur)
  o.connect(og).connect(entrada);o.start(t);o.stop(t+a.dur+.02)
  // Chasquido de los fusiles
  if(a.chasquido){
   const s=c.createBufferSource(),h=c.createBiquadFilter(),sg=c.createGain()
   s.buffer=ruido;h.type='highpass';h.frequency.value=3500
   sg.gain.setValueAtTime(a.chasquido,t);sg.gain.exponentialRampToValueAtTime(.0001,t+.03)
   s.connect(h).connect(sg).connect(entrada);s.start(t,Math.random()*.5);s.stop(t+.04)
  }
  // Eco
  const e=c.createGain();e.gain.value=a.eco*(pos?.28:.52)
  envio.connect(e).connect(eco)
  src.onended=()=>e.disconnect()
 }
 // Clic de arma vacía
 function vacio(){
  const c=contexto();if(!c)return
  preparar(c)
  const t=c.currentTime,o=c.createOscillator(),g=c.createGain()
  o.type='square';o.frequency.setValueAtTime(2400,t);o.frequency.exponentialRampToValueAtTime(900,t+.025)
  g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.035)
  o.connect(g).connect(mezcla);o.start(t);o.stop(t+.04)
 }
 // Caja registradora al comprar
 function compra(){
  const c=contexto();if(!c)return
  preparar(c)
  const t=c.currentTime
  for(const [f,dt] of [[1318.5,0],[1760,.09]]){
   const o=c.createOscillator(),g=c.createGain()
   o.type='triangle';o.frequency.value=f
   g.gain.setValueAtTime(.0001,t+dt);g.gain.linearRampToValueAtTime(.16,t+dt+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dt+.5)
   o.connect(g).connect(mezcla);o.start(t+dt);o.stop(t+dt+.55)
  }
 }
 // Sirena: un tono que sube y baja; se ubica y se apaga con la distancia. La ambulancia tiene los suyos para no
 // confundirse con la patrulla. Centro y recorrido en Hz, ciclos por segundo y forma del vaivén.
 const TONOS={patrulla:[886,326,.46,'sine'],larga:[886,326,.25,'sine'],doble:[670,110,.75,'square']}
 function sirena(tono='patrulla'){
  const c=contexto();if(!c)return {mover(){},parar(){}}
  preparar(c)
  const [centro,recorrido,ritmo,forma]=TONOS[tono]
  // La de la ambulancia es de corneta: más áspera y más fuerte, para que se oiga por encima del motor.
  const corneta=tono!=='patrulla',fuerza=corneta?.085:.05
  let previa=null,cuando=0
  const o=c.createOscillator(),lfo=c.createOscillator(),prof=c.createGain(),vol=c.createGain(),pan=c.createStereoPanner(),f=c.createBiquadFilter()
  o.type=corneta?'square':'triangle';o.frequency.value=centro;lfo.type=forma;lfo.frequency.value=ritmo;prof.gain.value=recorrido
  f.type='lowpass';f.frequency.value=2400;vol.gain.value=0
  lfo.connect(prof).connect(o.frequency);o.connect(f).connect(vol).connect(pan).connect(mezcla)
  o.start();lfo.start()
  return {
   mover(x,z){
    const q=oyente(),dx=x-q.x,dz=z-q.z,d=Math.hypot(dx,dz)
    vol.gain.setTargetAtTime(fuerza/(1+d/20),c.currentTime,.1)
    // Al acercarse sube el tono y al alejarse baja (Doppler), hasta casi un semitono.
    const paso=c.currentTime-cuando
    if(previa!==null&&paso>.05&&paso<.5)o.detune.setTargetAtTime(Math.max(-90,Math.min(90,(previa-d)/paso*5)),c.currentTime,.12)
    if(previa===null||paso>.05){previa=d;cuando=c.currentTime}
    pan.pan.setTargetAtTime(lateral(dx,dz,q.a),c.currentTime,.1)
    f.frequency.setTargetAtTime(Math.max(700,2400/(1+d/40)),c.currentTime,.1)
   },
   parar(cola=.05){vol.gain.setTargetAtTime(0,c.currentTime,cola);o.stop(c.currentTime+6*cola);lfo.stop(c.currentTime+6*cola)}
  }
 }
 return {cargar,actualizar,campana,detenerAviso,puerta,choque,pito,gesto,disparo,vacio,compra,sirena}
}
