// Avisos a bordo del metro: timbre de dos tonos y «Próxima parada: …» con la misma voz de TransMilenio (Dipemo, ElevenLabs).
// Las estaciones que ya tienen grabación en calle/tm se reutilizan; las demás se graban con
// source/metro/grabar_avisos_metro.py en calle/metro/m<n>.mp3 y, mientras falten, solo suena el timbre y se lee en la barra.
import {cortesTM} from './avisosTM.js'
import {grabadasMetro} from './avisosMetro.js'
// Estación (0 Gibraltar … 15 Calle 72) → grabación de TransMilenio con el mismo nombre.
const DE_TM={1:5000,5:4102,6:4104,7:12000,8:7009,9:7113,11:14003,15:9122}
// Grabadas para el metro (calle/metro/m<n>.mp3): las anota el guion en avisosMetro.js.
export const GRABADAS_METRO=new Set(grabadasMetro)
export const pistaEstacion=i=>DE_TM[i]?['tm/e'+DE_TM[i]]:GRABADAS_METRO.has(i)?['metro/m'+i]:null
export function sonidosMetro({ac,mezcla}){
 const pistas=new Map()
 let voz=null,visto=0,pitosVistos=0,festejosVistos=-1
 function pista(n){
  if(pistas.has(n))return pistas.get(n)
  const b=fetch(new URL('./calle/'+n+'.mp3',import.meta.url),{priority:'low'})
   .then(r=>{if(!r.ok)throw Error('Aviso '+n+' '+r.status);return r.arrayBuffer()})
   .then(d=>ac.decodeAudioData(d)).catch(e=>{pistas.delete(n);console.warn(e);return null})
  pistas.set(n,b)
  if(pistas.size>8)pistas.delete(pistas.keys().next().value)
  return b
 }
 // Timbre: dos notas suaves, como el de los trenes antes de un aviso.
 function timbre(t){
  const g=ac.createGain();g.connect(mezcla);g.gain.value=0
  for(const [k,f] of [[0,784],[1,587]]){
   const o=ac.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);o.start(t+k*.42);o.stop(t+k*.42+.5)
  }
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.03);g.gain.setTargetAtTime(.0001,t+.3,.15)
  g.gain.setValueAtTime(.0001,t+.42);g.gain.linearRampToValueAtTime(.14,t+.45);g.gain.setTargetAtTime(.0001,t+.75,.18)
  return t+1.05
 }
  // Pito del tren: bocina eléctrica de dos tonos (tercera menor), como la de los metros; más corta si se toca seguido.
 function pito(t){
  const g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2400;f.Q.value=.7
  g.connect(mezcla);f.connect(g);g.gain.value=0
  for(const hz of [370,440]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=hz;o.connect(f);o.start(t);o.stop(t+1.05)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.05);g.gain.setValueAtTime(.13,t+.85);g.gain.linearRampToValueAtTime(0,t+1.02)
 }
 // Felicitación al terminar la obra: arpegio mayor ascendente y un acorde final con destellos.
 function festejo(t){
  const g=ac.createGain();g.connect(mezcla);g.gain.value=.0001
  const notas=[523.25,659.25,783.99,1046.5]
  notas.forEach((hz,k)=>{const o=ac.createOscillator(),e=ac.createGain();o.type='triangle';o.frequency.value=hz;o.connect(e);e.connect(g)
   const t0=t+k*.13;e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(1,t0+.02);e.gain.setTargetAtTime(k===3?.6:.25,t0+.05,.12)
   e.gain.setTargetAtTime(.0001,t+1.25,.25);o.start(t0);o.stop(t+2.4)})
  for(const hz of [1568,2093,2637]){const o=ac.createOscillator(),e=ac.createGain(),t0=t+.55+Math.random()*.4;o.type='sine';o.frequency.value=hz;o.connect(e);e.connect(g)
   e.gain.setValueAtTime(0,t0);e.gain.linearRampToValueAtTime(.35,t0+.01);e.gain.setTargetAtTime(.0001,t0+.03,.09);o.start(t0);o.stop(t0+.6)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.03);g.gain.setValueAtTime(.2,t+1.2);g.gain.setTargetAtTime(.0001,t+1.3,.3)
 }
 function callar(){
  if(!voz)return
  for(const f of voz.fuentes)try{f.stop()}catch{}
  voz.vol?.disconnect();voz=null
 }
 async function decir(aviso){
  callar()
  const v=voz={fuentes:[],aviso}
  let t=timbre(ac.currentTime+.05)
  const lista=aviso.tipo==='estacion'?null:pistaEstacion(aviso.i)
  if(!lista)return
  const datos=await pista(lista[0])
  if(voz!==v||!datos)return
  t=Math.max(t,ac.currentTime+.05)
  v.vol=ac.createGain();v.vol.gain.value=.5;v.vol.connect(mezcla)
  const f=ac.createBufferSource();f.buffer=datos;f.connect(v.vol);f.start(t);v.fuentes.push(f)
 }
 return {
  // `metro`: lo que expone metroMarcha.js. Solo suena a bordo.
  actualizar(t,p,metro){
   // Al montarse el módulo no suena lo que ya pasó antes.
   if(metro&&festejosVistos<0){festejosVistos=metro.festejos;pitosVistos=metro.pitos}
   if(metro&&metro.festejos>festejosVistos){festejosVistos=metro.festejos;festejo(ac.currentTime+.05)}
   if(metro&&metro.pitos>pitosVistos){pitosVistos=metro.pitos;pito(ac.currentTime+.02)}
   if(!metro?.abordo){if(voz)callar();visto=metro?.avisos.at(-1)?.cuando??visto;return}
   const a=metro.avisos.at(-1)
   if(a&&a.cuando>visto){visto=a.cuando;void decir(a)}
  },
  callar,
  get hablando(){return !!voz}
 }
}
export {cortesTM}
