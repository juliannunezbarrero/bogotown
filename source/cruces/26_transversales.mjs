// Calles que cruzan la franja de IDECA de la 26: hondonadas (zanja, canal o caño sin puente) y rampas nuevas en el borde.
//
//   node source/cruces/26_transversales.mjs [--lista] [--antes <carpeta con el relieve de partida>]
//
// Recorre todas las vías a ras de las celdas de la franja, con el suelo de antes y el de ahora, y con
// la cota de la obra donde la hay. Hondonada: más de 1,2 m por debajo de la cuerda entre dos puntos a 28 m a cada lado
// (el criterio de ~/bogotown-t-datos/relieve2025/val2.py). Rampa: más de 8 % en 24 m donde antes no la había.
import {readFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {leerMatriz} from '../paginas_mdt.mjs'
import {fileURLToPath} from 'node:url'
const raiz=new URL('../../',import.meta.url),{abs,floor,hypot,max,min,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL('dist/'+String(p).split('?')[0],raiz)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
const {asignarNiveles}=await import('../../dist/desniveles.js'),{sectorUrbano}=await import('../../dist/urbana.js'),{sectoresNorte}=await import('../../dist/extensionNorte.js')
await cargarRelieve()
const leer=f=>JSON.parse(gunzipSync(readFileSync(new URL('source/cruces/datos/'+f,raiz))))
const peso=new Map()
for(const [gz,g0,,w] of leer('relieve_26.json.gz'))w.forEach((v,k)=>peso.set((g0+k)+','+gz,v))
for(const [gz,g0,q] of leer('suelo_26.json.gz'))q.forEach((v,k)=>peso.set((g0+k)+','+gz,peso.get((g0+k)+','+gz)??255))
// Suelo de antes: otra carpeta con dist/ciudad/mdt y urbana/mdt (git archive a097594d dist/ciudad/mdt dist/ciudad/urbana/mdt).
const carpeta=process.argv[process.argv.indexOf('--antes')+1],previas_=new Map()
const mez=(a,b,c,d,t)=>(a+4*b+c+t*(3*(c-a)+t*(3*(a-2*b+c)+t*(-a+3*b-3*c+d))))/6
function viejo(x,z){
 if(!process.argv.includes('--antes'))return null
 const u=round(x/768),v=round((z+115)/768),id=u+'_'+v
 if(!previas_.has(id)){const f=['urbana/mdt/','mdt/'].map(c=>`${carpeta}/dist/ciudad/${c}${id}.bin`).find(existsSync);previas_.set(id,f?leerMatriz(f,103,103):null)}
 const q=previas_.get(id);if(!q)return null
 const X=x/8+51-u*96,Z=(z+115)/8+51-v*96,i=floor(X),j=floor(Z)
 return mez(...[-1,0,1,2].map(b=>mez(...[-1,0,1,2].map(a=>q[(j+b)*103+i+a]),X-i)),Z-j)/40
}
export async function medir(){
 const xs=[...peso.keys()].map(k=>k.split(',').map(Number)),ids=new Set(xs.map(([gx,gz])=>floor((gx*8+128)/256)+'_'+floor((gz*8-115+243)/256)))
 const hondas=[],rampas=[],previas=[];let calles=0
 for(const id of ids){
  const [i,j]=id.split('_').map(Number),f=new URL('dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',raiz)
  if(!existsSync(f))continue
  await Promise.all([[-150,-150],[150,-150],[-150,150],[150,150]].map(([a,b])=>cargarPagina(i*256+a,j*256-115+b)))
  const vias=JSON.parse(gunzipSync(readFileSync(f)))[0];asignarNiveles(vias,id)
  for(const v of vias){
   if(v[6]||v[2]==='TransMilenio')continue
   const p=v[3].map(([x,z])=>[x/10,z/10]),S=[0];for(let k=1;k<p.length;k++)S.push(S[k-1]+hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]))
   const L=S.at(-1);if(L<60)continue
   calles++
   const q=[];let k=1
   for(let s=0;s<L;s+=4){while(S[k]<s)k++;const t=(s-S[k-1])/(S[k]-S[k-1]||1);q.push([p[k-1][0]+(p[k][0]-p[k-1][0])*t,p[k-1][1]+(p[k][1]-p[k-1][1])*t])}
   const Y=q.map(a=>altura(...a)),W=q.map(a=>viejo(...a)),hondura=(y,m)=>y[m-7]==null||y[m]==null||y[m+7]==null?0:(y[m-7]+y[m+7])/2-y[m]
   for(let m=7;m<q.length-7;m++){
    if(hondura(Y,m)>1.2)hondas.push([...q[m],hondura(Y,m),v[2],id])
    if(hondura(W,m)>1.2)previas.push([...q[m],hondura(W,m),v[2],id])
   }
   for(let m=6;m<q.length;m++){
    if(W[m]==null||W[m-6]==null)continue
    const g=abs(Y[m]-Y[m-6])/24,h=abs(W[m]-W[m-6])/24
    if(g>.08&&h<.08&&g>h+.02)rampas.push([...q[m-3],g*100,v[2],id,max(...[0,1].map(a=>peso.get(round(q[m-3][0]/8)+a+','+round((q[m-3][1]+115)/8))??0)),h*100])
   }
  }
 }
 const junta=r=>r.sort((a,b)=>b[2]-a[2]).reduce((k,a)=>{if(k.every(b=>hypot(a[0]-b[0],a[1]-b[1])>60))k.push(a);return k},[])
 return {calles,previas:junta(previas),hondas:junta(hondas),rampas:junta(rampas)}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const r=await medir();console.log({calles:r.calles,hondonadasAntes:r.previas.length,hondonadas:r.hondas.length,rampasNuevas:r.rampas.length})
 const f=a=>a.map(q=>`${round(q[0])},${round(q[1])} ${q[2].toFixed(1)} ${q[3]}`+(q[5]!==undefined?` peso ${q[5]} antes ${q[6].toFixed(1)}`:'')).join('\n  ')
 if(process.argv.includes('--lista'))console.log('hondonadas\n  '+f(r.hondas)+'\nrampas\n  '+f(r.rampas)+'\nantes\n  '+f(r.previas))
}
