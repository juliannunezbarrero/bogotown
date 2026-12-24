// node source/prueba_hayuelosBarrio.mjs
// Entorno de Hayuelos: Jumbo con easy y Smart Fit, Portal de Modelia I y
// Bosques de Hayuelos. Tres niveles de detalle, sustitución única de cada
// predio, rótulos, lotes entre pausas, rejas fuera de las calzadas y
// registro en sedes.js.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {L,local,desplazamientoJumbo,galponesJumbo,huellasHayuelos,perfilLosa} from '../dist/hayuelos.js'
import {arboladoOnce,celdaBosques,celdaGalpones,celdaJumbo,celdaPortal,celdasBarrio,dibujar,nivelJumbo,hilerasPortal,murosInstitucionales,predioJumbo,predioPortal,prediosBosques,prediosPorto,sustituye} from '../dist/hayuelosBarrio.js'

globalThis.requestAnimationFrame=setImmediate
const {T,limpiar,cargar}=await preparar()
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
const abrirCrudo=async id=>JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
try{
 const {abrir}=await cargar('ciudad')
 const {Batch,mats}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 await Promise.all([cargarPagina(-7050,5470),cargarPagina(-6760,5260),cargarPagina(-7330,5080),cargarPagina(-6900,5150)])
 const vias=[]
 for(const id of ['-28_22','-27_22','-28_21','-26_21','-27_21','-26_20','-29_20','-29_21','-28_20']){
  for(const v of (await abrirCrudo(id))[0])vias.push([v[0]/100,v[2],v[3].map(([x,z])=>[x/10,z/10])])
 }
 const distanciaVia=(x,z)=>{
  let mejor=[Infinity]
  for(const [w,nombre,eje] of vias)for(let i=1;i<eje.length;i++){
   const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
   const d=Math.hypot(x-a-t*dx,z-b-t*dz)-w
   if(d<mejor[0])mejor=[d,nombre]
  }
  return mejor
 }
 const resultados={}
 let sustituidos=0
 for(const id of celdasBarrio){
  const datos=abrir(await abrirCrudo(id),id)
  const propios=datos[1].filter(([p])=>sustituye(p,id)).map(([p])=>p)
  sustituidos+=propios.length
  if(id===celdaJumbo)assert.deepEqual(propios,[predioJumbo])
  if(id===celdaGalpones)assert.deepEqual([...propios].sort(),[...galponesJumbo].sort())
  if(id===celdaPortal)assert.deepEqual(propios,[predioPortal])
  if(id===celdaBosques)assert.deepEqual([...propios].sort(),[...prediosBosques].sort())
  if(prediosPorto[id])assert.deepEqual([...propios].sort(),[...prediosPorto[id]].sort())
  const originales=structuredClone(datos[1])
  let anterior=0
  resultados[id]=[]
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo),registros=[]
   let entrePausas=0,maximo=0
   const verificar={
    face(m,p,c,uv){
     assert.ok(mats[m]||m==='marcaHayuelos','material '+m)
     assert.ok(p.flat().every(Number.isFinite)&&p.length>=3&&p.length<=4,'vértices '+JSON.stringify(p))
     assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     const [a,b,c0]=p.map(x=>new T.Vector3(...x))
     assert.ok(b.sub(a).cross(c0.sub(a)).lengthSq()>1e-12,'cara degenerada '+JSON.stringify(p))
     registros.push([m,c,p])
     entrePausas++;maximo=Math.max(maximo,entrePausas)
     batch.face(m==='marcaHayuelos'?'solid':m,p,c,uv)
    },
    box(){throw Error('caras con cota por vértice')},
    rod(){throw Error('sin barras')}
   }
   for(const _ of dibujar(verificar,{id},n,datos,altura,T,mats))entrePausas=0
   batch.finish()
   assert.ok(registros.length>anterior,id+' LOD '+n+' '+registros.length)
   assert.ok(registros.length<12000,id+' LOD '+n+' '+registros.length)
   assert.ok(maximo<=240,id+' primitivas entre pausas '+maximo)
   anterior=registros.length
   const rotulos=registros.filter(([m])=>m==='marcaHayuelos').length
   // Las caras quedan cerca de su predio y bajo 22 m sobre el terreno.
   for(const [,,p] of registros)for(const [x,y,z] of p){
    const [u,v]=local(x,z),h=y
    assert.ok(h<(prediosPorto[id]?28:22.5)&&h>-1,id+' altura relativa '+h)
    // Jumbo y los galpones ya trasladados a la huella de OSM.
    if(id===celdaJumbo)assert.ok(u>8&&u<154&&v>225&&v<402,'Jumbo fuera de su manzana '+[u,v])
    if(id===celdaGalpones)assert.ok(u>155&&u<172&&v>226&&v<345,'galpones fuera de su lugar '+[u,v])
    if(id===celdaPortal)assert.ok(u>214&&u<312&&v>-25&&v<85,'Portal fuera de su manzana '+[u,v])
    if(id===celdaBosques)assert.ok(u>-370&&u<-288&&v>-21&&v<74,'Bosques fuera de su manzana '+[u,v])
    if(prediosPorto[id])assert.ok(u>-30&&u<260&&v>530&&v<890,'Porto fuera de su manzana '+[u,v])
   }
   if(id===celdaJumbo){
    // Jumbo, easy y Smart Fit con letras vectoriales.
    assert.equal(rotulos,3)
    assert.ok(registros.some(([m])=>m==='brick')&&registros.some(([m])=>m==='glass'))
   }else assert.equal(rotulos,0)
   if(id===celdaPortal&&n){
    // Cuatro hileras de seis pisos con bahías granate y reja continua.
    const granate=registros.filter(([,c])=>c==='#6e2230').length
    assert.ok(granate>=40,'bahías '+granate)
    const barrotes=registros.filter(([m,c,p])=>m==='solid'&&c==='#1d1f20'&&p.length===4).length
    assert.ok(barrotes>(n===2?500:150),'barrotes '+barrotes)
   }
   resultados[id].push({caras:registros.length,maximo,mallas:grupo.children.length,rotulos})
  }
  assert.deepEqual(datos[1],originales)
 }
 assert.equal(sustituidos,8+27+2)
 assert.equal(sustituye(predioJumbo,'-27_22'),false)
 // Desfase catastro y OSM resuelto en la manzana de Jumbo: las esquinas de
 // OSM (way 42726016) tienen un vértice de la huella trasladada a menos de
 // 5 m, la colisión es la misma huella y ninguna cara de Jumbo pisa calzada.
 const casa=abrir(await abrirCrudo(celdaJumbo),celdaJumbo)[1].find(([p])=>p===predioJumbo)
 const movida=huellasHayuelos(predioJumbo,casa[3])[0].map(([x,z])=>local(x,z))
 const original=casa[3].map(([x,z])=>local(x,z))
 movida.forEach(([u,v],i)=>assert.ok(Math.abs(u-original[i][0]-desplazamientoJumbo[0])<.01&&Math.abs(v-original[i][1]-desplazamientoJumbo[1])<.01))
 const osm=[[23,396.6],[110.9,396.4],[114.7,396.3],[114.8,371.7],[151.7,371.6],[151.8,335.4],[130.6,335.4],[130.7,310.9],[152.5,310.9],[152.6,283],
  [136.9,283.1],[137,237.9],[109,238],[82.7,238],[82.7,232.6],[75.8,232.6],[75.8,227.6],[39.1,227.7],[39.1,237.9],[33,237.9],[27.6,238],[22.9,238],
  [22.7,285.8],[17.5,285.8],[12.9,285.8],[12.6,358.5],[17.3,358.5],[23.2,358.5]]
 const aBorde=(p,q)=>{
  let m=Infinity
  for(let i=0;i<q.length;i++){
   const a=q[i],b=q[(i+1)%q.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
   m=Math.min(m,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz))
  }
  return m
 }
 const errores=q=>osm.map(p=>aBorde(p,q)).sort((a,b)=>a-b)
 const antes=errores(original),despues=errores(movida)
 assert.ok(antes[antes.length>>1]>10,'el catastro original ya coincidía')
 assert.ok(despues[despues.length>>1]<1.5&&despues.at(-1)<6,'desfase residual '+despues[despues.length>>1]+' '+despues.at(-1))
 for(const [x,z] of movida.map(p=>L(...p)))assert.ok(distanciaVia(x,z)[0]>1,'Jumbo sobre una calzada')
 // El piso de Jumbo sube hasta la plaza alta junto a su cara oeste.
 assert.ok(nivelJumbo(altura)>=perfilLosa(altura).plaza(13.5)-.001)
 // Ningún árbol queda bajo la plataforma ni dentro de Jumbo.
 for(const id of [celdaJumbo,celdaGalpones]){
  const d=abrir(await abrirCrudo(id),id)
  arboladoOnce(id,d)
  for(const [x,z] of d[3]){const [u,v]=local(x,z);assert.ok(!(u>-58&&u<22&&v>222&&v<346),'árbol bajo la plataforma '+[u,v])}
 }
 // Las hileras de Portal de Modelia caben en su predio catastral.
 for(const [ua,va,vb] of hilerasPortal)assert.ok(ua>=215.6&&ua+12.6<=310&&va>=-23.5&&vb<=78)
 // La reja de Bosques tiene colisión y queda fuera de las calzadas.
 const figuras=[]
 murosInstitucionales(celdaBosques,(...r)=>figuras.push(r))
 assert.ok(figuras.length>=7)
 for(const [x,z,w,d,a] of figuras){
  assert.ok([x,z,w,d,a].every(Number.isFinite)&&w>0&&d>0)
  const [libre,nombre]=distanciaVia(x,z)
  assert.ok(libre>d/2+.4,'reja sobre '+nombre+' '+[x,z,libre])
 }
 for(const id of [celdaJumbo,celdaPortal]){
  const otras=[];murosInstitucionales(id,(...r)=>otras.push(r));assert.equal(otras.length,0)
 }
 // La portería de Portal de Modelia mira a la calle 21.
 const [x,z]=L(256,84),[d,nombre]=distanciaVia(x,z)
 assert.equal(nombre,'Calle 21');assert.ok(d<4,'portería lejos de la calle 21 '+d)
 // Registro en sedes.js.
 const {prepararSede,conjuntoDe}=await cargar('sedes')
 for(const id of celdasBarrio){
  await prepararSede(id)
  assert.ok(conjuntoDe(id).some(({mod})=>mod.predioPortal===predioPortal),'registro en sedes '+id)
 }
 console.log(JSON.stringify({...resultados,desfaseOSM:{antes:{mediana:+antes[antes.length>>1].toFixed(2),max:+antes.at(-1).toFixed(2)},despues:{mediana:+despues[despues.length>>1].toFixed(2),max:+despues.at(-1).toFixed(2)}}}))
}finally{await limpiar()}
