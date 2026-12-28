// node source/chapineroTrece/anden.mjs — andenes de la Carrera 13 de la 53 a la 66: por dónde camina la gente y dónde
// caben los puestos sin tapar árboles, paraderos, puertas de esquina ni cebras. Escribe dist/chapineroTreceAnden.js.
// Todo sale de las celdas del juego: eje y ancho de la calzada, huellas de los predios, árboles y nodos.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const {hypot,max,min,abs,round}=Math,Z0=2895,Z1=4262
const base=fileURLToPath(new URL('../../',import.meta.url)),vias=[],predios=[],arboles=[],nodos=[],vistos=new Set()
for(let i=0;i<=3;i++)for(let j=11;j<=17;j++){
 let d;try{d=JSON.parse(gunzipSync(readFileSync(`${base}dist/ciudad/urbana/${i}_${j}.bin`)))}catch(e){if(e.code==='ENOENT')continue;throw e}
 for(const v of d[0])vias.push({w:v[0]/100,n:v[2]??'',l:v[3].map(p=>p.map(q=>q/10))})
 for(const p of d[1])if(!vistos.has(p[0])){vistos.add(p[0]);predios.push(p[3].map(q=>q.map(e=>e/10)))}
 for(const a of d[3])arboles.push([a[0]/10,a[1]/10]);for(const q of d[5])nodos.push([q[0],q[1]/10,q[2]/10])
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const trece=vias.filter(v=>v.n==='Avenida Carrera 13')
const eje=vias.filter(v=>v.n==='Avenida Carrera 13').flatMap(v=>v.l.map(p=>[...p,v.w])).sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]-l[i-1][1]>1)
const en=z=>{let k=1;while(k<eje.length-1&&eje[k][1]<z)k++;const [a,c,w]=eje[k-1],[e,g]=eje[k],t=(z-c)/(g-c),L=hypot(e-a,g-c),x=a+(e-a)*t;return {x,z,u:(e-a)/L,v:(g-c)/L,w:max(w,...trece.filter(v=>v.l.some((p,i)=>i&&seg(x,z,v.l[i-1],p)<1.5)).map(v=>v.w))}}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const cruces=vias.filter(v=>!/Carrera 13$/.test(v.n)),libreDeVia=(x,z)=>{let m=99;for(const v of cruces)for(let k=1;k<v.l.length;k++)m=min(m,seg(x,z,v.l[k-1],v.l[k])-v.w);return m}
const punto=(z,s,d)=>{const e=en(z);return [e.x+s*e.v*d,e.z-s*e.u*d,e]} // s=1 oriente, -1 occidente
// Metros desde el borde de la calzada hasta la primera huella.
const fondo=(z,s)=>{const e=en(z);for(let d=1;d<14;d+=.25){const [x,q]=punto(z,s,e.w+d);if(predios.some(r=>abs(r[0][0]-x)<70&&abs(r[0][1]-q)<70&&dentro(r,x,q)))return d}return 14}
const rutas=[],puestos=[],r1=v=>round(v*10)/10
for(const s of [1,-1]){
 let tramo=null
 const cerrar=()=>{if(tramo&&tramo.length>8){const p=[];let u=null;for(let i=0;i<tramo.length;i+=5)p.push(tramo[i]);if((tramo.length-1)%5)p.push(tramo.at(-1));rutas.push({s,p:p.map(([x,z,a])=>[r1(x),r1(z),r1(a)])})}tramo=null}
 let ultimo=-1e9,k=0
 for(let z=Z0;z<=Z1;z+=2){
  const e=en(z),f=min(fondo(z,s),fondo(z+1.2,s),fondo(z-1.2,s)),m=e.w+(s>0&&f>5?(3.2+min(f,8.5))/2:f<5?f*.6:1.9+(min(f,8)-1.9)*.5),[x,q]=punto(z,s,m)
  if(f<2.6||libreDeVia(x,q)<1.2){cerrar();continue}
  ;(tramo??=[]).push([x,q,s>0&&f>5?min(1.1,(min(f,8.5)-4.4)*.35):min(1.4,(f-2)*.3)])
  // Puestos: al occidente, junto al sardinel, con más de tres metros libres detrás; al oriente la ciclorruta va pegada
  // al sardinel, así que quedan del otro lado de ella y dejan dos metros y medio hasta las vitrinas.
  const [px,pz]=punto(z,s,e.w+(s>0?3.75:1.15))
  if(f<(s>0?6.4:4.6)||z-ultimo<9||libreDeVia(px,pz)<7||arboles.some(a=>hypot(a[0]-px,a[1]-pz)<1.9)||nodos.some(n=>hypot(n[1]-px,n[2]-pz)<(n[0]===2?9:2.4)))continue
  puestos.push([r1(px),r1(pz),s,k++]);ultimo=z+((k*37)%5)*2
 }
 cerrar()
}
// Plaza de Lourdes: sombrillas junto a la 63 y al costado de la 13, y gente que la cruza. Lo que estorbe a una banca,
// un farol o un árbol de la plaza (chapinero.js) no entra.
const {murosInstitucionales,arboladoOnce}=await import('../../dist/chapinero.js'),quietos=[]
for(const c of ['1_13','2_13']){murosInstitucionales(c,(x,z)=>quietos.push([x,z]));const d=[,,,[]];arboladoOnce(c,d);quietos.push(...d[3])}
const holgura=(x,z)=>min(...[...quietos,...arboles].map(a=>hypot(a[0]-x,a[1]-z)))
const plaza=[[377,3253,1,1],[368.5,3255.4,1,3],[360,3257.8,1,4],[351.5,3260.2,1,6],[334,3226,1,2],[372,3243,1,11]].filter(([x,z])=>holgura(x,z)>1.9)
const cruzan=[[[325,3211],[348,3259]],[[338,3204],[376,3247]],[[352,3201],[380,3236]],[[346,3262],[379,3215]],[[330,3224],[378,3208]]].map(([a,b])=>Array.from({length:6},(_,i)=>[r1(a[0]+(b[0]-a[0])*i/5),r1(a[1]+(b[1]-a[1])*i/5),1.6]))
const j=v=>JSON.stringify(v)
writeFileSync(base+'dist/chapineroTreceAnden.js',`// Lo escribe source/chapineroTrece/anden.mjs: no editar aquí.
// Andenes de la Carrera 13: [x, z, medio ancho libre] por tramo entre bocacalles, y puestos [x, z, costado, turno].
export const rutas=${j(rutas.map(r=>r.p))}
export const puestos=${j(puestos)}
// Plaza de Lourdes: puestos y cruces a pie.
export const plaza=${j(plaza)}
export const cruzan=${j(cruzan)}
// Eje de la vía: [x, z] de norte a sur.
export const eje=${j(eje.filter(p=>p[1]>2820&&p[1]<4380).map(p=>[r1(p[0]),r1(p[1])]))}
`)
const c={};for(const [x,z] of puestos){const q=Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256);c[q]=(c[q]??0)+1}
console.log(rutas.length,'tramos',puestos.length,'puestos',plaza.length,'en la plaza',c,'media calzada',eje.map(e=>e[2]).filter((v,i,l)=>l.indexOf(v)===i))
