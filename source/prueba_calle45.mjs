// node source/prueba_calle45.mjs — Calle 45 (calle45.js): un dueño por predio, separador de pasto que no monta en el carril,
// árboles, muros, bicicletas y gente fuera de la calzada, avisos trazados y peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{conjuntoDe,prepararSede,murosSector}=await cargar('sedes'),{altura}=await cargar('relieve')
const {hypot,min,max,floor}=Math,dist=n=>new URL('../dist/'+n,import.meta.url),celdas={},vias=[],casas=[]
for(let i=-3;i<=6;i++)for(let j=19;j<=23;j++){
 let d;try{d=JSON.parse(gunzipSync(await readFile(dist(`ciudad/${i>4?'norte':'urbana'}/${i}_${j}.bin`))))}catch{continue}
 celdas[i+'_'+j]=d;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const p of d[1])casas.push([p[0],p[3].map(q=>q.map(e=>e/10))])
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const enCasa=(x,z,menos)=>casas.find(([id,r])=>id!==menos&&dentro(r,x,z))?.[0]
// 1. El separador es de pasto y cabe entre las dos calzadas (el prado de OSM pasa por debajo del asfalto y no cuenta). Antes era losa de barrio y montaba en el carril.
{const g=await construirSector('1_21',2);let pasto=0,peor=9;g.traverse(o=>{if(!o.isMesh||o.material!==mats.grass)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(p.getY(i)-altura(x,z)<.22)continue;if(x<130||x>230||Math.abs(z-(5350-(x-128)*.297))>4)continue;pasto++;peor=min(peor,libre(x,z))}})
 console.log('pasto del separador',pasto,'vértices; el que más entra a la calzada',peor.toFixed(2));assert.ok(pasto>100,'el separador no es de pasto');assert.ok(peor>-.45,'el separador monta en el carril '+peor)}
const m=await cargar('calle45'),sep=await cargar('calle45Separador')
for(const [x,z] of [[180,5335],[430,5260],[580,5213],[870,5123]])assert.ok(m.separadorVerde(x,z)>0,`sin pasto en ${x},${z}`)
assert.ok(m.separadorVerde(1040,5103)<0,'de la 13 a la Séptima es de losa');assert.ok(!m.separadorVerde(780,5150),'separador atravesado en la Caracas')
assert.ok(m.separadorVerde.sinPintar(1040,5103)===2&&m.separadorVerde.sinPintar(180,5335)===1&&!m.separadorVerde.sinPintar(180,5250))
for(const l of Object.values(sep.copas))for(const [x,z] of l){assert.ok(libre(x,z)>.4,`árbol en la calzada ${x},${z}`);assert.ok(!enCasa(x,z))}
// 2. Cada predio existe en su celda y ningún otro módulo con modelo propio lo dibuja.
let n=0
for(const [c,l] of Object.entries(m.predios)){await prepararSede(c);const ids=new Set(celdas[c][1].map(p=>p[0]))
 for(const id in l){n++;assert.ok(ids.has(+id),id+' fuera de '+c);assert.ok(!l[id].op.m||l[id].modelo,'sin modelo '+id);const o=conjuntoDe(c).filter(g=>g.mod!==m&&g.mod.sustituye?.(+id,c)&&!g.mod.barrioDe&&!g.mod.hayLamina);assert.equal(o.length,0,'dos modelos en '+id)}}
assert.ok(n>=50,'predios '+n)
for(const [c,id] of [['4_20',2219812437],['4_20',2219812372],['3_20',2219509323],['3_21',2219513410],['2_21',2219193998],['1_21',2218858012],['-1_22',2218198528]])assert.ok(m.sustituye(id,c),'falta '+id)
// 3. Muros, bicicletas y bomba: fuera de calzada y de los predios, y el choque donde se ve.
for(const [x,z,X,Z] of m.tramosMuro)for(let t=0;t<=1;t+=.25){const a=x+(X-x)*t,c=z+(Z-z)*t;assert.ok(libre(a,c)>2.4,`muro sobre la calle ${a},${c}`);assert.ok(!enCasa(a,c),`muro dentro de un predio ${a},${c}`)}
assert.ok(libre(m.puestoBici.x,m.puestoBici.z)>3);assert.equal(enCasa(m.puestoBici.x,m.puestoBici.z),undefined)
let choques=0;for(const c of ['4_20','2_21','-1_22'])m.murosInstitucionales(c,(x,z)=>{choques++;assert.ok(libre(x,z)>1.5,`choque en la calzada ${x},${z}`)});assert.ok(choques>=25,'choques '+choques)
const h=murosSector('2_21',()=>{});assert.deepEqual(h(m.sustituye(2219193998)&&2219193998),[])
// Lo que se dibuja con cajas y lo que choca es lo mismo (como en prueba_calle63.mjs): b.box y rect giran igual.
{const {Batch,T}=await cargar('render'),fuera=(x,z,[X,Z,u,v,a,l])=>hypot(max(0,Math.abs((x-X)*u+(z-Z)*v)-a),max(0,Math.abs((z-Z)*u-(x-X)*v)-l));let cajas=0
 for(const c of ['4_20','2_21','-1_22']){
  const choque=[],pies=[];m.murosInstitucionales(c,(x,z,w,l,g=0)=>choque.push([x,z,Math.cos(g),Math.sin(g),w/2,l/2]))
  const b=new Batch(new T.Group(),false),caja=b.box;let puntos=null;b.face=(q,p)=>puntos?.push(...p)
  b.box=function(...a){puntos=[];caja.apply(this,a);const p=puntos;puntos=null;if(min(...p.map(q=>q[1]))<2.4)pies.push(...p)}
  for(const _ of m.dibujar(b,{id:c},2,[[],[]],()=>0,T,mats));
  assert.ok(pies.length,'nada que comparar en '+c);cajas+=pies.length/24
  for(const [x,,z] of pies)assert.ok(min(...choque.map(r=>fuera(x,z,r)))<.25,`${c}: se dibuja en ${x.toFixed(1)},${z.toFixed(1)} y no choca`)
 }
 console.log('cajas dibujadas donde chocan',cajas)}
// Los retazos de andén de los cruces de la 17 y la 19 ya no están.
for(const [c,l] of Object.entries(sep.sueltos)){const d=structuredClone(celdas[c]),n=d[4].length;m.arboladoOnce(c,d);assert.equal(d[4].length,n-l.length,'retazo en '+c)}
assert.equal(Object.values(sep.sueltos).flat().length,2)
// 4. Gente por el andén.
const {rutas45}=await cargar('calle45Anden');for(const r of rutas45)for(const [x,z] of r){assert.ok(libre(x,z)>.4,`peatón en la calzada ${x},${z}`);assert.ok(!enCasa(x,z),`peatón en un predio ${x},${z}`)}
assert.ok(rutas45.length>=20)
// Y aparece, mirando a un lado o al otro, cuando uno llega a cualquiera de las tres calles: antes la 53 tenía los caminos y no salía nadie.
{const {chapineroVida}=await import('../dist/chapineroVida.js'),{rutas63}=await cargar('calle63Anden'),{rutas53}=await cargar('calle53Anden')
 for(const [n,l] of Object.entries({63:rutas63,53:rutas53,45:rutas45}))for(const r of l){const v=chapineroVida({altura:()=>0,figuras:{CERCA:9,claves:['a'],modelos:[]}}),[x,z]=r[0];let hay=0;for(const a of [0,3.14])for(let k=0;k<4;k++){v.actualizar({x,z,a},.1,.52);hay+=v.lista.length}assert.ok(hay,`sin gente en la ${n}: ${x},${z}`)}}
// 5. Avisos en vector.
const marca=await cargar('chapineroTreceMarcas');for(const k of ['melodia','kodak','interfisica','jolly','cedros','carmelo','perrote','vinos'])assert.ok(marca.trazos(k).every(([,p])=>p.length<=4&&p.flat().every(Number.isFinite)),k)
for(const f of ['calle45.js','calle45Marcas.js'])assert.ok(!/fillText|rotulo/.test(await readFile(dist(f),'utf8')))
// 6. Peso [lejos, media, cerca] de antes: de cerca +20 %; media distancia y lejos, +2 %.
const antes={"5_20":[14207,28909,124088],"4_20":[14678,33721,118832],"3_20":[14195,33903,106104],"4_21":[16069,35809,126095],"3_21":[20495,45433,122568],"2_21":[15490,35452,88626],"1_21":[17180,37293,85478],"0_21":[10489,25765,62633],"0_22":[10223,26371,77797],"-1_22":[11455,28120,78272],"-2_22":[9149,23039,65008]}
for(const c in antes){const f=[];for(const k of [0,1,2]){const g=await construirSector(c,k);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(Math.round(t));assert.ok(t<=antes[c][k]*(k===2?1.2:1.02),`${c} nivel ${k}: ${t} contra ${antes[c][k]}`)}console.log(c,antes[c].join(' '),'->',f.join(' '))}
console.log(n,'predios,',rutas45.length,'caminos,',choques,'choques; correcto.');process.exit(0)
