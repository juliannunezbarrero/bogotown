// python source/consultar_sitios.py CARPETA && node source/sitios.mjs CARPETA
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {interiorMapa} from '../dist/cobertura.js'
const raiz=new URL('../dist/ciudad/',import.meta.url)
const leer=r=>JSON.parse(gunzipSync(readFileSync(new URL(r+'.bin',raiz))))
const atlas=new Map(),archivos=new Map(),vias=[],sitios=[]
const clave=(x,z)=>Math.floor(x/80)*10000+Math.floor(z/80)
function incluir(nombre,x,z,u,v){
 const a=u-x,b=v-z,l=a*a+b*b
 if(!l)return
 const s={nombre,x,z,a,b,l}
 for(let i=Math.floor(Math.min(x,u)/80);i<=Math.floor(Math.max(x,u)/80);i++)
 for(let j=Math.floor(Math.min(z,v)/80);j<=Math.floor(Math.max(z,v)/80);j++){
  const k=i*10000+j
  if(!atlas.has(k))atlas.set(k,[])
  atlas.get(k).push(s)
 }
}
function cercana(x,z,radio,nombre){
 let d=radio**2,mejor
 const n=Math.ceil(radio/80),k=clave(x,z)
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const s of atlas.get(k+i*10000+j)||[]){
  if(nombre&&s.nombre!==nombre)continue
  const t=Math.min(1,Math.max(0,((x-s.x)*s.a+(z-s.z)*s.b)/s.l))
  const u=s.x+t*s.a,v=s.z+t*s.b,r=(x-u)**2+(z-v)**2
  if(r<d){mejor=s;d=r}
 }
 return mejor
}
for(const ruta of ['atlas','atlasNorte','urbana/atlas']){
 for(const [,nombre,r] of leer(ruta)[0])for(let j=1;j<r.length;j++)incluir(nombre,...r[j-1],...r[j])
}
// Las celdas 3D tienen mayor detalle que el atlas. Añadir únicamente segmentos ausentes.
for(const zona of ['','norte/','urbana/'])for(const f of readdirSync(new URL(zona,raiz)).sort()){
 if(/^-?\d+_-?\d+\.bin$/.test(f))archivos.set(f,zona+f.slice(0,-4))
}
for(const ruta of archivos.values())for(const [,tipo,nombre,r] of leer(ruta)[0]){
 for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1].map(v=>v/10),[u,v]=r[i].map(v=>v/10)
  if(Math.hypot(x-u,z-v)<2||!interiorMapa((x+u)/2,(z+v)/2)||cercana((x+u)/2,(z+v)/2,2,nombre))continue
  vias.push([tipo,nombre,[[x,z],[u,v]]])
  incluir(nombre,x,z,u,v)
 }
}
const nombres=new Map()
for(let i=0;i<3;i++){
 const datos=JSON.parse(readFileSync(join(process.argv[2],'sitios'+i+'.json')))
 for(const q of datos.elements){
  const t=q.tags,nombre=t.name.trim(),{lat,lon}=q.center||q
  if(!nombre||nombre.length>110||/^(private|no)$/.test(t.access))continue
  const n=(lat-4.6771797)*110585,e=(lon+74.0526848)*110954
  const x=Math.round(-.4579*n+.889*e),z=Math.round(-.889*n-.4579*e)
  if(!interiorMapa(x,z,8)||!cercana(x,z,115))continue
  const llave=nombre.toLowerCase()
  if(!nombres.has(llave))nombres.set(llave,[])
  const previos=nombres.get(llave)
  if(previos.some(([a,b])=>Math.hypot(a-x,b-z)<100))continue
  previos.push([x,z])
  const tipo=t.tourism||t.amenity||t.shop||t.leisure||t.railway||t.aeroway
  sitios.push([nombre,tipo,x,z])
 }
}
console.log(vias.length,sitios.length,Array.from(new Set(sitios.map(s=>s[1]))))
writeFileSync(new URL('sitios.bin',raiz),gzipSync(JSON.stringify([vias,sitios]),{level:9}))
