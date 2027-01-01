// node source/prueba_salud.mjs · Qué pasa al quedarse sin vida: la cuenta del hospital, el chaleco y una sola reaparición.
import assert from 'node:assert/strict'
const elem=()=>({style:{},classList:{toggle(){},add(){},remove(){}},hijos:[],partes:{},offsetWidth:0,
 appendChild(q){this.hijos.push(q)},querySelector(k){return this.partes[k]??=elem()}})
const datos=new Map([['bogotown.arsenal','{"plata":123400,"armas":["punos","uzi"],"balas":{"9mm":7},"chaleco":50}']])
// Los plazos se guardan para cumplirlos a mano.
const plazos=[]
Object.assign(globalThis,{localStorage:{getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v)},
 document:{createElement:elem,head:elem(),body:elem()},requestAnimationFrame:f=>f(),setTimeout:(f,ms)=>plazos.push({f,ms})})
const {arsenal}=await import('../dist/arsenal.js'),{salud}=await import('../dist/salud.js')
const p={seat:null}
let caidas=0
const s=salud({hud:elem(),say(){},p,alMorir:()=>{caidas++;assert.ok(s.muerto,'al volver todavía está caído')}})
const guardado=()=>JSON.parse(datos.get('bogotown.arsenal'))

// El chaleco absorbe el 60 % de balas y golpes, hasta gastarse. De los choques, nada.
s.dañar(50);assert.equal(s.vida,80);assert.equal(arsenal.chaleco,20)
s.dañar(50);assert.equal(s.vida,50);assert.equal(arsenal.chaleco,0)
s.dañar(0);s.dañar(-5);s.dañar(NaN);assert.equal(s.vida,50)

// Se recupera a 3 puntos por segundo, pasados 7 segundos sin daño.
s.actualizar(7);assert.equal(s.vida,50)
s.actualizar(1);assert.equal(s.vida,53)
s.dañar(1);s.actualizar(6);assert.equal(s.vida,52)
s.actualizar(1000);assert.equal(s.vida,100)

// Los umbrales de choque: 7 m/s a pie y 9 en un vehículo.
s.choque(7);assert.equal(s.vida,100)
s.choque(9);assert.equal(s.vida,91)
s.curar();p.seat={};s.choque(9);assert.equal(s.vida,100)
s.choque(19);assert.equal(s.vida,86);p.seat=null;s.curar()

// La caída.
assert.equal(arsenal.comprarChaleco(),null);assert.equal(arsenal.plata,83400)
plazos.length=0
s.dañar(1000,'prueba',true)
assert.equal(s.vida,0);assert.ok(s.muerto)
assert.equal(arsenal.plata,75100,'el hospital cobra el 10 %, redondeado a cientos')
assert.equal(arsenal.chaleco,0)
assert.deepEqual([arsenal.tiene('uzi'),arsenal.balas('9mm')],[true,7],'armas y munición se conservan')
// Caído no recibe más daño, no se cura y no vuelve a pagar.
s.dañar(1000);s.curar();s.actualizar(60)
assert.equal(s.vida,0);assert.equal(arsenal.plata,75100);assert.equal(caidas,0)
const vuelta=plazos.filter(q=>q.ms===2600)
assert.equal(vuelta.length,1,'una sola reaparición')
vuelta[0].f()
assert.equal(caidas,1);assert.equal(s.vida,100);assert.ok(!s.muerto)
assert.deepEqual([guardado().plata,guardado().chaleco],[75100,0],'la cuenta queda guardada')

// Sin plata no se cobra nada.
arsenal.pagar(arsenal.plata);s.dañar(1000,'',true);assert.equal(arsenal.plata,0)
console.log('Chaleco, recuperación, choques, caída y cuenta del hospital OK')
