// Lo que suena cuando alguien se sube a cantar. Tres tonadas compuestas aquí (bolero, vallenato y rap) y grabadas en
// el momento con osciladores: no descarga nada ni toma obras de nadie. Con `afina` en false la misma tonada sale
// destemplada y a destiempo, para que quien maneja decida de oído si vale la pena.
const HZ=22050,f0=n=>440*2**((n-69)/12)
// pulso: segundos por negra. acordes: bajo y voces, uno por compás. canto: [negra, nota, duración], en ocho compases.
const TONADAS={
 bolero:{pulso:.62,rasgueo:[0,1,1.5,2,3,3.5],acordes:[[45,[57,60,64]],[45,[57,60,64]],[50,[57,62,65]],[50,[57,62,65]],[52,[56,59,64]],[52,[56,62,64]],[45,[57,60,64]],[45,[57,60,64]]],
  canto:[[1,69,1],[2,72,.5],[2.5,71,.5],[3,69,1.6],[5,64,.5],[5.5,69,1],[6.5,72,1.3],[9,74,1],[10,77,.5],[10.5,76,.5],[11,74,1.7],[13,72,.5],[13.5,74,2],[17,76,1],[18,74,.5],[18.5,72,.5],[19,71,1.6],[21,74,.5],[21.5,72,.5],[22,71,1.6],[25,72,.5],[25.5,71,.5],[26,69,3.4]]},
 vallenato:{pulso:.44,rasgueo:[0,.75,1.5,2,2.75,3.5],acordes:[[43,[59,62,67]],[43,[59,62,67]],[50,[57,62,66]],[50,[57,62,66]],[48,[60,64,67]],[50,[57,62,66]],[43,[59,62,67]],[43,[59,62,67]]],
  canto:[[.5,67,.5],[1,71,.5],[1.5,74,1],[2.5,72,.5],[3,71,.8],[4.5,69,.5],[5,71,.5],[5.5,67,1.4],[8.5,69,.5],[9,72,.5],[9.5,74,1],[10.5,72,.5],[11,69,.8],[12.5,66,.5],[13,69,1.8],[16.5,72,.5],[17,76,.5],[17.5,74,1],[18.5,72,.5],[19,71,.8],[20.5,69,.5],[21,66,.5],[21.5,69,1],[24.5,71,.5],[25,69,.5],[25.5,67,3]]},
 rap:{pulso:.64,ritmo:true,acordes:[[38,[62,65,69]],[38,[62,65,69]],[34,[58,62,65]],[36,[60,64,67]],[38,[62,65,69]],[38,[62,65,69]],[34,[58,62,65]],[33,[57,61,64]]],canto:null}
}
export const GENEROS=Object.keys(TONADAS)
const cintas=new Map()
async function grabar(genero,afina){
 const {pulso,acordes,canto,rasgueo,ritmo}=TONADAS[genero],largo=acordes.length*4*pulso
 const c=new OfflineAudioContext(1,Math.ceil(largo*HZ),HZ),sale=c.createGain()
 sale.gain.value=.5;sale.connect(c.destination)
 let s=11;const azar=()=>(s=s*16807%2147483647)/2147483647
 const ruido=c.createBuffer(1,HZ/5,HZ),datos=ruido.getChannelData(0)
 for(let i=0;i<datos.length;i++)datos[i]=azar()*2-1
 // Guitarra: pulsación con el brillo que se apaga primero.
 const cuerda=(t,n,nivel,dura=.9)=>{
  const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),hz=f0(n)*(afina?1:1+(azar()-.5)*.018)
  o.type='sawtooth';o.frequency.value=hz;f.type='lowpass';f.frequency.setValueAtTime(hz*7,t);f.frequency.exponentialRampToValueAtTime(hz*1.4,t+.3)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+dura)
  o.connect(f).connect(g).connect(sale);o.start(t);o.stop(t+dura+.02)
 }
 const golpe=(t,hz,q,nivel,dura)=>{
  const o=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain()
  o.buffer=ruido;f.type='bandpass';f.frequency.value=hz;f.Q.value=q;g.gain.setValueAtTime(nivel,t);g.gain.exponentialRampToValueAtTime(.001,t+dura)
  o.connect(f).connect(g).connect(sale);o.start(t,0,dura)
 }
 // Voz: una sierra con vibrato por los formantes de «a», «o» y «e».
 const VOCALES=[[[760,1],[1180,.5],[2600,.18]],[[480,1],[860,.5],[2500,.12]],[[520,1],[1800,.4],[2550,.2]]]
 const voz=(t,n,dura,nivel,k)=>{
  const hz=f0(n)*(afina?1:2**((azar()-.42)*2.1/12)),o=c.createOscillator(),v=c.createOscillator(),pv=c.createGain(),g=c.createGain()
  o.type='sawtooth';o.frequency.setValueAtTime(hz*.965,t);o.frequency.linearRampToValueAtTime(hz,t+.07)
  v.frequency.value=5.4;pv.gain.setValueAtTime(0,t);pv.gain.linearRampToValueAtTime(hz*(afina?.011:.028),t+Math.min(.4,dura));v.connect(pv).connect(o.frequency)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+.045);g.gain.setValueAtTime(nivel,t+dura*.75);g.gain.linearRampToValueAtTime(0,t+dura)
  for(const [hzF,peso] of VOCALES[k%3]){const f=c.createBiquadFilter(),p=c.createGain();f.type='bandpass';f.frequency.value=hzF;f.Q.value=7;p.gain.value=peso;o.connect(f).connect(p).connect(g)}
  g.connect(sale);o.start(t);v.start(t);o.stop(t+dura+.02);v.stop(t+dura+.02)
 }
 const corre=()=>afina?0:azar()*.11
 for(const [i,[bajo,voces]] of acordes.entries()){
  await new Promise(r=>setTimeout(r)) // un compás por turno, para no trabar un cuadro
  const t=i*4*pulso
  if(ritmo){
   // Beatbox: bombo, caja y platillo de boca.
   for(const k of [0,1.75,2.5]){const o=c.createOscillator(),g=c.createGain(),b=t+k*pulso+corre();o.frequency.setValueAtTime(140,b);o.frequency.exponentialRampToValueAtTime(46,b+.13);g.gain.setValueAtTime(.8,b);g.gain.exponentialRampToValueAtTime(.001,b+.26);o.connect(g).connect(sale);o.start(b);o.stop(b+.28)}
   for(const k of [1,3])golpe(t+k*pulso+corre(),1500,.8,.55,.15)
   for(let k=0;k<8;k++)golpe(t+k*pulso/2,6200,1.2,.13,.05)
   cuerda(t,bajo,.3,1.6);for(const n of voces)cuerda(t+pulso*2,n,.06,1.1)
   // Rapeo: sílabas en semicorcheas sobre una nota grave.
   for(let k=0;k<15;k++){if(k%8===7||azar()<.16)continue;voz(t+k*pulso/4+corre(),48+[0,2,3,0,-2][Math.floor(azar()*5)],pulso*.23,.62,Math.floor(azar()*3))}
  }else{
   cuerda(t,bajo,.42,1.3);cuerda(t+2*pulso,bajo+7,.3,1.1)
   for(const [j,k] of rasgueo.entries())for(const [m,n] of voces.entries())cuerda(t+k*pulso+m*.014+corre(),n,j%2?.085:.12,.6)
   if(genero==='vallenato')for(let k=0;k<8;k++)golpe(t+k*pulso/2,3800,.7,k%2?.16:.09,.07) // guacharaca
  }
 }
 if(canto)for(const [i,[k,n,d]] of canto.entries())voz(k*pulso+corre()*1.6,n-(genero==='bolero'?12:5),d*pulso*.96,.62,i)
 return c.startRendering()
}
function cinta(genero,afina){
 const clave=genero+afina
 if(!cintas.has(clave))cintas.set(clave,grabar(genero,afina).catch(()=>null))
 return cintas.get(clave)
}
// Mientras la persona se sube al bus se va grabando lo que va a cantar.
export const ensayar=(salida,genero,afina)=>{if(salida)cinta(genero,afina)}
// {parar()}. `salida` es {c,destino} de sonidos.js, o null si el sonido está apagado.
export function cantar(salida,genero,afina,nivel=.9){
 let f=null,g=null,fin=false
 if(salida){
  cinta(genero,afina).then(b=>{
   if(fin||!b)return
   const t=salida.c.currentTime
   f=salida.c.createBufferSource();g=salida.c.createGain();f.buffer=b;f.loop=true
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+.5)
   f.connect(g).connect(salida.destino);f.start(t)
  })
 }
 return {parar(){
  if(fin)return
  fin=true
  if(f){const t=salida.c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.25);f.stop(t+1.4)}
 }}
}
// Aplausos del bus: muchas palmas cortas que arrancan juntas y se van apagando.
export function aplaudir(salida,nivel=.3){
 if(!salida)return
 const {c,destino}=salida,largo=2.6,b=c.createBuffer(1,c.sampleRate*largo,c.sampleRate),d=b.getChannelData(0)
 for(let k=0;k<150;k++){
  const t=Math.random()**1.4*(largo-.1),i0=Math.floor(t*c.sampleRate),n=Math.floor(c.sampleRate*.012),g=.3*(1-t/largo)
  for(let i=0;i<n*3&&i0+i<d.length;i++)d[i0+i]+=(Math.random()*2-1)*g*Math.exp(-i/n)
 }
 const f=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain()
 f.buffer=b;q.type='bandpass';q.frequency.value=1500;q.Q.value=.6;g.gain.value=nivel*2
 f.connect(q).connect(g).connect(destino);f.start()
}
