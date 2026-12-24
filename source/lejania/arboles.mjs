// node source/lejania/arboles.mjs
// Copas lejanas de toda la ciudad, para que los árboles existan antes de que llegue su cuadra.
// Escribe dist/ciudad/arboles/<a>_<b>.bin (bloques de 8×8 celdas) y dist/arbolesIndice.js.
// Formato: 64 cantidades de 16 bits, una por celda, y luego 11 bytes por árbol: x y z en decímetros desde la
// esquina del bloque (con 256 m de margen), altura, pie de la copa y radio en decímetros, y dos tonos en 5-6-5.
// Las celdas van en grupos de 2×2, el mismo mosaico de 512 m con que se dibujan.
import {readFileSync,readdirSync,writeFileSync,existsSync,mkdirSync,unlinkSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {preparar} from '../prueba_carga.mjs'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),D=RAIZ+'dist/ciudad/',DESTINO=D+'arboles/'
const celdas=new Map()
for(const s of ['','norte/','urbana/'])for(const f of readdirSync(D+s))if(/^-?\d+_-?\d+\.bin$/.test(f))celdas.set(f.slice(0,-4),D+s+f)
const w=await preparar(false),{abrir}=await w.cargar('ciudad'),{copaLejana}=await w.cargar('arborizacion')
const rgb=h=>(h>>19&31)<<11|(h>>10&63)<<5|h>>3&31
const orden=(i,j)=>((j>>1)*4+(i>>1))*4+(j&1)*2+(i&1)
const bloques=new Map();let n=0
for(const [id,archivo] of celdas){
 const [i,j]=id.split('_').map(Number),a=Math.floor(i/8),b=Math.floor(j/8),clave=a+'_'+b
 let arboles
 // Los mismos retiros de abrir(): obras, metro, TransMilenio y parques.
 try{arboles=abrir(JSON.parse(gunzipSync(readFileSync(archivo))),id)[3]}catch(e){console.warn(id,e.message);continue}
 const x0=a*2048-128-256,z0=b*2048-243-256,out=[]
 for(const [x,z,h,t,taxon] of arboles){
  const c=h>=4?copaLejana(x,z,h,t,taxon):null
  if(!c)continue
  const r=Buffer.alloc(11),u8=v=>Math.max(1,Math.min(255,Math.round(v*10)))
  r.writeUInt16LE(Math.max(0,Math.min(65535,Math.round((c.x-x0)*10))),0);r.writeUInt16LE(Math.max(0,Math.min(65535,Math.round((c.z-z0)*10))),2)
  r[4]=u8(c.h);r[5]=u8(c.pie);r[6]=u8(c.radio);r.writeUInt16LE(rgb(c.claro),7);r.writeUInt16LE(rgb(c.oscuro),9)
  out.push(r)
 }
 if(!out.length)continue
 let q=bloques.get(clave);if(!q)bloques.set(clave,q=Array(64).fill(null))
 q[orden(i-a*8,j-b*8)]=out;n+=out.length
}
await w.limpiar()
mkdirSync(DESTINO,{recursive:true})
const indice=[]
for(const [k,q] of [...bloques].sort(([a],[b])=>a<b?-1:1)){
 const cabeza=Buffer.alloc(128);q.forEach((l,i)=>cabeza.writeUInt16LE(l?.length??0,i*2))
 const z=gzipSync(Buffer.concat([cabeza,...q.flatMap(l=>l??[])]),{level:9}),f=DESTINO+k+'.bin'
 const sello=createHash('sha1').update(z).digest('hex').slice(0,6)
 if(!existsSync(f)||!readFileSync(f).equals(z))writeFileSync(f,z)
 indice.push([...k.split('_').map(Number),sello])
}
for(const f of readdirSync(DESTINO))if(!bloques.has(f.replace('.bin','')))unlinkSync(DESTINO+f)
writeFileSync(RAIZ+'dist/arbolesIndice.js','// Bloques de 8×8 celdas con las copas lejanas y su versión. Generado por source/lejania/arboles.mjs.\nexport const arbolesIndice='+JSON.stringify(indice)+'\n')
console.log('árboles',n,'bloques',indice.length)
process.exit(0)
