// Música de bar que se oye desde la calle: ocho compases compuestos aquí (bombo, bajo, piano y maracas a 96 por
// minuto), pasados por un filtro grave como si vinieran de adentro. No descarga nada ni toma obras de nadie.
const PULSO=60/96,LARGO=32*PULSO
let cinta=null
async function grabar(){
 const c=new OfflineAudioContext(1,Math.ceil(LARGO*16000),16000),sale=c.createGain();sale.gain.value=.5;sale.connect(c.destination)
 const nota=(t,f,largo,nivel,tipo)=>{const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+largo);o.connect(g).connect(sale);o.start(t);o.stop(t+largo+.02)}
 const ruido=c.createBuffer(1,1600,16000),datos=ruido.getChannelData(0);let s=7;for(let i=0;i<1600;i++){s=s*16807%2147483647;datos[i]=(s/1073741824-1)*(1-i/1600)**5}
 const maraca=(t,n)=>{const f=c.createBufferSource(),g=c.createGain();f.buffer=ruido;g.gain.value=n;f.connect(g).connect(sale);f.start(t)}
 // La menor, Fa, Do, Sol: dos compases por acorde.
 const acordes=[[55,[220,261.6,329.6]],[43.65,[174.6,220,261.6]],[65.4,[196,261.6,329.6]],[49,[196,246.9,293.7]]]
 for(let k=0;k<8;k++){
  const t=k*4*PULSO,[bajo,voces]=acordes[k>>1]
  for(let j=0;j<4;j++){
   const b=t+j*PULSO,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,b);o.frequency.exponentialRampToValueAtTime(44,b+.12);g.gain.setValueAtTime(.8,b);g.gain.exponentialRampToValueAtTime(.001,b+.24);o.connect(g).connect(sale);o.start(b);o.stop(b+.26)
   maraca(b+PULSO/2,.16);maraca(b+PULSO*.75,.09)
  }
  for(const j of [0,.75,1.5,2.5,3.25])nota(t+j*PULSO,bajo*(j===2.5?1.5:1),.34,.5,'triangle')
  for(const j of [.5,1.25,2,3,3.5])for(const f of voces)nota(t+j*PULSO,f*2,.26,.09,'triangle')
 }
 return c.startRendering()
}
export function musicaT(ac,mezcla){
 let f=null,g,s,pidiendo=false
 return (t,nivel,pan)=>{
  if(nivel<.004){if(f){g.gain.setTargetAtTime(0,t,.2);f.stop(t+1.2);f=null}return}
  if(!f){
   if(!cinta){if(!pidiendo){pidiendo=true;grabar().then(b=>{cinta=b}).catch(()=>{})}return}
   const filtro=ac.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=780
   f=ac.createBufferSource();g=ac.createGain();s=ac.createStereoPanner();f.buffer=cinta;f.loop=true;g.gain.value=0
   f.connect(filtro).connect(g).connect(s).connect(mezcla);f.start(t,(t%LARGO))
   const pasa=s;f.onended=()=>pasa.disconnect()
  }
  g.gain.setTargetAtTime(nivel,t,.4);s.pan.setTargetAtTime(pan,t,.3)
 }
}
