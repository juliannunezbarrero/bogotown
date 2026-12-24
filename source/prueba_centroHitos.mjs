// node source/prueba_centroHitos.mjs
// Los hitos del centro: predios que existen y no comparte otro módulo,
// geometría finita, niveles de detalle crecientes y siluetas a la altura real.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {celdasHitos,dibujar,murosInstitucionales,prediosHitos,reemplazosHitos,sustituye} from '../dist/centroHitos.js'
import {reemplazosCandelaria} from '../dist/candelaria.js'
import {reemplazosOro} from '../dist/oro.js'

const dist=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,dist))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await leer(p))
const materiales=/^(cement|concretoFoto|solid|glass|brick|clay|paving)$/
// [celda, x, z, radio, altura sobre el terreno, nombre]
const señales=[
 ['8_36',1994.7,9252.2,4,53,'Torre central del Carmen'],
 ['8_36',2020.4,9254.3,7,36,'Cúpula del Carmen'],
 ['8_36',1989,9248,4,32,'Torrecillas del frontis del Carmen'],
 ['7_33',1841,8324.5,25,150,'Remate del Avianca'],
 ['7_36',1814.7,9093,7,34,'Cúpula de San Ignacio'],
 ['7_36',1803,9036.4,6,32,'Torre de San Ignacio'],
 ['7_36',1776.6,9049.6,22,14,'Fachada de San Bartolomé sobre la plazoleta'],
 ['7_36',1850,9060,18,9,'Museo Colonial'],
 ['7_36',1910,9050,30,10,'Palacio de San Carlos'],
 ['8_35',2112.7,8926.8,4,26,'Torre de La Candelaria'],
 ['8_35',2180,8915,30,8,'Convento de La Candelaria'],
 ['6_36',1626,9128,5,19,'Espadaña de Santa Clara']
]
try{
 const vistos=new Set(),totales={},enPlazoleta=[]
 for(const id of celdasHitos){
  const [i,j]=id.split('_').map(Number)
  for(const a of [-140,140])for(const c of [-260,40])await cargarPagina(i*256+a,j*256+c)
  let d
  for(const carpeta of ['urbana','norte']){
   try{d=JSON.parse(gunzipSync(await leer('ciudad/'+carpeta+'/'+id+'.bin')));break}
   catch(e){if(e.code!=='ENOENT')throw e}
  }
  assert.ok(d,'Falta el sector '+id)
  const ids=new Set(d[1].map(p=>p[0]))
  for(const k of reemplazosHitos[id]){
   assert.ok(ids.has(k),id+' carece de '+k)
   assert.ok(!reemplazosCandelaria[id]?.includes(k)&&!reemplazosOro[id]?.includes(k),'Predio compartido '+k)
  }
  for(const p of d[1]){
   assert.equal(sustituye(p[0],id),prediosHitos.has(p[0])&&reemplazosHitos[id].includes(p[0]))
   p[3]=p[3].map(([x,z])=>[x/10,z/10])
  }
  const caras=[]
  for(const n of [0,1,2]){
   let total=0,anterior=0,maxPaso=0
   const fin=v=>assert.ok(v.every(Number.isFinite),id+' '+v)
   const b={
    face(m,p,c,uv){
     assert.match(m,materiales);assert.match(c,/^#[0-9a-f]{6}$/i)
     assert.ok(p.length===3||p.length===4);assert.equal(uv.length,p.length*2);fin(uv)
     for(const v of p){
      fin(v)
      assert.ok(Math.abs(v[0]-i*256)<300&&Math.abs(v[2]-j*256+115)<300,id+' fuera '+v)
      assert.ok(v[1]>-30&&v[1]<170,id+' altura '+v)
      if(id==='7_36'&&v[0]>1764&&v[0]<1789&&v[2]>9040&&v[2]<9063&&v[1]>1)enPlazoleta.push(v.map(q=>+q.toFixed(1)))
      for(const [s,x,z,r,h,nombre] of señales)if(s===id&&Math.hypot(v[0]-x,v[2]-z)<r&&v[1]>=h)vistos.add(nombre+' n'+n)
     }
     total++
    },
    rod(m,c,a,e,r){fin(a);fin(e);assert.ok(r>0);assert.ok(Math.hypot(a[0]-e[0],a[1]-e[1],a[2]-e[2])>.01,'vara nula')}
   }
   for(const _ of dibujar(b,{id},n,d,altura,T)){maxPaso=Math.max(maxPaso,total-anterior);anterior=total}
   assert.ok(maxPaso<3500,id+' n'+n+' paso '+maxPaso)
   caras.push(total)
  }
  if(id!=='9_35')assert.ok(caras[2]>caras[1]&&caras[1]>caras[0],id+' '+caras)
  totales[id]=caras
  // Tope propio de la manzana de San Bartolomé: toda la celda queda en +2,9 % de cerca y -5,2 % a media distancia.
  if(id==='7_36')assert.ok(caras[0]<1100&&caras[1]<2600&&caras[2]<12500,'peso de 7_36 '+caras)
 }
 // Las siluetas altas existen desde el nivel lejano.
 for(const [,,,,,nombre] of señales){
  assert.ok(vistos.has(nombre+' n2'),'Falta '+nombre)
  if(/Torre|Cúpula|Remate|Espadaña/.test(nombre))assert.ok(vistos.has(nombre+' n0'),'Falta de lejos '+nombre)
 }
 const muros=[];murosInstitucionales('7_36',(...a)=>muros.push(a));murosInstitucionales('0_0',()=>assert.fail())
 // La plazoleta de San Bartolomé es abierta: sus muros y el prócer chocan, se entra desde la esquina y el centro queda libre.
 assert.equal(muros.length,3)
 const choca=(x,z)=>muros.some(([a,c,w,l,f])=>{const u=x-a,v=z-c;return Math.abs(u*Math.cos(f)+v*Math.sin(f))<w/2+.3&&Math.abs(v*Math.cos(f)-u*Math.sin(f))<l/2+.3})
 for(let i=0;i<=20;i++)assert.ok(!choca(1763.5+i*.8,9029+i*1.6),'entrada de la plazoleta tapada')
 assert.ok(choca(1785,9032.9)&&choca(1760.6,9050)&&choca(1772,9034.2))
 assert.deepEqual(enPlazoleta,[],'volumen dentro de la plazoleta')
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null)],[])
 console.log(JSON.stringify({predios:prediosHitos.size,carasPorNivel:totales}))
}finally{globalThis.fetch=fetchReal}
