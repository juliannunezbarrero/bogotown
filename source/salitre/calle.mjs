// Cercanía de cada fachada de los conjuntos de Salitre a la calle desde donde se ve.
//
//   node source/salitre/calle.mjs        escribe dist/salitreCalle.js
//
// Por cada cara, en el orden en que la dibuja su módulo, un dígito: la distancia a la calzada o al andén más cercano
// que la tiene a la vista, en pasos de 8 m (0 a 8), o 9 si no se ve desde ninguna calle. Tapan los demás edificios
// y el propio. Con eso los módulos dejan el detalle fino donde se camina. Se vuelve a correr si cambian los predios,
// las vías o el contorno que usa un módulo.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),ALCANCE=90,PASO=8
globalThis.fetch=async p=>new Response(readFileSync(RAIZ+'dist/'+p))
const salida=RAIZ+'dist/salitreCalle.js'
if(!existsSync(salida))writeFileSync(salida,'export const caras={}\n')
const modulos=await Promise.all(['salitreBConjuntos','salitreD','salitreE'].map(m=>import('file://'+RAIZ+'dist/'+m+'.js')))
const m10=r=>r.map(([x,z])=>[x/10,z/10]),predios=new Map(),puntos=[]
for(let i=-24;i<=-12;i++)for(let j=15;j<=25;j++){
 const f=`${RAIZ}dist/ciudad/urbana/${i}_${j}.bin`;if(!existsSync(f))continue
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 // Un predio con varias construcciones entra partido, como lo dibuja su módulo.
 for(const e of d[1])for(const q of modulos[0].cuerposDe([e[0],e[1],e[2],m10(e[3])]))predios.set(q[0],{id:q[0],pisos:q[1],r:q[3]})
 for(const v of d[0]){
  if(Math.abs(v[6]||0)>=1)continue
  // Eje de la vía y los dos andenes, cada cuatro metros.
  const l=m10(v[3]),w=v[0]/100+2
  for(let k=1;k<l.length;k++){
   const [a,b]=[l[k-1],l[k]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue
   const u=(b[0]-a[0])/L,z=(b[1]-a[1])/L,n=Math.max(1,Math.ceil(L/4))
   for(let q=0;q<=n;q++)for(const e of [-w,0,w])puntos.push([a[0]+u*L*q/n-z*e,a[1]+z*L*q/n+u*e])
  }
 }
}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
for(const p of predios.values())p.caja=[0,1].flatMap(k=>[Math.min(...p.r.map(q=>q[k])),Math.max(...p.r.map(q=>q[k]))])
// Un corredor bajo un edificio no cuenta como calle.
const calle=puntos.filter(q=>![...predios.values()].some(({caja:[a,b,c,d],r})=>q[0]>a&&q[0]<b&&q[1]>c&&q[1]<d&&dentro(q,r)))
const lado=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const cruza=(p,q,r)=>r.some((a,i)=>{const b=r[(i+1)%r.length];return lado(p,q,a)*lado(p,q,b)<0&&lado(a,b,p)*lado(a,b,q)<0})
const caras={}
let total=0;const cuenta=Array(10).fill(0)
for(const p of predios.values()){
 const lista=modulos.map(m=>m.carasDe(p.id,p.r,p.pisos)).find(Boolean);if(!lista)continue
 const [x0,x1,z0,z1]=p.caja,G=ALCANCE,cerca=calle.filter(q=>q[0]>x0-G&&q[0]<x1+G&&q[1]>z0-G&&q[1]<z1+G)
 const vecinos=[...predios.values()].filter(({caja:[a,b,c,d],pisos})=>pisos>=Math.min(4,p.pisos)&&b>x0-G&&a<x1+G&&d>z0-G&&c<z1+G)
 caras[p.id]=lista.map(([a,b])=>{
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L;let mejor=Infinity
  for(const t of [.1,.5,.9]){
   const o=[a[0]+u*L*t-v*.15,a[1]+v*L*t+u*.15],[X,Z]=o
   if(vecinos.some(({r})=>dentro(o,r)))continue
   for(const q of cerca){
    const s=Math.hypot(q[0]-X,q[1]-Z),frente=(q[1]-Z)*u-(q[0]-X)*v
    if(s>=mejor||s>ALCANCE||frente<s*.12)continue
    if(!vecinos.some(({caja:[c,d,e,f],r})=>Math.max(X,q[0])>c&&Math.min(X,q[0])<d&&Math.max(Z,q[1])>e&&Math.min(Z,q[1])<f&&cruza(o,q,r)))mejor=s
   }
  }
  const g=mejor===Infinity?9:Math.min(8,Math.floor(mejor/PASO));total+=L;cuenta[g]+=L
  return g
 }).join('')
}
writeFileSync(salida,`// Generado por source/salitre/calle.mjs. No editar a mano.
// Por predio, un dígito por cara: a cuántos pasos de ${PASO} m queda la calle que la ve; 9, ninguna.
export const caras=${JSON.stringify(caras)}
`)
console.log(Object.keys(caras).length,'predios;',Math.round(total),'m de fachada; por distancia',cuenta.map(c=>Math.round(c/total*100)+'%').join(' '))
