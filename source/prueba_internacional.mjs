// node source/prueba_internacional.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,reemplazosInternacional,sustituye} from '../dist/internacional.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const materiales=new Set(['glass','cement','brick','paving','pavers','clay','solid','steel'])
// Posición, altura visible mínima, material e identidad de las siluetas.
const referencias={
 '5_28':[[1280,6989,170,'glass','Torre Davivienda'],[1347,7160,50,'glass','Corficolombiana'],[1341,7043,90,'solid','Banco de Occidente'],[1293,7118,70,'solid','Bulevar Tequendama']],
 '6_27':[[1583,6860,6,'solid','Museo Nacional']],
 '6_28':[[1598,7097,.015,'pavers','Calle 27']],
 '6_29':[[1622,7403,160,'glass','Colpatria']],
 '7_28':[[1731,7086,8,'solid','Santamaría']], // Las Torres del Parque: prueba_salmona.mjs
 '7_29':[[1717,7222,14,'solid','Planetario'],[1758,7423,10,'solid','MAMBO']],
 '7_30':[[1860,7460,10,'solid','Biblioteca Nacional']]
}

try{
 for(const [id,ids] of Object.entries(reemplazosInternacional)){
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana':'norte'
  const d=JSON.parse(gunzipSync(await archivo('ciudad/'+carpeta+'/'+id+'.bin')))
  for(const [predio,,,planta] of d[1]){
   assert.equal(sustituye(predio,id,0),ids.includes(predio))
   assert.ok(!sustituye(predio,'0_0',2))
   for(const p of planta){p[0]/=10;p[1]/=10}
  }
  for(const predio of ids)assert.ok(d[1].some(p=>p[0]===predio),'Predio ausente '+id+'/'+predio)
  for(const [x,z] of d[1].flatMap(p=>p[3]))await cargarPagina(x,z)
  const instantanea=JSON.stringify(d[1])
  const recuentos=[]
  for(const nivel of [0,1,2]){
   const detectados=new Set()
   let caras=0,yields=0,parrillas=0
   for(const _ of dibujar({face(m,p,c,uv){
    assert.ok(materiales.has(m),m)
    assert.match(c,/^#[0-9a-f]{6}$/)
    assert.ok(p.length===3||p.length===4)
    assert.ok(!uv||uv.length===p.length*2&&uv.every(Number.isFinite))
    if(m==='glass'&&uv?.[0]>8000){
     assert.equal(id,'5_28')
     const u=uv.filter((_,i)=>!(i%2)),v=uv.filter((_,i)=>i%2)
     assert.ok(u.every(x=>x>=9216&&x<10240),'UV fuera del estilo Davivienda')
     assert.ok(Math.max(...v)-Math.min(...v)>45,'Faltan pisos')
     parrillas++
    }
    for(const v of p){
     assert.ok(v.every(Number.isFinite))
     for(const [x,z,h,mat,nombre] of referencias[id]){
      if(m!==mat||v[1]<h)continue
      const alcance=nombre==='Calle 27'?13:nombre==='Santamaría'?44:nombre==='Torre Davivienda'?30:63
      if(Math.hypot(v[0]-x,v[2]-z)<alcance)detectados.add(nombre)
     }
    }
    caras++
   }},{id},nivel,d,altura,T))yields++
   if(id==='5_28')assert.equal(parrillas,2,'Fachadas largas de Davivienda')
   for(const [,,,,nombre] of referencias[id])assert.ok(detectados.has(nombre),id+' / '+nombre+' / nivel '+nivel)
   assert.ok(caras<15000&&yields>0,id+' nivel '+nivel+' caras '+caras)
   recuentos.push(caras)
  }
  assert.equal(JSON.stringify(d[1]),instantanea,'Cambió el índice físico '+id)
  assert.ok(recuentos[0]<=recuentos[2],id+' no reduce detalle a distancia')
  console.log(id,carpeta,ids.length+' predios',recuentos.join(' / ')+' caras')
 }
 // Rótulos: con canvas se dibujan desde el atlas tipográfico, sin
 // letras de cuadrícula. Atrio no se sustituye desde este módulo.
 assert.ok(!reemplazosInternacional['5_28'].some(p=>[2220111371,2220111370,2220111372,2220111373].includes(p)))
 const textos=[]
 const contexto={font:'',fillStyle:'',strokeStyle:'',lineWidth:1,lineJoin:'',textBaseline:'',textAlign:'',
  measureText:t=>({width:t.length*50}),fillText:t=>textos.push(t),save(){},restore(){},translate(){},scale(){},rotate(){},
  beginPath(){},arc(){},lineTo(){},stroke(){}}
 globalThis.document={createElement:()=>({getContext:()=>contexto,width:0,height:0})}
 const mats={}
 const vistos=new Map(),cci={plazoleta:0,bajoLosa:0}
 for(const id of ['5_28','6_27','6_29','7_28']){
  const [i,j]=id.split('_').map(Number)
  const d=JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  let n=0
  for(const _ of dibujar({face(m,p,c,uv){
   if(m!=='rotulosInternacional')return assert.ok(materiales.has(m),m)
   assert.ok(uv.every(v=>v>=0&&v<=1))
   n++
   // Letrero del CCI: en la cara del podio hacia la plazoleta de la Calle 28,
   // no en la cara de la Cra 13A, que queda bajo la losa de cierreCCI.js.
   if(id==='5_28'){
    const cx=p.reduce((s,v)=>s+v[0],0)/p.length,cz=p.reduce((s,v)=>s+v[2],0)/p.length
    if(cx>1286&&cx<1293&&cz>6940&&cz<6972)cci.plazoleta++
    if(cx>1303&&cx<1313&&cz>6964&&cz<7004)cci.bajoLosa++
   }
  }},{id},2,d,altura,T,mats));
  vistos.set(id,n)
 }
 delete globalThis.document
 for(const t of ['DAVIVIENDA','Banco de Occidente','corfi','colombiana','MUSEO NACIONAL','SANTAMARÍA','TEQUENDAMA','COLPATRIA'])
  assert.ok(textos.includes(t),'Falta el rótulo '+t)
 for(const [id,n] of vistos)assert.ok(n>0,'Sin rótulos en '+id)
 assert.ok(mats.rotulosInternacional?.map,'Atlas de rótulos')
 assert.ok(textos.includes('CCI')&&textos.includes('Centro de Comercio Internacional'),'Falta el letrero del CCI')
 assert.equal(cci.plazoleta,2,'letrero del CCI hacia la plazoleta de la Calle 28')
 assert.equal(cci.bajoLosa,0,'letrero del CCI bajo la losa de la Cra 13A')
 console.log('rótulos',[...vistos].map(([id,n])=>id+':'+n).join(' '))
}finally{globalThis.fetch=fetchReal}
