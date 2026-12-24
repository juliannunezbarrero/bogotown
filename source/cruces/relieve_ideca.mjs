// Cambia el relieve SRTM por el MDT 2025 de IDECA en la franja de cada zona de source/cruces.
//
//   uv run -q --with numpy,scipy,pillow python source/cruces/relieve_ideca.py <zona>   (sólo si cambia franja_<zona>.json)
//   node source/cruces/relieve_ideca.mjs [--medir] [zona ...]   (sin zonas, todas)
//
// Las páginas urbanas (dist/ciudad/urbana/mdt) venían de SRTM, del año 2000: 30 m por píxel y
// con los puentes y edificios convertidos en lomas. Sobre la 30 el suelo subía hasta 8 m en cada
// cruce. Las páginas de IDECA (paginaUrbana falso) no se tocan, ni las muestras que comparten con
// una urbana: los solapes siguen iguales. La excepción es la zona cuya franja diga "sobreIdeca":true:
// el canal Córdoba, donde la página -4_-4 quedó con las filas corridas hasta 130 m al occidente. Escribe las cotas de cada relieve_<zona>.json.gz tal como
// vienen y, donde dos zonas se pisan, manda el mayor peso: el orden no importa.
// base_<zona>.json.gz guarda, por muestra, la cota que había y la que se escribió. Si el suelo ya
// no es el que dejó este guion (otra base, por ejemplo IDECA en toda la ciudad), se funde con el
// nuevo. No va en source/datos/mdt_*_original.json porque sobre ese relieve rasante_tableros.mjs
// conserva las cotas absolutas, y aquí lo viejo es falso.
import {existsSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {RAIZ,N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const DATOS=join(RAIZ,'source/cruces/datos'),{round,abs,max,floor,ceil}=Math
const leer=f=>JSON.parse(gunzipSync(readFileSync(join(DATOS,f))))
const clave=(gx,gz)=>gx+','+gz
// zonas: {nombre:[[gz,gx,cotas,pesos]]}; bases: {nombre:[[gz,gx,[cota previa...],[cota escrita...]]]}
// solas: escribir sólo las muestras de esas zonas. El peso y la cota previa se miran contra todas, para que
// regenerar una zona no borre a la vecina que la pisa.
export function fundir(paginas,zonas,bases={},sobreIdeca=new Set(),solas=null){
 const donde=new Map(paginas.map(p=>[p.u+'_'+p.v,p]))
 // Una muestra aparece hasta en cuatro páginas (solapan 3 a cada lado).
 const sitios=(gx,gz)=>{
  const r=[]
  for(let v=floor((gz-51)/96);v<=ceil((gz+51)/96);v++)for(let u=floor((gx-51)/96);u<=ceil((gx+51)/96);u++){
   const i=gx+51-u*96,j=gz+51-v*96,p=donde.get(u+'_'+v)
   if(p&&i>=0&&i<N&&j>=0&&j<N)r.push([p,j*N+i])
  }
  return r
 }
 const previa=new Map(),nueva=new Map(),tocadas=new Set()
 for(const filas of Object.values(bases))for(const [gz,g0,a,b] of filas)a.forEach((c,k)=>{
  if(c===null)return
  const id=clave(g0+k,gz)
  if(!previa.has(id))previa.set(id,[])
  previa.get(id).push([c,b[k]])
 })
 const propias=solas&&new Set(solas.flatMap(z=>(zonas[z]??[]).flatMap(([gz,g0,cotas])=>cotas.map((_,k)=>clave(g0+k,gz)))))
 let deIdeca=0,cambios=0,mayor=0,suma=0
 for(const [zona,filas] of Object.entries(zonas))for(const [gz,g0,cotas,pesos] of filas)cotas.forEach((c,k)=>{
  const id=clave(g0+k,gz),w=pesos[k]
  if(propias&&!propias.has(id))return
  const n=nueva.get(id)
  if(n){if(w>n.w){n.c=c;n.w=w}return}
  const s=sitios(g0+k,gz)
  if(!s.length)return
  if(!sobreIdeca.has(zona)&&s.some(([p])=>!p.urbana)){deIdeca++;return}
  const hay=s[0][0].q[s[0][1]]
  nueva.set(id,{c,w,s,a:previa.get(id)?.find(q=>q[1]===hay)?.[0]??hay})
 })
 for(const n of nueva.values()){
  n.v=round(n.a+(n.c-n.a)*n.w/255);suma+=abs(n.v-n.a);mayor=max(mayor,abs(n.v-n.a))
  for(const [p,k] of n.s)if(p.q[k]!==n.v){p.q[k]=n.v;tocadas.add(p);cambios++}
 }
 const guardar=Object.fromEntries(Object.entries(zonas).map(([z,filas])=>[z,filas.map(([gz,g0,cotas])=>{
  const n=cotas.map((_,k)=>nueva.get(clave(g0+k,gz)))
  return [gz,g0,n.map(q=>q?.a??null),n.map(q=>q?.v??null)]
 })]))
 return {tocadas,bases:guardar,informe:{zonas:Object.keys(zonas),muestras:nueva.size,deIdeca,cambios,paginas:tocadas.size,diferenciaMedia:+(suma/nueva.size/40).toFixed(2),mayor:mayor/40}}
}
export function leerZonas(){
 const zonas={},bases={},sobre=new Set()
 for(const f of readdirSync(DATOS).sort()){
  const z=/^relieve_(.+)\.json\.gz$/.exec(f)?.[1]
  if(!z)continue
  zonas[z]=leer(f)
  const franja=join(DATOS,`franja_${z}.json`)
  if(existsSync(franja)&&JSON.parse(readFileSync(franja)).sobreIdeca)sobre.add(z)
  if(existsSync(join(DATOS,`base_${z}.json.gz`)))bases[z]=leer(`base_${z}.json.gz`)
 }
 return [zonas,bases,sobre]
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const [zonas,bases,sobre]=leerZonas(),sola=process.argv.slice(2).filter(a=>a!=='--medir')
 for(const z of sola)if(!zonas[z])throw Error('No existe la zona '+z)
 const r=fundir(leerPaginas(),zonas,bases,sobre,sola.length?sola:null)
 if(!process.argv.includes('--medir')){
  for(const p of r.tocadas)guardarMatriz(p.ruta,p.q,N,N)
  for(const [z,b] of Object.entries(r.bases))if(!sola.length||sola.includes(z))writeFileSync(join(DATOS,`base_${z}.json.gz`),gzipSync(JSON.stringify(b),{level:9}))
 }
 console.log(r.informe)
}
