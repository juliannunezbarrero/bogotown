// node source/prueba_fiscaliaEmbajada.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import * as M from '../dist/fiscaliaEmbajada.js'
import {sustituye as deLaCalle26} from '../dist/calle26.js'
import {celdasCerramientos} from '../dist/cerramientosIndice.js'

const leer=async c=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+c+'.bin',import.meta.url))))
const metros=q=>q.map(([x,z])=>[x/10,z/10])
const esperados={'-10_24':2,'-11_24':2,'-11_25':1,'-9_24':2,'-8_24':4,'-8_25':3,'-10_25':0,'-9_25':0}
assert.deepEqual([...M.celdasFiscaliaEmbajada].sort(),Object.keys(esperados).sort())
const caja=[-2870,-1890,5990,6320],vias=[]
const triangulos=[0,0,0]
for(const [celda,cuantos] of Object.entries(esperados)){
 const d=await leer(celda)
 for(const q of d[1])q[3]=metros(q[3])
 d[3]=d[3].map(a=>[a[0]/10,a[1]/10,...a.slice(2)])
 for(const v of d[0])for(let i=1,r=metros(v[3]);i<r.length;i++)vias.push([r[i-1],r[i],v[0]/100,v[2]])
 const propios=d[1].filter(([id])=>M.sustituye(id,celda))
 assert.equal(propios.length,cuantos,'predios de '+celda)
 for(const [id] of propios)assert.ok(!deLaCalle26(id,celda),id+' se dibuja dos veces')
 M.arboladoOnce(celda,d)
 for(const n of [0,1,2]){
  let caras=0
  const punto=([x,y,z])=>{
   assert.ok([x,y,z].every(Number.isFinite),'vértice no finito')
   assert.ok(x>caja[0]&&x<caja[1]&&z>caja[2]&&z<caja[3],`${celda}: geometría fuera del conjunto (${x}, ${z})`)
  }
  const materiales=new Set(['solid','glass','cement','steel','road','grass','pavers','paving'])
  const b={face(m,q,c){assert.ok(materiales.has(m),m);caras+=q.length-2;q.forEach(punto)
    // La normal sale de los tres primeros vértices: no pueden coincidir, y cubiertas y suelos miran arriba.
    const [u,v]=[1,2].map(i=>q[i].map((a,j)=>a-q[0][j])),s=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
    assert.ok(Math.hypot(...s)>1e-6,'cara degenerada '+c)
    if(['#8fa0a4','#9babae','#36433d'].includes(c)||m==='road'||m==='grass'||m==='pavers')assert.ok(s[1]>0,'cara hacia abajo '+c+m)},
   box(m,c,x,y,z,w,h,l){assert.ok(materiales.has(m),m);caras+=12;punto([x,y,z]);assert.ok(w>0&&h>0&&l>0)},
   rod(m,c,a,z){caras+=12;punto(a);punto(z)}}
  for(const _ of M.dibujar(b,{id:celda},n,d,()=>2550,T)){}
  triangulos[n]+=caras
 }
}
assert.ok(triangulos[0]<triangulos[1]&&triangulos[1]<triangulos[2])
assert.ok(triangulos[2]<90000,'demasiada geometría: '+triangulos)
// Nada de lo añadido pisa la calzada ni su andén.
const libre=(q,r,que)=>{
 for(const [a,b,w,nombre] of vias){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dz)/l))
  const s=Math.hypot(q[0]-a[0]-t*dx,q[1]-a[1]-t*dz)
  assert.ok(s>w+r,`${que} (${q.map(v=>v.toFixed(1))}) a ${s.toFixed(1)} m del eje de ${nombre}`)
 }
}
M.plazaFiscalia.forEach((a,i,r)=>{const b=r[(i+1)%r.length];for(let t=0;t<1;t+=.1)libre([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],2.4,'plaza')})
for(const q of M.materas)libre(q,1.6,'matera')
for(const q of [...M.bolardosEmbajada,...M.dados,...M.mastiles])libre(q,.5,'bolardo')
for(const q of M.columnasCarpa)libre(q,.4,'columna de la carpa')
// Materas y bolardos quedan del lado de la Carrera 45, no detrás de la entrada.
for(const [x,z] of [...M.materas,...M.bolardosEmbajada])assert.ok((x+1954.21)*.861+(z-6155.93)*.509>2.5,'matera dentro del predio')
const rects=[]
for(const c of M.celdasFiscaliaEmbajada)M.murosInstitucionales(c,(...a)=>rects.push(a))
assert.equal(rects.length,M.materas.length+M.bolardosEmbajada.length+M.dados.length+M.mastiles.length+1+4+2)
assert.ok(rects.flat().every(Number.isFinite))
for(const c of ['-10_24','-11_25','-8_24','-8_25','-9_24'])assert.ok(celdasCerramientos.has(c),'cerramiento en '+c)
console.log('Fiscalía y Embajada: predios, geometría, despejes y colisiones correctos ·',triangulos.join(' / '),'triángulos por nivel')
