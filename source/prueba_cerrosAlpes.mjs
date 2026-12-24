// Cerros de los Alpes y Reserva de la Sierra: vías privadas que se suben en carro sin escalones ni pasto encima, torres en su lote y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{altura,cargarPagina}=await cargar('relieve'),{hypot,max,min,abs,ceil}=Math
for(const x of [1100,1500,1800])for(const z of [-3650,-3200])await cargarPagina(x,z)
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const D={};for(let i=4;i<8;i++)for(let j=-15;j<-10;j++){const c=i+'_'+j,d=await abrir(c);if(d)D[c]=d}
// Cotas de IDECA 2025 sobre 2.550 m en el eje: la curva de la 121, la portería, el cruce de arriba, la última torre y Reserva de la Sierra.
for(const [x,z,h] of [[1469,-3154,49],[1385.6,-3283.6,66],[1552.9,-3329.3,94],[1792,-3282.4,121],[1379.3,-3661.1,57]])assert.ok(abs(altura(x,z)-h)<2,`suelo en ${x},${z}: ${altura(x,z).toFixed(1)} y no ${h}`)
const vias=[];for(const c in D)for(const v of D[c][0])vias.push([v[2],v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const mias=vias.filter(([n,,l])=>n==='Vía interna'||n==='Calle 121'&&l[0][0]>1366&&l.at(-1)[0]>1366)
function recorrer(l,paso){const q=[];let falta=0;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);if(!L)continue;const u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(let s=falta;s<L;s+=paso)q.push([a+u*s,b+v*s,u,v]);falta=(ceil((L-falta)/paso)*paso+falta)-L}return q}
let metros=0;const peor=[0,0,0]
for(const [n,w,l] of mias){const q=recorrer(l,2),h=k=>altura(q[k][0],q[k][1]),en=i=>q[i].slice(0,2).map(Math.round);metros+=q.length*2
 for(let i=0;i<q.length;i++){
  const [x,z,u,v]=q[i],lado=abs(altura(x-v*w,z+u*w)-altura(x+v*w,z-u*w))/(2*w)*100;peor[2]=max(peor[2],lado);assert.ok(lado<13,`${n}: ${lado.toFixed(0)} % de lado en ${en(i)}`)
  if(i>3){const s=abs(h(i)-h(i-4))/8*100;peor[0]=max(peor[0],s);assert.ok(s<20,`${n}: ${s.toFixed(0)} % en ${en(i)}`)}
  if(i>7){const k=abs(h(i)-2*h(i-4)+h(i-8))/8*100;peor[1]=max(peor[1],k);assert.ok(k<9,`${n}: quiebre de ${k.toFixed(1)} puntos en ${en(i)}`)}}}
assert.ok(metros>2100,'faltan vías internas: '+metros+' m')
// La red queda unida: cada punta de una vía privada toca otra vía, salvo los fondos.
const cerca=(p,yo)=>vias.some(v=>v!==yo&&v[2].some(q=>hypot(q[0]-p[0],q[1]-p[1])<.3)),sueltas=mias.flatMap(v=>[v[2][0],v[2].at(-1)].filter(p=>!cerca(p,v)));assert.ok(sueltas.length<=12,'vías sueltas en '+JSON.stringify(sueltas))
console.log(metros,'m de vías; peor pendiente',peor[0].toFixed(1),'%, quiebre',peor[1].toFixed(1),', de lado',peor[2].toFixed(1),'%, fondos',sueltas.length)

// --- Edificios: cada volumen fuera de la calzada, una sola vez, con caras hacia afuera y muros hasta el suelo ---
const m=await cargar('cerrosAlpes'),datos=await cargar('cerrosAlpesDatos'),T=await import('../dist/three.module.min.js'),{conjuntoDe,prepararSede}=await cargar('sedes'),F=await cargar('edificiosFoto')
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const libre=(x,z)=>{let d=30;for(const [,w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const en=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
for(const c in datos.reemplazos){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 const foto=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).then(b=>JSON.parse(gunzipSync(b)).edificios,()=>({}))
 for(const id of datos.reemplazos[c]){assert.ok(D[c][1].some(e=>e[0]===id),'predio en otra celda '+id);assert.ok(!foto[id],'dos modelos en '+id);for(const q of g)if(q!==yo&&q.mod.arboladoOnce)assert.ok(!q.mod.sustituye?.(id,c),'dos módulos en '+id)}}
let caras=0,malas=0;const clase={}
for(const c in datos.edificios)datos.edificios[c].forEach((f,k)=>{
 clase[f[0]]=(clase[f[0]]??0)+1;const r=f[3];for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length;for(const t of [0,.25,.5,.75]){const x=r[i]+(r[j]-r[i])*t,z=r[i+1]+(r[j+1]-r[i+1])*t;assert.ok(libre(x,z)>(f[0]==='pabellon'?.85:1.4),`${f[0]} a ${libre(x,z).toFixed(1)} m de la calzada en ${x.toFixed(0)},${z.toFixed(0)}`)}}
 for(const n of [0,1,2]){const l=[];m.construir({face:(q,p,col,uv)=>l.push([q,p.map(v=>[v[0],v[1]+altura(v[0],v[2]),v[2]])]),box(){},rod(){}},n,f,k,altura,T,mats)
  if(n<2)assert.ok(l.every(([q])=>q==='urbano'),'detalle de lejos en '+f[0])
  let bajo=0;for(const [q,p] of l){assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mal hecha en '+f[0])
   const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0]));if(N.length()<1e-4)continue;N.normalize();if(abs(N.y)>.3)continue;if(p.some(v=>v[1]<altura(v[0],v[2])-.2))bajo++;if(f[0]==='apto'&&q!=='glass'&&q!=='urbano')continue
   const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length),hay=t=>en(r,C.x+N.x*t,C.z+N.z*t);caras++;if(hay(.4)&&!hay(-.4))malas++}
  assert.ok(bajo>=r.length/2-(f[0]==='apto'?6:0),`${f[0]} no baja hasta el suelo: ${bajo} de ${r.length/2} lados`)}
})
assert.ok(clase.torre>=22&&clase.apto===8&&clase.pabellon===3,JSON.stringify(clase));assert.ok(!malas,'al revés '+malas+' de '+caras)
let cosas=0;for(const c of m.celdasCerrosAlpes)m.murosInstitucionales(c,(x,z,w,l,a)=>{cosas++;for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>.12,`estorba el paso ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const [x,z] of Object.values(datos.arboles).flat())assert.ok(libre(x,z)>1.4,'árbol en la calzada '+x+','+z)

// --- Peso [lejos, media, cerca] y calzada tapada por pasto ---
const antes={'5_-12':[16900,35122,116215],'6_-12':[11467,22871,88903],'7_-12':[3130,9922,37057],'5_-13':[24255,45569,142876],'6_-13':[2586,9488,37603],'7_-13':[2100,8256,33204],'5_-14':[11116,22664,85755],'6_-14':[3110,10272,42187]}
// Estaban casi vacías (sin vías ni bosque): su tope es el promedio de sus vecinas construidas, 5_-12, 5_-13, 6_-12 y 5_-14.
const vacias=new Set(['6_-13','7_-13','7_-12','6_-14']),vecinas=[0,1,2].map(n=>['5_-12','5_-13','6_-12','5_-14'].reduce((s,c)=>s+antes[c][n]/4,0)),suma=[0,0,0],P=.5
const sueloVerde=o=>o.material===mats.grass,sueloVia=new Set([mats.road,mats.pavers,mats.paving,mats.paint])
function tapado(g,c){
 const [i,j]=c.split('_').map(Number),alto=new Map(),X0=i*256-128,Z0=j*256-243,mias=vias.filter(v=>v[2].some(([x,z])=>x>X0-20&&x<X0+276&&z>Z0-20&&z<Z0+276)),d=new Set()
 for(const [,w,l] of mias)for(let h=1;h<l.length;h++){const [a,e]=[l[h-1],l[h]];for(let x=ceil((min(a[0],e[0])-w-2.4)/P);x*P<=max(a[0],e[0])+w+2.4;x++)for(let z=ceil((min(a[1],e[1])-w-2.4)/P);z*P<=max(a[1],e[1])+w+2.4;z++)if(seg(x*P,z*P,a,e)<w+2.4)d.add(x*65536+z)}
 g.updateMatrixWorld(true);g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const verde=sueloVerde(o);if(!verde&&!sueloVia.has(o.material))return
  const p=o.geometry.attributes.position.array,ix=o.geometry.index.array,e=o.matrixWorld.elements
  for(let k=0;k<ix.length;k+=3){const [A,B,C]=[0,1,2].map(q=>{const h=ix[k+q]*3;return [p[h]+e[12],p[h+1]+e[13],p[h+2]+e[14]]}),det=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(abs(det)<1e-6)continue
   for(let a=ceil(min(A[0],B[0],C[0])/P);a*P<=max(A[0],B[0],C[0]);a++)for(let b=ceil(min(A[2],B[2],C[2])/P);b*P<=max(A[2],B[2],C[2]);b++){if(!d.has(a*65536+b))continue;const x=a*P,z=b*P,w=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/det,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/det;if(w<0||v<0||w+v>1)continue
    const y=w*A[1]+v*B[1]+(1-w-v)*C[1];const K=a+','+b,q=alto.get(K)??alto.set(K,[-1e9,-1e9]).get(K);q[verde?0:1]=max(q[verde?0:1],y)}}})
 assert.ok([...alto.values()].filter(q=>q[1]>-1e8).length*P*P>200,'la medida de calzada tapada no encontró la vía en '+c)
 return [...alto].filter(([,[a,b]])=>b>-1e8&&a>b+.004).map(([k])=>k.split(',').map(v=>v*P))
}
for(const c in antes){const v=[];try{await F.prepararFotos(c)}catch{}for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t));suma[n]+=v[n]
  if(n===2){const q=tapado(g,c);console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '),'tapado',q.length*P*P,'m²');assert.ok(q.length*P*P<=1,`${c}: pasto sobre ${q.length*P*P} m² de calzada o andén, por ejemplo en ${q[0]}`)}}
 v.forEach((t,n)=>assert.ok(t<=(vacias.has(c)?vecinas[n]:antes[c][n]*(n===2?1.2:1.02)),`${c} se pasó en el nivel ${n}: ${t}`))}
for(const n of [0,1,2]){const a=Object.values(antes).reduce((s,v)=>s+v[n],0);console.log(['lejos','media','cerca'][n],'suma',suma[n],'antes',a,((suma[n]/a-1)*100).toFixed(1)+'%');assert.ok(suma[n]<=a*(n===2?1.2:1.05),'la suma de las ocho se pasó en el nivel '+n)}
console.log(JSON.stringify(clase),caras,'caras,',cosas,'estorbos; tope de las vacías',vecinas.map(Math.round).join(' '));process.exit(0)
