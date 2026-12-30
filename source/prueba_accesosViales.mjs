// node source/prueba_accesosViales.mjs
// Rampas de la 116 sobre la Autopista y orejas de la 170, la 183 y la 80.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {viaductos,tableros,offsetPuente,permitePuente}=await import('../dist/viaductos.js')
const {arbolesSinRampas,nivelAccesos}=await import('../dist/accesosViales.js')
const osm=JSON.parse(await readFile(new URL('datos/enlaces_osm.json',import.meta.url)))
await cargarRelieve()

// 1. La glorieta occidental y la oreja oriental de la 116 pasan por debajo.
const puente=tableros.filter(t=>t[0]==='Avenida Calle 116'&&t[7].some(([x])=>x> -1400&&x< -1300))
assert.equal(puente.length,3,'dos calzadas y la ciclorruta del medio')
for(const [x,z] of [[-1436.4,-2045.6],[-1439.2,-2053.9],[-1311.3,-2094.9]]){
 const h=offsetPuente(x,z,Math.atan2(1,.32),NaN)
 assert.ok(h>5.3,`116 en ${x}, ${z}: ${h}`)
 assert.equal(offsetPuente(x,z,Math.atan2(-.3,-1),0),0,'el paso inferior sigue a ras')
}
for(const [,,,,,,,eje] of puente){
 for(const [x,z] of eje)await cargarPagina(x,z)
 assert.ok(eje[0][2]===0&&eje.at(-1)[2]===0)
 for(let i=1;i<eje.length;i++){
  const [a,b,h]=eje[i-1],[x,z,H]=eje[i],g=Math.abs(altura(x,z)+H-altura(a,b)-h)/Math.hypot(x-a,z-b)
  assert.ok(g<.11,`116 en ${x}, ${z}: ${(g*100).toFixed(1)} %`)
 }
}

// La oreja de la NQS con 92 salta el enlace de la 92 y baja antes de la NQS elevada.
{
 const lazo=tableros.find(t=>t[0]==='NQS · Calle 92'&&t[1]==='Enlace vial'&&t[7].length>30)[7]
 for(const [x,z] of lazo)await cargarPagina(x,z)
 assert.ok(offsetPuente(-651.8,295,Math.PI*.95,NaN)>5.2)
 for(let i=1;i<lazo.length;i++){
  const [a,b,h]=lazo[i-1],[x,z,H]=lazo[i]
  assert.ok(Math.abs(altura(x,z)+H-altura(a,b)-h)/Math.hypot(x-a,z-b)<.11,'92 en '+[x,z])
 }
}

// 2. Cada oreja se recorre en ambos sentidos y en cinco posiciones del carril.
// La conectante de la 26 con la 30 la recorre prueba_cruces26.mjs.
const orejas=tableros.filter(t=>t[0]==='Orejas'&&!t[1].startsWith('Calle 26 con 30'))
assert.equal(orejas.length,11)
// Usar la carga normal para que cada malla tenga su página del MDT al construirse.
globalThis.requestAnimationFrame=setImmediate
const escena=new T.Scene(),puentes=viaductos(T,escena,altura),rayo=new T.Raycaster()
rayo.ray.direction.set(0,-1,0)
let peor=0,desfase=0
for(const [,nombre,,,,,,eje] of orejas){
 const puntos=(eje[0][2]<.3?eje:[...eje].reverse()).map(([x,z])=>[x,z]),fin=puntos.at(-1)
 const nodo=Object.values(osm).flatMap(v=>[v.eje[0],v.eje.at(-1)]).reduce((m,p)=>Math.hypot(p[0]-fin[0],p[1]-fin[1])<Math.hypot(m[0]-fin[0],m[1]-fin[1])?p:m)
 puntos.push(nodo)
 for(const p of puntos)await cargarPagina(...p)
 await puentes.preparar(...fin)
 escena.updateMatrixWorld()
 const calle=nombre.split(' · ')[0]
 const mallas=escena.children[0].children.filter(m=>m.name==='Orejas · '+nombre||m.name.startsWith('Avenida '+calle+' · '))
 assert.ok(mallas.length>=2,nombre+' sin malla de acceso o de tablero')
 for(const ruta of [puntos,[...puntos].reverse()])for(const lado of [-1,-.5,0,.5,1]){
  const sube=ruta===puntos
  let nivel=sube?0:NaN,anterior
  for(let i=1;i<ruta.length;i++){
   const [x,z]=ruta[i-1],[X,Z]=ruta[i],l=Math.hypot(X-x,Z-z),a=Math.atan2(X-x,z-Z)
   for(let j=1,n=Math.ceil(l/.1);j<=n;j++){
    const u=x+(X-x)*j/n-lado*(Z-z)/l,v=z+(Z-z)*j/n+lado*(X-x)/l
    assert.ok(permitePuente(u,v,a,nivel),`${nombre} se corta en ${u}, ${v}`)
    nivel=offsetPuente(u,v,a,nivel)
    const y=altura(u,v)+nivel
    if(anterior!==undefined)peor=Math.max(peor,Math.abs(y-anterior))
    // En el solape, comprobar la cara visible contra la altura de conducción.
    if(sube&&i>=ruta.length-6&&Number.isInteger(lado)&&j%5===0){
     rayo.ray.origin.set(u,y+2,v)
     const [cara]=rayo.intersectObjects(mallas,false)
     assert.ok(cara,nombre+' sin superficie en '+[u,v])
     desfase=Math.max(desfase,Math.abs(cara.point.y-y-.186))
    }
    anterior=y
   }
  }
  assert.ok(sube?nivel>1.5:nivel<.3,nombre+' no llega a '+(sube?'su tablero':'la calle'))
 }
}
assert.ok(desfase<.06,'Desfase entre malla y piso de '+desfase)
assert.ok(peor<.06,'Escalón de '+peor)

// 3. Las calzadas partidas conservan sus extremos y quedan unidas en el pie.
let partidas=0,talados=0
for(const id of ['-12_-30','-12_-29','-13_-30','-13_-29','-13_-33','-14_-33','-18_0','-18_1']){
 const norte=id.startsWith('-1')&&id.includes('_-')
 const d=JSON.parse(gunzipSync(await readFile(new URL(`ciudad/${norte?'norte':'urbana'}/${id}.bin`,dist)).catch(()=>readFile(new URL(`ciudad/urbana/${id}.bin`,dist)))))
 const vias=structuredClone(d[0]);nivelAccesos(vias,id)
 for(const nueva of vias.slice(d[0].length)){
  const otra=vias.find(v=>v!==nueva&&String(v[3].at(-1))===String(nueva[3][0]))
  assert.ok(otra&&(otra[6]===2)!==(nueva[6]===2)&&otra[3].length>1&&nueva[3].length>1)
  partidas++
 }
 const copia=structuredClone([...vias]);nivelAccesos(vias,id);assert.deepEqual([...vias],copia)
 const m=d[3].map(([x,z,...r])=>[x/10,z/10,...r]);talados+=m.length-arbolesSinRampas(id,m).length
}
assert.ok(partidas>=9,'partidas '+partidas)
assert.ok(talados>0)
console.log({orejas:orejas.length,escalonMayor:+peor.toFixed(3),desfase:+desfase.toFixed(3),partidas,talados})
