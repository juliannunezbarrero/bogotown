// Bosques de la Cañada, Rincón y La Reserva: vías que un carro sube y baja, un solo modelo por predio, edificios fuera de la calzada, y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {pista} from './ladera_carro.mjs'
import {tapado} from './ladera_tapado.mjs'
import {bordes} from './ladera_bordes.mjs'
globalThis.Image??=class{set src(v){queueMicrotask(()=>this.onload?.())}decode(){return Promise.resolve()}};globalThis.Path2D??=class{}
const {hypot,max,min,abs,cos,sin,round}=Math,CELDAS=['1_-20','1_-21','2_-20','2_-21','3_-21']
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const D={};for(const c of [...CELDAS,'3_-20'])D[c]=await abrir(c)
const vias=[];for(const c in D)for(const v of D[c][0])vias.push([v[2],v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
// La plazoleta, de 19 m, termina recta: más allá de sus puntas no hay calzada.
const libre=(x,z)=>{let d=30;for(const [,w,l] of vias)for(let k=1;k<l.length;k++){const [a,b]=[l[k-1],l[k]],L=hypot(b[0]-a[0],b[1]-a[1]);if(w>5&&L<60&&w>8){const s=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/L;if(s<0||s>L){d=min(d,hypot(max(-s,s-L),max(0,abs((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))/L-w)));continue}}d=min(d,seg(x,z,a,b)-w)}return d}
function recorrer(l,paso){const q=[];let s=0;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],L=hypot(l[i][0]-a,l[i][1]-b);if(!L)continue;const u=(l[i][0]-a)/L,v=(l[i][1]-b)/L;for(;s<L;s+=paso)q.push([a+u*s,b+v*s,u,v]);s-=L}return q}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
// --- Vías en el mapa, y un carro del juego que las recorre: no choca, no se queda, no se ladea 15 grados ni levanta una rueda ---
const {vias:mias}=JSON.parse(await readFile(new URL('./bosquesCanada/vias.json',import.meta.url)))
for(const [n,,,l] of mias)for(const p of recorrer(l,6))assert.ok(vias.some(([,,k])=>k.some((b,i)=>i&&seg(p[0],p[1],k[i-1],b)<.4)),`falta la vía ${n} en ${p.slice(0,2).map(round)}`)
const [calle,interior,reserva,sur,norte,entra,sale]=mias.map(v=>v[3]),vuelta=l=>[...l].reverse(),P=await pista(CELDAS,[[200,-5400],[850,-5400]])
const corte=calle.slice(0,-1),viajes={'sube por el sur y sigue hasta la plazoleta':[...sur,...vuelta(corte)],'baja de la plazoleta y sale por el norte':[...corte,...norte],'interior, de ida':interior,'interior, de vuelta':vuelta(interior),'La Reserva, entra':[...entra,...reserva],'La Reserva, sale':[...vuelta(reserva),...sale]}
for(const n in viajes)for(const v of n.startsWith('int')?[20]:[20,40]){if(v>30&&n.startsWith('La'))continue
 const r=P.correr(viajes[n],v);if(process.env.VER){console.log(n,v,JSON.stringify(r));continue}console.log(n,v+' km/h',JSON.stringify(r));assert.ok(r.llega&&!r.choca&&r.lenta>v*.8,`${n} a ${v}: ${JSON.stringify(r)}`);assert.ok(r.ladeo<15&&r.aire<.09&&r.desvio<2.6,`${n} a ${v}: ${JSON.stringify(r)}`)}
await P.limpiar()
// --- Módulo ---
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats}=await preparar(false),{altura,cargarPagina}=await cargar('relieve');for(const p of [[200,-5400],[850,-5400]])await cargarPagina(...p)
const m=await cargar('bosquesCanada'),datos=await cargar('bosquesCanadaDatos'),L=await cargar('barriosLadera'),T=await import('../dist/three.module.min.js'),{conjuntoDe,prepararSede}=await cargar('sedes')
const F=await cargar('edificiosFoto'),{addMat}=await cargar('render');for(const [a,b] of [['concretoFoto','concrete_wall_004'],['ladrilloFoto','red_bricks_04']])if(!mats[a])addMat(a,b)
let predios=0
for(const c in datos.reemplazos){await prepararSede(c);const g=conjuntoDe(c)??[],yo=g.find(q=>q.mod.sustituye===m.sustituye);assert.ok(yo,'sedes.js no carga '+c)
 const foto=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url)).then(b=>JSON.parse(gunzipSync(b)).edificios,()=>({}))
 for(const id of datos.reemplazos[c]){predios++;assert.ok(D[c][1].some(e=>e[0]===id),'predio en otra celda '+id);assert.ok(!foto[id]||F.rehechos.has(id),'dos modelos en '+id);for(const q of g)if(q!==yo&&q.mod.arboladoOnce)assert.ok(!q.mod.sustituye?.(id,c),'dos módulos en '+id)}}
// --- Volúmenes: en su sitio, caras hacia afuera y sin muro ciego alto donde se ve desde una vía ---
let volumenes=0,caras=0,malas=0,ciego=0;const feos=[]
for(const c in datos.edificios)datos.edificios[c].forEach((f,k)=>{
 volumenes++;const lista=[],r=f[3];L.construir({face:(q,p,col,uv)=>lista.push([q,p.map(v=>[v[0],v[1]+altura(v[0],v[2]),v[2]]),uv]),box(){},rod(){}},2,f,k,altura,T,mats)
 const media=[];L.construir({face:q=>media.push(q),box(){},rod(){}},1,f,k,altura,T,mats);assert.ok(media.every(q=>q==='urbano'),'detalle a media distancia')
 for(let i=0;i<r.length;i+=2)assert.ok(libre(r[i],r[i+1])>1.4,`${f[0]} sobre la calzada ${r[i]},${r[i+1]}: ${libre(r[i],r[i+1]).toFixed(2)}`)
 for(const [q,p] of lista){assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mal hecha');if(q!=='glass'&&q!=='urbano')continue
  const V=p.map(v=>new T.Vector3(...v)),N=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0]));if(N.length()<1e-4)continue;N.normalize();caras++;if(abs(N.y)>.3){if(N.y<0)malas++;continue}
  const C=V.reduce((s,v)=>s.add(v),new T.Vector3()).divideScalar(p.length),hay=t=>dentro(r,C.x+N.x*t,C.z+N.z*t);if(hay(.5)&&!hay(-.5))malas++}
 r.forEach((_,i)=>{if(i%2)return;const j=(i+2)%r.length,X=r[i],Z=r[i+1],W=hypot(r[j]-X,r[j+1]-Z);if(f[4][i/2]<2||W<4||f[2]<2)return;const u=(r[j]-X)/W,v=(r[j+1]-Z)/W;let y=1e9
  for(const [q,p,uv] of lista){if(q!=='glass'&&q!=='solid'&&!(q==='urbano'&&uv?.[1]>=0))continue;const x=p.reduce((s,a)=>s+a[0],0)/p.length-X,z=p.reduce((s,a)=>s+a[2],0)/p.length-Z,s=x*u+z*v,o=x*v-z*u;if(s<0||s>W||(q==='solid'?abs(o-.04)>.025:abs(o)>1.1))continue;y=min(y,...p.map(a=>a[1]))}
  const alto=y-min(altura(X+u*W*.25+v*.5,Z+v*W*.25-u*.5),altura(X+u*W*.75+v*.5,Z+v*W*.75-u*.5));ciego=max(ciego,alto);if(alto>=3.2)feos.push(`${f[0]} con ${alto.toFixed(1)} m de muro ciego en ${(X+u*W/2).toFixed(0)},${(Z+v*W/2).toFixed(0)}`)})})
assert.ok(!feos.length,'\n'+feos.join('\n'));assert.ok(volumenes===36&&predios===25&&caras>1000&&!malas,`${volumenes} volúmenes, ${predios} predios, al revés ${malas} de ${caras}`)
// --- Nada estorba el paso de un carro de 2,2 m, ni hay árboles en la calzada o dentro de un edificio ---
const cajas=[];for(const c of m.celdasBosquesCanada)m.murosInstitucionales(c,(x,z,w,l,a)=>cajas.push([x,z,w,l,a]))
const choca=(X,Z,r)=>cajas.find(([x,z,w,l,a])=>{const p=(X-x)*cos(a)+(Z-z)*sin(a),q=-(X-x)*sin(a)+(Z-z)*cos(a);return hypot(max(0,abs(p)-w/2),max(0,abs(q)-l/2))<r})
for(const [n,,,l] of mias)for(const [x,z] of recorrer(l,.5)){const q=choca(x,z,1.5);assert.ok(!q,`${n}: estorba ${q?.map(v=>v.toFixed(1))} en ${x.toFixed(1)},${z.toFixed(1)}`)}
for(const [x,z] of Object.values(datos.arboles).flat()){assert.ok(libre(x,z)>.8,'árbol en la calzada '+x+','+z);for(const l of Object.values(datos.edificios))for(const f of l)assert.ok(!dentro(f[3],x,z),'árbol dentro de un edificio '+x+','+z)}
// --- Peso [lejos, media, cerca] antes de los barrios de la ladera, la misma base en todas las pruebas: +20 % de cerca y +2 % en lo demás ---
const antes={'1_-20':[18741,40717,105358],'1_-21':[12142,30436,86797],'2_-20':[5811,12341,35868],'2_-21':[10417,22183,67106],'3_-21':[10680,19060,70096]}
const armadas=[]
for(const c in antes){const v=[];await F.prepararFotos(c);for(const n of [0,1,2]){const g=await construirSector(c,n,undefined,undefined,undefined,F);if(n===2){armadas.push(g);const [m2,donde]=tapado(g,mias.map(([,cm,,l])=>[cm/100,l]),c,altura,mats);assert.ok(m2<=1,`${c}: ${m2} m² de vía bajo el pasto, desde ${donde}`)}let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});v.push(round(t))}
 console.log(c,...v,'antes',...antes[c],v.map((t,n)=>((t/antes[c][n]-1)*100).toFixed(1)+'%').join(' '));v.forEach((t,n)=>assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),`${c} se pasó en el nivel ${n}: ${t}`))}
// --- Andenes: ningún borde a más de 25 cm de lo que sigue, y las islas de las porterías en una sola pieza, por donde se camina ---
const junto=(x,z)=>mias.some(([,cm,,l])=>l.some((b,i)=>i&&seg(x,z,l[i-1],b)<cm/100+3.6))
let peorBorde=0;for(const r of [[352,412,-5376,-5250],[362,560,-5524,-5440],[404,560,-5400,-5300],[548,712,-5462,-5384]]){const [,donde,peor,lista]=bordes(armadas,r,altura,mats,{dentro:junto});peorBorde=max(peorBorde,peor);assert.ok(lista.length<1,`borde de andén al aire, ${peor.toFixed(2)} m en ${donde}`)}
let cuadros=0
for(const [tri] of Object.values(datos.islas).flat()){
 const xs=tri.filter((_,i)=>i%2===0),zs=tri.filter((_,i)=>i%2),r=[min(...xs)-1,max(...xs)+1,min(...zs)-1,max(...zs)+1],[,,,,cota]=bordes(armadas,r,altura,mats)
 for(const c in D)for(const b of D[c][4]){const [x,z]=b[b.length>>1].map(v=>v/10);for(let i=0;i<tri.length;i+=6)assert.ok(!dentro(tri.slice(i,i+6),x,z),`bordillo suelto dentro de la isla en ${x},${z}`)}
 for(let i=0;i<tri.length;i+=6){const x=(tri[i]+tri[i+2]+tri[i+4])/3,z=(tri[i+1]+tri[i+3]+tri[i+5])/3,y=cota(x,z);if(hypot(tri[i]-tri[i+2],tri[i+1]-tri[i+3])<.6||choca(x,z,.5))continue;cuadros++;assert.ok(y>.25&&y<.34,`la isla no es pareja en ${x.toFixed(1)},${z.toFixed(1)}: ${y.toFixed(2)}`)}}
assert.ok(cuadros>250,'faltan las islas de las porterías')
// Del andén de la Séptima a la caseta de La Reserva, a pie.
const CR=datos.porterias.reserva;for(let k=0;k<=40;k++){const x=363.5+(CR[0]-3.4-363.5)*k/40,z=-5452+(CR[1]+2.4+5452)*k/40,q=choca(x,z,.35);assert.ok(!q,`no se puede caminar a la caseta: ${q} en ${x.toFixed(1)},${z.toFixed(1)}`)}
console.log('peor borde de andén',peorBorde.toFixed(2),'m;',cuadros,'piezas de isla parejas')
console.log(predios,'predios,',volumenes,'volúmenes,',caras,'caras, muro ciego más alto',ciego.toFixed(1),'m,',cajas.length,'estorbos');process.exit(0)
