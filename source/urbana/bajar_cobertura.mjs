// Baja de OpenStreetMap (Overpass, ODbL) todas las áreas con uso o cobertura del suelo del mapa,
// tanto vías cerradas como relaciones multipolígono, y las junta en un solo archivo.
//   node source/urbana/bajar_cobertura.mjs <carpeta de caché> [--unir]
// La caché guarda la respuesta de cada cuadrícula de 0,05° y se reutiliza: si Overpass se satura,
// basta con repetir la orden. Al completarse escribe source/urbana/datos/cobertura_osm.json.gz:
//   {fuente, licencia, areas:[[id, tags, poligonos]]}
// con id 'w123' o 'r123', y cada polígono como lista de anillos [lon,lat]: el primero es el
// exterior y los demás son huecos.
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {clasificar,porId,campus} from './coberturas.mjs'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url))
const cache=process.argv[2];if(!cache)throw Error('Falta la carpeta de caché')
mkdirSync(cache,{recursive:true})
// Caja de las 6.682 celdas: lon -74,227 a -74,009 y lat 4,466 a 4,834.
const PASO=.05,cuadros=[]
for(let a=0;a<8;a++)for(let b=0;b<5;b++)cuadros.push([4.46+a*PASO,-74.24+b*PASO])
const servidores=['https://overpass-api.de/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter']
// Vías cerradas por uso o cobertura; de las relaciones, además, plazas, equipamientos y riberas.
const claves=['landuse','natural','leisure','landcover','golf']
const ruta=([la,lo])=>cache+'/'+la.toFixed(2)+'_'+lo.toFixed(2)+'.json'
async function bajar(c,k){
 const [la,lo]=c,b=[la,lo,la+PASO,lo+PASO].map(v=>v.toFixed(4)).join(',')
 const q='[out:json][timeout:60];('+claves.map(v=>`way["${v}"](${b});`).join('')+
  `relation["type"="multipolygon"][~"^(landuse|natural|leisure|landcover|golf|waterway|place|amenity|military)$"~"."](${b}););out geom;`
 for(let n=0;n<4;n++){
  try{
   const r=await fetch(servidores[(k+n)%servidores.length],{method:'POST',body:'data='+encodeURIComponent(q),
    headers:{'content-type':'application/x-www-form-urlencoded','user-agent':'bogotown-cobertura/1.0'},signal:AbortSignal.timeout(70000)})
   const t=await r.text()
   if(r.ok&&t.startsWith('{')&&!/"remark": *"runtime error/.test(t)){writeFileSync(ruta(c),t);return true}
   console.log(b,r.status,t.slice(0,80).replace(/\s+/g,' '))
  }catch(e){console.log(b,e.message)}
  await new Promise(r=>setTimeout(r,6000*(n+1)))
 }
 return false
}
if(!process.argv.includes('--unir')){
 const faltan=cuadros.filter(c=>!existsSync(ruta(c)));let k=0
 await Promise.all([0,1].map(async()=>{while(k<faltan.length){const n=k++;console.log(ruta(faltan[n]).split('/').pop(),await bajar(faltan[n],n)?'bajado':'FALTA')}}))
}
if(cuadros.some(c=>!existsSync(ruta(c)))){console.log('Quedan cuadros por bajar: repite la orden.');process.exit(1)}
// Une los tramos de una relación en anillos cerrados.
function coser(tramos){
 const libres=tramos.map(t=>t.slice()),anillos=[],ig=(a,b)=>a[0]===b[0]&&a[1]===b[1]
 while(libres.length){
  const r=libres.pop()
  for(let sigue=true;sigue&&!ig(r[0],r.at(-1));){
   sigue=false
   for(let k=0;k<libres.length;k++){
    const t=libres[k]
    if(ig(t[0],r.at(-1)))r.push(...t.slice(1))
    else if(ig(t.at(-1),r.at(-1)))r.push(...t.slice(0,-1).reverse())
    else continue
    libres.splice(k,1);sigue=true;break
   }
  }
  if(r.length>3&&ig(r[0],r.at(-1)))anillos.push(r)
 }
 return anillos
}
const dentro=(r,[x,y])=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++)if((r[a][1]>y)!==(r[b][1]>y)&&x<(r[b][0]-r[a][0])*(y-r[a][1])/(r[b][1]-r[a][1])+r[a][0])s=!s;return s}
const areas=new Map(),abiertas=[]
const puntos=g=>(g||[]).filter(Boolean).map(p=>[+p.lon.toFixed(7),+p.lat.toFixed(7)])
for(const c of cuadros)for(const e of JSON.parse(readFileSync(ruta(c),'utf8')).elements){
 const id=e.type[0]+e.id
 if(areas.has(id))continue
 const t={...e.tags};for(const k of Object.keys(t))if(/^(addr|source|contact|name:|alt_name|old_name|website|phone|opening|wikidata|wikipedia|email|description|note|created|operator:)/.test(k))delete t[k]
 let P
 if(e.type==='way')P=[[puntos(e.geometry)]].filter(([r])=>r.length>3&&r[0][0]===r.at(-1)[0]&&r[0][1]===r.at(-1)[1])
 else{
  const de=rol=>e.members.filter(m=>m.type==='way'&&(rol==='inner'?m.role==='inner':m.role!=='inner')).map(m=>puntos(m.geometry)).filter(g=>g.length>1)
  const ext=coser(de('outer'));P=ext.map(r=>[r])
  for(const h of coser(de('inner'))){const p=P.find(([r])=>dentro(r,h[0]))||P.find(([r])=>h.some(q=>dentro(r,q)));if(p)p.push(h)}
  if(!ext.length)abiertas.push(id)
 }
 if(P.length)areas.set(id,[id,t,P])
}
// Al repositorio no va lo construido ni las vías cerradas que el generador ya pintaba: pesan mucho
// y no se usan. Con TODO=1 se conservan, para contar etiquetas con contar_cobertura.mjs.
const etiquetas=['landuse','natural','leisure','landcover','golf','waterway','place','amenity','name']
const construido=/^(residential|industrial|commercial|retail|construction|proposed|garages|railway)$/
if(!process.env.TODO)for(const [id,[,t]] of areas)if(!campus[id]){
 const tipo=clasificar(t,id)
 if(!tipo&&(construido.test(t.landuse)||!t.landuse&&!t.natural&&t.leisure!=='sports_centre')||id[0]==='w'&&tipo&&!/^(wetland|tree_group)$/.test(t.natural)&&!/^(farmland|orchard)$/.test(t.landuse)&&!porId[id]){areas.delete(id);continue}
 for(const k of Object.keys(t))if(!etiquetas.includes(k))delete t[k]
}
const lista=[...areas.values()].sort((a,b)=>a[0]<b[0]?-1:1)
const salida=RAIZ+'source/urbana/datos/cobertura_osm.json.gz'
writeFileSync(process.env.SALIDA||salida,gzipSync(JSON.stringify({fuente:'OpenStreetMap por Overpass, '+new Date().toISOString().slice(0,10),licencia:'ODbL 1.0, © colaboradores de OpenStreetMap',areas:lista}),{level:9}))
console.log('áreas',lista.length,'relaciones',lista.filter(a=>a[0][0]==='r').length,'sin cerrar',abiertas.join(' '))
