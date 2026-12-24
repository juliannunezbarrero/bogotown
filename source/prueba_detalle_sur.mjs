// node source/prueba_detalle_sur.mjs
// Probar el recorrido real de los anillos, aislando los paños sustituidos.
// No exige un servidor WebGL ni carga la aplicación.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {detalleSur,retiros93} from '../dist/detalleSur.js'
import {frente} from '../dist/frentes.js'
import {cargarRelieve,altura,asentar} from '../dist/relieve.js'

const leer=r=>readFile(new URL('../dist/'+r,import.meta.url))
const barrio=String(await leer('barrio.js')),render=String(await leer('render.js'))
globalThis.fetch=async ruta=>new Response(await leer(ruta))
await cargarRelieve()
const data=JSON.parse(await leer('barrio.json'))[0]
const scene=new T.Scene(),mats={}
for(const m of ['solid','glass','steel','paving','old','cement','clay','ash','oak','warm','pavers','grass']){
 mats[m]=new T.MeshBasicMaterial()
 mats[m].name=m
}
const Batch=Function('T','scene','mats','V','col',render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting')).replace('export class Batch','class Batch')+';return Batch')(T,scene,mats,()=>new T.Vector3(),c=>new T.Color(c))
function probar(mobile){
 scene.clear()
 const b=new Batch(),walls=[],circulos=[],rotulos=[]
 b.porMaterial=mobile
 const sign=(t,bg,fg,x,y,z,w,h,a=0)=>{
  assert.ok([x,y,z,w,h,a].every(Number.isFinite))
  assert.ok(Math.cos(a)*z<0,t)
  rotulos.push(t)
 }
 const nuevos=new Set(),predios=new Map()
 let muestras=0
 // Aislar cada fachada de la 93. Repetir el recorrido con el perfil anterior
 // para comprobar que el resto de la simulación conserva la semilla.
 const franjas=barrio.slice(barrio.indexOf('const types='),barrio.indexOf('function pad('))
 const anillos=barrio.slice(barrio.indexOf('for(let [id,lo,hi,r] of data)'),barrio.indexOf('parqueo93({',barrio.indexOf('for(let [id,lo,hi,r] of data)')))
 const simular=Function('T','b','sign','detalleSur','rnd','walls','data','frente',`
  const mobile=false,pick=a=>{rnd();return a[0]},tone=c=>c,dark=0,chrome=0,trim=0,PI=Math.PI
  const sur17=()=>false,frenteActividad=sur17,frente93Amarilla=sur17,norte=sur17,avenida=sur17,occidente=sur17,dieciseis=sur17
  ${franjas}
  ${anillos}
 `)
 const omitir={box(){},face(){}}
 const clave=({id,lo,midX,midZ})=>[id,lo,midX,midZ].join('/')
 simular(T,omitir,sign,(ctx,rnd)=>{
  const antes=muestras
  if(detalleSur({...ctx,b,mobile,box:(c,x,y,d,w,h,p,m='solid')=>b.box(m,c,...ctx.P(x,y,d),w,h,p,ctx.ang),
   face:(m,c,x,y,w,h,d)=>b.face(m,[ctx.P(x,y,d),ctx.P(x,y+h,d),ctx.P(x+w,y+h,d),ctx.P(x+w,y,d)],c)},rnd,walls)){
   nuevos.add(clave(ctx))
   predios.set(ctx.id,(predios.get(ctx.id)||0)+muestras-antes)
  }
  return true
 },()=>muestras++,[],data,frente)
 const previos=new Map()
 let id
 simular(T,omitir,()=>{},ctx=>{
  id=ctx.id
  return !nuevos.has(clave(ctx))
 },()=>previos.set(id,(previos.get(id)||0)+1),[],data,frente)
 for(const [id,n] of predios)assert.equal(n,previos.get(id)||0,'muestras '+id)
 assert.equal(predios.size,11)
 for(let id of [14008,14014,10009,13023])assert.ok(!predios.has(id))
 const triangulos=()=>Object.values(b.chunks).reduce((n,g)=>n+g.i.length/3,0)
 const fachadas=triangulos()
 const pad=Function('b',barrio.slice(barrio.indexOf('function pad('),barrio.indexOf('function shadow('))+';return pad')(b)
 retiros93({b,solid:(...p)=>b.box('solid',...p),pad,sign,circle:(...p)=>circulos.push(p)})
 const total=triangulos()
 b.finish()
 for(const m of scene.children){
  asentar(m)
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
 }
 scene.updateMatrixWorld()
 for(const nombre of ['PREVISORA','AVANTE 93','OXXO','DROGUERÍA CRUZ AZUL','POWER','novaiorque']){
  assert.equal(rotulos.filter(t=>t===nombre).length,1,nombre)
 }
 const rayo=new T.Raycaster()
 function impacto(x,y,s,m,z0,z1){
  rayo.set(new T.Vector3(x,y+altura(x,s*z0),0),new T.Vector3(0,0,s))
  const h=rayo.intersectObjects(scene.children)[0]
  assert.ok(h&&h.distance>z0&&h.distance<z1&&h.object.material.name===m,
   JSON.stringify([x,y,m,h?.distance,h?.object.material.name]))
  return h.face.normal
 }
 const izq=impacto(33.7,5,-1,'glass',8,9)
 const der=impacto(37.46,5,-1,'glass',8,9)
 assert.ok(izq.x<-.1&&der.x>.1)
 impacto(35.42,1.27,-1,'glass',8,9)
 impacto(48.65,1.44,1,'glass',10,11)
 impacto(58.33,1.44,1,'solid',10,11)
 impacto(54.06,5.49,1,'glass',11,12.5)
 impacto(78.36,1.77,1,'glass',10,11.4)
 impacto(-49.2,1.64,1,'solid',8,8.6)
 impacto(-72.15,1.81,1,'glass',10,11.6)
 function suelo(x,z,material){
  const base=altura(x,z)
  rayo.set(new T.Vector3(x,base+1,z),new T.Vector3(0,-1,0))
  const h=rayo.intersectObjects(scene.children)[0]
  assert.equal(h?.object.material.name,material,JSON.stringify([x,z,h?.distance]))
  return h.point.y-base
 }
 const rampaCalle=suelo(43.85,-9.17,'cement'),rampaFondo=suelo(43.85,-16.83,'cement')
 assert.ok(rampaCalle>.31&&rampaCalle<.33)
 assert.ok(rampaFondo-rampaCalle>.09&&rampaFondo-rampaCalle<.14)
 assert.ok(suelo(58.41,10.16,'solid')>suelo(58.41,9.92,'cement'))
 assert.ok(suelo(35.68,-8.24,'paving')>suelo(35.68,-8.55,'pavers'))
 assert.ok(suelo(-24.51,-8.73,'paving')>.34)
 function libre(x,z,r=.31){
  return circulos.every(([a,d,R])=>Math.hypot(a-x,d-z)>R+r)&&walls.every(([a,d,e,f,L])=>{
   const t=Math.max(0,Math.min(1,((x-a)*(e-a)+(z-d)*(f-d))/L**2))
   return Math.hypot(a+(e-a)*t-x,d+(f-d)*t-z)>r
  })
 }
 for(const [x,z] of [[48.26,10.11],[58.45,10.4],[43.8,-18.01],[35.73,-8.421],[-36.68,14],[78.904,10.61]]){
  for(let i=1;i<=50;i++)assert.ok(libre(x,z*i/50),[x,z,i].join('/'))
 }
 for(const [x,z] of [[35.73,-8.89],[-48,8.37],[-75.4,-9.14],[45.78,-13.15],[62.1,9.11]])assert.ok(!libre(x,z))
 console.log({mobile,predios:predios.size,bordes:nuevos.size,fachadas,retiros:total-fachadas,total,rotulos:rotulos.length,muestras})
 assert.ok(total<(mobile?10000:11500))
 return {walls,circulos,total}
}
const escritorio=probar(false),movil=probar(true)
assert.deepEqual(movil.walls,escritorio.walls)
assert.deepEqual(movil.circulos,escritorio.circulos)
assert.ok(movil.total<escritorio.total)
