// Accesos de la Terminal 1: diez minutos simulados de carros, taxis y viajeros.
// Uso: node source/prueba_elDoradoAcceso.mjs [v] [semilla] [sin]
// Son 84 minutos de simulación. Sin PROBAR_A_FONDO (lo pone `probar.mjs --todo`) corre un
// caso de cada familia: el resto son variantes del mismo guion.
//   v lista cada falla; sin: sólo informa; uno: sólo el primer caso.
import assert from 'node:assert/strict'
import {crearGuion} from '../dist/elDoradoAccesoGuion.js'
import {TAXIS} from '../dist/elDoradoAccesoVias.js'
import {chocaT1,aLocal} from '../dist/elDoradoPlano.js'
import {apoyosViaducto} from '../dist/viaductos.js'
const {hypot,cos,sin,min,max,abs,PI}=Math
const muestra=(casos,...cuales)=>process.env.PROBAR_A_FONDO||process.argv[2]?casos:casos.filter((_,i)=>cuales.includes(i))
// A diario se simulan menos minutos, los tramos sin chequeo de saltos van a 15 cuadros
// por segundo y los casos con obstáculo siguen sobre la simulación ya caliente.
const corta=!process.env.PROBAR_A_FONDO&&!process.argv[2],F=corta?15:30
let caliente=null
const verbo=process.argv[2]==='v',semilla=+(process.argv[3]??20261221)
const pilas=apoyosViaducto.map(q=>aLocal(q.x,q.z)).filter(([u,v])=>u>-20&&u<260&&v>-40&&v<140)
const esquinas=V=>[[-1,V.F.z0],[1,V.F.z0],[1,V.F.z1],[-1,V.F.z1]].map(([x,z])=>{x*=V.w;return [V.u-sin(V.r)*x-cos(V.r)*z,V.v+cos(V.r)*x-sin(V.r)*z]})
// Separación de dos rectángulos por ejes; negativa si se cruzan.
function separa(a,b){
 let m=-1e9
 for(const p of [a,b])for(let i=0;i<2;i++){
  const n=[p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]],l=hypot(...n),A=a.map(e=>(e[0]*n[0]+e[1]*n[1])/l),B=b.map(e=>(e[0]*n[0]+e[1]*n[1])/l)
  m=max(m,min(...B)-max(...A),min(...A)-max(...B))
 }
 return m
}
// Sin cámara: se supone que el jugador no mira hacia el equipaje.
const nuevo=movil=>{const s=crearGuion(movil,semilla);s.enCuadro=()=>false;return s}
function correr(movil,jugador,minutos=10){
 const sim=nuevo(movil),dt=1/30,fallas=new Map(),anota=(k,d)=>{const l=fallas.get(k)??[];l.push(d.map(e=>typeof e==='number'?+e.toFixed(2):e).join(' '));fallas.set(k,l)}
 Object.assign(sim.jugador,jugador)
 const previo=new Map(),fila=[],taxis=[],enBahia=[],ordenes=[];let lleno=false,vacio=false,maxQuieto=0,peorPaso=0
 const pasos=minutos*60/dt,t0=performance.now()
 for(let i=0;i<pasos;i++){
  const a=performance.now();sim.paso(dt);peorPaso=max(peorPaso,performance.now()-a)
  const activos=sim.carros.filter(V=>V.activo),cajas=activos.map(esquinas)
  for(const [k,V] of activos.entries()){
   const antes=previo.get(V)
   if(!antes){if(hypot(V.u-jugador.u,V.v-jugador.v)<150)anota('carro aparece a la vista',[V.id,V.u,V.v,sim.t])}
   else if(hypot(V.u-antes[0],V.v-antes[1])>.6)anota('carro salta',[V.id,V.u,V.v,sim.t])
   previo.set(V,[V.u,V.v]);maxQuieto=max(maxQuieto,V.quieto)
   if(V.quieto>200)anota('carro atascado',[V.id,V.tipo,V.u,V.v,V.s,sim.t])
   if(i%3)continue
   for(let j=k+1;j<activos.length;j++){const W=activos[j];if(abs(W.y-V.y)<2.5&&abs(W.u-V.u)<14&&abs(W.v-V.v)<14){const s=separa(cajas[k],cajas[j]);if(s<-.02)anota('carros cruzados',[V.id,W.id,V.modelo,W.modelo,V.u,V.v,W.u,W.v,s,sim.t])}}
   for(const p of sim.personas)if(!p.dentro&&p.alfa>0&&abs(p.y-V.y)<1&&abs(p.u-V.u)<8&&abs(p.v-V.v)<8&&p.anim!=='sentado'&&p.anim!=='sube'){
    const x=p.u-V.u,z=p.v-V.v,f=x*cos(V.r)+z*sin(V.r),l=-x*sin(V.r)+z*cos(V.r);if(f<-V.F.z0+.02&&f>-V.F.z1-.02&&abs(l)<V.w+.02)anota('persona dentro de la lámina',[V.id,V.modelo,p.grupo,p.u,p.v,f,l,sim.t])
   }
   if(!V.carril.deck)for(const [u,v] of pilas)if(abs(u-V.u)<9&&abs(v-V.v)<9&&separa(cajas[k],[[u-.61,v-.72],[u+.61,v-.72],[u+.61,v+.72],[u-.61,v+.72]])<0)anota('carro contra pila',[V.id,V.u,V.v,u,v])
  }
  for(const [V,[u,v]] of previo)if(!V.activo){if(hypot(u-jugador.u,v-jugador.v)<150)anota('carro desaparece a la vista',[V.id,u,v,sim.t]);previo.delete(V)}
  for(const p of sim.personas){
   const antes=p.antes;p.antes=[p.u,p.v,p.alfa,!!p.dentro]
   if(!antes||p.alfa===0&&antes[2]===0)continue
   // Sólo se entra o se sale en un carro, tras el vidrio del equipaje o tras los filtros.
   if(antes[2]===0&&p.alfa>0&&!p.dentro&&p.grupo!=='personal'&&!(p.v<-50||p.u<-20))anota('persona aparece',[p.grupo,p.u,p.v,sim.t])
   if(antes[2]>0&&p.alfa===0&&!antes[3]&&!(antes[0]<4&&antes[1]<-60||antes[0]<-60&&antes[1]<-20))anota('persona desaparece',[p.grupo,...antes,sim.t])
   if(antes[2]>0&&!p.dentro&&!antes[3]&&hypot(p.u-antes[0],p.v-antes[1])>.14)anota('persona salta',[p.grupo,antes[0],antes[1],p.u,p.v,p.anim])
   if(p.alfa===1&&!p.dentro&&i%6===0&&p.anim!=='sube'&&p.anim!=='sentado'){
    const nivel=p.y>2?5.18:-1,filtro=p.v<-50&&p.u<20||p.u<-60&&p.v<-10||nivel<0&&(p.v<-44||p.u<-14)
    if(!filtro&&chocaT1(p.u,p.v,.1,nivel))anota('persona contra un muro',[p.grupo,p.u,p.v,nivel])
    if(nivel<0&&p.v>-31&&p.u>.5)for(const [u,v] of pilas)if(abs(p.u-u)<.75&&abs(p.v-v)<.86)anota('persona contra una pila',[p.grupo,p.u,p.v,u,v])
   }
  }
  // Nadie se cuela: los grupos salen de la fila en el orden en que llegaron.
  for(const V of sim.taxis)if(V.grupo&&!V.grupo.contado){V.grupo.contado=true;ordenes.push(V.grupo.orden)}
  // A diario basta con que la fila se llene y se vacíe una vez, tras cuatro minutos.
  if(corta){if(sim.cola.length>=(movil?5:10))lleno=true;if(lleno&&sim.cola.length<=2)vacio=true;if(vacio&&i>30*240){fila.push(sim.cola.length);break}}
  if(i%30===0){fila.push(sim.cola.length);taxis.push(sim.taxis.filter(V=>V.activo&&V.s>TAXIS.entra).length);enBahia.push(activos.filter(V=>V.carril.deck&&V.parqueo).length)}
 }
 return {sim,fallas,fila,taxis,enBahia,ordenes,maxQuieto,peorPaso,ms:(performance.now()-t0)/pasos}
}
const media=l=>+(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1)
for(const [nombre,movil,jugador] of muestra([['escritorio, andén de Salidas',false,{u:4,v:55,y:5.18}],['escritorio, fila de taxis',false,{u:2,v:52,y:-1}],['celular',true,{u:100,v:-28,y:-1}]],0)){
 const r=correr(movil,jugador),c={...r.sim.cuenta},llena=movil?5:10
 // Tras dos minutos de arranque: cuántas veces se llena la fila y se vuelve a vaciar.
 const f=r.fila.slice(corta?0:120);let arriba=false,vueltas=0;for(const n of f){if(n>=llena)arriba=true;if(arriba&&n<=2){arriba=false;vueltas++}}
 console.log(nombre,{fila:{min:min(...f),max:max(...f),media:media(f),vecesLlenaYVacia:vueltas},taxisEnFila:media(r.taxis.slice(120)),bahiasDeSalidas:{media:media(r.enBahia.slice(120)),max:max(...r.enBahia)},...c,quietoMax:+r.maxQuieto.toFixed(0),personas:r.sim.personas.length,carros:r.sim.carros.length,msPorPaso:+r.ms.toFixed(3),peorPaso:+r.peorPaso.toFixed(1)})
 for(const [k,l] of r.fallas)console.log('  ✗',k,l.length+'\n     ',l.slice(0,verbo?12:1).join('\n      '))
 if(verbo)console.log('  fila cada 6 s:',r.fila.filter((_,i)=>i%6===0).join(' '))
 if(process.argv[4]==='uno')break
 if(process.argv[4]==='sin')continue
 assert.equal(r.fallas.size,0,[...r.fallas.keys()].join(', '))
 assert.ok(min(...f)<=2,'la fila de personas no se vacía');assert.ok(max(...f)>=llena,'la fila de personas no crece')
 assert.ok(vueltas>=(corta?1:2),'la fila no se llena y se vacía varias veces')
 assert.ok(r.ordenes.every((n,i)=>!i||n>r.ordenes[i-1]),'alguien se coló en la fila de taxis')
 assert.equal(c.taxisVacios,0,'un taxi salió sin pasajeros');assert.ok(c.taxisCargados>=(corta?8:movil?10:25),'salieron pocos taxis');assert.ok(c.taxisNuevos>=c.taxisCargados,'un puesto de taxi quedó sin reemplazo')
 assert.ok(r.maxQuieto<200,'un carro se quedó atascado')
 assert.ok(c.ciclosSalidas>=(corta?8:movil?12:25)&&c.ciclosLlegadas>=(corta?4:movil?8:14),'los ciclos no terminan')
 if(corta)caliente=r.sim
}

if(process.argv[4]==='uno')process.exit(0)
// Relevo con elDoradoGente.js: en el umbral la persona cambia de dueño y su guion
// espera; al devolverla vuelve a servir. Y quien sale invitado se va en un carro.
{
 const sim=nuevo(false),qs=sim.personas.map(p=>{const q={};p.q=q;return [p,q]}),ajenas=new Map();Object.assign(sim.jugador,{u:2,v:52,y:-1})
 const pose=n=>n;let entraron=0,devueltos=0,invitados=[],marca=null
 for(let i=0;i<F*(corta?210:420);i++){
  sim.marco++;sim.atendidos=sim.controles>0;sim.controles=0;sim.paso(1/F)
  for(const [p,q] of qs){
   if(q.entra){if(!ajenas.has(q)){entraron++;assert.ok(q.entra.nivel===2&&q.entra.puerta>=1);ajenas.set(q,{t:sim.t,u:q.u})}
    if(sim.t-ajenas.get(q).t<40)continue
    assert.ok(abs(q.u-ajenas.get(q).u)<.2,'el guion siguió moviendo a quien ya es de GENTE');delete q.entra;q.vuelve=true;devueltos++;ajenas.delete(q)}
   sim.control(p,q,pose)
  }
  if(i===F*(corta?30:60)){
   const a={u:.8,v:28,a:0,maleta:1},b={u:.8,v:28.6,a:0,maleta:0,pareja:a};for(const [q,d] of [[a,{puerta:9,nivel:1}],[b,{puerta:9,nivel:1}],[{u:110,v:-31.9,a:PI/2,maleta:1},{puerta:3,nivel:1}]]){const p=sim.recibir(q,d);assert.ok(p,'no recibió a quien salía');invitados.push([p,q])}
   assert.equal(sim.recibir({u:0,v:28},{puerta:7,nivel:2}),null)
  }
  for(const [p,q] of invitados)if(!p.fin)sim.control(p,q,pose)
 }
 assert.ok(entraron>(corta?6:12)&&devueltos>(corta?2:5),'relevo '+entraron+' '+devueltos)
 assert.ok(invitados.every(([p])=>p.fin),'un invitado no alcanzó a irse');assert.equal(sim.personas.filter(p=>p.invitada).length,0)
 console.log('relevo',{entraron,devueltos,invitados:invitados.length})
}
// El jugador parado en el carril: los carros frenan sin tocarlo y después siguen.
for(const [u,v,y] of muestra([[9.7,45,5.18],[120,-17.5,5.18],[10.3,45,-1]],2)){
 const sim=caliente??nuevo(false);let cerca=9,detenidos=0
 sim.externos=[];if(!caliente)for(let i=0;i<30*70;i++)sim.paso(1/30)
 while(sim.carros.some(V=>V.activo&&abs(V.y-y)<2&&hypot(V.u-u,V.v-v)<14&&V.vel>.5))sim.paso(1/30)
 Object.assign(sim.jugador,{u,v,y})
 // En Llegadas el primer taxi cargado tarda cerca de un minuto en pasar.
 for(let i=0;i<F*90&&!(corta&&detenidos>F*5);i++){sim.paso(1/F);for(const V of sim.carros)if(V.activo&&abs(V.y-y)<2){const x=u-V.u,z=v-V.v,f=x*cos(V.r)+z*sin(V.r)+V.centro,l=-x*sin(V.r)+z*cos(V.r),d=hypot(max(0,abs(f)-V.largo/2),max(0,abs(l)-V.w));cerca=min(cerca,d);if(V.vel===0&&!V.parqueo&&d<4)detenidos++}}
 assert.ok(cerca>.3,`un carro tocó al jugador (${cerca.toFixed(2)} m)`);assert.ok(detenidos>0,'nadie frenó por el jugador')
 const antes=sim.cuenta.ciclosSalidas+sim.cuenta.taxisCargados;Object.assign(sim.jugador,{u:4,v:55,y:5.18});for(let i=0;i<F*120&&!(corta&&sim.cuenta.ciclosSalidas+sim.cuenta.taxisCargados>antes);i++)sim.paso(1/F)
 assert.ok(sim.cuenta.ciclosSalidas+sim.cuenta.taxisCargados>antes,'el andén no se recuperó');console.log('jugador en el carril',{u,v,masCerca:+cerca.toFixed(2)})
}
// Carros del juego en la misma calzada: el que se deja al jugador al llegar, medio
// metido en el carril, uno abandonado en pleno paso y el tráfico por el carril de al
// lado. La simulación sola no los trae: por eso no se vio el trancón de Salidas.
for(const [nombre,quietos] of muestra([['carro del jugador al llegar',[[8.1,69.5,1]]],['al abrir la partida',[[8.1,32.8,1]]],['abandonado en el carril',[[10,48,1]]],['abandonado en Llegadas',[[10.3,60,0]]]],2)){
 const sim=caliente??nuevo(false),e=(u,v,r,vel,deck)=>({u,v,r,vel,w:.9,nivel:deck?6.2:0,circulos:[-1,-.5,0,.5,1].map(k=>k*1.4)});let cruces=0,peor=0,quien=''
 Object.assign(sim.jugador,{u:2,v:52,y:5.18});if(!caliente)for(let i=0;i<30*150;i++)sim.paso(1/30)
 // Como el juego, sólo se estaciona donde cabe.
 while(sim.carros.some(V=>V.activo&&quietos.some(([u,v,d])=>!!d===V.carril.deck&&hypot(V.u-u,V.v-v)<(V.parqueo?4.7:9))))sim.paso(1/30)
 const antes={...sim.cuenta},fijos=quietos.map(([u,v,d])=>e(u,v,PI/2,0,d))
 for(let i=0;i<F*(corta?120:300);i++){
  sim.externos=fijos.concat([0,1,2].map(k=>e(12.4,(i/F*7+k*85)%255-60,PI/2,7,1)));sim.paso(1/F)
  if(i%6===0)for(const V of sim.carros)if(V.activo){
   if((V.trabado??0)>peor){peor=V.trabado;quien=[V.modelo,V.u,V.v].map(q=>q.toFixed?.(1)??q).join(' ')}
   const caja=esquinas(V);// Las esquinas reales son redondas: el rectángulo sobresale 11 cm.
   for(const q of fijos)if(abs(q.nivel-V.nivel)<=2.4&&abs(q.u-V.u)<9&&abs(q.v-V.v)<9){const s=separa(caja,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[q.u+x*.88,q.v+z*2.25]));if(s<-.08)cruces++}
  }
 }
 const s=sim.cuenta.ciclosSalidas-antes.ciclosSalidas,t=sim.cuenta.taxisCargados-antes.taxisCargados
 console.log(nombre,{ciclosSalidas:s,taxis:t,peorEspera:+peor.toFixed(0),quien,cruces})
 if(process.argv[4]!=='sin'){assert.equal(cruces,0,nombre+': un carro atraviesa al que está quieto');assert.ok(s>=(corta?5:14)&&t>=(corta?3:9),nombre+': el andén se tranca');assert.ok(peor<75,nombre+': '+quien+' trabado '+peor.toFixed(0)+' s')}
}
// El carril de Salidas empieza a ras antes de subir la rampa. Un coche
// en el punto de entrada impide aparecer únicamente si comparte la cota.
{
 const sim=nuevo(false),salida=sim.carros.find(v=>v.carril.deck).carril
 const inicio={};salida.en(2,inicio)
 sim.nivelEn=(u,v,r,s,c)=>c===salida&&s>80?6.2:0
 const externo={...inicio,nivel:0,vel:0,w:.98,circulos:[-1.35,0,1.35]}
 sim.externos=[externo]
 const avanzan=()=>sim.carros.some(v=>v.activo&&v.carril===salida&&v.s>3)
 for(let i=0;i<30*35;i++)sim.paso(1/30)
 assert.ok(!avanzan(),'un vehículo nace sobre otro en el pie de la rampa')
 externo.nivel=6.2
 for(let i=0;i<30*35&&!avanzan();i++)sim.paso(1/30)
 assert.ok(avanzan(),'un vehículo en otro piso bloquea el pie de la rampa')
}
// Un auto de Salidas que ya bajó frena por el tráfico de la calle y vuelve
// a avanzar cuando ese mismo obstáculo queda a más de 2,4 m de desnivel.
{
 const sim=nuevo(false),dt=1/30
 sim.nivelEn=(u,v,r,s,c)=>c.deck?Math.max(0,6.2-s*.25):0
 let V
 for(let i=0;i<30*90&&!V;i++){
  sim.paso(dt);V=sim.carros.find(q=>q.activo&&q.carril.deck&&q.s>27&&q.s<40&&q.vel>2)
 }
 assert.ok(V,'falta un carro al pie de la rampa')
 const s=V.s+23,obstaculo={};V.carril.en(s,obstaculo)
 Object.assign(obstaculo,{nivel:0,vel:.5,w:.98,circulos:[-1.35,0,1.35]})
 sim.externos=[obstaculo]
 for(let i=0;i<30*12;i++)sim.paso(dt)
 assert.ok(V.s<s&&V.vel<.2,'no frenó en la misma cota al terminar la rampa')
 obstaculo.nivel=6.2
 for(let i=0;i<30*12;i++)sim.paso(dt)
 assert.ok(V.s>s+5,'el tráfico en otro piso sigue frenando al carro')
}
