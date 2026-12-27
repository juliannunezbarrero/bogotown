// La voz de cada motor. Los carros corrientes siguen con la toma grabada, cada modelo con
// su tono; los demás usan un bucle sintetizado según sus cilindros.
const {max,min,sin,exp,PI,floor}=Math
const limitar=x=>max(0,min(1,x))

// patron: fuerza de cada explosión del ciclo; desfase: cuánto se atrasa; armonicos: timbre.
const TIMBRES={
 mono:{patron:[1],armonicos:[1,.75,.55,.38,.25],caida:5,ruido:.34},
 bicilindro:{patron:[1,.7],desfase:[0,.2],armonicos:[1,.7,.42,.24,.14],caida:4,ruido:.22},
 tres:{patron:[1,.86,.93],armonicos:[1,.55,.62,.2,.26],caida:3,ruido:.14},
 cuatro:{patron:[1,.95,.98,.93],armonicos:[1,.6,.45,.36,.3,.22],caida:2.4,ruido:.12},
 cruzado:{patron:[1,.55,.92,.72],desfase:[0,.16,.02,.1],armonicos:[1,.65,.5,.3,.22],caida:3,ruido:.18},
 ve4:{patron:[1,.62,.9,.7],desfase:[0,.24,0,.18],armonicos:[1,.8,.55,.36,.2],caida:3.4,ruido:.16},
 v6:{patron:[1,.82,.94,.86,.98,.8],armonicos:[1,.7,.36,.2,.1],caida:3,ruido:.14},
 boxer:{patron:[1,.7,.94,.74,.9,.66],armonicos:[1,.5,.6,.42,.3,.2],caida:2.6,ruido:.16},
 v12:{patron:[1,.97,.99,.96,.98,.95],armonicos:[1,.45,.3,.34,.22,.18],caida:1.6,ruido:.06},
 w16:{patron:[1,.74,.9,.66,.95,.7,.86,.62],armonicos:[1,.9,.42,.22,.12],caida:2.2,ruido:.16},
 diesel:{patron:[1,.8,.94,.74],armonicos:[1,.6,.5,.45,.4],caida:7,ruido:.85},
 electrico:{patron:[1],armonicos:[1,.22,0,.1],caida:0,ruido:.015}
}

// Un segundo y pico a 100 explosiones por segundo; la velocidad de reproducción pone las demás.
export function bucleMotor(c,timbre){
 const {patron,desfase,armonicos,caida,ruido}=TIMBRES[timbre],PASO=240,N=floor(200/patron.length)*patron.length
 const b=c.createBuffer(1,N*PASO,24000),d=b.getChannelData(0)
 for(let k=0;k<N;k++){
  const p=patron[k%patron.length]*(.93+.14*Math.random()),ini=k*PASO+Math.round((desfase?.[k%patron.length]||0)*PASO)
  for(let j=0;j<PASO;j++){
   const u=j/PASO
   let s=0
   for(let h=0;h<armonicos.length;h++)s+=armonicos[h]*sin(2*PI*(h+1)*u)
   d[(ini+j)%d.length]+=p*(s+ruido*(Math.random()-.5)*2)*exp(-caida*u)
  }
 }
 let media=0,pico=0
 for(const x of d)media+=x
 media/=d.length
 for(const x of d)pico=max(pico,Math.abs(x-media))
 for(let j=0;j<d.length;j++)d[j]=(d[j]-media)*.9/(pico||1)
 return b
}

// ralentí y corte en rpm; cil: cilindros que marcan el tono.
const voz=(timbre,ralenti,corte,cil,nivel=.15,extra)=>({timbre,ralenti,corte,cil,nivel,tono:1,...extra})
const MOTOS={
 'Kawasaki Z1000':voz('cuatro',1100,11000,4,.16,{tono:.92}),
 'Yamaha MT-09':voz('tres',1250,11500,3,.17),
 'BMW S 1000 RR':voz('cuatro',1300,14200,4,.15,{tono:1.08}),
 'Ducati Panigale V4':voz('ve4',1350,13800,4,.18),
 'Suzuki Hayabusa':voz('cuatro',1000,10800,4,.18,{tono:.78}),
 'Kawasaki Ninja H2':voz('cuatro',1200,13500,4,.16,{silbido:.05}),
 'Yamaha YZF-R1':voz('cruzado',1250,14000,4,.17)
}
const CARROS={
 gtr:voz('v6',900,7200,6,.19),
 gt3:voz('boxer',950,9000,6,.17),
 p1:{v8:true,tono:1.12},
 sf90:{v8:true,tono:1.26},
 veneno:voz('v12',1000,8600,12,.15),
 chiron:voz('w16',800,6900,9,.2,{silbido:.045}),
 dolphin:{electrico:true,timbre:'electrico',nivel:.05,tono:1},
 modely:{electrico:true,timbre:'electrico',nivel:.05,tono:1.3}
}
const DIESEL=/^(hilux8|frontier|ranger|fortuner|prado150|h1|trafic|ducato|sprinter|nhr)$/

// Un número fijo entre 0 y 1 por nombre, para que dos modelos no suenen igual.
export function semilla(nombre){
 let h=7
 for(const l of String(nombre))h=(h*31+l.charCodeAt(0))%9973
 return h/9973
}

export function vozMotor(q){
 if(q.sport)return {v8:true,tono:.94}
 if(q.tm||q.bus)return voz('diesel',650,2400,6,.19,{tono:.82})
 if(q.ride||q.tipo==='moto'){
  if(MOTOS[q.modelo])return MOTOS[q.modelo]
  // Las pequeñas: monocilindro; desde 200 c.c., dos cilindros.
  const s=semilla(q.modelo)
  return /200/.test(q.modelo)?voz('bicilindro',1400,9500,2,.14,{tono:.9+.2*s}):voz('mono',1500,9200,1,.16,{tono:.85+.45*s})
 }
 const real=q.taxi?'taxi':q.real
 if(CARROS[real])return CARROS[real]
 const s=semilla(real||q.modelo||'carro')
 if(DIESEL.test(real))return voz('diesel',800,3900,4,.15,{tono:.82+.36*s})
 return {grabado:true,tono:(q.suv?.74:.9)+.34*s,brillo:.75+.6*semilla(s)}
}

// Régimen según la velocidad y la caja, y lo que sube al sostener el acelerador.
export function regimen(v,vmax,marcha,pie,perfil,t){
 const CAJA=[.19,.34,.5,.67,.84,1]
 const {ralenti,corte}=perfil,margen=corte-ralenti
 const porRueda=ralenti+margen*.93*limitar(v/(CAJA[marcha]*vmax))
 const enSeco=ralenti+margen*.62*pie*limitar(1-v/9)
 let rpm=max(porRueda,enSeco)+ralenti*.02*sin(t*13)
 // A fondo en la última marcha el corte hace vibrar la nota en vez de apagarla.
 if(v>vmax*.96)rpm*=1+.012*pie*sin(t*47)
 return rpm
}
export function cambiar(v,vmax,marcha){
 const CAJA=[.19,.34,.5,.67,.84,1]
 if(marcha<5&&v>CAJA[marcha]*vmax)return marcha+1
 if(marcha&&v<CAJA[marcha-1]*vmax*.86)return marcha-1
 return marcha
}
