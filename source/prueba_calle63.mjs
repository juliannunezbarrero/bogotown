// node source/prueba_calle63.mjs — Calle 63 (calle63.js): un dueño por predio, separador de pasto que no monta en el carril,
// árboles y gente fuera de la calzada, avisos trazados y peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{conjuntoDe,prepararSede,murosSector}=await cargar('sedes')
const {hypot,min,max,floor}=Math,dist=n=>new URL('../dist/'+n,import.meta.url),celdas={},vias=[],casas=[]
for(let i=-22;i<=5;i++)for(let j=10;j<=16;j++){
 let d;try{d=JSON.parse(gunzipSync(await readFile(dist(`ciudad/urbana/${i}_${j}.bin`))))}catch{continue}
 celdas[i+'_'+j]=d;for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10)),v[2]]);for(const p of d[1])casas.push(p[3].map(q=>q.map(e=>e/10)))
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)if(l.some(p=>hypot(p[0]-x,p[1]-z)<280))for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const dentro=(r,x,z)=>{if(hypot(r[0][0]-x,r[0][1]-z)>150)return false;let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// 1. El separador es de pasto y cabe entre las dos calzadas. Antes era losa de andén y montaba metro y medio en el carril.
const cruce24=await construirSector('-2_14',2)
{const g=cruce24;let pasto=0,peor=9;g.traverse(o=>{if(!o.isMesh||o.material!==mats.grass)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(z<3500||z>3590||x>-420||x<-600||Math.abs(z-(3551.4-(x+542)*.309))>4)continue;pasto++;peor=min(peor,libre(x,z))}})
 console.log('pasto del separador',pasto,'vértices; el que más entra a la calzada',peor.toFixed(2));assert.ok(pasto>100,'el separador no es de pasto');assert.ok(peor>-.45,'el separador monta en el carril '+peor)}
const m=await cargar('calle63'),sep=await cargar('calle63Separador')
for(const [x,z] of [[-542,3551.4],[-900,3659],[-2300,3750.5],[-4186,3103]])assert.ok(m.separadorVerde(x,z)>0,`sin pasto en ${x},${z}`)
assert.ok(m.separadorVerde(0,3383)<0&&!m.separadorVerde(-500,3500))
assert.ok(m.separadorVerde.sinPintar(-4100,3100)===2&&m.separadorVerde.sinPintar(-500,3535)===1&&!m.separadorVerde.sinPintar(-1500,3700),'sardineles de colores en la avenida')
for(const l of Object.values(sep.copas))for(const [x,z] of l)assert.ok(libre(x,z)>.4,`árbol en la calzada ${x},${z}`)
// Ningún retazo de andén de menos de 6 m2 suelto entre calzadas: se siguen los bordes de celda en celda hasta cerrar cada isla.
{const B=[],ini=new Map,dentroDe=(x,z)=>{const i=floor((200-x)/40),e=sep.eje[i];return e&&Math.abs(z-e[1])<e[2]+22}
 for(const [c,d] of Object.entries(celdas)){const copia=[d[0],d[1],d[2],d[3].map(a=>[a[0]/10,a[1]/10,...a.slice(2)]),d[4],d[5]];if(m.celdas63.includes(c)){await prepararSede(c);assert.ok(conjuntoDe(c)?.some(g=>g.mod===m),'sedes.js no carga calle63 en '+c);m.arboladoOnce(c,copia)}for(const p of copia[4])B.push(p)}
 for(const p of B)ini.set(p[0]+'',p);const visto=new Set,sueltas=[];let islas=0
 for(const p of B){if(visto.has(p))continue;const r=[];let q=p,cierra=false;while(q&&!visto.has(q)){visto.add(q);r.push(...q);if(q.at(-1)+''===p[0]+''){cierra=true;break}q=ini.get(q.at(-1)+'')}
  if(!cierra||!r.some(([x,z])=>dentroDe(x/10,z/10)))continue;islas++
  const a=Math.abs(r.reduce((s,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return s+x*Z-X*z},0))/200;if(a<6)sueltas.push(r[0].map(v=>v/10)+' '+a.toFixed(1)+' m2')}
 console.log('islas y manzanas junto a la 63',islas,'· retazos sueltos',sueltas.length);assert.ok(islas>100);assert.deepEqual(sueltas,[],'retazos de andén en la calzada')
 // Y donde estaban queda asfalto, no el piso base.
 let tapa=0;cruce24.traverse(o=>{if(!o.isMesh||o.material!==mats.road)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)if(hypot(p.getX(i)+624.5,p.getZ(i)-3577.2)<2.2)tapa++});assert.ok(tapa>=4,'hueco sin asfalto en la 24')
}
// 2. Cada predio existe en su celda y ningún otro módulo con modelo propio lo dibuja.
let n=0
for(const [c,l] of Object.entries(m.predios)){await prepararSede(c);const ids=new Set(celdas[c][1].map(p=>p[0]))
 for(const id in l){n++;assert.ok(ids.has(+id),id+' fuera de '+c);const o=conjuntoDe(c).filter(g=>g.mod!==m&&g.mod.sustituye?.(+id,c)&&!g.mod.barrioDe&&!g.mod.hayLamina);assert.equal(o.length,0,'dos modelos en '+id)}}
assert.ok(n>=100,'predios '+n)
for(const [c,id] of [['1_13',2218825282],['0_14',2218501763],['-2_15',2217817747],['-2_15',2217817600],['-3_15',2217461252],['-6_15',2216355394],['-4_15',2217096722],['3_13',2219480618]])assert.ok(m.sustituye(id,c),'falta '+id)
// 3. La bomba se recorre: chocan las columnas y no el galpón del catastro. El muro del convento sí choca.
let muros=0;const h=murosSector('-2_15',()=>muros++);assert.deepEqual(h(2217817600),[]);assert.equal(muros>=3,true);let con=0;m.murosInstitucionales('-4_15',(x,z)=>{con++;assert.ok(libre(x,z)>1.5)});assert.equal(con,2)
// Lo que se dibuja con cajas y lo que choca es lo mismo: muro, cerca, setos y bomba. Se miden las esquinas que saca el
// Batch del juego, de ida (caja -> choque) y de vuelta (choque -> caja), con 20 cm de holgura.
{const {Batch,T}=await cargar('render'),{muroConvento,parqueo}=await cargar('calle63Datos');let cajas=0
 const linea={[muroConvento.celda]:muroConvento.p.slice(1).map((q,i)=>[muroConvento.p[i],q]),[parqueo.celda]:parqueo.cerca.map(([x,z,X,Z])=>[[x,z],[X,Z]])}
 // Distancia de un punto a un rectángulo [x, z, u, v, medio largo, medio ancho].
 const fuera=(x,z,[X,Z,u,v,a,l])=>hypot(max(0,Math.abs((x-X)*u+(z-Z)*v)-a),max(0,Math.abs((z-Z)*u-(x-X)*v)-l))
 const esquinas=([x,z,u,v,a,l])=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([s,t])=>[x+u*a*s-v*l*t,z+v*a*s+u*l*t])
 for(const c of [muroConvento.celda,parqueo.celda,'-2_15',...Object.keys((await cargar('calle63Anden')).jardines)]){
  const choque=[],pies=[];m.murosInstitucionales(c,(x,z,w,l,g=0)=>choque.push([x,z,Math.cos(g),Math.sin(g),w/2,l/2]))
  const b=new Batch(new T.Group(),false),caja=b.box;let puntos=null;b.face=(q,p)=>puntos?.push(...p)
  b.box=function(...a){puntos=[];caja.apply(this,a);const p=puntos;puntos=null;if(min(...p.map(q=>q[1]))<2.4)pies.push(p)}
  for(const _ of m.dibujar(b,{id:c},2,[[],[]],()=>0,T,mats));
  assert.ok(pies.length&&choque.length,'nada que comparar en '+c);cajas+=pies.length
  for(const p of pies)for(const [x,,z] of p){
   assert.ok(min(...choque.map(r=>fuera(x,z,r)))<.2,`${c}: se dibuja en ${x.toFixed(1)},${z.toFixed(1)} y no choca`)
   if(linea[c])assert.ok(min(...linea[c].map(([a,e])=>seg(x,z,a,e)))<.2,`${c}: esquina a más de 20 cm de su línea en ${x.toFixed(1)},${z.toFixed(1)}`)
  }
  // Huella de cada caja dibujada: su centro, su eje más largo y sus medias medidas.
  const huellas=pies.map(p=>{const [A,B,,,F]=p,L=hypot(B[0]-A[0],B[2]-A[2]),W=hypot(F[0]-B[0],F[2]-B[2]);return [(A[0]+F[0])/2,(A[2]+F[2])/2,(B[0]-A[0])/L,(B[2]-A[2])/L,L/2,W/2]})
  for(const r of choque)for(const [x,z] of esquinas(r))assert.ok(min(...huellas.map(q=>fuera(x,z,q)))<.2,`${c}: choca en ${x.toFixed(1)},${z.toFixed(1)} y no se ve nada`)
 }
 console.log('cajas dibujadas donde chocan',cajas)}
// 4. Gente por el andén.
const {rutas63,jardines}=await cargar('calle63Anden');let gente=0
for(const q of (await import('../dist/chapineroVida.js')).genteChapinero())if(q.ruta&&q.ruta[0][0]<110){gente++;for(const [x,z] of q.ruta){assert.ok(libre(x,z)>-.1,`peatón en la calzada ${x},${z}`);assert.ok(!casas.some(r=>dentro(r,x,z)),`peatón en un predio ${x},${z}`)}}
assert.ok(rutas63.length>=20&&gente>150,'gente '+gente);for(const l of Object.values(jardines))for(const [x,z,X,Z,u,v] of l)assert.ok(libre((x+X)/2+u*3.2,(z+Z)/2+v*3.2)>1.8)
// 5. Avisos en vector.
const marca=await cargar('chapineroTreceMarcas');for(const k of ['dollarcity','broadway','lfb','colsubsidio63','estrella','chorizera'])assert.ok(marca.trazos(k).every(([,p])=>p.length<=4&&p.flat().every(Number.isFinite)),k)
for(const f of ['calle63.js','calle63Marcas.js'])assert.ok(!/fillText|font/.test(await readFile(dist(f),'utf8')))
// 6. Peso [lejos, media, cerca] de antes: de cerca +20 %; media distancia y lejos, +2 %.
// Las salas recorribles de Video Club y O.D.E.M. suman de cerca en 1_13, como en prueba_barrioChapinero.mjs.
const salas={'1_13':7000}
const antes={"3_13":[12625,29259,112416],"5_13":[15102,32512,113615],"4_13":[11850,27280,93848],"2_13":[18625,38699,94278],"1_13":[10228,21576,64639],"1_14":[10986,35940,94031],"0_13":[6883,17723,65078],"0_14":[10560,26565,75441],"-1_14":[14037,29825,72577],"-2_14":[9240,25229,85015],"-2_15":[12251,28241,70639],"-3_14":[8464,22568,81492],"-3_15":[13147,29610,76688],"-4_15":[7187,18738,57765],"-5_15":[8294,23034,86646],"-6_15":[10017,25342,85485],"-6_16":[9995,23521,67004],"-7_16":[9698,23866,71855],"-8_16":[16612,31776,81208],"-9_15":[7001,15255,53266],"-10_15":[7951,18955,61532],"-11_14":[7221,23062,51536],"-12_13":[5721,12793,60200],"-13_13":[9812,20801,67223],"-14_13":[9557,22426,64987],"-15_13":[8302,17922,68314],"-16_13":[12759,36779,95063],"-17_12":[12015,34023,120484],"-17_13":[7131,17169,62464],"-22_11":[7946,20456,58268]}
for(const c in antes){const f=[];for(const k of [0,1,2]){const g=await construirSector(c,k);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(Math.round(t));assert.ok(t<=antes[c][k]*(k===2?1.2:1.02)+(k===2?salas[c]??0:0),`${c} nivel ${k}: ${t} contra ${antes[c][k]}`)}console.log(c,antes[c].join(' '),'->',f.join(' '))}
console.log(n,'predios,',gente,'personas; correcto.');process.exit(0)
