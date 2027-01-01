// node source/prueba_tejo.mjs
// Física y puntaje del tejo (dist/tejoPartido.js): jugadas, tiros inválidos, repetición exacta y dificultad.
import assert from 'node:assert/strict'
import {lanzar,en,greda,brazoEn,destiempo,temblor,azar,BLANCO,CAJA,FONDO,TABLERO,PASO,JUSTO,VAIVEN,PUNTOS,TEJO,RIVALES,METAS,gestoRival,nuevoPartido,anotar} from '../dist/tejoPartido.js'
const {hypot,abs,sqrt,log,cos,PI}=Math
const normal=r=>sqrt(-2*log(Math.max(1e-9,r())))*cos(2*PI*r())

// El mismo gesto da el mismo tiro: con eso el servidor puede repetirlo.
const g={x:.03,z:-.05,tiempo:.02,pulso:1.2,semilla:77}
assert.deepEqual(lanzar(g),lanzar(g))
assert.notDeepEqual(lanzar(g).recorrido,lanzar({...g,semilla:78}).recorrido)

// Miles de tiros: ningún número roto y cada jugada con sus puntos.
const vistas=new Map(),r=azar(5)
for(let i=0;i<20000;i++){
 const t=lanzar({x:normal(r)*.2,z:normal(r)*.3,tiempo:normal(r)*.08,pulso:1+r(),semilla:i})
 assert.ok(t.recorrido.every(Number.isFinite),'recorrido con números')
 assert.ok(t.pasos*PASO<6)
 assert.equal(t.puntos,PUNTOS[t.jugada]??0)
 const tipos=t.eventos.map(e=>e.tipo)
 if(tipos[0]==='tablero'||tipos[0]==='piso')assert.equal(t.puntos,0,'primero el tablero o el piso: no vale')
 if(tipos[0]==='greda'){assert.equal(t.puntos,0,'desde la greda no se gana mecha');assert.ok(t.distancia>=0)}
 if(t.jugada==='embocinada')assert.ok(!tipos.includes('mecha')&&tipos[0]==='hueco')
 if(t.jugada==='moñona')assert.ok(tipos.includes('mecha')&&tipos[0]==='hueco')
 if(t.jugada==='mecha')assert.ok(tipos.includes('mecha'))
 vistas.set(t.jugada??t.invalido??'greda',(vistas.get(t.jugada??t.invalido??'greda')??0)+1)
 // Nunca queda bajo la greda ni dentro del tablero.
 const y=t.recorrido.at(-2),z=t.recorrido.at(-1),x=t.recorrido.at(-3)
 assert.ok(z<=FONDO,'no atraviesa la pared: '+z)
 for(let k=3,R=t.recorrido;k<R.length;k+=3)if(R[k-1]<=BLANCO+CAJA-.019&&R[k+2]>BLANCO+CAJA)assert.ok(abs(R[k])>CAJA-.1||R[k+1]>=TABLERO-.1,'no atraviesa el tablero')
 if(abs(x)<=CAJA&&z>=BLANCO-CAJA&&z<=BLANCO+CAJA)assert.ok(y>greda(z)-.06)
}
for(const k of ['mecha','embocinada','moñona','tablero','afuera','greda'])assert.ok(vistas.get(k)>0,'sale '+k)

// Una mecha que ya explotó no vuelve a explotar.
for(let i=0;i<3000;i++)assert.ok(!lanzar({semilla:i,pulso:.6},[false,false,false,false]).eventos.some(e=>e.tipo==='mecha'))

// Vuelo: 17,5 m en algo más de segundo y medio.
{const t=lanzar({semilla:1,pulso:0});const s=t.eventos[0].paso*PASO;assert.ok(s>1.35&&s<1.8,'tiempo de vuelo '+s)
 const a=[],b=[];en(t,.5,a);en(t,.5+1/60,b);const v=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*60;assert.ok(v>9&&v<15,'velocidad '+v)}

// El brazo es continuo y pasa hacia adelante en el punto justo.
for(let t=0;t<VAIVEN*2;t+=.001)assert.ok(abs(brazoEn(t+.001)-brazoEn(t))<.02)
assert.ok(brazoEn(JUSTO+.01)<brazoEn(JUSTO)&&brazoEn(JUSTO)<-.7)
assert.equal(destiempo(.3),null);assert.ok(abs(destiempo(JUSTO+VAIVEN))<1e-9);assert.ok(temblor(VAIVEN+.1)>temblor(.1))

// Dificultad: metas del spec, con holgura. Quien empieza suelta a destiempo y apunta con error.
function juega({sesgo,tiempo,mano},n=60000){
 const r=azar(9),c={mecha:0,embocinada:0,moñona:0};let puntos=0
 for(let i=0;i<n;i++){
  const t=lanzar({x:normal(r)*mano,z:normal(r)*mano,tiempo:sesgo+normal(r)*tiempo,pulso:1,semilla:i*7+3})
  if(t.jugada)c[t.jugada]++;puntos+=t.puntos
 }
 return {mecha:n/c.mecha,embocinada:n/c.embocinada,moñona:n/c.moñona,serie:puntos/n*10}
}
const nuevo=juega({sesgo:.03,tiempo:.085,mano:.07}),practico=juega({sesgo:0,tiempo:.032,mano:.025})
console.log('Primer día: 1 de cada',Object.entries(nuevo).map(([k,v])=>k+' '+v.toFixed(1)).join(' · '))
console.log('Con práctica: 1 de cada',Object.entries(practico).map(([k,v])=>k+' '+v.toFixed(1)).join(' · '))
assert.ok(nuevo.mecha>3.5&&nuevo.mecha<8);assert.ok(practico.mecha>1.8&&practico.mecha<4)
assert.ok(nuevo.embocinada>20&&practico.embocinada<20);assert.ok(practico.moñona<45&&practico.moñona>12)

// Reglas del partido.
const T=(puntos,distancia=null)=>({puntos,distancia,jugada:null})
{const P=nuevoPartido(9);assert.deepEqual(anotar(P,T(0,.20)),{quien:0,cerrada:false,punto:null});assert.equal(P.turno,1)
 assert.equal(anotar(P,T(0,.10)).punto,1,'la mano es del más cercano');assert.deepEqual(P.puntos,[0,1]);assert.equal(P.turno,1,'empieza quien ganó la mano')
 anotar(P,T(0,.1));assert.equal(anotar(P,T(0,.1)).punto,null,'empate: no hay mano');assert.equal(P.turno,0,'pareja: empieza quien iba de segundo')
 anotar(P,T(0));assert.equal(anotar(P,T(0)).punto,null,'nadie quedó en la greda');assert.deepEqual(P.puntos,[0,1])
 anotar(P,T(0));assert.equal(P.turno,0);assert.equal(anotar(P,T(0,.4)).punto,0,'solo uno quedó en la greda')
 const Q=nuevoPartido(9);anotar(Q,T(3));assert.equal(anotar(Q,T(0,.01)).punto,null,'con jugada no se cuenta la mano');assert.deepEqual(Q.puntos,[3,0])
 const R=nuevoPartido(9);anotar(R,T(9));assert.equal(R.ganador,null,'el otro alcanza a responder');anotar(R,T(9));assert.equal(R.ganador,null,'9 a 9 sigue')
 assert.equal(R.turno,1,'quedó pareja: abre el rival');anotar(R,T(0,.3));anotar(R,T(0,.2));assert.equal(R.ganador,0,'la mano desempata')}
// Partidos enteros: todos terminan, y cada rival gana lo que le toca según con quién juegue.
function enfrentar(yo,rival,meta,n=1500){
 const r=azar(31);let gana=0,tiros=0
 for(let i=0;i<n;i++){
  const P=nuevoPartido(meta,i&1);let m=[true,true,true,true],k=0
  while(P.ganador===null){
   assert.ok(++k<600,'el partido termina')
   const s=(r()*2**31)|0,g=gestoRival(P.turno?rival:yo,s);assert.ok(abs(g.tiempo)<=.22&&abs(g.x)<=.42)
   const t=lanzar(g,m);m=t.mechas;if(anotar(P,t).cerrada)m=[true,true,true,true]
  }
  gana+=P.ganador===0;tiros+=k
 }
 return {gana:gana/n,tiros:tiros/n}
}
const NUEVO={sesgo:.03,tiempo:.085,mano:.07},PRACTICO={sesgo:0,tiempo:.032,mano:.025},tabla={}
for(const R of RIVALES)for(const [k,yo] of Object.entries({nuevo:NUEVO,'práctico':PRACTICO}))tabla[R.nombre+' · '+k]=enfrentar(yo,R,METAS[0])
for(const [k,v] of Object.entries(tabla))console.log(k.padEnd(24),'gana',(v.gana*100).toFixed(0)+' %','·',v.tiros.toFixed(1),'tiros')
const g1=k=>tabla[k].gana
assert.ok(g1('Doña Marlén · nuevo')>.5,'el primer rival se le gana el primer día')
assert.ok(g1('Doña Marlén · nuevo')>g1('Wilson · nuevo')&&g1('Wilson · nuevo')>g1('Don Álvaro · nuevo'))
assert.ok(g1('Don Álvaro · práctico')>.35&&g1('Don Álvaro · práctico')<.65,'con práctica, Don Álvaro es parejo')
console.log('Tejo en orden',Object.fromEntries(vistas))
