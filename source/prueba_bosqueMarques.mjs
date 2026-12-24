// Bosque del Marqués: vías que se suben en carro, portería por la que se cabe, edificios en su sitio, fuera de la calzada y dentro del peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
const {tapado}=await import('./ladera_tapado.mjs')
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{altura,cargarPagina}=await cargar('relieve'),{hypot,max,min,abs,ceil,cos,sin}=Math
for(const [x,z] of [[200,-4700],[850,-4700],[200,-5400],[850,-5400]])await cargarPagina(x,z)
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const D={};for(let i=0;i<5;i++)for(let j=-21;j<-17;j++){const c=i+'_'+j,d=await abrir(c);if(d)D[c]=d}
const vias=[];for(const c in D)for(const v of D[c][0])vias.push([v[2],v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const libre=(x,z)=>{let d=30;for(const [,w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
function recorrer(l,paso){const q=[];let s=0;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);if(!L)continue;const u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(;s<L;s+=paso)q.push([a+u*s,b+v*s,u,v]);s-=L}return q}
// --- Vías: dibujadas, sin escalones y con pendiente de carro. El ramal de servicio es una curva cerrada en la ladera ---
const {vias:mias}=JSON.parse(await readFile(new URL('./bosqueMarques/vias.json',import.meta.url)));let metros=0;const peor=[0,0,0]
for(const [n,cm,,l] of mias){const w=cm/100,q=recorrer(l,2),h=q.map(p=>altura(p[0],p[1])),serv=n==='Vía de servicio';metros+=q.length*2
 for(const p of recorrer(l,6))assert.ok(vias.some(([,,k])=>k.some((b,i)=>i&&seg(p[0],p[1],k[i-1],b)<.4)),`falta la vía ${n} en ${p.slice(0,2).map(Math.round)}`)
 q.forEach((p,i)=>{const donde=`${n} en ${p.slice(0,2).map(Math.round)}`,lado=abs(altura(p[0]-p[3]*w,p[1]+p[2]*w)-altura(p[0]+p[3]*w,p[1]-p[2]*w))/(2*w)*100;peor[2]=max(peor[2],lado);assert.ok(lado<(serv?16:12.5),`${donde}: ${lado.toFixed(0)} % de lado`)
  if(i>3){const s=abs(h[i]-h[i-4])/8*100;peor[0]=max(peor[0],s);assert.ok(s<21,`${donde}: ${s.toFixed(0)} %`)}
  if(i>7){const k=abs(h[i]-2*h[i-4]+h[i-8])/8*100;peor[1]=max(peor[1],k);assert.ok(k<7,`${donde}: quiebre de ${k.toFixed(1)}`)}})
}
const m=await cargar('bosqueMarques'),datos=await cargar('bosqueMarquesDatos'),po=await cargar('bosqueMarquesPorteria'),T=await import('../dist/three.module.min.js'),{conjuntoDe,prepararSede}=await cargar('sedes')
const F=await cargar('edificiosFoto'),{addMat}=await cargar('render');for(const [a,b] of [['concretoFoto','concrete_wall_004'],['ladrilloFoto','red_bricks_04']])if(!mats[a])addMat(a,b)
// --- Un solo modelo por predio ---
let predios=0
for(const c in datos.reemplazos){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 const foto=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).then(b=>JSON.parse(gunzipSync(b)).edificios,()=>({}))
 for(const id of datos.reemplazos[c]){predios++;assert.ok(D[c][1].some(e=>e[0]===id),'predio en otra celda '+id);assert.ok(!foto[id]||F.rehechos.has(id),'dos modelos en '+id);for(const q of g)if(q!==yo&&q.mod.arboladoOnce)assert.ok(!q.mod.sustituye?.(id,c),'dos módulos en '+id)}}
// --- Volúmenes: fuera de la calzada, caras hacia afuera y sin muro ciego alto a ras de la calle ---
let volumenes=0,caras=0,malas=0,ciego=0;const feos=[]
for(const c in datos.obras)datos.obras[c].forEach((f,k)=>{
 volumenes+=f[1].length;for(const [r] of f[1])for(let i=0;i<r.length;i+=2)assert.ok(libre(r[i],r[i+1])>1.4,`${f[0].t} sobre la calzada ${r[i]},${r[i+1]}: ${libre(r[i],r[i+1]).toFixed(2)}`)
 for(const n of [0,1,2]){const lista=[],b={face:(q,p,col,uv)=>lista.push([q,p.map(v=>[v[0],v[1]+altura(v[0],v[2]),v[2]]),uv]),box(){},rod(){}};m.construir(b,n,f,k,altura,T)
  if(n<2)assert.ok(lista.every(q=>q[0]==='urbano'),'detalle a media distancia')
  for(const [q,p,uv] of lista){assert.ok(p.length<5&&p.flat().every(Number.isFinite)&&uv.length===p.length*2,'cara mal hecha en '+f[0].t);if(q!=='glass'||n<2)continue
   const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0]));if(N.length()<1e-4)continue;N.normalize();caras++
   const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length);if(abs(N.y)>.3)malas++;else if(f[1].some(([r,H])=>dentro(r,C.x+N.x*.3,C.z+N.z*.3)&&C.y<altura(...f[0].q)+H-.6))malas++}
  if(n===2)for(const [r,H,,,tr] of f[1])for(const [i,a,e,y,cod] of tr){if(y!==-99||cod<3||e-a<4||r.length>12)continue
   const j=(i*2+2)%r.length,X=r[i*2],Z=r[i*2+1],L=hypot(r[j]-X,r[j+1]-Z),u=(r[j]-X)/L,v=(r[j+1]-Z)/L;let bajo=altura(...f[0].q)+.15+H // un cuerpo más bajo que un piso no es un muro ciego
   for(const [q,p] of lista){if(q!=='glass'&&q!=='solid')continue;const x=p.reduce((s,w)=>s+w[0],0)/p.length-X,z=p.reduce((s,w)=>s+w[2],0)/p.length-Z,s=x*u+z*v,o=x*v-z*u;if(s<a||s>e||abs(o)>.2)continue;bajo=min(bajo,...p.map(w=>w[1]))}
   const s=(a+e)/2,alto=bajo-altura(X+u*s+v*.5,Z+v*s-u*.5);ciego=max(ciego,alto);if(alto>3.2)feos.push(`${f[0].t} con ${alto.toFixed(1)} m de muro ciego en ${(X+u*s).toFixed(0)},${(Z+v*s).toFixed(0)}`)}}
})
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
assert.ok(!feos.length,'\n'+feos.join('\n'));assert.ok(volumenes>200&&predios>=28&&caras>700&&!malas,`${volumenes} volúmenes, ${predios} predios, al revés ${malas} de ${caras}`)
// --- Portería y estorbos: por cada carril pasa un carro de 2,2 m, y nada más pisa la vía ---
const cajas=[];for(const c of m.celdasBosqueMarques)m.murosInstitucionales(c,(x,z,w,l,a)=>cajas.push([x,z,w,l,a]))
const choca=(X,Z,r)=>cajas.find(([x,z,w,l,a])=>{const p=(X-x)*cos(a)+(Z-z)*sin(a),q=-(X-x)*sin(a)+(Z-z)*cos(a);return hypot(max(0,abs(p)-w/2),max(0,abs(q)-l/2))<r})
for(const [n,,,l] of mias)for(const [x,z] of recorrer(l,.5)){const q=choca(x,z,1.1);assert.ok(!q,`${n}: estorba ${q?.map(v=>v.toFixed(1))} en ${x.toFixed(1)},${z.toFixed(1)}`)}
for(const [x,z] of Object.values(datos.arboles).flat()){assert.ok(libre(x,z)>.8,'árbol en la calzada '+x+','+z);for(const l of Object.values(datos.obras))for(const f of l)for(const [r] of f[1])assert.ok(!dentro(r,x,z),'árbol dentro de un edificio '+x+','+z)}
// --- Peso [lejos, media, cerca] de cada celda antes de los barrios de la ladera (en 2_-20 y 3_-20 cuenta también Montearroyo): +20 % de cerca y +2 % en lo demás ---
const antes={'2_-19':[10651,25309,71337],'2_-20':[5811,12341,35868],'3_-19':[8602,15460,71318],'3_-20':[11638,21132,73409]}
for(const c in antes){const v=[];await F.prepararFotos(c);for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);if(n===2){const [m2,donde]=tapado(g,mias.map(([,cm,,l])=>[cm/100,l]),c,altura,mats);assert.ok(m2<=1,`${c}: ${m2} m² de vía bajo el pasto, desde ${donde}`)}let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
console.log(metros,'m de vías; pendiente',peor[0].toFixed(1),'%, quiebre',peor[1].toFixed(1),', de lado',peor[2].toFixed(1),'%;',predios,'predios,',volumenes,'volúmenes,',caras,'vidrios, muro ciego más alto',ciego.toFixed(1),'m,',cajas.length,'estorbos');process.exit(0)
