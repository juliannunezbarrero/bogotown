// Celdas y relieve de la punta occidental de la pista sur, que no estaban en el mapa.
//   node source/eldorado/celdas.mjs     (lee la lista fija celdas_nuevas.json)
// Cadena completa: git checkout de mdt/ y horizonte.bin → celdas.mjs → aplanar.py.
// Correr celdas.mjs después de aplanar.py deshace el alisado de las páginas -17 y -18.
// El relieve parte del horizonte de 48 m y se empalma con la página vecina del MDT.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const D=fileURLToPath(new URL('../../dist/',import.meta.url)),U=D+'ciudad/urbana/'
const leer=f=>{const b=readFileSync(f);return b[0]===31?gunzipSync(b):b}
function matriz(f,w,h,escala){
 const b=leer(f),d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),a=new Float64Array(d.length)
 for(let j=0;j<h;j++){let s=0;for(let i=0,k=j*w;i<w;i++,k++){s+=d[k];a[k]=s+(j?a[k-w]:0)}}
 return a.map(v=>v/escala)
}
const nuevas=JSON.parse(readFileSync(new URL('./celdas_nuevas.json',import.meta.url)))
const vacia=gzipSync(Buffer.from('[[],[],[],[],[],[]]'),{level:9})
for(const [i,j] of nuevas){const f=U+i+'_'+j+'.bin';if(!existsSync(f))writeFileSync(f,vacia)}
const fondo=matriz(U+'horizonte.bin',701,1056,2)
const lejana=(x,z)=>{
 const X=x/48+400,Z=z/48+432,i=X|0,j=Z|0,t=X-i,k=j*701+i,s=Z-j
 return (fondo[k]*(1-t)+fondo[k+1]*t)*(1-s)+(fondo[k+701]*(1-t)+fondo[k+702]*t)*s
}
// Media ponderada en 96 m para borrar los escalones de medio metro del horizonte.
const suave=(x,z)=>{let s=0,p=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const w=(3-Math.abs(a))*(3-Math.abs(b));s+=w*lejana(x+a*32,z+b*32);p+=w}return s/p}
const paginas=[[-17,2],[-17,3],[-17,4],[-18,3],[-18,4]]
for(const [u,v] of paginas){
 const vecina=matriz(U+'mdt/'+(u+1)+'_'+v+'.bin',103,103,40),q=new Int32Array(103*103)
 for(let j=0;j<103;j++){
  const z=(j-51+v*96)*8-115
  // Columna i de la vecina = columna i+96 de ésta.
  const borde=(3*8+0)/8,xB=(borde-51+(u+1)*96)*8,salto=vecina[j*103+borde]-suave(xB,z)
  for(let i=0;i<103;i++){
   const x=(i-51+u*96)*8,t=Math.min(1,Math.max(0,(xB-x)/620)),w=(1-t)*(1-t)*(1+2*t)
   const h=i>=96?vecina[j*103+i-96]:suave(x,z)+salto*w
   q[j*103+i]=Math.round(h*40)
  }
 }
 const d=new Int16Array(103*103)
 for(let j=0;j<103;j++)for(let i=0;i<103;i++){
  const k=j*103+i,f=(a,b)=>a<0||b<0?0:q[b*103+a]
  d[k]=f(i,j)-f(i-1,j)-f(i,j-1)+f(i-1,j-1)
 }
 writeFileSync(U+'mdt/'+u+'_'+v+'.bin',gzipSync(Buffer.from(d.buffer),{level:9}))
 const vals=[...q].map(v=>v/40);console.log('página',u,v,Math.min(...vals),Math.max(...vals))
}
const f=D+'urbana.js';let s=readFileSync(f,'utf8')
function incluir(nombre,lista){
 s=s.replace(new RegExp('const '+nombre+'=(\\{.*?\\})'),(_,t)=>{
  const o=JSON.parse(t)
  for(const [i,j] of lista){
   const r=o[i]??[],filas=new Set([j]);for(let k=0;k<r.length;k+=2)for(let a=r[k];a<=r[k+1];a++)filas.add(a)
   const l=[...filas].sort((a,b)=>a-b),n=[];for(const a of l)if(n.length&&n.at(-1)===a-1)n[n.length-1]=a;else n.push(a,a)
   o[i]=n
  }
  return 'const '+nombre+'='+JSON.stringify(o)
 })
}
incluir('ciudad',nuevas);incluir('terreno',paginas);writeFileSync(f,s)
console.log('celdas',nuevas.length)
