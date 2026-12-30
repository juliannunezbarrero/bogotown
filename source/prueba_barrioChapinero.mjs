// node source/prueba_barrioChapinero.mjs — la Trece y la Séptima de Chapinero (chapineroTrece.js) y su gente.
// Un solo dueño por predio, frentes que miran a la calle, puestos y peatones por el andén, avisos trazados y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('chapineroTrece'),{conjuntoDe,prepararSede}=await cargar('sedes')
const marca=await cargar('chapineroTreceMarcas'),anden=await cargar('chapineroTreceAnden'),T=await import('../dist/three.module.min.js')
const {hypot,min,max,abs}=Math,celdas={},vias=[],todos=[]
for(let i=0;i<=3;i++)for(let j=11;j<=17;j++){
 const d=JSON.parse(gunzipSync(await readFile(new URL(`../dist/ciudad/urbana/${i}_${j}.bin`,import.meta.url)).catch(()=>null)??await readFile(new URL('../dist/ciudad/urbana/1_12.bin',import.meta.url))))
 for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const p of d[1]){p[3]=p[3].map(q=>q.map(e=>e/10));const X=p[3].map(q=>q[0]),Z=p[3].map(q=>q[1]);todos.push(Object.assign(p[3],{x:min(...X)-1,X:max(...X)+1,z:min(...Z)-1,Z:max(...Z)+1}))}
 celdas[i+'_'+j]=d
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)if(abs(l[k][0]-x)+abs(l[k][1]-z)<260||abs(l[k-1][0]-x)+abs(l[k-1][1]-z)<260)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const dentro=(r,x,z)=>{if(r.X&&(x<r.x||x>r.X||z<r.z||z>r.Z))return false;let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// 1. Cada predio existe en su celda y lo dibuja un solo módulo de los que tienen modelo propio.
let predios=0
for(const c of m.celdasTrece){
 await prepararSede(c);assert.ok(conjuntoDe(c)?.some(g=>g.mod===m),'sedes.js no carga el módulo en '+c);const ids=new Set(celdas[c][1].map(p=>p[0]))
 for(const id of Object.keys(m.predios[c])){predios++;assert.ok(ids.has(+id),`predio ${id} fuera de ${c}`);assert.ok(m.sustituye(+id,c));const f=m.predios[c][id];for(const k of [f.c,f.op.pb,...f.ras.map(e=>e.c),...f.rot.flatMap(e=>e.slice(1,3))])assert.ok(!k||/^(#[0-9a-f]{6}|\*)$/.test(k),id+' color '+k)
  const otros=conjuntoDe(c).filter(g=>g.mod!==m&&g.mod.sustituye?.(+id,c)&&!g.mod.prepararCelda&&!g.mod.fichaCentro);assert.equal(otros.length,0,'dos modelos en '+id)}
}
assert.ok(predios>=340,'predios '+predios)
// De la 53 a la 57, que no tenía fichas, y los que se reconocen.
for(const [c,id] of [['3_17',2219497039],['3_17',2219497034],['2_17',2219177537],['2_15',2219169350],['2_15',2219169307],['1_13',2218825259],['1_14',2218829441]])assert.ok(m.sustituye(id,c),'falta '+id)
// 2. Puestos en el andén: fuera de calzada y de predios, con paso detrás y tope por celda. Peatones, lo mismo.
let puestos=0
for(const c in celdas){const l=m.puestosDe(c);puestos+=l.length;assert.ok(l.length<=(c==='1_13'?20:14),'demasiados puestos en '+c);for(const [x,z] of l){assert.ok(libre(x,z)>.6,`puesto en la calzada ${x},${z}`);assert.ok(!todos.some(r=>dentro(r,x,z)),`puesto en un predio ${x},${z}`)}}
assert.ok(puestos>=45,'puestos '+puestos)
let choques=0;for(const c in celdas)m.murosInstitucionales(c,()=>choques++);assert.equal(choques,puestos)
const vida=await import('../dist/chapineroVida.js'),gente=vida.genteChapinero(),andan=gente.filter(q=>q.ruta)
assert.ok(andan.length>300&&gente.length>andan.length+45,'gente '+gente.length)
for(const q of andan)for(const [x,z] of q.ruta){assert.ok(libre(x,z)>.15,`peatón en la calzada ${x},${z} ${libre(x,z)}`);assert.ok(!todos.some(r=>dentro(r,x,z)),`peatón dentro de un predio ${x},${z}`)}
for(const q of gente)if(!q.ruta)assert.ok(libre(q.x,q.z)>.15,`de pie en la calzada ${q.x},${q.z}`)
// A mediodía, en la 59, nunca más del tope y nadie lejos; en la madrugada, casi nadie.
const figuras={claves:Array(6).fill(0),modelos:[],CERCA:8},v=vida.chapineroVida({altura:()=>0,figuras}),p={x:487,z:3755,a:0}
for(let k=0;k<90;k++)v.actualizar(p,.1,.52);const dia=v.lista.length;assert.ok(dia>35&&dia<=64&&v.lista.every(q=>q.d2<=85*85),'mediodía '+dia)
for(let k=0;k<90;k++)v.actualizar(p,.1,4.5/24);assert.ok(v.lista.length<dia/3,'madrugada '+v.lista.length)
v.actualizar({x:0,z:0},.1,.5);assert.equal(figuras.calle.length,0)
assert.ok((await readFile(new URL('../dist/pisos.js',import.meta.url),'utf8')).includes('trece?.actualizar(p,dt,hora)'))
// 3. Avisos en vector: ninguno sale de una fuente y todos caben en su caja.
for(const k in marca.marcas){const [a,y,e,t]=marca.caja(k);assert.ok(e-a>.5&&t-y>.5&&marca.trazos(k).every(([,q])=>q.length===4&&q.flat().every(Number.isFinite)),k)}
for(const k of Object.values(marca.deFicha))assert.ok(marca.marcas[k],k)
assert.ok(!/fillText|font/.test(await readFile(new URL('../dist/chapineroTrece.js',import.meta.url),'utf8')))
// En una cuadra y costado, ningún aviso de local se repite en cincuenta metros.
for(const [u,v] of [[.33,.944],[-.33,-.944],[.96,-.28]]){const l=[];for(let s=0;s<50;s+=2.6)l.push(m.avisoEn(450+u*s,3600+v*s,u,v));assert.equal(new Set(l).size,l.length,'avisos repetidos')}
// En chapinero.js, cada letra que se escribe tiene su trazo; y la 59 tiene vidrios que prenden en sus casas por barrio.
{const s=await readFile(new URL('../dist/chapinero.js',import.meta.url),'utf8'),hay=new Set([...s.slice(s.indexOf('const letras={'),s.indexOf('function rotulo')).matchAll(/([A-Z]):\[/g)].map(q=>q[1]));for(const t of ['IRLANDA','PAN','CAFE','TERRAZA','BOGOTA'])for(const c of t)assert.ok(hay.has(c),'sin trazo la '+c+' de '+t)}
{const g=await construirSector('2_15',2);let k=0;g.traverse(o=>{if(o.isMesh&&o.material===mats.glass){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=4)if(seg(p.getX(i),p.getZ(i),[530,3650],[600,3668])<14)k++}});console.log('vidrios de la 59',k);assert.ok(k>=60,'la 59 a oscuras: '+k)}
// 4. Peso [lejos, media, cerca] de la base: de cerca +20 % como tope; media distancia y lejos, +2 %.
// En 1_13 se suman 7.000 triángulos de cerca: son las salas recorribles de Video Club y O.D.E.M. (clubesChapinero.js). La celda sigue más liviana que 1_14 y 1_16.
const salas={'1_13':7000}
const antes={'1_15':[10143,23595,66310],'1_16':[12074,29173,81723],'2_12':[8819,24272,72317],'2_13':[18635,38927,88055],'1_12':[8224,25877,68690],'1_13':[11391,27381,62492],'1_14':[11202,37356,90073],'2_14':[8994,23434,64260],'2_15':[7347,21952,59945],'2_16':[8078,26469,71560],'2_17':[7425,21983,62930],'3_12':[16927,46778,141583],'3_13':[13178,32716,112137],'3_14':[15264,40948,130502],'3_15':[16622,42744,133114],'3_16':[13950,35518,125287],'3_17':[15906,35085,121064]}
for(const c in antes){const f=[];for(const n of [0,1,2]){const g=await construirSector(c,n);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(Math.round(t));assert.ok(t<=antes[c][n]*(n===2?1.2:1.02)+(n===2?salas[c]??0:0),`${c} nivel ${n}: ${t} contra ${antes[c][n]}`)}console.log(c,antes[c].join(' '),'->',f.join(' '))}
// 5. Las caras de vidrio y de fachada miran hacia afuera, y nada sale más de metro y medio del lote a baja altura.
for(const c of ['1_13','2_15','2_17','3_17']){
 const caras=[],d=celdas[c],b={face:(q,p)=>caras.push([q,p]),box(){}},propios=d[1].filter(p=>m.sustituye(p[0],c)).map(p=>p[3]);let malas=0,ok=0,fuera=0
 for(const _ of m.dibujar(b,{id:c},2,d,()=>0,T,mats));
 for(const [q,p] of caras){
  assert.ok(p.length<=4&&p.flat().every(Number.isFinite),q);const C=[0,1,2].map(i=>p.reduce((s,v)=>s+v[i],0)/p.length)
  if(q==='carpinteria-calle'&&C[1]<2.2)continue
  if(q==='glass'){const u=[0,1,2].map(i=>p[1][i]-p[0][i]),w=[0,1,2].map(i=>p[2][i]-p[0][i]),x=u[1]*w[2]-u[2]*w[1],z=u[0]*w[1]-u[1]*w[0],L=hypot(x,z);if(L<1e-6)continue;const en=k=>propios.some(r=>dentro(r,C[0]+x/L*k,C[2]+z/L*k));if(en(-.5)&&!en(.5))ok++;else if(en(.5)&&!en(-.5))malas++}
  if(C[1]<2&&q!=='solid'&&q!=='carpinteria-calle'&&!todos.some(r=>dentro(r,C[0],C[2]))&&!todos.some(r=>C[0]>r.x&&C[0]<r.X&&C[2]>r.z&&C[2]<r.Z&&r.some((a,i)=>seg(C[0],C[2],a,r[(i+1)%r.length])<.75)))fuera++
 }
 console.log(c,'vidrios',ok,'al revés',malas,'fuera del lote',fuera);assert.ok(ok>60&&!malas&&!fuera)
}
console.log(predios,'predios,',puestos,'puestos,',gente.length,'personas; correcto.');process.exit(0)
