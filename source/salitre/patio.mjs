// Monta el patio del Terminal con los módulos del juego, sin navegador: calles, choque, cupos y control.
// Lo usan source/prueba_busesTerminal.mjs y source/salitre/salidas_terminal.mjs.
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const base=new URL('../../dist/',import.meta.url)
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
export async function montar(celdas){
 const tmp=await mkdtemp(join(tmpdir(),'terminal-')),importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
 const gradiente=()=>({addColorStop(){}})
 const ctx=new Proxy({createLinearGradient:gradiente,createRadialGradient:gradiente,measureText:()=>({width:10}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx,style:{}})}
 globalThis.fetch=async p=>new Response(await readFile(String(p).startsWith('file:')?new URL(p):new URL(p,base)))
 const original=await readFile(new URL('render.js',base),'utf8')
 await Promise.all([
  ...(await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))),
  writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  writeFile(join(tmp,'render.js'),`
   import * as T from './three.module.min.js'
   export {T}
   export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),renderer={shadowMap:{}},mobile=false
   const material=()=>new T.MeshPhongMaterial()
   export const mats={solid:material(),steel:material(),brick:material(),cement:material(),grass:material(),env:null},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
   export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
   export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=k=>mats[k]=material(),semillaArbolado=()=>{}
   ${original.slice(original.indexOf('export class Batch'),original.indexOf('export function lighting'))}`)
 ])
 const [gfx,autosReales]=await Promise.all(['render','autosReales'].map(importar))
 await autosReales.prepararAutos()
 const [motor,espacio,{parqueados},relieve,cupos,sedes,control]=await Promise.all(['cars','espacio','parqueados','relieve','cupos','sedes','control'].map(importar))
 await relieve.cargarRelieve()
 const parqueo=parqueados(motor.createCars(),false),datos=[]
 for(const id of celdas){
  const [i,j]=id.split('_').map(Number)
  let bin
  for(const dir of ['ciudad/urbana/','ciudad/'])try{bin=await readFile(new URL(dir+id+'.bin',base));break}catch{}
  await Promise.all([sedes.prepararSede(id),relieve.cargarPagina(i*256,j*256-115)])
  if(!bin)continue
  const d=JSON.parse(gunzipSync(bin))
  for(const q of [...d[0].map(v=>v[3]),...d[1].map(v=>v[3]),...d[2].map(v=>v[1])])for(const e of q){e[0]/=10;e[1]/=10}
  for(const e of d[3]){e[0]/=10;e[1]/=10}
  for(const e of d[5]||[]){e[1]/=10;e[2]/=10}
  for(const {mod} of sedes.conjuntoDe(id)??[])mod.arboladoOnce?.(id,d)
  espacio.registrar(id,d);datos.push(d)
 }
 const patio=[...cupos.lotes.values()].filter(l=>l.id.startsWith('terminal.patio')).flatMap(l=>l.cupos)
 return {gfx,motor,espacio,parqueo,cupos,sedes,control,relieve,autosReales,datos,patio,importar,cerrar:()=>rm(tmp,{recursive:true,force:true})}
}
// Celdas que cruza un bus del patio a la calle, con sus vecinas.
export const celdasPatio=[-22,-21,-20,-19,-18].flatMap(i=>[19,20,21,22,23,24].map(j=>i+'_'+j))
