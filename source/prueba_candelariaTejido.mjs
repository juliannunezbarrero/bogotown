// node source/prueba_candelariaTejido.mjs
// Tejido de La Candelaria: la tabla coincide con la regla y con los datos,
// no pisa predios de otros módulos, la cubierta cubre la planta sin pedazos
// fuera de ella, las casas se apoyan en el terreno y el detalle crece con n.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,elegible,casasCelda,celdasTejido,excluidosIds,ocupacionTejido,dibujarCasaPrueba,TEJA} from '../dist/candelariaTejido.js'
import {sustituye as candelaria} from '../dist/candelaria.js'
import {sustituye as oro} from '../dist/oro.js'
import {sustituye as chorro} from '../dist/chorro.js'
import {sustituye as hitos} from '../dist/centroHitos.js'
// Predios con módulo propio de otro frente: no son del tejido.
const ajeno=(id,sector)=>candelaria(id,sector)||oro(id,sector)||chorro(id,sector)||hitos(id,sector)
import {altura,cargarPagina} from '../dist/relieve.js'
import {leerCelda} from './tejido_candelaria.mjs'

const dist=new URL('../dist/',import.meta.url)
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await readFile(new URL(p,dist)))
const area=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-a[1]*b[0]}return s/2}
const dentroCerca=(p,x,z,margen)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j]
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c
 }
 if(c)return true
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz||1
  const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l))
  if(Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)<margen)return true
 }
 return false
}
try{
 for(let i=6;i<=11;i++)for(let j=33;j<=38;j++)await cargarPagina(i*256,j*256-115)
 let total=0
 const tipos={},caras={0:0,1:0,2:0}
 for(const sector of celdasTejido){
  const [i,j]=sector.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  const d=leerCelda(sector)
  for(const p of d[1]){
   const mio=sustituye(p[0],sector)
   if(mio){
    total++
    assert.ok(!ajeno(p[0],sector),'Predio ajeno '+p[0])
    assert.ok(elegible(p),'Tabla desactualizada '+p[0])
   }else if(!excluidosIds.has(p[0])&&!ajeno(p[0],sector))assert.ok(!elegible(p),'Falta en la tabla '+p[0])
   assert.equal(sustituye(p[0],'0_0'),false)
  }
  // Cubierta y apoyo de cada casa, con la geometría absoluta.
  const casas=casasCelda(d,sector,altura,2)
  for(const casa of casas){
   tipos[casa.tipo+casa.pisos]=(tipos[casa.tipo+casa.pisos]||0)+1
   let techo=0,fuera=0
   const lote={face(m,pts){
    if(m!==TEJA)return
    const abs=pts.map(([x,y,z])=>[x,y+altura(x,z),z])
    const [A,B,C]=abs
    if(pts.length===3&&abs.every(([x,,z])=>dentroCerca(casa.p,x,z,.02)))techo+=Math.abs((B[0]-A[0])*(C[2]-A[2])-(B[2]-A[2])*(C[0]-A[0]))/2
    for(const [x,y,z] of abs){
     if(!dentroCerca(casa.p,x,z,(casa.vuelo||0)+.05))fuera++
     assert.ok(y>=casa.eave-1.2&&y<casa.eave+8,'Teja fuera de cota '+casa.id+' '+y+' '+casa.eave)
    }
   }}
   for(const _ of dibujarCasaPrueba(lote,casa,2,altura,T));
   assert.equal(fuera,0,'Teja fuera de la planta '+casa.id)
   if(casa.tipo!=='sobrio'){
    const planta=Math.abs(area(casa.p))
    assert.ok(Math.abs(techo-planta)<.03*planta+.5,'Cubierta incompleta '+casa.id+' '+techo.toFixed(1)+'/'+planta.toFixed(1))
   }
   // Ninguna esquina queda enterrada por encima del alero.
   for(const q of casa.p)assert.ok(altura(q[0],q[1])<casa.eave-1.5,'Cota base '+casa.id+' '+altura(q[0],q[1])+' '+casa.base+' '+q)
  }
  for(const n of [0,1,2]){
   let cuenta=0,paso=0,maxPaso=0
   const materiales=new Set()
   const lote={face(m,p,c,uv){
    materiales.add(m)
    assert.ok(p.length===3||p.length===4)
    assert.equal(uv.length,p.length*2)
    for(const x of Array.isArray(c)?c:[c])assert.match(x,/^#[0-9a-fA-F]{6}$/)
    for(const v of p)assert.ok(v.every(Number.isFinite),sector+' '+v)
    assert.ok(uv.every(Number.isFinite))
    cuenta++
   }}
   for(const _ of dibujar(lote,{id:sector},n,d,altura,T)){maxPaso=Math.max(maxPaso,cuenta-paso);paso=cuenta}
   assert.ok(maxPaso<4000,sector+' paso '+maxPaso)
   for(const m of materiales)assert.ok(['cement','solid','brick',TEJA].includes(m),m)
   caras[n]+=cuenta
  }
  const ocupa=ocupacionTejido(sector,d)
  assert.ok(ocupa instanceof Map&&ocupa.size>0)
  for(const [id,aristas] of ocupa)for(const [i,lista] of aristas){
   const r=d[1].find(p=>p[0]===id)[3]
   assert.ok(i>=0&&i<r.length)
   for(const [u0,u1,y0,y1] of lista)assert.ok(u0<=u1&&y0<y1&&y1<30,id+' '+[u0,u1,y0,y1])
  }
 }
 assert.ok(caras[2]>caras[1]&&caras[1]>caras[0],JSON.stringify(caras))
 console.log(JSON.stringify({predios:total,casas:tipos,caras}))
}finally{
 globalThis.fetch=fetchReal
}
