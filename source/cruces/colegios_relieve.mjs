// Deja a nivel las canchas de los colegios de ladera (Nueva Granada, Liceo Francés, La Merced, Rosario, Jordán).
//   node source/cruces/colegios_relieve.mjs [--medir]     (repetible; correr después de source/colegios/trazo.py)
// Allí el relieve ya es IDECA 2025, pero una muestra cada 8 m, suavizada, dejaba las canchas ladeadas hasta 4,5 m.
// relieve_ideca.mjs no toca esas páginas, así que este guion cambia sólo las muestras de cada cancha (`aplana` en
// chapinero.py) a su cota media, y deja quietas las que pesan sobre una calzada. base_colegios.json guarda, por muestra,
// la cota que había y la escrita: si el suelo de debajo cambia, se vuelve a fundir.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const {colegios}=await import('../../dist/colegiosNorteDatos.js'),{dentro}=await import('../../dist/colegiosNorte.js')
const F=new URL('./datos/base_colegios.json',import.meta.url),CIUDAD=new URL('../../dist/ciudad/',import.meta.url),{abs,hypot,max,min,round,floor}=Math
const base=existsSync(F)?JSON.parse(readFileSync(F)):{},paginas=leerPaginas(),donde=new Map(paginas.map(p=>[p.u+'_'+p.v,p])),medir=process.argv.includes('--medir')
const sitios=(gx,gz)=>{const r=[];for(let v=floor((gz-51)/96);v<=floor((gz+51)/96)+1;v++)for(let u=floor((gx-51)/96);u<=floor((gx+51)/96)+1;u++){const i=gx+51-u*96,j=gz+51-v*96,p=donde.get(u+'_'+v);if(p&&i>=0&&i<N&&j>=0&&j<N)r.push([p,j*N+i])}return r}
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const aRing=(p,r)=>dentro(r,...p)?0:min(...r.map((a,i)=>aSeg(p,a,r[(i+1)%r.length])))
const vias=[]
for(const c of colegios)if(c.aplana){
 const X=c.lindero.map(p=>p[0]),Z=c.lindero.map(p=>p[1])
 for(let i=floor((min(...X)+98)/256);i<=floor((max(...X)+158)/256);i++)for(let j=floor((min(...Z)+213)/256);j<=floor((max(...Z)+273)/256);j++)for(const d of ['urbana/','norte/','']){
  const f=new URL(d+i+'_'+j+'.bin',CIUDAD);if(!existsSync(f))continue
  for(const v of JSON.parse(gunzipSync(readFileSync(f)))[0])if(v[2]!=='Vía de servicio')for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1].map(q=>q/10),v[3][k].map(q=>q/10),v[0]/100,v[2]]);break
 }
}
// Cota del juego (dist/relieve.js) con las muestras de antes o de ahora.
const viejo=new Map(),nuevo=new Map()
const cruda=(gx,gz,m)=>m.get(gx+','+gz)??sitios(gx,gz)[0]?.map((q,i,a)=>i?a[0].q[q]:0)[1]
const mz=(a,b,c,d,t)=>(a+4*b+c+t*(3*(c-a)+t*(3*(a-2*b+c)+t*(-a+3*b-3*c+d))))/6
const cota=(x,z,m)=>{const X=x/8,Z=(z+115)/8,i=floor(X),j=floor(Z),f=k=>mz(cruda(i-1,k,m),cruda(i,k,m),cruda(i+1,k,m),cruda(i+2,k,m),X-i);return mz(f(j-1),f(j),f(j+1),f(j+2),Z-j)/40}
const canchas=[]
for(const c of colegios)for(const {r:g} of c.aplana??[]){
 const R=g.flat(),a=[0,1].map(k=>min(...R.map(p=>p[k]))),b=[0,1].map(k=>max(...R.map(p=>p[k]))),aqui=[]
 for(let gx=floor(a[0]/8)-2;gx<=b[0]/8+2;gx++)for(let gz=floor((a[1]+115)/8)-2;gz<=(b[1]+115)/8+2;gz++){
  const p=[gx*8,gz*8-115],d=min(...g.map(r=>aRing(p,r)))
  if(d>11)continue
  const s=sitios(gx,gz),id=gx+','+gz,hay=s[0][0].q[s[0][1]],antes=base[id]?.[1]===hay?base[id][0]:hay
  viejo.set(id,antes)
  if(vias.some(([q,r,w])=>aSeg(p,q,r)<w+12))continue
  aqui.push({id,s,d,antes})
 }
 canchas.push({c,g,aqui})
}
for(const q of canchas){const l=q.aqui.filter(m=>m.d<1);q.nivel=round((l.length?l:q.aqui).reduce((s,m)=>s+m.antes,0)/(l.length||q.aqui.length));for(const m of q.aqui){const o=nuevo.get(m.id);if(!o||m.d<o.d)nuevo.set(m.id,Object.assign(m,{v:q.nivel}))}}
const mapa=new Map([...viejo].map(([id,v])=>[id,nuevo.get(id)?.v??v])),tocadas=new Set(),guarda={}
for(const [id,m] of nuevo){guarda[id]=[m.antes,m.v];if(!medir)for(const [p,k] of m.s)if(p.q[k]!==m.v){p.q[k]=m.v;tocadas.add(p)}}
if(!medir){for(const p of tocadas)guardarMatriz(p.ruta,p.q,N,N);writeFileSync(F,JSON.stringify(guarda)+'\n')}
const rango=(r,m)=>{let a=1e9,b=-1e9;const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);for(let x=min(...X);x<=max(...X);x+=2)for(let z=min(...Z);z<=max(...Z);z+=2)if(dentro(r,x,z)){const h=cota(x,z,m);a=min(a,h);b=max(b,h)}return b-a}
for(const {c,g,nivel} of canchas)console.log(c.id,g[0][0].map(round).join(','),'desnivel',g.map(r=>rango(r,viejo).toFixed(2)+' → '+rango(r,mapa).toFixed(2)).join(' | '),'cota',(nivel/40).toFixed(1))
let peor=[0];for(const [a,b,w,n] of vias)for(let t=0;t<=1;t+=min(1,4/(hypot(a[0]-b[0],a[1]-b[1])||4))||1)for(const s of [-1,0,1]){const l=hypot(a[0]-b[0],a[1]-b[1])||1,x=a[0]+(b[0]-a[0])*t+(b[1]-a[1])/l*w*s,z=a[1]+(b[1]-a[1])*t-(b[0]-a[0])/l*w*s,d=abs(cota(x,z,mapa)-cota(x,z,viejo));if(d>peor[0])peor=[d,n,round(x),round(z)]}
console.log('muestras',nuevo.size,'páginas que cambian',[...tocadas].map(p=>p.u+'_'+p.v).join(' ')||0,'| mayor cambio en una calzada',peor[0].toFixed(3),peor.slice(1).join(' '))
