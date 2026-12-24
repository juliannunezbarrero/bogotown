import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {arboladoOnce,dibujar,sustituye} from '../dist/simonBolivar.js'

const hitos={
 // El edificio de la Virgilio Barco se prueba en prueba_salmona.mjs.
 '-12_14':{nombre:'tarima',x:-2998,z:3436,r:16,alto:8},
 '-11_14':{nombre:'puente al antiguo museo',x:-2797,z:3516,r:28,alto:5},
 '-13_15':{nombre:'templete',x:-3252,z:3721,r:23,alto:19},
 '-13_17':{nombre:'concha acústica',x:-3400,z:4216,r:10,alto:5},
 '-12_16':{nombre:'juegos junto al lago',x:-3004,z:3983,r:19,alto:2},
}
const altura=(x,z)=>.004*(x+3000)-.005*(z-3900)
const predios=new Set()
let agua=0,arbolesRetirados=0,turnoMax=0,primitivas=0
function datos(id){
 const url=new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)
 if(!existsSync(url))return
 const d=JSON.parse(gunzipSync(readFileSync(url)))
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 for(const r of [...d[1].map(([, , ,p])=>p),...d[2].map(([,p])=>p)]){
  for(const a of r){a[0]/=10;a[1]/=10}
 }
 return d
}
function area(ring){
 let suma=0
 for(let i=0,j=ring.length-1;i<ring.length;j=i++)suma+=ring[j][0]*ring[i][1]-ring[i][0]*ring[j][1]
 return Math.abs(suma*.5)
}

for(let i=-14;i<=-9;i++)for(let j=13;j<=18;j++){
 const id=i+'_'+j,d=datos(id)
 if(!d)continue
 const orig=d[2].length,antes=d[3].length
 arboladoOnce(id,d)
 arbolesRetirados+=antes-d[3].length
 const zonas=d[2].slice(orig)
 const piezas=zonas.reduce((s,[tipo,r])=>s+(tipo===3?area(r):0),0)
 agua+=piezas
 const cantidad=d[2].length
 arboladoOnce(id,d)
 assert.equal(d[2].length,cantidad,'Zona de agua repetida '+id)
 for(const [p] of d[1])if(sustituye(p,id,0))predios.add(p)
 const hito=hitos[id]
 for(let n=0;n<3;n++){
  let actual=0,enHito=0
  const registrar=(x,y,z)=>{
   assert([x,y,z].every(Number.isFinite),'Vértice inválido '+id)
   assert(y>-8&&y<30,'Altura fuera de la escena '+id)
   if(hito&&Math.hypot(x-hito.x,z-hito.z)<hito.r&&y>hito.alto)enHito++
  }
  const b={
   face(m,pts,col,uv){
    actual++
    assert(pts.length===3||pts.length===4)
    if(uv)assert.equal(uv.length,pts.length*2)
    for(const p of pts)registrar(...p)
   },
   box(m,c,x,y,z,w,h,d,a){
    actual++
    assert(w>0&&h>0&&d>0&&Number.isFinite(a))
    registrar(x,y+h*.5,z)
   },
   rod(m,c,a,b,r,s,n){
    actual++
    assert(r>0&&s>0&&n>=3)
    registrar(...a)
    registrar(...b)
   },
  }
  let anterior=0
  for(const _ of dibujar(b,{id},n,d,altura,T,{estanque:true})){
   turnoMax=Math.max(turnoMax,actual-anterior)
   anterior=actual
  }
  turnoMax=Math.max(turnoMax,actual-anterior)
  primitivas+=actual
  if(hito)assert(enHito>0,'Hito ausente en LOD '+n+' '+hito.nombre)
 }
}
assert(Math.abs(agua-122483)<10,'Superficie inesperada de lago '+agua)
assert(arbolesRetirados>487,'La arboleda base invade el lago')
assert.equal(predios.size,4)
assert(turnoMax<400,'Turno excesivo '+turnoMax)
console.log({hitos:Object.keys(hitos).length,predios:predios.size,aguaMetros2:Math.round(agua),arbolesRetirados,primitivas,turnoMax})
