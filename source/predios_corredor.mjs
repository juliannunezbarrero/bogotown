// node source/predios_corredor.mjs — predios con frente sobre las avenidas de
// Chapinero, con el punto medio del lado que da a la vía. Alimenta fichas_chapinero.py.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const vias={trece:{re:/"Avenida Carrera 13"/,i:[0,3],z:[2829,4030],max:24},septima:{re:/"(Avenida )?Carrera 7"/,i:[2,6],z:[2600,4300],max:32}}
const base=fileURLToPath(new URL('..',import.meta.url))
for(const [nombre,v] of Object.entries(vias)){
 const seg=[],predios=new Map()
 for(let i=v.i[0];i<=v.i[1];i++)for(let j=9;j<=17;j++){
  let s;try{s=JSON.parse(gunzipSync(readFileSync(`${base}dist/ciudad/urbana/${i}_${j}.bin`)))}catch(e){if(e.code==='ENOENT')continue;throw e}
  for(const x of s[0]){const t=JSON.stringify(x);if(!v.re.test(t))continue
   const l=[...t.matchAll(/\[(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\]/g)].map(q=>[q[1]/10,q[2]/10]);for(let k=1;k<l.length;k++)seg.push([l[k-1],l[k]])}
  for(const p of s[1])predios.set(p[0],[i+'_'+j,p])
 }
 const cerca=(x,z)=>{let m=[1e9];for(const [a,b] of seg){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))),px=a[0]+t*dx,d=Math.hypot(x-px,z-a[1]-t*dz);if(d<m[0])m=[d,px]}return m}
 const out=[]
 for(const [id,[c,p]] of predios){
  const r=p[3].map(([x,z])=>[x/10,z/10])
  const lados=(p[4]??[]).map(i=>{const a=r[i],b=r[(i+1)%r.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],[d,px]=cerca(...m);return {L:Math.hypot(b[0]-a[0],b[1]-a[1]),m,d,px,n:Math.abs(b[1]-a[1])}}).filter(l=>l.d<v.max&&l.L>2.5)
  if(!lados.length)continue
  // El frente es el lado más paralelo a la vía (que corre casi en z), no el más largo.
  const f=lados.reduce((m,l)=>l.n-l.d*.3>m.n-m.d*.3?l:m)
  if(f.m[1]>v.z[0]&&f.m[1]<v.z[1])out.push({id,c,pisos:p[1],uso:p[2],L:+f.L.toFixed(1),x:+f.m[0].toFixed(1),z:+f.m[1].toFixed(1),lado:f.m[0]>f.px?'E':'O',d:+f.d.toFixed(1)})
 }
 out.sort((a,b)=>a.lado<b.lado?-1:a.lado>b.lado?1:a.z-b.z)
 writeFileSync(`${base}source/cotejo_chapinero/${nombre}.json`,JSON.stringify(out)+'\n');console.log(nombre,out.length)
}
