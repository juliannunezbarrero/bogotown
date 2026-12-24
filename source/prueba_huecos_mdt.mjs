import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {auditar,rejilla} from './auditar_huecos_mdt.mjs'
import {altura,cargarPagina,cargarRelieve,lejana} from '../dist/relieve.js'

globalThis.fetch=async p=>new Response(await readFile(new URL('../dist/'+String(p).split('?')[0],import.meta.url)))
await cargarRelieve()
// Vacío de IDECA detrás de la Carrera 13 con Calle 63: el suelo caía a -143 m.
await cargarPagina(255,3210)
for(let x=180;x<=330;x+=3)for(let z=3150;z<=3290;z+=3){
 const y=altura(x,z)
 assert.ok(y>13&&y<21.5,`suelo a ${y.toFixed(1)} m en (${x},${z})`)
 assert.ok(Math.abs(lejana(x,z)-y)<2.5,`horizonte a ${lejana(x,z).toFixed(1)} m y suelo a ${y.toFixed(1)} m en (${x},${z})`)
}
const g=rejilla(),r=auditar(g)
assert.equal(g.costura,0,'páginas vecinas con cotas distintas en el solape')
assert.deepEqual(r.filter(c=>c.falso).map(c=>[c.tipo,c.x,c.z,c.hondo]),[])
// Un hueco puesto a mano tiene que aparecer.
const k=g.hay.findIndex((h,k)=>h&&g.punto(k)[0]===0&&g.punto(k)[1]===-515)
g.q[k]-=30*40
// Basta volver a inundar un recorte de 2,4 km alrededor, con un marco vacío.
function recorte(k,R=150){
 const W=2*R+3,q=new Int32Array(W*W),hay=new Uint8Array(W*W),global=n=>k+(n%W-R-1)+((n/W|0)-R-1)*g.W
 for(let j=1;j<W-1;j++)for(let i=1;i<W-1;i++){const n=j*W+i,o=global(n);q[n]=g.q[o];hay[n]=g.hay[o]}
 return {q,hay,W,H:W,punto:n=>g.punto(global(n))}
}
assert.ok(auditar(process.env.PROBAR_A_FONDO?g:recorte(k)).some(c=>c.falso&&c.tipo==='hueco'&&Math.hypot(c.x-g.punto(k)[0],c.z-g.punto(k)[1])<1))
console.log('Relieve sin huecos falsos',r.length,'depresiones y lomas reales')
