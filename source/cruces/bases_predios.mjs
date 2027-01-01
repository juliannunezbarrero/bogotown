// Desnivel del suelo bajo cada predio de una zona de source/cruces, antes y después de cambiar el relieve.
//   node source/cruces/bases_predios.mjs <zona> --base <commit>
// Los edificios genéricos se apoyan entre la cota baja y la alta de su huella: si ese desnivel crece, se entierran
// por un lado y quedan en el aire por el otro. Lista los que empeoran más de 0,5 m.
import {readFile} from 'node:fs/promises'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import {pathToFileURL,fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),D=RAIZ+'dist/',[,,zona,,base='HEAD']=process.argv,{round,floor,min,max}=Math
// import() quiere una URL file://, no una ruta del sistema: en Windows «C:\…» le parece el servidor «c:».
const modulo=(n,cola='')=>import(pathToFileURL(D+n).href+cola)
async function suelo(b){
 globalThis.fetch=async p=>{const f=String(p).split('?')[0];return new Response(b&&f.includes('mdt')?execFileSync('git',['-C',RAIZ,'show',b+':dist/'+f],{maxBuffer:1e8}):await readFile(D+f))}
 const m=await modulo('relieve.js','?bases='+(b||'hoy'));await m.cargarRelieve();return m
}
const {sectorUrbano}=await modulo('urbana.js'),peso=new Set(),celdas=new Set(),predios=[]
for(const [gz,g0,,p] of JSON.parse(gunzipSync(readFileSync(RAIZ+`source/cruces/datos/relieve_${zona}.json.gz`))))p.forEach((w,k)=>{if(w){peso.add((g0+k)+','+gz);celdas.add(floor(((g0+k)*8+128)/256)+'_'+floor((gz*8-115+243)/256))}})
for(const id of celdas){
 const f=D+'ciudad/'+(sectorUrbano(...id.split('_').map(Number))?'urbana/':'')+id+'.bin'
 if(existsSync(f))for(const [p,,,r] of JSON.parse(gunzipSync(readFileSync(f)))[1]){const q=r.map(a=>a.map(v=>v/10));if(q.some(([x,z])=>peso.has(round(x/8)+','+round((z+115)/8))))predios.push([p,q])}
}
const mide=async m=>{const r=[];for(const [,q] of predios){let a=1e9,b=-1e9;for(const [x,z] of q){await m.cargarPagina(x,z);const y=m.altura(x,z);a=min(a,y);b=max(b,y)}r.push(b-a)}return r}
const antes=await mide(await suelo(base)),hoy=await mide(await suelo()),media=l=>(l.reduce((a,b)=>a+b,0)/l.length).toFixed(2)
console.log(predios.length,'predios; desnivel medio bajo la huella',media(antes),'antes,',media(hoy),'ahora; con más de 1,5 m:',antes.filter(v=>v>1.5).length,'antes,',hoy.filter(v=>v>1.5).length,'ahora')
predios.map(([p,q],i)=>[p,round(q[0][0]),round(q[0][1]),+antes[i].toFixed(2),+hoy[i].toFixed(2)]).filter(q=>q[4]-q[3]>.5).sort((a,b)=>b[4]-a[4]).slice(0,20).forEach(q=>console.log(' ',...q))
