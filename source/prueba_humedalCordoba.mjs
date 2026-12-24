// Humedal Córdoba: espejos planos y continuos, río que siempre baja dentro de su zanja, senderos caminables de entrada
// a entrada, tableros apoyados, árboles fuera del agua y de las vías, y malla cerrada salvo en las entradas.
//   node source/prueba_humedalCordoba.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+String(ruta).split('?')[0],import.meta.url)))
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)}
const aLinea=(x,z,l)=>{let d=Infinity;for(let i=1;i<l.length;i++)d=Math.min(d,aTramo(x,z,l[i-1],l[i]));return d}
const m=r=>r.map(([x,z])=>[x/10,z/10]),fallas=[],falla=(q,x,z)=>{const c=q+' '+Math.round(x/6)*6+','+Math.round(z/6)*6;if(!fallas.includes(c))fallas.push(c)}
const sedes=await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8');assert.ok(sedes.includes('./humedalCordoba.js'),'El módulo no está en sedes.js')
const mod=await import('../dist/humedalCordoba.js'),{refs,rios,senderos,entradas,celdas:datos}=await import('../dist/humedalCordobaDatos.js'),cercas=await import('../dist/cerramientos.js'),{redAgua}=await import('../dist/aguaDatos.js')
const lee=async id=>{for(const c of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url))))}catch{}}
const vias=[],agua=[],arboles=[],solidos=[],malla=[],caras=[0,0,0],espejo=[],corriente=[]
let turno=0
for(const id of mod.celdasHumedal){
 const d=await lee(id);assert.ok(d,id);assert.ok(sedes.includes(id),'Celda sin enganchar '+id)
 await mod.prepararCelda(id)
 for(const v of d[0])vias.push([v[0]/100,m(v[3]),v[2]])
 for(const p of d[1])if(!mod.sustituye(p[0]))solidos.push(m(p[3]))
 for(const [t,r,malla] of d[2]){
  if(t===3&&malla==='humedal')agua.push(m(r))
  // Sin agua vieja debajo: en la reserva sólo queda la del módulo.
  else if([3,9,10].includes(t))for(const [x,z] of m(r))if(Object.values(datos).some(o=>o.w?.some(q=>dentro(x,z,m(q[1])))))falla('agua vieja sobre un espejo',x,z)
 }
 for(const [,,r] of redAgua[id]??[])for(const [x,z] of r)if(datos[id].w?.some(q=>dentro(x,z,m(q[1]))))falla('agua del catálogo sobre un espejo',x,z)
 for(const a of d[3])arboles.push([a[0]/10,a[1]/10,a[2],a[5]])
 assert.ok(d[3].length<=545,'Árboles en '+id+': '+d[3].length)
 for(const q of [mod,cercas])q.murosInstitucionales(id,(x,z,w,l,f=0)=>{
  assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0)
  const u=Math.cos(f),v=Math.sin(f),P=(s,t)=>[x+u*s-v*t,z+v*s+u*t],r=[P(-w/2,-l/2),P(w/2,-l/2),P(w/2,l/2),P(-w/2,l/2)];solidos.push(r);if(q===cercas)malla.push(r)
 })
 for(const n of [0,1,2]){
  let actual=0,previo=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&Math.abs(p[1])<25,id+' '+p)
  const lote={face(mat,p){assert.ok(p.length===3||p.length===4);p.forEach(punto);actual+=p.length-2;if(n===2&&(mat==='estanque'||mat==='corriente'))(mat==='estanque'?espejo:corriente).push(p.map(([x,y,z])=>[x,y+altura(x,z),z]))},
   box(_,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=12},rod(_,c,a,b){punto(a);punto(b);assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))>1e-4,'Barra nula');actual+=12}}
  for(const _ of mod.dibujar(lote,{id},n,d,altura,T,{estanque:true,corriente:true})){turno=Math.max(turno,actual-previo);previo=actual}
  caras[n]+=actual
 }
}
// 1. Cada espejo, plano y al mismo nivel en todas sus celdas. El río no tiene lado y nunca sube aguas abajo.
const {lagos,cauces,tablas}=mod.nivelesHumedal()
assert.ok(espejo.length>200&&corriente.length>300,'Láminas '+[espejo.length,corriente.length])
for(const p of espejo){const y=p.map(q=>q[1]);if(Math.max(...y)-Math.min(...y)>.02||!lagos.some(l=>Math.abs(l-y[0])<.02))falla('espejo inclinado',p[0][0],p[0][2])}
for(const p of corriente){const [a,b,c,d]=p;if(Math.abs(a[1]-d[1])>.02||Math.abs(b[1]-c[1])>.02)falla('río ladeado',a[0],a[2])}
cauces.forEach((r,i)=>{let tope=Infinity;for(const t of r)for(const q of t){if(q.y>tope+.001)falla('río cuesta arriba en '+rios[i].nombre,...q.p);tope=q.y
 if(q.y>altura(...q.p)+1.9)falla('río fuera de la zanja',...q.p)}
 const e=r.flat(),tapado=e.filter(q=>q.y<altura(...q.p)+.05).length/e.length;if(tapado>.14)fallas.push(`${rios[i].nombre}: ${Math.round(100*tapado)} % del agua bajo tierra`)})
// 2. Senderos sobre tierra o tablero; tableros sin escalones, apoyados en las puntas y nunca bajo el agua.
const enAgua=(x,z)=>agua.some(r=>dentro(x,z,r)),cada=(l,f)=>{for(let i=1;i<l.length;i++)for(let k=0,n=Math.ceil(Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1])*2);k<=n;k++)f(...l[i-1].map((v,j)=>v+(l[i][j]-v)*k/n))}
senderos.forEach(([tipo,l],i)=>{
 if(tipo==='tierra')return cada(l,(x,z)=>{if(enAgua(x,z)&&mod.pisoMuelle(x,z,.33)==null)falla('sendero en agua',x,z)})
 let previo=null
 cada(l,(x,z)=>{const y=mod.pisoMuelle(x,z,.33);if(y==null)return falla(tipo+' sin piso',x,z);const Y=y+altura(x,z);if(previo!==null&&Math.abs(Y-previo)>.17)falla('escalón en '+tipo,x,z);previo=Y;if(y<.1)falla(tipo+' enterrado',x,z);if(y>2.4)falla(tipo+' muy alto',x,z)})
 for(const q of tablas[i])for(const [n,r] of refs.entries())if(r.some(p=>Math.hypot(p[0]-q.p[0],p[1]-q.p[1])<4)&&q.y<lagos[n]+.1)falla(tipo+' bajo el agua',...q.p)
 for(const q of tablas[i])for(const r of cauces)for(const t of r)for(const c of t)if(Math.hypot(c.p[0]-q.p[0],c.p[1]-q.p[1])<c.w&&q.y<c.y+.1)falla(tipo+' bajo el río',...q.p)
 for(const p of tipo==='mirador'?[l[0]]:[l[0],l.at(-1)])if(mod.pisoMuelle(...p)>.35&&!(tipo==='mirador'&&senderos.some(([t,q])=>t==='madera'&&aLinea(...p,q)<1.5)))falla(tipo+' alto en la punta',...p)
})
// 3. Troncos: ni en agua, ni en calzada, ni en sendero.
const propios=arboles.filter(a=>a[3]==='humedal');assert.ok(propios.length>4500,'Árboles '+propios.length)
const cajaDe=l=>[Math.min(...l.map(p=>p[0]))-6,Math.max(...l.map(p=>p[0]))+6,Math.min(...l.map(p=>p[1]))-6,Math.max(...l.map(p=>p[1]))+6],en=(b,x,z)=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]
const V=vias.map(([w,l])=>[w,l,cajaDe(l)]),S=senderos.map(([t,l])=>[t==='mirador'?1.8:.9,l,cajaDe(l)]),A=agua.map(r=>[r,cajaDe(r)])
for(const [x,z] of propios){
 if(A.some(([r,b])=>en(b,x,z)&&dentro(x,z,r)))falla('árbol en agua',x,z)
 for(const [q,lista] of [['calzada',V],['sendero',S]])if(lista.some(([w,l,b])=>en(b,x,z)&&aLinea(x,z,l)<w+.1))falla('árbol en '+q,x,z)
}
for(const r of malla)for(const [x,z] of r)if(entradas.some(e=>Math.abs(e[1]-x)<900)&&dentroReserva(x,z)&&V.some(([w,l,b])=>en(b,x,z)&&aLinea(x,z,l)<w))falla('malla en calzada',x,z)
function dentroReserva(x,z){return x>-4260&&x<-2580&&z>-3130&&z<-1100}
// 4. A pie en una malla de medio metro: de cada entrada se llega a las demás de su sector.
const X0=-4260,Z0=-2960,W=3400,H=3720,libre=new Uint8Array(W*H).fill(1),radio=.34
// Relleno por filas y, aparte, una franja del radio del jugador en cada lado.
const pintar=(r,mojado)=>{
 const tapar=(i,j)=>{const q=j*W+i;if(i>=0&&j>=0&&i<W&&j<H&&libre[q]&&!(mojado&&mod.pisoMuelle(X0+i/2,Z0+j/2,.33)!=null))libre[q]=0}
 const zs=r.map(p=>p[1])
 for(let j=Math.ceil((Math.min(...zs)-Z0)*2);j<=(Math.max(...zs)-Z0)*2;j++){
  const z=Z0+j/2,x=[];for(let i=0,k=r.length-1;i<r.length;k=i++){const [a,b]=r[i],[c,e]=r[k];if((b>z)!==(e>z))x.push((c-a)*(z-b)/(e-b)+a)}
  x.sort((a,b)=>a-b);for(let k=1;k<x.length;k+=2)for(let i=Math.ceil((x[k-1]-X0)*2);i<=(x[k]-X0)*2;i++)tapar(i,j)
 }
 r.forEach((p,k)=>{
  const q=r[(k+1)%r.length]
  for(let i=Math.floor((Math.min(p[0],q[0])-radio-X0)*2);i<=(Math.max(p[0],q[0])+radio-X0)*2;i++)for(let j=Math.floor((Math.min(p[1],q[1])-radio-Z0)*2);j<=(Math.max(p[1],q[1])+radio-Z0)*2;j++)if(aTramo(X0+i/2,Z0+j/2,p,q)<radio)tapar(i,j)
 })
}
for(const r of solidos)pintar(r);for(const r of agua)pintar(r,true)
for(const [x,z,h] of arboles){const g=Math.max(.085,Math.min(.26,h*.018));pintar([[x-g,z-g],[x+g,z-g],[x+g,z+g],[x-g,z+g]])}
const nodo=(x,z)=>Math.round((z-Z0)*2)*W+Math.round((x-X0)*2),cola=new Int32Array(W*H)
const alcanza=(desde,tapa=()=>false)=>{
 const v=new Uint8Array(W*H);let a=0,b=0;const poner=q=>{if(!v[q]&&libre[q]&&!tapa(q)){v[q]=1;cola[b++]=q}}
 for(const s of [-1,0,1])for(const t of [-1,0,1])poner(nodo(desde[0]+s,desde[1]+t));while(a<b){const q=cola[a++],i=q%W;if(i)poner(q-1);if(i<W-1)poner(q+1);if(q>=W)poner(q-W);if(q<W*(H-1))poner(q+W)}
 return v
}
const llega=(v,[x,z])=>[-2,-1,0,1,2].some(a=>[-2,-1,0,1,2].some(b=>v[nodo(x+a/2,z+b/2)]))
const p=n=>entradas.find(e=>e[0]===n).slice(1)
// Fuera de los senderos no vale: se camina sólo a menos de 4 m de uno.
const banda=new Uint8Array(W*H),tapadas=new Uint8Array(W*H);for(const [,l] of senderos)cada(l,(x,z)=>{for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)banda[nodo(x+a/2,z+b/2)]=1})
for(const [a,b] of [['Calle 127D','Calle 127, costado norte'],['Calle 117, aula ambiental','Avenida Córdoba con Calle 127'],['Calle 118','Calle 118 occidental'],['Carrera 71F','Parque de la Calle 117A']])
 if(!llega(alcanza(p(a),q=>!banda[q]),p(b)))fallas.push(`no se camina de ${a} a ${b}`)
const todo=[p('Calle 127D'),p('Calle 117, aula ambiental'),p('Calle 118'),p('Carrera 71F'),[-3178,-1609]].map(q=>alcanza(q,c=>!banda[c]));for(const [t,l] of senderos)cada(l,(x,z)=>{if(!todo.some(v=>llega(v,[x,z])))falla('sendero tapado '+t,x,z)})
// 5. Con las entradas tapadas nadie pasa a los sectores norte y central.
for(const e of entradas)for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)if(Math.hypot(a,b)<8)tapadas[nodo(e[1]+a/2,e[2]+b/2)]=1
const cerradas=q=>tapadas[q]
const afuera=alcanza([-2900,-2553],cerradas);for(const [n,q] of [['norte',[-2865,-2752]],['central',[-2655,-2050]],['central junto a Suba',[-2960,-1640]]])if(llega(afuera,q))fallas.push('la malla tiene un hueco: sector '+n)
console.log({caras,turno,arboles:propios.length,espejos:refs.length,malla:malla.length,nivel:lagos.slice(0,3).map(y=>+y.toFixed(2))})
assert.deepEqual(fallas,[])
assert.ok(turno<520,'Turno '+turno)
process.exit(0)
