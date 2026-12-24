// node source/prueba_recorridos.mjs
// Generación integrada con los datos del juego y los tres niveles de detalle.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {preparar} from './prueba_carga.mjs'
const grupos={
 candelaria:['6_35','6_36','7_35','7_36','7_37','8_35','8_36','9_34','9_35'],
 chorro:['9_34','9_35'],
 oro:['7_33','8_33','9_32','9_33','10_32','11_31','12_31'],
 internacional:['6_27','6_28','6_29','7_28','7_29','7_30'],
 monumento:['7_35','7_36'],
 chapinero:['1_13','2_13','2_15','3_15','4_11','2_10'],
 tunal:['-10_55','-10_56','-10_57','-10_58','-10_66','-11_56','-11_57','-11_58','-12_58','-12_59','-12_60','-12_61','-12_62','-12_63','-12_64','-12_65','-12_66','-12_67','-13_66','-13_67','-13_68','-13_69','-14_69','-14_70','-15_70','-16_70','-9_56','-9_57'],
 nacional:['-2_22','-3_22','-3_23','-3_24','-5_26','-6_26','-6_27','-7_26','-7_27']
}
// Rehacer suelo y árboles de cada cuadra a tres niveles era casi todo el costo. Se arma
// completa la primera cuadra nueva de cada grupo; en las demás se dibuja sólo la zona, a los
// tres niveles. `probar.mjs --todo` las arma todas.
const aFondo=!!process.env.PROBAR_A_FONDO
// La suma de valores finitos de 32 bits no se desborda; un NaN o un infinito la contagia.
const finitos=a=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i];return Number.isFinite(s)}
const {T,mats,cargar,construirSector,limpiar}=await preparar(false)
try{
 const {abrir}=await cargar('ciudad'),{Batch}=await cargar('render'),{altura,cargarPagina}=await cargar('relieve')
 async function abrirCuadra(id){
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana/':Math.max(Math.abs(i),Math.abs(j))>11?'norte/':''
  await cargarPagina(i*256,j*256-115)
  return abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+carpeta+id+'.bin',import.meta.url)))),id)
 }
 function dibujarZona(id,n,d){
  const [i,j]=id.split('_').map(Number),g=new T.Group(),b=new Batch(g,false)
  b.alCompletar=()=>{}
  for(const _ of dibujarConjuntos(b,{id,i,j,n},n,d,altura,T,mats)){}
  b.finish()
  for(const o of g.children)o.geometry.computeBoundingSphere()
  return g
 }
 const {prepararSede,conjuntoDe,dibujarConjuntos,murosSector}=await cargar('sedes')
 await prepararSede('1_1')
 assert.equal(conjuntoDe('1_1'),undefined)
 const tiempos=[],cpu=[],sectores=new Set()
 const medir=(ms,_,uso)=>{tiempos.push(ms);if(uso!==undefined)cpu.push(uso)}
 medir.cpu=aFondo
 let completas=0
 for(const [nombre,ids] of Object.entries(grupos)){
  let vertices=0,muestra=false
  for(const id of ids){
   await prepararSede(id)
   const mod=await cargar(nombre)
   assert(conjuntoDe(id)?.some(g=>g.mod===mod&&g.dibujo==='dibujar'),id+' '+nombre)
   if(id==='-3_24'||id==='-6_26'){
    const huella=murosSector(id,()=>{})
    assert(huella(id==='-3_24'?2217498161:2216400434).length>1,id)
    assert.equal(huella(-1),undefined)
   }
   if(sectores.has(id))continue
   sectores.add(id)
   const completa=aFondo||!muestra,d=completa?null:await abrirCuadra(id)
   if(completa){muestra=true;completas++}
   let dibujados=0
   for(const nivel of [0,1,2]){
    const g=completa?await construirSector(id,nivel,medir):dibujarZona(id,nivel,d)
    if(completa)assert(g.children.length>0,id)
    for(const o of g.children){
     const m=o.geometry
     assert(o.material?.isMaterial&&Number.isFinite(m.boundingSphere.radius),id)
     for(const [tipo,a] of Object.entries(m.attributes))
      assert(finitos(a.array),id+' nivel '+nivel+' '+tipo)
     dibujados+=m.attributes.position.count
     m.dispose()
    }
   }
   assert(dibujados>0,id+' '+nombre+' no dibuja nada')
   vertices+=dibujados
  }
  if(vertices)console.log(nombre,ids.length,vertices)
 }
 const percentil=serie=>serie.sort((a,b)=>a-b)[Math.floor(serie.length*.99)]?.toFixed(3)
 console.log({sectores:sectores.size,completas,niveles:3,turnos:tiempos.length,p99Ms:percentil(tiempos),p99CpuMs:percentil(cpu)})
}finally{await limpiar()}
