// Dibujar las cuatro celdas con el catastro auténtico. Las huellas de los
// talleres también deben servir cuando el sector aún está en el nivel lejano.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {barrio,cargar,D} from './calle/mundo.mjs'

const {celdas,T,E,altura,soltar}=await barrio(-2960,1770,55,2)
const {sustituye,dibujar,huellasCentro}=await cargar('manzana65')
const {conjuntoDe}=await cargar('sedes')
const casas=await cargar('casasPopulares')
const {mats}=await cargar('render')
const pendientes=new Set([2068486233,751483127,...[8,9,10,12,13,14,15,16,17,18,19,21,24,25,26,27,28].map(i=>2214016567+i)])
const triangulos=[0,0,0],materiales={}
assert.equal(celdas.length,4)
for(const {id,d,g} of celdas){
 const grupos=conjuntoDe(id)
 assert.equal(grupos.filter(q=>q.mod.dibujar===dibujar).length,1)
 assert.ok(g.children.length)
 assert.equal(g.children.some(o=>o.material===mats.manzana65),id!=='-12_8')
 for(const [clave,,,p] of d[1]){
  if(!sustituye(clave,id))continue
  assert.ok(pendientes.delete(clave),'Predio ajeno o duplicado '+clave)
  assert.equal(grupos.filter(q=>q.mod!==casas&&q.mod.sustituye?.(clave,id,2)).length,1)
  const [planta]=huellasCentro(clave,p)
  for(let i=0;i<planta.length;i++){
   const [x,z]=planta[i], [u,v]=planta.at(i-1)
   assert.ok(E.fueraCalzada(x,z,0),'Muro en la vía '+clave)
   assert.equal(E.bloqueo((x+u)/2,(z+v)/2,.2,null,false),1,'Falta pared '+clave)
  }
 }
 for(let n=0;n<=2;n++){
  // Las fichas de las casas existen, pero quedan a cargo de nuestro módulo.
  const solo=d.slice()
  solo[1]=d[1].filter(([k])=>sustituye(k,id))
  for(const paso of casas.dibujar({face(){assert.fail('Fachada duplicada')}},{id},n,solo,altura,T,mats)){}
  let lote=0,avisos=0
  const b={face(m,p,c,uv){
   assert.ok(++lote<=160,'Demasiadas caras sin ceder en '+id)
   triangulos[n]+=p.length-2
   assert.ok(p.length===3||p.length===4)
   if(m==='manzana65'){
    avisos++
    assert.ok(uv.length===8&&uv.every(t=>t>0&&t<1))
    for(const [x,,z] of p)assert.ok(E.fueraCalzada(x,z,0))
   }
   const [a,b,cara]=p.map(([x,y,z])=>{
    assert.ok(Number.isFinite(x+y+z))
    return new T.Vector3(x,y+altura(x,z),z)
   })
   assert.ok(b.sub(a).cross(cara.sub(a)).length()>1e-6,'Cara degenerada')
  }}
  for(const paso of dibujar(b,{id},n,d,altura,T,materiales))lote=0
  assert.equal(avisos>0,n===2&&id!=='-12_8')
  if(id==='-12_7')assert.equal(!!materiales.manzana65,n===2)
 }
}
assert.equal(pendientes.size,0)
assert.ok(triangulos[0]<300&&triangulos[1]<2000&&triangulos[1]>triangulos[0]&&triangulos[2]>triangulos[1]&&triangulos[2]<10000)
assert.equal(readFileSync(new URL('calle/manzana65.webp',D)).toString('ascii',8,12),'WEBP')
const esquinas=[[0,0],[-94.79,-16.28],[-108.2,50.6],[-18.2,99.3],[0,0]]
for(let i=1;i<esquinas.length;i++){
 const [x,z]=esquinas[i-1],[u,v]=esquinas[i]
 for(let j=0;j<=100;j++){
  const a=-2914.9+x+(u-x)*j/100,b=1740.6+z+(v-z)*j/100
  assert.equal(E.cabeAuto(a,b,Math.atan2(u-x,z-v),{nivel:0},0,[]),0,'Calzada bloqueada '+[a,b])
 }
}
// Portones abiertos, paredes del fondo y poste del lavadero.
for(const [x,z,tope] of [[-46.3,2,0],[-46.8,4.7,1],[-90.6,13.4,0],[-86.3,13.4,1],[-93.66,14.26,1]])
 assert.equal(E.bloqueo(-2914.9+x,1740.6+z,.3,null,false),tope)
soltar()
console.log('Manzana 65 · 19 predios · triángulos por nivel',triangulos)
