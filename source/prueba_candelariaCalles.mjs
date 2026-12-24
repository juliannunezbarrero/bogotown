// node source/prueba_candelariaCalles.mjs
import {canchas} from '../dist/canchasDatos.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'

const {T,mats,cargar,construirSector,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const {sectorUrbano}=await cargar('urbana')
 const {sectoresNorte}=await cargar('extensionNorte')
 const {altura,cargarPagina}=await cargar('relieve')
 const m=await cargar('candelariaCalles')
 const leer=async id=>{
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  const ruta=sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''
  return abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+ruta+id+'.bin',import.meta.url)))),id)
 }
 // Fuera de las celdas del frente no hay enganche ni dibujo.
 assert.equal(m.pisoCentro(2,5,T,mats,[]),null)
 assert.equal(m.zonaCentro(500,1100),null)
 assert.equal(m.zonaCentro(2200,8900),'nucleo')
 assert.equal(m.zonaCentro(2018,8482),'eje')
 assert.equal(m.zonaCentro(2380,8650),null,'Chorro y Embudo son de otro frente')
 assert.equal(m.tipoCalzada('Calle 12C',2200,.02),'piedra')
 assert.equal(m.tipoCalzada('Calle 9',2100,.09),'canto')
 assert.equal(m.tipoCalzada('Calle 10',2000,.05),'arcilla')
 for(const id of ['8_35','9_36','8_33']){
  const d=await leer(id),copia=structuredClone(d)
  const vias=d[0].filter(v=>Math.abs(v[6]||0)<2)
  const piso=m.pisoCentro(...id.split('_').map(Number),T,mats,vias)
  assert.ok(piso,id+' enganche')
  // Ningún sardinel queda a la vez en ciudad.js y en el módulo.
  const quedan=piso.bordes(d[4])
  for(const r of quedan)for(let k=1;k<r.length;k++)
   assert.equal(m.zonaCentro((r[k-1][0]+r[k][0])/2,(r[k-1][1]+r[k][1])/2),null,id+' sardinel repetido')
  const conteo=[]
  for(const n of [0,1,2]){
   const caras=[]
   const b={face(mat,p,c,uv){caras.push({mat,p});assert.ok(p.flat().every(Number.isFinite)&&(!uv||uv.every(Number.isFinite)),id+' coordenadas')},box(){},rod(){}}
   let pausas=0
   for(const _ of m.dibujar(b,{id},n,d,altura,T,mats))pausas++
   assert.ok(pausas>0,id+' cede tiempo')
   // Las caras horizontales del piso miran hacia arriba.
   for(const {mat,p} of caras){
    if(mat==='solid'||p.length<3)continue
    const [A,B,C]=p,n=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])
    assert.ok(n>=-1e-6,id+' normal de '+mat)
   }
   conteo.push(caras.length)
  }
  assert.ok(conteo[0]<=conteo[1]&&conteo[1]<=conteo[2],id+' niveles escalonados '+conteo)
  assert.deepEqual(d,copia,id+' conserva red, predios y zonas')
  const arboles=d[3].length
  m.arboladoOnce(id,d)
  assert.ok(d[3].length<=arboles)
 }
 assert.ok(mats.piedraCentro?.isMaterial&&mats.piedraCentro.userData.normalesSuelo,'material único')
 // Integración real: sin asfalto en las calles internas del núcleo.
 const g=await construirSector('8_35',2)
 assert.ok(g.children.some(o=>o.material===mats.piedraCentro),'piedra en la celda')
 // El único asfalto es el de su cancha de barrio (canchasDatos.js).
 const [[cx,cz,,largo,ancho]]=canchas['8_35']
 for(const o of g.children)if(o.material===mats.road){const p=o.geometry.attributes.position;for(let k=0;k<p.count;k++)assert.ok(Math.hypot(p.getX(k)-cx,p.getZ(k)-cz)<Math.hypot(largo,ancho)/2+1,'sin asfalto en 8_35 fuera de la cancha')}
 for(const o of g.children)o.geometry.dispose()
 console.log('candelariaCalles: ok')
}finally{await limpiar()}
