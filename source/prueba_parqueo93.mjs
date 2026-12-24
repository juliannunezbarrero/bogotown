import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {parqueo93,vadoParqueo93} from '../dist/parqueo93.js'
import {asentar,altura,cargarRelieve} from '../dist/relieve.js'

const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
const [x0,z0,u,v,semi]=vadoParqueo93
const P=(s,y,d)=>[x0+s*u-d*v,y,z0+s*v+d*u]
const local=(x,z)=>[(x-x0)*u+(z-z0)*v,-(x-x0)*v+(z-z0)*u]
const [render,barrio,nucleo,sector]=await Promise.all([
 leer('render.js').then(String),leer('barrio.js').then(String),
 leer('barrio.json').then(JSON.parse),leer('ciudad/1_0.bin').then(b=>JSON.parse(gunzipSync(b)))
])
const eje=sector[0].find(([, ,n,r])=>n==='Calle 93'&&r.some(([x])=>x===1280))
const bordillo=sector[4].find(r=>r.some(([x,z])=>x===1280&&z===66))
assert.ok(eje&&bordillo)
const [[ax,az],[bx,bz]]=bordillo.map(([x,z])=>[x/10,z/10])
assert.ok(Math.abs(z0-(az+(x0-ax)*(bz-az)/(bx-ax)))<.0001)
const arboles=sector[3].map(([x,z])=>local(x/10,z/10))
assert.ok(arboles.every(([s,d])=>Math.abs(s)>semi+.75||Math.abs(d)>=2.9))

globalThis.fetch=async ruta=>new Response(await leer(ruta))
await cargarRelieve()
const dentro=(x,z,ring)=>{
 let interior=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)interior=!interior
 }
 return interior
}
const huellas=nucleo[0].filter(([id,lo])=>id===19009&&lo===0).map(([, , ,r])=>r)
let anterior
for(const movil of [false,true]){
 const scene=new T.Scene(),mats={}
 const lote=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting'))
 const Batch=Function('T','scene','mats','V','col',lote.replace('export class Batch','class Batch')+
  ';return Batch')(T,scene,mats,(...p)=>new T.Vector3(...p),c=>new T.Color(c))
 for(const nombre of ['solid','paving','old','paint','glass','cement']){
  mats[nombre]=new T.MeshBasicMaterial()
  mats[nombre].name=nombre
 }
 const b=new Batch(),obstaculos=[],rotulos=new Map()
 b.porMaterial=movil
 const pad=Function('b',barrio.slice(barrio.indexOf('function pad('),barrio.indexOf('function shadow('))+
  ';return pad')(b)
 const sign=(t,bg,fg,x,y,z,w,h,a)=>{
  const canvas={width:512,height:Math.round(512*h/w)}
  const ctx=new Proxy({},{get:()=>()=>{}})
  canvas.getContext=()=>ctx
  const map=new T.CanvasTexture(canvas)
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshPhongMaterial({map,emissiveMap:map}))
  mesh.position.set(x,y,z);mesh.rotation.y=-a
  scene.add(mesh)
  rotulos.set(t,mesh)
  return mesh
 }
 parqueo93({b,pad,circle:(...p)=>obstaculos.push(p),sign})
 const triangulos=Object.values(b.chunks).reduce((n,g)=>n+g.i.length/3,rotulos.size*2)
 b.finish()
 const pantalla=rotulos.get(' ')
 assert.ok(pantalla.material.transparent&&pantalla.material.opacity>.7&&pantalla.material.opacity<1)
 assert.ok(pantalla.geometry.parameters.width>15&&pantalla.geometry.parameters.height>2.5)
 assert.equal(rotulos.size,3)
 for(const m of scene.children){
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  if(!m.position.x)for(let i=0,p=m.geometry.attributes.position;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),[,d]=local(x,z)
   assert.ok(d>=2.55&&x<185.62&&x>161.50,[x,z,d])
   assert.ok(huellas.every(r=>!dentro(x,z,r)),[x,z])
  }
  asentar(m)
 }
 scene.updateMatrixWorld()
 const rayo=new T.Raycaster()
 function primerImpacto(s,y,objetivo=5.66){
  const [x,,z]=P(s,y,2.65),[a,,c]=P(s,y,objetivo)
  rayo.set(new T.Vector3(x,y+altura(a,c),z),new T.Vector3(-v,0,u))
  return rayo.intersectObjects(scene.children)[0]
 }
 assert.equal(primerImpacto(0,4.6)?.object,pantalla)
 assert.ok(primerImpacto(0,1.5)?.distance>10)
 assert.ok(primerImpacto(-3.5,2.365)?.distance<3.25)
 assert.equal(primerImpacto(13.5,2.83,7.01)?.object,rotulos.get('Café · Deli · Postres'))

 const libre=(s,d,r)=>{
  const [x,,z]=P(s,0,d)
  return obstaculos.every(([a,b,R])=>Math.hypot(x-a,z-b)>R+r)
 }
 for(let d=0;d<14;d+=.05)for(const s of [-.8,0,.8])assert.ok(libre(s,d,.95),[s,d])
 for(let s=-5.9;s<17.25;s+=.05)assert.ok(libre(s,2.15,.42),s)
 for(const [s,d] of [[-3.5,5.66],[4.1,5.66],[3.8,7.13],[13.5,7.21],[0,17.65]]){
  assert.ok(!libre(s,d,.32),[s,d])
 }
 assert.ok(triangulos<850,triangulos)
 assert.ok(obstaculos.length<275,obstaculos.length)
 if(anterior)assert.deepEqual(obstaculos,anterior)
 anterior=obstaculos
 console.log({movil,triangulos,lotes:scene.children.length-rotulos.size,rotulos:rotulos.size,colisiones:obstaculos.length})
}
