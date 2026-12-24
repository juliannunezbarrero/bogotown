// node source/prueba_avenidaBoyaca.mjs — Avenida Boyacá de la 170 a la Autopista Sur (avenidaBoyaca.js): separadores que no montan en
// el carril, canal abierto dentro del suyo, árboles y rejas fuera de la calzada, un dueño por predio, avisos trazados y peso por cuadra.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{conjuntoDe,prepararSede,murosSector}=await cargar('sedes')
const {hypot,min,max,floor}=Math,dist=n=>new URL('../dist/'+n,import.meta.url),m=await cargar('avenidaBoyaca'),sep=await cargar('avenidaBoyacaSeparador')
const celdas={},rejilla=new Map,deCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),vias=[]
for(const c of m.celdasBoyaca)for(const s of ['urbana/','norte/','']){
 let d;try{d=JSON.parse(gunzipSync(await readFile(dist(`ciudad/${s}${c}.bin`))))}catch{continue}
 celdas[c]=d;for(const v of d[0]){const w=v[0]/100,l=v[3].map(p=>p.map(q=>q/10));vias.push(v);for(let k=1;k<l.length;k++){const a=l[k-1],e=l[k];for(let i=floor((min(a[0],e[0])-12)/32);i<=floor((max(a[0],e[0])+12)/32);i++)for(let j=floor((min(a[1],e[1])-12)/32);j<=floor((max(a[1],e[1])+12)/32);j++){const q=i+'_'+j;rejilla.has(q)?rejilla.get(q).push([w,a,e]):rejilla.set(q,[[w,a,e]])}}}
 break
}
// Distancia al borde de la calzada más cercana (negativa adentro).
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const libre=(x,z)=>{let d=9;for(const [w,a,e] of rejilla.get(floor(x/32)+'_'+floor(z/32))??[])d=min(d,seg(x,z,a,e)-w);return d}
// 1. Pasto del separador, sin montar en el carril: antes era losa de andén de 2,57 m con una tira verde.
for(const [c,x0,x1,z0,z1,minimo] of [['-17_-19',-4400,-4290,-4980,-4860,250],['-21_43',-5470,-5380,10790,10890,400],['-18_4',-4725,-4640,900,980,120]]){
 const g=await construirSector(c,2);let pasto=0,adentro=0;g.traverse(o=>{if(!o.isMesh||o.material!==mats.grass)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(x<x0||x>x1||z<z0||z>z1||m.separadorVerde(x,z)<=0)continue;pasto++;if(libre(x,z)<-1.3)adentro++}})
 console.log('pasto del separador en',c,pasto,'vértices;',adentro,'entran al carril');assert.ok(pasto>minimo,'el separador no es de pasto en '+c)
 // El sardinel de las celdas va hasta 1,2 m adentro del ancho nominal de la calzada: el piso anterior llegaba más lejos en los angostos.
 assert.equal(adentro,0,'el separador monta en el carril en '+c)
}
// La cola de un separador junto a la 63, de menos de 40 cm, salía como losa de 2,57 m atravesada en el carril.
{const cola=celdas['-19_12'][4].find(b=>b[0][0]===-49345&&b[0][1]===28857).map(q=>q.map(v=>v/10)),lejos=(x,z)=>{let d=99;for(let k=1;k<cola.length;k++)d=min(d,seg(x,z,cola[k-1],cola[k]));return d}
 const {altura}=await cargar('relieve'),g=await construirSector('-19_12',2);let losa=0;g.traverse(o=>{if(!o.isMesh||(o.material.userData?.recorteBase??o.material)!==mats.paving)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(z>2866&&z<2934&&p.getY(i)-altura(x,z)>.24&&lejos(x,z)>1.1&&lejos(x,z)<2.8)losa++}});console.log('losa en el carril junto a la 63:',losa,'vértices');assert.equal(losa,0,'losa de andén en el carril')}
let copas=0;for(const [c,l] of Object.entries(sep.copas))for(const [x,z] of l){copas++;assert.equal(deCelda(x,z),c);assert.ok(libre(x,z)>.5,`árbol en la calzada ${x},${z}`)}
assert.ok(copas>600)
// Las franjas tampoco se cruzan: medio ancho menor o igual que lo que hay hasta el eje del separador.
for(let z=-7400,n=0;z<12500;z+=97){const e=sep.eje[floor((z-sep.inicio)/40)];if(!e)continue;for(let x=e[0]-e[1];x<e[0]+e[1];x+=1.7){const w=m.separadorVerde(x,z),d=libre(x,z);if(w&&d>.3)assert.ok(Math.abs(w)>=.3&&Math.abs(w)<=2.571,`franja ${w} en ${x},${z}`)}}
// 2. El Canal Boyacá: más de dos kilómetros abiertos, lejos de toda calzada, con el suelo cortado y choque donde se dibuja.
let largo=0;for(const [c,l] of Object.entries(sep.canal)){let choca=0;m.murosInstitucionales(c,()=>choca++);assert.ok(choca>=l.length,'canal sin choque en '+c)
 for(const [a,b] of l){largo+=hypot(b[0]-a[0],b[1]-a[1]);for(const [x,z,u,v] of [a,b])for(const s of [-1,1])assert.ok(libre(x+u*s*(m.SEMI+.2),z+v*s*(m.SEMI+.2))>.3,`el muro del canal toca la calzada en ${x},${z}`)}}
console.log('canal abierto',largo.toFixed(0),'m');assert.ok(largo>2100)
{const {T}=await cargar('render'),previa=mats.estanque;mats.estanque=new T.MeshLambertMaterial({vertexColors:true}) // en el juego lo pone virrey.js
 const g=await construirSector('-19_9',2);let hondo=0,cortado=0;g.traverse(o=>{if(!o.isMesh)return;if(o.material?.userData?.recortes?.length)cortado++;if(o.material===mats.solid||o.material===mats.cement){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(m.separadorVerde(p.getX(i),p.getZ(i))<0)hondo++}});assert.ok(cortado>0,'el suelo no se corta sobre el canal');assert.ok(hondo>300,'canal sin dibujar')
 // El fondo es agua con ondas y reflejo, no una franja mate.
 let agua=0;g.traverse(o=>{if(o.isMesh&&o.material===mats.estanque)agua+=o.geometry.attributes.position.count});console.log('agua del canal en -19_9:',agua,'vértices');assert.ok(agua>=60,'canal sin agua');if(previa)mats.estanque=previa;else delete mats.estanque}
// Pasarelas: apoyos fuera de los carriles y del canal, y paso libre de sobra para un bus.
{const {pasarelasBoyaca}=await import('../dist/avenidaBoyacaPasarelas.js'),{datosPasarelas}=await import('../dist/pasarelasDatos.js');assert.equal(pasarelasBoyaca.length,10);let pilas=0
 for(const p of pasarelasBoyaca){if(/Multiplaza|La Felicidad/.test(p[0])){assert.ok(datosPasarelas.some(q=>/^Boyacá Multiplaza/.test(q[0])));assert.ok(!datosPasarelas.includes(p),p[0]+' doble');continue} // esas dos se dibujan con sus rampas en crucesZonas.js
  assert.ok(datosPasarelas.includes(p),p[0]+' sin registrar');assert.ok(p[2].length>=4&&p[2].every(r=>r[2]>=5.7));for(const [,,q,l] of p[3])for(const i of l){pilas++;const [x,z]=q[i];assert.ok(libre(x,z)>.45,`${p[0]}: pila en el carril ${x},${z}`);assert.ok(!(sep.canal[deCelda(x,z)]??[]).some(([a,b])=>z>=min(a[1],b[1])&&z<=max(a[1],b[1])&&Math.abs((x-a[0])*a[2]+(z-a[1])*a[3])<m.SEMI+.5),p[0]+': pila en el canal')}}
 console.log(pasarelasBoyaca.length,'pasarelas con',pilas,'apoyos')}
// 3. Ningún retazo de andén suelto en medio de un cruce.
for(const [c,l] of Object.entries(sep.sueltos)){const d=[[],[],[],[],celdas[c][4].map(b=>b),[]],antes=d[4].length;m.arboladoOnce(c,d);assert.equal(antes-d[4].length,l.length,'retazos en '+c)}
// 4. Cada predio existe en su cuadra y ningún otro módulo con modelo propio lo dibuja.
let n=0
for(const [c,l] of Object.entries(m.predios)){await prepararSede(c);assert.ok(conjuntoDe(c)?.some(g=>g.mod===m),'sedes.js no carga avenidaBoyaca en '+c);const ids=new Set(celdas[c][1].map(p=>p[0]))
 for(const id in l){n++;assert.ok(ids.has(+id),id+' fuera de '+c);const o=conjuntoDe(c).filter(g=>g.mod!==m&&g.mod.sustituye?.(+id,c)&&!g.mod.barrioDe&&!g.mod.hayLamina);assert.equal(o.length,0,'dos modelos en '+id)}}
assert.ok(n>=65,'predios '+n)
{const p=celdas['-20_13'][1].find(p=>p[0]===2210223620)[3].map(q=>q.map(v=>v/10)),{x,z}=m.torre;let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])s=!s;assert.ok(s,'campanario por fuera de su predio')}
// 5. Las zonas verdes son base de pasto a los lados, nunca sobre la calzada ni el andén.
for(const [x,z,s] of [[-5250,-6960,1],[-5700,5650,1]]){const f=m.pradoBase(deCelda(x,z));assert.equal(!!f?.(x,z),!!s,`prado en ${x},${z}`)}
// 6. Avisos en vector.
const marca=await cargar('chapineroTreceMarcas');for(const k of ['clinicacolina','bodytech','victory','suzuki','cda','hotelpuente','hotelpuentetira'])assert.ok(marca.trazos(k).every(([,p])=>p.length<=4&&p.flat().every(Number.isFinite)),k)
for(const f of ['avenidaBoyaca.js','avenidaBoyacaMarcas.js'])assert.ok(!/fillText|font/.test(await readFile(dist(f),'utf8')))
// 7. Peso [lejos, media, cerca] contra lo de antes (source/boyaca/pesos_antes.json; donde pasa otra zona, medido con ella y sin avenidaBoyaca.js): de cerca +20 %; media distancia y lejos, +2 %.
const antes=JSON.parse(await readFile(new URL('./boyaca/pesos_antes.json',import.meta.url))),todas=process.argv.includes('--todas'),lista=todas?Object.keys(antes):['-19_-25','-20_-26','-17_-14','-17_-13','-16_-4','-18_4','-19_7','-19_10','-20_15','-20_16','-21_18','-22_21','-23_36','-22_42','-20_48']
let peor=[0,0,0]
for(const c of lista){const f=[];for(const k of [0,1,2]){const g=await construirSector(c,k);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(Math.round(t));peor[k]=max(peor[k],t/antes[c][k]-1);assert.ok(t<=antes[c][k]*(k===2?1.2:1.02),`${c} nivel ${k}: ${t} contra ${antes[c][k]}`)}if(!todas)console.log(c,antes[c].join(' '),'->',f.join(' '))}
console.log(lista.length,'cuadras; lo que más sube [lejos, media, cerca]:',peor.map(v=>(100*v).toFixed(1)+' %').join(', '));console.log(n,'predios,',copas,'árboles; correcto.');process.exit(0)
