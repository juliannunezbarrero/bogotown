// Multicentro: cada edificio en su lote y con su ficha, caras hacia afuera, puertas a las que se llega, nada sobre calzada ni andén y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('multicentro'),D=await cargar('multicentroDatos'),T=await import('../dist/three.module.min.js')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib'),{hypot,max,min}=Math
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={}
for(let i=-1;i<4;i++)for(let j=-14;j<-10;j++){const c=i+'_'+j,d=await abrir(c);if(!d)continue;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])predios[e[0]]=[c,e[3].flat().map(q=>q/10)]}
// Metros libres desde el borde de la calzada; el andén llega a 2,6.
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const en=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
const huellas=Object.values(predios).map(p=>p[1]),ocupado=(x,z)=>huellas.some(r=>en(r,x,z))
let bloques=0,fijos=0
for(const c in D.edificios)for(const id in D.edificios[c]){
 const [tipo,,pisos,ring,cod,atico]=D.edificios[c][id];assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(m.sustituye(+id,c));assert.equal(cod.length,ring.length/2)
 for(let i=0;i<ring.length;i+=2){const r=predios[id][1];let d=99;for(let k=0,j=r.length-2;k<r.length;j=k,k+=2)d=min(d,seg(ring[i],ring[i+1],[r[j],r[j+1]],[r[k],r[k+1]]));assert.ok(d<.3,'fuera del lote '+id)}
 if(tipo==='bloque'){bloques++;assert.ok(pisos>=5);fijos+=cod.filter(k=>k%10===3).length;if(atico)for(let i=0;i<atico.length;i+=2){const X=ring.filter((_,k)=>k%2===0),Z=ring.filter((_,k)=>k%2);assert.ok(atico[i]>=min(...X)-.2&&atico[i]<=max(...X)+.2&&atico[i+1]>=min(...Z)-.2&&atico[i+1]<=max(...Z)+.2)}}
}
// Ningún predio queda dos veces: lo que ya tiene modelo de fotos se conserva, salvo las casas.
{const {rehechos}=await cargar('edificiosFoto'),{readdir}=await import('node:fs/promises'),mios=new Set([D.edificios,D.casas].flatMap(o=>Object.values(o).flatMap(c=>Object.keys(c))))
 for(const f of await readdir(new URL('../dist/edificios/',import.meta.url)))if(/^[012]_-1[1-4]\.bin$/.test(f))for(const id of Object.keys(JSON.parse(gunzipSync(await readFile(new URL('../dist/edificios/'+f,import.meta.url)))).edificios))assert.ok(!mios.has(id)||rehechos.has(+id),'dos modelos en el predio '+id)}
assert.ok(bloques>=65&&fijos>=100,`bloques ${bloques}, puntos fijos ${fijos}`)
// Senderos: por fuera de los edificios y de la calzada. Árboles, muebles y carros, ni en la vía ni en el andén ni en un edificio.
let metros=0;for(const l of Object.values(D.senderos).flat())for(let k=1;k<l.length;k++){const [a,b]=[l[k-1],l[k]],L=hypot(b[0]-a[0],b[1]-a[1]);metros+=L;for(let t=0;t<=1;t+=.25){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;assert.ok(!ocupado(x,z)&&libre(x,z)>.4,'sendero mal puesto '+x+','+z)}}
assert.ok(metros>900,'senderos '+metros)
for(const [x,z] of Object.values(D.arboles).flat())assert.ok(libre(x,z)>2.7&&!ocupado(x,z),'árbol '+x+','+z)
for(const [t,x,z] of Object.values(D.muebles).flat())assert.ok(libre(x,z)>2.7&&!ocupado(x,z),t+' '+x+','+z)
let carros=0;for(const l of m.parqueaderos)for(const c of l.cupos){carros++;for(const s of [-2.4,0,2.4])assert.ok(libre(c.x+c.u*s,c.z+c.v*s)>2.6&&!ocupado(c.x+c.u*s,c.z+c.v*s),'carro sobre andén o edificio '+c.x+','+c.z)}
// Caras: ninguna fachada mira hacia adentro y los pisos y techos miran arriba.
let malas=0,total=0
for(const c in D.edificios)for(const n of [1,2]){
 const caras=[],b={face:(q,p)=>caras.push([q,p]),box(){},rod(){}},anillos=Object.values(D.edificios[c]).map(e=>e[3])
 for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,mats));
 for(const [q,p] of caras){
  const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0])).normalize()
  if(q!=='urbano'&&q!=='glass'||abs(N.y)>.3||p[0][1]>14)continue
  const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length),hay=k=>anillos.some(r=>en(r,C.x+N.x*k,C.z+N.z*k));total++
  if(n===1)assert.notEqual(q,'glass','detalle a media distancia')
  if(hay(.5)&&!hay(-.5))malas++
 }
}
function abs(x){return x<0?-x:x}
assert.ok(total>2000&&!malas,'al revés '+malas+' de '+total)
// Los techos de las casas miran al cielo.
{const c=Object.keys(D.casas)[0],b={face:(q,p,_,uv)=>{if(q==='pielPopular'&&uv[0]>=12*128&&uv[0]<13*128){const [A,B,C]=p.map(v=>new T.Vector3(...v));assert.ok(B.sub(A).cross(C.sub(A)).y>0,'teja al revés');tejas++}},box(){},rod(){}};let tejas=0
 for(const _ of m.dibujar(b,{id:c},2,null,()=>0,T,{...mats,pielPopular:mats.pielPopular??1}));assert.ok(tejas>80,'tejas '+tejas)}
// La losa de los parqueaderos mira al cielo.
{let losas=0;const b={face:(q,p)=>{const [A,B,C]=p.map(v=>new T.Vector3(...v)),N=B.sub(A).cross(C.sub(A));if(q==='concretoFoto'&&p.every(v=>v[1]===.3)){assert.ok(N.y>0,'losa al revés');losas++}},box(){},rod(){}}
 for(const c in D.bahias)for(const _ of m.dibujar(b,{id:c},1,null,()=>0,T,mats));assert.equal(losas,carros)}
// Peso frente a La Cabrera, de donde sale esta rama [lejos, media, cerca].
const antes={'0_-13':[8841,23278,83531],'1_-13':[9224,19610,72992],'0_-12':[10554,23194,67680],'1_-12':[13925,30778,87980],'2_-12':[7682,19542,60361],'0_-11':[14238,28155,67620],'1_-11':[10704,24701,71469],'2_-13':[7172,17619,72539]}
for(const c in antes){const v=[];for(const n of [0,1,2]){const g=await construirSector(c,n);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t));if(n===2){let mios=0;g.traverse(o=>{if(o.isMesh&&o.material===mats.ladrilloFoto)mios++});assert.ok(mios,c+' sigue con los edificios genéricos')}}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>Math.round((t/antes[c][n]-1)*100)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
console.log(bloques,'bloques,',fijos,'puntos fijos,',Math.round(metros),'m de senderos,',carros,'cupos,',total,'caras correctas.');process.exit(0)
