// node source/prueba_candelaria.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,reemplazosCandelaria,sustituye} from '../dist/candelaria.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const dist=new URL('../dist/',import.meta.url)
const archivo=p=>readFile(new URL(p,dist))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))

const puntos=[
 ['7_35',1767,8934,26,'solid','Campanarios de la Catedral'],
 ['7_35',1691,8896,8,'solid','Pórticos del Palacio de Justicia'],
 ['7_35',1703,8964,.1,'paving','Plaza de Bolívar'],
 ['6_35',1645,8911,14,'solid','Mansarda del Palacio Liévano'],
 ['7_36',1702,9028,10,'solid','Pórtico del Capitolio'],
 ['8_35',2060,8923,13,'glass','Biblioteca Luis Ángel Arango'],

 ['8_36',2057,8939,3,'solid','Entrada del Museo Botero'],
 ['9_34',2415,8587,6,'clay','Plaza de Mercado de La Concordia']
]
try{
 const ids=new Set(),vistos=new Set(),totales={}
 for(const [sector,lista] of Object.entries(reemplazosCandelaria)){
  const [x,z]=sector.split('_').map(Number)
  await cargarPagina(x*256,z*256-115)
  const archivoSector=async ()=>{
   for(const carpeta of ['urbana','norte']){
    try{return JSON.parse(gunzipSync(await archivo('ciudad/'+carpeta+'/'+sector+'.bin')))}
    catch(error){if(error.code!=='ENOENT')throw error}
   }
   assert.fail('Falta el sector '+sector)
  }
  const d=await archivoSector()
  for(const id of lista){
   assert.ok(d[1].some(p=>p[0]===id),sector+' carece de '+id)
   assert.ok(!ids.has(id),id+' está en dos celdas')
   ids.add(id)
  }
  for(const p of d[1]){
   assert.equal(sustituye(p[0],sector),lista.includes(p[0]))
   assert.equal(sustituye(p[0],'0_0'),false)
   p[3]=p[3].map(([a,b])=>[a/10,b/10])
  }
  const carasPorNivel=[]
  for(const n of [0,1,2]){
   let caras=0,porPaso=0,maxPorPaso=0
   const validar=v=>assert.ok(v.every(Number.isFinite),v.join(','))
   const lote={
    face(material,p,color,uv){
     assert.match(material,/^(cement|concretoFoto|solid|glass|brick|clay|pavers|paving)$/)
     assert.match(color,/^#[a-f0-9]{6}$/)
     assert.ok(p.length===3||p.length===4)
     assert.equal(uv.length,p.length*2)
     validar(uv)
     for(const v of p){
      validar(v)
      if(n===2)for(const [id,x,z,h,m,nombre] of puntos){
       if(id===sector&&material===m&&Math.hypot(v[0]-x,v[2]-z)<9&&v[1]>=h-.03)vistos.add(nombre)
      }
     }
     caras++
    },
    rod(material,color,a,b,r){
     validar(a)
     validar(b)
     assert.ok(r>0)
    }
   }
   for(const _ of dibujar(lote,{id:sector},n,d,altura,T)){
    maxPorPaso=Math.max(maxPorPaso,caras-porPaso)
    porPaso=caras
   }
   assert.ok(caras>30&&maxPorPaso<3000,sector+' nivel '+n+' caras '+caras+' paso '+maxPorPaso)
   carasPorNivel.push(caras)
  }
  assert.ok(carasPorNivel[2]>carasPorNivel[1]&&carasPorNivel[1]>carasPorNivel[0],sector+' '+carasPorNivel)
  totales[sector]=carasPorNivel
 }
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null)],[])
 for(const [,,,,,nombre] of puntos)assert.ok(vistos.has(nombre),'Falta '+nombre)
 console.log(JSON.stringify({sectores:Object.keys(totales).length,predios:ids.size,hitos:vistos.size,carasPorNivel:totales}))
}finally{
 globalThis.fetch=fetchReal
}
