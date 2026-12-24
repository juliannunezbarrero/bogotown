// Vincula los perfiles de calle con los frentes catastrales sin modificar las celdas.
// Ejecutar desde la raíz con node source/compilar_corredores.mjs [--check].
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {ejeMetro} from '../dist/metroDatos.js'
const dist=new URL('../dist/',import.meta.url)
const leer=f=>JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+f+'.bin',dist))))
const rutas=['septima','quince','autopista','nqs','cien','ochentaicinco']
const tipos=['ladrillo','balcones','cristal','piedra','bandas','comercio','casa','industrial','institucional','torre']
const detalles=['aletas','marcos','franjas','balcones','portico','celosia','vitrina','cornisa']
const andenes=['concreto','loseta','granito','arcilla','mixto']
const rasgos=['jambas','lamas','antepecho','reticula','zócalo']
const ambientes=['jardin','comercio','avenida','viaducto','residencial']
const [atlas]=leer('atlas'),nombres=new Set(atlas.map(v=>v[1]))
// La Caracas está en obras y no aparece como vía para coches en el atlas.
atlas.push([3,'Avenida Caracas',ejeMetro])
nombres.add('Avenida Caracas')
// El atlas se recorta en x=-2900. La geometría del cruce sí llega hasta -2944.
for(const [k,c,via,p] of leer('-11_3')[0])if(via==='Avenida Carrera 68'){
 atlas.push([c,via,p.map(([x,z])=>[x/10,z/10])])
}
const tramos=[],hitos=new Map(),indice=new Map()
const clave=(x,z)=>Math.floor(x/100)*1000+Math.floor(z/100)
for(const ruta of rutas){
 const {default:r}=await import(new URL('corredores/'+ruta+'.js',dist))
 for(const t of r.tramos){
  const vias=t.vias??r.vias,eje=t.eje??r.eje
  assert.ok(['x','z'].includes(eje)&&vias.every(v=>nombres.has(v)),ruta+' '+vias)
  assert.ok(Number.isFinite(t.desde+t.hasta)&&t.desde!==t.hasta&&t.radio>0&&t.radio<=100,t.nombre)
  assert.ok(ambientes.includes(t.calle),t.calle)
  const izq=[t.izq].flat(),der=[t.der].flat()
  for(const estilo of [...izq,...der])assert.ok(tipos.includes(estilo),ruta+' '+estilo)
  const min=Math.min(t.desde,t.hasta),max=Math.max(t.desde,t.hasta)
  const lados=[t.andenIzq??t.anden,t.andenDer??t.anden]
  assert.ok(lados.every(m=>andenes.includes(m))&&typeof t.guia==='boolean',ruta+' '+t.nombre)
  const tramo={lados,guia:t.guia,ruta,vias,eje,min,max,radio:t.radio,izq,der,calle:t.calle,frentes:0}
  tramos.push(tramo)
  for(const [,via,p] of atlas){
   if(!vias.includes(via))continue
   for(let i=1;i<p.length;i++){
    const [x,z]=p[i-1],[X,Z]=p[i],dx=X-x,dz=Z-z,l=Math.hypot(dx,dz)
    if(!l)continue
    const a=eje==='x'?x:z,b=eje==='x'?X:Z
    if(Math.max(a,b)<min||Math.min(a,b)>max)continue
    const s={x,z,u:dx/l,v:dz/l,l,tramo}
    for(let j=Math.floor((Math.min(x,X)-t.radio)/100);j<=Math.floor((Math.max(x,X)+t.radio)/100);j++){
     for(let k=Math.floor((Math.min(z,Z)-t.radio)/100);k<=Math.floor((Math.max(z,Z)+t.radio)/100);k++){
      const key=j*1000+k
      if(!indice.has(key))indice.set(key,[])
      indice.get(key).push(s)
     }
    }
   }
  }
 }
 for(const h of r.hitos){
  assert.ok(Number.isInteger(h.id)&&h.nombre&&tipos.includes(h.tipo),JSON.stringify(h))
  assert.ok(!h.detalle||detalles.includes(h.detalle),h.detalle)
  assert.ok(h.modulo===undefined||h.modulo>=1&&h.modulo<=9,h.nombre)
  for(const c of [h.color,h.acento])assert.ok(c===undefined||Number.isInteger(c)&&c>=0&&c<=0xffffff,h.nombre)
  assert.ok(!h.rasgo||rasgos.includes(h.rasgo),h.nombre)
  assert.ok(!hitos.has(h.id),'Hito repetido '+h.id)
  hitos.set(h.id,{...h,ruta})
 }
}
function fachada(ring,frentes){
 let mejor
 for(const i of frentes){
  const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],x=(a+c)/20,z=(b+d)/20
  const l=Math.hypot(c-a,d-b)
  if(l<32)continue
  const u=(c-a)/l,v=(d-b)/l
  for(const s of indice.get(clave(x,z))??[]){
   const {tramo:t}=s
   const q=t.eje==='x'?x:z
   if(q<t.min||q>t.max)continue
   const avance=Math.max(0,Math.min(s.l,(x-s.x)*s.u+(z-s.z)*s.v))
   const dx=s.x+s.u*avance-x,dz=s.z+s.v*avance-z,dist=Math.hypot(dx,dz)
   // Normal saliente de los anillos del juego. Excluir calles transversales y patios.
   if(dist>t.radio||dx*v-dz*u<.55*dist||Math.abs(u*s.u+v*s.v)<.52)continue
   const coste=dist+.65*Math.abs(dx*u+dz*v)-Math.min(5,l/65)
   const izq=t.eje==='x'?dz<0:dx>0
   if(!mejor||coste<mejor.coste)mejor={coste,tramo:t,tipos:izq?t.izq:t.der,i}
  }
 }
 return mejor
}
const registros=[],vistos=new Set(),resumen={}
for(const f of readdirSync(new URL('ciudad/',dist)).sort()){
 if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
 for(const [id,pisos,uso,ring,frentes] of leer(f.slice(0,-4))[1]){
  const h=hitos.get(id),mejor=fachada(ring,frentes)
  if(!h&&(!mejor||pisos>=16))continue
  if(h){assert.ok(mejor,'Hito sin frente en el corredor '+id);vistos.add(id)}
  // Sin identificación individual no convertir viviendas en oficinas ni
  // sustituir una fachada acristalada por una con balcones por azar.
  const compatibles=[['balcones','ladrillo'],['balcones','ladrillo'],['bandas','cristal','torre'],
   ['comercio'],['piedra','institucional'],['casa'],['industrial'],['institucional']][uso]
  const opciones=mejor?.tipos.filter(t=>compatibles.includes(t))
  if(!h&&!opciones.length)continue
  const tipo=h?.tipo??opciones[(Math.imul(id,2654435761)>>>8)%opciones.length]
  const ruta=h?.ruta??mejor.tramo.ruta
  const r=resumen[ruta]??={frentes:0,hitos:0}
  if(h)r.hitos++
  else{mejor.tramo.frentes++;r.frentes++}
  const datos=h?{tipo,color:h.color,acento:h.acento,modulo:h.modulo,detalle:h.detalle,rasgo:h.rasgo,hito:true}: {tipo}
  registros.push([id,mejor.i,datos,ruta])
 }
}
for(const [id,h] of hitos)assert.ok(vistos.has(id),'Predio ausente '+h.nombre+' '+id)
const datos=tipos.map(tipo=>({tipo}))
const filas=registros.map(([id,i,d,ruta])=>{
 const fila=[id,i,d.hito?datos.push(d)-1:tipos.indexOf(d.tipo)]
 if(ruta==='septima')fila.push(7)
 return fila
})
const calles=tramos.map(({vias,eje,min,max,calle,lados,guia})=>[vias,eje,min,max,calle,...lados.map(m=>andenes.indexOf(m)),guia])
const salida=['// Generado por source/compilar_corredores.mjs. No editar.',
 'export const perfiles='+JSON.stringify(datos),
 'export const calles='+JSON.stringify(calles),
 'export const fachadas=[',...filas.map(f=>JSON.stringify(f)+','),']',''].join('\n')
const destino=new URL('corredoresDatos.js',dist)
if(process.argv.includes('--check'))assert.equal(readFileSync(destino,'utf8')===salida,true,'Regenerar corredoresDatos.js')
else writeFileSync(destino,salida)
console.table(resumen)
console.log(tramos.length,'tramos,',registros.length,'predios,',vistos.size,'hitos. Tramos sin fachadas automáticas:',
 tramos.filter(t=>!t.frentes).map(t=>[t.ruta,t.min,t.max]))
