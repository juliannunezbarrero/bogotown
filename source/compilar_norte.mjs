// Ejecutar con node source/compilar_norte.mjs [--check].
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const dist=new URL('../dist/',import.meta.url)
const leer=f=>JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+f+'.bin',dist))))
const ejes=[...leer('atlas')[0],...leer('atlasNorte')[0]]
const nombres=new Set(ejes.map(v=>v[1]))
const claves=['once','circunvalar','diecinueve','c127','c116','c94','sur']
const estilos=['ladrillo','balcones','cristal','piedra','bandas','comercio','casa','industrial','institucional','torre']
const detalles=['aletas','marcos','franjas','balcones','portico','celosia','vitrina','cornisa']
const indice=new Map(),manual=new Map(),mantener=new Set(),tramos=[],totales={}
const celda=(x,z)=>Math.floor(x/100)*1000+Math.floor(z/100)
const exclusiones={
 c116:[[1086.5,-2608,47],[929,-2589,48],[641,-2540,43],[-32,-2369,44],[-816,-2251,47],[-1366,-2073,85]],
 c94:[[1219,-274,46],[645,-330,44],[96,-332,46]]
}
const excluido=(ruta,x,z)=>exclusiones[ruta]?.some(([a,b,r])=>(x-a)**2+(z-b)**2<r*r)
for(const ruta of claves){
 const archivo=new URL('norte/'+ruta+'.mjs',import.meta.url)
 const {default:r}=await import(archivo)
 totales[ruta]={perfiles:0,hitos:0}
 for(const id of r.conservar??[])mantener.add(id)
 for(const h of r.hitos){
  assert(Number.isInteger(h.id)&&h.nombre&&estilos.includes(h.tipo),JSON.stringify(h))
  assert(!h.detalle||detalles.includes(h.detalle),h.detalle)
  assert(h.modulo===undefined||h.modulo>=1&&h.modulo<=9,h.nombre)
  for(const v of [h.color,h.acento])assert(v===undefined||Number.isInteger(v)&&v>=0&&v<=0xffffff,h.nombre)
  assert(!manual.has(h.id),'Hito duplicado '+h.id)
  manual.set(h.id,{...h,ruta})
 }
 for(const t of r.tramos){
  const vias=t.vias??r.vias,eje=t.eje??r.eje
  const a=Math.min(t.desde,t.hasta),b=Math.max(t.desde,t.hasta),R=t.radio
  assert(['x','z'].includes(eje)&&vias.every(n=>nombres.has(n)),ruta+' '+vias)
  assert(a<b&&R>0&&R<=110,t.nombre)
  assert(['jardin','avenida','comercio','viaducto','residencial'].includes(t.calle),t.calle)
  const izq=[t.izq].flat(),der=[t.der].flat()
  for(const n of [...izq,...der])assert(estilos.includes(n),ruta+' '+n)
  const tramo={ruta,eje,a,b,R,izq,der,xmin:t.xmin,xmax:t.xmax}
  tramos.push([ruta,vias,eje,a,b,t.calle,t.xmin,t.xmax])
  for(const [,n,p] of ejes){
   if(!vias.includes(n))continue
   for(let j=1;j<p.length;j++){
    const [x,z]=p[j-1],[X,Z]=p[j],dx=X-x,dz=Z-z,l=Math.hypot(dx,dz)
    const q=eje==='x'?x:z,w=eje==='x'?X:Z
    if(!l||Math.max(q,w)<a||Math.min(q,w)>b)continue
    const s={x,z,u:dx/l,v:dz/l,l,tramo}
    for(let m=Math.floor((Math.min(x,X)-R)/100);m<=Math.floor((Math.max(x,X)+R)/100);m++)
     for(let k=Math.floor((Math.min(z,Z)-R)/100);k<=Math.floor((Math.max(z,Z)+R)/100);k++){
      const clave=m*1000+k
      if(!indice.has(clave))indice.set(clave,[])
      indice.get(clave).push(s)
     }
   }
  }
 }
}
// Proyectar la normal exterior de cada frente. Eliminar patios, culatas,
// esquinas reservadas y los predios cuya fachada mire a la vía transversal.
function buscar(ring,frentes,ruta){
 let mejor
 for(const i of frentes){
  const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],x=(a+c)/20,z=(b+d)/20
  const l=Math.hypot(c-a,d-b),u=(c-a)/l,v=(d-b)/l
  if(l<32)continue
  for(const s of indice.get(celda(x,z))??[]){
   const t=s.tramo,q=t.eje==='x'?x:z
   if(ruta&&ruta!==t.ruta||q<t.a||q>t.b||x<t.xmin||x>t.xmax||excluido(t.ruta,x,z))continue
   const k=Math.max(0,Math.min(s.l,(x-s.x)*s.u+(z-s.z)*s.v))
   const dx=s.x+k*s.u-x,dz=s.z+k*s.v-z,dist=Math.hypot(dx,dz)
   if(dist>t.R||dx*v-dz*u<.6*dist||Math.abs(u*s.u+v*s.v)<.6)continue
   const coste=dist+Math.abs(dx*u+dz*v)*.7-Math.min(5,l/60)
   const izq=t.eje==='x'?dz<0:dx>0
   if(!mejor||coste<mejor.coste)mejor={coste,ruta:t.ruta,tipos:izq?t.izq:t.der,i}
  }
 }
 return mejor
}
const filas=[],vistos=new Set(),catalogo=estilos.map(tipo=>({tipo}))
for(const dir of ['','norte/'])for(const file of readdirSync(new URL('ciudad/'+dir,dist)).sort()){
 if(!/^-?\d+_-?\d+\.bin$/.test(file))continue
 for(const [id,pisos,uso,ring,frentes] of leer(dir+file.slice(0,-4))[1]){
  const h=manual.get(id)
  if(h)vistos.add(id)
  if(mantener.has(id)||pisos>=16||[704565217,331177648,1140360789].includes(id))continue
  const f=buscar(ring,frentes,h?.ruta)
  if(!f&&!h)continue
  const ruta=h?.ruta??f.ruta
  if(exclusiones[ruta]&&ring.some(([x,z])=>excluido(ruta,x/10,z/10)))continue
  let k
  if(h){
   const {tipo,color,acento,modulo,detalle}=h
   k=catalogo.push({tipo,color,acento,modulo,detalle,hito:true})-1
   totales[ruta].hitos++
  }else{
   const tipos=f.tipos
   // Preservar usos catastrales y vitrinas. El tramo decide dentro
   // de la familia compatible cuando falta un levantamiento individual.
   const familia=[['ladrillo','balcones','piedra'],['ladrillo','balcones','piedra'],
    ['cristal','bandas','torre'],['comercio'],['institucional'],['casa'],['industrial']][uso]
   if(!familia)continue
   const afines=tipos.filter(t=>familia.includes(t))
   const opciones=afines.length?afines:familia
   const tipo=opciones[(Math.imul(id,0x9e3779b1)>>>8)%opciones.length]
   k=estilos.indexOf(tipo);totales[ruta].perfiles++
  }
  const fila=[id,f?.i??-1,k]
  if(ruta==='once'||ruta==='c94')fila.push(ruta==='once'?11:94)
  filas.push(fila)
 }
}
for(const [id,h] of manual)assert(vistos.has(id),'Predio ausente '+id+' '+h.nombre)
assert.equal(new Set(filas.map(r=>r[0])).size,filas.length)
const salida=['// Generado por source/compilar_norte.mjs.',
 'export const catalogo='+JSON.stringify(catalogo),'export const tramos='+JSON.stringify(tramos),
 'export const exclusiones='+JSON.stringify(exclusiones),'export const filas=[',
 ...filas.map(v=>JSON.stringify(v)+','),']',''].join('\n')
const dest=new URL('norteDatos.js',dist)
if(process.argv.includes('--check'))assert(readFileSync(dest,'utf8')===salida,'Regenerar norteDatos.js')
else writeFileSync(dest,salida)
console.table(totales)
