// node source/prueba_calle53.mjs — Calle 53 (calle53.js): un dueño por predio, separador con su acabado y sin montar en el carril,
// árboles y gente fuera de la calzada, estación con columnas que chocan, avisos trazados y peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{conjuntoDe,prepararSede,murosSector}=await cargar('sedes')
const {hypot,min,max,abs}=Math,dist=n=>new URL('../dist/'+n,import.meta.url),celdas={},vias=[],casas=[]
for(let i=-26;i<=4;i++)for(let j=10;j<=20;j++){
 let d;try{d=JSON.parse(gunzipSync(await readFile(dist(`ciudad/urbana/${i}_${j}.bin`))))}catch{continue}
 celdas[i+'_'+j]=d;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const p of d[1])casas.push(p[3].map(q=>q.map(e=>e/10)))
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)if(l.some(p=>hypot(p[0]-x,p[1]-z)<280))for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const dentro=(r,x,z)=>{if(hypot(r[0][0]-x,r[0][1]-z)>150)return false;let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// 1. Sobre el separador, ninguna losa, pasto ni tablilla entra más de medio metro al carril. Antes montaba casi dos metros.
// Los vértices de x entera son la cuadrícula del suelo, que pasa por debajo del asfalto; se admiten cinco sueltos de sus recortes.
const {eje}=await cargar('calle53Separador'),medio=x=>{const i=Math.floor((920-x)/40),a=eje[i],b=eje[i+1],t=(a[0]-x)/40;return a[1]+(b[1]-a[1])*t}
for(const [c,x0,x1,m] of [['1_17',315,380,'grass'],['0_18',-15,125,'pavers'],['-2_19',-600,-520,'paving'],['-19_14',-4900,-4760,'grass']]){
 const g=await construirSector(c,2);let hay=0,montan=0
 g.traverse(o=>{if(!o.isMesh||!['grass','pavers','paving'].some(k=>mats[k]===o.material))return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(x<x0||x>x1||abs(z-medio(x))>3.2||abs(x-Math.round(x))<1e-4)continue;if(o.material===mats[m])hay++;if(libre(x,z)<-.5)montan++}})
 console.log(c,m,hay,'vértices;',montan,'dentro del carril');assert.ok(montan<6,`${c}: el separador monta en el carril en ${montan} vértices`);assert.ok(hay>20,`${c}: el separador no es de ${m}`)}
const m=await cargar('calle53'),sep=await cargar('calle53Separador')
for(const [x,s] of [[760,1],[450,1],[-1300,1],[-3500,1],[-4850,1],[60,-1],[-230,-1],[-560,-1]])assert.equal(Math.sign(m.separadorVerde(x,medio(x))),s,'acabado del separador en '+x)
assert.ok(m.separadorVerde.duro(60,medio(60))[0]==='pavers'&&m.separadorVerde.duro(-560,medio(-560))[0]==='paving')
for(const x of [-700,-900,-1100])assert.equal(m.separadorVerde(x,medio(x)),0,'se tocó el puente de la 30')
assert.ok(m.separadorVerde.acabado(100,medio(100)+8)?.tipo===3&&!m.separadorVerde.acabado(100,medio(100)+40)&&!m.separadorVerde.acabado(-900,medio(-900)+8))
for(const l of Object.values(sep.copas))for(const [x,z] of l)assert.ok(libre(x,z)>.4,`árbol en la calzada ${x},${z}`)
// 2. Cada predio existe en su celda y ningún otro módulo con modelo propio lo dibuja.
let n=0
for(const [c,l] of Object.entries(m.predios)){await prepararSede(c);const ids=new Set(celdas[c][1].map(p=>p[0]))
 for(const id in l){n++;assert.ok(ids.has(+id),id+' fuera de '+c);const o=conjuntoDe(c).filter(g=>g.mod!==m&&g.mod.sustituye?.(+id,c)&&!g.mod.barrioDe&&!g.mod.hayLamina);assert.equal(o.length,0,'dos modelos en '+id)}}
assert.ok(n>=60,'predios '+n)
for(const [c,id] of [['2_17',2219177562],['1_17',2218841779],['1_18',2218845834],['0_18',2218518131],['0_18',2218518016],['-1_18',2218182266],['-2_19',2217834096]])assert.ok(m.sustituye(id,c),'falta '+id)
// 3. La estación se recorre: chocan columnas, isla y aviso, no los dos lotes del catastro. Nada en la calzada.
const h=murosSector('0_18',()=>{});assert.deepEqual(h(2218518016),[]);assert.deepEqual(h(2218518019),[]);let con=0;m.murosInstitucionales('0_18',(x,z)=>{con++;assert.ok(libre(x,z)>1.5,`estación en la calzada ${x},${z}`)});assert.equal(con,6)
// Lo que se dibuja con cajas a la altura de la gente y lo que choca es lo mismo: se miden las esquinas que saca el Batch del
// juego, de ida y de vuelta, con 20 cm de holgura. La cubierta, además, tapa los dos lotes que reemplaza.
{const {Batch,T}=await cargar('render'),choque=[],pies=[],techo=[];m.murosInstitucionales('0_18',(x,z,w,l,g=0)=>choque.push([x,z,Math.cos(g),Math.sin(g),w/2,l/2]))
 const fuera=(x,z,[X,Z,u,v,a,l])=>hypot(max(0,abs((x-X)*u+(z-Z)*v)-a),max(0,abs((z-Z)*u-(x-X)*v)-l)),b=new Batch(new T.Group(),false),caja=b.box;let puntos=null;b.face=(q,p)=>puntos?.push(...p)
 b.box=function(...a){puntos=[];caja.apply(this,a);const p=puntos;puntos=null;(min(...p.map(q=>q[1]))<2.4?pies:techo).push(p)}
 for(const _ of m.dibujar(b,{id:'0_18'},2,[[],[]],()=>0,T,mats));
 const huella=p=>{const [A,B,,,F]=p,L=hypot(B[0]-A[0],B[2]-A[2]),W=hypot(F[0]-B[0],F[2]-B[2]);return [(A[0]+F[0])/2,(A[2]+F[2])/2,(B[0]-A[0])/L,(B[2]-A[2])/L,L/2,W/2]},vistas=pies.map(huella)
 assert.ok(pies.length>8);for(const p of pies)for(const [x,,z] of p)assert.ok(min(...choque.map(r=>fuera(x,z,r)))<.2,`estación: se dibuja en ${x.toFixed(1)},${z.toFixed(1)} y no choca`)
 for(const [x,z,u,v,a,l] of choque)for(const [s,t] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+u*a*s-v*l*t,Z=z+v*a*s+u*l*t;assert.ok(min(...vistas.map(q=>fuera(X,Z,q)))<.2,`estación: choca en ${X.toFixed(1)},${Z.toFixed(1)} y no se ve nada`)}
 const cubierta=techo.map(huella);for(const p of celdas['0_18'][1])if([2218518016,2218518019].includes(p[0]))for(const [x,z] of p[3])assert.ok(min(...cubierta.map(q=>fuera(x/10,z/10,q)))<1,`la cubierta no tapa el lote ${p[0]}`)}
// 4. Gente por el andén.
const {rutas53}=await cargar('calle53Anden');for(const r of rutas53)for(const [x,z] of r){assert.ok(libre(x,z)>.4,`peatón en la calzada ${x},${z}`);assert.ok(!casas.some(c=>dentro(c,x,z)),`peatón en un predio ${x},${z}`)}
assert.ok(rutas53.length>=20)
// 5. Avisos en vector.
const marca=await cargar('chapineroTreceMarcas');for(const k of ['davivienda53','bbva','avvillas','unad','chopinar','calimio','areio','mantra','sol'])assert.ok(marca.trazos(k).every(([,p])=>p.length<=4&&p.flat().every(Number.isFinite)),k)
for(const f of ['calle53.js','calle53Marcas.js'])assert.ok(!/fillText|font/.test(await readFile(dist(f),'utf8')))
// 6. Peso [lejos, media, cerca] de antes (-2_18 y -18_14, medidas sin calle53.js y con Galerías y las universidades del norte): de cerca +20 %; media distancia y lejos, +2 %.
const antes={"3_17":[14750,33099,129616],"2_17":[7324,21193,66234],"1_18":[12948,30549,73964],"1_17":[12934,28451,79764],"0_18":[13539,32608,80255],"-1_18":[10717,28666,84066],"-2_19":[11928,28973,78064],"-2_18":[7741,20728,59404],"-3_19":[11242,28906,81911],"-5_19":[8060,20297,57789],"-6_19":[7283,16708,45821],"-7_19":[10649,24421,68392],"-12_18":[5106,12116,53595],"-13_18":[8801,21310,79982],"-14_18":[10280,24052,67484],"-18_14":[6913,18065,52473],"-19_14":[9447,24569,65084],"-20_13":[10360,28010,72155],"-21_13":[10115,25595,67897],"-21_12":[10381,25593,66379],"-22_12":[9253,24218,67387],"-23_12":[10817,26513,80086],"-24_11":[11781,31667,98104],"-25_11":[11515,31438,96272]}
for(const c in antes){const f=[];for(const k of [0,1,2]){const g=await construirSector(c,k);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(Math.round(t));assert.ok(t<=antes[c][k]*(k===2?1.2:1.02),`${c} nivel ${k}: ${t} contra ${antes[c][k]}`)}console.log(c,antes[c].join(' '),'->',f.join(' '))}
console.log(n,'predios,',rutas53.length,'tramos de andén; correcto.');process.exit(0)
