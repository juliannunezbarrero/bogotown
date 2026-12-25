// La calle bajo la Línea 1 sale completa y con nombre en el mapa, en el minimapa y en el letrero de la vía.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {ejeCompletoMetro,largoMetro,puntoMetro,sectoresMetro,obstaculosMetro} from '../dist/metro.js'
const {hypot,max,min,abs}=Math
const atlas=n=>JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+n+'.bin',import.meta.url))))[0]
const vias=['atlas','atlasNorte','urbana/atlas'].flatMap(atlas),rejilla=new Map(),M=40
for(const [,nombre,p] of vias)for(let i=1;i<p.length;i++){
 const [x,z]=p[i-1],[X,Z]=p[i],l=hypot(X-x,Z-z)
 if(l<1)continue
 for(let k=0;k<=l/M+1;k++){
  const t=min(1,k*M/l),id=Math.floor((x+t*(X-x))/M)+'_'+Math.floor((z+t*(Z-z))/M)
  if(!rejilla.has(id))rejilla.set(id,new Set());rejilla.get(id).add({nombre,x,z,u:(X-x)/l,v:(Z-z)/l,l})
 }
}
// Distancia a la vía paralela más cercana, y su nombre.
function paralela(s){
 const {x,z,a}=puntoMetro(s),u=-Math.sin(a),v=Math.cos(a),i=Math.floor(x/M),j=Math.floor(z/M);let d=99,nombre=''
 for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)for(const e of rejilla.get((i+a)+'_'+(j+b))??[]){
  if(abs(e.u*u+e.v*v)<.8)continue
  const t=max(0,min(e.l,(x-e.x)*e.u+(z-e.z)*e.v)),q=hypot(x-e.x-t*e.u,z-e.z-t*e.v)
  if(q<d){d=q;nombre=e.nombre}
 }
 return [d,nombre]
}
// Sin calle al lado en la realidad (OSM, 19-dic-2026): el ramal del patio (0 a 1.660 m), el cruce de la
// Transversal 78H, y la estación Boyacá, las glorietas de Puente Aranda y de la calle 8 Sur y el puente sobre
// la 30, donde las calzadas abren y pasan a 25 o 60 m del eje.
const abiertas=[[5440,5470],[7820,8160],[10690,10795],[12595,12720],[13080,13200]]
const sinVia=[];let caracas=0,tramos=0
for(let s=1660;s<largoMetro-40;s+=10){
 const [d,nombre]=paralela(s)
 if(d>24&&!abiertas.some(([a,b])=>s>=a&&s<=b))sinVia.push([s,Math.round(d),...Object.values(puntoMetro(s)).slice(0,2).map(Math.round)])
 if(s>14800&&s<23400){tramos++;if(d<24&&nombre==='Avenida Caracas')caracas++}
}
assert.deepEqual(sinVia,[],'Tramos del metro sin vía cerca en el mapa: '+JSON.stringify(sinVia.slice(0,12)))
assert.ok(caracas>tramos*.97,'La Caracas sale con su nombre en '+caracas+' de '+tramos)
// Minimapa y letrero leen el mismo eje.
const {nombreTroncal,pintarTroncal}=await import('../dist/viasTroncal.js')
assert.equal(nombreTroncal(1155,7800,30),'Avenida Caracas');assert.equal(nombreTroncal(1300,7800,3),null);assert.equal(nombreTroncal(1155,7800,-3.1),null)
const trazos=[],ctx={beginPath(){trazos.push(0)},lineTo(){trazos[trazos.length-1]++},stroke(){}}
assert.ok(pintarTroncal(ctx,1140,7800,90,{}).length>=2&&trazos.length>=4);assert.equal(pintarTroncal(ctx,-3000,0,90,{}).length,0)
// La calzada nueva de la 43 Sur queda libre de pilas, frentes y edificios del metro.
const calzada=vias=>vias.filter(v=>v[2]==='Avenida Calle 43 Sur'&&(v[0]===238||v[0]===300))
let revisados=0
for(const id of sectoresMetro){
 const [i,j]=id.split('_').map(Number);if(i>-36||i<-43)continue
 const d=JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url))))
 obstaculosMetro(id,ring=>{
  for(const [w,,,p] of calzada(d[0]))for(let k=1;k<p.length;k++)for(let t=0;t<=1;t+=.05){
   const x=(p[k-1][0]+t*(p[k][0]-p[k-1][0]))/10,z=(p[k-1][1]+t*(p[k][1]-p[k-1][1]))/10
   for(let q=0;q<ring.length;q++){
    const [a,b]=ring[q],[c,e]=ring[(q+1)%ring.length],l=(c-a)**2+(e-b)**2,f=max(0,min(1,((x-a)*(c-a)+(z-b)*(e-b))/l))
    assert.ok(hypot(x-a-f*(c-a),z-b-f*(e-b))>w/100,`Obra del metro sobre la calzada en ${id} (${x},${z})`);revisados++
   }
  }
 })
}
assert.ok(revisados>1000)
console.log('Vías del metro:',ejeCompletoMetro.length,'puntos de eje, ningún tramo sin vía; Caracas con nombre en',caracas,'de',tramos)
