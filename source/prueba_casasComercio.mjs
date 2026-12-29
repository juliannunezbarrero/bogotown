// node source/prueba_casasComercio.mjs
// Las calles comerciales y los conjuntos llegan sólo a sus celdas (casasComercio.js): la lista está al día y, justo afuera de ella, traer
// el módulo no cambiaría ni una cara. Si falla lo segundo, a source/casas/zonas.mjs le falta alcance.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {zonas} from '../dist/casasZonas.js'
{const r=spawnSync(process.execPath,[fileURLToPath(new URL('casas/zonas.mjs',import.meta.url)),'--revisar'],{encoding:'utf8'});assert.equal(r.status,0,r.stderr)}
globalThis.createImageBitmap??=async()=>({width:4,height:4,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {celdasCasas}=await import('../dist/casasIndice.js'),{pasosDe}=await import('../dist/casasComercio.js')
const celdas=[...celdasCasas.keys()].filter(c=>/^-?\d+_/.test(c)),juntas=(c,s)=>{const [i,j]=c.split('_').map(Number);return [[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>s.has((i+a)+'_'+(j+b)))}
// Con la lista abierta, cada módulo se suma a todas las celdas de sus recetas. Los que miran la celda no cuentan, y el de Fontibón corta la lista.
const SOLOS=['fontibonCalles','bolivarComercio','rafaelUribeCasas'],abiertas=Object.fromEntries(Object.entries(zonas).map(([m,c])=>[m,SOLOS.includes(m)?c:celdas.join(' ')]))
const muestra=new Set();for(const m in zonas){if(SOLOS.includes(m))continue;const s=new Set(zonas[m].split(' '));let n=0
 for(const c of celdas)if(n<2&&!s.has(c)&&juntas(c,s)&&!muestra.has(c)&&!pasosDe(c).propia){muestra.add(c);n++}}
const base=new URL('../dist/',import.meta.url),leer=async id=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+k+id+'.bin',base))))}catch{}}
async function huellas(fuentes){
 const {cargar,limpiar}=await preparar(false,null,fuentes),[T,casas]=await Promise.all(['three.module.min','casasPopulares'].map(cargar)),r={};let caras=0
 for(const id of muestra){
  const d=await leer(id);for(const p of d[1])for(const e of p[3]){e[0]/=10;e[1]/=10}
  await casas.prepararCelda(id);const h=createHash('sha1')
  const b={face:(m,q,c,uv)=>{caras++;h.update(m+q.flat().map(v=>v.toFixed(3))+(c?.getHexString?.()??c)+uv)},box(...a){h.update(JSON.stringify(a))},rod(...a){h.update(JSON.stringify(a))}}
  for(const _ of casas.dibujar(b,{id},1,{0:[],1:d[1]},(x,z)=>2+x*.01-z*.006,T,{carpinteria:{},pielPopular:{}})){}
  r[id]=h.digest('hex')
 }
 await limpiar();return {r,caras}
}
const antes=await huellas({}),todo=await huellas({casasZonas:'export const zonas='+JSON.stringify(abiertas)})
assert.ok(muestra.size>30&&antes.caras>50000,'muestra corta: '+muestra.size+' '+antes.caras)
assert.deepEqual(todo.r,antes.r)
console.log(`Comercio de las casas por celda: ${Object.keys(zonas).length} módulos, ${muestra.size} celdas del borde iguales, ${antes.caras} caras`)
process.exit(0)
