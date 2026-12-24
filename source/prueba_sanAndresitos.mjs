// node source/prueba_sanAndresitos.mjs
// San Andresitos: un solo modelo por predio, frentes que miran a la calle, puestos, motos, carros y gente fuera de la calzada
// y de las esquinas, avisos trazados que no se repiten a la vista y peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),M=await cargar('sanAndresitos'),D=await cargar('sanAndresitosDatos'),A=await cargar('sanAndresitosAnden'),R=await cargar('sanAndresitosMarcas'),{conjuntoDe,prepararSede}=await cargar('sedes')
const T=await import('../dist/three.module.min.js'),lee=r=>readFile(new URL('../dist/'+r,import.meta.url))
const {hypot,min,max,abs,floor}=Math,datos={},vias=[],huellas=[],{celdasAndresitos:celdas}=M
for(const c of new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}))){
 const t=await lee('ciudad/urbana/'+c+'.bin').catch(()=>null);if(!t)continue
 const d=datos[c]=JSON.parse(gunzipSync(t));for(const v of d[0]){v[3]=v[3].map(p=>p.map(q=>q/10));vias.push([v[0]/100,v[2],v[3]])}
 for(const p of d[1]){p[3]=p[3].map(q=>q.map(e=>e/10));const X=p[3].map(q=>q[0]),Z=p[3].map(q=>q[1]);huellas.push([p[3],min(...X),max(...X),min(...Z),max(...Z)])}
}
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const calzada=(x,z)=>{const o={};for(const [w,n,l] of vias)for(let k=1;k<l.length;k++){if(min(abs(l[k][0]-x),abs(l[k-1][0]-x))>160)continue;const d=seg(x,z,l[k-1],l[k])-w;if(d<(o[n]??40))o[n]=d}return [...Object.values(o),40,40].sort((a,b)=>a-b)}
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,c]=p[i],[e,g]=p[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
const enPredio=(x,z)=>huellas.some(([r,a,b,c,d])=>x>a&&x<b&&z>c&&z<d&&dentro(r,x,z))
// 1. Cada predio está en su celda y sólo lo dibuja este módulo; tampoco queda un edificio de fotos debajo.
let predios=0
for(const c of celdas){
 await prepararSede(c);assert(conjuntoDe(c)?.some(g=>g.mod===M),'sedes.js no carga el módulo en '+c)
 const ids=new Set(datos[c][1].map(p=>p[0])),foto=await lee('edificios/'+c+'.bin').then(t=>String(gunzipSync(t)),()=>'')
 for(const id of [...D.familia[c]??[],...Object.keys(D.vistos[c]??{})]){
  predios++;assert(ids.has(+id),`predio ${id} fuera de ${c}`);assert(M.sustituye(+id,c));assert(!foto.includes('"'+id+'"'),'también con fotos: '+id)
  assert(!conjuntoDe(c).some(g=>g.mod!==M&&!g.mod.prepararCelda&&g.mod.sustituye?.(+id,c)),'dos modelos en '+id)
  const f=M.ficha(+id,c,2);if(f&&!A.frentes[id]?.length)assert(f.v!==undefined&&!f.k,'edificio propio sin frente: '+id)
 }
}
// 2. Frentes: lo que se dibuja cerca del piso no pisa la calzada, y los letreros miran hacia afuera, con su muro detrás.
const V=p=>new T.Vector3(...p);let letras=0;const justos=new Set()
for(const c of celdas){
 const solo={...datos[c],0:datos[c][0]};let caras=[]
 const b={face(m,p){assert(p.length<=4&&p.flat().every(Number.isFinite),'cara mala en '+c);caras.push([m,p])},box(){},rod(){}}
 for(const p of datos[c][1]){
  const f=M.ficha(p[0],c,p[1]);if(!f)continue;caras=[];
  // Unas pocas huellas del catastro ya tocan la calzada del juego: ahí sólo se exige no salirse más que un zócalo.
  const propia=(x,z)=>p[3].some((a,i)=>seg(x,z,a,p[3][(i+1)%p[3].length])<.4)
  for(const _ of M.dibujar(b,{id:c},2,{...solo,1:[p]},()=>0,T,{}));
  for(const [m,q] of caras){const x=q.reduce((s,v)=>s+v[0],0)/q.length,z=q.reduce((s,v)=>s+v[2],0)/q.length,y=min(...q.map(v=>v[1]));if(y<2.3&&y>.24||y<0){const d=calzada(x,z)[0];if(d<.05&&propia(x,z)){justos.add(p[0]);continue}assert(d>.05,`${p[0]} pisa la calzada en ${x.toFixed(1)},${z.toFixed(1)}`)}}
  if(f.k)letras+=caras.length
 }
}
// 3. Andén: fuera de calzadas, predios y esquinas; con choque; carros enteros sobre el andén o en el parqueadero.
for(const [x,z,u,v,lado,,t] of A.puestos){const [w,F]=[1,.4],q=[x+v*F*lado,z-u*F*lado],[d,otra]=calzada(...q);assert(d>.35,`puesto en la calzada ${x},${z}`);assert(otra>5,`puesto en la esquina ${x},${z}`);assert(!enPredio(...q),`puesto en un predio ${x},${z}`)}
for(const [x,z] of A.motos){const [d,otra]=calzada(x,z);assert(d>1&&otra>4.5&&!enPredio(x,z),`moto mal puesta ${x},${z}`)}
for(const l of A.estacionados)for(const [x,z,a] of l.sitios)for(const s of [-2.2,0,2.2]){const X=x+Math.sin(a)*s,Z=z-Math.cos(a)*s;assert(calzada(X,Z)[0]>.95&&!enPredio(X,Z),`carro mal puesto en ${l.id}: ${X.toFixed(1)},${Z.toFixed(1)}`)}
for(const g of A.genteAndresitos)for(const [x,z] of g.ruta?[g.ruta.slice(0,2),g.ruta.slice(2)]:[[g.x,g.z]])assert(calzada(x,z)[0]>.1&&!enPredio(x,z),`persona mal puesta ${x},${z}`)
let choques=0;for(const c of celdas)M.murosInstitucionales(c,(...q)=>{assert(q.every(Number.isFinite));choques++});assert.equal(choques,A.puestos.length+A.motos.length+A.rejas.filter(([x,z,X,Z])=>celdas.includes(floor(((x+X)/2+128)/256)+'_'+floor(((z+Z)/2+243)/256))).length)
// 4. Avisos: trazados, enteros, y sin repetir en cincuenta metros de la misma acera.
for(const k in R.avisos)assert(R.ancho(k)>.2&&R.avisos[k].every(([c,p])=>/^#[0-9a-f]{6}$/.test(c)&&p.length<5&&p.flat().every(Number.isFinite)),'aviso '+k)
for(const f of ['sanAndresitos','sanAndresitosMarcas'])assert(!/fillText|\.font/.test(String(await lee(f+'.js'))))
for(const [u,v] of [[.97,.2],[-.97,-.2],[.25,.97],[-.25,-.97]]){const l=[];for(let s=0;s<44;s+=3.15)l.push(D.comercioEn(-1800+u*s,8600+v*s,u,v)[0]);assert.equal(new Set(l).size,l.length,'avisos repetidos')}
// 5. Peso [lejos, media, cerca] de antes. Las motos no se arman en esta prueba: se suman a 456 triángulos.
const antes={'0_33':[6991,20540,64194],'0_35':[6756,21112,76988],'1_33':[6875,21317,74854],'0_36':[8147,22771,82403],'1_35':[7544,21532,72053],'1_36':[7734,20600,76999],'-7_34':[6011,14296,42435],'-7_35':[5897,14155,40644],'-6_34':[6176,14199,43853]}
const deCelda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
for(const c of celdas){const f=[];for(const n of [0,1,2]){const g=await construirSector(c,n);let t=n===2?456*A.motos.filter(([x,z])=>deCelda(x,z)===c).length:0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});f.push(t);assert(t<=antes[c][n]*(n===2?1.2:1.02),`${c} nivel ${n}: ${t} contra ${antes[c][n]}`)}console.log(c,antes[c].join('/'),'->',f.join('/'))}
console.log('Huellas del catastro que ya tocan calzada:',[...justos].join(' ')||'ninguna');console.log(predios,'predios,',A.puestos.length,'puestos,',A.motos.length,'motos,',A.genteAndresitos.length,'personas; correcto.');process.exit(0)
