// La ciudad para quien camina, con el `abrir` de ciudad.js y las rutas de vida.js, sin navegador.
// Lo usan auditar.mjs y prueba_gentePeatonal.mjs.
import {readFile} from 'node:fs/promises'
import {registerHooks} from 'node:module'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../../dist/',import.meta.url)
export const {espacio,relieve,invasionTM}=await import('../transmilenio/ciudad_a_pie.mjs')
// Las dos funciones que hacen falta no se exportan en el juego.
const abiertas={'ciudad.js':'abrir','vida.js':'aceras,pisoDe,limite,rad'}
const carros='data:text/javascript,'+encodeURIComponent('export const cars=[],traffic=[],sports=[],ubicarAuto=()=>{},enlazarNivel=()=>{}')
registerHooks({resolve(que,ctx,sigue){
 if(que.endsWith('/cars.js')&&ctx.parentURL?.startsWith(dist.href))return {url:carros,format:'module',shortCircuit:true}
 const r=sigue(que,ctx)
 return que.endsWith('/render.js')&&r.url.startsWith('data:')?{...r,url:r.url+encodeURIComponent(';export const calDeNoche=()=>{},horaLocal=12')}:r
},load(url,ctx,sigue){
 const r=sigue(url,ctx),n=abiertas[url.split('/').pop()]
 return n&&url.startsWith(dist.href)?{...r,source:r.source.toString()+'\nexport {'+n+'}'}:r
}})
// Las láminas de las casas no cuentan para los choques.
globalThis.createImageBitmap??=async()=>({width:8,height:8,close(){}})
export const {abrir}=await import(new URL('ciudad.js',dist))
export const vida=await import(new URL('vida.js',dist))
const {prepararSede}=await import(new URL('sedes.js',dist)),{sectorUrbano}=await import(new URL('urbana.js',dist)),{sectoresNorte}=await import(new URL('extensionNorte.js',dist))
export const celdas=new Map()
export const celdaDe=(x,z)=>[Math.floor((x+128)/256),Math.floor((z+243)/256)]
// Igual que ciudad.js: primero los módulos del sitio, después los datos ya corregidos y sus choques.
export async function cargarCelda(i,j){
 const id=i+'_'+j;if(celdas.has(id))return celdas.get(id)
 let b;try{b=await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',dist))}catch{celdas.set(id,null);return null}
 await Promise.all([prepararSede(id),relieve.cargarPagina(i*256,j*256-115)])
 const d=abrir(JSON.parse(b[0]===31?gunzipSync(b):b),id)
 espacio.registrar(id,d);celdas.set(id,d);return d
}
export function soltarCelda(id){if(celdas.get(id))espacio.retirar(id);celdas.delete(id)}
