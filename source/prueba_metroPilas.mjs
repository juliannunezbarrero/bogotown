// Ninguna pila de la Línea 1 cae sobre una calzada, las luces son creíbles y el tráfico pasa a lado y lado sin chocar.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectoresMetro,datosSectorMetro,estacionesMetro,puenteNQSMetro,obstaculosMetro,puntoMetro} from '../dist/metro.js'
import {invasionTM} from '../dist/carrilTM.js'
import {andenTM} from '../dist/pisoTM.js'
const {abs,atan2,cos,floor,hypot,max,min,round,sin}=Math,RAIZ=new URL('../dist/ciudad/',import.meta.url),memoria=new Map()
function celda(id){
 if(!memoria.has(id)){let d=[[],[],[]];for(const s of ['','norte/','urbana/']){const f=new URL(s+id+'.bin',RAIZ);if(existsSync(f)){d=JSON.parse(gunzipSync(readFileSync(f)));break}}memoria.set(id,d)}
 return memoria.get(id)
}
const de=(x,z)=>[floor((x+128)/256),floor((z+243)/256)]
const vecinas=(x,z,k)=>{const [i,j]=de(x,z),r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)r.push(...celda((i+a)+'_'+(j+b))[k]);return r}
const alTramo=(x,z,[a,b],[c,d])=>{const l=(c-a)**2+(d-b)**2||1,t=max(0,min(1,((x-a)*(c-a)+(z-b)*(d-b))/l));return hypot(x-a-t*(c-a),z-b-t*(d-b))}
const dentro=(x,z,r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const metros=p=>p.map(q=>[q[0]/10,q[1]/10]),aRas=v=>!v[5]&&!v[6]
// --- 1. Pilas: la base (1,14 m del centro) libre de asfalto, troncal, estación y predios.
const pilas=sectoresMetro.flatMap(id=>datosSectorMetro(id).pilas).sort((a,b)=>a.s-b.s),mal=[]
for(const {x,z,s} of pilas){
 for(const v of vecinas(x,z,0).filter(aRas)){const p=metros(v[3]);for(let i=1;i<p.length;i++)if(alTramo(x,z,p[i-1],p[i])<v[0]/100+1.14){mal.push([round(s),v[2]]);break}}
 if(!puenteNQSMetro.includes(s)&&(invasionTM(x,z,1)||andenTM(x,z,1)))mal.push([round(s),'TransMilenio'])
}
assert.deepEqual(mal,[],mal.length+' pilas sobre una calzada, de '+pilas.length)
// --- 2. Luces. Hasta 45 m, salvo donde lo impide lo que hay abajo: el puente de la 30 (159 m reales) y los sitios
// donde el carril o la estación de TransMilenio ocupan toda la franja en que cabe la pila.
let mayor=0;const largas=[]
for(let i=1;i<pilas.length;i++){
 const a=pilas[i-1].s,b=pilas[i].s,l=b-a
 if(a===puenteNQSMetro[0])continue
 if(l<=45){mayor=max(mayor,l);continue}
 let libre=0
 for(let s=a+16;s<=b-16;s++)if([0,-1.35,1.35,-2.3,2.3,-3.25,3.25].some(k=>{const {x,z}=puntoMetro(s,k);return !invasionTM(x,z,1.32)&&!andenTM(x,z,1.32)}))libre++
 largas.push([round(a),round(l),libre])
}
// 22860: además de la estación Calle 72, el paso inferior de la 72.
assert.deepEqual(largas.filter(([a,,libre])=>libre>2&&a!==22860),[],'Luces de más de 45 m sin una estación ni un carril que las explique')
// --- 3. Las calzadas corridas guardan su ancho, no doblan en seco y no pisan predios.
const TRAMOS=[[3760,4330],[5330,5570],[7540,7790],[8060,8960],[11690,12000],[12600,14760]],revisadas=new Set(),quiebres=[],choques=[]
const solidos=new Map(),{obstaculosObrasMetro}=await import('../dist/metroObras.js')
const obstaculos=(x,z)=>{const [i,j]=de(x,z),r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const id=(i+a)+'_'+(j+b);if(!solidos.has(id)){const l=[];obstaculosMetro(id,p=>l.push(p));obstaculosObrasMetro(id,p=>l.push(p));solidos.set(id,l)}r.push(...solidos.get(id))}return r}
let carros=0
for(const [a,b] of TRAMOS)for(let s=a;s<b;s+=20){
 const c=puntoMetro(s)
 for(const v of vecinas(c.x,c.z,0).filter(aRas)){
  const p=metros(v[3]),k=v[2]+p[0]+p.at(-1)
  if(revisadas.has(k)||!p.some((q,i)=>i&&alTramo(c.x,c.z,p[i-1],q)<16))continue
  revisadas.add(k);const w=v[0]/100
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[X,Z]=p[i],l=hypot(X-x,Z-z);if(l<.3)continue
   const u=(X-x)/l,w2=(Z-z)/l
   if(i>1&&w>=5){const [o,e]=p[i-2],m=hypot(x-o,z-e);if(m>4&&l>4&&((x-o)*u+(z-e)*w2)/m<.86&&!/Vía local|Transversal|Carrera/.test(v[2]))quiebres.push([v[2],x,z])}
   // Un carro de 4,6 por 1,9 m por cada carril, y de vuelta si es de doble sentido.
   for(let d=1;d<l;d+=2)for(const lado of w>=5?[-w*2/3,0,w*2/3]:w>3?[-w/2,w/2]:[0]){
    const cx=x+u*d-w2*lado,cz=z+w2*d+u*lado;carros++
    for(const r of obstaculos(cx,cz)){
     if(abs(r[0][0]-cx)+abs(r[0][1]-cz)>60)continue
     if([[-2.3,-.95],[-2.3,.95],[2.3,-.95],[2.3,.95],[0,0],[0,.95],[0,-.95]].some(([f,g])=>dentro(cx+u*f-w2*g,cz+w2*f+u*g,r))||r.some(([X,Z])=>abs((X-cx)*u+(Z-cz)*w2)<2.3&&abs((Z-cz)*u-(X-cx)*w2)<.95)){choques.push([v[2],round(cx),round(cz)]);break}
    }
   }
  }
 }
}
assert.deepEqual(choques.slice(0,8),[],choques.length+' poses de carro contra pilas u obras')
assert.deepEqual(quiebres,[],'Calzadas con un quiebre de más de 30 grados')
// --- 4. Se puede ir y volver de la 30 a la Caracas por la 8 Sur y la Calle 1, siguiendo el sentido de cada vía.
const nudos=new Map(),n=q=>round(q[0]*10)+','+round(q[1]*10)
for(let i=-7;i<=5;i++)for(let j=38;j<=43;j++)for(const v of celda(i+'_'+j)[0]){const p=metros(v[3]);for(let k=1;k<p.length;k++)for(const [a,b] of v[4]?[[p[k-1],p[k]]]:[[p[k-1],p[k]],[p[k],p[k-1]]]){if(!nudos.has(n(a)))nudos.set(n(a),{q:a,a:[]});if(!nudos.has(n(b)))nudos.set(n(b),{q:b,a:[]});nudos.get(n(a)).a.push([n(b),hypot(a[0]-b[0],a[1]-b[1]),v[2]])}}
const cerca=(s,l)=>{const c=puntoMetro(s,l);let m=[1e9];for(const [k,{q}] of nudos){const d=hypot(q[0]-c.x,q[1]-c.z);if(d<m[0])m=[d,k]}return m[1]}
function camino(desde,hasta){
 const d=new Map([[desde,0]]),cola=[desde]
 while(cola.length){cola.sort((a,b)=>d.get(a)-d.get(b));const k=cola.shift();if(k===hasta)return d.get(k);for(const [t,l] of nudos.get(k).a)if(d.get(k)+l<(d.get(t)??1e9)){d.set(t,d.get(k)+l);if(!cola.includes(t))cola.push(t)}}
 return Infinity
}
const ida=camino(cerca(12720,7),cerca(14380,7)),vuelta=camino(cerca(14380,-7),cerca(12720,-14))
assert.ok(ida<2300&&vuelta<2300,`De la 30 a la Caracas: ida ${round(ida)} m, vuelta ${round(vuelta)} m`)
console.log(`${pilas.length} pilas, 0 sobre calzada; luz corriente hasta ${mayor.toFixed(0)} m y ${largas.length} largas por TransMilenio; ${carros} poses de carro sin choque; ida ${round(ida)} m y vuelta ${round(vuelta)} m`)
