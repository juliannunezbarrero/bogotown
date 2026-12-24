// Altavista, El Ensueño, Milenio Plaza, Gran Plaza Bosa y Mi Centro El Porvenir: cada cuerpo en su sitio, nada sobre la calzada,
// puertas a las que se llega a pie desde la calle, cupos libres, avisos con muro detrás y tope de peso por celda armada.
//   node source/prueba_centrosRestantes.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const A=await import('../dist/centrosRestantes.js').catch(()=>null)
assert.ok(A,'Los centros comerciales no tienen módulo: siguen los predios genéricos')
const T=await import('../dist/three.module.min.js'),{altura}=await import('../dist/relieve.js'),D=await import('../dist/centrosRestantesDatos.js'),{dentro}=await import('../dist/almacenesMarcas.js')
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/centrosRestantes\.js'\)/)?.[1].split(' ')??[]
assert.deepEqual([...A.celdasRestantes].sort(),[...celdas].sort(),'celdas de sedes.js')
for(const f of ['centrosRestantes','centrosRestantesDatos','centrosRestantesLogos'])assert.ok(!/rotulo\(|fillText/.test(await readFile(new URL(f+'.js',dist),'utf8')),'letrero con texto en '+f)
const vias=[],solidos=[],vistos=new Set(),placas={},materiales=new Set(['solid','glass','road','paving','pavers','ladrilloFoto','grass'])
const crudas=new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))
const celda=async id=>{for(const c of ['urbana/','','norte/'])try{return await readFile(new URL('ciudad/'+c+id+'.bin',dist))}catch{}throw Error('sin celda '+id)}
const rects=[]
for(const id of crudas){
 const d=JSON.parse(gunzipSync(await celda(id)))
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 // La boca del garaje de Gran Plaza Bosa entra al edificio.
 for(const v of d[0])if(v[2]!=='Acceso a Parqueaderos')for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100,v[2]])
 if(!celdas.includes(id)){for(const p of d[1]){assert.ok(!(p[0] in D.predios),'el predio '+p[0]+' vive en '+id+' y nadie lo quita');solidos.push(p)}continue}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await A.prepararCelda(id);A.arboladoOnce(id,d);const n0=JSON.stringify(d);A.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const p of d[1]){solidos.push(p);if(A.sustituye(p[0]))vistos.add(p[0])}
 for(const [x,z] of d[3])for(const p of Object.values(D.predios))assert.ok(!p||!dentro(p,x,z),'árbol dentro de un edificio '+[x,z])
 A.murosInstitucionales(id,(...o)=>{assert.ok(o.every(Number.isFinite)&&o[2]>0&&o[3]>0);rects.push(o)})
 for(const n of [0,1,2]){
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-8&&p[1]<45,id+' '+p)
  const b={face(m,p){assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4,'cara de '+p.length);p.forEach(punto);if(n===2)(placas[id]??=[]).push(p)},box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z])},rod(m,k,a,q){punto(a);punto(q)}}
  for(const _ of A.dibujar(b,{id},n,d,altura,T,null));
 }
}
const ids=Object.keys(D.predios).filter(i=>D.predios[i]).map(Number)
assert.deepEqual([...vistos].sort(),ids.sort(),'huellas sin celda')
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
// Vías por cuadros de 32 m: basta mirar las de al lado.
const cuadros=new Map()
for(const v of vias)for(let i=Math.floor(Math.min(v[0][0],v[1][0])/32)-1;i<=Math.floor(Math.max(v[0][0],v[1][0])/32)+1;i++)for(let j=Math.floor(Math.min(v[0][1],v[1][1])/32)-1;j<=Math.floor(Math.max(v[0][1],v[1][1])/32)+1;j++){const k=i+'_'+j;if(!cuadros.has(k))cuadros.set(k,[]);cuadros.get(k).push(v)}
const holgura=p=>(cuadros.get(Math.floor(p[0]/32)+'_'+Math.floor(p[1]/32))??[]).reduce((m,[a,b,w,s])=>{const h=aSeg(p,a,b)-w;return h<m[0]?[h,s]:m},[1e9])
// Sólo cuentan los predios a menos de 250 m de uno de estos.
{const c=ids.map(i=>D.predios[i][0]),cerca=solidos.filter(p=>c.some(q=>Math.hypot(q[0]-p[3][0][0],q[1]-p[3][0][1])<250));solidos.length=0;solidos.push(...cerca)}
const revisar=(p,que,minimo)=>{for(const q of contorno(p)){const [h,v]=holgura(q);assert.ok(h>minimo,que+' a '+h.toFixed(1)+' m de '+v+' en '+q.map(Math.round))}}
for(const i of ids)revisar(D.predios[i],'predio '+i,1.2)
for(const [i,[p]] of D.plazoletas.entries())revisar(p,'plazoleta '+i,.3)
for(const l of D.lotes)l.pisos.forEach((p,i)=>revisar(p,l.id+' piso '+i,.3))
const esquinas=([x,z,w,l,g])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*Math.cos(g)-b*l/2*Math.sin(g),z+a*w/2*Math.sin(g)+b*l/2*Math.cos(g)])
for(const o of rects)revisar(esquinas(o),'obstáculo',1.2)
for(const a of D.arboles)assert.ok(holgura(a)[0]>1&&!solidos.some(p=>dentro(p[3],a[0],a[1])),'árbol mal puesto '+a)
// Los cuerpos no se enciman entre sí ni con otros predios.
for(const i of ids)for(const p of solidos)if(p[0]!==i)for(const q of p[3])assert.ok(!dentro(D.predios[i],...q)||D.predios[i].some((a,k,r)=>aSeg(q,a,r[(k+1)%r.length])<.6),'el predio '+p[0]+' entra en '+i+' por '+q)
// Cada cupo en su piso, sin edificio encima, sin otro cupo pisándolo y sin columnas.
for(const l of D.lotes){
 assert.ok(l.cupos.length>40,l.id)
 for(const [i,c] of l.cajones.entries()){
  assert.ok(l.pisos.some(p=>dentro(p,c.x,c.z)),l.id+' cupo fuera del asfalto '+c.x+','+c.z)
  for(const p of solidos)assert.ok(!dentro(p[3],c.x,c.z)&&!p[3].some((a,k,r)=>aSeg([c.x,c.z],a,r[(k+1)%r.length])<1.1),l.id+' cupo contra el predio '+p[0]+' '+[c.x,c.z].map(Math.round))
  for(const o of l.cajones.slice(i+1))assert.ok(Math.hypot(o.x-c.x,o.z-c.z)>2.3,l.id+' cupos encimados')
  for(const o of rects)assert.ok(!dentro(esquinas(o),c.x,c.z)&&Math.hypot(o[0]-c.x,o[1]-c.z)>1.15,l.id+' cupo contra una columna '+o)
 }
}
// Puertas: camino libre desde el andén hasta la fachada, también por entre las rejas.
const {tramos}=await rejas()
for(const [nombre,r] of Object.entries(D.recorridos)){
 assert.ok(holgura(r[0])[0]<6,nombre+': no sale de la calle')
 for(let i=1;i<r.length;i++)for(let t=0;t<=1;t+=.02){const p=[0,1].map(k=>r[i-1][k]+(r[i][k]-r[i-1][k])*t);assert.ok(!solidos.some(s=>dentro(s[3],...p)),nombre+': edificio en '+p.map(Math.round));assert.ok(!rects.some(o=>dentro(esquinas(o),...p)),nombre+': columna en '+p);assert.ok(!tramos.some(([a,b])=>aSeg(p,a,b)<.35),nombre+': reja en '+p.map(Math.round))}
 const f=r.at(-1);assert.ok(ids.some(i=>D.predios[i].some((a,k,q)=>aSeg(f,a,q[(k+1)%q.length])<1.3)),nombre+': no llega a la fachada')
}
// Gente y puestos: en suelo libre, fuera de la calzada; quien camina no atraviesa nada.
const G=await import('../dist/centrosRestantesGente.js')
for(const g of G.genteCentros){const [a,b,c,d]=g.ruta??[g.x,g.z,g.x,g.z];for(let t=0;t<=1;t+=.04){const p=[a+(c-a)*t,b+(d-b)*t];assert.ok(holgura(p)[0]>.4,'gente en la calzada '+p.map(Math.round));assert.ok(!solidos.some(s=>dentro(s[3],...p))&&!rects.some(o=>dentro(esquinas(o),...p))&&!tramos.some(([u,v])=>aSeg(p,u,v)<.35),'gente contra un muro '+p.map(Math.round))}}
for(const {x,z} of G.puestosCentros)assert.ok(holgura([x,z])[0]<14&&!solidos.some(s=>dentro(s[3],x,z)),'puesto lejos del andén '+[x,z]+' '+holgura([x,z]))
async function rejas(){const j=JSON.parse(await readFile(new URL('predios/cerramientos/centrosRestantes.json',import.meta.url)));return {tramos:j.tramos.flatMap(t=>t.puntos.slice(1).map((q,i)=>[t.puntos[i],q]))}}
// Tope de peso por celda armada: antes de estos modelos, [lejos, media, cerca].
const antes={'3_69':[7419,18593,67856],'4_69':[8144,18176,70605],'-21_57':[5374,12807,40514],'-21_58':[4962,14049,40630],'-22_57':[6260,13480,51682],'-22_58':[6292,17366,51545],'-36_41':[9110,25989,98627],'-35_41':[10577,31097,125002],'-35_42':[14571,42727,170197],'3_70':[5517,13311,53781],'-36_42':[12882,37438,130796],'-36_54':[6377,17288,67080],'-37_54':[8324,22822,100360],'-36_55':[12413,33159,150579],'-37_55':[12261,33052,146958],'-44_43':[6914,19314,65446],'-45_43':[7236,19117,57807],'-44_42':[5290,15741,50550],'-45_42':[7258,19734,67233]},peso=[]
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{construirSector}=await preparar(false)
for(const id of celdas){assert.ok(antes[id],'falta el peso de '+id);for(const n of [0,1,2]){const g=await construirSector(id,n);let t=0;g.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});const tope=antes[id][n]*(n===2?1.2:1.021);assert.ok(t<=tope,id+' nivel '+n+': '+Math.round(t)+' triángulos, tope '+Math.round(tope));peso.push(id+'/'+n+' '+Math.round(t))}}
console.log('Centros restantes: '+ids.length+' cuerpos, '+D.lotes.reduce((s,l)=>s+l.cupos.length,0)+' cupos, '+Object.keys(D.recorridos).length+' recorridos a pie. Triángulos: '+peso.join(' · '))
process.exit(0)
