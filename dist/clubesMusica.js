// Música de Video Club (techno) y de O.D.E.M. (house). Todo se compone y se sintetiza aquí, al acercarse: ocho compases de
// cada una en un solo canal, que quedan en memoria y se repiten. No descarga nada ni toma obras de nadie.
const HZ=22050,{max,ceil,hypot,tanh}=Math
// Una mesa pequeña: notas, golpes y ruido sobre un contexto que graba más rápido que el reloj.
function mesa(c){
 const sale=c.createGain(),eco=c.createDelay(1),vuelta=c.createGain(),aire=c.createBiquadFilter()
 sale.connect(c.destination);aire.type='bandpass';aire.frequency.value=1500;aire.Q.value=.5;vuelta.gain.value=.46
 eco.connect(aire).connect(vuelta).connect(eco);vuelta.connect(sale)
 const ruido=c.createBuffer(1,HZ,HZ),r=ruido.getChannelData(0);let s=11;for(let i=0;i<HZ;i++){s=s*16807%2147483647;r[i]=s/1073741824-1}
 const env=(t,n,largo,ataque=.003)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(n,t+ataque);g.gain.exponentialRampToValueAtTime(.0008,t+largo);return g}
 return {eco,
  bombo(t,n,alto,bajo,largo){const o=c.createOscillator(),g=env(t,n,largo,.002);o.frequency.setValueAtTime(alto,t);o.frequency.exponentialRampToValueAtTime(bajo,t+.075);o.connect(g).connect(sale);o.start(t);o.stop(t+largo+.02)},
  nota(t,f,largo,n,tipo,corte,q=1,cae=corte,al=null){
   const o=c.createOscillator(),g=env(t,n,largo),b=c.createBiquadFilter();o.type=tipo;o.frequency.value=f;b.type='lowpass';b.Q.value=q
   b.frequency.setValueAtTime(corte,t);b.frequency.exponentialRampToValueAtTime(cae,t+largo);o.connect(b).connect(g).connect(sale);if(al){const e=c.createGain();e.gain.value=al;g.connect(e).connect(eco)}
   o.start(t);o.stop(t+largo+.02)},
  soplo(t,hz,largo,n,tipo='highpass',q=.7,al=0){const f=c.createBufferSource(),b=c.createBiquadFilter(),g=env(t,n,largo,.001);f.buffer=ruido;b.type=tipo;b.frequency.value=hz;b.Q.value=q;f.connect(b).connect(g).connect(sale);if(al){const e=c.createGain();e.gain.value=al;g.connect(e).connect(eco)}f.start(t,(t*.37)%.5);f.stop(t+largo+.02)}
 }
}
const temas={
 // 132 por minuto, en fa: bombo seco, retumbe de semicorcheas, platillo a contratiempo, una línea ácida y un golpe metálico con eco.
 videoclub:{pulso:60/132,componer(m,p){
  const acida=[0,0,12,0,3,0,0,15,0,10,0,0,12,3,0,1]
  for(let k=0;k<32;k++){
   const t=k*p,compas=k>>2
   m.bombo(t,.95,190,46,.27)
   for(const j of [1,2,3])m.nota(t+j*p/4,43.65,.13,j===2?.42:.3,'sawtooth',190,2,80)
   m.soplo(t+p/2,7200,.09,.2);for(let j=0;j<4;j++)m.soplo(t+j*p/4,9000,.028,.07)
   if(k%4===1||k%4===3)m.soplo(t,1900,.13,.24,'bandpass',1.1,.18)
   if(compas>1)for(let j=0;j<4;j++){const n=acida[(k*4+j)%16];if((k*4+j)%5!==4)m.nota(t+j*p/4,87.3*2**(n/12),.12,.17,'sawtooth',360+190*compas,11,240)}
   if(k%8===3||k%16===14)for(const n of [0,3,7.03,10])m.nota(t+p*.75,349.2*2**(n/12),.24,.075,'square',2300,3,500,.7)
  }
 }},
 // 122 por minuto, en do menor: palmas, platillo abierto, bajo saltado y acordes de órgano.
 odem:{pulso:60/122,componer(m,p){
  const acordes=[[65.41,[0,3,7,10,14]],[51.91,[0,4,7,11,14]],[87.31/2*1.5,[0,3,7,10]],[49,[0,4,7,10,15]]]
  for(let k=0;k<32;k++){
   const t=k*p,[raiz,voces]=acordes[(k>>2)%4]
   m.bombo(t,.85,150,50,.24);m.soplo(t+p/2,6200,.17,.2);for(const j of [.27,.77])m.soplo(t+j*p,8800,.035,.1)
   if(k%2)for(const d of [0,.011,.023])m.soplo(t+d,1500,.12,.2,'bandpass',.9,.12)
   if(k%4===0)for(const [j,o] of [[.5,1],[.77,2],[1.5,1],[2.27,1.5],[2.5,2],[3.27,1],[3.77,2]])m.nota(t+j*p,raiz*o,.2,.44,'triangle',620,3,220)
   if(k%4===0)for(const j of k%8?[.77,1.5,2.77]:[0,.77,2.27,3.5])for(const n of voces){const f=raiz*4*2**(n/12);m.nota(t+j*p,f,.27,.07,'sawtooth',1500,1,480,.35);m.nota(t+j*p,f*2,.14,.03,'sine',5000)}
   if(k>15&&k%2===0){const n=[19,15,14,10,12,15,10,7][(k>>1)%8];m.nota(t+p*.5,65.41*8*2**((n-12)/12),.3,.05,'triangle',3200,1,900,.6)}
  }
 }}
}
export const largoTema=k=>temas[k].pulso*32
// La cola del último compás se suma al primero: así la vuelta no se nota.
async function grabar(k){
 const {pulso,componer}=temas[k],n=Math.round(pulso*32*HZ),cola=ceil(1.4*HZ),c=new OfflineAudioContext(1,n+cola,HZ)
 componer(mesa(c),pulso);const a=(await c.startRendering()).getChannelData(0)
 for(let i=0;i<cola;i++)a[i]+=a[n+i]
 let suma=0;for(let i=0;i<n;i++)suma+=a[i]*a[i]
 // Las dos quedan igual de fuertes, con los picos redondeados.
 const g=.24/max(1e-4,Math.sqrt(suma/n));for(let i=0;i<n;i++)a[i]=.95*tanh(a[i]*g)
 return a.slice(0,n)
}
const cintas={}
function cinta(k){
 const q=cintas[k]??={datos:null}
 if(!q.pedida)q.pedida=grabar(k).then(d=>{q.datos=d}).catch(e=>{q.pedida=null;q.espera=performance.now()+8000;console.warn('Música de '+k,e)})
 return q.datos
}
// Una fuente por club, y sólo mientras se oye. Afuera pasa por un filtro grave, como a través del muro, y viene de su lado.
export function musicaClubes(ac,mezcla){
 const voces=new Map()
 function voz(q,t,nivel,corte,pan){
  let v=voces.get(q.clave)
  if(nivel<.0025){if(v){v.g.gain.setTargetAtTime(0,t,.2);v.f.stop(t+1.4);voces.delete(q.clave)}return}
  if(!v){
   if(cintas[q.clave]?.espera>performance.now())return
   const datos=cinta(q.clave);if(!datos)return
   const b=ac.createBuffer(1,datos.length,HZ);b.copyToChannel(datos,0)
   const f=ac.createBufferSource(),filtro=ac.createBiquadFilter(),g=ac.createGain(),s=ac.createStereoPanner()
   f.buffer=b;f.loop=true;filtro.type='lowpass';filtro.Q.value=.4;filtro.frequency.value=corte;g.gain.value=0;s.pan.value=pan
   f.connect(filtro).connect(g).connect(s).connect(mezcla);f.onended=()=>s.disconnect();f.start(t,t%b.duration)
   voces.set(q.clave,v={f,filtro,g,s})
  }
  v.g.gain.setTargetAtTime(nivel,t,.25);v.filtro.frequency.setTargetAtTime(corte,t,.18);v.s.pan.setTargetAtTime(pan,t,.15)
 }
 return {
  // `apagado`: desde un carro o un bus se oye menos y sin agudos.
  actualizar(t,p,lista,u,v,apagado){
   for(const q of lista){
    const x=q.x-p.x,z=q.z-p.z,pan=q.dentro?0:.7*(x*u+z*v)/max(5,hypot(x,z))
    voz(q,t,q.nivel*(apagado?.17:.44),apagado?Math.min(q.corte,520):q.corte,pan)
   }
  },
  detener(){for(const {f,s} of voces.values()){try{f.stop()}catch{}s.disconnect()}voces.clear()}
 }
}
