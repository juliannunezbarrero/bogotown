// node source/prueba_suelo_pintado.mjs
// El piso base de fasesSuelo (dist/ciudad.js) pinta de pasto (1) o de tierra (2) las losas de las manchas aprobadas
// (dist/sueloPintado.js, generado por source/vacios/pintar.mjs) y deja el resto en concreto.
// Ejecuta sólo el tramo de las losas, con un lote falso que anota material y esquinas.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {coberturaSuelo,coberturaEn,bloquesPintados} from '../dist/sueloPintado.js'
import {cauces,quebradas,fajaDePasto,senderoARas} from '../dist/crucesZonas.js'
const leer=p=>readFile(new URL('../'+p,import.meta.url))
const fuente=(await leer('dist/ciudad.js')).toString()
const inicio=fuente.indexOf('function* fasesSuelo('),fin=fuente.indexOf('\n yield\n // Cortar por metros',inicio)
assert.ok(inicio>0&&fin>inicio,'no encontré el tramo de losas de fasesSuelo')
// Los cauces hondos y las fajas de pasto de los cruces son los de verdad (crucesZonas.js).
const crear=Function('coberturaSuelo','altura','cauces','quebradas','fajaDePasto','senderoARas',
 'const sectorRural=()=>false\nconst {abs,hypot,ceil,min,max,floor}=Math\n'+fuente.slice(inicio,fin)+'\n}\nreturn fasesSuelo')
// Losas de la celda (i,j) con nivel de detalle `nivel`: [material, x0, z0, x1, z1].
async function losas(i,j,nivel,cobertura=coberturaSuelo){
 const datos=JSON.parse(gunzipSync(await leer(`dist/ciudad/urbana/${i}_${j}.bin`)))
 const caras=[]
 const b={face(m,pts){
  const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[2])
  caras.push([m,Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)])
 }}
 for(const _ of crear(cobertura,()=>0,cauces,quebradas,fajaDePasto,senderoARas)(b,i,j,datos,nivel,null)){}
 return caras
}
const material=(caras,x,z)=>caras.find(([,a,b,c,d])=>x>=a&&x<c&&z>=b&&z<d)?.[0]
const aprobadas=JSON.parse(await leer('source/vacios/datos/aprobadas.json'))
const clasificacion=JSON.parse(await leer('source/vacios/datos/clasificacion.json'))
// Mancha 2: ladera junto a la Avenida Carrera 45 al norte de la Calle 245 (celda -21_-59).
assert.ok(aprobadas.some(a=>a.id===2&&a.cobertura==='pasto'),'la mancha 2 está aprobada como pasto')
const enCelda=({x,z})=>Math.floor((x+128)/256)===-21&&Math.floor((z+243)/256)===-59
const {x:x2,z:z2}=clasificacion.find(m=>m.id===2).puntos.find(enCelda)
assert.equal(coberturaEn(x2,z2),1,'el bloque de la muestra de la mancha 2 está marcado')
for(const nivel of [0,1,2]){
 const caras=await losas(-21,-59,nivel)
 assert.equal(material(caras,x2,z2),'grass',`losa de la mancha 2 en pasto (nivel ${nivel})`)
 const tierra=await losas(-21,-59,nivel,()=>new Uint8Array(256).fill(2))
 assert.equal(material(tierra,x2,z2),'old',`el código 2 pinta la misma losa de tierra (nivel ${nivel})`)
 const sinPintar=await losas(-21,-59,nivel,()=>null)
 assert.equal(material(sinPintar,x2,z2),'paving',`sin la máscara la misma losa era concreto (nivel ${nivel})`)
}
// Una celda sin bloques aprobados sigue en concreto (se busca: cada tanda pinta celdas nuevas).
{
 let vista=false
 for(let i=-24;i<-10&&!vista;i++)for(let j=-60;j<-40&&!vista;j++){
  if(coberturaSuelo(i,j))continue
  const caras=await losas(i,j,0).catch(()=>[]),sin=await losas(i,j,0,()=>null).catch(()=>[])
  assert.deepEqual(caras,sin,`la celda ${i}_${j} no cambia con la máscara`)
  vista=caras.length>0&&caras.every(([m])=>m==='paving')
 }
 assert.ok(vista,'hay una celda sin pintar toda en concreto')
}
// Celda contigua con algunos bloques pintados: lo no marcado sigue en concreto y lo marcado es pasto.
{
 const caras=await losas(-21,-58,1),X=-21*256-128,Z=-58*256-243
 let pasto=0,concreto=0
 for(let k=0;k<256;k++){
  const x=X+(k>>4)*16+8,z=Z+(k&15)*16+8,m=material(caras,x,z),c=coberturaEn(x,z)
  assert.equal(m,c===1?'grass':c===2?'old':'paving',`bloque ${k} de -21_-58`)
  c===1?pasto++:concreto++
 }
 assert.ok(pasto>0&&concreto>0,'la celda -21_-58 tiene de los dos')
}
// Todo bloque pintado cae dentro de su celda y es múltiplo de 16 m desde la esquina.
let n=0
for(const [x,z,c] of bloquesPintados()){
 assert.ok(c===1||c===2)
 assert.equal(((x+128)%16+16)%16,0);assert.equal(((z+243)%16+16)%16,0)
 n++
}
assert.ok(n>30000,'hay '+n+' bloques pintados')
console.log('suelo pintado: mancha 2 en pasto en los tres niveles, vecinas en concreto,',n,'bloques')
// El atlas debe pintar los mismos bloques, sin pérdidas ni duplicados.
const faltan=new Set(Array.from(bloquesPintados(),([x,z])=>x+','+z))
let rectangulos=0
for(const [x,z,c,alto] of bloquesPintados(true)){
 assert.ok(c===1||c===2)
 assert.ok(alto>=16&&alto<=256&&alto%16===0)
 for(let d=0;d<alto;d+=16)assert.ok(faltan.delete(x+','+(z+d)))
 rectangulos++
}
assert.equal(faltan.size,0)
assert.ok(rectangulos<n)
console.log({rectangulos,bloques:n})
// Recorte: dentro de una mancha recortada sólo hay pasto cerca del polígono (la dilatación de 8 m y el
// bloque de 16 m se salen poco) y cada polígono tiene pasto adentro.
const {dentro}=await import('./vacios/contorno.mjs')
const recortadas=aprobadas.filter(a=>a.recorte)
assert.ok(recortadas.length>=5,'hay manchas con recorte')
const distancia=(p,x,z)=>Math.min(...p.map(([a,b],k)=>{
 const [c,d]=p[(k+1)%p.length],u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
 return Math.hypot(x-a-t*u,z-b-t*v)
}))
let afuera=0
for(const a of recortadas){
 const l=Array.isArray(a.recorte[0][0])?a.recorte:[a.recorte]
 for(const p of l){
  let con=0,total=0
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
  for(let x=Math.min(...xs);x<=Math.max(...xs);x+=16)for(let z=Math.min(...zs);z<=Math.max(...zs);z+=16)
   if(dentro(p,x,z)){total++;if(coberturaEn(x,z)===1)con++}
  assert.ok(con>total*.5,`el recorte de la mancha ${a.id} quedó en pasto (${con} de ${total})`)
 }
}
// Lo que desde el aire es sobre todo pavimento sigue en concreto, aunque quede en las afueras, donde el
// piso por defecto es pasto (ver pintar.mjs). Sólo cuenta como pasto su recorte aprobado, si lo tiene.
const pendientes=JSON.parse(readFileSync(new URL('./vacios/datos/pendientes.json',import.meta.url),'utf8'))
for(const a of pendientes.filter(a=>a.verde<.5)){
 const r=aprobadas.find(q=>q.id===a.id)?.recorte,l=!r?[]:Array.isArray(r[0][0])?r:[r]
 let con=0,total=0
 for(const {x,z} of clasificacion.find(m=>m.id===a.id)?.puntos||[]){
  if(l.some(p=>dentro(p,x,z)||distancia(p,x,z)<32))continue
  if(coberturaEn(x,z)===1)con++
  total++;afuera++
 }
 // Una muestra puede caer en un bloque del borde.
 assert.ok(con<=total*.25,`el pavimento ${a.id} no se pinta de pasto (${con} de ${total})`)
}
assert.ok(afuera>=5,'hay muestras de pavimento')
console.log({recortadas:recortadas.length,muestrasPavimento:afuera})
// Las afueras van en pasto por defecto y la ciudad construida sigue en concreto.
for(const [x,z] of [[-9216,-10355],[-7168,-11891],[-512,17549]]){
 let n=0;for(let a=-120;a<120;a+=16)for(let b=-120;b<120;b+=16)if(coberturaEn(x+a,z+b)===1)n++
 assert.ok(n>80,`afueras en pasto cerca de ${x},${z}: ${n} de 225`)
}
for(const [x,z] of [[-4300,3000],[420,1092],[1758,8908]])assert.equal(coberturaEn(x,z),0,`ciudad en concreto en ${x},${z}`)
// Adentro de la ciudad la regla no pinta aunque haya poco construido: ahí el suelo libre son andenes y plazoletas.
for(const [sitio,x,z] of [['Gran Estación',-3336,5478],['Fiscalía',-2558,6107],['Terminal',-5120,5400],['CAN',-2600,4900]]){
 let n=0;for(let a=-240;a<=240;a+=16)for(let b=-240;b<=240;b+=16)if(coberturaEn(x+a,z+b)===1)n++
 assert.ok(n<20,`${sitio} sin pasto por defecto: ${n} de 961 bloques`)
}
