// Música de la salsoteca, compuesta aquí: una descarga de salsa y una cumbia.
// Se graba en memoria con osciladores y ruido la primera vez que suena. No
// descarga nada ni toma obras de nadie.
// ppm: pulsos por minuto. pulsos: largo de la vuelta. cada: pulsos entre
// flechas del reto (retoBaile.js), para que en las dos queden a unos 0,65 s.
export const CANCIONES={
 salsa:{nombre:'Descarga de la 13',ritmo:'Salsa',ppm:184,pulsos:64,cada:2},
 cumbia:{nombre:'Cumbia del altiplano',ritmo:'Cumbia',ppm:96,pulsos:32,cada:1}
}
const HZ=24000,nota=n=>440*2**((n-69)/12) // n: número MIDI
const cintas=new Map()

function taller(c){
 const sale=c.createGain();sale.gain.value=.55;sale.connect(c.destination)
 const ruido=c.createBuffer(1,HZ/2,HZ),d=ruido.getChannelData(0)
 for(let i=0,s=7;i<d.length;i++){s=s*16807%2147483647;d[i]=s/1073741824-1}
 function voz(t,n,largo,nivel,tipo='triangle',{corte,ataque=.006,cae=.35}={}){
  const o=c.createOscillator(),g=c.createGain()
  o.type=tipo;o.frequency.value=nota(n)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+ataque)
  g.gain.exponentialRampToValueAtTime(nivel*cae,t+largo*.7);g.gain.exponentialRampToValueAtTime(.0008,t+largo)
  let q=o
  if(corte){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(corte,t);f.frequency.exponentialRampToValueAtTime(corte*.45,t+largo);q=o.connect(f)}
  q.connect(g).connect(sale);o.start(t);o.stop(t+largo+.02)
 }
 // Parche: tono que cae, con un golpe de ruido.
 function parche(t,f0,f1,largo,nivel,golpe=0){
  const o=c.createOscillator(),g=c.createGain()
  o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+largo*.5)
  g.gain.setValueAtTime(nivel,t);g.gain.exponentialRampToValueAtTime(.001,t+largo)
  o.connect(g).connect(sale);o.start(t);o.stop(t+largo+.02)
  if(golpe)soplo(t,.03,golpe,1800)
 }
 function soplo(t,largo,nivel,hz,q=1.2){
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain()
  s.buffer=ruido;f.type='bandpass';f.frequency.value=hz;f.Q.value=q
  g.gain.setValueAtTime(nivel,t);g.gain.exponentialRampToValueAtTime(.001,t+largo)
  s.connect(f).connect(g).connect(sale);s.start(t,(t*7.3)%.3);s.stop(t+largo+.01)
 }
 function campana(t,f,nivel,largo){
  for(const [k,n] of [[1,1],[1.48,.6]]){const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f*k;g.gain.setValueAtTime(nivel*n,t);g.gain.exponentialRampToValueAtTime(.0008,t+largo);o.connect(g).connect(sale);o.start(t);o.stop(t+largo+.01)}
 }
 const clave=t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=2350;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.0008,t+.07);o.connect(g).connect(sale);o.start(t);o.stop(t+.08)}
 return {voz,parche,soplo,campana,clave}
}
// Acordes: [bajo, quinta, voces del piano].
const LA=[45,40,[57,60,64]],RE=[38,45,[57,62,65]],MI=[40,47,[56,59,62]],DO=[36,43,[55,60,64]],SOL=[43,38,[55,59,62]],FA=[41,36,[57,60,65]]

function salsa(q,P){
 // Dieciséis compases de cuatro: ocho de montuno y ocho con vientos.
 const rueda=[LA,RE,MI,LA, LA,RE,MI,MI, FA,SOL,DO,MI, LA,RE,MI,LA]
 for(let k=0;k<16;k++){
  const t=k*4,[bajo,quinta,voces]=rueda[k],sigue=rueda[(k+1)%16],en=(j,f)=>f((t+j)*P)
  // Clave de son 2-3
  for(const j of k%2?[0,1.5,3]:[1,2])en(j,q.clave)
  // Tumbao de congas: quemado en el 2, abiertos en el 4 y su contratiempo
  en(1,b=>{q.soplo(b,.05,.34,2600,.8);q.parche(b,330,250,.07,.16)})
  en(3,b=>q.parche(b,215,176,.22,.42,.06));en(3.5,b=>q.parche(b,215,176,.24,.46,.06))
  for(const j of [0,.5,1.5,2,2.5])en(j,b=>q.soplo(b,.025,.1,900))
  if(k%2)en(2.5,b=>q.parche(b,160,128,.24,.38,.04))
  // Cencerro en los pulsos y maracas en corcheas
  for(let j=0;j<4;j++)en(j,b=>q.campana(b,j%2?560:545,j%2?.028:.055,j%2?.06:.13))
  for(let j=0;j<8;j++)en(j/2,b=>q.soplo(b,.035,j%2?.07:.12,6500,.7))
  // Bajo anticipado: la quinta en el contratiempo del 2 y el acorde que viene en el 4
  en(1.5,b=>q.voz(b,quinta,1.35*P,.55,'triangle',{corte:900}));en(3,b=>q.voz(b,sigue[0],2.3*P,.62,'triangle',{corte:900}))
  // Montuno en octavas
  const [x,y,z]=voces
  for(const [j,n] of k%2?[[0,z],[.5,x],[1.5,y],[2.5,z],[3.5,x]]:[[0,x],[1,z],[1.5,y],[2.5,z],[3.5,y]])en(j,b=>{q.voz(b,n+12,.42*P*1.6,.13,'triangle');q.voz(b,n+24,.4*P*1.6,.1,'triangle');q.voz(b,n+12,.2*P,.03,'square',{corte:3000})})
 }
 // Vientos: pregunta y respuesta sobre la segunda mitad, y un remate en la primera.
 const vientos=[[14,76,.4],[14.5,76,.4],[15.5,81,.45],[30,71,.4],[30.5,74,.4],[31,76,.8],
  [32,72,.9],[33,69,.4],[33.5,72,.9],[35,77,.9],[36,74,.9],[37,71,.4],[37.5,74,.9],[39,79,.9],[40,76,1.4],[41.5,72,.4],[42,79,1.9],[44,80,.4],[44.5,80,.4],[45.5,76,.4],[46,80,1.6],
  [48,81,.9],[49.5,76,.4],[50,72,1.4],[52,74,.9],[53.5,77,.4],[54,81,1.4],[56,80,.4],[56.5,76,.4],[57.5,80,.4],[58,83,1.6],[60,81,.4],[60.5,81,.4],[61.5,84,.4],[62,81,1.2]]
 for(const [j,n,l] of vientos)for(const [d,v] of [[0,.075],[-12,.05],[-5,.028]])q.voz(j*P,n+d,l*P,v,'sawtooth',{corte:2600,ataque:.018,cae:.8})
}
function cumbia(q,P){
 const rueda=[LA,LA,RE,LA,MI,MI,LA,LA]
 for(let k=0;k<8;k++){
  const t=k*4,[bajo,quinta,voces]=rueda[k],en=(j,f)=>f((t+j)*P)
  for(let j=0;j<4;j++){
   // Guacharaca: larga y dos cortas. Llamador al contratiempo, tambora en el pulso.
   en(j,b=>q.soplo(b,.15,.17,4300,.9));en(j+.5,b=>q.soplo(b,.05,.13,5200,.9));en(j+.75,b=>q.soplo(b,.05,.1,5200,.9))
   en(j+.5,b=>q.parche(b,300,240,.12,.3,.09));en(j,b=>q.parche(b,j%2?92:78,48,.26,j%2?.4:.62))
   if(j%2)for(const s of [.25,.75])en(j+s,b=>q.parche(b,240,190,.13,.2,.03))
  }
  for(const [j,n] of [[0,bajo],[1,quinta],[1.5,bajo+(bajo<40?12:0)],[2,bajo],[3,quinta],[3.5,quinta]])en(j,b=>q.voz(b,n,.46*P,.52,'triangle',{corte:800}))
  for(const j of [.5,1.5,2.5,3.5])for(const n of voces)en(j,b=>q.voz(b,n+12,.22*P,.05,'square',{corte:2200}))
 }
 // Melodía de gaita y acordeón
 const linea=[[0,76,.5],[.5,76,.25],[.75,74,.25],[1,72,.5],[1.5,74,.5],[2,76,1.4],[4,69,.5],[4.5,72,.5],[5,76,.5],[5.5,74,.5],[6,72,1.4],[8,77,.5],[8.5,77,.25],[8.75,76,.25],[9,74,.5],[9.5,76,.5],[10,77,1.3],[12,76,.5],[12.5,74,.5],[13,72,.5],[13.5,71,.5],[14,69,1.4],
  [16,71,.5],[16.5,71,.25],[16.75,72,.25],[17,74,.5],[17.5,76,.5],[18,80,1.3],[20,76,.5],[20.5,74,.5],[21,71,.5],[21.5,74,.5],[22,76,1.4],[24,81,.5],[24.5,79,.5],[25,76,.5],[25.5,74,.5],[26,76,.5],[26.5,72,.5],[27,74,.5],[27.5,71,.5],[28,69,1.8],[30.5,64,.25],[30.75,69,.25],[31,72,.5],[31.5,74,.45]]
 for(const [j,n,l] of linea){q.voz(j*P,n,l*P,.12,'sawtooth',{corte:2400,ataque:.02,cae:.75});q.voz(j*P,n+12,l*P,.035,'square',{corte:3200,ataque:.02,cae:.7})}
}
export function grabar(id){
 if(!cintas.has(id)){
  const {ppm,pulsos}=CANCIONES[id],P=60/ppm
  const carga=(async()=>{
   const c=new OfflineAudioContext(1,Math.round(pulsos*P*HZ),HZ)
   ;(id==='cumbia'?cumbia:salsa)(taller(c),P)
   return c.startRendering()
  })().catch(e=>{cintas.delete(id);throw e})
  cintas.set(id,carga)
 }
 return cintas.get(id)
}
// Tocadiscos: lleva el pulso con el reloj del audio, para que los pies y las
// flechas caigan con la música. Sin sonido sigue contando con el del juego.
export function tocadiscos(contexto){
 // Un audio que el navegador aún no deja sonar tiene el reloj quieto: cuenta como silencio.
 const audible=()=>{const c=contexto?.();return c?.state==='running'?c:null}
 let id='salsa',f=null,vol=null,de=null,cero=0,libre=0,encendido=false,pidiendo=false
 function soltar(){
  if(!f)return
  const t=de.currentTime,q=f,v=vol
  v.gain.setTargetAtTime(0,t,.08);q.stop(t+.5);q.onended=()=>v.disconnect()
  f=null
 }
 return {
  get id(){return id},get cancion(){return CANCIONES[id]},
  poner(nueva){if(nueva===id&&encendido)return;soltar();id=nueva;libre=0;encendido=true},
  parar(){soltar();encendido=false},
  get pulso(){
   if(f)return Math.max(0,(de.currentTime-cero-(de.outputLatency||0)))*CANCIONES[id].ppm/60
   return libre
  },
  actualizar(dt){
   if(!encendido)return
   libre=f?this.pulso:libre+dt*CANCIONES[id].ppm/60
   const c=audible()
   if(f&&!c){soltar();return}
   if(f||!c||pidiendo)return
   pidiendo=true
   const pedida=id
   grabar(pedida).then(cinta=>{
    const c=audible()
    if(!encendido||id!==pedida||!c)return
    f=c.createBufferSource();vol=c.createGain();de=c
    f.buffer=cinta;f.loop=true;vol.gain.value=0;vol.gain.setTargetAtTime(.62,c.currentTime,.12)
    f.connect(vol).connect(c.destination)
    // Entra donde iba la cuenta: los bailarines no saltan.
    const P=60/CANCIONES[id].ppm,va=libre*P,t=c.currentTime+.03
    f.start(t,va%cinta.duration);cero=t-va
   }).catch(e=>console.warn('Música de la salsoteca',e)).finally(()=>{pidiendo=false})
  }
 }
}
