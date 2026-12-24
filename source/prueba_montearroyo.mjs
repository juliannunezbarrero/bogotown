// Montearroyo: relieve real, vías que se suben en carro, Séptima sin escalones ni caída lateral, y edificios fuera de la calzada.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {tapado} from './ladera_tapado.mjs'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{altura,cargarPagina}=await cargar('relieve'),{hypot,max,min,abs,ceil}=Math
for(const [x,z] of [[200,-4700],[850,-4700],[1200,-4700],[200,-5400],[850,-5400],[1200,-5400],[200,-5950],[500,-5950]])await cargarPagina(x,z)
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const D={};for(let i=0;i<6;i++)for(let j=-26;j<-17;j++){const c=i+'_'+j,d=await abrir(c);if(d)D[c]=d}
const {vias:mias}=JSON.parse(await readFile(new URL('./montearroyo/vias.json',import.meta.url)))
// Cotas de IDECA 2025 sobre 2.550 m en el eje: portería, primera curva, segunda curva, medio, cruce de arriba, ramal del sur y final del camino alto.
for(const [x,z,h] of [[394,-5110,33],[388,-5202,45],[478,-5114,62],[593,-5217,85],[735,-5282,90],[884,-5400,104],[997,-5386,108],[990,-5131,122],[1100,-5343,133]])assert.ok(abs(altura(x,z)-h)<2.5,`suelo en ${x},${z}: ${altura(x,z).toFixed(1)} y no ${h}`)
function recorrer(l,paso){const q=[];let falta=0;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);if(!L)continue;const u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(let s=falta;s<L;s+=paso)q.push([a+u*s,b+v*s,u,v]);falta=(ceil((L-falta)/paso)*paso+falta)-L}return q}
const lado=([x,z,u,v],w)=>abs(altura(x-v*w,z+u*w)-altura(x+v*w,z-u*w))/(2*w)*100,vias=[]
for(const c in D)for(const v of D[c][0])vias.push([v[2],v[0]/100,v[3].map(p=>p.map(q=>q/10)),v[1]])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
let internas=0,peor=[0,0,0,0,0]
for(const [n,cm,,l] of mias){const w=cm/100,q=recorrer(l,2);internas+=q.length*2
 // El camino a las casas de arriba es así de empinado en la realidad (33 % en IDECA).
 for(const p of recorrer(l,6))assert.ok(vias.some(([,W,k])=>k.some((b,i)=>i&&seg(p[0],p[1],k[i-1],b)<.4)),`falta la vía ${n} en ${p.slice(0,2).map(Math.round)}`)
 for(let i=4;i<q.length;i++){const s=abs(altura(q[i][0],q[i][1])-altura(q[i-4][0],q[i-4][1]))/8*100;peor[0]=max(peor[0],s);assert.ok(s<(q[i][0]>1030?33:24),`${n}: ${s.toFixed(0)} % en ${q[i].slice(0,2).map(Math.round)}`)}
 for(let i=8;i<q.length;i++){const h=k=>altura(q[i-k][0],q[i-k][1]),k=abs(h(0)-2*h(4)+h(8))/8*100;peor[1]=max(peor[1],k);assert.ok(k<9,`${n}: quiebre de ${k.toFixed(1)} puntos en ${q[i].slice(0,2).map(Math.round)}`)}
 for(const p of q){peor[2]=max(peor[2],lado(p,w));assert.ok(lado(p,w)<16,`${n}: ${lado(p,w).toFixed(0)} % de lado en ${p.slice(0,2).map(Math.round)}`)}
}
for(const [n,w,l,t] of vias)if(n==='Avenida Carrera 7'&&t>1){const q=recorrer(l,4).filter(p=>p[1]<-4650&&p[1]>-6500)
 for(let i=6;i<q.length;i++){const L=hypot(q[i][0]-q[i-6][0],q[i][1]-q[i-6][1]);if(L<18||L>25)continue;const s=abs(altura(q[i][0],q[i][1])-altura(q[i-6][0],q[i-6][1]))/L*100;peor[3]=max(peor[3],s);assert.ok(s<8,`Séptima a lo largo ${s.toFixed(1)} % en ${q[i].slice(0,2).map(Math.round)}`)}
 for(const p of q){peor[4]=max(peor[4],lado(p,w));assert.ok(lado(p,w)<5&&lado(p,w+2.6)<6,`Séptima de lado ${lado(p,w).toFixed(1)} y ${lado(p,w+2.6).toFixed(1)} % en ${p.slice(0,2).map(Math.round)}`)}}
// Los Cedros, en la orilla del relieve: cada calle queda como en IDECA 2025, sin rampa añadida por la fundición (149, 150 y 151 llegaron a 30, 25 y 24 %).
const cedros={'Calle 149':[18,0],'Calle 150':[15,0],'Calle 151':[15,0]}
for(const [n,w,l] of vias)if(cedros[n]&&l[0][0]>300){const q=recorrer(l,4);for(let i=6;i<q.length;i++){const L=hypot(q[i][0]-q[i-6][0],q[i][1]-q[i-6][1]);if(L<20)continue;const s=abs(altura(q[i][0],q[i][1])-altura(q[i-6][0],q[i-6][1]))/L*100;cedros[n][1]=max(cedros[n][1],s);assert.ok(s<cedros[n][0]+2,`${n}: ${s.toFixed(1)} % en ${q[i].slice(0,2).map(Math.round)}, y la real es ${cedros[n][0]}`)}}
console.log(Object.entries(cedros).map(([n,[r,s]])=>`${n}: ${s.toFixed(1)} % (IDECA ${r})`).join(', '))
// Ninguna calzada interna pisa un edificio.
for(const c in D)for(const e of D[c][1])for(const [n,cm,,l] of mias)for(const [X,Z] of e[3])for(let k=1;k<l.length;k++)assert.ok(seg(X/10,Z/10,l[k-1],l[k])>cm/100+.6,`${n} pisa el predio ${e[0]} en ${X/10},${Z/10}: ${(seg(X/10,Z/10,l[k-1],l[k])-cm/100).toFixed(1)}`)
console.log(internas,'m de vías internas; peor pendiente',peor[0].toFixed(1),'%, quiebre',peor[1].toFixed(1),', de lado',peor[2].toFixed(1),'%. Séptima:',peor[3].toFixed(1),'% a lo largo y',peor[4].toFixed(1),'% de lado en la calzada')

// --- Edificios: cada volumen en su lote, una sola vez, con caras hacia afuera, sin muro ciego alto a la calle, y dentro del peso ---
const m=await cargar('montearroyo'),datos=await cargar('montearroyoDatos'),L=await cargar('barriosLadera'),T=await import('../dist/three.module.min.js'),{conjuntoDe,prepararSede}=await cargar('sedes')
const en=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
const libre=(x,z)=>{let d=30;for(const [,w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
const F=await cargar('edificiosFoto'),{addMat}=await cargar('render');for(const [a,b] of [['concretoFoto','concrete_wall_004'],['ladrilloFoto','red_bricks_04']])if(!mats[a])addMat(a,b)
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
const feos=[];let volumenes=0,caras=0,malas=0,ciego=0;const clase={}
for(const c in datos.reemplazos){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 const foto=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).then(b=>JSON.parse(gunzipSync(b)).edificios,()=>({}))
 for(const id of datos.reemplazos[c]){assert.ok(D[c][1].some(e=>e[0]===id),'predio en otra celda '+id);assert.ok(!foto[id],'dos modelos en '+id);for(const q of g)if(q!==yo&&q.mod.arboladoOnce)assert.ok(!q.mod.sustituye?.(id,c),'dos módulos en '+id)}}
for(const c in datos.edificios)datos.edificios[c].forEach((f,k)=>{
 volumenes++;clase[f[0]]=(clase[f[0]]??0)+1;const lista=[],b={face:(q,p,col,uv)=>lista.push([q,p.map(v=>[v[0],v[1]+altura(v[0],v[2]),v[2]]),uv]),box(){},rod(){}};L.construir(b,2,f,k,altura,T,mats)
 const media=[];L.construir({face:q=>media.push(q),box(){},rod(){}},1,f,k,altura,T,mats);assert.ok(media.every(q=>q==='urbano'||q==='pielPopular'||q==='ladrilloFoto'&&!mats.pielPopular),'detalle a media distancia '+media)
 for(const [q,p] of lista){assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mal hecha en '+f[0]);if(q!=='glass'&&q!=='urbano'||f[0]==='chale')continue
  const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0]));if(N.length()<1e-4)continue;N.normalize();caras++;if(abs(N.y)>.3){if(N.y<0)malas++;continue}
  const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length),hay=t=>en(f[3],C.x+N.x*t,C.z+N.z*t);if(hay(.5)&&!hay(-.5))malas++}
 if(f[0]==='chale'){const [x,z,w,d,t]=f[3];for(const [a,e] of [[-w/2,d/2],[w/2,d/2]])assert.ok(libre(x+a*Math.cos(t)-e*Math.sin(t),z+a*Math.sin(t)+e*Math.cos(t))>1.4,'chalé sobre la calzada')
  for(const [q,p] of lista)if(q==='pavers'){const [A,B,C]=p;assert.ok((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0,'rampa al revés')}return}
 const r=f[3];for(let i=0;i<r.length;i+=2)assert.ok(libre(r[i],r[i+1])>1.4,f[0]+' sobre la calzada '+r[i]+','+r[i+1])
 // Muro ciego: del suelo a la ventana, puerta o portón más bajo de cada cara que da a una vía.
 r.forEach((_,i)=>{if(i%2)return;const j=(i+2)%r.length,X=r[i],Z=r[i+1],W=hypot(r[j]-X,r[j+1]-Z);if(f[4][i/2]<2||W<4)return;const u=(r[j]-X)/W,v=(r[j+1]-Z)/W;let y=1e9
  for(const [q,p,uv] of lista){if(q!=='glass'&&q!=='solid'&&!(q==='urbano'&&uv?.[1]>=0))continue;const x=p.reduce((s,a)=>s+a[0],0)/p.length-X,z=p.reduce((s,a)=>s+a[2],0)/p.length-Z,s=x*u+z*v,o=x*v-z*u;if(s<0||s>W||(q==='solid'?abs(o-.04)>.025:abs(o)>1.1))continue;y=min(y,...p.map(a=>a[1]))}
  const alto=y-min(altura(X+u*W*.25+v*.5,Z+v*W*.25-u*.5),altura(X+u*W*.75+v*.5,Z+v*W*.75-u*.5));ciego=max(ciego,alto);if(alto>=3.2)feos.push(`${f[0]} con ${alto.toFixed(1)} m de muro ciego en ${(X+u*W/2).toFixed(0)},${(Z+v*W/2).toFixed(0)}`)})
})
assert.ok(!feos.length,'\n'+feos.join('\n'))
assert.ok(volumenes===34&&clase.apto===28&&clase.cinta===4&&clase.casa===2,JSON.stringify(clase));assert.ok(caras>2000&&!malas,'al revés '+malas+' de '+caras)
let cosas=0
for(const c of m.celdasMontearroyo)m.murosInstitucionales(c,(x,z,w,l,a)=>{cosas++;for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>(hypot(X-394,Z+5111)<6?.5:w<.3?.7:2.55),`estorba el paso ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const [x,z] of Object.values(datos.arboles).flat())assert.ok(libre(x,z)>.8,'árbol en la calzada '+x+','+z)
// Peso [lejos, media, cerca] de cada celda antes de este trabajo: +20 % de cerca y +2 % en lo demás.
const antes={"2_-19":[10651,25309,71337],"2_-20":[5811,12341,35868],"3_-20":[11638,21132,73409],"3_-21":[10680,19060,70096],"4_-19":[8202,14876,58683],"4_-20":[9427,16337,61136],"4_-21":[8804,15994,60047],"5_-20":[8407,15061,55462],"5_-21":[9527,16445,55636]}
for(const c in antes){const v=[];await F.prepararFotos(c);for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);if(n===2){const [m,donde]=tapado(g,mias.map(([,cm,,l])=>[cm/100,l]),c,altura,mats);console.log(c,'calzada y andén bajo el pasto',m,'m²');assert.ok(m<=1,`${c}: ${m} m² de vía bajo el pasto, desde ${donde}`)}let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(Math.round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
console.log(volumenes,'volúmenes',JSON.stringify(clase),caras,'caras, muro ciego más alto',ciego.toFixed(1),'m,',cosas,'estorbos');process.exit(0)
