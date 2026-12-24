// node source/prueba_zonas.mjs
// Comprobar el cableado de las seis zonas en el generador del juego. Las
// pruebas por hito ejercitan la geometría, aquí también importamos por celda.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const grupos={
 elDorado:['-44_9','-39_10','-38_10','-38_11','-37_10','-35_10','-34_10','-39_11'],
 uniandes:['9_31','9_32','10_31','10_32','10_33','11_32'],
 salitre:['-14_23','-13_21','-13_22','-17_21','-18_21','-18_18'],
 javeriana:['5_20','5_21','5_22','6_21','6_22'],
 simonBolivar:['-10_15','-12_14','-11_14','-13_15','-13_17','-12_16'],
 campin:['-3_17','-4_16']
}
const {cargar,construirSector,limpiar}=await preparar(false)
try{
 const {prepararSede,conjuntoDe}=await cargar('sedes')
 await prepararSede('1_1')
 assert.equal(conjuntoDe('1_1'),undefined)
 const tiempos=[],cpu=[]
 const medir=(ms,_,uso)=>{tiempos.push(ms);if(uso!==undefined)cpu.push(uso)}
 medir.cpu=true
 for(const [nombre,ids] of Object.entries(grupos)){
  let vertices=0
  for(const id of ids){
   await prepararSede(id)
   const mod=await cargar(nombre)
   assert(conjuntoDe(id)?.some(g=>g.mod===mod&&g.dibujo==='dibujar'),id+' '+nombre)
   const g=await construirSector(id,2,medir)
   assert(g.children.length>0,id)
   for(const o of g.children){
    const m=o.geometry
    assert(o.material?.isMaterial&&Number.isFinite(m.boundingSphere.radius),id)
    assert(m.attributes.position.array.every(Number.isFinite),id)
    vertices+=m.attributes.position.count
    m.dispose()
   }
  }
  console.log(nombre,ids.length,vertices)
 }
 const percentil=serie=>serie.sort((a,b)=>a-b)[Math.floor(serie.length*.99)]?.toFixed(3)
 console.log({sectores:Object.values(grupos).flat().length,turnos:tiempos.length,p99Ms:percentil(tiempos),p99CpuMs:percentil(cpu)})
}finally{await limpiar()}
