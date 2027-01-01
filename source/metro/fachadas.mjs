// Fachadas de los edificios de acceso de la Línea 1: de source/metro/fachadas/estacionNN.json a dist/metroFachadas.js.
// Los JSON se leyeron de los renders oficiales de cada estación (video «Imágenes de las fachadas de las 16 estaciones del Metro
// de Bogotá»): franjas por altura, paleta, lamas, mural y logo. Aquí se normalizan las alturas (0 en la calle, 1 en la cubierta)
// para que las franjas se repartan en la altura que tenga el edificio en el juego.
//   node source/metro/fachadas.mjs
import {readFile,writeFile} from 'node:fs/promises'

const MATERIALES=new Set(['planta_baja','vidrio','panel','marco','louver'])
const r3=x=>Math.round(x*1000)/1000
const lado=t=>/derech|esquina/i.test(t)?'derecha':/izquierd/i.test(t)?'izquierda':'centro'
const salida=[]
for(let n=1;n<=16;n++){
 const d=JSON.parse(await readFile(new URL(`fachadas/estacion${String(n).padStart(2,'0')}.json`,import.meta.url),'utf8'))
 const alto=Math.max(...d.franjas.map(f=>f.hasta_m))
 const franjas=d.franjas.filter(f=>f.hasta_m>f.desde_m).map(f=>{
  if(!MATERIALES.has(f.material))throw Error(`estación ${n}: material ${f.material}`)
  return [r3(f.desde_m/alto),r3(f.hasta_m/alto),f.material]
 })
 const p=d.paleta,m=d.mural??{},lg=d.logo??{}
 const ancho=m.hay?Math.min(.6,Math.max(.12,m.ancho_frac||0)):0
 salida.push({
  paleta:[p.louver,p.louver_oscuro,p.panel,p.vidrio,p.marco,p.planta_baja,p.senal].map(c=>c.toLowerCase()),
  franjas,
  lamas:[d.louver.orientacion==='horizontal'?1:0,r3(Math.max(.25,d.louver.paso_m)),r3(Math.min(d.louver.paso_m*.8,Math.max(.08,d.louver.ancho_m)))],
  mural:m.hay?[lado(m.posicion??''),r3(ancho),r3(Math.min(.7,Math.max(.2,m.alto_frac||.3)))]:null,
  logo:[lado(lg.posicion??''),r3(lg.altura_m>4?Math.min(.9,lg.altura_m/alto):.82)],
  techo:d.techo
 })
}
const texto=`// Generado por source/metro/fachadas.mjs. No editar a mano.
// Por estación (0 Gibraltar … 15 Calle 72): paleta [lama, lama oscura, panel, vidrio, marco, planta baja, señal], franjas
// [desde, hasta, material] en fracción de la altura de la fachada, lamas [horizontal, paso m, ancho m], mural [lado, ancho, alto]
// y logo [lado, altura] en fracciones, y el tipo de cubierta.
export const fachadasMetro=${JSON.stringify(salida)}
`
await writeFile(new URL('../../dist/metroFachadas.js',import.meta.url),texto)
console.log('metroFachadas.js: '+salida.length+' estaciones')
