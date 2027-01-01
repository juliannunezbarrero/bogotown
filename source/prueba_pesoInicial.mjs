// node source/prueba_pesoInicial.mjs
// Lo que toda partida baja antes de abrir: juego.js y lo que importa de forma estática. En un celular es lo que más demora la entrada. Lo de
// una sola zona se trae al acercarse: sedes.js (edificios), casasComercio.js (casas), genteZonas.js (gente) y alAcercarse, en pisos.js.
// Si se pasa del tope, la prueba muestra lo más pesado y quién lo importa; antes de subir el tope, mirar si de verdad es de toda la ciudad.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {parse} from 'acorn'
const ARCHIVOS=354,KB=3340,dist=new URL('../dist/',import.meta.url),de=new Map([['juego.js','index.html']]),cola=['juego.js'],peso=new Map()
for(const n of cola){
 const s=readFileSync(new URL(n,dist));peso.set(n,gzipSync(s).length/1024)
 for(const b of parse(s.toString(),{ecmaVersion:'latest',sourceType:'module'}).body)if(b.source){const m=new URL(b.source.value,new URL(n,'http://x/')).pathname.slice(1);if(!de.has(m)){de.set(m,n);cola.push(m)}}
}
const total=[...peso.values()].reduce((a,b)=>a+b,0),pesados=[...peso].sort((a,b)=>b[1]-a[1]).slice(0,25).map(([n,k])=>n+' '+k.toFixed(0)+' KB, por '+de.get(n)).join('\n')
assert.ok(cola.length<=ARCHIVOS&&total<=KB,`al abrir: ${cola.length} archivos (tope ${ARCHIVOS}) y ${total.toFixed(0)} KB comprimidos (tope ${KB})\n${pesados}`)
const zona=cola.filter(n=>/(Comercio|Recetas|ComercioDatos)\.js$/.test(n));assert.deepEqual(zona,[],'comercio de una zona al abrir el juego')
console.log(`Al abrir: ${cola.length} archivos, ${total.toFixed(0)} KB comprimidos`)
