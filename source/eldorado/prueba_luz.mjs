// Comprueba el horneado contra la geometría de hoy:  node source/eldorado/prueba_luz.mjs
// Falla si hay luz negra o inválida; avisa cuántas mallas quedaron con la fórmula
// de respaldo (si no son cero, falta correr hornear_luz.mjs).
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../../dist/three.module.min.js'
const red=globalThis.fetch
globalThis.fetch=async u=>u.protocol==='file:'?new Response(await readFile(u)):red(u)
const L=await import('../../dist/elDoradoLuz.js'),{construir}=await import('../../dist/elDoradoInterior.js')
const {crearRotulos}=await import('../../dist/elDoradoRotulos.js'),{bandasEquipaje}=await import('../../dist/elDoradoPiezas.js')
const {F1,F2,F3}=await import('../../dist/elDoradoPlano.js')
const armar=()=>{
 const g=new T.Group(),lista=L.materialesInterior(T,{}),R=crearRotulos(T);R.bandas=bandasEquipaje
 let mayor=0,t=performance.now();const t0=t,turnos=[]
 for(const _ of construir(T,g,lista,R)){const n=performance.now();turnos.push(n-t);t=n}
 turnos.sort((a,b)=>b-a);return {g,lista,ms:t-t0,turnos}
}
const revisar=(g,texto)=>{
 let negros=0,total=0
 for(const o of g.children){
  const m=o.userData.clave?.split(/[·|]/)[0];if(m!=='muro'&&m!=='cielo')continue
  const l=o.geometry.attributes.luz.array;for(let k=0;k<l.length;k+=4){total++;if(l[k]+l[k+1]+l[k+2]+l[k+3]<14)negros++}
 }
 assert.ok(negros<total*.03,`${texto}: ${negros} vértices negros de ${total}`);return {negros,total}
}
// 1. Sin horneado: la fórmula sola debe alumbrar todo.
globalThis.fetch=()=>new Promise(()=>{})
const a=armar();console.log('fórmula',revisar(a.g,'fórmula'),'ms',a.ms.toFixed(0),'turnos más largos',a.turnos.slice(0,4).map(t=>t.toFixed(1)).join(' '))
console.log(' la descarga se pide una sola vez por módulo; la segunda parte usa otra copia')
// 2. Con horneado.
globalThis.fetch=async u=>u.protocol==='file:'?new Response(await readFile(u)):red(u)
const M=await import('../../dist/elDoradoLuz.js?dos');assert.ok(await M.cargarHorneado(),'no abre elDoradoLuz.bin')
const h=M.horneado();let si=0;const no=[],p0=performance.now()
for(const o of a.g.children){
 const c=o.userData.clave,m=c?.split(/[·|]/)[0];if(m!=='muro'&&m!=='cielo')continue
 const g=o.geometry,b=new Uint8Array(g.attributes.position.count).fill(64),l={horneado:{si:0,no:[]}}
 for(const _ of M.alumbrar(l,{g,clave:c,b}));si+=l.horneado.si;no.push(...l.horneado.no)
}
console.log('horneado',revisar(a.g,'horneado'),`mallas al día ${si}, con respaldo ${no.length}`,'ms',(performance.now()-p0).toFixed(0));assert.deepEqual(no,[],'geometría pendiente de volver a hornear')
for(const [u,y,v] of [[120,F2+1,-58],[60,F1+1,-38],[-40,F3+1,60],[-7,F1+1,20],[-30,F2+1,10],[20,F2+1,-60],[5,F2+1,-30]])for(const n of [[0,0,1],[1,0,0],[0,1,0],[0,0,0]]){
 const e=M.luz(u,y,v,...n);assert.ok(e.every(Number.isFinite)&&e[1]+e[3]>.05&&e[1]<1.6,`sonda ${[u,y,v]} ${n}: ${e}`)
}
for(const p of [[120,F2+1,-58],[60,F1+1,-38],[-7,F1+1,20]])console.log(' sonda',p.join(' '),M.luz(...p,0,0,1).map(e=>e.toFixed(3)).join(' '),'| fórmula',M.luzAnalitica(...p,0,0,1).map(e=>e.toFixed(3)).join(' '))
