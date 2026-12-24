// Ejecución en Node 24 desde la raíz del proyecto. Los tiempos se expresan en ms.
import {preparar} from "./prueba_carga.mjs"
const {construirSector,limpiar}=await preparar()
const celdas='5_34 6_34 7_33 7_34 8_33 9_33 9_32 10_32 10_31 11_31'.split(' ')
try{
 for(let i=0;i<4;i++){
  const medidas=[]
  for(const id of celdas){
   function medir(ms,n,cpu){medidas.push({id,ms,cpu})}
   medir.cpu=true
   const grupo=await construirSector(id,2,medir)
   for(const o of grupo.children)o.geometry.dispose()
  }
  const datos={}
  for(const modo of ['cpu','ms']){
   const t=medidas.map(d=>d[modo]).sort((a,b)=>a-b)
   datos[modo]=[t.length,t[Math.floor(.99*t.length)],t.at(-1)]
  }
  console.log(JSON.stringify(datos))
 }
}finally{await limpiar()}
