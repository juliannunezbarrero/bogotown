// node source/casas/zonas.mjs            escribe dist/casasZonas.js y dist/casasFranjas.js
// node source/casas/zonas.mjs --revisar  no escribe; sale con 1 si quedaron viejos
//
// casasZonas.js: por qué celdas pasa cada módulo de comercio o de conjuntos, para que casasComercio.js lo traiga sólo ahí. Una celda
// entra si una calle del módulo pasa a menos de ALCANCE de ella: de sobra, porque fuera de sus calles los módulos no cambian nada.
// casasFranjas.js: las franjas de sardinel y las acometidas de cada receta, que arborizacion.js usa en los postes de toda la ciudad.
// Correrlo después de mover una calle comercial, de cambiar las celdas de una receta o de tocar sus `franjas` o `acometidas`.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../../dist/',import.meta.url),un=n=>import(new URL(n+'.js',dist)),revisar=process.argv.includes('--revisar')
const ALCANCE=70
const {celdasCasas}=await un('casasIndice'),celdas=[...celdasCasas].filter(([c])=>/^-?\d+_-?\d+$/.test(c))
const todas=new Set(celdas.map(([c])=>c)),orden=(a,b)=>{const [i,j]=a.split('_').map(Number),[k,l]=b.split('_').map(Number);return i-k||j-l}
// Las celdas que quedan a menos de ALCANCE de unas calles {clave: [[x,z],…][]} o [[x,z],…].
function porCalles(...ejes){
 const s=new Set()
 const linea=l=>{for(let i=0;i<l.length;i++){const [a,b]=l[max(0,i-1)],[c,d]=l[i],n=Math.ceil(Math.hypot(c-a,d-b)/20)||1;for(let k=0;k<=n;k++)punto(a+(c-a)*k/n,b+(d-b)*k/n)}}
 const {max,floor}=Math,punto=(x,z)=>{for(let i=floor((x-ALCANCE+128)/256);i<=floor((x+ALCANCE+128)/256);i++)for(let j=floor((z-ALCANCE+243)/256);j<=floor((z+ALCANCE+243)/256);j++)s.add(i+'_'+j)}
 const abrir=e=>{if(!Array.isArray(e))return Object.values(e).forEach(abrir);if(typeof e[0]?.[0]==='number')linea(e);else e.forEach(abrir)}
 ejes.forEach(abrir);return s
}
const calles={bosaComercio:'ejesComercio',casasSantafe:'ejesSantafe',bosaOrienteComercio:'ejesComercio',tunjuelitoComercio:'ejesComercio',tunjuelitoOccidenteComercio:'ejesComercio',norteComercio:'ejesComercio',
 portal80Comercio:'ejesComercio',calle80Comercio:'ejesComercio',subaCalles:'ejesSuba',subaOrienteComercio:'ejesComercio',sanCristobalComercio:'ejesComercio',campinComercio:'ejesComercio',candelariaBarrio:'ejesBarrio',
 martiresComercio:'ejesComercio',engativaComercio:'ejesComercio',usmeSurComercio:'ejesComercio'}
const zonas={};for(const [m,k] of Object.entries(calles)){const e=(await un(m))[k];if(!e)throw Error(m+' ya no exporta '+k);zonas[m]=porCalles(e)}
zonas.kennedyOccidenteComercio=porCalles((await un('kennedyOccidenteCalles')).ejes)
zonas.kennedyOrienteComercio=porCalles((await un('kennedyOrienteCalles')).ejes)
zonas.cedritosComercio=porCalles((await un('cedritosComercioDatos')).ejes)
{const K=await un('kennedyCalles');zonas.kennedyCalles=new Set([...K.celdasCalles,...porCalles(Object.values(K.calles).map(c=>c[0]))])}
// Va por la celda donde cae cada casa, y las del borde vienen con la cuadra vecina.
zonas.tunjuelitoOccidenteLadera=new Set([(await un('tunjuelitoOccidenteLaderaDatos')).celdasLadera].flat().flatMap(c=>c.split(' ')).flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}))
zonas.fontibonCalles=new Set([(await un('fontibonCallesDatos')).celdasCalles].flat().flatMap(c=>c.split(' ')))
// Ciudad Bolívar y Rafael Uribe Uribe dicen ellos mismos qué celdas tocan.
{const {recetaBolivar}=await un('bolivarComercio'),{recetaUribe}=await un('rafaelUribeCasas'),B={},L={familia:'-ladera'}
 zonas.bolivarComercio=new Set(celdas.filter(([c])=>recetaBolivar(c,B)!==B||recetaBolivar(c,L)!==L).map(([c])=>c))
 zonas.rafaelUribeCasas=new Set(celdas.filter(([c])=>recetaUribe(c,B)!==B).map(([c])=>c))}
zonas.ciudadTunalFachadas=new Set((await un('ciudadTunalConjuntos')).celdas)
// Los conjuntos del oriente de Suba van por predio.
{const {conjuntoDe}=await un('subaOrienteVivienda');zonas.subaOrienteVivienda=new Set(celdas.filter(([c])=>{
 const f=['urbana/','','norte/'].map(k=>new URL('ciudad/'+k+c+'.bin',dist)).find(f=>existsSync(f));return f&&JSON.parse(gunzipSync(readFileSync(f)))[1].some(p=>conjuntoDe(p[0]))}).map(([c])=>c))}
const escribir=[]
const lineas=Object.entries(zonas).map(([m,s])=>' '+m+":'"+[...s].filter(c=>todas.has(c)).sort(orden).join(' ')+"'")
escribir.push(['casasZonas.js',"// Lo escribe source/casas/zonas.mjs: celdas por donde pasa cada módulo que casasComercio.js le suma a las casas de un barrio.\nexport const zonas={\n"+lineas.join(',\n')+'\n}\n'])
// ---------- Franjas y acometidas ----------

const {prepararReceta,barrioDe}=await un('casasComercio'),deReceta=new Map()
console.warn=(...a)=>{throw Error(a.join(' '))}
for(const [c,[,k]] of celdas){
 await prepararReceta(c);const {franjas=null,acometidas=false}=barrioDe(c)??{},t=JSON.stringify([franjas,!!acometidas])
 if((deReceta.get(k)??t)!==t)throw Error('La receta '+k+' cambia de franjas entre celdas: '+c);deReceta.set(k,t)
}
const grupos=new Map();for(const [k,t] of [...deReceta].sort(([a],[b])=>a<b?-1:1)){const [f]=JSON.parse(t);if(f){const q=JSON.stringify([f.parte,f.juegos]);grupos.set(q,[...grupos.get(q)??[],k])}}
const con=[...deReceta].filter(([,t])=>JSON.parse(t)[1]).map(([k])=>k).sort()
escribir.push(['casasFranjas.js',`// Lo escribe source/casas/zonas.mjs con lo que dicen las recetas (casasBarrios.js y casasComercio.js). Los postes de toda la ciudad
// (arborizacion.js) sólo necesitan esto de ellas: así las recetas no abren con el juego.
import {celdasCasas} from './casasIndice.js'
const {floor,sin}=Math
export const ruido=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const recetaEn=(x,z)=>celdasCasas.get(floor((x+128)/256)+'_'+floor((z+243)/256))?.[1]
// [parte de las cuadras que las llevan, juegos de colores, recetas]
const franjas=new Map()
for(const [parte,juegos,recetas] of [
${[...grupos].map(([q,l])=>' ['+q.slice(1,-1).replaceAll('"',"'")+",'"+l.join(' ')+"']").join(',\n')}
])for(const k of recetas.split(' '))franjas.set(k,{parte,juegos})
// Franjas de sardinel y de poste: las pinta la cuadra entera, con el mismo juego de colores.
export function franjasEn(x,z){
 const f=franjas.get(recetaEn(x,z));if(!f)return null
 const i=floor(x/62),j=floor(z/62)
 return ruido(i+.13,j+.57)<f.parte?f.juegos[floor(ruido(j+.91,i+.29)*f.juegos.length)]:null
}
// Barrios donde del poste salen las acometidas en abanico hasta las casas.
const acometidas=new Set('${con.join(' ')}'.split(' '))
export const conAcometidas=(x,z)=>acometidas.has(recetaEn(x,z))
`])
const viejos=escribir.filter(([n,t])=>!existsSync(new URL(n,dist))||readFileSync(new URL(n,dist),'utf8')!==t).map(([n])=>n)
if(revisar){if(viejos.length){console.error('Quedó viejo: '+viejos.join(', ')+'. Corre node source/casas/zonas.mjs');process.exit(1)}console.log('Zonas de casas al día.')}
else{for(const [n,t] of escribir)writeFileSync(new URL(n,dist),t);console.log('Zonas de casas:',Object.entries(zonas).map(([m,s])=>m+' '+s.size).join(', '))}
