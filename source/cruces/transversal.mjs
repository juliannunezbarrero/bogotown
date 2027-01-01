// Calzadas ladeadas por el relieve: pendiente de borde a borde en cada calle a ras de una zona de source/cruces.
//   node source/cruces/transversal.mjs <zona> [--base <commit>]   (con --base sólo salen los puntos nuevos)
// Un canal hundido junto a la vía la ladea, porque la rejilla del relieve es de 8 m, y ni hondonadas.mjs ni la
// pendiente a lo largo lo ven. Se arregla con el eje del canal en `alisar` de franja_<zona>.json.
import {readFile} from 'node:fs/promises'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {pathToFileURL,fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),D=RAIZ+'dist/',{hypot,floor,round,abs}=Math
// import() quiere una URL file://, no una ruta del sistema: en Windows «C:\…» le parece el servidor «c:».
const modulo=(n,cola='')=>import(pathToFileURL(D+n).href+cola)
export const TOPE=.05
async function suelo(base){
 globalThis.fetch=async p=>{const f=String(p).split('?')[0];return new Response(base&&f.includes('mdt')?execFileSync('git',['-C',RAIZ,'show',base+':dist/'+f],{maxBuffer:1e8}):await readFile(D+f))}
 const m=await modulo('relieve.js','?transversal='+(base||'hoy'));await m.cargarRelieve();return m
}
export async function ladeadas(zona,base){
 const {asignarNiveles}=await modulo('desniveles.js'),{sectorUrbano}=await modulo('urbana.js'),peso=new Set(),celdas=new Set(),puntos=[]
 for(const [gz,g0,,p] of JSON.parse(gunzipSync(readFileSync(RAIZ+`source/cruces/datos/relieve_${zona}.json.gz`))))p.forEach((w,k)=>{if(!w)return;peso.add((g0+k)+','+gz);celdas.add(floor(((g0+k)*8+128)/256)+'_'+floor((gz*8-115+243)/256))})
 for(const id of celdas){
  const f=D+'ciudad/'+(sectorUrbano(...id.split('_').map(Number))?'urbana/':'')+id+'.bin'
  if(!existsSync(f))continue
  const vias=JSON.parse(gunzipSync(readFileSync(f)))[0];asignarNiveles(vias,id)
  for(const v of vias){
   if(abs(v[6]||0)>=2)continue
   for(let i=1;i<v[3].length;i++){
    const [a,b]=v[3][i-1].map(q=>q/10),[c,d]=v[3][i].map(q=>q/10),L=hypot(c-a,d-b)
    if(L<.1)continue
    for(let s=0;s<=L;s+=4){const x=a+(c-a)*s/L,z=b+(d-b)*s/L;if(peso.has(round(x/8)+','+round((z+115)/8)))puntos.push([x,z,-(d-b)/L*v[0]/100,(c-a)/L*v[0]/100,v[2]])}
   }
  }
 }
 const mide=async m=>{const r=[];for(const [x,z,u,w] of puntos){await m.cargarPagina(x,z);r.push(abs(m.altura(x+u,z+w)-m.altura(x-u,z-w))/(2*hypot(u,w)))}return r}
 const antes=base?await mide(await suelo(base)):puntos.map(()=>0),hoy=await mide(await suelo())
 const malos=puntos.map((p,i)=>[+(hoy[i]*100).toFixed(1),+(antes[i]*100).toFixed(1),p[4],round(p[0]),round(p[1])]).filter(([h,a])=>h>TOPE*100&&!(base&&a>TOPE*100)).sort((a,b)=>b[0]-a[0])
 return {medidos:puntos.length,sobreTope:[antes,hoy].map(l=>l.filter(q=>q>TOPE).length),malos}
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const b=process.argv.indexOf('--base'),r=await ladeadas(process.argv[2],b>0?process.argv[b+1]:null)
 console.log(r.medidos,'puntos; más de',TOPE*100,'% de lado a lado:',b>0?r.sobreTope[0]+' antes,':'',r.sobreTope[1],'ahora')
 const j=[];for(const m of r.malos)if(j.every(q=>hypot(q[3]-m[3],q[4]-m[4])>30))j.push(m)
 for(const m of j)console.log(' ',m[0]+' % (antes '+m[1]+')',...m.slice(2))
}
