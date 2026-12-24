import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {separarLiceo,dibujarLiceo} from '../dist/revision100.js'
import {patioLiceo,obstaculosLiceo} from '../dist/patioLiceo.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {preparar} from './prueba_carga.mjs'

const dist=new URL('../dist/',import.meta.url)
const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/4_5.bin',dist))))
const piezas=separarLiceo(d[1].filter(([id])=>id===1851032956))
assert.equal(piezas.length,11)
assert.equal(separarLiceo(piezas),piezas)
assert.equal(dibujarLiceo(null,177919271),false)
for(const nivel of [0,1,2]){
 for(const [id,pisos,,r] of piezas){
  const ring=r.map(([x,z])=>[x/10,z/10])
  let area=0,paredes=0,bajo=Infinity,alto=-Infinity
  const patio=id===54616444,boveda=id===54618125
  const b={face(m,p,color,uv){
   assert.ok(p.flat().every(Number.isFinite))
   assert.notEqual(m,'brick')
   if(p[0][1]<0){assert.ok([0xeeede5,0xf6f4ec,0xf2f1eb].includes(color));paredes++}
   if(patio?color!==0x45474a:boveda?![0x9ea8ad,0xaab1b5].includes(color):m!=='urbano')return
   if(m==='urbano')assert.ok(uv.length===6&&uv.every((v,i)=>Number.isFinite(v)&&(!(i%2)||v<=-12&&v> -13.5)))
   for(const [,y] of p){bajo=Math.min(bajo,y);alto=Math.max(alto,y)}
   for(let j=2;j<p.length;j++){
    const [a,b,c]=[p[0],p[j-1],p[j]].map(q=>new T.Vector3(...q))
    const delta=b.sub(a).cross(c.sub(a)).y/2
    assert.ok(delta>0,'Cara superior invertida en '+id)
    area+=delta
   }
  }}
  assert.ok(dibujarLiceo(b,id,pisos,ring,nivel,T))
  const planta=Math.abs(T.ShapeUtils.area(ring.map(p=>new T.Vector2(...p))))
  const hueco=id===54605954?7*33:0
  assert.ok(Math.abs(area+hueco-planta)<.001,'Superficie incompleta en '+id)
  if(patio){assert.equal(paredes,0);assert.ok(alto<.2);continue}
  assert.ok(bajo>=pisos*(id===54610181?6.25:3.35)+.43&&alto-bajo>.4,'Pendiente en '+id)
  assert.ok(paredes>=r.length)
 }
 const colores=new Set()
 let azul=0,nombre=0,triangulos=0
 for(const _ of patioLiceo({
  face(m,p,c){
   triangulos+=p.length-2
   colores.add(c)
   if(c===0x142539){
    nombre++
    assert.ok(p.every(([x,y,z])=>x>946&&z>1081&&y<1.45),'El nombre debe quedar en la glorieta')
   }
  },
  box(m,c,x,y,z,w,h){
   triangulos+=12
   if(Math.hypot(x-917.35,z-982.96)<1.6&&y<2.5&&w>1.4&&h>2.2&&[0x144782,0x194b86].includes(c))azul++
  }
 },nivel)){}
 assert.ok(triangulos<=[11500,22500,43000][nivel], `Patio y cerramiento de nivel ${nivel} con ${triangulos} triángulos`)
 assert.equal(azul,2,'Dos hojas opacas en la 84C')
 assert.equal(nombre>0,nivel>0)
 for(const c of [0x9cc07e,0x525f9d,0x515899])assert.ok(colores.has(c))
}
const vallas=[]
obstaculosLiceo((...args)=>vallas.push(args))
const choca=(a,b)=>vallas.some(([x,z,w,l,r])=>{
 const u=Math.cos(r),v=Math.sin(r)
 return Math.abs((a-x)*u+(b-z)*v)<w/2+.35&&Math.abs((b-z)*u-(a-x)*v)<l/2+.35
})
assert.ok(choca(910,981.76))
assert.ok(choca(917.35,982.96)&&choca(956.81,1086.16))
// Recorrido a pie con radio de 35 cm por la hoja lateral de la carrera 8.
const giro=Math.atan2(53.95,-20.67),u=Math.cos(giro),v=Math.sin(giro)
for(let d=-2;d<=3;d+=.05){
 assert.ok(!choca(968.1+u*27.825-v*d,1057.21+v*27.825+u*d),'Paso bloqueado a '+d)
}
// Construir primero el sector del colegio, sin depender de que los vecinos
// hayan solicitado ya la página de relieve al norte de la mitad del campo.
const {construirSector,mats,limpiar}=await preparar()
try{
 const g=await construirSector('4_5',2)
 await Promise.all([cargarPagina(919,990),cargarPagina(919,1080)])
 const rayo=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
 // En la malla final, comprobar los dos faldones y la luz del patio.
 const edificios=g.children.filter(o=>o.material===mats.urbano)
 const eje=Math.atan2(16.4,47.3)
 for(const [u,abierto] of [[3,false],[9.8,true],[16,false]]){
  const x=870.9+u*Math.cos(eje)-19*Math.sin(eje),z=1027.2+u*Math.sin(eje)+19*Math.cos(eje)
  rayo.ray.origin.set(x,altura(x,z)+30,z)
  const hits=rayo.intersectObjects(edificios).filter(c=>c.uv?.y<=-12&&c.uv.y> -13.5)
  assert.equal(hits.length===0,abierto,'Patio y tejados en '+u)
 }
 for(const [x,z,m] of [[920,1010,'grass'],[957,1012,'grass'],[902,1048,'solid'],[919,1051,'solid']]){
  const y=altura(x,z)
  rayo.ray.origin.set(x,y+1,z)
  const niveles=rayo.intersectObjects(g.children.filter(o=>o.material===mats[m]))
  assert.ok(niveles.some(c=>Math.abs(c.point.y-y-.16)<.025),'Cancha fuera del suelo en '+[x,z])
 }
}finally{await limpiar()}
console.log('9 tejados, bóveda, patio abierto, paso peatonal y puerta de la 84C en tres niveles de detalle')
