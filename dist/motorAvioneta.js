// Motor de cuatro cilindros y viento, sintetizados: no descarga ningún archivo.
import {canal} from './volumen.js'
export function motorAvioneta(ac){
 const n=ac.sampleRate,vueltas=8,b=ac.createBuffer(1,n,n),d=b.getChannelData(0)
 // Un segundo con ocho ciclos de cuatro explosiones, ninguna igual a la otra.
 let s=7;const azar=()=>(s=(s*16807)%2147483647)/2147483647
 const golpes=Array.from({length:vueltas*4},(_,i)=>[.82+.18*azar()+(i%4===2?.13:0),(azar()-.5)*.0016])
 for(let i=0;i<n;i++){
  const t=i/n;let v=0
  for(let k=0;k<golpes.length;k++){
   let u=t-k/golpes.length-golpes[k][1];if(u<0)u+=1
   if(u>.11)continue
   v+=golpes[k][0]*(Math.sin(2*Math.PI*62*u)*Math.exp(-u*42)+.55*Math.sin(2*Math.PI*143*u+.6)*Math.exp(-u*75)+.22*Math.sin(2*Math.PI*391*u)*Math.exp(-u*130))
  }
  d[i]=.42*v
 }
 const rb=ac.createBuffer(1,2*n,n),r=rb.getChannelData(0);let a=0
 for(let i=0;i<r.length;i++){a=.86*a+.14*(azar()*2-1);r[i]=2.2*a}
 const fuente=(buf)=>{const f=ac.createBufferSource();f.buffer=buf;f.loop=true;return f}
 const motor=fuente(b),viento=fuente(rb),fm=ac.createBiquadFilter(),fv=ac.createBiquadFilter(),gm=ac.createGain(),gv=ac.createGain()
 fm.type='lowpass';fv.type='bandpass';fv.Q.value=.6;gm.gain.value=gv.gain.value=0
 motor.connect(fm).connect(gm).connect(canal(ac,'efectos'));viento.connect(fv).connect(gv).connect(canal(ac,'efectos'))
 motor.start();viento.start()
 // rpm del motor, gas de 0 a 1, velocidad en m/s y si se oye desde la cabina.
 return (rpm,gas,v,dentro)=>{
  const t=ac.currentTime,k=.09
  // 32 explosiones por segundo de archivo; un cuatro cilindros da rpm/30.
  motor.playbackRate.setTargetAtTime(Math.max(.05,rpm/30/32),t,k)
  fm.frequency.setTargetAtTime(dentro?520+500*gas:900+2300*gas,t,k)
  gm.gain.setTargetAtTime(rpm<150?0:(dentro?.34:.24)*(.45+.55*gas),t,k)
  fv.frequency.setTargetAtTime(280+13*v,t,k);gv.gain.setTargetAtTime(Math.min(.16,v*v*.000042)*(dentro?.8:1),t,k)
 }
}
