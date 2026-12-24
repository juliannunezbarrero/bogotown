// node source/prueba_canal127.mjs
import assert from 'node:assert/strict'
import {readdir,readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
// Los módulos de cada sector piden su relieve y sus casas al juego: aquí salen del disco.
globalThis.matchMedia??=()=>({matches:false,addEventListener(){}})
globalThis.fetch=async ruta=>{try{return new Response(await readFile(new URL(String(ruta).split('?')[0],new URL('../dist/',import.meta.url))))}catch{return new Response('',{status:404})}}
import * as T from '../dist/three.module.min.js'
import {secciones} from '../dist/canal127Datos.js'
import {redAgua} from '../dist/aguaDatos.js'
import {sustituyeAgua127,celdas127,cortar127,dibujar,interior127,murosInstitucionales} from '../dist/canal127.js'
import {prepararSede,conjuntoDe} from '../dist/sedes.js'
import {recortesDe} from '../dist/recortes.js'

const dir=new URL('../dist/ciudad/',import.meta.url)
const vias=[]
for(const carpeta of [dir,new URL('norte/',dir)])for(const f of await readdir(carpeta)){
 if(!f.endsWith('.bin')||!f.includes('_'))continue
 const [i,j]=f.split('.')[0].split('_').map(Number)
 if(!Number.isFinite(i+j)||i< -12||i>6||j< -15||j> -8)continue
 const [red]=JSON.parse(gunzipSync(await readFile(new URL(f,carpeta))))
 for(const [cm,,,r] of red)for(let k=1;k<r.length;k++){
  const [x,z]=r[k-1].map(t=>t/10),[a,b]=r[k].map(t=>t/10)
  const u=a-x,v=b-z,l=u*u+v*v
  if(l)vias.push({x,z,u,v,l,w:cm/100})
 }
}
assert.ok(vias.length)
function despejado(x,z){
 for(const t of vias){
  const a=x-t.x,b=z-t.z,r=Math.min(1,Math.max(0,(a*t.u+b*t.v)/t.l))
  if((a-t.u*r)**2+(b-t.v*r)**2<t.w**2)return false
 }
 return true
}

// En un borde de sector la corriente debe conservar la misma fase
// aunque las dos celdas se construyan en distinto orden.
const uniones=new Map()
let metros=0,puntos=0,caras=0,inicios=0,finales=0,obstaculos=0,bytes=0
const mats={grass:new T.MeshBasicMaterial(),paving:new T.MeshBasicMaterial(),road:new T.MeshBasicMaterial(),corriente:{}}
for(const id of celdas127){
 await prepararSede(id)
 assert.ok(conjuntoDe(id).some(g=>g.mod.cortar127))
 const g=new T.Group()
 for(const m of [mats.road,mats.grass,mats.paving])g.add(new T.Mesh(undefined,m))
 cortar127(g,id,T,mats)
 assert.equal(g.children[0].material,mats.road)
 const [corte]=recortesDe(g.children[1].material)
 assert.equal(corte.tipo,'canal127')
 assert.equal(recortesDe(g.children[2].material)[0],corte)
 const {data,width,height}=corte.textura.image
 bytes+=data.byteLength
 const {x:x0,y:z0,z:fx,w:fz}=corte.mapa
 function hueco(x,z){
  return data[Math.floor((z-z0)*fz*height)*width+Math.floor((x-x0)*fx*width)]===255
 }
 let pasos=0
 for(const r of secciones[id]??[]){
  inicios+=+r.inicio;finales+=+r.fin
  for(let k=1;k<r.perfiles.length;k++){
   const a=r.perfiles[k-1],b=r.perfiles[k],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   assert.ok(l>0&&l<7.1)
   pasos++;metros+=l
   for(let j=0;j<8;j++){
    const [x,z,nx,nz]=a.map((v,i)=>v+(b[i]-v)*(j+.5)/8)
    if(l>3&&j>0&&j<7)assert.ok(hueco(x,z),id+' fondo cubierto')
    for(const w of [-3.93,0,3.93]){
     assert.ok(despejado(x+nx*w,z+nz*w),id+' calzada invadida')
     puntos++
    }
   }
  }
 }
 let muros=0
 murosInstitucionales(id,(x,z,w,d,a)=>{
  assert.ok([x,z,w,d,a].every(Number.isFinite))
  assert.ok(despejado(x,z))
  muros++
 })
 assert.equal(muros,pasos);obstaculos+=muros
 for(const n of [0,1,2]){
  let agua=0
  const b={face(m,q,c,uv){
   assert.ok(q.flat().every(Number.isFinite))
   if(uv)assert.ok(uv.every(Number.isFinite))
   if(m==='corriente'){
    agua++;assert.ok(q.every(p=>p[1]<-1))
    assert.ok(uv[2]>uv[0])
    if(n===2)for(const [i,j] of [[0,3],[1,2]]){
     const clave=[0,2].map(k=>((q[i][k]+q[j][k])/2).toFixed(2)).join(',')
     const fase=uv[i*2]
     if(uniones.has(clave))assert.ok(Math.abs(uniones.get(clave)-fase)<.00002,clave)
     else uniones.set(clave,fase)
    }
   }
   caras++
  }}
  for(const _ of dibujar(b,{id},n,null,null,T,mats)){}
  assert.equal(agua,pasos)
 }
}
assert.equal(inicios,finales)
assert.equal(uniones.size,obstaculos+inicios)
assert.ok(metros>2990&&metros<3000)
assert.equal(celdas127.flatMap(id=>(redAgua[id]??[]).filter(([w,,r])=>w===7&&sustituyeAgua127(id,r))).length,10)
assert.ok(!sustituyeAgua127('-4_-11',[[1,1],[2,2]]))
assert.ok(bytes<8e6)
const u=.826,v=-.564
assert.ok(interior127('1_-13',128-v*9,-3421+u*9,-u,-v))
assert.ok(!interior127('1_-13',128-v*9,-3421+u*9,u,v))
assert.ok(!interior127('1_-13',128-v*24,-3421+u*24,-u,-v))
assert.ok(!interior127('1_-13',128,-3421,-v,u))
console.log({metros:Math.round(metros),tramos:inicios,puntos,caras,obstaculos,bytes})
