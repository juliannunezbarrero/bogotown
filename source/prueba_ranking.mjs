// Ranking del tejo: el puntaje lo cuenta el servidor, cada serie sirve una vez, la semana es la de Bogotá y nadie ve el código de otro.
import assert from 'node:assert/strict'
import servidor,{semana} from '../servidor-tejo/src/index.js'
import {apodoLimpio} from '../servidor-tejo/src/apodo.js'
import {lanzar,azar,reponerEnSerie,contarSerie,TIROS} from '../dist/tejoPartido.js'
import {base} from './ranking_local.mjs'
const TEJO=base();let reloj=Date.UTC(2027,0,6,15)
const env={TEJO,AHORA:()=>reloj}
const pedir=async(ruta,cuerpo={},{origen='https://bogo.town',metodo='POST',e=env}={})=>{
 const r=await servidor.fetch(new Request('https://tejo.bogo.town'+ruta,{method:metodo,headers:{origin:origen},...(metodo==='POST'?{body:typeof cuerpo==='string'?cuerpo:JSON.stringify(cuerpo)}:{})}),e)
 return {estado:r.status,cors:r.headers.get('access-control-allow-origin'),...(r.headers.get('content-type')?await r.json():{})}
}
// Juega como el juego: una por una, con las mechas que quedan.
function jugar(semilla,pulso,suerte){
 const r=azar(suerte),tiros=[];let mechas=[true,true,true,true],puntos=0
 for(let i=0;i<TIROS;i++){
  const t=[(r()-.5)*pulso,(r()-.5)*pulso,(r()-.5)*pulso*.6,1+.35*(r()*3|0)],q=lanzar({x:t[0],z:t[1],tiempo:t[2],pulso:t[3],semilla:semilla+i+1},mechas)
  puntos+=q.puntos;mechas=reponerEnSerie(q.mechas);tiros.push(t)
 }
 return {tiros,puntos}
}
const codigo=n=>n.toString(16).padStart(32,'0')
async function serie(n,apodo,pulso=.06,mas={}){
 const s=await pedir('/serie');assert.equal(s.estado,200);reloj+=60000
 const j=jugar(s.semilla,pulso,n*7+reloj%1000);return {j,s,r:await pedir('/marca',{serie:s.id,codigo:codigo(n),apodo,cancha:'embajada',tiros:j.tiros,...mas})}
}
// 1. Mismo puntaje que el juego, aunque digan otro.
for(let i=0;i<25;i++){const {j,r}=await serie(1,'Ana',.05+.01*i,{puntos:90});assert.equal(r.estado,200);assert.equal(r.puntos,j.puntos,'el servidor cuenta lo mismo que el juego')}
// 2. Una serie sirve una vez; ni vencida, ni recién pedida, ni inventada.
{const {s,j}=await serie(1,'Ana'),q={serie:s.id,codigo:codigo(1),apodo:'Ana',cancha:'embajada',tiros:j.tiros}
 assert.equal((await pedir('/marca',q)).estado,409,'repetida')
 const t=await pedir('/serie');assert.equal((await pedir('/marca',{...q,serie:t.id})).estado,409,'diez tiros en cero segundos')
 reloj+=3600001;assert.equal((await pedir('/marca',{...q,serie:t.id})).estado,409,'vencida')
 assert.equal((await pedir('/marca',{...q,serie:crypto.randomUUID()})).estado,409,'inventada')
 // Dos envíos a la vez: entra uno.
 const d=await pedir('/serie');reloj+=60000
 assert.deepEqual((await Promise.all([1,2].map(()=>pedir('/marca',{...q,serie:d.id})))).map(r=>r.estado).sort(),[200,409])}
// 3. Tiros que no salen de una mano.
{const ok=Array.from({length:10},()=>[0,0,0,1]);assert.notEqual(contarSerie(ok,5),null)
 for(const malo of [null,[],ok.slice(1),[...ok,ok[0]],[[2,0,0,1],...ok.slice(1)],[[0,0,.5,1],...ok.slice(1)],[[0,0,0,0],...ok.slice(1)],[[0,0,0,1.2],...ok.slice(1)],[['0',0,0,1],...ok.slice(1)],[[null,0,0,1],...ok.slice(1)],[{},...ok.slice(1)]]){
  assert.equal(contarSerie(malo,5),null);const s=await pedir('/serie');reloj+=60000
  assert.equal((await pedir('/marca',{serie:s.id,codigo:codigo(1),apodo:'Ana',cancha:'embajada',tiros:malo})).estado,400)}}
// 4. Puestos, empates y repetidos.
{for(let n=2;n<16;n++)await serie(n,n<4?'Juan':'J'+n,.02*n)
 const v=await pedir('/tabla',{codigo:codigo(15)});assert.equal(v.estado,200);assert.equal(v.tabla.length,10)
 assert.ok(v.tabla.every((f,i)=>!i||v.tabla[i-1].puntos>=f.puntos),'de mayor a menor')
 const todos=TEJO.db.prepare('SELECT jugador,puntos FROM marcas ORDER BY puntos DESC,fecha,jugador').all()
 for(let n=1;n<16;n++){const q=await pedir('/tabla',{codigo:codigo(n)});if(!q.yo)continue
  const num=TEJO.db.prepare('SELECT numero FROM jugadores ORDER BY numero').all()[n-1].numero,i=todos.findIndex(f=>f.jugador===num)
  assert.equal(q.yo.puesto,i+1);assert.equal(q.yo.falta,i?todos[i-1].puntos-todos[i].puntos+1:undefined);assert.equal(q.tabla.findIndex(f=>f.yo),i<10?i:-1)}
 const juanes=v.tabla.filter(f=>f.apodo.startsWith('Juan'));assert.equal(juanes.length,2);assert.ok(juanes.every(f=>/^Juan #\d+$/.test(f.apodo)))
 assert.equal(v.duros.embajada.puntos,v.tabla[0].puntos)
 // Nadie recibe códigos ni huellas, y la base no guarda el código.
 assert.ok(!/huella|codigo|numero/.test(JSON.stringify(v)));assert.ok(!JSON.stringify(TEJO.db.prepare('SELECT * FROM jugadores').all()).includes(codigo(2)))}
// 5. Una serie peor no baja la marca, y el apodo se puede cambiar.
{const antes=(await pedir('/tabla',{codigo:codigo(2)})).yo.puntos,{r}=await serie(2,'Juana',.7);assert.equal(r.yo.puntos,antes);assert.ok(r.tabla.some(f=>f.apodo==='Juana'&&f.yo))}
// 6. Apodos.
for(const [v,ok] of [['Ana',1],['  María   José ',1],['El Computador',1],['Ñoño_27',1],['Penélope',1],['Disputa',1],['Graper',1],['a',0],['x'.repeat(19),0],['<b>hola</b>',0],['hp',0],['H1juepu7a',0],['g.o.n.o.r.r.e.a',0],['\u202eana',0],['...',0],[7,0],[undefined,0]])assert.equal(!!apodoLimpio(v),!!ok,String(v))
assert.equal(apodoLimpio('  María   José '),'María José')
{const s=await pedir('/serie');reloj+=60000;const q={serie:s.id,codigo:codigo(3),cancha:'embajada',tiros:jugar(s.semilla,.05,3).tiros}
 const m=await pedir('/marca',{...q,apodo:'hp'});assert.deepEqual([m.estado,m.error],[422,'apodo']);assert.equal((await pedir('/marca',{...q,apodo:'Juan'})).estado,200,'un apodo malo no bota la serie')}
// 7. La semana cambia el lunes a medianoche en Bogotá, y vuelve a empezar.
assert.equal(semana(Date.UTC(2027,0,11,4,59)),'2027-01-04');assert.equal(semana(Date.UTC(2027,0,11,5)),'2027-01-11');assert.equal(semana(Date.UTC(2027,0,1,12)),'2026-12-28')
reloj=Date.UTC(2027,0,11,5);{const v=await pedir('/tabla',{codigo:codigo(2)});assert.deepEqual([v.tabla,v.yo,v.duros],[[],null,{}])}
// 8. Borrarse, y la limpieza a las ocho semanas.
await serie(4,'J4',.02);assert.equal((await pedir('/borrar',{codigo:codigo(4)})).estado,200);assert.equal((await pedir('/tabla',{codigo:codigo(4)})).yo,null)
{const cuantos=t=>TEJO.db.prepare('SELECT count(*) n FROM '+t).get().n;await pedir('/serie');assert.ok(cuantos('marcas')>5)
 await servidor.scheduled({},env);assert.ok(cuantos('marcas')>5,'lo reciente se queda');reloj+=64*864e5;await servidor.scheduled({},env);assert.deepEqual(['marcas','jugadores','series'].map(cuantos),[0,0,0])}
// 9. Lo que no es el juego, y la base caída.
assert.equal((await pedir('/tabla',{},{origen:'https://otro.com'})).estado,403);assert.equal((await pedir('/tabla',{},{origen:'http://localhost:8018'})).estado,403);assert.equal((await pedir('/tabla',{},{metodo:'GET'})).estado,405);assert.equal((await pedir('/otra')).estado,404)
assert.equal((await pedir('/tabla','x'.repeat(5000))).estado,413);assert.equal((await pedir('/tabla','{')).estado,400);assert.equal((await pedir('/tabla','[]')).estado,400)
{const v=await pedir('/tabla',{},{e:{TEJO:{prepare(){throw Error('caída')}}}});assert.deepEqual([v.estado,v.cors],[503,'https://bogo.town'])}
assert.equal((await pedir('/tabla',{},{e:{...env,FRENO:{limit:async()=>({success:false})}}})).estado,429)
console.log('Ranking en orden')
