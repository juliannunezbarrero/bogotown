// Pasarelas del juego anteriores a los accesos de TransMilenio, para accesos.py.
//   node source/transmilenio/previas_accesos.mjs previas.json
// Se leen de sus módulos, sin pasar por pasarelasDatos.js, que ya las combina.
import {readFileSync,writeFileSync} from 'node:fs'
const D=new URL('../../dist/',import.meta.url)
const {pasarelaTitan}=await import(D+'titanVial.js'),{pasarelaCalle187}=await import(D+'portalVial.js')
const {pasarelasCalle26}=await import(D+'calle26Vial.js'),{ferrocarrilPorSector,pasarelasAdicionales}=await import(D+'crucesEspecialesDatos.js')
const t=readFileSync(new URL('pasarelasDatos.js',D),'utf8'),a=t.indexOf('const previas=[')+15,b=t.indexOf('\n,...pasarelasAdicionales')
const propias=JSON.parse('['+t.slice(a,b)+']')
writeFileSync(process.argv[2],JSON.stringify({pasarelas:[...propias,...pasarelasAdicionales,pasarelaTitan,pasarelaCalle187,...pasarelasCalle26],rieles:Object.values(ferrocarrilPorSector).flat()}))
