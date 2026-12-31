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
 let voz=null,visto=0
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
   if(!metro?.abordo){if(voz)callar();visto=metro?.avisos.at(-1)?.cuando??visto;return}
   const a=metro.avisos.at(-1)
   if(a&&a.cuando>visto){visto=a.cuando;void decir(a)}
  },
  callar,
  get hablando(){return !!voz}
 }
}
export {cortesTM}
