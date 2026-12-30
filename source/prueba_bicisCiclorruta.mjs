// Bicicletas por la ciclorruta: la ruta va por la franja, por la derecha, sin saltos, y da la vuelta despacio.
//   node source/prueba_bicisCiclorruta.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const {carriles}=await import('../dist/carriles.js'),bicis=carriles()
const B=await import('../dist/bicisCiclorruta.js'),V=await import('../dist/carrileraNovena.js')
const eje=[]
for(const id of ['-10_-39','-10_-38','-9_-38']){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)))),zonas=d[2].map(([t,r])=>[t,r.map(p=>[p[0]/10,p[1]/10])])
 V.arboladoOnce(id,[[],[],zonas,[]]);bicis.registrar(id,zonas)
 for(const [t,r] of zonas)if(t===7)for(let i=1;i<r.length;i++)eje.push([r[i-1],r[i]])
}
assert.ok(eje.length,'sin ciclorruta')
const aEje=p=>Math.min(...eje.map(([a,b])=>V.aTramo(p,a,b))),p={x:-2555,z:-10130},nunca=()=>false
let rutas=0
for(let turno=0;turno<20;turno++){
 const q={turno,tipo:'bike'};if(!B.rutaCiclo(q,p,true,nunca))continue
 rutas++;assert.ok(q.ruta.vuelta>=70)
 let [x,z]=[q.X,q.Z],a=q.A
 for(let d=q.d,fin=d+q.ruta.l*1.1;d<fin;d+=.1){
  q.d=d;B.muestraCiclo(q,d)
  assert.ok(Math.hypot(q.X-x,q.Z-z)<.25,'salto de '+Math.hypot(q.X-x,q.Z-z).toFixed(2));assert.ok(aEje([q.X,q.Z])<1.18,'fuera de la franja: '+aEje([q.X,q.Z]).toFixed(2))
  const g=Math.abs(Math.atan2(Math.sin(q.A-a),Math.cos(q.A-a)));if(g>.12)assert.ok(B.topeCiclo(q)<4||g<.9,'curva a toda');[x,z,a]=[q.X,q.Z,q.A]
 }
}
assert.ok(rutas>5,'nadie usa la ciclorruta')
// Unas por la ciclorruta y otras por la calle; las motos nunca.
const n=[...Array(10).keys()].filter(turno=>B.prefiereCiclorruta({turno,tipo:'bike'})).length;assert.ok(n>3&&n<8)
assert.ok(!B.prefiereCiclorruta({turno:0,tipo:'moto'}));bicis.retirar('-10_-39');bicis.retirar('-10_-38');bicis.retirar('-9_-38')
assert.equal(B.rutaCiclo({turno:1,tipo:'bike'},p,true,nunca),false)
console.log('Bicicletas por la ciclorruta: '+rutas+' rutas de 20')
