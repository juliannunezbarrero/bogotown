// node source/prueba_cedula.mjs
// La cédula del jugador (servidor/src/cedula.js): registro, clave, una sola sesión, pagos que pone el servidor, temporadas y
// cosas con un solo dueño. Y que los precios del servidor sean los del juego.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Cuenta,Registro} from '../servidor/src/cedula.js'
import {EN_LINEA,MISIONES,PRECIOS,TRABAJOS,finTemporada,regla,temporada} from '../servidor/src/reglas.js'

const leer=f=>readFileSync(new URL('../dist/'+f+'.js',import.meta.url),'utf8')
const clave='a'.repeat(64),otra='b'.repeat(64),numero='48271936'
const NOCHE=Date.UTC(2027,0,10,15)
let reloj=NOCHE
const disco=()=>{const m=new Map();return {m,get:k=>structuredClone(m.get(k)),put(k,v){m.set(k,structuredClone(v))}}}
const abrir=d=>new Cuenta(d.get('cuenta'),c=>d.put('cuenta',c),()=>reloj)

// ---- Los números del servidor son los del juego ----
{
 const misiones=Object.fromEntries([...leer('misiones').matchAll(/\{id:'(\w+)',titulo:'[^']*',pago:(\d+)/g)].map(m=>[m[1],+m[2]]))
 assert.deepEqual(Object.fromEntries(Object.entries(MISIONES).map(([k,[n]])=>[k,n])),misiones,'pagos de las misiones')
 const t=leer('trabajos')
 for(const [id,[base,metro]] of Object.entries(TRABAJOS)){
  const m=t.match(id==='encomienda'?/ENCOMIENDA=\{nombre:'[^']*',base:(\d+),metro:(\d+)/:new RegExp(` ${id}:\\{nombre:'[^']*',base:(\\d+),metro:(\\d+)`))
  assert.deepEqual([+m[1],+m[2]],[base,metro],'paga de '+id)
 }
 const red=leer('multijugador')
 assert.equal(+red.match(/PREMIO=(\d+)/)[1],EN_LINEA.baja[0]);assert.equal(+red.match(/arsenal\.sumar\((\d+)/)[1],EN_LINEA.partida[0])
 const precios={}
 for(const m of leer('arsenal').matchAll(/\{id:'(\w+)',nombre:[^\n]*?precio:(\d+)/g))precios['arma:'+m[1]]=+m[2]
 for(const m of leer('ropero').matchAll(/\{id:'(\w+)',nombre:[^\n]*?precio:(\d+)/g))precios['pinta:'+m[1]]=+m[2]
 for(const m of leer('casas').matchAll(/\{id:'(\w+)',nombre:[^\n]*?precio:(\d+)/g))precios['casa:'+m[1]]=+m[2]
 assert.deepEqual(PRECIOS,precios,'precios de armas, pintas y casas')
}

// ---- Temporadas de dos meses, con la hora de Bogotá ----
assert.equal(temporada(Date.UTC(2027,0,1,4,59)),'2026-6','a las 11:59 p. m. del 31 sigue la anterior')
assert.equal(temporada(Date.UTC(2027,0,1,5)),'2027-1')
assert.equal(new Set([...Array(12)].map((_,m)=>temporada(Date.UTC(2027,m,15)))).size,6,'seis al año')
assert.equal(finTemporada(NOCHE),Date.UTC(2027,2,1,5))

// ---- Registro, clave y sesión ----
const d=disco();let q=abrir(d)
assert.equal((await q.entrar({clave})).estado,401);assert.equal(d.m.size,0,'preguntar por un número sin registrar no escribe nada')
assert.equal((await q.crear({numero:'0123',clave})).estado,400)
const alta=await q.crear({numero,clave,nombre:' Ana\u0007 '})
assert.equal(alta.estado,200);assert.equal(alta.cuenta.nombre,'Ana');assert.equal(alta.cuenta.plata,0);assert.match(alta.rescate,/^[0-9a-hjkmnp-tv-z]{16}$/)
assert.equal((await q.crear({numero,clave:otra})).estado,409,'un número es de una sola persona')
{const v=abrir(disco()),dos=await Promise.all([v.crear({numero,clave}),v.crear({numero,clave:otra})]);assert.deepEqual(dos.map(r=>r.estado).sort(),[200,409],'ni al tiempo')}
{const todo=JSON.stringify(d.m.get('cuenta'));for(const x of [clave,alta.ficha,alta.rescate])assert(!todo.includes(x),'se guardan huellas, no secretos')}

q=abrir(d) // el objeto se durmió y volvió
const casa=await q.entrar({clave});assert.equal(casa.estado,200)
assert.equal((await q.guardar({ficha:alta.ficha,eventos:[]})).estado,401,'entrar en otro equipo cierra la sesión anterior')
assert.equal((await q.guardar({ficha:casa.ficha,temporada:'2027-1',eventos:[]})).estado,200)

// Adivinar: cinco intentos y a esperar, aunque lleguen mil a la vez.
{
 const r=await Promise.all([...Array(1000)].map(()=>q.entrar({clave:otra})))
 assert.equal(r.filter(x=>x.estado===401).length,5);assert.equal(r.filter(x=>x.estado===429).length,995)
 assert.equal((await q.entrar({clave})).estado,429,'tampoco con la buena mientras espera')
 assert.equal((await q.guardar({ficha:casa.ficha,temporada:'2027-1',eventos:[]})).estado,200,'a quien ya está jugando no lo sacan')
 reloj+=31e3;assert.equal((await q.entrar({clave:otra})).estado,401);assert.equal((await q.entrar({clave})).estado,429)
 reloj+=61e3
}
for(let i=0;i<6;i++){assert.equal((await q.rescatar({rescate:'0'.repeat(16),clave})).estado,401);await q.entrar({clave:otra})}
assert.equal((await q.entrar({clave})).estado,429)
// La primera respuesta se pierde en el camino: el código que la persona tiene todavía sirve, aun con la clave bloqueada por otro.
assert.equal((await q.rescatar({rescate:alta.rescate,clave:otra})).estado,200)
const rescate=await q.rescatar({rescate:alta.rescate,clave:otra});assert.equal(rescate.estado,200)
assert.equal((await q.guardar({ficha:rescate.ficha,temporada:'2027-1',eventos:[]})).estado,200)
assert.equal((await q.entrar({clave})).estado,401,'la clave olvidada ya no abre');assert.equal((await q.rescatar({rescate:alta.rescate,clave})).estado,401,'usada la ficha nueva, el código viejo ya no')
let ficha=(await q.entrar({clave:otra})).ficha
const guardar=(eventos,mas={})=>{reloj+=2e3;return q.guardar({ficha,temporada:temporada(reloj),eventos,...mas})}

// ---- La plata la pone el servidor ----
let r=await guardar([[1,'mision:paseo',5000]]);assert.equal(r.cuenta.plata,5000)
r=await guardar([[1,'mision:paseo',5000]]);assert.equal(r.cuenta.plata,5000,'un aviso repetido se paga una vez')
r=await guardar([[2,'mision:paseo',9e9],[3,'regalo',1e6],[4,'baja:x',1e6],[5,'trabajo:taxi:__proto__',1e9],[6,'constructor',1e9]])
assert.equal(r.cuenta.plata,5000+5000+regla('trabajo:taxi').max,'paga lo de la tabla y no lo que diga el navegador')
r=await guardar([[7,'arma:ak47',-1]]);assert(!r.cuenta.cosas.includes('arma:ak47'),'sin plata no hay arma')
r=await guardar([[8,'arma:model10',-1]]);assert(r.cuenta.cosas.includes('arma:model10'));assert.equal(r.cuenta.plata,16300-12000,'y se cobra el precio de verdad')
{const v=abrir(disco());const f=(await v.crear({numero,clave})).ficha,x=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:[[1,'mision:paseo',5000],[2,'arma:nueva',-4000],[3,'arma:nueva',-1],[4,'casa:lagartos',-1]]})
 assert.deepEqual([x.cuenta.plata,x.cuenta.cosas],[1000,['arma:nueva']],'lo que el servidor aún no conoce se cobra una vez')}
r=await guardar([[9,'gasto',-99999]]);assert.equal(r.cuenta.plata,0)
assert.equal((await abrir(disco()).crear({numero:[numero],clave})).estado,400,'una lista no es un número');assert.deepEqual((await guardar([[9,['arma:model10'],-1]])).cuenta.cosas,r.cuenta.cosas)
r=await guardar([[10,'mision:paseo',NaN],['x'],null,[11,'mision:paseo',1.5]]);assert.equal(r.cuenta.plata,0);assert.equal(r.cuenta.ultimo,9)
assert.equal((await guardar([],{datos:{arsenal:{balas:{'9mm':30}}}})).cuenta.datos.arsenal.balas['9mm'],30)
assert.equal((await guardar([],{datos:{x:'x'.repeat(7000)}})).cuenta.datos.arsenal.balas['9mm'],30,'lo enorme no entra')

// Un programa que inventa sin parar lo que mejor paga gana lo de quien juega rápido, no más. Ninguna misión puede ser un atajo.
for(const id of [...Object.keys(MISIONES),'futura']){const {max,seg}=regla('mision:'+id);assert(max/seg<=500,id+' paga demasiado por segundo')}
{
 const v=abrir(disco());const f=(await v.crear({numero,clave})).ficha;let i=0,ultimo=0,fin=0
 const todos=[...Object.keys(MISIONES).map(k=>'mision:'+k),...Object.keys(EN_LINEA),...Object.keys(TRABAJOS).flatMap(k=>[300,1300,5000,15000,99999].map(m=>`trabajo:${k}:${m}`))]
 const pago=k=>regla(k).max/regla(k).seg,motivo=todos.sort((a,b)=>pago(b)-pago(a))[0],desde=reloj,mejor=regla(motivo);let veces=0
 assert(pago(motivo)<=660,motivo)
 for(let s=0;s<20*3600;s+=60){
  reloj+=60e3
  const x=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:[...Array(100)].map((_,k)=>[ultimo+k+1,motivo,1e9])})
  ultimo=x.cuenta.ultimo;fin=v.c.ganado;veces++
 }
 const dias=2,limite=dias*Math.ceil(3*3600/mejor.seg)*mejor.max
 assert(fin<=limite,`trampa: ${fin} de ${limite}`);assert(fin>0&&veces===1200)
 console.log(`Trampa automática durante 20 h con ${motivo}: $${fin.toLocaleString('es-CO')} (${Math.round(mejor.max/mejor.seg*3600).toLocaleString('es-CO')} por hora como mucho)`)
 reloj=desde
}
// Quien juega de verdad cobra todo, también lo que hizo un rato sin conexión.
{
 const v=abrir(disco());const f=(await v.crear({numero,clave})).ficha,cola=[];let n=0,suma=0
 for(let k=0;k<20;k++){reloj+=150e3;cola.push([++n,'trabajo:taxi:900',18000]);suma+=18000}
 const x=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:cola})
 assert.equal(x.cuenta.plata,suma);assert(!x.espera&&!x.tope)
}
// Pasado el límite del día no se paga, y dice cuánto fue para que el juego muestre a la DIAN. Al otro día vuelve a pagar.
{
 const v=abrir(disco());const f=(await v.crear({numero,clave})).ficha;let n=0,ganado=0,retenido=0
 const una=async()=>{reloj+=70e3;const x=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:[[++n,'mision:vigilancia',24000]]});retenido+=x.tope;ganado=x.cuenta.plata;return x}
 const inicio=reloj;for(let k=0;k<180;k++)assert.equal((await una()).tope,0)
 assert.equal((await una()).tope,24000);assert.equal((await una()).tope,24000);assert.equal(ganado,180*24000);assert.equal(retenido,48000)
 reloj+=864e5;assert.equal((await una()).tope,0);assert.equal(ganado,181*24000);reloj=inicio
}
// Con el tiempo agotado espera su turno; no se pierde.
{
 const v=abrir(disco());const f=(await v.crear({numero,clave})).ficha,cola=[...Array(30)].map((_,k)=>[k+1,'mision:vigilancia',24000])
 const x=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:cola});assert(x.espera);assert.equal(x.cuenta.ultimo,10)
 reloj+=1300e3;const y=await v.guardar({ficha:f,temporada:temporada(reloj),eventos:cola.slice(10)});assert.equal(y.cuenta.plata,30*24000)
}

// ---- Cambio de temporada ----
await guardar([[20,'mision:norte',30000]])
const antes=q.estado()
reloj=finTemporada(reloj)+1000
r=await q.guardar({ficha,temporada:antes.temporada,eventos:[[21,'mision:norte',30000]],datos:{viejo:1}})
assert.equal(r.estado,200,'la cédula y la sesión siguen');assert.equal(r.cuenta.temporada,'2027-2');assert.equal(r.cuenta.plata,0);assert.deepEqual(r.cuenta.cosas,[]);assert.deepEqual(r.cuenta.datos,{})
r=await q.guardar({ficha,temporada:antes.temporada,eventos:[[22,'mision:paseo',5000,1]],datos:{viejo:1}});assert.equal(r.cuenta.plata,5000,'lo jugado después del cambio, sin saberlo, sí cuenta');assert.deepEqual(r.cuenta.datos,{})
r=await guardar([[23,'gasto',-5000]]);reloj+=1
assert.equal(r.cuenta.ultimo,23);assert.equal(r.cuenta.pasadas.at(-1).plata,antes.plata,'queda el recuerdo')

// ---- Cosas con un solo dueño en toda la ciudad ----
{
 const catalogo={'lote:93':50000},catastro=new Registro(disco()),gente=[]
 for(const n of ['11111111','22222222']){
  const v=abrir(disco());const f=(await v.crear({numero:n,clave,nombre:'J'+n[0]})).ficha
  await v.guardar({ficha:f,temporada:temporada(reloj),eventos:[[1,'mision:norte',30000],[2,'mision:norte',30000]]});gente.push(v)
 }
 const [a,b]=gente
 assert.equal(a.reservar('lote:94',catalogo).estado,404)
 assert.equal(a.reservar('lote:93',catalogo),null);assert.equal(b.reservar('lote:93',catalogo),null,'los dos lo piden a la vez, en salas distintas')
 assert.equal(a.reservar('lote:93',catalogo).estado,409,'una compra a la vez')
 const pedir=v=>v.cerrarReserva(v.c.reserva,catastro.tomar(v.c.reserva.cosa,v.c.numero,v.c.nombre))
 // La primera respuesta de b se pierde en el camino y la vuelve a pedir: mismo resultado.
 catastro.tomar('lote:93',b.c.numero,b.c.nombre)
 assert.equal(pedir(b),true);assert.equal(pedir(a),false)
 assert.equal(b.c.plata,10000);assert.equal(a.c.plata,60000,'al que no alcanzó le vuelve la plata')
 assert.deepEqual(catastro.quien(['lote:93','lote:95']),{'lote:93':'J2','lote:95':null})
 assert.equal(b.reservar('lote:93',catalogo).estado,404,'ya es suyo')
 // Una respuesta atrasada no cierra la compra siguiente.
 const barato={'lote:1':10,'lote:2':10},d1=a.reservar('lote:1',barato),r1=a.c.reserva;assert.equal(d1,null)
 const dueño=catastro.tomar('lote:1',a.c.numero,'J1');assert.equal(a.cerrarReserva(r1,dueño),true)
 catastro.tomar('lote:2',b.c.numero,'J2');a.reservar('lote:2',barato);const r2=a.c.reserva
 assert.equal(a.cerrarReserva(r1,dueño),true,'la atrasada responde por la suya');assert.equal(a.c.reserva,r2)
 assert.equal(a.cerrarReserva(r2,catastro.tomar('lote:2',a.c.numero,'J1')),false);assert.deepEqual(a.c.cosas,['lote:1']);assert.equal(a.c.plata,60000-10)
}

// ---- En el navegador (dist/cedula.js) ----
{
 const cajon=new Map([['bogotown.arsenal','{"plata":777,"armas":["punos","uzi"],"balas":{"9mm":12},"chaleco":40}'],['bogotown.casas','{"propias":["niza"],"ultima":"niza","garajes":{"niza":[null]}}']])
 globalThis.Storage=class{getItem(k){return cajon.get(k)??null}setItem(k,v){cajon.set(k,String(v))}removeItem(k){cajon.delete(k)}}
 Object.defineProperty(globalThis,'localStorage',{value:new Storage(),configurable:true})
 const original=Storage.prototype.setItem,avisos=[];let alGuardar=[]
 globalThis.addEventListener=(t,f)=>{if(t==='storage')alGuardar.push(f)}
 const otraPestaña=(k,v)=>{cajon.set(k,v);for(const f of alGuardar)f({key:k})}
 const elemento=()=>({style:{},append(){},appendChild(){},before(){},setAttribute(){},addEventListener(){},querySelector:()=>elemento(),insertAdjacentHTML(){}})
 globalThis.document={createElement:elemento,head:elemento(),querySelector:()=>null,addEventListener(){}}
 const {cedula,claveDebil,derivar,leerNumero,mostrarNumero,nuevoNumero,recoger,repartir}=await import('../dist/cedula.js')
 const {arsenal}=await import('../dist/arsenal.js')
 for(let i=0;i<200;i++){const n=nuevoNumero();assert.equal(leerNumero(mostrarNumero(n)),n)}
 for(const n of ['','BOG-0123-4567','1234567','1020304050'])assert.equal(leerNumero(n),null,n)
 for(const c of ['corta','aaaaaaaaaa','12345678','bogotown2027','xx48271936'])assert(claveDebil(c,numero),c)
 assert(!claveDebil('ajiaco con pollo',numero))
 assert.match(await derivar('ajiaco con pollo',numero),/^[0-9a-f]{64}$/)
 // Lo del juego va y vuelve igual, y la plata nunca sale de aquí como un dato.
 const {datos,cosas}=recoger();assert.deepEqual(cosas,['arma:punos','arma:uzi','casa:niza']);assert(!JSON.stringify(datos).includes('777'))
 const vuelta=repartir({plata:5,cosas,datos});assert.deepEqual(vuelta.arsenal,{balas:{'9mm':12},chaleco:40,armas:['punos','uzi'],plata:5});assert.deepEqual(vuelta.casas.propias,['niza'])
 // Sin cédula no se llama a nadie; con ella va cada movimiento con su motivo, y lo que no llega se repite.
 const pedidos=[];let red=true
 const pedir=async(url,{body})=>{pedidos.push(JSON.parse(body));if(!red)throw Error('sin red');const m=pedidos.at(-1);return {status:200,json:async()=>({cuenta:{temporada:'2027-1',plata:777+m.eventos.reduce((a,[,,n])=>a+n,0),cosas:['arma:uzi','casa:niza'],ultimo:m.eventos.at(-1)?.[0]??0}})}}
 const armar=()=>cedula({hud:elemento(),say(){},gente:{crear:q=>q,abrir(){},soltar(){}},ir(){},pedir,recargar(){assert.fail('no había que recargar')}})
 await armar().guardar();assert.equal(pedidos.length,0,'jugar sin cédula sigue igual')
 cajon.set('bogotown.cedula',JSON.stringify({numero,ficha:clave,temporada:'2027-1',ultimo:0,cola:[]}))
 const c=armar();await c.guardar();red=false
 arsenal.sumar(5000,'mision:paseo');arsenal.pagar(700);await c.guardar();red=true;await c.guardar()
 assert.deepEqual(pedidos.at(-1).eventos,[[1,'mision:paseo',5000],[2,'gasto',-700]]);assert.deepEqual(pedidos.at(-2).eventos,pedidos.at(-1).eventos)
 const van=pedidos.length;await c.guardar();assert.equal(pedidos.length,van,'sin novedades no se gasta una petición')

 // Una sola partida a la vez en este navegador. guion() contesta como el servidor; cada caso empieza con su propia pestaña.
 const caso=async({sesion,invitado,juego},contestar)=>{
  cajon.clear();for(const f of alGuardar)f({key:'bogotown.cedula'}) // las pestañas del caso anterior ya no cuentan
  Storage.prototype.setItem=original;alGuardar=[];avisos.length=0
  const est={plata:0,recargas:0}
  if(sesion)cajon.set('bogotown.cedula',JSON.stringify({numero,ficha:clave,temporada:'2027-1',ultimo:0,cola:[],...sesion}))
  if(invitado)cajon.set('bogotown.invitado',JSON.stringify({arsenal:invitado}))
  cajon.set('bogotown.arsenal',JSON.stringify(juego??{plata:0}))
  arsenal.cuadrar(juego?.plata??0)
  est.c=cedula({hud:elemento(),say:t=>avisos.push(t),gente:{crear:q=>q,abrir(){},soltar(){}},ir(){},recargar(){est.recargas++},pedir:async(url,{body})=>{const r=contestar(JSON.parse(body),est);if(!r)throw Error('sin red');return {status:r.estado??200,json:async()=>r}}})
  await est.c.guardar();return est
 }
 const cuenta=(m,mas)=>({cuenta:{temporada:'2027-1',fin:Date.now()+1e9,plata:0,cosas:['arma:uzi'],datos:{},ultimo:m.eventos.at(-1)?.[0]??0,pasadas:[],...mas}})
 const plata=()=>JSON.parse(cajon.get('bogotown.arsenal')).plata
 {// Entraron en otro equipo: vuelve la partida sin cédula y un disparo de última hora no la pisa.
  let echar=false;const e=await caso({sesion:{},invitado:{plata:777}},m=>echar?{estado:401}:cuenta(m))
  arsenal.sumar(5000,'mision:paseo');echar=true;await e.c.guardar()
  assert.equal(e.recargas,1);assert.equal(plata(),777);arsenal.sumar(1);assert.equal(plata(),777,'la partida que se va ya no escribe')
  assert.equal(cajon.has('bogotown.cedula'),false);assert.equal(cajon.has('bogotown.invitado'),false)
 }
 {// Otra pestaña abrió la misma cédula: esta sigue andando, pero no escribe ni manda nada.
  let n=0;const e=await caso({sesion:{},invitado:{plata:777}},m=>(n++,cuenta(m)))
  const antes=n;otraPestaña('bogotown.cedula',JSON.stringify({numero,ficha:clave,pestaña:'99999999',cola:[]}));cajon.set('bogotown.arsenal','{"plata":42}')
  arsenal.sumar(5000,'mision:paseo');await e.c.guardar();assert.equal(plata(),42);assert.equal(n,antes);assert.equal(e.recargas,0,'no le quita la partida a la otra');assert.equal(avisos.length,1)
 }
 {// Una pestaña sin cédula, y en otra entran con una.
  const e=await caso({juego:{plata:777}},()=>assert.fail('sin cédula no se llama a nadie'))
  arsenal.sumar(3);assert.equal(plata(),780,'sin cédula se sigue guardando');cajon.set('bogotown.arsenal','{"plata":42}');otraPestaña('bogotown.cedula',JSON.stringify({numero,ficha:clave,cola:[]}))
  arsenal.sumar(5);assert.equal(plata(),42);otraPestaña('bogotown.ropero','{}');assert.equal(e.recargas,0)
 }
 {// La temporada se acabó con la pestaña quieta, y alguien jugó antes de enterarse.
  let nueva=false;const e=await caso({sesion:{}},m=>nueva?cuenta(m,{temporada:'2027-2',plata:m.eventos.filter(q=>q[3]===1).length*5000}):cuenta(m,{fin:Date.now()-1}))
  nueva=true;arsenal.sumar(5000,'mision:paseo');assert.deepEqual(JSON.parse(cajon.get('bogotown.cedula')).cola,[[1,'mision:paseo',5000,1]])
  await e.c.guardar();assert.equal(plata(),5000);assert.equal(e.recargas,1);assert.equal(JSON.parse(cajon.get('bogotown.cedula')).temporada,'2027-2')
 }
 {// La DIAN: el saldo vuelve al del servidor y el recibo dice cuánto se quedó en la ciudad.
  const antes=document.createElement,hechos=[];document.createElement=t=>{const q=antes(t);hechos.push(q);return q}
  const e=await caso({sesion:{}},m=>({...cuenta(m,{plata:100}),tope:m.eventos.length*24000})),recibo=hechos.find(q=>q.id==='dian')
  arsenal.sumar(24000,'mision:vigilancia');await e.c.guardar();assert.equal(plata(),100);assert.equal(recibo.hidden,false);assert(recibo.innerHTML.includes('DIAN')&&/24[.,]000/.test(recibo.innerHTML),recibo.innerHTML)
  document.createElement=antes
 }
 {let n=0;const e=await caso({sesion:{}},m=>(n++,cuenta(m,{fin:Date.now()-1})));const antes=n;await e.c.guardar();assert.equal(n,antes+1,'pasada la fecha pregunta aunque no haya novedades')}
 Storage.prototype.setItem=original
}
console.log('Cédula: registro, clave, sesión única, pagos, temporadas y catastro OK')
