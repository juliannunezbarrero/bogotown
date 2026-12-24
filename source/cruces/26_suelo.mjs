// Suelo de la plaza de la Carrera 27, encima de la 26 (Calle 34 con Calle 25), y del talud del retorno. Repetible.
//
//   node source/cruces/26_suelo.mjs
//
// Con la 26 ya hundida, la losa quedó a la vista. En la ortofoto de 2025 son dos cosas: al occidente la cubierta del
// deprimido, una explanada de concreto a la vista, que es el piso que ya pone el juego; al sur, una plazoleta de
// paneles con franjas de ladrillo. Ésa venía como zona peatonal (8), que no pinta nada: pasa a adoquín (5).
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
// [celda, un punto adentro de la zona, piso]
const PISOS=[['0_26',[90,6605],null],['0_26',[93,6558],null],['1_26',[143,6580],null],['1_26',[140,6562],null]]
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if(b>z!==e>z&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Talud sur del retorno de TransMilenio. El juego pinta de pasto, celda por celda, el concreto muy inclinado y ahí
// quedaba un borde en dientes de sierra: una sola franja de pasto, recta, desde el muro del carril hasta el lote.
const TALUD=[[1166,7244.6],[1180,7247.6],[1200,7252.6],[1217,7258.7],[1236,7264],[1254,7269.6],[1264,7272.6],[1275,7273],[1284,7271.4],[1291,7267],[1285,7296.6],[1166,7267.4]].map(p=>p.map(v=>Math.round(v*10)))
let cambios=0
{
 const ruta=new URL('../../dist/ciudad/urbana/5_29.bin',import.meta.url),d=JSON.parse(gunzipSync(readFileSync(ruta))),nueva=JSON.stringify([1,TALUD,'talud'])
 if(!d[2].some(z=>JSON.stringify(z)===nueva)){d[2]=[...d[2].filter(z=>z[2]!=='talud'),JSON.parse(nueva)];writeFileSync(ruta,gzipSync(JSON.stringify(d),{level:9}));cambios++}
}
for(const id of new Set(PISOS.map(p=>p[0]))){
 const ruta=new URL(`../../dist/ciudad/urbana/${id}.bin`,import.meta.url),d=JSON.parse(gunzipSync(readFileSync(ruta)));let n=0
 for(const [,[x,z],piso] of PISOS.filter(p=>p[0]===id)){
  const k=d[2].findIndex(q=>(q[0]===8||q[0]===5)&&dentro(q[1],x*10,z*10))
  if(k<0)throw Error(`Sin zona en ${x},${z}`)
  const nueva=[5,d[2][k][1],...(piso?[piso]:[])]
  if(JSON.stringify(nueva)!==JSON.stringify(d[2][k])){d[2][k]=nueva;n++}
 }
 if(n)writeFileSync(ruta,gzipSync(JSON.stringify(d),{level:9}))
 cambios+=n
}
console.log({cambios})
