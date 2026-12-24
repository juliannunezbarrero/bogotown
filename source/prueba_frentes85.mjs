// node source/prueba_frentes85.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {completar85,frente85} from '../dist/frentes85.js'

const ids=new Map([[1594732976,55],[811960218,36],[1546875844,48],[589442402,24],[-851529,13]])
const {T,mats,construirSector,limpiar,cargar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const vistos=new Set()
 for(const sector of ['0_4','1_4','2_4']){
  const raw=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+sector+'.bin',import.meta.url))))
  const tam=raw[1].length
  completar85(raw,sector)
  const d=abrir(raw,sector)
  assert.equal(d[1].length,tam+(sector==='0_4'?1:sector==='2_4'?-1:0))
  for(const [id,,,ring] of d[1]){
   if(!ids.has(id))continue
   assert(!vistos.has(id))
   vistos.add(id)
   for(const nivel of [0,1,2]){
    let cota=0,vidrios=0,avisos=0,caras=0
    const plantas=new Set()
    const lote={face(m,pts,c,uv){
     assert(mats[m]?.isMaterial,m)
     assert((pts.length===4||pts.length===3)&&pts.flat().every(Number.isFinite))
     assert(Number.isInteger(c)&&c>=0&&c<=0xffffff)
     cota=Math.max(cota,...pts.map(p=>p[1]))
     if(m==='glass')vidrios++
     if(m==='chapaAC'){
      assert.equal(id,1546875844)
      assert(uv.length===8&&uv.every(Number.isFinite))
      plantas.add(Math.floor((pts[0][1]-9.87)/3.22))
     }
     if(m==='rotulos85'){
      assert(uv.length===8&&uv.every(v=>v>=0&&v<=1))
      avisos++
     }
     caras++
    }}
    assert(frente85(T,mats,lote,id,nivel))
    assert(vidrios&&avisos&&caras<6500)
    if(id===1546875844)assert.equal(plantas.size,11)
    assert(cota>=ids.get(id)&&cota<ids.get(id)+4)
    if(nivel===2)console.log({id,cota,caras,vidrios,avisos})
   }
   assert(ring.length>=4)
  }
  const g=await construirSector(sector,2)
  assert(g.children.some(o=>o.material===mats.rotulos85))
  for(const o of g.children){
   assert(Number.isFinite(o.geometry.boundingSphere.radius))
   o.geometry.dispose()
  }
 }
 assert.deepEqual(vistos,new Set(ids.keys()))
 assert.equal(frente85(T,mats,null,0,2),false)
 // La losa base debe quedar neutra incluso lejos de la carrera 15.
 for(const [sector,x,z] of [['0_4',88,821],['0_1',80,221],['0_-6',0,-1599],['2_4',565,832],['-4_-2',-916,-718]]){
  const g=await construirSector(sector,2)
  let grises=0,lejos=0
  for(const o of g.children){
   const {position:p,color:c,uv}=o.geometry.attributes
   if(o.material===mats.paving)for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getZ(i)
    if(Math.abs(uv.getX(i)*4.15-a)>.001||Math.abs(uv.getY(i)*4.15-b)>.001)continue
    if(Math.abs(b-z)>12)continue
    assert(c.getZ(i)>c.getX(i),sector)
    if(Math.abs(a-x)<14)grises++
    if(Math.abs(a-x)>90)lejos++
   }
   o.geometry.dispose()
  }
  assert(grises>0&&lejos>0,sector+' '+grises+' '+lejos)
 }
}finally{await limpiar()}
