// Pendiente de las vías del norte oriental con el relieve de antes (base_norteOriental.json.gz) y con el de ahora.
//   node source/norteOriental/pendientes.mjs
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {vias} from '../delicias/huecos.mjs'
import {leerPaginas} from '../paginas_mdt.mjs'
const N=103,hoy=new Map(),antes=new Map()
for(const p of leerPaginas())if(p.u<=-3&&p.u>=-6&&p.v>=-16&&p.v<=-12)for(let j=0;j<N;j++)for(let i=0;i<N;i++)hoy.set((p.u*96+i-51)+','+(p.v*96+j-51),p.q[j*N+i]/40)
for(const [gz,g0,a] of JSON.parse(gunzipSync(readFileSync(new URL('../cruces/datos/base_norteOriental.json.gz',import.meta.url)))))a.forEach((c,k)=>{if(c!==null)antes.set(g0+k+','+gz,c/40)})
const cota=(m,x,z)=>{const X=x/8,Z=(z+115)/8,i=Math.floor(X),j=Math.floor(Z),q=(a,b)=>m.get(a+','+b)??hoy.get(a+','+b);return (q(i,j)*(1-X+i)+q(i+1,j)*(X-i))*(1-Z+j)+(q(i,j+1)*(1-X+i)+q(i+1,j+1)*(X-i))*(Z-j)}
const S=[[],[]],peor=[]
for(let i=-16;i<=-13;i++)for(let j=-44;j<=-40;j++)for(const [n,r] of vias(i+'_'+j))for(let q=1;q<r.length;q++){
 const [a,b]=r[q-1],[c,d]=r[q],l=Math.hypot(c-a,d-b),m=Math.max(1,Math.round(l/12));if(l<6)continue
 for(let s=0;s<m;s++){const p=[s/m,(s+1)/m].map(t=>[a+(c-a)*t,b+(d-b)*t]),v=[antes,hoy].map(M=>Math.abs(cota(M,...p[1])-cota(M,...p[0]))/(l/m)*100);if(!v.every(Number.isFinite))continue;v.forEach((x,k)=>S[k].push(x));if(v[1]>v[0]+1.5&&v[1]>5)peor.push([+v[1].toFixed(1),+v[0].toFixed(1),n,Math.round(p[0][0]),Math.round(p[0][1])])}
}
for(const [k,t] of ['antes','ahora'].entries()){const s=S[k].sort((a,b)=>a-b);console.log(t,s.length,'tramos · mediana',s[s.length>>1].toFixed(2)+' % · p95',s[Math.floor(s.length*.95)].toFixed(1)+' % · peor',s.at(-1).toFixed(1)+' % · más de 5 %:',s.filter(x=>x>5).length)}
console.log('Empeoran:',peor.sort((a,b)=>b[0]-a[0]).slice(0,12).map(q=>q.join(' ')).join(' | ')||'ninguno')
