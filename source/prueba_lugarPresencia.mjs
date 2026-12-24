// node source/prueba_lugarPresencia.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
const M=await import('../dist/lugarPresencia.js').catch(()=>null)
assert.ok(M,'La iglesia no tiene modelo propio')
assert.match(await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8'),/import\('\.\/lugarPresencia\.js'\),'dibujar'/)
const leer=async c=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+c+'.bin',import.meta.url))))
const dentro=([x,z],r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const vias=[],rects=[],total=[0,0,0]
let predios=0,altoMax=0,hojas=0
for(const id of M.celdasPresencia){
 const d=await leer(id)
 for(const v of d[0])for(let i=1;i<v[3].length;i++)vias.push([v[3][i-1].map(a=>a/10),v[3][i].map(a=>a/10),v[0]/100,v[2]])
 const propios=d[1].filter(q=>M.sustituye(q[0],id));predios+=propios.length
 // Cada predio que se quita queda bajo un volumen nuevo: ni hueco ni doble.
 for(const [pid,,,r] of propios){
  const c=r.reduce((s,q)=>[s[0]+q[0]/10/r.length,s[1]+q[1]/10/r.length],[0,0])
  assert.ok([M.torre,M.auditorio,M.anexo,M.teatro,M.escenario,M.restaurante,M.mercado,M.oficinas,M.taller,M.banco].some(q=>dentro(c,q)),'predio sin volumen '+pid)
 }
 for(const n of [0,1,2]){
  // Al alcance de quien camina quedan casi dos metros de andén; los aleros van más arriba.
  const punto=([x,y,z])=>{
   assert.ok([x,y,z].every(Number.isFinite));altoMax=Math.max(altoMax,y)
   for(const [a,b,w,nombre] of vias){
    const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
    assert.ok(Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)>w+(y<.25?0:y<2?1.9:.7),`(${x.toFixed(1)}, ${z.toFixed(1)}) sobre ${nombre}`)
   }
  }
  const b={face(m,q){if(m==='follaje')hojas++;total[n]+=q.length-2;q.forEach(punto)
    const [u,v]=[1,2].map(i=>q[i].map((a,j)=>a-q[0][j]))
    assert.ok(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])>1e-7,'cara degenerada')
    assert.ok(q.length<5,'cara de más de cuatro puntos')},
   box(m,c,x,y,z,w,h,l,a){total[n]+=12;assert.ok(w>0&&h>0&&l>0);for(const s of [-1,1])for(const t of [-1,1])punto([x+s*w/2*Math.cos(a)-t*l/2*Math.sin(a),y+h/2,z+s*w/2*Math.sin(a)+t*l/2*Math.cos(a)])},
   rod(m,c,a,z){total[n]+=12;punto(a);punto(z)}}
  for(const _ of M.dibujar(b,{id},n,d,()=>2550,T)){}
 }
 M.murosInstitucionales(id,(...a)=>rects.push(a))
}
for(const [x,z] of M.bancas)assert.ok(dentro([x,z],M.plazoleta),'banca fuera de la plazoleta')
assert.ok(hojas>200,'los setos usan el follaje del juego, no cubos verdes')
assert.equal(predios,17)
assert.ok(altoMax>17&&altoMax<21,'alto '+altoMax)
assert.ok(total[0]<total[1]&&total[1]<total[2]&&total[0]<2400&&total[2]<24000,'triángulos '+total)
assert.ok(rects.length>=M.materas.length+1&&rects.flat().every(v=>v===false||Number.isFinite(v)))
console.log('El Lugar de Su Presencia: predios, volúmenes, calzada libre y colisiones correctos ·',total.join(' / '),'triángulos por nivel')
