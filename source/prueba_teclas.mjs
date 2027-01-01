// node source/prueba_teclas.mjs
// Teclas que se pueden cambiar: lo de siempre sin tocar nada, intercambio si se repiten, lo fijo no se toca, guardado y textos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ingles from '../dist/ingles.js'
const caja=new Map()
globalThis.localStorage={getItem:k=>caja.get(k)??null,setItem:(k,v)=>caja.set(k,String(v)),removeItem:k=>caja.delete(k)}
let vez=0
const abrir=()=>import('../dist/teclas.js?'+vez++)
const t=await abrir()

// Sin cambios cada tecla es la suya y los textos no se mueven.
for(const c of ['KeyW','KeyE','Space','ShiftLeft','ShiftRight','ArrowUp','Digit1','KeyF','KeyP','Escape'])assert.equal(t.codigo(c),c)
assert.equal(t.movimiento(),'W A S D');assert.equal(t.conTecla('Salir (E)','usar'),'Salir (E)');assert.equal(t.hayCambios(),false)
assert.equal(new Set(t.ACCIONES.map(a=>a.de)).size,t.ACCIONES.length)
for(const a of t.ACCIONES)assert.ok(a.nombre in ingles,'sin traducción: '+a.nombre)

// Una tecla libre: la nueva hace la acción y la vieja deja de hacerla.
let avisos=0;t.alCambiarTeclas(()=>avisos++)
assert.equal(t.asignar('usar','KeyU','u'),null);assert.equal(avisos,1)
assert.equal(t.codigo('KeyU'),'KeyE');assert.equal(t.codigo('KeyE'),'')
assert.equal(t.conTecla('Salir (E)','usar'),'Salir (U)');assert.equal(t.conTecla('Get a car (press E next to one)','usar'),'Get a car (press U next to one)')
assert.equal(t.conTecla('El carro (E junto a uno)','usar'),'El carro (U junto a uno)','sólo la letra suelta')
// Una ocupada: se cambian entre sí y ninguna acción queda sin tecla.
assert.equal(t.asignar('mapa','KeyU','u').id,'usar')
assert.equal(t.codigo('KeyU'),'KeyG');assert.equal(t.codigo('KeyG'),'KeyE');assert.equal(t.codigo('KeyE'),'')
assert.equal(new Set(t.ACCIONES.map(a=>t.teclaDe(a.id))).size,t.ACCIONES.length)
// Lo que abre la pausa, el chat, la mira o las armas no se puede usar.
for(const c of ['Escape','KeyP','Enter','Tab','ArrowUp','Digit2','F5','ControlLeft','AltRight','MetaLeft',''])assert.equal(t.asignar('saltar',c,'x'),false,c)
// Gira con A o D: las dos a la vez, también cuando se cambian entre sí.
t.asignar('izquierda','KeyD','d');assert.equal(t.conTecla('Gira con A o D','izquierda','derecha'),'Gira con D o A')

// Queda guardado, y un guardado dañado no deja el juego sin teclas.
const otra=await abrir();assert.equal(otra.codigo('KeyU'),'KeyG');assert.equal(otra.etiqueta('mapa'),'U')
t.restablecer();assert.equal(caja.size,0);assert.equal(t.codigo('KeyE'),'KeyE')
for(const malo of ['{','null','{"usar":{"code":"Escape","letra":"Esc"}}','{"usar":{"code":"KeyG","letra":"G"}}','{"usar":5}']){
 caja.set('bogotown.teclas',malo);const q=await abrir()
 assert.equal(q.codigo('KeyE'),'KeyE',malo);assert.equal(q.codigo('KeyG'),'KeyG',malo)
}

// Nadie mira la tecla oprimida sin traducirla, salvo las fijas y las de desarrollo.
for(const f of ['juego.js','accion.js','mapa.js'])for(const [,c] of readFileSync(new URL('../dist/'+f,import.meta.url),'utf8').matchAll(/\be\.code==='(\w+)'/g))
 assert.ok(['Escape','KeyP','Space','KeyI','KeyT','KeyL'].includes(c),f+' mira '+c+' sin codigo()')
console.log('teclas: cambio, intercambio, fijas, guardado y textos')
