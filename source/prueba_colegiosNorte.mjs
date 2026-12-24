// Colegios del norte (calles 127 a 192), de Suba, del occidente y del sur: edificios en su lote, nada sobre la calzada, porterías por donde se entra
// a pie, buses y árboles sin estorbos y letreros con su placa detrás.
//   node source/prueba_colegiosNorte.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,dist)))
const sede=await import('../dist/colegiosNorte.js').catch(e=>{if(e.code==='ERR_MODULE_NOT_FOUND')return null;throw e})
assert.ok(sede,'Los colegios del norte no tienen módulo: siguen los predios genéricos')
const {colegios}=await import('../dist/colegiosNorteDatos.js'),{dentro,edificios,celdasColegios}=sede
const linea=(await readFile(new URL('sedes.js',dist),'utf8')).split('\n').find(l=>l.includes("import('./colegiosNorte.js')"))
for(const id of celdasColegios)assert.ok(linea?.match(/'([^']+)'/)[1].split(' ').includes(id),'sedes.js no carga el módulo en '+id)
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const vias=[],solidos=[],vistos=new Set(),caras=[0,0,0],quita=new Set(colegios.flatMap(c=>c.quita)),porCelda={}
let piedra=0
const materiales=new Set(['old','solid','glass','ladrilloFoto','cement','pavers','paving','road','grass','pielPopular-media'])
const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length),faltan=[]
const rect=(x,z,f,l,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*l/2*Math.cos(f)-b*w/2*Math.sin(f),z+a*l/2*Math.sin(f)+b*w/2*Math.cos(f)])
// El juego saca la normal de los tres primeros puntos: si dos coinciden sale en cero y la cara se ve negra.
const nulas=new Map(),frentes=[]
function caraBien(id,n,m,p){
 const [u,v]=[1,2].map(i=>p[i].map((k,j)=>k-p[0][j])),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N)
 if(l<1e-7){const c=colegios.find(c=>dentro(c.lindero,p[0][0],p[0][2]))?.id??id;nulas.set(c,(nulas.get(c)??0)+1)}
 else if(n===2&&Math.abs(N[1])<.5*l)frentes.push([p,N.map(k=>k/l)])
}
for(const id of celdasColegios){
 let d;for(const c of ['urbana/','norte/',''])try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))));break}catch{}
 if(!d){faltan.push(id);continue}
 for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 await sede.prepararCelda(id)
 sede.arboladoOnce(id,d);const n0=JSON.stringify(d);sede.arboladoOnce(id,d);assert.equal(JSON.stringify(d),n0,'idempotente '+id)
 for(const v of d[0])if(v[2]!=='Vía de servicio')for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 for(const p of d[1]){assert.ok(!quita.has(p[0]),'sigue el predio viejo '+p[0]);solidos.push(p[3]);if(sede.sustituye(p[0]))vistos.add(p[0])}
 for(const [t,r] of d[2])assert.ok(t!==4||!r.length||!colegios.some(c=>dentro(c.lindero,...centro(r))),'cancha genérica en '+id)
 for(const [x,z] of d[3])for(const e of edificios)if(Math.abs(e.p[0][0]-x)<200&&Math.abs(e.p[0][1]-z)<200)assert.ok(!dentro(e.p,x,z),'árbol dentro de un edificio de '+e.colegio)
 for(const m of [sede,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);solidos.push(rect(x,z,f,w,l))})
 for(const n of [0,1,2]){
  let c=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-16&&p[1]<32,id+' '+p)
  const b={face(m,p){assert.ok(materiales.has(m),m);if(m==='pielPopular-media')piedra++;assert.ok(p.length===3||p.length===4);p.forEach(punto);c+=p.length-2;caraBien(id,n,m,p)},
   box(m,k,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);c+=12},rod(m,k,a,q,r,s,l=6){punto(a);punto(q);c+=2*l}}
  for(const _ of sede.dibujar(b,{id},n,d,altura,T,{'pielPopular-media':true}));
  caras[n]+=c;(porCelda[id]??=[])[n]=c
 }
}
// Peso propio de cada celda; el total contra lo que había lo da source/colegios/pesos.mjs.
for(const [id,[lejos,medio,cerca]] of Object.entries(porCelda))assert.ok(cerca<=18000&&medio<=5000&&lejos<=2500,'demasiados triángulos en '+id+': '+[lejos,medio,cerca])
// Suba: presupuesto propio más estrecho, canchas planas sobre el relieve y letreros apoyados en su muro.
const ligeros=colegios.filter(c=>c.ligero)
assert.ok(ligeros.length>=4,'faltan los colegios de Suba')
for(const c of ligeros){
 for(const [t,r] of c.canchas){
  const h=[...r,...r.map((a,i)=>[0,1].map(k=>(a[k]+r[(i+1)%r.length][k])/2)),centro(r)].map(p=>altura(...p)),d=Math.max(...h)-Math.min(...h),l=Math.max(...r.map(a=>Math.hypot(a[0]-r[0][0],a[1]-r[0][1])))
  assert.ok(d<.36||d/l<.025,c.id+': cancha '+t+' ladeada '+d.toFixed(2)+' m en '+centro(r).map(Math.round))
 }
 for(const e of c.extras)if(e.t==='rotuloMuro'&&!e.placa)for(const p of e.p)assert.ok(c.edificios.some(q=>q.p.some((a,i)=>aSeg(p,a,q.p[(i+1)%q.p.length])<.4)),c.id+': letrero sin muro detrás')
}
for(const [id,[lejos,medio,cerca]] of Object.entries(porCelda))if(ligeros.some(c=>c.edificios.some(e=>Math.floor((centro(e.p)[0]+128)/256)+'_'+Math.floor((centro(e.p)[1]+243)/256)===id)))assert.ok(cerca<=8500&&medio<=1100&&lejos<=420,'Suba pasa de su presupuesto en '+id+': '+[lejos,medio,cerca])
assert.deepEqual([...nulas],[],'caras con dos puntos repetidos al comienzo: salen negras')
// Bóvedas de San Tarsicio: el arco queda cerrado por delante y por detrás, mirando hacia afuera.
const bovedas=edificios.filter(e=>e.t==='bovedas');assert.ok(bovedas.length>=5)
for(const e of bovedas){
 const y=altura(...centro(e.p))+.18+e.h,L=e.p.map((a,i)=>[a,e.p[(i+1)%4]]),largo=([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1]),g=largo(L[0])>=largo(L[1])?0:1
 for(const [a,b] of [L[g],L[g+2]]){
  const l=largo([a,b]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],o=centro(e.p),s=(o[0]-a[0])*n[0]+(o[1]-a[1])*n[1]>0?-1:1;let area=0
  for(const [p,N] of frentes){
   if(!p.every(q=>Math.abs((q[0]-a[0])*n[0]+(q[2]-a[1])*n[1])<.02&&aSeg([q[0],q[2]],a,b)<.03&&q[1]+altura(q[0],q[2])>y-.02)||(N[0]*n[0]+N[2]*n[1])*s<.9)continue
   const q=p.map(k=>[((k[0]-a[0])*(b[0]-a[0])+(k[2]-a[1])*(b[1]-a[1]))/l,k[1]+altura(k[0],k[2])]);area+=Math.abs(q.reduce((t,[u,v],i)=>{const [w,z]=q[(i+1)%q.length];return t+u*z-w*v},0))/2
  }
  const debe=l*(e.alza??1.5)*(2+Math.sqrt(3))/6;assert.ok(Math.abs(area/debe-1)<.02,e.colegio+': bóveda abierta en '+a.map(Math.round)+', '+area.toFixed(1)+' de '+debe.toFixed(1)+' m²')
 }
}
// Occidente y sur: lo que arma el módulo no pasa del 20 % de lo que ya pesaba cada celda de cerca, y las rejas y
// letreros de la calle están donde se ven.
const antes=JSON.parse(await readFile(new URL('colegios/pesos_antes.json',import.meta.url))),sur=colegios.filter(c=>'caldas esguerra inemk inemt narino claret clarafey lapaz bosco cafam'.split(' ').includes(c.id))
assert.ok(sur.length,'faltan los colegios del occidente y del sur')
for(const id of new Set(sur.flatMap(c=>c.lindero.map(([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)))))if(porCelda[id])assert.ok(porCelda[id][2]<=antes[id][0]*.2,'pesa demasiado '+id+': '+porCelda[id][2]+' de '+antes[id][0])
for(const c of sur){assert.ok(c.puertas?.length&&c.calles.length,c.id+': sin portería o sin cerco a la calle');for(const e of c.extras)if(e.t==='rotulo')assert.ok(e.suelto||c.edificios.some(q=>{const m=[(e.p[0][0]+e.p[1][0])/2,(e.p[0][1]+e.p[1][1])/2];return q.p.some((a,i)=>aSeg(m,a,q.p[(i+1)%q.p.length])<.35)}),c.id+': letrero sin placa ni pared')}
// Al norte de z -10227 el mapa no tiene celdas: allí no se dibuja la mitad de atrás de Los Pinos.
assert.ok(faltan.every(id=>+id.split('_')[1]===-40),'faltan celdas '+faltan)
for(const e of edificios)assert.ok(vistos.has(e.id)||centro(e.p)[1]<-10227,'edificio sin celda en '+e.colegio)
const contorno=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
// Sólo las vías que pasan cerca de cada lote: con diez colegios más, recorrerlas todas tardaba el doble.
let cerca=vias
const junto=c=>{const X=c.lindero.map(p=>p[0]),Z=c.lindero.map(p=>p[1]),a=Math.min(...X)-40,b=Math.max(...X)+40,e=Math.min(...Z)-40,f=Math.max(...Z)+40;cerca=vias.filter(([p,q])=>Math.max(p[0],q[0])>a&&Math.min(p[0],q[0])<b&&Math.max(p[1],q[1])>e&&Math.min(p[1],q[1])<f)}
const holgura=p=>cerca.reduce((m,[a,b,w])=>Math.min(m,aSeg(p,a,b)-w),1e9),fallas=[]
for(const c of colegios){
 junto(c)
 const cosas=[...c.edificios.map(e=>['edificio',e.p]),...c.canchas.map(q=>['cancha '+q[0],q[1]]),...c.pisos.map(q=>['piso',q[1]]),...c.anillos.map(q=>['pista',q[0]]),...c.buses.map(b=>['bus',rect(...b.slice(0,3),9.4,2.5)])]
 for(const [n,r] of cosas)for(const p of contorno(r)){
  const borde=c.lindero.some((a,i)=>aSeg(p,a,c.lindero[(i+1)%c.lindero.length])<3)
  if(!dentro(c.lindero,...p)&&!borde){fallas.push(c.id+': '+n+' fuera del lote '+p.map(Math.round));break}
  if(holgura(p)<1.5){fallas.push(c.id+': '+n+' a menos de 1,5 m de la calzada '+p.map(Math.round));break}
 }
 for(const b of c.buses)for(const e of c.edificios)if(contorno(rect(...b.slice(0,3),9.4,2.5)).some(p=>dentro(e.p,...p)))fallas.push(c.id+': bus dentro de un edificio '+b)
 // Los buses de Suba quedan de su lado de la cerca.
 if(c.ligero)for(const b of c.buses)if(contorno(rect(...b.slice(0,3),9.4,2.5)).some(p=>c.lindero.some((a,i)=>aSeg(p,a,c.lindero[(i+1)%c.lindero.length])<.6)||!dentro(c.lindero,...p)))fallas.push(c.id+': bus sobre la cerca '+b.slice(0,2))
 // Por cada portería se pasa caminando, de tres metros afuera a ocho adentro.
 for(const [x,z] of c.puertas){
  if(z<-10227)continue
  let m;c.lindero.forEach((a,i)=>{const b=c.lindero[(i+1)%c.lindero.length],d=aSeg([x,z],a,b);if(!m||d<m.d)m={d,a,b}})
  const l=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1]);let n=[-(m.b[1]-m.a[1])/l,(m.b[0]-m.a[0])/l]
  if(!dentro(c.lindero,x+n[0]*6,z+n[1]*6))n=[-n[0],-n[1]]
  const junto=solidos.filter(r=>{const X=r.map(p=>p[0]),Z=r.map(p=>p[1]);return Math.max(...X)>x-12&&Math.min(...X)<x+12&&Math.max(...Z)>z-12&&Math.min(...Z)<z+12})
  for(let s=-3;s<=8;s+=.5){const p=[x+n[0]*s,z+n[1]*s];if(junto.some(r=>dentro(r,...p))){fallas.push(c.id+': portería tapada en '+p.map(v=>v.toFixed(1)));break}}
 }
}
for(const c of sur)for(const e of c.extras)if(e.suelto||e.t==='marquesina'){
 junto(c)
 const [a,b]=e.p,l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=(e.fondo??.4)/2,n=[-(b[1]-a[1])/l*m,(b[0]-a[0])/l*m]
 for(const p of [a,b])for(const s of [-1,1])if(holgura([p[0]+n[0]*s,p[1]+n[1]*s])<.6)fallas.push(c.id+': '+e.t+' sobre la calzada '+p)
}
for(const c of colegios){const [x,z]=c.arboles[c.arboles.length>>1],id=Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256);assert.ok(sede.pradoBase(id)(x,z,.2),c.id+': el jardín no tiene pasto de base')}
// Sólo las caras que dan a una calle cercana llevan ventanas de detalle.
assert.ok(edificios.every(e=>e.caras.length===e.p.length));assert.ok(edificios.flatMap(e=>e.caras).filter(c=>c===2).length<edificios.flatMap(e=>e.caras).length*.35,'demasiadas caras con detalle')
assert.ok(piedra>50,'el muro de Los Cerros no lleva la piel de piedra')
assert.deepEqual(fallas,[])
// Agustiniano Norte: la cancha de fútbol, sin árboles encima.
{let d;for(const c of ['urbana/','norte/',''])try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+'-12_-5.bin',dist))));break}catch{}
 const q=d[2].find(([t,r])=>t===4&&r.length&&dentro(r,-30370,-14170));assert.ok(q&&!d[3].some(([x,z])=>dentro(q[1],x,z)),'árboles sobre la cancha del Agustiniano Norte')}
console.log('ok',edificios.length,'edificios; triángulos por nivel',caras.join(' / '),'\n',Object.entries(porCelda).filter(e=>e[1][2]>3000).map(([k,v])=>k+' '+v.join('/')).join(', '))
