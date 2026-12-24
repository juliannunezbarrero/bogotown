// Lado aire de El Dorado: pavimento, señales, reja, puentes y aviones en todas
// las celdas y niveles. Imprime triángulos y tiempo por nivel.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {prepararAutos} from '../dist/autosReales.js'
import {celdas,muroT1,techoT1} from '../dist/elDoradoDatos.js'
import * as aire from '../dist/elDoradoAire.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {prepararSede,conjuntoDe} from '../dist/sedes.js'
const previo=globalThis.fetch
globalThis.fetch=async r=>new Response(await readFile(new URL('../dist/'+r,import.meta.url)))
await Promise.all([prepararAutos(),cargarRelieve(),cargarPagina(-9338,2485)])
globalThis.fetch=previo
const cota=(x,z)=>-3+1.4*Math.sin(x/190)+1.1*Math.cos(z/230)
const total=[0,0,0],tiempo=[0,0,0],peor=[['',0],['',0],['',0]],turno=[0,0,0]
let activas=0,postes=0,coches=0,lineas=0
const cotaTecho=altura(-9338,2485)+6.5
let pavimento=0,rejas=0,avion=0,fuera=0
for(const id of Object.keys(celdas)){
 const [i,j]=id.split('_').map(Number)
 assert.ok(sectorUrbano(i,j),'falta el sector de El Dorado '+id)
 activas++
 const bruto=await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)),datos=JSON.parse(bruto[0]===31?gunzipSync(bruto):bruto)
 for(const r of [...datos[0].map(v=>v[3]),...datos[1].map(p=>p[3]),...datos[2].map(z=>z[1]),datos[3]])for(const p of r){p[0]/=10;p[1]/=10}
 aire.arboladoOnce(id,datos)
 assert.ok(datos[3].every(([x,z])=>!aire.enCampo(id,x,z)),'árbol en el aeródromo '+id)
 for(let n=0;n<3;n++){
  const mats={road:{},paint:{}},g=new T.Group();let tri=0
  const b={g,face(m,p,c){
   assert.ok(p.length>=3&&p.length<=4&&p.every(v=>v.every(Number.isFinite)),id+m)
   if(m==='asfaltoDorado'||m==='losaDorado'||m==='pinturaDorado'){
    const [A,B,C]=p;assert.ok((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>=-1e-6,'cara invertida '+id)
    if(n===2&&m!=='pinturaDorado')pavimento++
    // Ningún pavimento puede despegarse del piso más que el grosor de la pintura.
    for(const [,y] of p)if(y<.02||y>.16)fuera++
   }
   if(m==='mallaDorado'&&n===2)rejas++
   tri+=p.length-2
  },box(m,c,...q){assert.ok(q.every(Number.isFinite),id);tri+=12},rod(m,c,a,e,r,s,k=7){assert.ok([...a,...e].every(Number.isFinite),id+m);tri+=2*k}}
  const t0=performance.now(),piso=aire.pisoCentro(i,j,T,mats);let ultimo=t0
  const paso=()=>{const t=performance.now();turno[n]=Math.max(turno[n],t-ultimo);ultimo=t}
  for(const _ of piso.preparar(n,b))paso()
  const lado=[16,8,4][n],X=i*256-128,Z=j*256-243
  for(let x=X+lado/2;x<X+256;x+=lado)for(let z=Z+lado/2;z<Z+256;z+=lado){const r=piso.suelo(x,z);assert.ok(r===null||r.length===4)}
  for(const _ of aire.dibujar(b,{id,i,j},n,datos,cota,T,mats))paso()
  const ms=performance.now()-t0
  for(const m of g.children){assert.ok(m.isInstancedMesh);if(m.name.includes('avión')){tri+=m.count*m.geometry.attributes.position.count/3;if(n===2&&m.name.endsWith('· 0'))avion+=m.count}}
  total[n]+=tri;tiempo[n]+=ms;if(tri>peor[n][1])peor[n]=[id,tri]
 }
 // Repetir con el relieve del juego: pintura y ruedas siguen la placa,
 // incluso en los puestos donde el suelo de la calle cae varios metros.
 const altos=celdas[id].q?.filter(q=>q[2]===3)??[]
 if(altos.length){
  const g=new T.Group(),mats={road:{},paint:{}},matriz=new T.Matrix4()
  const b={g,box(){},rod(){},face(m,p,c){
   if(m==='solid'&&c===0xd6d5cc){
    for(const [x,y,z] of p)assert.ok(Math.abs(altura(x,z)+y-cotaTecho-.02)<.001,'línea despegada')
    lineas++
   }
  }}
  for(const _ of aire.dibujar(b,{id,i,j},2,datos,altura,T,mats)){}
  for(const m of g.children)if(m.name.endsWith(' · compacto')||m.name.endsWith(' · chapa')){
   for(let k=0;k<m.count;k++){
    m.getMatrixAt(k,matriz)
    const [x,y,z]=matriz.elements.slice(12)
    if(!altos.some(([u,v])=>Math.hypot(x-(i*256-128+u/10),z-(j*256-243+v/10))<.01))continue
    assert.ok(Math.abs(y-cotaTecho-.01)<.002,'carro fuera de la placa')
    coches++
   }
  }
 }
 const rects=[]
 let muros=0
 aire.murosInstitucionales(id,(...q)=>{rects.push(q);muros++;assert.ok(q.slice(0,5).every(Number.isFinite),id)})
 for(const [x,z,a] of celdas[id].g??[]){
  const X=i*256-128+x/10,Z=j*256-243+z/10
  for(const d of [-4.6,4.6]){
   assert.ok(rects.some(([u,v,w,l])=>Math.hypot(u-X+d*Math.sin(a),v-Z-d*Math.cos(a))<.01&&w>=.42&&l>=.42),'poste sin colisión')
   postes++
  }
 }
 if(celdas[id].r)assert.ok(muros,'reja sin colisión '+id)
}
assert.equal(fuera,0,'vértices fuera del piso: '+fuera)
assert.ok(pavimento>30000&&rejas>4000&&avion>70,JSON.stringify({pavimento,rejas,avion}))
assert.ok(muroT1.length>200&&techoT1.length>100)
await prepararSede('-41_9');assert.ok(conjuntoDe('-41_9').some(g=>g.mod===aire),'celda sin registrar en sedes.js')
await prepararSede('-52_9');assert.ok(conjuntoDe('-52_9').some(g=>g.mod===aire))
assert.equal(postes,28)
assert.equal(coches,91)
assert.ok(lineas>=coches*2)
console.log({activas,postes,coches,lineas,aviones:avion,triangulos:total,peor,ms:tiempo.map(v=>+(v/activas).toFixed(1)),turnoMax:turno.map(v=>+v.toFixed(1))})
