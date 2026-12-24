// Rasante del funicular, cotas de las cuatro estaciones y suelo abierto bajo ellas. Correr después de terreno.py.
//   node source/monserrate/lineas.mjs
// Los ejes salen de monserrateComun.js (OSM). En cada línea, t avanza desde la estación de abajo y d va a la derecha.
// Escribe dist/monserrateLineasDatos.js.
import {readFileSync,writeFileSync} from 'node:fs'
import {teleferico,funicular} from '../../dist/monserrateComun.js'
const dist=new URL('../../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(readFileSync(new URL(String(p).split('?')[0],dist)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
for(const x of [2816,3072,3584])for(const z of [6797,7100,7565])await cargarPagina(x,z)
const {max,min,hypot,floor,ceil,round,abs}=Math
const linea=(a,b,off)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,x=a[0]-v*off,z=a[1]+u*off
 return {x,z,u,v,l,xz:(t,d)=>[x+u*t-v*d,z+v*t+u*d],td:(X,Z)=>[(X-x)*u+(Z-z)*v,(Z-z)*u-(X-x)*v]}}
// El trazo de OSM es uno de los dos cables: el eje va 2,75 m a su derecha.
const T=linea(teleferico.abajo,teleferico.arriba,2.75),F=linea(funicular.abajo,funicular.arriba,0)
const suelo=(L,t,d)=>altura(...L.xz(t,d)),pie=p=>altura(...p)+.25
// Funicular. Piso del coche a 1 m del riel. Abajo entra en un foso; arriba sale del túnel dentro de la estación.
const ALZA=1,PEND=[.297,.885],COCHE=[9.5,627.1],REMATE=631.5,BOCA=405,largo=floor(F.l)
const abajo=t=>suelo(F,COCHE[0],0)+.12+(t-COCHE[0])*PEND[0]-ALZA
const rellano=pie(funicular.puerta),arriba=t=>rellano-ALZA+(t-REMATE)*PEND[1]
const tuboY=t=>{ // De la boca al último tramo: sale con la pendiente de la ladera y se empina hasta la de llegada.
 const y0=env(396),m0=.68,t1=612,y1=arriba(t1),h=t1-396,s=(t-396)/h,q=s*s,c=q*s
 return y0*(2*c-3*q+1)+h*m0*(c-2*q+s)+y1*(3*q-2*c)+h*PEND[1]*(c-q)
}
function env(t){let h=-1e9;for(const d of [-1.3,-.6,0,.6,1.3])h=max(h,suelo(F,t,d));return h+.2}
let y=[];for(let t=0;t<=largo+1;t++)y.push(t<16?abajo(t):t<34?abajo(16)+(env(34)-abajo(16))*((t-16)/18)**1.15:t<=396?env(t):0)
const base=y.slice(),suave=(a,r)=>a.map((_,i)=>{let s=0,k=0;for(let j=max(0,i-r);j<=min(396,i+r);j++){const w=1+r-abs(i-j);s+=a[j]*w;k+=w}return s/k})
for(const r of [16,10,6]){const b=suave(y,r),f=suave(b.map((v,i)=>i<34||i>396?0:max(0,y[i]-v)),r);y=y.map((v,i)=>i<=18||i>=394?v:max(i<34?0:base[i],b[i]+f[i]))}
for(let t=397;t<y.length;t++)y[t]=t<612?tuboY(t):arriba(t)
// Teleférico. Cotas de los dos andenes y del cable sobre la pilona.
const pt=pie(F&&teleferico.puerta),telAbajo=round(100*(suelo(T,20,0)+1.1))/100,telArriba=round(100*pt)/100
// Suelo abierto: rectángulos [línea, t0, t1, d0, d1]. Cada celda recibe su máscara a 4 puntos por metro (desniveles.js).
export const vacios=[['F',2.6,27,-1.45,1.45],['T',17,28,-4.75,4.75],['F',395,419,-2.35,2.35],['F',618.4,638,-3.5,1.7],['F',631.4,638,-9,1.7],['T',609.5,627.2,-4.3,6.7]]
const celdas={}
for(const [l,t0,t1,d0,d1] of vacios){
 const L=l==='T'?T:F,e=[[t0,d0],[t1,d0],[t1,d1],[t0,d1]].map(p=>L.xz(...p)),x0=min(...e.map(p=>p[0])),x1=max(...e.map(p=>p[0])),z0=min(...e.map(p=>p[1])),z1=max(...e.map(p=>p[1]))
 for(let i=floor(x0*4);i<=ceil(x1*4);i++)for(let j=floor(z0*4);j<=ceil(z1*4);j++){
  const x=(i+.5)/4,z=(j+.5)/4,[t,d]=L.td(x,z);if(t<t0||t>t1||d<d0||d>d1)continue
  const id=round(x/256)+'_'+floor((z+243)/256);(celdas[id]??=new Set()).add(i+','+j)
 }
}
const excavaciones={}
for(const [id,s] of Object.entries(celdas)){
 const p=[...s].map(k=>k.split(',').map(Number)),x=floor(min(...p.map(q=>q[0]))/4),z=floor(min(...p.map(q=>q[1]))/4),w=4*(ceil((max(...p.map(q=>q[0]))+1)/4)-x),h=4*(ceil((max(...p.map(q=>q[1]))+1)/4)-z)
 const m=new Uint8Array(w*h);for(const [i,j] of p)m[(j-4*z)*w+i-4*x]=1
 const tiras=[];for(let i=0;i<m.length;i++)if(m[i]){const f=floor(i/w);let n=i;while(n<m.length&&m[n]&&floor(n/w)===f)n++;tiras.push(i,n-i);i=n-1}
 excavaciones[id]=[x,z,w,h,tiras]
}
const r3=v=>+v.toFixed(3)
writeFileSync(new URL('monserrateLineasDatos.js',dist),`// Generado por source/monserrate/lineas.mjs. No editar a mano. Ejes: © colaboradores de OpenStreetMap (ODbL).
// Riel del funicular, una cota por metro de eje; estaciones en metros de eje; y suelo abierto por celda.
export const riel=[${y.map(r3)}]
export const FUNICULAR=${JSON.stringify({alza:ALZA,pendientes:PEND,coche:COCHE,remate:REMATE,boca:BOCA,rellano:r3(rellano)})}
export const TELEFERICO=${JSON.stringify({coche:[22,616.3],piso:[telAbajo,telArriba],pilona:r3(T.td(...teleferico.pilona)[0])})}
export const vacios=${JSON.stringify(vacios)}
export const excavaciones=${JSON.stringify(excavaciones)}
`)
let alto=0,m=0,hondo=0;for(let t=30;t<396;t++)alto=max(alto,y[t]-suelo(F,t,0));for(let t=1;t<y.length;t++)m=max(m,y[t]-y[t-1]);for(let t=430;t<612;t++)hondo=max(hondo,suelo(F,t,0)-y[t])
console.log('riel de',y[0].toFixed(1),'a',y.at(-1).toFixed(1),'; pendiente máxima',(100*m).toFixed(0)+'%','; terraplén',alto.toFixed(1),'m; túnel hasta',hondo.toFixed(0),'m bajo el cerro; andenes del teleférico',telAbajo,telArriba,'; rellano',rellano.toFixed(2),'; celdas',Object.entries(excavaciones).map(([k,v])=>k+':'+v[2]/4+'x'+v[3]/4).join(' '))
if(process.argv[2])for(let t=0;t<y.length;t+=6)console.log(t,y[t].toFixed(1),suelo(F,t,0).toFixed(1))
