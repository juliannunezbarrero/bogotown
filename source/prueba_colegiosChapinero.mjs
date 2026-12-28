// Colegios de Chapinero y el centro (source/colegios/chapinero.py): canchas a nivel, fachadas propias sólo hacia la calle,
// piezas en su sitio, letreros con su placa y peso por celda. Lote, calzada y porterías: prueba_colegiosNorte.mjs.
//   node source/prueba_colegiosChapinero.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import {fileURLToPath} from 'node:url'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const propio=await import('../dist/colegiosChapinero.js').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return null;throw e})
assert.ok(propio,'Los colegios de Chapinero no tienen módulo: siguen los predios genéricos')
const sede=await import('../dist/colegiosNorte.js'),{colegios}=await import('../dist/colegiosNorteDatos.js'),{dentro,edificios}=sede
const ids=(await readFile(new URL('./colegios/chapinero.py',import.meta.url),'utf8')).match(/^CHAPINERO = \[(.*)\]/m)[1].split(', '),mios=ids.map(n=>colegios.find(c=>c.id===n))
assert.ok(mios.every(Boolean),'falta un campus')
// Desnivel (m) dentro de cada cancha: el tope de cada una va en chapinero.py.
const celdas=new Set()
for(const c of mios){
 for(const p of [...c.lindero,...c.edificios.flatMap(e=>e.p)])celdas.add(Math.floor((p[0]+128)/256)+'_'+Math.floor((p[1]+243)/256))
}
const vivas=[...celdas].filter(i=>sede.celdasColegios.has(i))
for(const id of vivas)await sede.prepararCelda(id)
for(const c of mios)for(const {r:g,tope} of c.aplana??[])for(const r of g){
 let a=1e9,b=-1e9;const X=r.map(p=>p[0]),Z=r.map(p=>p[1])
 for(let x=Math.min(...X);x<=Math.max(...X);x+=3)for(let z=Math.min(...Z);z<=Math.max(...Z);z+=3)if(dentro(r,x,z)){const h=altura(x,z);a=Math.min(a,h);b=Math.max(b,h)}
 assert.ok(b-a<tope,c.id+': cancha ladeada '+(b-a).toFixed(2)+' m en '+r[0])
}
// Cada fachada propia tiene al menos una cara a la calle y dibuja sin números perdidos.
const usadas=new Set(),b0={face(m,p){assert.ok(p.length===3||p.length===4);assert.ok(p.flat().every(Number.isFinite),m)},box(){},rod(m,c,a,q){assert.ok([...a,...q].every(Number.isFinite))}}
for(const c of mios)for(const e of edificios.filter(e=>e.colegio===c.id))if(propio.fachadas[e.v]){usadas.add(e.v);assert.ok(e.caras.includes(2),c.id+': '+e.v+' no mira a ninguna calle')}
assert.deepEqual(Object.keys(propio.fachadas).filter(v=>!usadas.has(v)),[],'fachadas sin usar')
const piezas=new Set(mios.flatMap(c=>c.extras.map(e=>e.t)));assert.deepEqual(Object.keys(propio.piezas).filter(v=>!piezas.has(v)),[],'piezas sin usar')
for(const id of vivas)for(const n of [0,1,2])for(const _ of sede.dibujar(b0,{id},n,null,altura,T));
// Portada del Gimnasio Moderno: el eje de la entrada queda libre y el seto choca.
// moderno.js pide el navegador: se evalúa sólo su función de choque.
const fuente=(await readFile(new URL('moderno.js',dist),'utf8')).split('export function murosInstitucionales')[1];assert.ok(fuente,'el Moderno no tiene choque en la portada')
const muros=[];new Function('return function'+fuente)()('3_8',(x,z,w,l,f)=>muros.push([x,z,w,l,f]))
const choca=(x,z)=>muros.some(([a,b,w,l,f])=>{const u=x-a,v=z-b,c=Math.cos(f),s=Math.sin(f);return Math.abs(u*c+v*s)<w/2+.3&&Math.abs(v*c-u*s)<l/2+.3})
for(let x=674;x<688;x+=.5)assert.ok(!choca(x,1972.6),'portada del Moderno tapada en '+x)
assert.ok(choca(684.2,1945),'el seto del Moderno no choca')
// Peso total de cada celda contra lo que había (pesos_antes.json): +20 % de cerca y +3 % a media distancia y de lejos.
// Aquí van las celdas más ajustadas; la tabla completa: TOPE=1.03 node source/colegios/pesos.mjs comparar.
try{execFileSync(process.execPath,[fileURLToPath(new URL('./colegios/pesos.mjs',import.meta.url)),'comparar','6_11','6_13','8_24','2_22','4_40','7_11'],{env:{...process.env,TOPE:'1.03'},stdio:'pipe'})}catch(e){assert.fail('peso: '+e.stderr+'\n'+e.stdout)}
console.log('ok',mios.length,'colegios,',vivas.length,'celdas')
