// Puentes peatonales de La Esperanza: Maloka, Sauzalito, Carrera 68D y los dos de Salitre Plaza.
//   node source/esperanza/puentes.mjs     lee puentes.json y las calzadas de las celdas; escribe dist/crucesEsperanza.js
// Mismo formato de pasarelas de source/cruces/68.mjs; dist/crucesZonas.js lo suma como una zona más.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.fetch=async p=>new Response(await readFile(new URL('../../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
for(let x=-4800;x<=-4200;x+=150)for(let z=4950;z<=5450;z+=150)await cargarPagina(x,z)
const {hypot,max,min,ceil,round}=Math,mm=v=>round(v*1000)/1000
const {puentes}=JSON.parse(readFileSync(new URL('puentes.json',import.meta.url)))
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-t*u,z-a[1]-t*v)}
const estorbos=[]
for(let i=-19;i<=-16;i++)for(let j=19;j<=22;j++){
 const f=new URL(`../../dist/ciudad/urbana/${i}_${j}.bin`,import.meta.url);if(!existsSync(f))continue
 const d=JSON.parse(gunzipSync(readFileSync(f))),seg=(p,w)=>{for(let k=1;k<p.length;k++)estorbos.push([p[k-1].map(v=>v/10),p[k].map(v=>v/10),w])}
 for(const v of d[0])if(!v[6])seg(v[3],v[0]/100)
 for(const [t,p] of d[2])if(t===7)seg(p,1.2)
}
const libre=(x,z,r)=>estorbos.every(([a,b,w])=>dseg(x,z,a,b)>w+r)
const medir=e=>e.reduce((s,p,i)=>(s.push(i?s[i-1]+hypot(p[0]-e[i-1][0],p[1]-e[i-1][1]):0),s),[])
function pieza(tipo,ancho,eje,sinColumna=0){
 const s=medir(eje),f=eje.map((q,i)=>{
  if(q[2]!==undefined)return q[2]
  let a=i,b=i;while(eje[a][2]===undefined)a--;while(eje[b][2]===undefined)b++
  return eje[a][2]+(eje[b][2]-eje[a][2])*(s[i]-s[a])/(s[b]-s[a])
 }),puntos=[]
 for(let i=0;i<eje.length;i++){
  const n=i?ceil((s[i]-s[i-1])/4):1
  for(let k=i?1:0;k<=(i?n:0);k++){const t=k/n,a=eje[max(0,i-1)],b=eje[i],m=(u,v)=>u+(v-u)*t;puntos.push([mm(i?m(a[0],b[0]):b[0]),mm(i?m(a[1],b[1]):b[1]),mm(i?m(f[i-1],f[i]):f[0])])}
 }
 const d=medir(puntos),apoyos=[];let ultimo=-9
 for(let k=1;k<puntos.length-1;k++){
  const [x,z,h]=puntos[k]
  if(h<.43||d[k]<sinColumna||d[k]-ultimo<11||!libre(x,z,.75))continue
  // Una columna no atraviesa otro tramo del mismo puente que pase por debajo.
  if(puntos.some(([X,Z,H],i)=>Math.abs(i-k)>3&&H<h-.2&&hypot(X-x,Z-z)<ancho))continue
  apoyos.push(k);ultimo=d[k]
 }
 return [tipo,ancho,puntos,apoyos]
}
const salida=puentes.map(p=>{
 const refs=p.cruza.map(([x,z])=>[x,z,5.72,1])
 if(!p.mastil)return [p.nombre,false,refs,[pieza('footway',p.ancho,p.eje),...(p.otros??[]).map(e=>pieza('footway',p.anchoRampa??p.ancho,e))]]
 const [x,z]=p.mastil;if(!libre(x,z,1.2))throw Error('Mástil en la calzada: '+p.nombre)
 // Las dos piezas nacen en el mástil. La que cruza la calzada cuelga de los tirantes: sin columnas en 28 m.
 const piezas=[p.norte,p.sur].map((e,k)=>pieza('cycleway',3.4,[[x,z,1],...e],e[0][2]===1?28:9))
 const [q,b]=piezas[0][2],l=hypot(b[0]-q[0],b[1]-q[1]),alto=max(...refs.map(([x,z,h])=>altura(x,z)+h))-altura(x,z),w=2.3+.3*alto
 return [p.nombre,false,refs,piezas,[1,-1].map(s=>[mm(q[0]+(b[1]-q[1])/l*w*s),mm(q[1]-(b[0]-q[0])/l*w*s)])]
})
for(const [n,,,piezas,patas=[]] of salida){
 for(const [x,z] of patas)if(!libre(x,z,.45))console.log('PATA EN CALZADA',n,x,z)
 for(const [,,q,ap] of piezas){const d=medir(q);let g=0;for(let i=1;i<q.length;i++){const c=k=>q[k][2]*5.72;g=max(g,Math.abs(c(i)-c(i-1))/(d[i]-d[i-1]))}console.log(n,'·',round(d.at(-1))+' m','apoyos',ap.length,'pendiente máxima',(g*100).toFixed(1)+' %')}
}
writeFileSync(new URL('../../dist/crucesEsperanza.js',import.meta.url),`// Puentes peatonales de Maloka, Sauzalito y Salitre Plaza. Lo escribe source/esperanza/puentes.mjs: no editar a mano.
// Ejes © colaboradores de OpenStreetMap (ODbL).
export const tableros=[],reemplazos={},pasos=[],excavaciones={},niveles={},bordillos={},ejes={}
export const pasarelas=[\n${salida.map(p=>JSON.stringify(p)).join(',\n')}\n]
`)
