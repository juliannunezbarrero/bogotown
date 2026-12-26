// node source/prueba_septimaPeatonal.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {
 bordesSeptima,celdasSeptimaPeatonal,ciclorutaOriginal,dibujar,murosInstitucionales
} from '../dist/septimaPeatonal.js'

const {T,mats,cargar,construirSector,limpiar}=await preparar(),{Batch}=await cargar('render')
const cantidad=[],colores=new Map(),pasos=[],colisiones=[]
const forma=(a,b,[x,z])=>(b[0]-a[0])*(z-a[2])-(b[2]-a[2])*(x-a[0])
const cubre=({p},q)=>p.every((a,i)=>forma(a,p[(i+1)%p.length],q)<=.00001)
let ejes=0,ejesConservados=0
try{
 const {abrir}=await cargar('ciudad')
 const {sectorUrbano}=await cargar('urbana')
 const {conjuntoDe}=await cargar('sedes')
 for(const id of celdasSeptimaPeatonal){
  const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
  const ruta=sectorUrbano(i,j)?'urbana/':''
  const archivo=new URL('../dist/ciudad/'+ruta+id+'.bin',import.meta.url)
  const d=abrir(JSON.parse(gunzipSync(await readFile(archivo))),id)
  const copia=structuredClone([...d.entries()].map(([k,v])=>k?v:[...v])) // sin las funciones que las zonas de cruces cuelgan de la lista de vías
  for(const [tipo,r] of d[2]){
   if(tipo!==7)continue
   if(ciclorutaOriginal(r)){
    assert.ok(r.every(([x,z])=>x>=1668&&x<=1802&&z>=7488.5&&z<=8905.3),id+' eje propio')
    ejes++
   }else ejesConservados++
  }
  const obstaculos=[]
  murosInstitucionales(id,(...rect)=>obstaculos.push(rect))
  for(const [x,z,largo,ancho,angulo] of obstaculos){
   assert.ok([x,z,largo,ancho,angulo].every(Number.isFinite))
   assert.ok(x>=x0&&x<x0+256&&z>=z0&&z<z0+256)
   assert.ok((largo===.46&&ancho===.36)||(largo>=1.5&&largo<=2.06&&ancho<=.88))
   const pista=d[2].filter(([tipo,r])=>tipo===7&&ciclorutaOriginal(r))
   const distancias=pista.flatMap(([,r])=>r.slice(1).map(([X,Z],k)=>{
    const [a,b]=r[k],u=X-a,v=Z-b,n=u*u+v*v
    const s=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/n))
    return Math.hypot(x-a-s*u,z-b-s*v)
   }))
   assert.ok(Math.min(...distancias)>4.6,id+' paso lateral entre pista y mobiliario')
  }
  colisiones.push(...obstaculos)
  const conteo=[]
  for(const nivel of [0,1,2]){
   const caras=[],cajas=[],barras=[]
   const b={
    face(m,p,c,uv){caras.push({m,p,c});assert.ok(!uv||uv.every(Number.isFinite),id+' UV')},
    box(m,c,x,y,z,w,h,prof,a){cajas.push([x,y,z,w,h,prof,a]);assert.ok(w>0&&h>0&&prof>0)},
    rod(m,c,a,b,r,s,N){barras.push([...a,...b,r,s,N]);assert.ok(Math.hypot(...b.map((p,i)=>p-a[i]))>1e-6)}
   }
   let pausas=0
   for(const _ of dibujar(b,{id},nivel,d,(x,z)=>x*.024+z*.03,T))pausas++
   assert.ok(pausas>0,id+' cede tiempo al cargador')
   const posiciones=caras.flatMap(({p})=>p.flat()).concat(cajas.flat(),barras.flat())
   assert.ok(posiciones.every(Number.isFinite),id+' nivel '+nivel)
   const planos=caras.filter(({m})=>m==='adoquinSeptima'||m==='losaSeptima'||m==='paint')
   assert.ok(planos.every(({p})=>p.length===3&&p.every(([x,y,z])=>
    x>=x0-1e-7&&x<=x0+256+1e-7&&z>=z0-1e-7&&z<=z0+256+1e-7&&y>=.203&&y<=.226)
    &&forma(p[0],p[1],[p[2][0],p[2][2]])<0),id+' coordenadas, cotas y normales')
   if(nivel===2){
    assert.ok(planos.some(({m})=>m==='adoquinSeptima'),id+' adoquín')
    if(id!=='6_30')assert.ok(planos.some(({m})=>m==='losaSeptima'),id+' losas')
    colores.set(id,planos)
   }
   conteo.push(caras.length+cajas.length+barras.length)
  }
  assert.deepEqual([...d.entries()].map(([k,v])=>k?v:[...v]),copia,id+' conserva red, predios y zonas base')
  assert.ok(conteo[0]<=conteo[1]&&conteo[1]<=conteo[2],id+' niveles escalonados')
  cantidad.push(...conteo)
  const g=await construirSector(id,2,ms=>pasos.push(ms))
  assert.ok(conjuntoDe(id).some(({mod})=>mod.celdasSeptimaPeatonal?.includes(id)))
  assert.ok(g.children.some(({material})=>material.name==='Adoquín de la Séptima'),id+' integración real')
  for(const o of g.children){
   const {position,uv,normal}=o.geometry.attributes
   assert.ok(o.material?.isMaterial)
   // Los materiales lisos (Batch.sinUV) no leen uv: sin mapa que mover, la cuadra no lo guarda.
   if(!uv)assert.ok(!o.material.map&&!o.material.normalMap&&[...Batch.sinUV].some(m=>mats[m]===o.material),id+' sólo lo liso va sin uv')
   assert.ok([position,uv,normal].filter(a=>a!==uv||uv).every(({array})=>array.every(Number.isFinite)))
   assert.ok(Number.isFinite(o.geometry.boundingSphere.radius))
   if(o.material.userData.sueloSeptima){
    const t=o.material.map
    assert.equal(t.image.width,128)
    assert.equal(t.image.height,128)
    assert.ok(t.image.data.every((v,k)=>k%4===3?v===255:v>=130))
   }
   o.geometry.dispose()
  }
 }
 const calzada19=colores.get('7_32'),calle24=colores.get('7_30')
 assert.ok(calle24.some(f=>f.c==='#a2a26b'&&cubre(f,[1669.4,7492])),'cruce ciclista verde')
 assert.ok(calle24.some(f=>f.c==='#f0e9dc'),'cebra en calle 24')
 assert.ok(calzada19.some(f=>f.c==='#ae8e7a'&&cubre(f,[1770.4,8020])),'paso ciclista en avenida 19')
 assert.ok(!colores.get('7_31').some(f=>f.m==='adoquinSeptima'&&cubre(f,[1716.6,7712.5])),'calzada abierta en calle 22')
 for(const id of ['7_30','7_31','7_32','7_33','7_34']){
  const actual=colores.get(id),j=Number(id.split('_')[1]),z=(j+1)*256-243
  const proxima=colores.get('7_'+(j+1))
  const puntos=a=>a.filter(f=>f.m==='adoquinSeptima').flatMap(({p})=>p.filter(a=>Math.abs(a[2]-z)<1e-7).map(([x])=>x.toFixed(4))).sort()
  assert.deepEqual([...new Set(puntos(actual))],[...new Set(puntos(proxima))],id+' continuidad entre celdas')
 }
 assert.ok(ejes>=10, 'ejes propios: '+ejes)
 assert.ok(ejesConservados>=1)
 assert.equal(colisiones.length,17)
 const vendedores=colisiones.filter(r=>r[2]===.46)
 assert.equal(vendedores.length,6)
 for(const [x,z,,,r] of vendedores){
  const carritos=colisiones.filter(([X,Z,l])=>l===1.76&&Math.hypot(X-x,Z-z)<1)
  assert.equal(carritos.length,1)
  const [[X,Z]]=carritos
  assert.ok(Math.abs(Math.abs((x-X)*Math.sin(r)-(z-Z)*Math.cos(r))-.93)<1e-6)
 }
 const tramos=bordesSeptima([[[1760,8010],[1780,8010]],[[1700,7950],[1700,7990]]])
 assert.equal(tramos.length,3)
 assert.deepEqual(tramos[0][0],[1760,8010])
 assert.deepEqual(tramos[1][1],[1780,8010])
 assert.deepEqual(tramos[2],[[1700,7950],[1700,7990]])
 assert.ok(tramos[1][0][0]-tramos[0][1][0]>11.49)
 pasos.sort((a,b)=>a-b)
 console.log({sectores:celdasSeptimaPeatonal.length,niveles:cantidad.length,ejes,ejesConservados,
  obstaculos:colisiones.length,geometriaMaxima:Math.max(...cantidad),p99Ms:pasos[Math.floor(.99*pasos.length)]})
}finally{await limpiar()}
