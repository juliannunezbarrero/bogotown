// node source/prueba_segunda.mjs
// Generación integrada con los datos del juego y los tres niveles de detalle.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {preparar} from './prueba_carga.mjs'
const grupos={
 nieves:['7_26','7_27','7_28','7_30','7_31','7_32','8_30','9_30','9_31','9_32'],
 unicentro:['-1_-12','0_-12','-1_-11','0_-11','1_-11','-1_-10','0_-10','0_-9','1_-10','2_-10','3_-11','4_-11','5_-11'],
 suba:['-25_-18','-24_-18','-25_-17','-30_-18','-16_-18','-24_-19','-23_-19','-22_-16','-23_-16','-15_-16','-15_-15','-14_-9'],
 boyaca:['-17_-7','-17_-6','-16_-7'],
 septimaPeatonal:['6_30','7_30','7_31','7_32','7_33','7_34','7_35'],
 museoTM:['6_27','6_28'],
 jardinBotanico:['-15_13','-15_14','-16_13','-16_14','-17_13','-17_14','-18_13','-18_14'],
 parquesSalitre:['-11_12','-11_13','-12_11','-12_12','-12_13','-12_14','-13_11','-13_12','-13_13','-6_13','-6_14','-6_15','-7_13','-7_14','-7_15','-7_16','-8_15','-8_16'],
 teusaquillo:['0_22','0_23','1_22','1_23','1_24','2_23','2_24','3_25','3_26','5_23','5_24','6_23','6_24','7_23','7_24'],
 distritoCAN:['-10_20','-10_21','-11_20','-11_21','-9_21','-18_20','-17_20','-17_21','-11_22']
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
 const {prepararSede,conjuntoDe,dibujarConjuntos}=await cargar('sedes')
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
