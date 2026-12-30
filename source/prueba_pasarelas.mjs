import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {nivelPasarela} from '../dist/perfilPasarela.js'
import {pasarelas} from '../dist/pasarelas.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from '../dist/pasarelasDatos.js'

const terreno=(x,z)=>.01*x-.004*z
const scene=new T.Scene()
const puente=pasarelas(T,scene,terreno)
const espera=(x,z,y)=>assert.ok(Math.abs(puente.piso(x,z,0)-y)<.025)

assert.ok(datosPasarelas.length>=75)
const calle94=datosPasarelas.find(([nombre])=>nombre==='Calle 94 · deprimido')
assert.equal(calle94[1],false)
const eje94=calle94[3][0][2]
assert.deepEqual(eje94[0],[-492.65,-244.5,0])
assert.deepEqual(eje94.at(-1),[-381.91,-249.99,0])
const [, ,referencias94]=calle94
for(const [x,z] of referencias94){
 assert.equal(puente.piso(x,z,0),0,'Se puede circular debajo del tablero')
 assert.ok(puente.piso(x,z,cotaPasarela(referencias94,terreno)-terreno(x,z))>=5.68,'Gálibo sobre la Diagonal 92')
}
const ciclopaso=datosPasarelas.find(([nombre])=>nombre==='Paso sobre túnel')
assert.ok(ciclopaso[1])
espera(-469.6,-269.1,.32)
espera(0,0,0)

const autofondo=datosPasarelas.find(([nombre,aRas,,piezas])=>nombre==='Diagonal 92'&&!aRas&&piezas.length===1)
const [[,,eje]]=autofondo[3]
const [pisoX,pisoZ]=autofondo[2][0]
assert.equal(puente.piso(pisoX,pisoZ,0),0,'Se puede pasar por debajo de la pasarela')
const paseo=(paso,puntos,entrada,pendienteMáxima)=>{
 let previo=entrada,maxAlt=previo
 for(let i=1;i<puntos.length;i++){
  const [x,z]=puntos[i-1],[X,Z]=puntos[i]
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.16)
  for(let j=1;j<=n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   assert.ok(paso.permite(u,v,previo), 'El tablero debe permitir un recorrido continuo')
   const siguiente=paso.piso(u,v,previo)
   assert.ok(Math.abs(siguiente-previo)<pendienteMáxima,'Salto en el perfil peatonal')
   previo=siguiente
   maxAlt=Math.max(maxAlt,previo)
  }
 }
 return [previo,maxAlt]
}
for(const puntos of [eje,[...eje].reverse()]){
 espera(...puntos[0].slice(0,2),.32)
 const [salida,máxima]=paseo(puente,puntos,.32,.45)
 assert.ok(salida<.35&&máxima>5.5)
}
for(const puntos of [eje94,[...eje94].reverse()]){
 const [salida,máxima]=paseo(puente,puntos,.32,.06)
 assert.ok(salida<.35&&máxima>=5.7)
}
assert.ok(!puente.permite(pisoX+5,pisoZ,5.72),'La baranda impide caer desde el tablero')

const plano=pasarelas(T,new T.Scene(),()=>0)
let cantidad=0,pilares=0,cauces=0
// Un puente puede venir repartido en varias entradas (el de Guadua: tablero, gemelo y rampas): vale el acceso de otra sólo si se tocan en una punta.
const entradas=datosPasarelas.filter(q=>!q[1]),puntas=q=>q[3].flatMap(([, ,p])=>[p[0],p.at(-1)])
// Uno que une dos plataformas (San Mateo) baja a la estación, y es ella la que sale a la calle: su punta trae el id.
const conAcceso=new Set(entradas.filter(q=>q[3].some(([, ,p])=>p.some(([, ,k,id])=>k===0||id>0))))
for(let antes=-1;antes!==conAcceso.size;){
 antes=conAcceso.size
 for(const q of entradas)if(!conAcceso.has(q)&&[...conAcceso].some(o=>puntas(o).some(a=>puntas(q).some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<.05&&Math.abs(a[2]-b[2])<.01))))conAcceso.add(q)
}
for(const entrada of datosPasarelas){
 const [nombre,aRas,referencias,piezas]=entrada
 assert.ok(nombre&&piezas.length&&Boolean(referencias.length)!==aRas)
 if(referencias.some(p=>p[2]===.95))cauces++
 const acceso=accesoPasarela(referencias),alto=aRas?acceso:cotaPasarela(referencias,()=>0)
 if(!aRas)assert.ok(conAcceso.has(entrada),'Cada conjunto debe tener un acceso: '+nombre)
 for(const [tipo,ancho,puntos,soportes] of piezas){
  cantidad++
  pilares+=soportes.length
  assert.ok(['footway','cycleway','steps','interior','interiorGradas'].includes(tipo)&&ancho>0&&puntos.length>1)
  for(const [x,z,k] of puntos)assert.ok([x,z,k].every(Number.isFinite)&&k>=0&&k<=1)
  for(const i of soportes)assert.ok(puntos[i]?.[2]>=.42,'Columna donde el piso está casi a ras: '+nombre) // en la punta también, si la punta queda en alto
  for(const dirección of [puntos,[...puntos].reverse()]){
   const entrada=nivelPasarela(dirección[0],alto,acceso,()=>0)
   if([0,1].includes(dirección[0][2]))assert.ok(Math.abs(entrada-(dirección[0][2]?alto:acceso))<1e-6)
   paseo(plano,dirección,entrada,.45)
  }
 }
}
assert.ok(cauces>=25)

puente.actualizar(-446.1,-225.7)
const malla=scene.children.find(m=>m.name.includes('deprimido'))
assert.ok(malla?.geometry.index.count>0)
assert.ok(malla.geometry.index.count/3<17500)
assert.ok(malla.geometry.attributes.normal.array.every(Number.isFinite))
const normales=[...malla.geometry.attributes.normal.array.slice(0,12)]
assert.ok(normales[1]>.99&&normales[4]>.99,'El tablero debe verse desde arriba')
const visibles=scene.children.filter(m=>m.visible)
assert.ok(visibles.length>0&&visibles.length<8)
const tris=visibles.reduce((s,m)=>s+m.geometry.index.count/3,0)
puente.actualizar(0,0)
assert.equal(scene.children.length,0,'La malla lejana se retira de la escena')

const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,dist)))
const nuevas=datosPasarelas.filter(([, ,r])=>r.some(p=>p.length===3))
const verificadas=[calle94,...nuevas]
const extremos=verificadas.flatMap(([, ,r,p])=>[...r,...p.flatMap(([, ,e])=>[e[0],e.at(-1)])])
await Promise.all([cargarRelieve(),...extremos.map(([x,z])=>cargarPagina(x,z))])
const real=pasarelas(T,new T.Scene(),altura)
for(const [, ,r,p] of verificadas){
 const acceso=accesoPasarela(r),cota=cotaPasarela(r,altura)
 for(const [, ,e] of p)for(const rumbo of [e,[...e].reverse()]){
  const [x,z,f]=rumbo[0]
  const entrada=acceso+f*Math.max(0,cota-altura(x,z)-acceso)
  paseo(real,rumbo,entrada,.23)
 }
}
console.log(`${datosPasarelas.length} pasarelas, ${cantidad} tramos, ${pilares} pilares y ${cauces} cruces bajos de cauce. ${tris} triángulos cerca de Calle 94, ${malla.geometry.index.count/3} en el deprimido.`)
console.log(`${nuevas.length} nuevas pasarelas y la 10988 de la Diagonal 92 transitables en ambos sentidos con el MDT real.`)

// Todas las pasarelas con relieve real, incluidos los ramales que
// empiezan sobre otra rampa y las uniones entre calzadas paralelas.
let vanos=0,recorridos=0
for(const [nombre,aRas,refs,piezas] of datosPasarelas){
 await Promise.all([...refs,...piezas.flatMap(q=>q[2])].map(([x,z])=>cargarPagina(x,z)))
 const alto=aRas?0:cotaPasarela(refs,altura),acceso=accesoPasarela(refs)
 for(const [,,puntos] of piezas){
  for(const direccion of [puntos,[...puntos].reverse()]){
   const [x,z]=direccion[0]
   const entrada=nivelPasarela(direccion[0],alto,acceso,altura)-altura(x,z)
   paseo(real,direccion,entrada,.45)
   recorridos++
  }
  if(aRas)continue
  let inicio=-1
  for(let k=0;k<puntos.length;k++){
   if(puntos[k][2]<.55)inicio=-1
   if(puntos[k][2]!==1)continue
   if(inicio>=0&&k>inicio+1){
    for(const [x,z] of puntos.slice(inicio+1,k)){
     const base=altura(x,z),h=real.piso(x,z,Math.max(acceso,alto-base))
     assert.ok(h+base>=alto-.02,nombre+' tiene una depresión en '+[x,z])
    }
    vanos++
   }
   inicio=k
  }
 }
}
assert.ok(vanos>=35)

console.log({recorridos,vanos})
