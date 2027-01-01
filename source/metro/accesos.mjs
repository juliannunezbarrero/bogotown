// Entradas de los edificios de acceso de la Línea 1: de source/metro/accesos/estacionNN.json a dist/metroAccesos.js.
// Los JSON se leyeron de las fichas oficiales de cada estación (Empresa Metro de Bogotá, «Más información sobre esta estación»,
// https://www.metrodebogota.gov.co/linea-1/estaciones): edificios, pisos, zonas y las flechas de entrada del primer piso.
// Una estación sin JSON queda sin ficha y el juego usa las puertas por defecto.
//   node source/metro/accesos.mjs
import {readFile,writeFile} from 'node:fs/promises'

const CARAS=new Set(['calle','via','extremo_gibraltar','extremo_72','lado_N','lado_S','lado_E','lado_O'])
const LADOS=new Set(['N','S','E','O'])
const TIPOS=new Set(['acceso_sin_pago','paga_metro','paga_tm','tecnica','comercial','banos','cicloparqueadero'])
const r2=x=>Math.round(Math.max(0,Math.min(1,+x))*100)/100
const salida=[]
let con=0
for(let n=1;n<=16;n++){
 let d
 try{d=JSON.parse(await readFile(new URL(`accesos/estacion${String(n).padStart(2,'0')}.json`,import.meta.url),'utf8'))}
 catch{salida.push({pasarelas:[],edificios:[]});continue}
 con++
 const pasarelas=(d.pasarelas??[]).filter(q=>q.une?.length===2).map(q=>({une:q.une,pos:r2(q.pos),tipo:q.tipo??'paga_metro',ancho:Math.max(3,Math.min(6,+q.ancho_m||5)),tm:!!q.baja_a_tm}))
 salida.push({pasarelas,edificios:d.edificios.map(b=>{
  const p1=b.pisos.find(p=>p.nivel===1)
  const entradas=(p1?.entradas??[]).filter(x=>CARAS.has(x.cara)).map(x=>[x.cara,Math.round(Math.max(0,Math.min(1,+x.pos||.5))*100)/100])
  return {id:b.id,mezz:b.tipo==='mezzanine',lado:LADOS.has(b.lado)?b.lado:null,extremo:b.extremo??'centro',
   entradas,sotano:b.pisos.some(p=>p.nivel===0),pisos:b.pisos.length,
   // Zonas de cada piso (0 sótano … 3 andén): [tipo, desde, hasta, franja].
   zonas:Object.fromEntries(b.pisos.map(p=>[p.nivel,(p.zonas??[]).filter(z=>TIPOS.has(z.tipo)&&z.hasta>z.desde).map(z=>[z.tipo,r2(z.desde),r2(z.hasta),z.franja??'todo'])]))}
 })})
}
const texto=`// Generado por source/metro/accesos.mjs. No editar a mano.
// Por estación (0 Gibraltar … 15 Calle 72), los edificios de acceso de su ficha oficial: mezzanine o lateral, costado por rumbo
// (N, S, E, O), punta (centro, hacia Gibraltar, hacia Calle 72), entradas del primer piso [cara, posición 0 Gibraltar … 1 Calle 72]
// y zonas por piso [tipo, desde, hasta, franja]; y las pasarelas del segundo piso entre edificios (une, posición en el andén 0 … 1,
// tipo, ancho, si baja a TransMilenio).
export const accesosMetro=${JSON.stringify(salida)}
`
await writeFile(new URL('../../dist/metroAccesos.js',import.meta.url),texto)
console.log('metroAccesos.js: '+con+' de 16 estaciones con ficha')
