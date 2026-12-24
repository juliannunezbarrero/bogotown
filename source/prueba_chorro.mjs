// node source/prueba_chorro.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,reemplazosChorro,sustituye,arboladoOnce,huellasNacional,murosInstitucionales} from '../dist/chorro.js'
import {reemplazosCandelaria} from '../dist/candelaria.js'
import {altura,cargarPagina} from '../dist/relieve.js'

const dist=new URL('../dist/',import.meta.url)
const archivo=p=>readFile(new URL(p,dist))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))

const embudo=[[2334.4,8619.2],[2343.9,8656.5],[2348.7,8674.2],[2356.5,8702.7],[2359.9,8711.4]]
const dentro=([x,z],r)=>{
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [xi,zi]=r[i],[xj,zj]=r[j]
  if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
// [celda, x, z, radio, cota mínima sobre el terreno, material, nombre]
const puntos=[
 ['9_35',2366.5,8723.5,1.2,1.5,'cement','Pila del Chorro'],
 ['9_35',2352.4,8735.3,1.6,8,'solid','Espadaña de la ermita'],
 ['9_35',2366,8730,4,.15,'atlasChorro','Empedrado de la plazoleta'],
 ['9_34',2345,8660,3,.15,'atlasChorro','Empedrado de la Calle del Embudo'],
 ['9_34',2345,8660,6,1,'atlasChorro','Murales y grafiti del Embudo'],
 ['9_34',2346,8665,4,2.8,'solid','Banderines del Embudo'],
 ['9_34',2355.3,8698.3,2,3.6,'cement','Arco del Embudo']
]
try{
 const vistos=new Set(),totales={}
 for(const id of Object.values(reemplazosChorro).flat())
  assert.ok(!Object.values(reemplazosCandelaria).flat().includes(id),id+' sigue en candelaria.js')
 // Las casas del borde de celda usan el relieve de las dos celdas.
 for(const s of Object.keys(reemplazosChorro)){
  const [i,j]=s.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
 }
 for(const [sector,lista] of Object.entries(reemplazosChorro)){
  const [i,j]=sector.split('_').map(Number)
  const d=JSON.parse(gunzipSync(await archivo('ciudad/norte/'+sector+'.bin')))
  for(const p of d[1])p[3]=p[3].map(([a,b])=>[a/10,b/10])
  for(const z of d[2])z[1]=z[1].map(([a,b])=>[a/10,b/10])
  for(const a of d[3]){a[0]/=10;a[1]/=10}
  for(const id of lista){
   assert.ok(d[1].some(p=>p[0]===id),sector+' carece de '+id)
   assert.ok(sustituye(id,sector)&&!sustituye(id,'0_0'))
  }
  // Las franjas grises de la plazoleta y del callejón salen de los datos.
  const antes=d[2].length
  arboladoOnce(sector,d)
  assert.ok(d[2].length<antes,'No se retiró ninguna franja en '+sector)
  assert.ok(!d[2].some(([t,r])=>t===8&&r.some(q=>Math.hypot(q[0]-2366,q[1]-8725)<4)),'Queda una franja en la plazoleta')
  // Se puede bajar caminando por el Embudo: ni predios ni obstáculos sobre el eje.
  const obstaculos=[]
  murosInstitucionales(sector,(x,z,a,l,g=0)=>{
   const u=Math.cos(g),v=Math.sin(g),p=(s,t)=>[x+u*s-v*t,z+v*s+u*t]
   obstaculos.push([p(-a/2,-l/2),p(a/2,-l/2),p(a/2,l/2),p(-a/2,l/2)])
  })
  const solidos=[...d[1].map(p=>huellasNacional(p[0])??[p[3]]).flat(),...obstaculos]
  for(let k=1;k<embudo.length;k++){
   const [a,b]=[embudo[k-1],embudo[k]],L=Math.hypot(b[0]-a[0],b[1]-a[1])
   for(let s=0;s<L;s+=.5){
    const q=[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L]
    if(Math.floor((q[1]+243)/256)!==j)continue
    assert.ok(!solidos.some(r=>dentro(q,r)),'Paso bloqueado en el Embudo '+q.map(v=>v.toFixed(1)))
   }
  }
  const carasPorNivel=[]
  for(const n of [0,1,2]){
   let caras=0,porPaso=0,maxPorPaso=0,maximo=0,minimo=0
   const validar=v=>assert.ok(v.every(Number.isFinite),v.join(','))
   const lote={
    face(material,p,color,uv){
     assert.match(material,/^(cement|solid|clay|atlasChorro)$/)
     assert.match(color,/^#[a-f0-9]{6}$/)
     assert.ok(p.length===3||p.length===4)
     assert.equal(uv.length,p.length*2)
     validar(uv)
     if(material==='atlasChorro')assert.ok(uv.every(v=>v>=-1e-6&&v<=1+1e-6),'UV fuera del atlas')
     for(const v of p){
      validar(v)
      // Nada flota: ninguna cara queda a más de 14 m sobre el terreno.
      maximo=Math.max(maximo,v[1]);minimo=Math.min(minimo,v[1])
      if(n===2)for(const [s,x,z,r,h,m,nombre] of puntos){
       if(s===sector&&material===m&&Math.hypot(v[0]-x,v[2]-z)<r&&v[1]>=h)vistos.add(nombre)
      }
     }
     caras++
    },
    rod(material,color,a,b,r){validar(a);validar(b);assert.ok(r>0)}
   }
   for(const _ of dibujar(lote,{id:sector},n,d,altura,T)){
    maxPorPaso=Math.max(maxPorPaso,caras-porPaso)
    porPaso=caras
   }
   assert.ok(minimo>-1.5,sector+' nivel '+n+' cara enterrada a '+minimo.toFixed(1))
   assert.ok(maximo<14,sector+' nivel '+n+' cara a '+maximo.toFixed(1)+' m del suelo')
   assert.ok(caras>200&&maxPorPaso<3000,sector+' nivel '+n+' caras '+caras+' paso '+maxPorPaso)
   carasPorNivel.push(caras)
  }
  assert.ok(carasPorNivel[2]>carasPorNivel[1]&&carasPorNivel[1]>carasPorNivel[0],sector+' '+carasPorNivel)
  totales[sector]=carasPorNivel
 }
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null)],[])
 for(const [,,,,,,nombre] of puntos)assert.ok(vistos.has(nombre),'Falta '+nombre)
 console.log(JSON.stringify({predios:Object.values(reemplazosChorro).flat().length,hitos:vistos.size,carasPorNivel:totales}))
}finally{
 globalThis.fetch=fetchReal
}
