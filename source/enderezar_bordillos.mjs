// Da vuelta a los bordillos que quedaron trazados al revés: su losa caía sobre el asfalto (Calle 91 arriba de la Séptima).
//   node source/enderezar_bordillos.mjs celda [...]     (los encuentra auditar_andenes.mjs como «invertido»)
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const {hypot,max,min}=Math
for(const id of process.argv.slice(2)){
 const f=new URL('../dist/ciudad/'+id+'.bin',import.meta.url),d=JSON.parse(gunzipSync(readFileSync(f)));let n=0
 const en=(x,z)=>d[0].some(([w,,,r])=>r.some(([a,b],k)=>{if(!k)return false;const [c,e]=r[k-1],u=a-c,v=b-e,t=max(0,min(1,((x-c)*u+(z-e)*v)/(u*u+v*v||1)));return hypot(x-c-t*u,z-e-t*v)<w/10-1}))
 for(const r of d[4]){let L=0,M=0
  for(let k=1;k<r.length;k++){const [a,b]=r[k-1],[c,e]=r[k],l=hypot(c-a,e-b);if(l<20)continue;const x=(a+c)/2,z=(b+e)/2,p=-(e-b)/l*6,q=(c-a)/l*6;L+=l;if(en(x+p,z+q)&&!en(x-p,z-q))M+=l}
  if(M>40&&M>L*.6){r.reverse();n++}}
 if(n)writeFileSync(f,gzipSync(JSON.stringify(d),{level:9}))
 console.log(id,n,'bordillos')
}
