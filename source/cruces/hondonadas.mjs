// Calles a ras que se meten en una zanja del relieve dentro de las franjas de source/cruces.
//   node source/cruces/hondonadas.mjs [--base <commit>]   (con --base compara con el suelo de ese commit)
// IDECA trae hundidos canales, ríos y pasos: la calle que los cruza sin puente en el juego baja al
// cauce. Mide cuánto se hunde cada calle bajo la cuerda entre dos puntos a 28 m (y a 14 m, para las
// cortas), y junta en una sola las que quedan a menos de 40 m.
import {readFile} from 'node:fs/promises'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {pathToFileURL,fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),D=RAIZ+'dist/',{round,hypot,floor}=Math
// import() quiere una URL file://, no una ruta del sistema: en Windows «C:\…» le parece el servidor «c:».
const modulo=(n,cola='')=>import(pathToFileURL(D+n).href+cola)
export const TOPE=1.2
async function suelo(base){
 globalThis.fetch=async p=>{const f=String(p).split('?')[0];return new Response(base&&f.includes('mdt')?execFileSync('git',['-C',RAIZ,'show',base+':dist/'+f],{maxBuffer:1e8}):await readFile(D+f))}
 const m=await modulo('relieve.js','?'+(base||'hoy'));await m.cargarRelieve();return m
}
// `cuales` deja sólo algunas zonas: recibe el nombre.
export async function hondonadas(base,cuales=()=>true){
 const {asignarNiveles}=await modulo('desniveles.js'),{sectorUrbano}=await modulo('urbana.js'),m=await suelo(base)
 const peso=new Map(),datos=RAIZ+'source/cruces/datos/'
 for(const f of readdirSync(datos))if(/^relieve_.*\.gz$/.test(f)&&cuales(f.slice(8,-8)))for(const [gz,g0,,p] of JSON.parse(gunzipSync(readFileSync(datos+f))))p.forEach((w,k)=>peso.set((g0+k)+','+gz,Math.max(w,peso.get((g0+k)+','+gz)??0)))
 const celdas=new Set([...peso.keys()].map(k=>{const [a,b]=k.split(',').map(Number);return floor((a*8+128)/256)+'_'+floor((b*8-115+243)/256)})),r=[]
 for(const id of [...celdas].sort((a,b)=>a.split('_')[0]-b.split('_')[0]||a.split('_')[1]-b.split('_')[1])){
  const f=D+'ciudad/'+(sectorUrbano(...id.split('_').map(Number))?'urbana/':'')+id+'.bin'
  if(!existsSync(f))continue
  const vias=JSON.parse(gunzipSync(readFileSync(f)))[0];asignarNiveles(vias,id)
  for(const v of vias){
   if(Math.abs(v[6]||0)>=2)continue
   const p=v[3].map(q=>[q[0]/10,q[1]/10]),y=[]
   let s=0,n=0
   for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],L=hypot(c-a,d-b);while(L&&n<=s+L){const t=(n-s)/L,x=a+(c-a)*t,z=b+(d-b)*t;await m.cargarPagina(x,z);y.push([x,z,m.altura(x,z)]);n+=4}s+=L}
   for(const k of [7,4])for(let i=k;i<y.length-k;i++){
    const h=(y[i-k][2]+y[i+k][2])/2-y[i][2],[x,z]=y[i]
    if(h>TOPE&&peso.has(round(x/8)+','+round((z+115)/8)))r.push([round(x),round(z),+h.toFixed(1),v[2]])
   }
  }
 }
 const juntas=[];for(const a of r.sort((a,b)=>b[2]-a[2]))if(juntas.every(b=>hypot(a[0]-b[0],a[1]-b[1])>40))juntas.push(a)
 return juntas
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const b=process.argv[process.argv.indexOf('--base')+1],viejas=process.argv.includes('--base')?await hondonadas(b):null,hoy=await hondonadas()
 console.log('Hondonadas de más de',TOPE,'m en calles a ras:',viejas?viejas.length+' antes,':'',hoy.length,'ahora')
 for(const h of hoy)console.log(' ',h.join(' · '))
}
