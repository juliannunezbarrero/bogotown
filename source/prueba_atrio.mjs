import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,murosInstitucionales,sustituye} from '../dist/atrio.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
globalThis.fetch=async p=>new Response(await archivo(p))

for(const [id,ids] of Object.entries({
 '5_27':[2220107264],
 '5_28':[2220111370,2220111371,2220111372,2220111373]
})){
 const datos=JSON.parse(gunzipSync(await archivo('ciudad/urbana/'+id+'.bin')))
 assert.deepEqual(datos[1].map(p=>p[0]).filter(p=>sustituye(p,id)).sort(),ids.slice().sort())
 assert.ok(!sustituye(2220111374,id),'El predio vecino se conserva')
 for(const x of [1164,1195,1247])for(const z of [6880,6924,6968,7012,7086])await cargarPagina(x,z)
 const antes=JSON.stringify(datos)
 const muros=[]
 murosInstitucionales(id,(...rect)=>muros.push(rect))
 assert.equal(muros.length,id==='5_28'?14:4)
 for(const [x,z,w,d] of muros){
  assert.ok(w>0&&d>0)
  assert.ok(Math.hypot(x-1199.77,z-7004.72)>2.5,'Acceso sur libre de pilares')
 }
 const carasPorNivel=[]
 for(const n of [0,1,2]){
  let caras=0,alto=0,plaza=0,sur=0,diagonales=0,letras=0
  let plantas=0
  const alturasVidrio=new Set(),base=altura(1194.8,6952.6)
  const etapas=[...dibujar({face(m,p,c,uv){
   caras++
   assert.match(c,/^#[0-9a-f]{6}$/)
   assert.ok(p.length===3||p.length===4)
   assert.equal(uv.length,p.length*2)
   assert.ok(uv.every(Number.isFinite))
   const pos=p.map(([x,y,z])=>new T.Vector3(x,y+altura(x,z),z))
   const normal=pos[1].clone().sub(pos[0]).cross(pos[2].clone().sub(pos[0]))
   assert.ok(normal.lengthSq()>1e-12,'Cara degenerada')
   for(const {x,y,z} of pos){
    alto=Math.max(alto,y-base)
    if(m==='paving'&&z<7016&&z>6980&&y-altura(x,z)<.2)plaza++
    if(z>7016&&m==='paving'&&y-altura(x,z)<.2)sur++
    if(z>7020)assert.ok(y-altura(x,z)<1,'El lote sur tiene un perfil bajo')
    if(c==='#d45126'&&y-base>120)diagonales++
    if(c==='#e4e5da'&&z>6978.72&&z<6978.82&&x>1192&&x<1198&&y-base>2)letras++
   }
   if(m==='glass'&&pos[0].y-base>=11.99&&pos[2].y-base>12){
    assert.ok(pos[2].y>pos[0].y,'Vidrio orientado de abajo hacia arriba')
    alturasVidrio.add(Math.round(pos[2].y-base))
   }
   // Los entrepisos los dibuja el muro cortina: la planta va en la UV.
   if(m==='glass'&&uv[0]>8000)for(let i=0;i<p.length;i++){
    assert.ok(uv[2*i]>8192&&uv[2*i]<9216,'Módulo dentro del estilo liso')
    assert.ok(Math.abs(pos[i].y-base-1.3-uv[2*i+1]*4.2)<.02,'Planta alineada con la cota')
    plantas=Math.max(plantas,uv[2*i+1])
   }
  }},{id},n,datos,altura,T)]
  assert.ok(etapas.length>5)
  if(id==='5_28'){
   assert.ok(alto>=201&&alto<202,'Coronación de 201 m')
   assert.ok(plaza>0&&sur>0&&diagonales>0)
   assert.ok(alturasVidrio.size>=4&&alturasVidrio.has(88))
   assert.ok(plantas>=44&&plantas<45,'Plantas del muro cortina: '+plantas)
   assert.ok(n===0?letras===0:letras>30)
  }else assert.ok(alto<25,'El pabellón de la calle 28 conserva una sola altura')
  assert.ok(caras<6500,id+' LOD '+n+' — '+caras+' caras')
  carasPorNivel.push(caras)
 }
 assert.ok(carasPorNivel[0]<carasPorNivel[1]&&carasPorNivel[1]<carasPorNivel[2])
 assert.equal(JSON.stringify(datos),antes)
 console.log(id,ids.length+' predios',muros.length+' pilares',carasPorNivel.join(' / ')+' caras')
}
