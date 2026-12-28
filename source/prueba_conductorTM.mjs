// node source/prueba_conductorTM.mjs — Turno de conductor de TransMilenio: reglas y pagos, peligro de las estaciones,
// rutas en toda la red y un turno completo sobre los recorridos reales, con la calle y los pasajeros simulados.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
const elem=()=>{const n={};return {style:{},dataset:{},classList:{remove(){},add(){},toggle(){}},addEventListener(){},setAttribute(){},append(){},appendChild(){},querySelector(k){return n[k]??=elem()},querySelectorAll(){return [elem(),elem()]}}}
const guardado=new Map()
Object.assign(globalThis,{localStorage:{getItem:k=>guardado.get(k)??null,setItem:(k,v)=>guardado.set(k,v)},document:{head:elem(),body:elem(),createElement:elem,querySelector:()=>null}})
// El turno no necesita la ciudad ni los modelos: solo lo que ocupa el carril y el punto del minimapa.
const DOBLES={'./espacio.js':'export const ocupaTroncal=()=>0','./choques.js':'export const apartar=()=>{}','./personajes.js':'export const puntoMini=()=>{}'}
registerHooks({resolve(e,c,sigue){return DOBLES[e]&&/conductorTM/.test(c.parentURL)?{url:'data:text/javascript,'+encodeURIComponent(DOBLES[e]),shortCircuit:true}:sigue(e,c)}})
const D='../dist/'
const T=await import(D+'three.module.min.js'),{recorridosTM}=await import(D+'recorridosTM.js'),{corredor,desvio,enlazar,posar,proyectar}=await import(D+'marchaTM.js')
const R=await import(D+'turnoTM.js'),{NIVELES,esNoche,peligroDe,programa}=await import(D+'peligroTM.js'),{FRASES}=await import(D+'eventosTM.js')
const {arsenal}=await import(D+'arsenal.js'),{salud}=await import(D+'salud.js'),{conductorTM}=await import(D+'conductorTM.js')
const red=enlazar(recorridosTM.map(corredor)),{abs}=Math

// ---- Reglas ----
assert.deepEqual([0,1.4,-1.4,3.9,-5].map(R.calidadArrimo),[2,2,2,1,0])
assert.ok(R.pagaParada({pasajeros:5,aTiempo:true,calidad:2})>R.pagaParada({pasajeros:5}),'Puntual y bien arrimado paga más')
const base={paradas:50000,animo:90,rango:0}
assert.ok(R.liquidar({...base,completo:false})<R.liquidar(base)*.6,'Dejarlo a medias paga la mitad')
assert.ok(R.liquidar({...base,heridos:2})===R.liquidar(base)-10000&&R.liquidar({paradas:0,heridos:3})===0,'Cada herido descuenta y nunca se debe plata')
assert.ok(R.liquidar({...base,rango:3})>R.liquidar(base),'El rango sube la paga')
assert.deepEqual([0,2,3,8,15,99].map(R.rangoDe),[0,0,1,2,3,3]);assert.equal(R.PARADAS.length,R.RANGOS.length)
assert.equal(R.estrellasDe({animo:95,aTiempo:5,hechas:5}),5);assert.equal(R.estrellasDe({animo:5,omitidas:3,heridos:2}),1)

// ---- Peligro: cada estación citada existe, y los atracos caen más donde más roban ----
// Calle 76 y otras de la Caracas están cerradas por el metro: existen en la ciudad, aunque hoy ninguna ruta pare ahí.
const estaciones=readFileSync(new URL(D+'estacionesTM.js',import.meta.url),'utf8')
const nombres=new Map([...estaciones.matchAll(/\["(\d{5})","([^"]+)"/g)].map(m=>[+m[1],m[2]]))
for(const r of red)for(const p of r.paradas)nombres.set(+p.id,p.nombre)
const codigo=readFileSync(new URL(D+'peligroTM.js',import.meta.url),'utf8')
for(const lista of codigo.match(/(?:ALTO|MEDIO|BAJO)=\[[\d,\s]+\]/g))for(const id of lista.match(/\d+/g))assert.ok(nombres.has(+id),'No hay estación '+id)
const por=n=>[...nombres].filter(([id])=>peligroDe(id)===n).map(v=>v[1])
for(const n of ['Portal Norte','Calle 76 - San Felipe','Portal Américas','Calle 100'])assert.ok(por(3).includes(n),n+' es de las que más hurtos tuvo')
for(const n of ['Perdomo','Ferias'])assert.ok(por(0).includes(n),n+' es de las que menos')
assert.ok(esNoche(22)&&esNoche(3)&&!esNoche(12))
let bravas=0,suaves=0,dia=0,noche=0
for(let i=0;i<4000;i++){
 const p=programa([1,3,1,0,1,2]),q=programa([2,2,2,2,2,2,2],true)
 assert.ok(p.includes('atraco')&&p.at(-1)===null,'Siempre hay un atraco y nada después de la última')
 for(let k=1;k<q.length;k++)assert.ok(!(q[k]==='atraco'&&q[k-1]==='atraco'),'Nunca dos atracos seguidos')
 bravas+=p[1]==='atraco';suaves+=p[3]==='atraco'
 noche+=q.filter(e=>e==='atraco').length;dia+=programa([2,2,2,2,2,2,2]).filter(e=>e==='atraco').length
}
assert.ok(bravas>suaves*5&&noche>dia,'Más atracos en las peligrosas y de noche')
assert.deepEqual(programa([1]),[null])

// ---- La red: casi en cualquier punto del carril hay turno, en el sentido del bus ----
let puntos=0,sin=0
for(const r of red)for(let d=60;d<r.largo-60;d+=900){
 const q=posar(r,d),e=R.elegirRuta(red,q.x,q.z,q.a,r,6);puntos++
 if(!e){sin++;continue}
 assert.ok(e.paradas.length>=3&&e.paradas.every((v,i)=>v.k>(e.paradas[i-1]?.k??24)),'Paradas en orden')
 const o=[0,0];assert.ok(proyectar(e.r,q.x,q.z,0,e.r.largo,o)<12)
}
assert.ok(sin<puntos*.03,`Sin turno en ${sin} de ${puntos}`)
{const q=posar(red[0],2000);assert.equal(R.elegirRuta(red,q.x+300,q.z+300,q.a,null,5)?.r===red[0],false,'Fuera del carril no es esa ruta')}
// Proyectar es lo contrario de posar, también arrimado al andén.
for(const r of red.slice(0,8))for(const p of r.paradas){
 const q=posar(r,p.d),o=[0,0];proyectar(r,q.x,q.z,p.d-40,p.d+40,o)
 assert.ok(abs(o[0]-p.d)<.6&&abs(abs(o[1])-abs(desvio(r,p.d)))<.15,'Arrimo de '+p.nombre)
}

// ---- Un turno completo ----
const dicho=[],hud=elem(),scene=new T.Scene(),p={x:0,z:0,a:0,v:0,seat:null}
const viajeros={embarque:()=>gente,artista:()=>({vivo:true,z:-5}),despedir(q){q.vivo=false},asustar(){},relevo:()=>({cuerpo:0,x:0,z:-3}),victima:()=>null}
let gente={bajan:0,suben:0,vacio:false},enBus=null
const viaje={local:()=>[0,0],mundo:()=>[0,0]}
const piso={get enBus(){return enBus},conductor:{red,viajeros,viaje,soltarPuesto(q){if(q.ocupa){q.ocupa.bus=null;q.ocupa=null}},asignar(q,r,d){q.r=r;q.d=d}}}
const ladrones=[],malos={crear(e){const q={...e,arma:{clase:0}};ladrones.push(q);return q},activar(){},quitar(){},golpear(){}},ley={estrellas:1,limpiar(){this.estrellas=0}}
class Batch{rod(){}box(){}finish(){}}
const c=conductorTM({T,scene,p,hud,say:m=>dicho.push(m),piso,altura:()=>0,malos,ley,salud,ruidos:null,Batch})
const r=red.find(r=>r.ruta==='8'&&r.destino==='Terminal')
for(const v of red)for(const q of v.paradas)q.puesto={bus:null}
function subir(d){const q={tm:true,salud:100,r,nivel:0,p:0};Object.assign(q,posar(r,d));Object.assign(p,{x:q.x,z:q.z,a:q.a,v:0,seat:q});return q}
c.alternar();assert.equal(c.activo,false,'A pie no empieza')
let q=subir(3000);c.alternar()
assert.ok(c.activo&&q.servicio&&ley.estrellas===0,'Empieza el turno y se borra la estrella del robo')
const plan=c.estado().plan;assert.equal(plan.length,R.PARADAS[0])
// Maneja por el carril hasta cada parada, frena a `corrido` metros del punto y espera a la gente.
const dt=1/30;let reloj=0
const cuadro=()=>{reloj+=dt*1000;c.actualizar(dt,reloj)}
function tramo(corrido=0){
 const s=c.estado(),i=s.i
 for(let n=0;n<9000&&c.estado()?.fase==='ruta'&&s.i===i;n++){
  const falta=s.plan[i].k-s.k-corrido
  p.v=falta>.25?Math.min(12,Math.max(.8,falta)):0
  const d=q.d+p.v*dt,o=posar(q.r,Math.min(d,q.r.largo+20))
  Object.assign(p,{x:o.x,z:o.z,a:o.a});q.x=o.x;q.z=o.z;q.a=o.a;q.b=o.b
  cuadro()
  // Atraco: a los tres segundos el conductor ya tumbó a todos.
  if(c.defendiendo&&(peleando+=dt)>3){peleando=0;for(const e of ladrones)if(e.vida>0){e.vida=0;e.alMorir(e)}assert.equal(c.defendiendo,false,'Se acaba el atraco');frenados++}
 }
}
const embarcarTras=()=>{tramo();embarcar()}
let peleando=0,frenados=0
function embarcar(){
 const s=c.estado();for(let n=0;n<200&&s.fase==='arrimo';n++)cuadro()
 assert.equal(s.fase,'puertas');assert.ok(q.p>0&&q.fijo,'Puertas abiertas y bus quieto')
 gente={bajan:2,suben:4,vacio:false};for(let n=0;n<60;n++)cuadro()
 gente={bajan:0,suben:0,vacio:false};for(let n=0;n<220;n++)cuadro()
 q.arranca=true;for(let n=0;n<120&&c.estado()&&s.fase!=='ruta';n++)cuadro();q.arranca=false
}
const antes=arsenal.plata
for(let i=0;i<plan.length;i++){
 tramo(i===1?3:0);embarcar()
 if(i<plan.length-1){assert.equal(c.estado().i,i+1);assert.equal(c.estado().hechas,i+1)}
}
assert.ok(!c.activo&&c.resumiendo&&!q.servicio&&!q.guia&&!q.carril,'El turno termina y suelta el bus')
assert.ok(arsenal.plata-antes>20000,'Paga al final: '+(arsenal.plata-antes))
assert.equal(c.total.turnos,1);assert.equal(c.total.paradas,plan.length);assert.ok(c.total.pasajeros>=plan.length*4)
assert.equal(JSON.parse(guardado.get('bogotown.troncal')).turnos,1,'Queda guardado')
assert.ok(frenados>0&&c.total.defendidos===frenados,'Hubo atraco y se defendió a los pasajeros');assert.ok(ladrones.every(e=>e.abordo&&!/niñ/i.test(e.persona)),'Los ladrones van a bordo y son adultos')
// Si nadie los defiende, el turno se cae por los heridos.
q=subir(3000);c.alternar();c.estado().pasa[0]='atraco';embarcarTras();for(let n=0;n<70/dt&&c.activo;n++)cuadro()
assert.ok(!c.activo&&dicho.at(-1)==='Hubo demasiados heridos: suspendieron la ruta')
// Pasarse la parada, abandonar el bus y la policía.
q=subir(3000);c.alternar();{const s=c.estado(),k=s.plan[0].k+30,o=posar(r,s.q.d+k);q.d+=k;Object.assign(p,{x:o.x,z:o.z,a:o.a,v:9});cuadro();cuadro();assert.equal(c.estado().omitidas,1);assert.equal(c.estado().i,1)}
p.seat=null;for(let n=0;n<31/dt&&c.activo;n++)cuadro();assert.ok(!c.activo&&!q.servicio,'Botar el bus acaba el turno')
q=subir(3000);c.alternar();const plata=arsenal.plata;ley.estrellas=3;cuadro();assert.ok(!c.activo&&arsenal.plata===plata,'Con la policía encima no pagan')
c.alternar();assert.equal(c.activo,false,'Con la policía detrás no empieza');ley.estrellas=0

// ---- Textos que viajan como datos: todos con versión en inglés ----
const {default:_,...I}=await import(D+'ingles.js'),dic=Object.assign({},...Object.values(I).filter(v=>v&&typeof v==='object'),_??{})
for(const t of [...Object.values(FRASES).flat(),...NIVELES,...R.RANGOS,'Dejar que cante','Que se baje','Comprar','No, gracias'])assert.ok(dic[t],'Falta en inglés: '+t)
console.log(`turnos de TransMilenio: ${puntos-sin}/${puntos} puntos con ruta · turno de ${plan.length} paradas por ${arsenal.plata-antes}`)
