// Ambiente del interior de El Dorado: murmullo por capas, sucesos con sitio y la
// reacción al pánico. No importa nada: sonidos.js le presta sus herramientas y el
// edificio le dice qué hay alrededor (elDoradoSonoro.js). Los bancos se producen con
// source/eldorado/grabar_ambiente.py y sólo se descargan al entrar.
const {abs,min,max,hypot,random,sin}=Math
// Período exacto de cada bucle en segundos. No coinciden, así que la suma no se repite.
const CAMAS={hall:37.3,bajo:31.1,cerca:27.7,loza:33.7}
// Cuánto suena cada capa en Llegadas, Salidas y terraza, y hasta qué agudo: el hall
// llega apagado al piso de abajo y abierto a la terraza.
const ZONA={hall:[[.3,900],[1,7500],[.5,2600]],bajo:[[1,7500],[0,900],[0,900]],cerca:[[.55,7500],[.5,7500],[.8,7500]],loza:[[.1,3000],[.14,3000],[.95,7500]]}
const GENERAL=.12
// Inicio y duración de cada suceso dentro de sala_sucesos.mp3.
const SUCESOS={ruedas:[0.5,3.0],escalera:[3.82,3.2],cinta:[7.34,3.2],puerta:[10.76,1.5],espresso:[12.38,3.1],teclado:[15.6,1.9],bulto:[17.62,0.45],loza1:[18.19,1.603],loza2:[19.913,2.248],tos1:[22.281,2.3],tos2:[24.701,1.9],risa1:[26.721,3.753],risa2:[30.594,3.484],nino:[34.197,2.524],bebe:[36.842,3.126],siguiente1:[40.088,1.903],siguiente2:[42.111,1.328],panico:[43.559,6.8]}
// Cada cuántos segundos suena algo de ese tipo si hay dónde, hasta qué distancia y con qué fuerza.
const RITMO={torniquete:[2.6,24,.05],counter:[2.3,18,.2],cafe:[12,17,.2],mesa:[2.4,13,.16],tos:[13,20,.2],risa:[16,20,.17],bebe:[70,26,.2],nino:[95,16,.17]}
const MARGEN=.1

export function sonidoTerminal({mobile=false,muestra,pulso,lateral}){
 let bancos=null,solicitud=null,olvido,ac,raiz=null,aire,camas,sigue,turnos,proximo=0,alarma=-1e3,panicoVisto=0
 const andar=new Map(),sucesos=new Set()
 function abrir(){
  clearTimeout(olvido)
  if(bancos)return
  const b=bancos={},c=new OfflineAudioContext(1,1,24000);solicitud=new AbortController()
  const {signal}=solicitud
  for(const n of [...Object.keys(CAMAS),'sucesos'])void (async()=>{
   try{
    const r=await fetch(new URL('./calle/sala_'+n+'.mp3',import.meta.url),{priority:'low',signal})
    if(!r.ok)throw Error('Ambiente '+r.status)
    const buffer=await c.decodeAudioData(await r.arrayBuffer());let ajuste=0
    if(n==='sucesos'){
     // El pulso en el segundo 0,05 mide el relleno que dejó el decodificador.
     const d=buffer.getChannelData(0);let k=0;for(let i=1;i<.2*buffer.sampleRate;i++)if(abs(d[i])>abs(d[k]))k=i
     ajuste=k/buffer.sampleRate-.05
    }
    b[n]={buffer,ajuste}
   }catch(e){if(e.name!=='AbortError')console.warn('Ambiente de El Dorado',n,e)}
  })()
 }
 // Los bancos decodificados ocupan unos 16 MB: se sueltan medio minuto después de salir.
 function olvidar(){clearTimeout(olvido);olvido=setTimeout(()=>{solicitud?.abort();solicitud=bancos=null},30000)}
 function entrar(c,destino,ruido,t){
  ac=c;abrir()
  raiz=ac.createGain();raiz.gain.value=1;raiz.connect(destino)
  // Ventilación del edificio: es lo único que suena mientras llega la descarga.
  const f=ac.createBiquadFilter(),v=ac.createGain(),s=ac.createBufferSource()
  f.type='lowpass';f.frequency.value=170;v.gain.value=0;v.gain.setTargetAtTime(.02,t,.5)
  s.buffer=ruido;s.loop=true;s.connect(f).connect(v).connect(raiz);s.start(t,random())
  aire=s;camas={};sigue=[];turnos={};proximo=t;andar.clear()
  for(const k in RITMO)turnos[k]=t+1+random()*RITMO[k][0]
 }
 function fuentes(){return [aire,...Object.values(camas).flatMap(q=>q.fuentes),...sigue.map(q=>q.fuente),...sucesos]}
 function soltar(){
  raiz=aire=camas=sigue=ac=null;sucesos.clear();andar.clear();olvidar()
 }
 function salir(t){
  if(!raiz)return
  raiz.gain.setTargetAtTime(0,t,.1);for(const f of fuentes())f.stop(t+.7)
  soltar()
 }
 // Al pausar, viajar o silenciar el reloj de audio se congela: cortar sin fundido.
 function cortar(){
  if(!raiz)return
  raiz.disconnect();for(const f of fuentes())try{f.stop()}catch{}
  soltar()
 }
 function cama(n,t){
  const q=camas[n]={fuentes:[],vol:ac.createGain(),filtro:ac.createBiquadFilter()},T=CAMAS[n],b=bancos[n].buffer
  q.filtro.type='lowpass';q.filtro.frequency.value=ZONA[n][1][1];q.vol.gain.value=0;q.filtro.connect(q.vol).connect(raiz)
  // La misma pista mono en dos puntos, desfasada media vuelta y con velocidades
  // distintas, llena el estéreo. En el celular sólo el murmullo de fondo va doble.
  const una=mobile&&(n==='cerca'?.45:n==='loza'?-.45:0),entra=random()*T
  for(const lado of una?[una]:[-1,1]){
   const s=ac.createBufferSource(),pan=ac.createStereoPanner()
   s.buffer=b;s.loop=true;s.loopStart=MARGEN;s.loopEnd=MARGEN+T
   s.playbackRate.value=1+.012*lado;pan.pan.value=.72*lado
   s.connect(pan).connect(q.filtro);s.start(t,MARGEN+(entra+(lado>0?T/2:0))%T);q.fuentes.push(s)
  }
 }
 // Volumen, agudos y lado de algo que suena en (x,z,y) para quien está en p.
 function ubicar(p,e,o,g){
  const dx=o.x-p.x,dz=o.z-p.z,d=hypot(dx,dz),otro=abs(o.y-e.y)>3
  return [g/(1+d/4.5)*(otro?.3:1),max(700,(otro?1600:15000)/(1+d/11)),lateral(dx,dz,p.a+(p.aim||0))*min(1,d/2.5)]
 }
 function foco(p,e,o,g){
  const v=ac.createGain(),f=ac.createBiquadFilter(),pan=ac.createStereoPanner();f.type='lowpass'
  ;[v.gain.value,f.frequency.value,pan.pan.value]=ubicar(p,e,o,g)
  v.connect(f).connect(pan).connect(raiz);return v
 }
 function suceso(n,p,e,o,g,t,ritmo=1){
  const b=bancos?.sucesos;if(!b||sucesos.size>=(mobile?3:8)&&n!=='panico')return
  const s=ac.createBufferSource(),v=foco(p,e,o,g);s.buffer=b.buffer;s.playbackRate.value=ritmo;s.connect(v)
  sucesos.add(s);s.onended=()=>{sucesos.delete(s);v.disconnect()}
  s.start(t,b.ajuste+SUCESOS[n][0],SUCESOS[n][1])
 }
 const HACER={
  torniquete(p,e,o,g,t){const v=foco(p,e,o,g);pulso(v,t,.13,.9,2093,2093,'sine');pulso(v,t+.34,.09,.7,900,240)},
  counter(p,e,o,g,t){
   const k=random()
   if(k<.46)suceso('teclado',p,e,o,g*.8,t,.94+random()*.12)
   else if(k<.68)suceso('bulto',p,e,o,g*1.5,t,.88+random()*.24)
   else if(k<.9){const v=foco(p,e,o,g*.3);pulso(v,t,.1,.8,1760,1760,'sine')}
   else suceso(random()<.5?'siguiente1':'siguiente2',p,e,o,g*1.25,t)
  },
  cafe:(p,e,o,g,t)=>suceso('espresso',p,e,o,g,t,.95+random()*.1),
  mesa:(p,e,o,g,t)=>suceso(random()<.5?'loza1':'loza2',p,e,o,g*(.4+.6*random()),t,.85+random()*.35),
  tos:(p,e,o,g,t)=>suceso(random()<.5?'tos1':'tos2',p,e,o,g,t,.9+random()*.2),
  risa:(p,e,o,g,t)=>suceso(random()<.5?'risa1':'risa2',p,e,o,g,t,.92+random()*.16),
  bebe:(p,e,o,g,t)=>suceso('bebe',p,e,o,g,t,.94+random()*.12),
  nino:(p,e,o,g,t)=>suceso('nino',p,e,o,g,t,.95+random()*.1)
 }
 // Lo que suena sin parar mientras está cerca: escalera, cinta y ruedas de maleta.
 function continuo(n,cosas,cupo,radio,g,p,e,t){
  const b=bancos?.sucesos;if(!b)return
  const cerca=cosas.map(o=>({o,d:hypot(o.x-p.x,o.z-p.z,(o.y-e.y)*1.5)})).filter(q=>q.d<radio).sort((a,b)=>a.d-b.d).slice(0,cupo)
  for(const q of sigue)if(q.n===n&&!cerca.some(c=>c.o.id===q.id)&&!q.fin){q.fin=t+.7;q.vol.gain.setTargetAtTime(0,t,.14);q.fuente.stop(q.fin)}
  for(const {o,d} of cerca){
   let q=sigue.find(q=>q.id===o.id&&q.n===n&&!q.fin)
   if(!q){
    q={n,id:o.id,fuente:ac.createBufferSource(),vol:ac.createGain(),f:ac.createBiquadFilter(),pan:ac.createStereoPanner()}
    const [desde,largo]=SUCESOS[n],s=q.fuente,k=b.ajuste+desde
    s.buffer=b.buffer;s.loop=true;s.loopStart=k;s.loopEnd=k+largo;s.playbackRate.value=o.ritmo??1
    q.vol.gain.value=0;q.f.type='lowpass';s.connect(q.vol).connect(q.f).connect(q.pan).connect(raiz)
    s.start(t,k+random()*largo);sigue.push(q)
   }
   const [v,f,l]=ubicar(p,e,o,g*min(1,(radio-d)/3))
   q.vol.gain.setTargetAtTime(v,t,.1);q.f.frequency.setTargetAtTime(f,t,.1);q.pan.pan.setTargetAtTime(l,t,.08)
  }
  sigue=sigue.filter(q=>!q.fin||t<q.fin)
 }
 // Pisadas de quien camina al lado, en el momento en que apoya el pie.
 function pisadas(p,e,t){
  for(const o of e.andan){
   const antes=andar.get(o.id),f=((o.fase%1)+1)%1;andar.set(o.id,f)
   if(antes===undefined)continue
   for(const k of [.25,.75]){
    const a=(f-antes+1)%1,b=(k-antes+1)%1
    if(a<.5&&b>0&&b<=a)muestra(foco(p,e,o,.06),t,.2+.32*(12+(k>.5?3:0)+(random()*3|0)),.28,1,.9+random()*.2)
   }
  }
  if(andar.size>24)andar.clear()
 }
 // e: lo que cuenta el edificio. voz: hay un aviso sonando, y todo se aparta un poco.
 function actualizar(t,p,e,voz){
  if(!raiz)return
  e??={y:0,nivel:2,cercanos:20,total:90,fijas:[],quietos:[],andan:[],maletas:[],panico:0}
  if(!mobile||e.andan.length)pisadas(p,e,t)
  if(e.panico>panicoVisto){
   if(t-alarma>9)suceso('panico',p,e,{x:p.x+3*sin(t),z:p.z+3,y:e.y},1.25,t+.15)
   alarma=t
  }
  panicoVisto=e.panico
  if(t<proximo)return
  proximo=t+.12
  // Tras los gritos nadie conversa: queda el edificio y el murmullo vuelve despacio.
  const susto=t-alarma,calma=susto<1?1.1:susto<11?.16:min(1,.16+(susto-11)/22)
  const gente=min(1.2,.35+e.cercanos/26),lleno=.7+.3*min(1,e.total/80)
  for(const [i,n] of Object.keys(CAMAS).entries()){
   const [g,hz]=ZONA[n][e.nivel-1]
   if(!camas[n]){if(!g||!bancos?.[n])continue;cama(n,t)}
   const onda=1+.13*sin(t*(.19+.037*i)+i*2)+.07*sin(t*(.47+.05*i))
   const q=camas[n],v=GENERAL*(mobile?1.4:1)*g*onda*calma*(n==='cerca'?gente:n==='loza'?1:lleno)*(voz?.72:1)
   q.vol.gain.setTargetAtTime(v,t,susto<3?.35:voz?.25:.7);q.filtro.frequency.setTargetAtTime(hz,t,.6)
  }
  const baja=voz?.7:1
  continuo('escalera',e.fijas.filter(o=>o.tipo==='escalera'),1,17,.1*baja,p,e,t)
  continuo('cinta',e.fijas.filter(o=>o.tipo==='cinta'),1,19,.12*baja,p,e,t)
  continuo('ruedas',e.maletas,mobile?1:2,13,.12*baja,p,e,t)
  for(const o of e.fijas)if(o.tipo==='puerta'&&o.abre!==o.vista){o.vista=o.abre;if(o.abre)suceso('puerta',p,e,o,.2,t,.95+random()*.1)}
  if(susto<14)return
  for(const [n,[cada,radio,g]] of Object.entries(RITMO)){
   if(t<turnos[n])continue
   const cosas=(HUMANO.has(n)?e.quietos:e.fijas.filter(o=>o.tipo===n)).filter(o=>hypot(o.x-p.x,o.z-p.z,(o.y-e.y)*3)<radio)
   if(!cosas.length){turnos[n]=t+.8;continue}
   turnos[n]=t+cada*(.45+1.1*random())*(mobile?1.5:1)
   HACER[n](p,e,cosas[random()*cosas.length|0],g*baja,t+random()*.1)
  }
 }
 return {entrar,actualizar,salir,cortar,get activo(){return !!raiz},get fuentes(){return raiz?fuentes().length:0}}
}
const HUMANO=new Set(['tos','risa','bebe','nino'])
