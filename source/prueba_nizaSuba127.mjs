// node source/prueba_nizaSuba127.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,celdasNizaSuba,arboladoOnce,murosInstitucionales,rotulosNiza,p,
 ccNiza,smartFit,kokoriko,cruzVerde,araNiza} from '../dist/nizaSuba127.js'

const archivo=s=>readFile(new URL('../dist/'+s,import.meta.url))
const ids={'-15_-9':[ccNiza],'-15_-10':[smartFit,kokoriko,cruzVerde],'-14_-8':araNiza}
assert.deepEqual(celdasNizaSuba.sort(),Object.keys(ids).sort())
// Ningún predio a menos de 80 m de Arboleda de Sotileza (-4222,-2911).
for(const celda of celdasNizaSuba){
 const d=JSON.parse(gunzipSync(await archivo('ciudad/norte/'+celda+'.bin').catch(()=>archivo('ciudad/urbana/'+celda+'.bin'))))
 for(const q of d[1])for(const r of q[3]){r[0]/=10;r[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 const propios=d[1].filter(([id])=>sustituye(id,celda))
 assert.equal(propios.length,ids[celda].length,`predios de ${celda}`)
 for(const [id,,,q] of propios)for(const r of q)
  assert.ok(Math.hypot(r[0]+4222,r[1]+2911)>80,`${id} invade el predio de Arboleda de Sotileza`)
 arboladoOnce(celda,d)
 let caras=0,lejos=0,avisos=0
 const lim=propios.flatMap(([,,,q])=>q)
 const cerca=([x,,z])=>lim.some(([a,b])=>Math.hypot(a-x,b-z)<75)
 const b={
  face(m,pts,c){
   caras++
   for(const v of pts)assert.ok(v.every(Number.isFinite),'vértice no finito')
   if(!cerca(pts[0]))lejos++
   assert.ok(typeof c==='string'||typeof c==='number')
   if(m==='rotulosNiza')avisos++
  },
  box(m,c,x,y,z){assert.ok([x,y,z].every(Number.isFinite));if(!cerca([x,0,z]))lejos++},
  rod(m,c,a,b0){assert.ok([...a,...b0].every(Number.isFinite))}
 }
 for(const n of [0,1,2])for(const _ of dibujar(b,{id:celda},n,d,()=>2550,T)){}
 assert.ok(caras>300,`${celda}: pocas caras (${caras})`)
 assert.ok(avisos>=3,`${celda}: faltan rótulos del atlas`)
 assert.equal(lejos,0,`${celda}: geometría lejos de las huellas`)
 const rects=[];murosInstitucionales(celda,(...a)=>rects.push(a))
 for(const r of rects)assert.ok(r.slice(0,4).every(Number.isFinite))
 if(celda==='-15_-9')assert.ok(rects.length>=5+10,'palmas, pilares del pasaje, bolardos y pérgola')
 if(celda==='-15_-10')assert.equal(rects.length,4,'bolardos de Smart Fit')
}
// Los rótulos salen del atlas con tipografía, no de letras de píxel.
assert.deepEqual(rotulosNiza,['carulla','smart','kokoriko','ara','bbva','movistar','cruzverde','niza','billares','parqueadero'])
const e={a:[0,0],l:50,dx:1,dz:0}
assert.deepEqual(p(e,2,1),[2,-1])
console.log('Niza · Av. Suba: predios, geometría, obstáculos y rótulos correctos')
