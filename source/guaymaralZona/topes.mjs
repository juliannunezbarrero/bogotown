// Tope de peso por celda, contra lo que había antes (pesos_antes.json), y ajuste de los árboles para cumplirlo.
//   PESOS=../guaymaralZona/pesos_antes.json node source/colegios/pesos.mjs comparar <celdas> | node source/guaymaralZona/topes.mjs [--ajustar]
// De cerca, +20 %; a media distancia y de lejos, +2 %. Una celda casi vacía (menos del 10 % construido) puede llegar al promedio que
// tenían sus vecinas construidas. Con --ajustar escribe topes.json ([árboles de campo.py, sólo de cerca, sin vallados ni cercas de lindero]) y hay que repetir
// campo.py y cerramientos.mjs. Sale con error si alguna celda se pasa.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const antes=JSON.parse(readFileSync(new URL('./pesos_antes.json',import.meta.url))),{campo}=await import('../../dist/guaymaralZonaCampo.js'),F=new URL('./topes.json',import.meta.url),t=existsSync(F)?JSON.parse(readFileSync(F)):{},ahora={}
for(const l of readFileSync(0,'utf8').split('\n')){const m=/^(\S+) (.*)/.exec(l);if(m)ahora[m[1]]=[...m[2].matchAll(/→ (\d+)/g)].map(q=>+q[1])}
// La del patio de carros y el Cementerio Judío se queda en +20 % aunque estaba casi vacía.
const SIEMPRE20=new Set(['-19_-41'])
const obra={},construido=id=>obra[id]??=(()=>{
 for(const c of ['urbana/','norte/','']){const f=new URL('../../dist/ciudad/'+c+id+'.bin',import.meta.url);if(!existsSync(f))continue
  return JSON.parse(gunzipSync(readFileSync(f)))[1].reduce((s,e)=>s+Math.abs(e[3].reduce((q,[x,z],i)=>{const [u,v]=e[3][(i+1)%e[3].length];return q+x*v-z*u},0))/200,0)/65536}
 return 0
})()
export function topes(id){
 const a=antes[id],[i,j]=id.split('_').map(Number),v=[-1,0,1].flatMap(p=>[-1,0,1].map(q=>(i+p)+'_'+(j+q))).filter(n=>n!==id&&antes[n]?.every(Number.isFinite)&&construido(n)>=.1),vacia=!SIEMPRE20.has(id)&&construido(id)<.1&&v.length>0
 return {vacia,tope:[1.2,1.02,1.02].map((f,k)=>Math.max(f*a[k],vacia?v.reduce((s,n)=>s+antes[n][k],0)/v.length:0))}
}
const pasan=[],alzadas=[]
for(const [id,q] of Object.entries(ahora)){
 const a=antes[id];if(!a?.every(Number.isFinite)||q.length<3)continue
 const {vacia,tope}=topes(id),mal=q.map((v,k)=>v>tope[k]+1)
 if(vacia&&q.some((v,k)=>v>a[k]*[1.2,1.02,1.02][k]))alzadas.push([id,...q.map((v,k)=>a[k]+' → '+v+(v>a[k]*[1.2,1.02,1.02][k]?' (tope '+Math.round(tope[k])+')':''))].join(' | '))
 if(!mal.some(Boolean))continue
 pasan.push(id+' '+q.map((v,k)=>a[k]+' → '+v+(mal[k]?' de '+Math.round(tope[k]):'')).join(' | '))
 const hay=(campo[id]?.a??[]).length/4,[n0,m0,v0]=t[id]??[null,0,0]
 t[id]=[mal[0]?Math.max(0,hay-Math.ceil((q[0]-tope[0])/66)-4):n0,mal[1]||mal[2]||m0?1:0,mal[0]&&!hay||mal[1]&&m0||v0?1:0]
}
if(process.argv.includes('--ajustar'))writeFileSync(F,JSON.stringify(t)+'\n')
if(process.argv.includes('--lista'))console.log('Casi vacías que suben hasta el promedio de sus vecinas:\n'+alzadas.join('\n'))
console.log(pasan.length?pasan.length+' pasan del tope:\n'+pasan.join('\n'):'Ninguna celda pasa de su tope; '+alzadas.length+' casi vacías suben hasta el promedio de sus vecinas');process.exitCode=pasan.length?1:0
