// Busca vacíos en el borde del mapa: desde un punto a pie, rayos en redondo por el suelo de las cuadras y, donde se acaban,
// por la malla de los cerros tal como la dibujan dist/cerros.js y dist/topografia.js: se descarta a menos de 215 m del ojo
// y se hunde hasta 21 m entre 145 y 380 m. Entre lo último que tapa el suelo y lo primero que muestra la malla no hay nada.
// Sólo mira suelo: los edificios y los árboles pueden tapar parte.
//   node source/delicias/huecos.mjs [--sin 8_16] [z norte] [z sur]     lista por celda que falta entre las calles 72 y 45
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const RAIZ=new URL('../../',import.meta.url)
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],new URL('dist/',RAIZ))))
const {altura,lejana,cargarRelieve,cargarPagina}=await import('../../dist/relieve.js'),{enMapa}=await import('../../dist/cobertura.js')
export {altura,cargarPagina,cargarRelieve}
await cargarRelieve()
export const celdaDe=(x,z)=>Math.round(x/256)+'_'+Math.round((z+115)/256)
const suave=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
// Grados de vacío en una dirección, la celda que falta y a qué distancia. `sin` finge que una celda no existe.
export function vacio(x,z,a,ojo=1.65,sin=null){
 const u=Math.sin(a),v=-Math.cos(a),y=altura(x,z)+ojo;let tope=-2,falta=null,lejos=0
 for(let d=4;d<1500;d+=d<400?4:12){
  const X=x+u*d,Z=z+v*d,id=celdaDe(X,Z),hay=enMapa(X,Z)&&id!==sin
  if(hay){tope=Math.max(tope,Math.atan2(altura(X,Z)-y,d));if(falta)return null;continue}
  falta??=(lejos=d,id)
  if(d<215)continue
  const m=Math.atan2(lejana(X,Z)-.15-21*(1-suave((d-145)/235))-y,d)
  return m>tope?{grados:(m-tope)*180/Math.PI,celda:falta,d:lejos}:null
 }
 return null
}
export function peor(x,z,ojo,sin){
 let p=null,n=0
 for(let k=0;k<72;k++){const h=vacio(x,z,k*Math.PI/36,ojo,sin);if(h&&h.grados>1){n++;if(!p||h.grados>p.grados)p={...h,rumbo:+(k*Math.PI/36).toFixed(2)}}}
 return p&&{...p,ancho:n*5}
}
// Las páginas de relieve de la ladera: sin ellas altura() responde con la malla lejana.
export async function paginas(norte,sur){for(let x=1300;x<3200;x+=300)for(let z=norte-600;z<=sur+600;z+=300)await cargarPagina(x,z).catch(()=>{})}
export function vias(id){
 const c=['urbana/','norte/',''].map(c=>new URL('dist/ciudad/'+c+id+'.bin',RAIZ)).find(existsSync)
 return c?JSON.parse(gunzipSync(readFileSync(c)))[0].map(v=>[v[2],v[3].map(([x,z])=>[x/10,z/10])]):[]
}
if(import.meta.url==='file://'+process.argv[1]){
 const a=process.argv.slice(2),k=a.indexOf('--sin'),sin=k<0?null:a.splice(k,2)[1],[norte,sur]=[+(a[0]??2285),+(a[1]??5230)],lista=new Map()
 await paginas(norte,sur)
 for(let j=Math.floor((norte+243)/256);j<=Math.floor((sur+243)/256);j++)for(let i=5;i<=12;i++){
  if(i+'_'+j===sin)continue
  const v=vias(i+'_'+j);if(!v.length)continue
  for(const [n,r] of v)for(let q=1;q<r.length;q++){
   const [x0,z0]=r[q-1],[x1,z1]=r[q],l=Math.hypot(x1-x0,z1-z0),m=Math.max(1,Math.round(l/15))
   for(let s=0;s<m;s++){
    const x=x0+(x1-x0)*(s+.5)/m,z=z0+(z1-z0)*(s+.5)/m;if(z<norte||z>sur)continue
    const h=peor(x,z,1.65,sin);if(!h)continue
    const e=lista.get(h.celda)??{metros:0,grados:0};e.metros+=l/m;if(h.grados>4)e.serios=(e.serios??0)+l/m
    if(h.grados>e.grados)Object.assign(e,{grados:h.grados,via:n,x:Math.round(x),z:Math.round(z),rumbo:h.rumbo,ancho:h.ancho})
    lista.set(h.celda,e)
   }
  }
 }
 for(const [id,e] of [...lista].sort((a,b)=>b[1].metros-a[1].metros))console.log(id,Math.round(e.metros)+' m de vía,',Math.round(e.serios??0)+' m con más de 4°;','peor',e.grados.toFixed(1)+'° de alto y',e.ancho+'° de ancho desde',e.via,`${e.x},${e.z},${e.rumbo},.05`)
}
