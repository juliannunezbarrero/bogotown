// Se carga antes de cada prueba (node --import) y anota qué archivos del repositorio leyó de verdad.
// probar.mjs usa esa lista para saber cuándo no hace falta repetirla.
//
// Una línea por hecho, en PROBAR_REGISTRO/<pid>-<hilo>.txt:
//   f ruta   leyó el contenido (o lo buscó y no estaba)
//   e ruta   sólo preguntó si existe
//   d ruta   listó la carpeta     r ruta   la listó con todo lo de adentro
//   c ruta   la copió a una carpeta temporal y nadie ha leído la copia
//   h        abrió otro proceso o un Worker
//   t ms     procesador que gastó
//   x orden  abrió un programa que no es node: no se sabe qué lee
import fs from 'node:fs'
import child from 'node:child_process'
import {registerHooks,syncBuiltinESMExports} from 'node:module'
import {dirname,basename,join,resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {isMainThread,threadId} from 'node:worker_threads'

const carpeta=process.env.PROBAR_REGISTRO,raiz=process.env.PROBAR_RAIZ
if(carpeta&&raiz){
 const {appendFileSync,realpathSync,writeFileSync}=fs,base=raiz+sep
 const salida=join(carpeta,process.pid+'-'+threadId+'.txt'),lineas=new Set(),copias=new Map()
 // Un Worker puede terminar sin avisar: ahí se escribe cada línea de una vez.
 const anota=(tipo,texto='')=>{
  const l=tipo+' '+texto
  if(lineas.has(l))return
  lineas.add(l)
  if(!isMainThread)appendFileSync(salida,l+'\n')
 }
 const real=r=>{try{return join(realpathSync(dirname(r)),basename(r))}catch{return r}}
 const ruta=p=>{
  if(p instanceof URL||typeof p==='string'&&p.startsWith('file:')){
   const u=new URL(p)
   if(u.protocol!=='file:')return
   u.search=u.hash=''
   return resolve(fileURLToPath(u))
  }
  if(Buffer.isBuffer(p))p=p.toString()
  if(typeof p==='string')return resolve(p)
 }
 const propia=r=>r===raiz?'.':r.startsWith(base)?r.slice(base.length):undefined
 function ver(tipo,p,atributos){
  try{
   const r=ruta(p)
   if(!r)return
   const dentro=propia(r)??propia(real(r))
   if(dentro!==undefined)return anota(tipo,dentro)
   // La copia de un archivo del repositorio cuenta como el original.
   const origen=copias.get(real(r))
   if(origen&&tipo==='f'&&!atributos)anota('f',origen)
  }catch{}
 }
 function copia(a,b){
  try{
   const r=ruta(a),dentro=propia(r)??propia(real(r)),origen=dentro??copias.get(real(r))
   if(origen===undefined)return
   copias.set(real(ruta(b)),origen)
   anota('c',origen)
   // Lo que sí importa siempre es si estaba o no.
   anota('e',origen)
  }catch{}
 }
 const listado=(p,o)=>ver(o?.recursive?'r':'d',p)
 const antes=(objeto,nombre,mirar)=>{
  const original=objeto[nombre]
  if(typeof original!=='function')return
  objeto[nombre]=Object.assign(function(...a){mirar(...a);return original.apply(this,a)},original)
 }
 for(const [nombres,mirar] of [
  [['readFile','readFileSync','open','openSync','createReadStream'],p=>ver('f',p)],
  // Borrar la carpeta temporal consulta cada copia: eso no es leerla.
  [['stat','statSync','lstat','lstatSync'],p=>ver('f',p,true)],
  [['existsSync','access','accessSync'],p=>ver('e',p)],
  [['readdir','readdirSync','opendir','opendirSync'],listado],
  [['copyFile','copyFileSync'],copia],
  // Copias de carpetas enteras: no se sigue el rastro de cada archivo.
  [['cp','cpSync'],a=>anota('x','cp '+a)]])for(const n of nombres){antes(fs,n,mirar);antes(fs.promises,n,mirar)}
 for(const n of ['spawn','spawnSync','execFile','execFileSync','fork'])antes(child,n,(orden)=>{
  if(n==='fork'||orden===process.execPath)anota('h')
  else anota('x',String(orden))
 })
 for(const n of ['exec','execSync'])antes(child,n,orden=>anota('x',String(orden).slice(0,60)))
 syncBuiltinESMExports()
 registerHooks({load(url,contexto,sigue){
  if(url.startsWith('file:'))ver('f',url)
  return sigue(url,contexto)
 }})
 if(!isMainThread)anota('h')
 else process.on('exit',()=>{const u=process.cpuUsage();writeFileSync(salida,[...lineas,'t '+Math.round((u.user+u.system)/1000)].join('\n')+'\n')})
}
