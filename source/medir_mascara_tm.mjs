// node source/medir_mascara_tm.mjs a05bafb
// Mide el tramo síncrono que aplica la máscara al terminar un sector.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {rutas} from '../dist/redTM.js'
import {pasoDeRuta} from '../dist/desniveles.js'

const ref=process.argv[2]
assert.ok(ref,'Indica una revisión Git de referencia')
const raiz=new URL('../',import.meta.url)
const fuentes=[execFileSync('git',['show',`${ref}:dist/carrilTM.js`],{cwd:raiz,encoding:'utf8'}),
 await readFile(new URL('dist/carrilTM.js',raiz),'utf8')]
const versiones=fuentes.map(f=>new Function('rutas','pasoDeRuta',f.replace(/^import .*$/gm,'').replace(/^export /gm,'')+
 '\nreturn {sectores,recortarSueloTM}')(rutas,pasoDeRuta))
const claves=[...versiones[0].sectores.keys()]
assert.deepEqual(claves,[...versiones[1].sectores.keys()])
const zonas=claves.map(k=>{const i=Math.round(k/1024);return [i,k-i*1024]})
const material=new T.MeshLambertMaterial()
const operaciones=versiones.map(v=>v.recortarSueloTM(T,{paving:material}))
function sector(){
 const g=new T.Group()
 g.add(new T.Mesh(geometria,material));g.add(new T.Mesh(geometria,material))
 return g
}
const geometria=new T.BufferGeometry()
function mascara(g){
 const m=g.children[0].material
 if(m===material)return null
 assert.equal(g.children[1].material,m)
 const s={uniforms:{},vertexShader:'',fragmentShader:''}
 m.onBeforeCompile(s)
 return {imagen:s.uniforms.sueloTM.value.image,marco:s.uniforms.mapaTM.value.toArray(),m}
}
let sectores=0,texeles=0
for(const [i,j] of zonas){
 const objetos=operaciones.map(op=>{const g=sector();op(g,i,j);return g})
 const [a,b]=objetos.map(mascara)
 assert.equal(!!a,!!b)
 if(!a)continue
 assert.deepEqual(a.imagen,b.imagen,`Máscara de ${i}_${j}`)
 assert.deepEqual(a.marco,b.marco)
 assert.equal(a.m.customProgramCacheKey(),b.m.customProgramCacheKey())
 sectores++;texeles+=a.imagen.data.length
 for(const g of objetos)g.userData.liberarCorteTM()
}
const tiempos=[[],[]]
for(let r=0;r<27;r++)for(const [i,j] of zonas)for(const v of r%2?[1,0]:[0,1]){
 const g=sector(),t=performance.now()
 operaciones[v](g,i,j)
 if(r>=7)tiempos[v].push(performance.now()-t)
 g.userData.liberarCorteTM?.()
}
const estadisticas=tiempos.map(ms=>{
 ms.sort((a,b)=>a-b)
 const p=f=>ms[Math.ceil(f*ms.length)-1]
 return {p50:p(.5),p95:p(.95),p99:p(.99),pico:p(1)}
})
console.log({sectores,texeles,muestrasPorVersion:tiempos[0].length,referencia:ref,antesMs:estadisticas[0],despuesMs:estadisticas[1]})
