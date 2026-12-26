// node source/prueba_uniandes.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {registerHooks} from 'node:module'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {arboladoOnce,dibujar,reemplazosUniandes,sustituye} from '../dist/uniandes.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const dist=new URL('../dist/',import.meta.url)
const fetchReal=globalThis.fetch
const leer=p=>readFile(new URL(p,dist))
globalThis.fetch=async p=>new Response(await leer(p))
const reemplazados=new Set()
const resumen=[]
const materiales=new Set(['solid','brick','cement','glass','clay','pavers','paving','grass','marcaUniandes'])
const geometriaAcceso=new Map()
const clave=(x,z)=>Math.floor(x/5)+','+Math.floor(z/5)
function guardarCara(p){
 const xs=p.map(v=>v[0]),zs=p.map(v=>v[2])
 const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 if(x0>2625||x1<2545||z0>8135||z1<7972)return
 const a=p.map(([x,y,z])=>new T.Vector3(x,y+altura(x,z),z))
 const tri=p.length===3?[[a[0],a[1],a[2]]]:[[a[0],a[1],a[2]],[a[0],a[2],a[3]]]
 for(let i=Math.floor(x0/5);i<=Math.floor(x1/5);i++)for(let j=Math.floor(z0/5);j<=Math.floor(z1/5);j++){
  const k=i+','+j
  if(!geometriaAcceso.has(k))geometriaAcceso.set(k,[])
  geometriaAcceso.get(k).push(...tri)
 }
}
const landmarks=[
 ['9_31',2381,7839,34,'glass','Santo Domingo'],
 ['9_32',2410,8023,18,'glass','Aulas'],
 ['10_31',2568,7933,28,'brick','Mario Laserna'],
 ['10_32',2581,8009,29,'glass','Bloque W'],
 ['10_32',2560.6,7980.1,.45,'marcaUniandes','Rótulo de entrada'],
 ['10_32',2561,8018,1.8,'pavers','Lleras'],
 ['10_32',2484,8022,16,'cement','Centro Cívico'],
 ['10_32',2617,8099,15,'glass','Bloque C'],
 ['10_32',2658,8195,18,'glass','Bloque Q'],
 ['11_32',2912,8097,17,'glass','Gata Golosa'],
 ['11_32',2894,8055,1.25,'grass','Cancha']
]
try{
 for(const [id,lista] of Object.entries(reemplazosUniandes)){
  const [ix,iz]=id.split('_').map(Number)
  await cargarPagina(ix*256,iz*256-115)
  const d=JSON.parse(gunzipSync(await leer('ciudad/norte/'+id+'.bin')))
  const predios=new Set(d[1].map(p=>p[0]))
  for(const k of lista){
   assert.ok(predios.has(k),id+' carece del predio '+k)
   assert.ok(!reemplazados.has(k),'Predio en dos sectores '+k)
   reemplazados.add(k)
   assert.ok(!sustituye(k,'0_0',2))
  }
  for(const [idPredio] of d[1])for(const nivel of [0,1,2]){
   assert.equal(sustituye(idPredio,id,nivel),lista.includes(idPredio),id+'/'+idPredio)
  }
  for(const r of [...d[0],...d[1]])r[3]=r[3].map(([x,z])=>[x/10,z/10])
  const niveles=[]
  for(const n of [0,1,2]){
   let caras=0,rods=0,pasos=0,carasPaso=0,mayorPaso=0
   const vistos=new Set()
   const validar=p=>assert.ok(p.every(Number.isFinite),id+' vértice '+p)
   const lote={
    face(m,p,c,uv){
     assert.ok(materiales.has(m),m)
     assert.ok(c.startsWith('#'),id)
     assert.ok(p.length===3||p.length===4,id)
     if(uv)assert.ok(uv.length===2*p.length&&uv.every(Number.isFinite),id)
     if(n===2&&id==='10_32')guardarCara(p)
     for(const a of p){
      validar(a)
      for(const l of landmarks){
       const [s,x,z,h,mat,nombre]=l
       if(s===id&&m===mat&&Math.hypot(x-a[0],z-a[2])<46&&a[1]>(h<2?.1:h*.32))vistos.add(nombre)
      }
     }
     caras++
    },
    rod(m,c,a,b,r){
     validar(a);validar(b)
     assert.ok(materiales.has(m)&&r>0&&Number.isFinite(r))
     rods++
    }
   }
   for(const _ of dibujar(lote,{id},n,d,altura,T,{})){
    mayorPaso=Math.max(mayorPaso,caras-carasPaso)
    carasPaso=caras
    pasos++
   }
   assert.ok(pasos>8&&caras>50&&mayorPaso<550,id+' '+n+' '+mayorPaso)
   if(n===2)for(const [s,,,,,nombre] of landmarks)if(id===s)assert.ok(vistos.has(nombre),nombre)
   niveles.push({caras,rods,pasos,mayorPaso})
  }
  assert.ok(niveles[2].caras>=niveles[1].caras&&niveles[1].caras>niveles[0].caras,id)
  resumen.push({id,niveles})
 }
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null,null)],[])
 const recorrido=await caminar()
 console.log(JSON.stringify({predios:reemplazados.size,sectores:resumen.length,landmarks:landmarks.length,recorrido,resumen},null,1))
}finally{globalThis.fetch=fetchReal}

async function caminar(){
 // Solo se reemplaza WebGL y el tráfico. El movimiento, el suelo y el
 // registro de colisiones usan los módulos servidos por el juego.
 const stubs={
  'render.js':`import * as T from '${new URL('three.module.min.js',dist)}'
   export {T};export const scene=new T.Scene(),mats={},renderer={},mobile=true,addMat=()=>{};export class Batch{}`,
  'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
  'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{},enlazarNivel=()=>{}',
  'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]',
 }
 const hooks=registerHooks({load(url,context,siguiente){
  const stub=stubs[url.split('/').at(-1)]
  return stub?{shortCircuit:true,format:'module',source:stub}:siguiente(url,context)
 }})
 const documento=globalThis.document
 const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*15})},
  {get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const cargar=nombre=>import(new URL(nombre+'.js',dist))
 try{
  const [{prepararSede},{actor,step},{bloqueo,registrar},{infraestructura}]=await Promise.all(
   ['sedes','control','espacio','pisos'].map(cargar))
  for(const id of ['9_31','9_32','10_31','10_32','10_33','11_31','11_32']){
   await prepararSede(id)
   const [x,z]=id.split('_').map(Number)
   await cargarPagina(x*256,z*256-115)
   const d=JSON.parse(gunzipSync(await leer('ciudad/norte/'+id+'.bin')))
   for(const r of [...d[0],...d[1]])r[3]=r[3].map(([x,z])=>[x/10,z/10])
   for(const r of d[2])r[1]=r[1].map(([x,z])=>[x/10,z/10])
   for(const a of d[3]){a[0]/=10;a[1]/=10}
   arboladoOnce(id,d)
   registrar(id,d)
  }
  const ruta=[[2556,7969],[2556,7973.5],[2556.4,7977.4],[2556.7,7981.8],[2557.3,7989.8],[2558.4,8000.8],
   [2572.7,8000.8],[2572.7,8002.3],[2572.7,8010.6],[2572.7,8012.6],[2572.7,8020.9],[2572.7,8023],
   [2579,8023],[2579,8021],[2579,8012.1],[2593,8012.1],[2604,8011.91],[2616.1,8011.7],[2619.3,8014.5],
   [2620.4,8023],[2620.4,8038.1],[2615,8049.8],[2613.4,8066.7],[2603.1,8066.1],[2583.5,8070.7],
   [2589,8091.5],[2592.8,8105.4],[2597.9,8124.5],[2590.4,8127.3],[2582,8130.2]]
  const terraza=[[2558.4,8000.8],[2561.3,8025.5],[2565.9,8050.9],[2566.8,8069.1],[2567.3,8074],[2583.5,8070.7]]
  Object.assign(actor,{x:ruta[0][0],z:ruta[0][1],seat:null})
  const piso=infraestructura(T,new T.Scene(),actor,true)
  const rayo=new T.Ray(),punto=new T.Vector3()
  function corte(x,y,z,dx,dy,dz,d){
   rayo.origin.set(x,y,z)
   rayo.direction.set(dx,dy,dz)
   return (geometriaAcceso.get(clave(x,z))??[]).some(tri=>{
    const h=rayo.intersectTriangle(...tri,false,punto)
    return h&&h.distanceTo(rayo.origin)<=d
   })
  }
  let diferencia=0,muestras=0,largo=0,alturaPuente=null,controles=0
  const caminarRuta=(destinos,correr)=>{
   for(const [x,z] of destinos){
    const maxPasos=Math.ceil(Math.hypot(x-actor.x,z-actor.z)/.065)+35
    for(let j=0;j<maxPasos;j++){
     const dx=x-actor.x,dz=z-actor.z,d=Math.hypot(dx,dz)
     if(d<.001)break
     const previo=altura(actor.x,actor.z)+piso.offset
     actor.a=Math.atan2(dx,-dz)
     const velocidad=correr?5.25:1.7
     assert.equal(step(Math.min(.045,d/velocidad),1,0,false,correr,piso),0,'sector ausente durante el recorrido')
     const a=actor.x,b=actor.z,y=altura(a,b)+piso.offset
     const cambio=Math.abs(y-previo)
     diferencia=Math.max(diferencia,cambio)
     assert.ok(cambio<.34,`salto de cota ${[a,b,cambio]}`)
     if(piso.offset>.05){
      assert.ok(corte(a,y+.24,b,0,-1,0,.49),`apoyo sin piso visible ${[a,b,y]}`)
      for(const lado of [-1,1]){
       assert.ok(!corte(a,y+1.62,b,lado*dz/d,0,-lado*dx/d,.26),`invasión de cabeza ${[a,b,y]}`)
       assert.ok(!corte(a,y+1.62,b,lado*dx/d,0,lado*dz/d,.20),`obstrucción visible ${[a,b,y]}`)
      }
      muestras++
     }
    }
    assert.ok(Math.hypot(x-actor.x,z-actor.z)<.003,`camino bloqueado ${[x,z,actor.x,actor.z]}`)
    if(x===2604){
     alturaPuente=altura(x,z)+piso.offset
     assert.ok(piso.offset>4,'el personaje cruzó por el terreno bajo el puente')
     assert.equal(piso.libre(x,z,.29),0,'tablero libre en el centro')
     assert.equal(piso.libre(x,z+1.45,.29),1,'borde sur del puente')
     assert.equal(piso.libre(x,z-1.45,.29),1,'borde norte del puente')
    }
    if(x===2582)assert.equal(bloqueo(2577.4,8133.6,.29),1,'pedestal sólido')
    controles++
   }
  }
  for(let i=1;i<ruta.length;i++)largo+=Math.hypot(ruta[i][0]-ruta[i-1][0],ruta[i][1]-ruta[i-1][1])
  caminarRuta(ruta,false)
  caminarRuta(ruta.slice().reverse(),true)
  caminarRuta([...ruta.slice(0,6),...terraza],false)
  caminarRuta([...terraza.slice().reverse(),...ruta.slice(0,6).reverse()],true)
  assert.ok(muestras>1300&&alturaPuente)
  return {metros:Math.round(largo),controles,muestras,diferencia,alturaPuente}
 }finally{
  hooks.deregister()
  globalThis.document=documento
 }
}
