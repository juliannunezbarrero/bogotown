// Parque de los Novios: datos por celda, malla válida, reja sin agua ni sendero y recorrido a pie.
//   node source/prueba_parqueNovios.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as salitre from '../dist/parquesSalitre.js'
import * as cercas from '../dist/cerramientos.js'
import * as novios from '../dist/parqueNovios.js'
import {paradasUrbanas} from '../dist/urbana.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
const {anillo,arco,entradas,cabanas,puentes,celdasNovios,pisoMuelle}=novios
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const agua=[],solidos=[],cerca=[],arboles=[],caras=[0,0,0]
let maxTurno=0
for(const id of celdasNovios){
 const [i,j]=id.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const p of d[1])p[3]=p[3].map(q=>q.map(v=>v/10))
 for(const z of d[2])z[1]=z[1].map(q=>q.map(v=>v/10))
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 salitre.arboladoOnce(id,d);novios.arboladoOnce(id,d)
 const copia=structuredClone(d);novios.arboladoOnce(id,d);assert.deepEqual(d,copia,'Idempotente '+id)
 for(const [t,r] of d[2])if(t===3)agua.push(r)
 for(const p of d[1])solidos.push(p[3])
 arboles.push(...d[3])
 for(const m of [salitre,novios,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{
  assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0)
  const u=Math.cos(f),v=Math.sin(f),q=(s,t)=>[x+u*s-v*t,z+v*s+u*t],r=[q(-w/2,-l/2),q(w/2,-l/2),q(w/2,l/2),q(-w/2,l/2)]
  solidos.push(r);if(m===cercas)cerca.push([x,z])
 })
 for(const n of [0,1,2]){
  let actual=0,previo=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&Math.abs(p[1])<20,id+' '+p)
  const lote={face(m,p){assert.ok(p.length===3||p.length===4);p.forEach(punto);actual++},box(m,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=6},
   rod(m,c,a,b){punto(a);punto(b);assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))>1e-4);actual+=6}}
  for(const _ of novios.dibujar(lote,{id},n,d,altura,T)){maxTurno=Math.max(maxTurno,actual-previo);previo=actual}
  caras[n]+=actual
 }
}
const enAgua=(x,z)=>agua.some(r=>dentro(x,z,r))
const cada=(l,f)=>{for(let i=1;i<l.length;i++)for(let k=0,n=Math.ceil(Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]));k<n;k++)f(...l[i-1].map((v,m)=>v+(l[i][m]-v)*k/n))}
const fallas=[]
for(const l of [anillo,arco,...entradas])cada(l,(x,z)=>{if(enAgua(x,z))fallas.push(['sendero en agua',x|0,z|0])})
for(const [x,z] of cerca)if(enAgua(x,z))fallas.push(['reja en agua',x|0,z|0])
for(const [x,z] of cabanas)if(enAgua(x,z))fallas.push(['cabaña en agua',x|0,z|0])
// Recorrido a pie en malla de medio metro, con el radio del jugador.
const X0=-1870,Z0=3170,W=680,H=1440,libre=new Uint8Array(W*H).fill(1),R=.34
const pintar=(r,agua)=>{
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1])
 for(let i=Math.max(0,Math.floor((Math.min(...xs)-R-X0)*2));i<=Math.min(W-1,Math.ceil((Math.max(...xs)+R-X0)*2));i++)for(let j=Math.max(0,Math.floor((Math.min(...zs)-R-Z0)*2));j<=Math.min(H-1,Math.ceil((Math.max(...zs)+R-Z0)*2));j++){
  const x=X0+i/2,z=Z0+j/2
  const toca=dentro(x,z,r)||r.some(([a,b],k)=>{const [c,e]=r[(k+1)%r.length],u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)<R})
  if(toca&&!(agua&&pisoMuelle(x,z,.33)!=null))libre[j*W+i]=0
 }
}
for(const r of solidos)pintar(r);for(const r of agua)if(r.length>2)pintar(r,true)
const nodo=(x,z)=>Math.round((z-Z0)*2)*W+Math.round((x-X0)*2)
const [,,,x,z]=paradasUrbanas.find(p=>p[0]==='parquenovios')
assert.ok(libre[nodo(x,z)],'Llegada libre')
const alcanza=(desde,salidas=true)=>{const v=new Uint8Array(W*H),c=[nodo(...desde)];v[c[0]]=1;while(c.length){const q=c.pop(),i=q%W;for(const [m,ok] of [[q-1,i],[q+1,i<W-1],[q-W,q>=W],[q+W,q<W*(H-1)]])if(ok&&!v[m]&&libre[m]){v[m]=1;c.push(m)}}return v}
const v=alcanza([x,z])
for(const [n,p] of Object.entries({'arco sur':[-1740,3828],'lago norte':[-1757,3393],'orilla oriental':[-1580,3560],'escenario':[-1748,3618],'península':[-1645,3708],'mirador':[-1758,3781]})){
 const q=[-1,0,1].some(a=>[-1,0,1].some(b=>v[nodo(p[0]+a,p[1]+b)]));if(!q)fallas.push(['no se llega a',n])
}
// Con las porterías tapadas nadie entra: la reja cierra.
for(const [p,l] of [[[-1711,3867.5],9],[[-1699.9,3872.1],7],[[-1833.2,3551],5]])pintar([[p[0]-l,p[1]-3],[p[0]+l,p[1]-3],[p[0]+l,p[1]+3],[p[0]-l,p[1]+3]])
if(alcanza([-1545,3500])[nodo(-1740,3828)])fallas.push(['la reja tiene un hueco'])
if(enAgua(-1700,3700)===false)fallas.push(['sin lago'])
assert.ok(maxTurno<330,'Turno '+maxTurno)
console.log({caras,maxTurno,agua:agua.length,arboles:arboles.length,metrosReja:cerca.length})
assert.deepEqual(fallas,[])
