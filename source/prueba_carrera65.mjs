// Las dos celdas reales con relieve, fachadas y el índice de espacio.js.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {barrio,cargar,D} from './calle/mundo.mjs'
const {dibujar,sustituye,huellasCentro}=await cargar('carrera65')
const {conjuntoDe}=await cargar('sedes')
const {mats}=await cargar('render')
// El último taller tiene el centro en la fila 7 y la puerta en la 8.
const {celdas,T,E,altura,soltar}=await barrio(-2944,1764,48,2)
const frentes=new Map([[1536793066,0],[116966449,4],[1062344786,2],[2214016596,2],[2140895431,3],
 [844543006,2],[1310319322,3],[1800440990,1],[207232796,7],[702612266,0],[1802014036,7]])
const metros=(u,v)=>[-2914.9+.9836*u-.1803*v,1740.6+.1803*u+.9836*v]
const conteo=[0,0,0],materiales={}
let cantidad=0
for(const {id,d,g} of celdas){
 if(!id.endsWith('_7'))continue
 assert.ok(conjuntoDe(id).some(q=>q.mod.dibujar===dibujar))
 assert.ok(g.children.some(o=>o.material===mats.talleres65),'No se armó la lámina en '+id)
 for(const [clave,,,p] of d[1]){
  assert.equal(sustituye(clave,id),frentes.has(clave))
  if(!frentes.has(clave))continue
  cantidad++
  const huella=huellasCentro(clave,p)?.[0]??p
  const probar=i=>{
   const [x,z]=huella[i],[a,b]=huella[(i+1)%huella.length],l=Math.hypot(a-x,b-z)
   const sitio=r=>[(x+a)/2+(b-z)*r/l,(z+b)/2-(a-x)*r/l]
   assert.equal(E.bloqueo(...sitio(.07),.23,null,false),1,'Sin colisión '+clave)
   assert.equal(E.cabeAuto(...sitio(.55),Math.atan2(a-x,z-b),{nivel:0},0,[]),1,'Sin colisión de carro '+clave)
   assert.equal(E.bloqueo(...sitio(.8),.24,null,false),0,'Andén tapado '+clave)
  }
  probar(frentes.get(clave))
  if(clave===116966449)for(const i of [3,5,6])probar(i)
  if(clave===1536793066)for(let i=6;i<huella.length;i++)probar(i)
 }
 for(let n=0;n<=2;n++){
  let laminas=0,lote=0
  const b={face(m,p,c,uv){
   conteo[n]++;lote++
   if(m==='talleres65'){
    laminas++
    assert.ok(uv.length===8&&uv.every(v=>v>0&&v<1))
   }
   for(const [x,y,z] of p){
    assert.ok(Number.isFinite(x+y+z))
    assert.ok(E.fueraCalzada(x,z,0),'Cara sobre calzada '+[x,z])
   }
   const [a,b,cara]=p.map(([x,y,z])=>new T.Vector3(x,y+altura(x,z),z))
   assert.ok(b.sub(a).cross(cara.sub(a)).length()>1e-6,'Cara degenerada')
  }}
  for(const paso of dibujar(b,{id},n,d,altura,T,materiales)){
   assert.ok(lote<140,'Demasiadas caras sin ceder')
   lote=0
  }
  assert.equal(laminas>0,n===2)
  if(id===celdas[0].id)assert.equal(!!materiales.talleres65,n===2)
 }
}
assert.equal(cantidad,frentes.size)
assert.ok(conteo[0]<conteo[1]&&conteo[1]<conteo[2]&&conteo[2]<1800)
assert.equal(readFileSync(new URL('calle/carrera65.webp',D)).toString('ascii',8,12),'WEBP')
for(let v=5;v<=61;v+=.5){
 const [x,z]=metros(0,v)
 assert.equal(E.bloqueo(x,z,.35,null,false),0)
 assert.equal(E.cabeAuto(x,z,.181,{nivel:0},0,[]),0)
}
for(const [x,z] of [[-2914.7,1770.1],[-2917.1,1745],[-2922,1764]])assert.equal(E.bloqueo(x,z,.35,null,false),0)
soltar()
console.log('Carrera 65 ·',cantidad,'predios · caras por nivel',conteo)
