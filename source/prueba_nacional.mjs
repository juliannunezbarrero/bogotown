// node source/prueba_nacional.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {
 celdasNacional,dibujar,huellasNacional,murosInstitucionales,reemplazosNacional,sustituye
} from '../dist/nacional.js'

const dist=new URL('../dist/',import.meta.url)
const leer=r=>readFile(new URL(r,dist))
const fetchReal=globalThis.fetch
globalThis.fetch=async r=>new Response(await leer(r))
const materiales=new Set(['solid','glass','pavers','paving'])
const predios=new Set()
const pruebas=[
 ['-3_22','Auditorio',-818,5575,37,16,'solid'],
 ['-3_22','Plaza Che',-855,5633,35,.10,'solid'],
 ['-3_24','Cubierta abierta 26',-824,5980,29,3.5,'solid'],
 ['-2_22','Pabellones de la Calle 45',-538,5548,32,5.3,'solid'],
 ['-5_26','Arco',-1249,6604,20,21,'solid'],
 ['-5_26','Banderas',-1282,6567,24,7.9,'solid'],
 ['-6_26','Hilton',-1288,6657,62,44,'glass'],
 ['-6_27','Ágora',-1575,6731,67,43,'glass'],
 ['-7_26','Hoteles de Quinta Paredes',-1725,6540,65,12,'glass']
]
const resumen={}
const comprobarPunto=p=>assert.ok(p.length===3&&p.every(Number.isFinite),String(p))
try {
 for(const id of celdasNacional){
  const data=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
  const ids=new Set(data[1].map(p=>p[0]))
  const reemplazos=reemplazosNacional[id]
  const nPredios=new Set(reemplazos)
  assert.equal(reemplazos.length,nPredios.size,id)
  for(const p of reemplazos){
   assert.ok(ids.has(p),id+' carece de '+p)
   assert.ok(!predios.has(p),p+' se repite')
   predios.add(p)
  }
  for(const p of data[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
  const [ix,iz]=id.split('_').map(Number)
  for(const x of [ix*256-150,ix*256,ix*256+150])
   for(const z of [iz*256-220,iz*256,iz*256+180])await cargarPagina(x,z)
  const niveles=[]
  for(const n of [0,1,2]){
   for(const p of ids)assert.equal(sustituye(p,id,n),nPredios.has(p))
   let caras=0,pendiente=0,pico=0,rods=0
   const vistas=new Set()
   const registrar=(m,p)=>{
    comprobarPunto(p)
    for(const [celda,nombre,x,z,r,h,mat] of pruebas)if(celda===id&&mat===m&&
     Math.hypot(x-p[0],z-p[2])<r&&p[1]>h)vistas.add(nombre)
    assert.ok(p[1]>-15&&p[1]<67,id+' cota '+p)
   }
   const b={
    face(m,p,c,uv){
     assert.ok(materiales.has(m),m)
     assert.ok(/^#[0-9a-f]{6}$/.test(c),c)
     assert.ok(p.length===3||p.length===4,id)
     if(uv)assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite),id+' UV')
     for(const a of p)registrar(m,a)
     caras++
    },
    rod(m,c,a,q,r){
     assert.ok(r>0&&Number.isFinite(r)&&materiales.has(m)&&/^#[0-9a-f]{6}$/.test(c))
     registrar(m,a);registrar(m,q)
     assert.ok(a.some((a,i)=>a!==q[i]),'poste degenerado')
     rods++
    }
   }
   for(const paso of dibujar(b,{id},n,data,altura,T)){
    pico=Math.max(pico,caras-pendiente)
    pendiente=caras
   }
   assert.ok(caras>0&&pico<1000,id+' nivel '+n+' caras por etapa '+pico)
   if(n===2)for(const [celda,nombre] of pruebas)if(celda===id)assert.ok(vistas.has(nombre),nombre)
   niveles.push([caras,rods,pico])
  }
  assert.ok(niveles[1][0]>=niveles[0][0]&&niveles[2][0]>=niveles[1][0],id+' LOD')
  resumen[id]=niveles
 }
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null)],[])
 assert.equal(huellasNacional(0),undefined)
 const dentro=([x,z],p)=>{
  let interior=false
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [x1,z1]=p[i],[x2,z2]=p[j]
   if((z1>z)!==(z2>z)&&x<(x2-x1)*(z-z1)/(z2-z1)+x1)interior=!interior
  }
  return interior
 }
 const recinto=huellasNacional(2216400434)
 assert.equal(recinto.length,7)
 assert.ok(recinto.some(p=>dentro([-1384,6614],p)),'interior Pabellón 3')
 assert.ok(recinto.some(p=>dentro([-1280,6641],p)),'interior Hilton')
 assert.ok(recinto.every(p=>!dentro([-1323,6603],p)),'eje de feria libre')
 const entrada=huellasNacional(2217498161)
 assert.equal(entrada.length,13)
 assert.ok(entrada.every(p=>!dentro([-820,5980],p)),'paso Calle 26 libre')
 assert.ok(entrada.some(p=>dentro([-841,5985],p)),'caseta cerrada')
 const rects=[]
 for(const id of celdasNacional)murosInstitucionales(id,(...params)=>rects.push(params))
 assert.equal(rects.length,8)
 assert.ok(rects.every(row=>row.every(Number.isFinite)&&row[2]>0&&row[3]>0))
 console.log(JSON.stringify({predios:predios.size,referencias:pruebas.length,colsArcoYNQS:rects.length,resumen},null,1))
}finally{globalThis.fetch=fetchReal}
