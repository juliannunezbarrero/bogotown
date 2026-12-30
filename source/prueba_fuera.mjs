// node source/prueba_fuera.mjs
// Dentro de la página de otro sitio sale fuera.html en vez del juego. En bogo.town, en una copia y en local todo abre como siempre.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {origenDe} from '../dist/uso.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const abrir=(pagina,{host='bogo.town',search='',arriba})=>{
 const html=leer(pagina),guion=/<script>([\s\S]*?)<\/script>/.exec(html),salidas=[],escrito=[]
 // Antes de cualquier precarga, o el navegador alcanza a pedir el juego.
 assert.ok(guion.index<html.search(/rel="(modulepreload|preload)"/),pagina)
 const w={location:{hostname:host,host,search,replace:u=>salidas.push(u)},document:{documentElement:{lang:/<html lang="(\w+)"/.exec(html)[1]},write:t=>escrito.push(t)}}
 w.self=w;w.top=arriba||w
 runInNewContext(guion[1],w)
 assert.equal(escrito.length,salidas.length,'lo que sigue se anula sólo si se sale')
 return salidas
}
// El navegador no deja leer la dirección de la página de otro.
const ajena={get location(){throw Error('otro sitio')}},propia={location:{host:'bogo.town'}}
assert.deepEqual(abrir('index.html',{}),[],'directo')
assert.deepEqual(abrir('index.html',{arriba:propia}),[],'dentro del mismo sitio')
assert.deepEqual(abrir('index.html',{host:'localhost',arriba:ajena}),[],'en local')
assert.deepEqual(abrir('index.html',{host:'otrobogo.town',arriba:ajena}),[],'una copia')
assert.deepEqual(abrir('index.html',{arriba:ajena}),['fuera.html'])
assert.deepEqual(abrir('index.html',{arriba:ajena,search:'?idioma=en'}),['fuera.html?idioma=en'])
assert.deepEqual(abrir('en.html',{arriba:ajena}),['fuera.html?idioma=en'])
assert.deepEqual(abrir('en.html',{}),[])

const fuera=leer('fuera.html')
for(const [,f] of fuera.matchAll(/(?:src|srcset)="([^"?]+)/g))assert.ok(existsSync(new URL('../dist/'+f,import.meta.url)),f)
assert.match(fuera,/<a href="\.\/" target="_top">/);assert.match(fuera,/noindex/)
assert.doesNotMatch(fuera,/<script[^>]*src|modulepreload|juego\.js/,'no trae nada del juego')
// La medición distingue a quien vino de ahí de quien ya estaba en el juego.
for(const r of ['https://bogo.town/fuera','https://bogo.town/fuera.html?idioma=en'])assert.equal(origenDe(r),'otro sitio',r)
for(const r of ['https://bogo.town/','https://bogo.town/en'])assert.equal(origenDe(r),'el mismo juego',r)
console.log('fuera: bien')
