// node source/lejania/mariposa.mjs
// Maqueta del macromural La Mariposa para verlo desde la Autopista, la Séptima o el avión, donde las casas
// lejanas ya no llegan. Junta las casas pintadas en una cuadrícula de 16 m: un bloque por casilla, con el
// color que más cubre, la altura media y su sitio real. Escribe dist/mariposaDatos.js. Idempotente.
import {readFileSync,existsSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {colorMariposa} from '../../dist/casasLadera.js'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),PASO=16,casillas=new Map()
for(let i=-1;i<7;i++)for(let j=-32;j<-26;j++){
 const f=`${RAIZ}dist/ciudad/urbana/${i}_${j}.bin`;if(!existsSync(f))continue
 for(const [,pisos,,r] of JSON.parse(gunzipSync(readFileSync(f)))[1]){
  let x=0,z=0,s=0;for(let k=0,n=r.length-1;k<r.length;n=k++){x+=r[k][0]/r.length/10;z+=r[k][1]/r.length/10;s+=(r[n][0]*r[k][1]-r[k][0]*r[n][1])/200}
  s=Math.abs(s);const c=colorMariposa(x,z);if(!c)continue
  // Una casa larga pinta todas las casillas que ocupa.
  const n=Math.max(1,Math.round(s/110));for(let k=0;k<n;k++){
   const p=r[Math.floor(k*r.length/n)],X=n>1?(x+p[0]/10)/2:x,Z=n>1?(z+p[1]/10)/2:z,id=Math.floor(X/PASO)+'_'+Math.floor(Z/PASO)
   const q=casillas.get(id)??casillas.set(id,{a:0,x:0,z:0,h:0,c:new Map()}).get(id),a=s/n
   q.a+=a;q.x+=X*a;q.z+=Z*a;q.h+=pisos*a;q.c.set(c.muro,(q.c.get(c.muro)??0)+a)
  }
 }
}
const paleta=[],o=[]
for(const [,q] of [...casillas].sort(([a],[b])=>a<b?-1:1)){
 if(q.a<14)continue
 const c=[...q.c].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1))[0][0];let k=paleta.indexOf(c);if(k<0)k=paleta.push(c)-1
 o.push([Math.round(q.x/q.a),Math.round(q.z/q.a),Math.round(q.h/q.a*2.7+2),Math.round(Math.min(PASO+1,Math.max(8,Math.sqrt(q.a)*1.25))),k])
}
writeFileSync(RAIZ+'dist/mariposaDatos.js','// Generado por source/lejania/mariposa.mjs. No editar a mano.\n// [x, z, alto, lado, color] de cada bloque de la maqueta.\nexport const paleta='+JSON.stringify(paleta)+'\nexport const bloques='+JSON.stringify(o)+'\n')
console.log(o.length,'bloques',paleta.length,'colores')
