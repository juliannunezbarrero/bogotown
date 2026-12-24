// Comprobar tanto los datos de producción como la malla que recibe el juego.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {perfilNorte,entornoNorteVia} from '../dist/fachadasNorte.js'
import {filas,exclusiones,tramos} from '../dist/norteDatos.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
import {enMapa,interiorMapa} from '../dist/cobertura.js'

const raiz=new URL('../dist/ciudad/',import.meta.url)
const raw=p=>gunzipSync(readFileSync(new URL(p+'.bin',raiz)))
const abrir=p=>JSON.parse(raw(p))
const archivos=dir=>readdirSync(new URL(dir,raiz)).filter(n=>/^-?\d+_-?\d+\.bin$/.test(n)).map(n=>n.slice(0,-4))
const ext=archivos('norte/')
assert.deepEqual(new Set(ext),sectoresNorte)
assert.ok(ext.length>=190)
const celdas=new Set(),ids=new Set(),paginas=new Set(),perfiles=new Set()
for(const dir of ['','norte/'])for(const key of archivos(dir)){
 const [i,j]=key.split('_').map(Number)
 assert.ok(!celdas.has(i*64+j),key)
 celdas.add(i*64+j)
 assert.ok(interiorMapa(i*256,j*256-115),key)
 const pagina=Math.round(i/3)+'_'+Math.round(j/3)
 if(!paginas.has(pagina))assert.equal(raw('mdt/'+pagina).length,103*103*2,pagina)
 paginas.add(pagina)
 const datos=abrir(dir+key)
 for(const [id,n,,ring,frentes] of datos[1]){
  if(dir)assert.ok(!ids.has(id),'Repetido '+id)
  ids.add(id)
  const f=perfilNorte(id)
  if(!f)continue
  perfiles.add(id)
  assert.ok(f.frente===-1&&f.hito||frentes.includes(f.frente)&&ring[f.frente])
  assert.ok(n<16&&Number.isFinite(f.modulo)&&f.modulo>0&&Number.isFinite(f.intensidad))
 }
}
assert.equal(perfiles.size,filas.length)
for(const ruta of new Set(tramos.map(t=>t[0]))){
 const {default:ficha}=await import('./norte/'+ruta+'.mjs')
 for(const id of ficha.conservar??[])assert.equal(perfilNorte(id),undefined)
 for(const {id,nombre} of ficha.hitos)assert.ok(perfilNorte(id)?.hito,nombre)
}
for(const [ruta,centros] of Object.entries(exclusiones)){
 assert.equal(centros.length,ruta==='c116'?6:3)
 const vias=new Set(tramos.filter(t=>t[0]===ruta).flatMap(t=>t[1]))
 for(const [x,z] of centros)for(const nombre of vias)assert.equal(entornoNorteVia(nombre,x,z),undefined)
}
assert.ok(entornoNorteVia('Avenida Calle 94',400,-330))
assert.ok(entornoNorteVia('Avenida Calle 116',-500,-2310))
assert.ok(enMapa(-6500,0)&&enMapa(1000,10000))
assert.ok(!enMapa(-26000,0)&&!enMapa(0,30000))
for(const [x,z] of [[283,-3484],[-6672,-2145],[-3412,-934],[2696,8409],[1468,4945]])assert.ok(interiorMapa(x,z))
const {construirSector,limpiar}=await preparar()
try{
 const muestra=process.argv.includes('--todo')?ext:['-26_-7','6_13','8_25','10_35','1_-14','-15_-4']
 for(const key of [...muestra,'2_5','-1_-3','-3_-8','5_6','2_-1','2_-9']){
  const g=await construirSector(key,2)
  assert.ok(g.children.length,key)
  for(const {geometry:m} of g.children){
   assert.ok(Number.isFinite(m.boundingSphere?.radius),key)
   assert.ok(m.attributes.position.array.every(Number.isFinite),key)
   m.dispose()
  }
 }
 console.log({celdas:celdas.size,exteriores:ext.length,paginas:paginas.size,perfiles:perfiles.size,mallasVerificadas:muestra.length+6})
}finally{await limpiar()}
