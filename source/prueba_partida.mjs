// node source/prueba_partida.mjs · Las partidas guardadas abren siempre: antiguas, dañadas o de un juego más nuevo.
import assert from 'node:assert/strict'
import {partida,numero} from '../dist/partida.js'
const datos=new Map(),CLAVE='bogotown.arsenal',COPIA='bogotown.respaldo.arsenal'
globalThis.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v)}
let n=0
const abrir=async texto=>{
 if(texto!==undefined){datos.clear();if(texto!==null)datos.set(CLAVE,texto)}
 return (await import('../dist/arsenal.js?abrir='+n++)).arsenal
}
const guardado=()=>JSON.parse(datos.get(CLAVE)),ids=a=>a.propias().map(q=>q.id)

// Partida nueva: queda con versión y sin copia.
let a=await abrir(null);a.sumar(1000)
assert.deepEqual(guardado(),{v:2,plata:1000,armas:['punos'],balas:{},chaleco:0});assert.ok(!datos.has(COPIA))

// La de la versión 8.0.103, sin `v`: nada se pierde, abrir no escribe y lo anterior queda en la copia al guardar.
const vieja='{"plata":50000,"armas":["punos","glock17"],"balas":{"9mm":30},"chaleco":40}'
a=await abrir(vieja)
assert.deepEqual([a.plata,ids(a),a.balas('9mm'),a.chaleco],[50000,['punos','glock17'],30,40])
assert.equal(datos.get(CLAVE),vieja);assert.ok(!datos.has(COPIA))
a.sumar(1000);assert.equal(datos.get(COPIA),vieja)
assert.deepEqual(guardado(),{v:2,...JSON.parse(vieja),plata:51000})
// Si hay que volver a 8.0.103, lee los mismos campos de siempre; al guardar quita la `v` y después se vuelve a entender.
const {v,...sinVersion}=guardado();assert.equal(v,2)
a=await abrir(JSON.stringify(sinVersion));assert.equal(a.plata,51000)
// Ya al día no vuelve a copiar.
a=await abrir(JSON.stringify({v:2,...sinVersion}));a.sumar(1);a.sumar(1);assert.ok(!datos.has(COPIA))

// La plata de las misiones se rescata una vez, y no pisa una billetera en cero.
await abrir(null);datos.set('bogotown.misiones','{"plata":700}')
a=await abrir();assert.equal(a.plata,700);a.pagar(700);a=await abrir();assert.equal(a.plata,0)

// Lo dañado no impide abrir ni arrastra lo demás. Antes, `armas` sin lista dejaba el juego sin arrancar.
for(const [texto,plata,armas] of [
 ['{"plata":5000,"armas":{}}',5000,['punos']],['{"plata":5000,"armas":3}',5000,['punos']],
 ['{"plata":5000,"armas":["uzi",null,7,"uzi"],"balas":[1],"chaleco":"x"}',5000,['punos','uzi']],
 ['{"plata":"5000","armas":["punos"]}',5000,['punos']],['{"plata":-9}',0,['punos']],['{"plata":{}}',0,['punos']],
 ['{"plata":50',0,['punos']],['null',0,['punos']],['[1]',0,['punos']],['7',0,['punos']]]){
 a=await abrir(texto)
 assert.deepEqual([a.plata,ids(a),a.chaleco],[plata,armas,0],texto)
 a.sumar(1000);assert.equal(guardado().plata,plata+1000,texto);assert.equal(datos.get(COPIA),texto)
}
// Un arma que ya no esté en el catálogo no se ofrece, pero se guarda por si vuelve.
a=await abrir('{"plata":5,"armas":["punos","retirada"]}');a.sumar(1)
assert.deepEqual(ids(a),['punos']);assert.ok(guardado().armas.includes('retirada'))

// La de un juego más nuevo se abre y no se toca.
const futura='{"v":99,"plata":8000,"armas":["punos"],"otra":1}'
a=await abrir(futura);assert.equal(a.plata,8000);a.sumar(1000)
assert.equal(a.plata,9000);assert.equal(datos.get(CLAVE),futura);assert.ok(!datos.has(COPIA))

// Los pasos van en orden, desde la versión de cada partida.
const q=partida('bogotown.x',{pasos:[d=>({...d,s:(d.s||'')+'a'}),d=>({...d,s:(d.s||'')+'b'})],validar:d=>({s:d.s||''})})
for(const [texto,s] of [['{}','ab'],['{"v":1}','ab'],['{"v":2}','b'],['{"v":3}',''],['{"v":"2"}','ab'],['{"v":-1}','ab']]){
 datos.set('bogotown.x',texto);assert.equal(q.leer().s,s,texto)
}
assert.deepEqual([numero(' '),numero(null),numero([5]),numero('1e999'),numero(120,100),numero('7')],[0,0,0,0,100,7])

// Lleno o bloqueado, se juega sin guardar.
globalThis.localStorage={getItem:()=>null,setItem(){throw Error('lleno')}}
a=await abrir();a.sumar(5);assert.equal(a.plata,5)
Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('bloqueado')}})
a=await abrir();a.sumar(5);assert.equal(a.plata,5)
console.log('Partidas nuevas, antiguas, dañadas y futuras OK')
