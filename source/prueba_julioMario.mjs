import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {
 arboladoOnce,celdasJulioMario,dibujar,murosInstitucionales,
 huellasJulioMario,pisoJulioMario,puntoAccesoJulioMario,sustituye
} from '../dist/julioMario.js'

const {T,cargar,construirSector,limpiar}=await preparar()
const principal='-20_-28'
let turnos=0,maxTurno=0
const detalle={}
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 const sedes=await cargar('sedes')
 for(const id of celdasJulioMario){
  const [i,j]=id.split('_').map(Number)
  const [bytes]=await Promise.all([
   readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)),
   cargarPagina(i*256,j*256-115),sedes.prepararSede(id)
  ])
  assert.equal(sedes.conjuntoDe(id).filter(g=>g.mod.celdasJulioMario).length,1,id)
  const datos=abrir(JSON.parse(gunzipSync(bytes)),id),huellas=structuredClone(datos[1])
  if(id===principal){
   const [, , , contorno]=huellas.find(([pid])=>sustituye(pid,id))
   assert.equal(huellasJulioMario(2210067985,contorno)[0].length,contorno.length)
   assert.deepEqual(sedes.murosSector(id,()=>{})(2210067985,contorno),huellasJulioMario(2210067985,contorno))
  }
  assert.equal(huellas.filter(([pid])=>sustituye(pid,id)).length,id===principal?1:0,id)
  arboladoOnce(id,datos)
  const arboles=structuredClone(datos[3])
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],arboles,id+' inventario idempotente')
  const niveles=[]
  for(const n of [0,1,2]){
   let cantidad=0,pasos=0
   const materiales=new Set(),colores=new Set()
   const verificar=(m,c,q)=>{
    assert.ok(q.every(([x,y,z])=>[x,y,z].every(Number.isFinite)&&Math.abs(i*256-x)<285&&Math.abs(j*256-115-z)<285),id)
    materiales.add(m)
    colores.add(c)
    cantidad++
   }
   const b={
    face(m,q,c,uv){
     assert.ok(q.length===3||q.length===4)
     assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite))
     verificar(m,c,q)
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([w,h,d].every(x=>x>0)&&Number.isFinite(a))
     verificar(m,c,[[x,y,z]])
    },
    rod(m,c,a,b,r,s,N){
     assert.ok(r>0&&s>0&&N>=3&&Math.hypot(...a.map((x,i)=>x-b[i]))>1e-5)
     verificar(m,c,[a,b])
    }
   }
   for(const _ of dibujar(b,{id,i,j},n,datos,altura,T))pasos++
   assert.ok(pasos>=2&&cantidad>0,id+' construcción incremental')
   assert.ok(materiales.has('paving'),id+' sendero')
   if(id===principal){
    for(const m of ['cement','pavers'])assert.ok(materiales.has(m),m)
    for(const c of ['#9d7967','#dbd6c8','#49616b'])assert.ok(colores.has(c),c)
   }
   assert.deepEqual(datos[1],huellas,id+' huellas catastrales intactas')
   niveles.push(cantidad)
  }
  assert.ok(niveles[0]<=niveles[1]&&niveles[1]<=niveles[2],id)
  if(id===principal)assert.ok(niveles[0]<niveles[1]&&niveles[1]<niveles[2],id)
  detalle[id]=niveles
  const g=await construirSector(id,2,ms=>{turnos++;maxTurno=Math.max(ms,maxTurno)})
  assert.ok(g.children.length)
  for(const {geometry,material} of g.children){
   assert.ok(material.isMaterial&&geometry.index.count%3===0,id)
   assert.ok(Number.isFinite(geometry.boundingSphere.radius),id)
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id)
   geometry.dispose()
  }
 }
 const obstaculos=[]
 murosInstitucionales(principal,(...q)=>obstaculos.push(q))
 function choca(u,v){
  const [x,z]=puntoAccesoJulioMario(u,v)
  return obstaculos.some(([a,b,w,h,giro])=>{
   const dx=x-a,dz=z-b,c=Math.cos(giro),s=Math.sin(giro)
   return Math.abs(dx*c+dz*s)<w/2&&Math.abs(dz*c-dx*s)<h/2
  })
 }
 for(const [u,v] of [[-9.4,6.3],[7.7,5.4],[-4.04,-.2],[4.04,-.2],[0,-3.27],[-8,20]])assert.ok(choca(u,v),[u,v])
 for(const u of [0,19,-19]){
  let previo=0
  for(let v=56;v>=10;v-=.17){
   assert.ok(!choca(u,v),'paso libre '+u+','+v)
   const p=puntoAccesoJulioMario(u,v),y=pisoJulioMario(...p,previo)
   assert.equal(sedes.pisoJulioMario(...p,previo),y)
   assert.ok(Math.abs(y-previo)<.18,[u,v,y,previo])
   previo=y
  }
  assert.equal(previo,1.24)
 }
 for(let v=13.4;v>=-3.05;v-=.2){
  assert.ok(!choca(0,v),'puente sin barrera transversal')
  assert.equal(pisoJulioMario(...puntoAccesoJulioMario(0,v),1.24),1.24)
 }
 assert.equal(pisoJulioMario(...puntoAccesoJulioMario(0,9),0),0,'evita saltar a plaza elevada')
 assert.equal(pisoJulioMario(...puntoAccesoJulioMario(0,68),0),0,'no se eleva el exterior')
 console.log({celdas:celdasJulioMario.length,detalle,colisiones:obstaculos.length,turnos,maxTurnoMs:+maxTurno.toFixed(2)})
}finally{await limpiar()}
