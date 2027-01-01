// Qué hay en cada mancha de vacío de 5 ha o más.
// Por cada punto de muestra: pendiente del MDT del juego y tres consultas puntuales a
// Catastro (parque IDRD, lote, uso predominante de la manzana). Sólo lee datos públicos.
//   node clasificar.mjs <raíz del repo> <carpeta con manchas.json>
import {readFileSync,writeFileSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
const raiz=process.argv[2],dir=process.argv[3]
const B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/'
const capas={
 parque:['recreaciondeporte/parquesyescenarios/MapServer/1','NOMBREPAR,TIPOPARQUE'],
 lote:['catastro/lote/MapServer/0','LOTCODIGO,SHAPE.AREA'],
 uso:['catastro/usopredominante/MapServer/0','GRUPOUSOECON'],
}
const red=globalThis.fetch
globalThis.fetch=async r=>{if(/^https?:/.test(String(r)))return red(r);try{return new Response(await readFile(raiz+'/dist/'+r))}catch{return new Response('',{status:404})}}
globalThis.requestAnimationFrame=setImmediate
// import() quiere una URL file://, no una ruta del sistema: en Windows «C:\…» le parece el servidor «c:».
const {altura,cargarRelieve,cargarPagina}=await import(pathToFileURL(raiz+'/dist/relieve.js').href)
await cargarRelieve()
const geo=(x,z)=>{const a=.889*x-.4579*z,b=-.4579*x-.889*z;return [a/110954-74.0526848,b/110585+4.6771797]}
async function consulta(capa,campos,lon,lat){
 const u=B+capa+'/query?f=json&returnGeometry=false&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&geometry='+lon.toFixed(6)+','+lat.toFixed(6)+'&outFields='+encodeURIComponent(campos)
 for(let k=0;k<3;k++){
  try{
   const r=await red(u,{signal:AbortSignal.timeout(25000)});const j=await r.json()
   if(j.features)return j.features.map(f=>f.attributes)
  }catch{}
  await new Promise(r=>setTimeout(r,800*(k+1)))
 }
 return null
}
const manchas=JSON.parse(readFileSync(dir+'/manchas.json','utf8')).filter(m=>m.area>=5e4)
const tareas=[]
for(const m of manchas){
 m.puntos=[]
 for(const [x,z] of m.muestras){
  for(const [u,v] of [[x,z],[x+24,z+24],[x-24,z-24]])try{await cargarPagina(u,v)}catch{}
  const h=altura(x,z),p=Math.hypot(altura(x+12,z)-altura(x-12,z),altura(x,z+12)-altura(x,z-12))/24
  const pt={x,z,h:+h.toFixed(1),pend:+(p*100).toFixed(1)};m.puntos.push(pt)
  const [lon,lat]=geo(x,z)
  for(const [k,[capa,campos]] of Object.entries(capas))tareas.push(async()=>{pt[k]=await consulta(capa,campos,lon,lat)})
 }
}
let hecho=0
await Promise.all(Array.from({length:8},async()=>{while(tareas.length){await tareas.pop()();if(++hecho%400===0)console.error('consultas',hecho)}}))
let fallos=0
for(const m of manchas){
 const n=m.puntos.length,cuenta=k=>m.puntos.filter(p=>p[k]&&p[k].length).length
 for(const p of m.puntos)for(const k of Object.keys(capas))if(p[k]===null)fallos++
 m.pendiente=+(m.puntos.reduce((s,p)=>s+p.pend,0)/n).toFixed(1)
 m.enParque=cuenta('parque')/n;m.enLote=cuenta('lote')/n;m.enManzana=cuenta('uso')/n
 m.parques=[...new Set(m.puntos.flatMap(p=>(p.parque||[]).map(a=>a.NOMBREPAR)))].slice(0,3)
 const usos={};for(const p of m.puntos)for(const a of p.uso||[])usos[a.GRUPOUSOECON]=(usos[a.GRUPOUSOECON]||0)+1
 m.uso=Object.entries(usos).sort((a,b)=>b[1]-a[1])[0]?.[0]||''
 const lotes=new Map();for(const p of m.puntos)for(const a of p.lote||[])lotes.set(a.LOTCODIGO,a['SHAPE.AREA'])
 m.lotes=lotes.size;m.loteMayorHa=+(Math.max(0,...lotes.values())/1e4).toFixed(1)
 m.tipo=m.enParque>=.5?'Parque del IDRD':
  m.enManzana<.34&&m.enLote<.34?(m.pendiente>=12?'Ladera o monte sin catastro urbano':'Suelo plano sin catastro urbano'):
  m.pendiente>=15?'Ladera dentro de predios':
  'Predio urbano: '+(m.uso||'sin uso registrado')
}
writeFileSync(dir+'/clasificacion.json',JSON.stringify(manchas.map(({muestras,...m})=>m)))
console.log('manchas',manchas.length,'consultas',hecho,'sin respuesta',fallos)
const tipos={};for(const m of manchas){const t=tipos[m.tipo]??={n:0,area:0};t.n++;t.area+=m.area}
for(const [t,v] of Object.entries(tipos).sort((a,b)=>b[1].area-a[1].area))console.log(String(v.n).padStart(4),(v.area/1e6).toFixed(2).padStart(6),'km2 ',t)
