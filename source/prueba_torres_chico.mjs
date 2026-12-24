// node source/prueba_torres_chico.mjs
// Verifica las huellas tal y como llegan del sector y el ajuste vertical
// de ciudad.js. No requiere contexto WebGL.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {torre} from '../dist/torres.js'
const base=new URL('../dist/',import.meta.url)
const leer=ruta=>readFile(new URL(ruta,base))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
await cargarRelieve()
const edificios=new Map([
 [1524035820,[3.09,[1,14,16,18,19]]],
 [1399195166,[3.09,[1,14,15,16,17,18,21]]],
 [1300921932,[3.62,[6,10,19,21]]],
 [1434505048,[3.62,[1,7,16,19]]]
])
function dentro(x,z,r){
 let interior=false
 for(let i=0;i<r.length;i++){
  const [a,h]=r[i],[b,k]=r[(i+1)%r.length],u=b-a,v=k-h
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-h)*v)/(u*u+v*v)))
  if(Math.hypot(x-a-u*t,z-h-v*t)<.0001)return true
  if((z>h)!==(z>k)&&x<a+u*(z-h)/v)interior=!interior
 }
 return interior
}
function medir(predio,nivel){
 const [id,n,uso,r,frentes]=predio,[paso,pisos]=edificios.get(id)
 const cotas=r.map(([x,z])=>altura(x,z)),max=Math.max(...cotas),min=Math.min(...cotas)
 const medio=(max+min)*.5,h=Math.max(3.4,Math.min(n*2.9,max-min+1.4))
 const techos=new Map()
 let caras=0,barandas=0,luces=0,vidriosMuseo=0,vidriosVirrey=0
 const b={face(mat,p,col,uv){
  assert.equal(mat,'urbano')
  assert.equal(uv.length,p.length*2)
  assert.ok(uv.every(Number.isFinite))
  const mundo=p.map(([x,y,z])=>{
   assert.ok(dentro(x,z,r),'Saliente '+id+' en '+x+','+z)
   const cota=altura(x,z)
   return new T.Vector3(x,cota+y+(medio-cota)*Math.min(1,Math.max(0,(y-.16)/h)),z)
  })
  for(let j=1;j+1<mundo.length;j++){
   const tri=new T.Triangle(mundo[0],mundo[j],mundo[j+1])
   assert.ok(tri.getArea()>1e-6,'Cara degenerada en '+id)
   caras++
   if(uv[1]===-2){
    const piso=Math.round((p[0][1]-.16)/paso)
    assert.ok(pisos.includes(piso))
    if(piso>=7)for(const v of mundo)assert.ok(Math.abs(v.y-medio-.16-piso*paso)<1e-6)
    techos.set(piso,(techos.get(piso)||0)+tri.getArea())
   }
  }
  if(uv[1]===-7)barandas++
  if(uv[1]===-14)luces++
  if(Math.floor(uv[0]/256)===19&&uv[1]<=-16)vidriosVirrey++
  if(Math.floor(uv[0]/256)===16&&uv[1]<=-16)vidriosMuseo++
 }}
 torre(T,b,id,n,uso,r,frentes,nivel,0xababab,3,{})
 assert.deepEqual([...techos.keys()],pisos)
 for(let j=1;j<pisos.length;j++)assert.ok(techos.get(pisos[j])<techos.get(pisos[j-1]))
 assert.equal(vidriosVirrey>0,id===1524035820)
 assert.equal(luces,nivel===2&&id!==1524035820?2:0)
 assert.equal(barandas>0,id===1524035820?nivel>0:nivel===2)
 assert.equal(vidriosMuseo>0,id===1300921932)
 assert.ok(caras<[235,520,970][nivel],'Presupuesto de geometría excedido '+caras+' en nivel '+nivel)
 return caras
}
for(const sector of ['3_-1','4_1','4_2']){
 const [i,j]=sector.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const datos=JSON.parse(gunzipSync(await leer('ciudad/'+sector+'.bin')))
 for(const predio of datos[1])if(edificios.has(predio[0])){
  for(const p of predio[3]){p[0]/=10;p[1]/=10}
  console.log(predio[0],[0,1,2].map(n=>medir(predio,n)))
  edificios.delete(predio[0])
 }
}
assert.equal(edificios.size,0)
