// node source/prueba_viaductos.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {offsetPuente,permitePuente,rasanteTrafico,tableros,tablerosOriginales,viaductos} from '../dist/viaductos.js'
import {altura as mdt,cargarPagina,cargarRelieve} from '../dist/relieve.js'

const mayor=(eje)=>Math.max(...eje.map(p=>p[2]))
const malla=new T.Scene()
const altura=(x,z)=>5+x*.008+z*.002
const {actualizar}=viaductos(T,malla,altura)
const grupo=malla.children[0]
const centros=[[-650,95],[-930,-727],[50,-990]]
for(const [x,z] of centros){
 actualizar(x,z)
 assert.ok(grupo.children.length>=4)
 for(const {geometry:g} of grupo.children){
  assert.ok(g.index.count>0&&Number.isFinite(g.boundingSphere.radius))
  assert.equal(g.attributes.position.count,g.attributes.normal.count)
  assert.equal(g.attributes.position.count,g.attributes.color.count)
  assert.ok(g.attributes.normal.array.every(Number.isFinite))
 }
}
const geometria=grupo.children[0].geometry
let retirado=false
geometria.addEventListener('dispose',()=>{retirado=true})
actualizar(2800,2600)
assert.equal(grupo.children.length,0)
assert.ok(retirado)

const rutas=tableros.filter(([g,,c,,,,,eje])=>
 (g==='NQS · Calle 92'||g==='Avenida Calle 100'||g==='TransMilenio')&&c>=1&&mayor(eje)>=4)
let muestras=0,carrilesBus=0,maxPendiente=0,maxError=0
for(const [grupo,nombre,carriles,ancho,capa,bus,sentido,eje,apoyos] of rutas){
 assert.ok(ancho>1.5&&carriles>=1&&apoyos.length)
 assert.ok(capa===1||capa===2)
 carrilesBus+=Number(bus)
 assert.equal(eje[0][2],0)
 assert.equal(eje.at(-1)[2],0)
 let anterior=0
 for(let i=1;i<eje.length;i++){
  const [a,b,h]=eje[i-1],[x,z,H]=eje[i]
  const d=Math.hypot(x-a,z-b),pasos=Math.ceil(d/.20),rumbo=Math.atan2(x-a,b-z)
  assert.ok(d<=4.01&&d>0)
  // La pendiente relativa al MDT ya no es la de la rampa: la rasante sigue el
  // terreno suavizado (rasante_tableros.mjs). Se comprueba en los ejes de
  // origen y, más abajo, la pendiente absoluta sobre el MDT.
  const original=tablerosOriginales[tableros.indexOf(rutas.find(r=>r[7]===eje))]?.[7]
  const pendiente=original?Math.abs(original[i][2]-original[i-1][2])/d:0
  assert.ok(pendiente<=.155)
  maxPendiente=Math.max(pendiente,maxPendiente)
  for(let n=1;n<=pasos;n++){
   const t=n/pasos,X=a+(x-a)*t,Z=b+(z-b)*t
   assert.ok(permitePuente(X,Z,rumbo,anterior),nombre)
   anterior=offsetPuente(X,Z,rumbo,anterior)
   const error=Math.abs(anterior-(h+(H-h)*t))
   assert.ok(error<.32,`${nombre} ${X}, ${Z}: ${error}`)
   maxError=Math.max(maxError,error)
   muestras++
  }
 }
 assert.ok(anterior<.04,nombre)
 const i=eje.reduce((mejor,p,i)=>p[2]>eje[mejor][2]?i:mejor,0)
 const [x,z,h]=eje[i],[X,Z]=eje[i+1]
 const azimut=Math.atan2(X-x,z-Z)
 assert.equal(offsetPuente(x,z,azimut,0),0)
 assert.ok(Math.abs(offsetPuente(x,z,azimut,NaN)-h)<.3)
 assert.ok(permitePuente(x,z,azimut+Math.PI/2,h))
 // Fuera de todo tablero no hay piso alto (en el nudo de la 92 el punto de
 // prueba puede caer sobre otro ramal a la misma cota).
 const libre=!tableros.some(t=>t[7]!==eje&&t[7].some(([u,v])=>Math.hypot(u-x-35,v-z-35)<14))
 if(libre)assert.ok(!permitePuente(x+35,z+35,azimut,h))
}
const ramal=tableros.find(q=>q[7][0][0]===-676.32&&q[2]===1)[7]
let enlace=ramal[0][2]
for(let i=1;i<ramal.length;i++){
 const [a,b,h]=ramal[i-1],[x,z,H]=ramal[i],a2=Math.atan2(x-a,b-z)
 assert.ok(Math.abs(H-h)/Math.hypot(x-a,z-b)<.12)
 assert.ok(permitePuente(x,z,a2,enlace))
 enlace=offsetPuente(x,z,a2,enlace)
 assert.ok(Math.abs(enlace-H)<.03)
}
assert.ok(rutas.length>=14&&carrilesBus>=8&&muestras>=20000)
assert.equal(offsetPuente(0,0,0,0),0)
assert.ok(permitePuente(0,0,0,0))
console.log({tableros:tableros.length,rutas:rutas.length,carrilesBus,muestras,maxPendiente,maxError})

// La 80 con 30 (-1249.21,1082.54) ya no son tres piezas: la vuelve a hacer source/cruces/motor.mjs ciudad.
const terminales=[[622.19,-1844.04,2]]
for(const [x,z,numero] of terminales){
 const extremos=tableros.filter(q=>!q[5]).flatMap(q=>[q[7][0],q[7].at(-1)].filter(p=>p[0]===x&&p[1]===z))
 assert.equal(extremos.length,numero,'Bordes enlazados en '+x+', '+z)
 assert.ok(extremos[0][2]>5&&extremos.every(p=>p[2]===extremos[0][2]),'Un solo plano en el empalme')
}
assert.equal(tableros.filter(q=>q[0]==='Vía de servicio').length,4)

let pasosMapa=0
for(const [,nombre,,,,,,eje] of tableros){
 let nivel=eje[0][2]
 for(let i=1;i<eje.length;i++){
  const [x,z,h]=eje[i-1],[X,Z,H]=eje[i],L=Math.hypot(X-x,Z-z)
  const a=Math.atan2(X-x,z-Z),pasos=Math.ceil(L/.2)
  for(let j=1;j<=pasos;j++){
   const t=j/pasos,U=x+(X-x)*t,V=z+(Z-z)*t
   assert.ok(permitePuente(U,V,a,nivel),nombre)
   nivel=offsetPuente(U,V,a,nivel)
   assert.ok(Math.abs(nivel-(h+(H-h)*t))<.32,nombre)
   pasosMapa++
  }
 }
}
assert.ok(pasosMapa>60000)

globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
globalThis.requestAnimationFrame=setImmediate
await cargarRelieve()
for(const [x,z] of terminales)await cargarPagina(x,z)
const mundo=new T.Scene(),red=viaductos(T,mundo,mdt)
const rayo=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
for(const [x,z] of terminales){
 await red.preparar(x,z)
 mundo.updateMatrixWorld(true)
 const q=tableros.find(f=>!f[5]&&f[7].some(([u,v])=>u===x&&v===z))
 const eje=q[7],i=eje.findIndex(([u,v])=>u===x&&v===z),vecino=eje[i===0?1:i-1]
 const d=Math.hypot(x-vecino[0],z-vecino[1]),u=(x-vecino[0])/d,v=(z-vecino[1])/d
 for(const lateral of [-1.1,0,1.1]){
  const X=x-u*d*.48-v*lateral,Z=z-v*d*.48+u*lateral,base=mdt(X,Z)
  rayo.ray.origin.set(X,base+20,Z)
  const techo=rayo.intersectObjects(mundo.children[0].children).find(c=>c.object.name===q[0]+' · '+q[1])
  const nivel=offsetPuente(X,Z,Math.atan2(u,-v),eje[i][2])
  assert.ok(techo&&Math.abs(techo.point.y-(base+nivel+.186))<.08,q[1])
 }
}
console.log({pasosMapa,empalmes:terminales.length})

// Rasante absoluta de los tableros mixtos de la Calle 100: sin copiar el
// surco del MDT bajo la Séptima (antes 36 %) ni pasar del 12,5 %.
for(const [g,,,,,bus,,eje] of tableros){
 if(g!=='Avenida Calle 100'||bus)continue
 for(const [x,z] of eje)await cargarPagina(x,z)
 for(let i=1;i<eje.length;i++){
  const [a,b,h]=eje[i-1],[x,z,H]=eje[i],d=Math.hypot(x-a,z-b)
  if(d<.5)continue
  const g=Math.abs(mdt(x,z)+H-mdt(a,b)-h)/d
  assert.ok(g<=.125,`Calle 100 en ${x}, ${z}: ${(g*100).toFixed(1)} %`)
 }
}
console.log('rasante absoluta de la Calle 100 ≤ 12,5 %')

// Carrera 30 bajo la glorieta de TransMilenio de la Calle 6: el tráfico de
// carros se queda en su losa (~6 m) y no brinca a la de los buses (~12 m).
{
 const carros=tableros.filter(q=>q[0]==='Carrera 30 · Calle 6'&&!q[5]&&q[1].startsWith('Avenida'))
 assert.ok(carros.length>=2)
 for(const t of carros)for(const [x,z] of t[7])await cargarPagina(x,z)
 await cargarPagina(-887,9226)
 let muestras=0,saltos=0
 for(const t of carros){
  const eje=t[7]
  for(let i=1;i<eje.length;i++){
   const [a,b]=eje[i-1],[x,z]=eje[i],L=Math.hypot(x-a,z-b),rumbo=Math.atan2(x-a,b-z)
   const ux=(x-a)/L,uz=(z-b)/L
   for(const lat of [-3.2,0,3.2])for(let d=0;d<=L;d+=.8){
    const X=a+ux*d-uz*lat,Z=b+uz*d+ux*lat,h=rasanteTrafico(X,Z,rumbo)
    const esperado=eje[i-1][2]+(eje[i][2]-eje[i-1][2])*(d/L||0)
    muestras++
    if(esperado>3&&h>9)saltos++
    if(esperado>3)assert.ok(Math.abs(h-esperado)<.45,`Carrera 30 en ${X.toFixed(1)}, ${Z.toFixed(1)}: ${h.toFixed(2)} ≠ ${esperado.toFixed(2)}`)
   }
  }
 }
 assert.equal(saltos,0)
 assert.ok(muestras>400)
 const tm=tableros.find(q=>q[5]&&q[1].startsWith('Guatoque')&&q[7].some(p=>p[2]>11))
 const [gx,gz,gh]=tm[7].find(p=>p[2]>11),gi=tm[7].indexOf(tm[7].find(p=>p[2]>11)),gv=tm[7][gi+1]??tm[7][gi-1]
 assert.ok(Math.abs(offsetPuente(gx,gz,Math.atan2(gv[0]-gx,gz-gv[1]),NaN)-gh)<.4,'el bus de TransMilenio sigue en su losa')
 console.log({calle6:muestras,saltos})
}
