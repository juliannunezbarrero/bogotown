// Quita los árboles que el mapa traía encima de la cancha de fútbol del Agustiniano Norte; en la aérea está despejada.
//   node source/colegios/agustinianoNorte.mjs     (repetible)
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const F=['urbana/','norte/',''].map(c=>new URL('../../dist/ciudad/'+c+'-12_-5.bin',import.meta.url)).find(f=>existsSync(f)),d=JSON.parse(gunzipSync(readFileSync(F)))
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if(b>z!==e>z&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
const cancha=d[2].find(([t,r])=>t===4&&r.length&&dentro(r,-30370,-14170))
if(!cancha)throw Error('No está la cancha del Agustiniano Norte en '+F.pathname)
const n=d[3].length;d[3]=d[3].filter(([x,z])=>!dentro(cancha[1],x,z))
if(d[3].length<n)writeFileSync(F,gzipSync(JSON.stringify(d),{level:9}))
console.log('Agustiniano Norte: árboles retirados',n-d[3].length)
