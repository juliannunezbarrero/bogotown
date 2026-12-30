// node source/prueba_personaje.mjs
// Protagonista elegible: partidas viejas, catálogo según el cuerpo, compras no permitidas y cambios de ida y vuelta.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const datos=new Map(),localStorage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v)}
const arsenal={plata:1e7,pagar(n){this.plata-=n;return true}}
const js=readFileSync(new URL('../dist/ropero.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')
const abrir=()=>new Function('arsenal','localStorage','PERSONA','pesos',js+';return {ropero,PINTAS,PROTAGONISTAS,personaDe}')(arsenal,localStorage,'hombre20',String)
const guardado=()=>JSON.parse(datos.get('bogotown.ropero'))
const ids=r=>r.catalogo().map(q=>q.id)

// Partida de antes: sin rostro. Queda el de siempre y no se pierde nada de lo comprado.
datos.set('bogotown.ropero','{"pintas":["obrero01","hombre05"],"puesta":"obrero01"}')
let {ropero,PINTAS,PROTAGONISTAS,personaDe}=abrir()
assert.equal(ropero.rostro,'hombre20')
assert.equal(ropero.puesta,'obrero01')
assert.ok(ropero.tiene('obrero01')&&ropero.tiene('hombre05'))
assert.equal(personaDe(ropero.puesta),'hombre20+obrero01')
for(const malo of ['"zz"','"obrero01"','7','null']){
 datos.set('bogotown.ropero',`{"pintas":["obrero01"],"puesta":"obrero01","rostro":${malo}}`)
 const r=abrir().ropero
 assert.equal(r.rostro,'hombre20',malo);assert.equal(r.puesta,'obrero01',malo)
}
assert.deepEqual(PROTAGONISTAS.map(q=>q.id),['mujer07','mujer11','oficinaf01','mujer68','hombre20','hombre17','hombre12','hombre05'])
assert.ok(PINTAS.every(q=>q.id==='hombre20'||q.cuerpo==='h'||q.cuerpo==='m'))

// Catálogo por cuerpo: la ropa propia más las del mismo cuerpo, sin la del propio rostro.
for(const p of PROTAGONISTAS){
 ropero.elegir(p.id)
 const lista=ropero.catalogo()
 assert.equal(lista[0].id,'hombre20',p.id)
 assert.ok(lista.length>1&&lista.slice(1).every(q=>q.cuerpo===p.cuerpo&&q.id!==p.id),p.id)
 assert.equal(lista.some(q=>q.id==='hombre05'),p.id==='hombre20',p.id)
 assert.equal(personaDe('hombre20'),p.id)
 assert.equal(personaDe(p.id),p.id)
}

// Cambiar devuelve a la ropa propia si la puesta no sirve; lo comprado se conserva al ir y volver.
datos.set('bogotown.ropero','{"pintas":["obrero01"],"puesta":"obrero01"}')
;({ropero,personaDe}=abrir())
let avisos=0;ropero.alCambiar(()=>avisos++)
assert.equal(ropero.elegir('mujer07'),null)
assert.equal(ropero.puesta,'hombre20');assert.equal(avisos,1)
assert.equal(guardado().rostro,'mujer07')
assert.equal(ropero.elegir('mujer07'),null);assert.equal(avisos,1,'idempotente')
assert.ok(ropero.elegir('obrero01'));assert.equal(ropero.rostro,'mujer07')
assert.deepEqual(ropero.propias().map(q=>q.id),['hombre20'])
const plata=arsenal.plata
assert.ok(ropero.comprar('hombre04'),'no se compra ropa de otro cuerpo')
assert.ok(ropero.poner('obrero01'),'ni se pone')
assert.equal(arsenal.plata,plata)
assert.equal(ropero.comprar('mujer04'),null)
assert.equal(personaDe(ropero.puesta),'mujer07+mujer04')
assert.ok(ids(ropero).includes('mujer04'))
assert.equal(ropero.elegir('hombre17'),null)
assert.equal(ropero.puesta,'hombre20')
assert.equal(ropero.poner('obrero01'),null)
assert.equal(personaDe(ropero.puesta),'hombre17+obrero01')
assert.equal(ropero.elegir('hombre12'),null)
assert.equal(ropero.puesta,'obrero01','le sirve: la conserva')
ropero.elegir('mujer11')
assert.ok(ropero.tiene('mujer04')&&ropero.tiene('obrero01'))
assert.equal(abrir().ropero.rostro,'mujer11')
assert.equal(ropero.poner('mujer04'),null)
console.log('Protagonista: partidas viejas, catálogo por cuerpo y cambios correctos.')
