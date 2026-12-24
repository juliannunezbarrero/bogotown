// Las mallas de armas reales: índice, archivos, presupuesto y anclajes.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async ruta=>{
 try{return new Response(readFileSync(new URL(ruta,dist)))}catch{return new Response(null,{status:404})}
}
const {armaReal}=await import('../dist/armasReales.js')
const {ARMAS}=await import('../dist/arsenal.js').catch(()=>({}))
const indice=JSON.parse(readFileSync(new URL('armas/indice.json',dist)))
// arsenal.js usa localStorage al cargarse; si no está, el catálogo se lee del texto.
const catalogo=ARMAS??[...readFileSync(new URL('arsenal.js',dist),'utf8').matchAll(/\{id:'(\w+)'[^}]*?clase:(\d)/g)].map(m=>({id:m[1],clase:+m[2]}))
const ids=catalogo.filter(a=>a.clase).map(a=>a.id)
assert.equal(ids.length,10)
// Solo armas del catálogo, y ningún archivo que no esté en el índice.
for(const id of Object.keys(indice))assert.ok(ids.includes(id),id+' no está en el catálogo')
const archivos=readdirSync(new URL('armas/',dist)).filter(f=>f.endsWith('.bin')).map(f=>f.slice(0,-4)).sort()
assert.deepEqual(archivos,Object.keys(indice).sort())
let total=0
for(const [id,meta] of Object.entries(indice)){
 const clase=catalogo.find(a=>a.id===id).clase
 assert.equal(meta.clase,clase,id+' clase')
 const real=await armaReal(id)
 assert.ok(real&&real.meta===meta||real.meta.nombre===meta.nombre,id+' carga')
 let tris=0
 for(const [parte,g] of Object.entries(real.partes)){
  assert.ok(['metal','mate'].includes(parte),id+' pieza '+parte)
  const nv=g.attributes.position.count
  assert.ok(nv&&g.index.array.every(i=>i<nv),id+' índices')
  for(const k of ['position','normal','color'])assert.ok(g.attributes[k].array.every(Number.isFinite),id+' '+k)
  tris+=g.index.count/3
 }
 assert.equal(tris,meta.tris,id+' triángulos')
 assert.ok(tris<=(clase===2?7000:5000),id+' pasa del presupuesto: '+tris)
 // La mano va en (0, -0,04, -0,025): debe caer dentro del arma, con el cañón hacia +Z.
 const [[x0,y0,z0],[x1,y1,z1]]=meta.caja
 assert.ok(x0<0&&x1>0&&y0<-.04&&y1>-.04&&z0<-.025&&z1>.1,id+' empuñadura fuera del arma')
 assert.ok(Math.abs(x0+x1)<.03,id+' descentrada')
 assert.ok(Math.abs(meta.boca[1]-z1)<1e-3&&meta.boca[0]>y0&&meta.boca[0]<y1,id+' boca')
 if(clase===2){
  assert.ok(meta.apoyo,id+' sin apoyo para la otra mano')
  assert.ok(meta.apoyo[1]>.1&&meta.apoyo[1]<z1&&meta.apoyo[0]>y0&&meta.apoyo[0]<y1,id+' apoyo fuera del arma')
 }
 for(const dato of meta.credito)assert.ok(dato,id+' crédito incompleto')
 assert.match(meta.credito[1],/CC.?BY|CC0|Attribution/i,id+' licencia')
 total+=tris
}
// Sin malla el juego sigue con el modelo generado.
assert.equal(await armaReal('no-existe'),null)
console.log({armas:Object.keys(indice).length,catalogo:ids.length,triangulos:total})
// Una descarga interrumpida no deja ambas vistas sin el modelo real.
const cargar=globalThis.fetch,esperar=globalThis.setTimeout
let indices=0,mallas=0
try{
 globalThis.setTimeout=(fn,ms,...args)=>esperar(fn,ms===1500||ms===3000?0:ms,...args)
 globalThis.fetch=async ruta=>{
  if(ruta.endsWith('.json')){
   if(++indices===1)throw Error('Red interrumpida')
  }else if(++mallas===1)return new Response(new Uint8Array(4))
  return cargar(ruta)
 }
 const {armaReal:pedir}=await import('../dist/armasReales.js?reintentos')
 assert.equal(indices+mallas,0)
 const primera=pedir(ids[0])
 assert.equal(primera,pedir(ids[0]))
 assert.ok((await primera)?.partes.metal || (await primera)?.partes.mate)
 assert.deepEqual([indices,mallas],[2,2])
}finally{
 globalThis.fetch=cargar
 globalThis.setTimeout=esperar
}
