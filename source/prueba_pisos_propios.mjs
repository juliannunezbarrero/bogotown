// Los módulos con piso propio (La Candelaria, El Dorado, Guaymaral) responden a todo lo que les pide ciudad.js.
//   node source/prueba_pisos_propios.mjs
// Una función que falta no se nota en la ciudad: congela el juego al acercarse a esa zona.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {preparar} from './prueba_carga.mjs'
const base=new URL('../dist/',import.meta.url),lee=f=>String(readFileSync(new URL(f,base))),ciudad=lee('ciudad.js')
const propios=readdirSync(base).filter(f=>f.endsWith('.js')&&/export function pisoCentro\(/.test(lee(f)))
assert.ok(propios.length>=2,'No encuentro los módulos con piso propio')
const pide=[...new Set([...ciudad.matchAll(/\bcentro\?\.([a-zA-Z]+)\(/g)].map(m=>m[1]))]
for(const f of propios)for(const k of pide)assert.match(lee(f),new RegExp('\\b'+k+'\\b'),f+' no tiene '+k+'(), y ciudad.js lo llama sin preguntar')
const sedes=lee('sedes.js'),{construirSector}=await preparar(false),cuadras=[]
for(const f of propios){
 const l=sedes.split('\n').find(l=>l.includes("import('./"+f+"')")),id=l&&(l.match(/-?\d+_-?\d+/)||[])[0]
 if(!id)continue
 for(const n of [0,1,2])assert.ok((await construirSector(id,n)).children.length,id+' vacía')
 cuadras.push(f+' '+id)
}
console.log('Pisos propios:',propios.join(', '),'· armadas',cuadras.join(', ')||'ninguna')
process.exit()
