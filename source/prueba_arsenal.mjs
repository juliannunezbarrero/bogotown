// node source/prueba_arsenal.mjs · La billetera, las armas y la munición, y que sigan ahí al volver a abrir el juego.
import assert from 'node:assert/strict'
const datos=new Map(),CLAVE='bogotown.arsenal'
globalThis.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v)}
let n=0
// Cada consulta distinta vuelve a evaluar el módulo, como al recargar la página.
const abrir=async()=>(await import('../dist/arsenal.js?abrir='+n++)).arsenal

// Partida nueva.
let a=await abrir()
assert.deepEqual([a.plata,a.chaleco,a.propias().map(q=>q.id)],[0,0,['punos']])
assert.equal(a.pagar(1),false);assert.ok(a.comprar('glock17'));assert.ok(a.comprar('nohay'))
assert.equal(a.plata,0)

// Comprar cobra una vez, entrega un paquete de munición y avisa a quien escucha.
let avisos=0;a.alCambiar(()=>avisos++)
a.sumar(100000);assert.equal(a.comprar('glock17'),null);assert.ok(a.comprar('glock17'))
assert.equal(a.comprarBalas('9mm'),null);assert.equal(a.comprarChaleco(),null);assert.ok(a.comprarChaleco())
assert.deepEqual([a.plata,a.balas('9mm'),a.chaleco,avisos],[43000,60,100,4])
assert.ok(a.usar('9mm'));assert.equal(a.usar('.50'),false);assert.equal(a.usar(undefined),true)
assert.equal(a.gastarChaleco(30),30);assert.equal(a.gastarChaleco(200),70)

// Todo sigue igual al volver a abrir.
a=await abrir()
assert.deepEqual([a.plata,a.balas('9mm'),a.chaleco,a.propias().map(q=>q.id)],[43000,59,0,['punos','glock17']])

// La plata de antes de la armería vivía con las misiones; si ya hay billetera, manda la billetera.
datos.clear();datos.set('bogotown.misiones','{"plata":700,"hechas":["paseo"]}')
a=await abrir();assert.equal(a.plata,700)
a.sumar(300);a=await abrir();assert.equal(a.plata,1000)

// Un texto cortado empieza de cero en vez de impedir que abra.
datos.clear();datos.set(CLAVE,'{"plata":50');a=await abrir();assert.equal(a.plata,0)
// Sin almacenamiento (ventana privada estricta) se juega igual, sin guardar.
Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('bloqueado')}})
a=await abrir();a.sumar(5000);assert.equal(a.plata,5000)
console.log('Compras, munición, chaleco y partida guardada OK')
