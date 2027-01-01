// Música de las discotecas (discotecas.js), compuesta aquí: electrónica, salsa y reguetón, dos temas de cada una.
// Se sintetiza una sola vez por tema, fuera del hilo del juego, y queda en bucle. No descarga nada ni toma obras de nadie.
const TASA=24000,hz=n=>440*2**((n-69)/12)
// pulso: negras por minuto. Los acordes van en notas MIDI, uno por compás.
export const RITMOS={
 electronica:{pulso:124,compases:16,temas:[
  {bajo:[33,33,29,31],acordes:[[57,60,64],[57,60,64],[53,57,60],[55,59,62]],voz:[76,0,72,0,76,79,0,74]},
  {bajo:[38,34,36,33],acordes:[[62,65,69],[58,62,65],[60,64,67],[57,60,64]],voz:[74,77,0,81,0,79,77,0]}]},
 salsa:{pulso:184,compases:16,temas:[
  {bajo:[45,50,43,48],acordes:[[57,60,64],[62,65,69],[55,59,65],[60,64,67]],voz:[76,0,74,72,0,69,72,0]},
  {bajo:[50,43,48,45],acordes:[[62,65,69],[55,59,65],[60,64,67],[57,61,67]],voz:[81,79,0,77,0,76,0,74]}]},
 regueton:{pulso:94,compases:16,temas:[
  {bajo:[33,29,36,31],acordes:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],voz:[69,0,72,71,0,69,67,0]},
  {bajo:[35,31,38,33],acordes:[[59,62,66],[55,59,62],[62,66,69],[57,61,64]],voz:[74,0,0,71,73,0,71,0]}]}
}
export const duracion=g=>RITMOS[g].compases*240/RITMOS[g].pulso

// Cada golpe de un compás de 16 semicorcheas: [instrumento, paso, nivel]. Las congas y el cencerro de la salsa van sobre la clave 2-3.
const PATRON={
 electronica:[...[0,4,8,12].map(p=>['bombo',p,.9]),...[4,12].map(p=>['palma',p,.3]),...[2,6,10,14].map(p=>['plato',p,.17]),...[1,3,5,7,9,11,13,15].map(p=>['maraca',p,.05])],
 salsa:[...[0,4,8,12].map(p=>['maraca',p,.1]),...[2,6,10,14].map(p=>['maraca',p,.06]),...[0,4,8,12].map(p=>['cencerro',p,.07]),['conga',4,.3],['tumba',12,.34],['tumba',14,.34],['conga',8,.16]],
 regueton:[...[0,4,8,12].map(p=>['bombo',p,.85]),...[3,6,11,14].map(p=>['caja',p,.36]),...[0,2,4,6,8,10,12,14].map(p=>['plato',p,.06])]
}
const CLAVE=[[4,8],[0,6,12]]

export async function grabar(genero,tema=0){
 const r=RITMOS[genero],q=r.temas[tema%r.temas.length],paso=15/r.pulso,largo=duracion(genero)
 // Una vuelta de más: la cola del final se suma al comienzo y el bucle no se corta.
 const cola=.6,c=new OfflineAudioContext(1,Math.ceil((largo+cola)*TASA),TASA),sale=c.createGain();sale.gain.value=.5;sale.connect(c.destination)
 const ruido=c.createBuffer(1,TASA*.25|0,TASA),datos=ruido.getChannelData(0);let s=7
 for(let i=0;i<datos.length;i++){s=s*16807%2147483647;datos[i]=s/1073741824-1}
 const sobre=(t,nivel,cae,sube=.004)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(nivel,t+sube);g.gain.exponentialRampToValueAtTime(.001,t+cae);return g}
 const tono=(t,f,cae,nivel,tipo='sine',f1=0,corte=0)=>{
  const o=c.createOscillator(),g=sobre(t,nivel,cae);o.type=tipo;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+cae*.6)
  let u=o;if(corte){u=c.createBiquadFilter();u.type='lowpass';u.frequency.setValueAtTime(corte,t);u.frequency.exponentialRampToValueAtTime(corte*.35,t+cae);o.connect(u)}
  u.connect(g).connect(sale);o.start(t);o.stop(t+cae+.02)
 }
 const soplo=(t,hz,cae,nivel,tipo='highpass')=>{const f=c.createBufferSource(),b=c.createBiquadFilter(),g=sobre(t,nivel,cae,.002);f.buffer=ruido;b.type=tipo;b.frequency.value=hz;f.connect(b).connect(g).connect(sale);f.start(t);f.stop(t+Math.min(.24,cae+.02))}
 const golpe={
  bombo:(t,n)=>tono(t,150,.26,n,'sine',42),plato:(t,n)=>soplo(t,7000,.07,n),maraca:(t,n)=>soplo(t,5200,.04,n),
  palma:(t,n)=>{soplo(t,1500,.14,n,'bandpass');soplo(t+.012,1500,.12,n*.8,'bandpass')},
  caja:(t,n)=>{soplo(t,1900,.11,n,'bandpass');tono(t,230,.08,n*.6,'triangle',150)},
  conga:(t,n)=>tono(t,330,.13,n,'sine',290),tumba:(t,n)=>tono(t,215,.2,n,'sine',185),
  cencerro:(t,n)=>{tono(t,562,.09,n,'square',0,2600);tono(t,845,.07,n*.7,'square',0,2600)},clave:(t,n)=>tono(t,2450,.045,n)
 }
 for(let k=0;k<r.compases;k++){
  const t=k*16*paso,a=q.acordes[k%4],b=q.bajo[k%4],fin=k%4===3,alta=k>=r.compases/2
  for(const [cual,p,n] of PATRON[genero])golpe[cual](t+p*paso,n)
  if(genero==='electronica'){
   for(const p of [2,3,6,7,10,11,14])tono(t+p*paso,hz(b+(p%4===3?12:0)),.17,.3,'sawtooth',0,700)
   for(const p of [0,3,6,10,13])for(const n of a)tono(t+p*paso,hz(n+12),.22,.055,'sawtooth',0,alta?3400:1700)
   if(alta)q.voz.forEach((n,i)=>n&&tono(t+i*2*paso,hz(n),.3,.085,'triangle'))
  }else if(genero==='salsa'){
   for(const p of CLAVE[k%2])golpe.clave(t+p*paso,.16)
   // Tumbao: el bajo anticipa el acorde que viene en el cuarto tiempo.
   const sigue=q.bajo[(k+1)%4]
   tono(t+6*paso,hz(b+7),.3,.42,'triangle',0,900);tono(t+12*paso,hz(sigue),.4,.46,'triangle',0,900)
   // Montuno de piano en octavas, a contratiempo.
   for(const [p,i] of k%2?[[0,0],[2,1],[6,2],[8,1],[10,0],[14,2]]:[[2,0],[4,1],[6,2],[10,1],[14,0]])for(const o of [0,12])tono(t+p*paso,hz(a[i]+o),.24,.13,'triangle')
   if(alta)q.voz.forEach((n,i)=>n&&[0,-3.9].forEach(d=>tono(t+i*2*paso,hz(n+d-.1*(d<0)),.2,.05,'sawtooth',0,2600)))
  }else{
   for(const p of [0,3,6,8,11,14])tono(t+p*paso,hz(b+(p===14&&fin?7:0)),.3,.44,'triangle',0,500)
   for(const p of [0,6,12])for(const n of a)tono(t+p*paso,hz(n+12),.3,.06,'square',0,1500)
   if(k%2||alta)q.voz.forEach((n,i)=>n&&tono(t+i*2*paso,hz(n+12),.26,.1,'sine'))
  }
 }
 const b=await c.startRendering(),x=b.getChannelData(0),m=Math.round(largo*TASA),y=new Float32Array(m);let suma=0
 for(let i=0;i<m;i++){y[i]=x[i]+(i+m<x.length?x[i+m]:0);suma+=y[i]*y[i]}
 // Los tres géneros salen con la misma fuerza; los golpes se redondean en vez de recortarse.
 const k=.17/Math.sqrt(suma/m||1);for(let i=0;i<m;i++)y[i]=Math.tanh(k*y[i])
 return {muestras:y,tasa:TASA}
}

// Un solo parlante para la discoteca más cercana: desde la calle suena lejos y apagada; adentro, completa.
export function parlante(contexto){
 const cintas=new Map(),pedidas=new Set()
 let f=null,g,filtro,suena='',inicio=0,ac=null
 function callar(t){if(!f)return;g.gain.setTargetAtTime(0,t,.12);f.stop(t+.7);f=null;suena=''}
 return {
  // nivel de 0 a 1; dentro: sin pared de por medio.
  actualizar(genero,tema,nivel,dentro){
   const c=contexto();if(!c){return}
   if(ac!==c){ac=c;f=null;suena=''}
   const t=c.currentTime,clave=genero+tema
   if(nivel<.004){callar(t);return}
   if(suena!==clave){
    const cinta=cintas.get(clave)
    if(!cinta){
     if(!pedidas.has(clave)){pedidas.add(clave);grabar(genero,tema).then(q=>{const b=new AudioBuffer({length:q.muestras.length,sampleRate:q.tasa,numberOfChannels:1});b.copyToChannel(q.muestras,0);cintas.set(clave,b)}).catch(()=>pedidas.delete(clave))}
     return
    }
    callar(t)
    f=c.createBufferSource();g=c.createGain();filtro=c.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=dentro?11000:320
    f.buffer=cinta;f.loop=true;g.gain.value=0;const sale=g;f.connect(filtro).connect(g).connect(c.destination);f.onended=()=>sale.disconnect()
    f.start(t+.02);inicio=t+.02;suena=clave
   }
   g.gain.setTargetAtTime(nivel,t,.25);filtro.frequency.setTargetAtTime(dentro?11000:320,t,.2)
  },
  // Negras transcurridas del tema que suena; null si no suena nada.
  pulso:genero=>f&&suena.startsWith(genero)?Math.max(0,ac.currentTime-inicio)*RITMOS[genero].pulso/60:null,
  get suena(){return suena}
 }
}
