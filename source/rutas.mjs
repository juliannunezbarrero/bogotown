// Red de calles para trazar rutas en el mapa: node source/rutas.mjs → dist/ciudad/rutas.bin
// Sale de las mismas celdas que se manejan, con su sentido. Se cosen los cortes entre celdas y los cruces en T,
// y cada tramo entre dos cruces queda como una sola arista. dist/rutas.js la lee.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const D=fileURLToPath(new URL('../dist/',import.meta.url)),CELDA=/^-?\d+_-?\d+\.bin$/
const leer=f=>JSON.parse(gunzipSync(readFileSync(f))),{hypot,round,floor,min,max}=Math
// [clase, unico, puntos en metros, nivel]. Cada celda sale de una sola carpeta, como en ciudad.js.
const vias=[],vistas=new Set()
for(const dir of ['ciudad/urbana/','ciudad/norte/','ciudad/'])for(const f of readdirSync(D+dir).filter(f=>CELDA.test(f)).sort()){
 if(vistas.has(f))continue
 vistas.add(f)
 for(const [,clase,,r,unico,tunel,nivel] of leer(D+dir+f)[0])vias.push([clase,unico?1:0,r.map(([x,z])=>[x/10,z/10]),nivel??(tunel?-1:0)])
}
const troncal=readFileSync(D+'viasTroncal.js','utf8');for(const [,clase,,r] of JSON.parse(troncal.slice(troncal.indexOf('=[')+1).match(/^\[[\s\S]*?\n\]/)[0]))vias.push([clase,1,r,0])
for(const [,r] of JSON.parse(readFileSync(D+'vias.json','utf8')))vias.push([1,0,r,0])
// Nodos por décima de metro.
const xs=[],zs=[],ids=new Map()
const nodo=(x,z)=>{const k=round(x*10)+','+round(z*10);let i=ids.get(k);if(i===undefined){i=xs.length;ids.set(k,i);xs.push(round(x*10)/10);zs.push(round(z*10)/10)}return i}
let tramos=new Map()
const poner=(a,b,clase,unico,nivel)=>{
 if(a===b)return
 const k=a<b?a+'_'+b:b+'_'+a,t=tramos.get(k)
 // La misma calle pintada en dos celdas; si una dice doble sentido, se respeta.
 if(t){if(!unico||t.unico&&t.a!==a)t.unico=0;t.clase=max(t.clase,clase);return}
 tramos.set(k,{a,b,clase,unico,nivel})
}
for(const [clase,unico,r,nivel] of vias){const n=r.map(p=>nodo(...p));for(let i=1;i<n.length;i++)poner(n[i-1],n[i],clase,unico,nivel)}
const grados=()=>{const g=new Uint16Array(xs.length);for(const t of tramos.values()){g[t.a]++;g[t.b]++}return g}
// Puntas sueltas: se pegan a la calle que tienen al lado, partiéndola si hace falta.
for(const alcance of [.6,2,4.5]){
 const g=grados(),rejilla=new Map(),L=20,propio=new Map()
 for(const t of tramos.values()){
  const X=[xs[t.a],xs[t.b]],Z=[zs[t.a],zs[t.b]]
  for(let i=floor((min(...X)-5)/L);i<=floor((max(...X)+5)/L);i++)for(let j=floor((min(...Z)-5)/L);j<=floor((max(...Z)+5)/L);j++){const k=i*4096+j;let l=rejilla.get(k);if(!l)rejilla.set(k,l=[]);l.push(t)}
  if(g[t.a]===1)propio.set(t.a,t);if(g[t.b]===1)propio.set(t.b,t)
 }
 const cortes=new Map(),pegues=[]
 for(const [n,mio] of propio){
  const x=xs[n],z=zs[n];let mejor=alcance,en=null
  for(const t of rejilla.get(floor(x/L)*4096+floor(z/L))||[]){
   if(t===mio||t.a===n||t.b===n)continue
   const ax=xs[t.a],az=zs[t.a],dx=xs[t.b]-ax,dz=zs[t.b]-az,u=min(1,max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz))),d=hypot(ax+dx*u-x,az+dz*u-z)
   if(d<mejor){mejor=d;en=[t,u,hypot(dx,dz)]}
  }
  if(!en)continue
  const [t,u,l]=en
  if(u*l<.8)pegues.push([n,t.a]);else if((1-u)*l<.8)pegues.push([n,t.b])
  else{if(!cortes.has(t))cortes.set(t,[]);cortes.get(t).push([u,n])}
 }
 const padre=new Map(),raiz=n=>{while(padre.has(n))n=padre.get(n);return n}
 for(const [a,b] of pegues){const x=raiz(a),y=raiz(b);if(x!==y)padre.set(x,y)}
 const antes=[...tramos.values()];tramos=new Map()
 for(const t of antes){
  const paso=[t.a,...(cortes.get(t)||[]).sort((a,b)=>a[0]-b[0]).map(c=>c[1]),t.b].map(raiz)
  for(let i=1;i<paso.length;i++)poner(paso[i-1],paso[i],t.clase,t.unico,t.nivel)
 }
}
// Sólo la red grande: los pedazos aislados no llevan a ninguna parte.
const vecinos=()=>{const v=Array.from({length:xs.length},()=>[]);for(const t of tramos.values()){v[t.a].push(t);v[t.b].push(t)}return v}
let V=vecinos(),grupo=new Int32Array(xs.length),mayor=0,talla=0,c=0
const tallas=[]
for(let i=0;i<xs.length;i++)if(V[i].length&&!grupo[i]){
 c++;let n=0;const pila=[i];grupo[i]=c
 while(pila.length){const a=pila.pop();n++;for(const t of V[a]){const b=t.a===a?t.b:t.a;if(!grupo[b]){grupo[b]=c;pila.push(b)}}}
 tallas.push(n);if(n>talla){talla=n;mayor=c}
}
if(process.argv.includes('--ver'))console.log('grupos',c,tallas.sort((a,b)=>b-a).slice(0,12))
// Una arista por cuadra: de cruce a cruce, con su forma simplificada a un metro.
const cruce=a=>{const l=V[a];if(l.length!==2)return true;const [s,t]=l;return s.unico!==t.unico||s.clase!==t.clase||s.unico&&(s.a===a)===(t.a===a)}
const aristas=[],hechos=new Set()
const seguir=(t,desde)=>{
 const r=[desde];let a=desde,q=t
 while(true){hechos.add(q);a=q.a===a?q.b:q.a;r.push(a);if(cruce(a)||a===desde)break;q=V[a][0]===q?V[a][1]:V[a][0];if(hechos.has(q))break}
 if(t.unico&&t.a!==desde)r.reverse()
 aristas.push([r,t.clase,t.unico])
}
for(let i=0;i<xs.length;i++)if(grupo[i]===mayor&&cruce(i))for(const t of V[i])if(!hechos.has(t))seguir(t,i)
const simple=r=>{
 const deja=new Set([0,r.length-1]),pila=[[0,r.length-1]]
 while(pila.length){
  const [i,j]=pila.pop(),dx=xs[r[j]]-xs[r[i]],dz=zs[r[j]]-zs[r[i]],l=hypot(dx,dz)
  let m=1,k=-1
  for(let n=i+1;n<j;n++){const u=xs[r[n]]-xs[r[i]],v=zs[r[n]]-zs[r[i]],d=l?Math.abs(u*dz-v*dx)/l:hypot(u,v);if(d>m){m=d;k=n}}
  if(k>0){deja.add(k);pila.push([i,k],[k,j])}
 }
 return r.filter((_,i)=>deja.has(i))
}
// Enteros en zigzag de 7 bits. Nodos por franjas, para que las diferencias sean chicas; formas en metros desde el nodo inicial.
const usados=new Set(aristas.flatMap(([r])=>[r[0],r.at(-1)])),orden=[...usados].sort((a,b)=>floor(xs[a]/200)-floor(xs[b]/200)||zs[a]-zs[b]||xs[a]-xs[b]),num=new Map(orden.map((n,i)=>[n,i]))
const bytes=[],entero=v=>{v=v<0?-2*v-1:2*v;while(v>127){bytes.push(v%128+128);v=floor(v/128)}bytes.push(v)}
const X=orden.map(n=>round(xs[n])),Z=orden.map(n=>round(zs[n]))
entero(orden.length);for(let i=0;i<orden.length;i++)entero(X[i]-(X[i-1]??0));for(let i=0;i<orden.length;i++)entero(Z[i]-(Z[i-1]??0))
const lista=aristas.map(([r,clase,unico])=>[num.get(r[0]),num.get(r.at(-1)),clase,unico,simple(r).slice(1,-1)]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])
entero(lista.length);let previo=0
for(const [a,b,clase,unico,forma] of lista){
 entero(a-previo);previo=a;entero(b-a);entero(clase*2+unico);entero(forma.length)
 let x=X[a],z=Z[a];for(const n of forma){const u=round(xs[n]),v=round(zs[n]);entero(u-x);entero(v-z);x=u;z=v}
}
const bin=gzipSync(Uint8Array.from(bytes),{level:9})
writeFileSync(D+'ciudad/rutas.bin',bin)
console.log('Rutas:',orden.length,'cruces,',lista.length,'cuadras,',(bin.length/1024).toFixed(0),'KB')
