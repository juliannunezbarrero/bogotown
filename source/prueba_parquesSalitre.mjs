import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {arboladoOnce,celdasParquesSalitre,dibujar,murosInstitucionales,sustituye} from '../dist/parquesSalitre.js'
import * as simon from '../dist/simonBolivar.js'
import * as salitre from '../dist/salitre.js'
import * as javeriana from '../dist/javeriana.js'
import * as campin from '../dist/campin.js'
import * as nacional from '../dist/nacional.js'

globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
const predios=new Set(),counts=[0,0,0], peaks={}
const levels={
 '-13_12':[-3377,2914,29,42],
 '-13_11':[-3316,2670,7,40],
 '-13_13':[-3334,3099,32,45],
 '-7_15':[-1889,3751,73,10],
 '-8_15':[-1993,3737,48,17],
 '-7_16':[-1711,3868,14,3],
}
let asfalto=0,rutas=0,agua=0,maxTurno=0,arboles=0
for(const id of celdasParquesSalitre){
 const [i,j]=id.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const file=new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)
 const d=JSON.parse(gunzipSync(await readFile(file)))
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 const original=structuredClone(d[1]),totalArboles=d[3].length
 arboladoOnce(id,d)
 arboles+=totalArboles-d[3].length
 const paseos=structuredClone(d.paseos)
 rutas+=paseos?.length??0
 const conservados=structuredClone(d[3])
 arboladoOnce(id,d)
 assert.deepEqual(d.paseos,paseos,'No duplicar caminantes '+id)
 if(id==='-13_12')assert(!d[3].some(([x,z])=>x> -3308&&x< -3245&&z>2977&&z<3036),'Árbol en la pista')
 assert.deepEqual(d[3],conservados,'Arbolado idempotente '+id)
 for(const [pid] of original){
  if(!sustituye(pid,id))continue
  predios.add(pid)
  for(const other of [simon,salitre,javeriana,campin,nacional])for(const n of [0,1,2]){
   assert.ok(!other.sustituye?.(pid,id,n),id+' predio compartido '+pid)
  }
 }
 const muros=[]
 murosInstitucionales(id,(...r)=>muros.push(r))
 for(const [x,z,w,d,a] of muros){
  assert.ok([x,z,w,d,a].every(Number.isFinite)&&w>0&&d>0)
 }
 for(const n of [0,1,2]){
  const piso=[]
  let actual=0,prev=0,alto=0,riel=0
  const point=([x,y,z])=>{
   assert.ok([x,y,z].every(Number.isFinite),id+' coordenadas')
   assert.ok(y>-20&&y<90,id+' altura '+y)
   if(levels[id]&&Math.hypot(x-levels[id][0],z-levels[id][1])<levels[id][2])alto=Math.max(alto,y)
  }
  const batch={
   face(m,p,c,uv){
    actual++
    assert.ok(p.length===3||p.length===4)
    if(uv)assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
    p.forEach(point)
    if(m==='road'&&p.length===3){
     assert.equal(uv.length,6)
     const [[x,,z],[a,,b],[u,,v]]=p
     const area=((u-x)*(b-z)-(a-x)*(v-z))/2
     assert.ok(area>=0)
     if(!n)asfalto+=area
     piso.push(p)
    }
    if(n===0&&m==='estanque'&&id.match(/^-[67]_1[345]$/)){
     const [[x,,z],[a,,b],[u,,v]]=p
     agua+=Math.abs((a-x)*(v-z)-(b-z)*(u-x))/2
    }
   },
   box(m,c,x,y,z,w,h,prof,a){
    actual++
    assert.ok(w>0&&h>0&&prof>0&&Number.isFinite(a))
    point([x,y+h*.5,z])
   },
   rod(m,c,a,b,r,s,N){
    if(r===.11&&(c==='#dda538'||c==='#378ab5')){
     assert.ok(a[2]>2700&&b[2]>2700,'Riel fuera del recinto de atracciones')
     riel=Math.max(riel,a[1],b[1])
    }
    actual++
    assert.ok(r>0&&s>0&&N>=3)
    assert.ok(Math.hypot(...a.map((x,i)=>x-b[i]))>.0001)
    point(a);point(b)
   },
  }
  for(const _ of dibujar(batch,{id},n,d,altura,T,{estanque:true})){
   maxTurno=Math.max(maxTurno,actual-prev)
   prev=actual
  }
  maxTurno=Math.max(maxTurno,actual-prev)
  if(levels[id]){
   assert.ok(alto>levels[id][3],id+' '+n+' altura hito '+alto)
   if(n===2)peaks[id]=Math.round(alto)
  }

  if(id==='-13_11'||id==='-13_12')assert(riel>19,'Riel elevado en '+id)
  if(piso.length){
   const hayAsfalto=(x,z)=>piso.some(p=>p.every(([a,,b],j)=>{
    const [c,,d]=p[(j+1)%3]
    return (x-a)*(d-b)-(z-b)*(c-a)>=-1e-6
   }))
   if(id==='-13_12'){
    for(const [x,z] of [[-3340,2955],[-3332,3020],[-3250,3000],[-3337,2832]])assert(hayAsfalto(x,z),'Explanada '+x+','+z)
    for(const [x,z] of [[-3379,2960],[-3285,3004],[-3334,2925]])assert(!hayAsfalto(x,z),'Isla verde '+x+','+z)
   }
   if(id==='-13_11')assert(hayAsfalto(-3231,2636),'Plaza circular abierta')
   for(const path of paseos)for(let i=1;i<path.length;i++)for(let j=0;j<=10;j++){
    const [x,z]=path[i-1].map((a,m)=>a+(path[i][m]-a)*j/10)
    assert(hayAsfalto(x,z),'Paseo fuera de explanada '+x+','+z)
   }
  }
  counts[n]+=actual
 }
 assert.deepEqual(d[1],original,'Huellas intactas '+id)
}
assert.deepEqual([...predios].sort(),[2213586433,2215585280,2215974401])
assert.equal(rutas,15)
assert.ok(asfalto>30950&&asfalto<30970)
assert.ok(agua>53000&&agua<55500,'Área del lago '+agua)
assert.ok(maxTurno<225,'Turno máximo '+maxTurno)
assert.ok(counts[0]<counts[1]&&counts[1]<counts[2])
console.log({asfalto:Math.round(asfalto),rutas,celdas:celdasParquesSalitre.length,predios:predios.size,aguaMetros2:Math.round(agua),arboles,geometria:counts,peaks,maxTurno})
