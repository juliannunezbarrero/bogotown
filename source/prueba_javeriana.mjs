import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {preparar} from './prueba_carga.mjs'
import {dibujar,sustituye,murosInstitucionales} from '../dist/javeriana.js'

const obstaculos=[]
for(const id of ['5_20','5_21','5_22','6_21','6_22'])murosInstitucionales(id,(...q)=>obstaculos.push(q))
assert.equal(obstaculos.length,5)
assert.ok(obstaculos.some(([x,z,w,d])=>x===1245&&z===5366&&w===7.7&&d===.48))
assert.equal(obstaculos.filter(([,,w,d])=>w===2.15&&d===.52).length,4)
const dist=new URL('../dist/',import.meta.url)
const fetchOriginal=globalThis.fetch
const materiales=new Set(['solid','steel','glass','brick','cement','trunk','grass','paving','pavers','paint'])
const sectores={
 '5_20':['norte',[[1297,5125,10,'brick','Jesús Emilio Ramírez']]],
 '5_21':['norte',[[1247,5203,48,'steel','Ciencias'],[1337,5370,22,'glass','San Ignacio'],[1322,5323,2.8,'solid','Urgencias']]],
 '5_22':['urbana',[[1402,5487,65,'steel','Ingeniería'],[1275,5494,17,'brick','Jorge Hoyos'],[1309,5571,17,'brick','Ático'],[1398,5549,11,'glass','Artes']]],
 '6_21':['norte',[[1462,5296,14,'brick','Arboleda'],[1454,5337,16,'cement','Guillermo Castro']]],
 '6_22':['norte',[[1480,5441,.1,'grass','Cancha de fútbol'],[1571,5437,13,'solid','Cubierta deportiva'],[1471,5555,23,'glass','Fernando Barón']]]
}
globalThis.fetch=async p=>new Response(await readFile(new URL(p,dist)))
let reemplazos=0
try{
 for(const [id,[familia,hitos]] of Object.entries(sectores)){
  const [i,j]=id.split('_').map(Number)
  await Promise.all([-1,0,1].flatMap(dx=>[-1,0,1].map(dz=>cargarPagina((i+dx)*256,(j+dz)*256-115))))
  const datos=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+familia+'/'+id+'.bin',dist))))
  for(const fila of [...datos[0],...datos[1]])fila[3]=fila[3].map(([x,z])=>[x*.1,z*.1])
  for(const p of datos[3]){p[0]*=.1;p[1]*=.1}
  const lista=datos[1].filter(([clave])=>sustituye(clave,id,2))
  assert.ok(lista.length>=3,id)
  reemplazos+=lista.length
  assert.ok(lista.every(([clave])=>[0,1,2].every(n=>sustituye(clave,id,n))&&!sustituye(clave,'99_99',2)))
  const recuentos=[]
  for(const n of [0,1,2]){
   let caras=0,operaciones=0,mayor=0,etapas=0,asientos=0,juntas=0,rotulos=0
   const localizados=new Set()
   const ver=(m,c,centro)=>{
    if(c==='#85654d'&&m==='solid')asientos++
    if(c==='#283e58'&&m==='solid')rotulos++
    if(c==='#9b7a51'&&m==='cement')juntas++
    assert.ok(materiales.has(m),m)
    assert.match(c,/^#[0-9a-f]{6}$/)
    assert.ok(centro.every(Number.isFinite))
    assert.ok(centro[1]>altura(centro[0],centro[2])-14,centro+' bajo la ladera')
    for(const [x,z,h,material,nombre] of hitos)
     if(m===material&&Math.hypot(x-centro[0],z-centro[2])<24&&centro[1]>=altura(x,z)+h)localizados.add(nombre)
   }
   const b={
    face(m,p,c,uv){
     assert.ok(p.length===3||p.length===4)
     assert.ok(p.flat().every(Number.isFinite))
     if(uv)assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     for(const [x,y,z] of p)ver(m,c,[x,y+altura(x,z),z])
     caras++;operaciones++
    },
    box(m,c,x,y,z,w,h,d,a=0){
     if(id==='5_21'&&c==='#dedbd0'&&Math.abs(x-1245)<.01){
      // El muro identificador no debe quedar dentro de una huella existente.
      const dentro=(x,z,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
       const [a,b]=p[i],[c,d]=p[j]
       if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)r=!r
      }return r}
      const u=Math.cos(a),v=Math.sin(a)
      for(const t of [-.5,0,.5])for(const q of [-.5,.5]){
       const X=x+u*w*t-v*d*q,Z=z+v*w*t+u*d*q
       for(const [clave,,,planta] of datos[1])assert.ok(!dentro(X,Z,planta),'muro dentro del predio '+clave)
      }
     }
     if(c==='#85654d'){
      // La banca no debe ocupar el corredor de la escalera existente.
      const distancia=(ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));return Math.hypot(x-ax-t*dx,z-az-t*dz)}
      const recorridos=id==='5_21'?[[1248,5346.8,1257.2,5344.8,9.2],[1306,5372.9,1315,5371.1,8.6]]:[[1344.5,5507.6,1355.4,5505.1,6.2],[1369,5514,1380.6,5511.3,8],[1371.4,5554.8,1385.2,5551.1,7.1],[1364.5,5570,1374.9,5567.2,7.5]]
      for(const [ax,az,bx,bz,ancho] of recorridos)
       assert.ok(distancia(ax,az,bx,bz)>ancho/2+1.3,'banca fuera de escalera')
     }
     const puntos=[[x-w*.5,y-h*.5,z],[x+w*.5,y-h*.5,z],[x+w*.5,y+h*.5,z],[x-w*.5,y+h*.5,z]]
     this.face(m,puntos,c)
     assert.ok(Number.isFinite(a)&&[w,h,d].every(k=>Number.isFinite(k)&&k>0))
     operaciones++
    },
    rod(m,c,a,b,r,s=r,N=7){
     this.face(m,[a,b,[b[0]+r,b[1],b[2]]],c)
     assert.ok([r,s,N].every(k=>Number.isFinite(k)&&k>0))
     operaciones++
    }
   }
   for(const _ of dibujar(b,{id},n,datos,altura,T,{})){mayor=Math.max(mayor,operaciones);operaciones=0;etapas++}
   assert.ok(caras>70&&etapas>10&&mayor<460,[id,n,caras,etapas,mayor])
   if(id==='5_21'||id==='5_22')assert.equal(asientos>0,n===2,id+' asientos solo en detalle cercano')
   if(id==='5_22')assert.equal(juntas>0,n===2,'juntas de Hoyos solo en detalle cercano')
   if(id==='5_21')assert.equal(rotulos>0,n>0,'identidad visible en detalle medio y cercano')
   if(n===2)for(const [,,,,nombre] of hitos)assert.ok(localizados.has(nombre),id+' '+nombre)
   recuentos.push(caras)
  }
  assert.ok(recuentos[0]<recuentos[1]&&recuentos[1]<recuentos[2],id+' '+recuentos)
  console.log(id,lista.length,recuentos)
 }
 assert.ok(reemplazos>=50,reemplazos)
 assert.deepEqual([...dibujar(null,{id:'99_99'},2,null,null,null,null)],[])
 console.log(reemplazos+' predios con sustitución local en los cinco sectores')
}finally{globalThis.fetch=fetchOriginal}


// Usa Batch y asentarSector del juego. El color propio de esta franja
// identifica el césped PUJ dentro del lote consolidado de la ciudad.
const motor=await preparar()
try{
 const g=await motor.construirSector('6_22',2)
 const {altura:mdt}=await motor.cargar('relieve')
 const verde=new motor.T.Color('#71894f')
 let visitas=0,minimo=Infinity,maximo=-Infinity
 for(const malla of g.children){
  if(malla.material!==motor.mats.grass)continue
  const {position:p,color:c}=malla.geometry.attributes
  for(let i=0;i<p.count;i++){
   if(Math.abs(c.getX(i)-verde.r)+Math.abs(c.getY(i)-verde.g)+Math.abs(c.getZ(i)-verde.b)>.0001)continue
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(Math.hypot(x-1478.65,z-5441.85)>55)continue
   const h=mdt(x,z)
   assert.ok(Math.abs(y-h-.11)<.006,[x,y,z,h])
   minimo=Math.min(minimo,h)
   maximo=Math.max(maximo,h)
   visitas++
  }
 }
 assert.ok(visitas>200&&minimo>10&&maximo-minimo>.5,[visitas,minimo,maximo])
 const ciencias=await motor.construirSector('5_21',2)
 const celosia=new motor.T.Color('#4d4036')
 let puntoAlto=-Infinity
 for(const malla of ciencias.children){
  if(malla.material!==motor.mats.solid)continue
  const {position:p,color:c}=malla.geometry.attributes
  for(let i=0;i<p.count;i++){
   if(Math.abs(c.getX(i)-celosia.r)+Math.abs(c.getY(i)-celosia.g)+Math.abs(c.getZ(i)-celosia.b)>.0001)continue
   if(Math.hypot(p.getX(i)-1251,p.getZ(i)-5204)<32)puntoAlto=Math.max(puntoAlto,p.getY(i))
  }
 }
 const alturaTorre=puntoAlto-mdt(1251,5204)
 assert.ok(alturaTorre>59&&alturaTorre<65,alturaTorre)
 console.log(visitas+' vértices de cancha asentados sobre MDT con desnivel '+(maximo-minimo).toFixed(2)+' m, celosía de Ciencias a '+alturaTorre.toFixed(2)+' m del terreno')
}finally{await motor.limpiar()}
