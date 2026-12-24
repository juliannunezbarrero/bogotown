// Sierras del Moral: vías que se suben en carro, portería por la que se cabe, casas, torres y muros fuera de la calzada, canchas planas y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
const {tapado}=await import('./ladera_tapado.mjs')
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{altura,cargarPagina}=await cargar('relieve'),{hypot,max,min,abs,cos,sin}=Math
for(const x of [200,850])for(const z of [-5400,-5950])await cargarPagina(x,z)
const J=async f=>JSON.parse(await readFile(new URL(f,import.meta.url))),abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const D={};for(let i=1;i<4;i++)for(let j=-22;j<-19;j++)D[i+'_'+j]=await abrir(i+'_'+j)
const vias=[];for(const c in D)for(const v of D[c]?.[0]??[])vias.push([v[2],v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const libre=(x,z)=>{let d=30;for(const [,w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
function recorrer(l,paso){const q=[];let s=0;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);if(!L)continue;const u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(;s<L;s+=paso)q.push([a+u*s,b+v*s,u,v]);s-=L}return q}
const cuesta=q=>max(...q.map((p,i)=>i>3?abs(altura(p[0],p[1])-altura(q[i-4][0],q[i-4][1]))/8*100:0))
// --- Vías: dibujadas, sin escalones y sin caída de lado ---
const {vias:mias}=await J('./sierrasMoral/vias.json');let metros=0;const peor=[0,0,0]
for(const [n,cm,,l] of mias){const w=cm/100,q=recorrer(l,2),h=q.map(p=>altura(p[0],p[1]));metros+=q.length*2
 for(const p of recorrer(l,6))assert.ok(vias.some(([,W,k])=>abs(W-w)<.01&&k.some((b,i)=>i&&seg(p[0],p[1],k[i-1],b)<.4)),`falta la vía ${n} en ${p.slice(0,2).map(Math.round)}`)
 q.forEach((p,i)=>{const donde=`${n} en ${p.slice(0,2).map(Math.round)}`,lado=abs(altura(p[0]-p[3]*w,p[1]+p[2]*w)-altura(p[0]+p[3]*w,p[1]-p[2]*w))/(2*w)*100;peor[2]=max(peor[2],lado);assert.ok(lado<(i<4?21:16),`${donde}: ${lado.toFixed(0)} % de lado`)
  if(i>3){const s=abs(h[i]-h[i-4])/8*100;peor[0]=max(peor[0],s);assert.ok(s<22,`${donde}: ${s.toFixed(0)} %`)}
  if(i>7){const k=abs(h[i]-2*h[i-4]+h[i-8])/8*100;peor[1]=max(peor[1],k);assert.ok(k<10,`${donde}: quiebre de ${k.toFixed(1)}`)}})}
// Los ramales de la Séptima. El sur de la 142 es de Bosques de la Cañada y queda en 31 %, contra 15 % real: con muestras de 8 m no baja sin inclinar la Séptima.
const {vecinas}=await J('./montearroyo/vias.json'),ramales=[]
for(const [n,tope] of [['Calle 142, ramal sur',32],['Calle 142, ramal norte',26],['Sierras del Moral, entrada',18],['Sierras del Moral, salida',23]]){const s=cuesta(recorrer(vecinas.find(v=>v[0]===n)[3],2));ramales.push(`${n} ${s.toFixed(0)} %`);assert.ok(s<tope,`${n}: ${s.toFixed(1)} %`)}
const m=await cargar('sierrasMoral'),datos=await cargar('sierrasMoralDatos'),L=await cargar('barriosLadera'),T=await import('../dist/three.module.min.js'),{conjuntoDe,prepararSede}=await cargar('sedes')
const F=await cargar('edificiosFoto'),{addMat}=await cargar('render');for(const [a,b] of [['concretoFoto','concrete_wall_004'],['ladrilloFoto','red_bricks_04']])if(!mats[a])addMat(a,b)
// --- Un solo modelo por predio ---
let predios=0
for(const c in datos.reemplazos){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 const foto=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).then(b=>JSON.parse(gunzipSync(b)).edificios,()=>({}))
 for(const id of datos.reemplazos[c]){predios++;assert.ok(D[c][1].some(e=>e[0]===id),'predio en otra celda '+id);assert.ok(!foto[id]||F.rehechos.has(id),'dos modelos en '+id);for(const q of g)if(q!==yo&&q.mod.arboladoOnce)assert.ok(!q.mod.sustituye?.(id,c),'dos módulos en '+id)}}
// --- Volúmenes: fuera de la calzada, caras bien hechas, apoyados en el suelo y sin detalle a media distancia ---
let volumenes=0;const lista=[],anota={face:(q,p,col,uv)=>{assert.ok(p.length<5&&p.flat().every(Number.isFinite)&&uv.length===p.length*2,'cara mal hecha');lista.push([q,p])},box(){},rod(){}}
const sinPiel=q=>q==='urbano'||q==='solid'||q==='pielPopular'
const armar=(que,dibuja,puntos,margen)=>{volumenes++
 for(const [x,z] of puntos)assert.ok(libre(x,z)>margen,`${que} sobre la calzada en ${x.toFixed(1)},${z.toFixed(1)}: ${libre(x,z).toFixed(2)}`)
 lista.length=0;dibuja(1);assert.ok(lista.length<180&&lista.every(q=>sinPiel(q[0])),que+': detalle a media distancia')
 lista.length=0;dibuja(2);const pie=min(...lista.flatMap(q=>q[1].map(p=>p[1])));assert.ok(pie<-.2,`${que} flota en ${puntos[0].map(Math.round)}: ${pie.toFixed(2)}`)}
const planta=([x,z,t,e])=>[[0,-2.25],[15.75,-2.25],[15.75,2.25],[0,2.25],[2.25,-6.75],[11.25,-6.75]].map(([s,o])=>[x+cos(t)*s-e*sin(t)*o,z+sin(t)*s+e*cos(t)*o]),cuadro=([x,z,t,l])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(cos(t)*a-sin(t)*b)*l/2,z+(sin(t)*a+cos(t)*b)*l/2])
for(const c in datos.edificios)datos.edificios[c].forEach((f,k)=>armar(f[0],n=>L.construir(anota,n,f,k,altura,T,mats),f[3].flatMap((v,i,r)=>i%2?[]:[[v,r[i+1]]]),1.4))
for(const c in datos.casas)datos.casas[c].forEach((f,k)=>armar('casa',n=>m.casa(anota,n,f,k,altura,T,mats),planta(f),1.4))
for(const c in datos.garajes)datos.garajes[c].forEach((f,k)=>armar('garaje',n=>m.garaje(anota,n,f,k,altura,T),cuadro(f),.5))
const cuantas=Object.values(datos.casas).flat().length;assert.ok(cuantas===19&&volumenes===64,`${cuantas} casas, ${volumenes} volúmenes`)
// Ninguna cara de una casa al revés: vistas desde afuera, techos hacia arriba y testeros hacia los lados.
for(const [n,f] of Object.values(datos.casas).flat().entries()){lista.length=0;m.casa(anota,2,f,n,altura,T,mats);const C=planta(f),cx=(C[0][0]+C[1][0]+C[2][0]+C[3][0])/4,cz=(C[0][1]+C[1][1]+C[2][1]+C[3][1])/4;let v=0
 for(const [q,p] of lista){const V=p.map(a=>new T.Vector3(a[0],a[1]+altura(a[0],a[2]),a[2])),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0])).normalize();if(q==='pielPopular')assert.ok(N.y>0,'techo al revés');if(q==='glass'){v++;const s=(V[0].x-cx)*cos(f[2])+(V[0].z-cz)*sin(f[2]),e=N.x*cos(f[2])+N.z*sin(f[2]);if(abs(e)>.9)assert.ok(s>-6.5||e<0,'ventana hacia adentro')}}assert.ok(v>=10,'casa sin ventanas')}
// --- Canchas: planas y libres ---
for(const [x,z,t,w,l] of Object.values(datos.canchas).flat()){const h=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>altura(x+cos(t)*a*w/2-sin(t)*b*l/2,z+sin(t)*a*w/2+cos(t)*b*l/2));assert.ok(max(...h)-min(...h)<.15,'cancha inclinada en '+x+','+z)}
// --- Estorbos: por cada carril pasa un carro de 2,2 m ---
const cajas=[];for(const c of m.celdasSierrasMoral)m.murosInstitucionales(c,(x,z,w,l,a)=>cajas.push([x,z,w,l,a]))
const choca=(X,Z,r)=>cajas.find(([x,z,w,l,a])=>{const p=(X-x)*cos(a)+(Z-z)*sin(a),q=-(X-x)*sin(a)+(Z-z)*cos(a);return hypot(max(0,abs(p)-w/2),max(0,abs(q)-l/2))<r})
for(const [n,cm,,l] of mias)for(const [x,z,u,v] of recorrer(l,.5))for(const o of cm>300?[-1.6,1.6]:[0]){const q=choca(x-v*o,z+u*o,1.1);assert.ok(!q,`${n}: estorba ${q?.map(k=>k.toFixed(1))} en ${x.toFixed(1)},${z.toFixed(1)}`)}
const fijo=Object.values(datos.muros).flat();for(const [x,z,X,Z] of fijo)for(const t of [0,.5,1])assert.ok(libre(x+(X-x)*t,z+(Z-z)*t)>2.55,`muro sobre el andén en ${x},${z}`)
const arboles=Object.values(datos.arboles).flat();for(const [x,z] of arboles)assert.ok(libre(x,z)>.8,'árbol en la calzada '+x+','+z)
// --- Peso [lejos, media, cerca] de cada celda antes de los barrios de la ladera; en 3_-21 cuenta también Montearroyo ---
const antes={'1_-21':[12142,30436,86797],'2_-21':[10417,22183,67106],'2_-22':[6707,14686,48734],'3_-21':[10680,19060,70096],'3_-22':[8347,15197,66303]}
for(const c in antes){const v=[];await F.prepararFotos(c);for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);if(n===2){const [m2,donde]=tapado(g,mias.map(([,cm,,l])=>[cm/100,l]),c,altura,mats);assert.ok(m2<=1,`${c}: ${m2} m² de vía bajo el pasto, desde ${donde}`)}let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
console.log(metros,'m de vías; pendiente',peor[0].toFixed(1),'%, quiebre',peor[1].toFixed(1),', de lado',peor[2].toFixed(1),'%;',ramales.join(', '),';',predios,'predios,',volumenes,'volúmenes,',cajas.length,'estorbos,',arboles.length,'árboles');process.exit(0)
