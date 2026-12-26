// Calle 13: la obra de Puente Aranda, la línea de energía de la Transversal 42 los pisos y patios de carga del occidente, y los frentes.
//   node source/prueba_calle13.mjs
// Columnas, lona y patio fuera de la calzada y de las losas de TransMilenio; gálibo bajo los tableros a medio hacer; que ni
// carros ni buses suban a ellos y que el desvío siga con paso; suelo sin la loma falsa; peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url),{hypot,max,min,abs,floor,ceil,cos,sin}=Math
// Lo que no existe responde 404, como en el sitio: un error de red haría que el juego insistiera.
globalThis.fetch=async r=>{const b=await readFile(new URL(String(r).split('?')[0],dist)).catch(()=>null);return new Response(b,{status:b?200:404})}
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js');await cargarRelieve()
const A=await import('../dist/calle13.js').catch(()=>null);assert.ok(A,'La 13 no tiene módulo')
const D=await import('../dist/calle13Datos.js'),{obstaculosObrasMetro}=await import('../dist/metroObras.js')
const sedes=await readFile(new URL('sedes.js',dist),'utf8'),celdas=sedes.match(/enCeldas\('([^']+)'\),\(\)=>import\('\.\/calle13\.js'\)/)[1].split(' ')
assert.deepEqual([...A.celdasCalle13].sort(),[...celdas].sort(),'celdas de sedes.js')
const obra=Object.keys(D.sueloObra),aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// ---------- Calzadas del juego y losas de TransMilenio ----------
const vias=[],crudas={},casas=[]
for(const id of new Set(celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>i+a+'_'+(j+b)))}))){
 const crudo=await readFile(new URL(`ciudad/urbana/${id}.bin`,dist)).catch(()=>null);if(!crudo){assert.ok(!celdas.includes(id),'sin celda '+id);continue}
 const d=JSON.parse(gunzipSync(crudo));crudas[id]=d
 for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1].map(q=>q/10),v[3][k].map(q=>q/10),v[0]/100,v[2]])
 for(const p of d[1])casas.push([p[0],p[3].map(q=>[q[0]/10,q[1]/10])])
}
for(const [x,z,X,Z,w] of JSON.parse(await readFile(new URL('calle13/losas_tm.json',import.meta.url))))vias.push([[x,z],[X,Z],w,'TransMilenio'])
for(let x=-3400;x<=-1000;x+=380)for(let z=7000;z<=10000;z+=380)await cargarPagina(x,z)
for(let x=-12900;x<=-3400;x+=380)for(let z=3700;z<=7900;z+=380)await cargarPagina(x,z).catch(()=>{})
const rejilla=new Map();for(const v of vias)for(let i=floor((min(v[0][0],v[1][0])-30)/64);i<=floor((max(v[0][0],v[1][0])+30)/64);i++)for(let j=floor((min(v[0][1],v[1][1])-30)/64);j<=floor((max(v[0][1],v[1][1])+30)/64);j++){const k=i+','+j;if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(v)}
const holgura=p=>(rejilla.get(floor(p[0]/64)+','+floor(p[1]/64))??[]).reduce((m,[a,b,w,s])=>{const h=aSeg(p,a,b)-w;return h<m[0]?[h,s]:m},[1e9])
// ---------- Suelo: antes iba de -1,8 a 8,8 m por una loma vieja ----------
const pisos=D.cerco.flat().map(p=>altura(...p));assert.ok(max(...pisos)-min(...pisos)<3.2,'el suelo de la obra sube y baja '+(max(...pisos)-min(...pisos)).toFixed(1)+' m')
// ---------- Obstáculos ----------
const solidos=[],caja=(x,z,w,l,g=0)=>{const u=cos(g),v=sin(g),p=(s,d)=>[x+u*s-v*d,z+v*s+u*d];return [p(-w/2,-l/2),p(w/2,-l/2),p(w/2,l/2),p(-w/2,l/2)]}
for(const id of celdas){await A.prepararCelda(id);A.murosInstitucionales(id,(...a)=>solidos.push(['propio',caja(...a)]));if(obra.includes(id))obstaculosObrasMetro(id,r=>solidos.push(['patio',r]))}
const borde=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=ceil(hypot(a[0]-b[0],a[1]-b[1])/1.5)||1;return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
for(const [x,z] of D.pilas)assert.ok(holgura([x,z])[0]>2.8,'columna en la calzada '+[x,z]+' '+holgura([x,z]))
for(const r of D.cerco)for(const p of borde(r)){const [h,q]=holgura(p);assert.ok(h>(q==='TransMilenio'?1.1:3),`lona a ${h.toFixed(1)} m de ${q} en ${p.map(floor)}: no deja andén`)}
for(const [q,r] of solidos)for(const p of borde(r)){const [h,n]=holgura(p);assert.ok(h>.25,`${q} invade ${n} en ${p.map(v=>v.toFixed(1))}: ${h.toFixed(2)}`)}
// ---------- El desvío sigue con paso: un carro de 2 m de ancho recorre cada calzada de la obra sin tocar nada ----------
let recorrido=0;const delNodo=solidos.filter(([,r])=>r[0][0]>-3100&&r[0][0]<-2450&&r[0][1]>7440&&r[0][1]<7810)
for(const [a,b,w,s] of vias){if(max(a[0],b[0])<-3080||min(a[0],b[0])>-2470||max(a[1],b[1])<7460||min(a[1],b[1])>7790)continue
 const L=hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<=L;d+=2){const p=[a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L];recorrido+=2;for(const [q,r] of delNodo)assert.ok(!dentro(r,...p)&&borde(r).every(v=>hypot(v[0]-p[0],v[1]-p[1])>1.2),q+' corta '+s+' en '+p.map(floor))}}
assert.ok(recorrido>2500,'casi no hay desvío que recorrer')
// ---------- Tableros: gálibo y que no sean transitables ----------
const {offsetPuente}=await import('../dist/viaductos.js'),{rutas}=await import('../dist/redTM.js'),{tableros}=await import('../dist/tableros.js'),y0=A.cotaObra(altura);let sobre=0,puntos=0
for(const {nivel,puntos:l,ancho} of A.tablerosObra)for(const [x,z,abajo] of l){puntos++
 for(const n of [1,2,3])for(const g of [0,1.57,-1.57,3.1])assert.equal(offsetPuente(x,z,g,n)||0,0,`un carro se sube al tablero en ${floor(x)},${floor(z)}`)
 if(holgura([x,z])[0]<ancho/2){sobre++;const libre=y0+abajo-altura(x,z);assert.ok(libre>4.9,`gálibo de ${libre.toFixed(1)} m en ${floor(x)},${floor(z)} (nivel ${nivel})`)}}
assert.ok(sobre>12,'los puentes ya no pasan sobre el desvío')
const enObra=([x,z])=>D.cerco.some(r=>dentro(r,x,z))
const ejesDe=q=>Array.isArray(q)?(q.length>1&&q.every(p=>Array.isArray(p)&&p.length>=2&&p.slice(0,2).every(Number.isFinite))?[q]:q.flatMap(ejesDe)):[]
assert.ok(tableros.length&&!ejesDe(tableros).some(l=>l.some(enObra)),'un tablero del juego entra a la obra')
for(const {puntos:l,tramos} of rutas){let i=0;for(const [fin,,tipo] of tramos){if(tipo!=='superficie')assert.ok(!l.slice(i,fin+1).some(p=>p[0]>-3080&&p[0]<-2470&&p[1]>7460&&p[1]<7790),'TransMilenio elevado en la obra');i=fin}}
// ---------- Lo confirmado al 15-oct-2026 ----------
assert.equal(D.pilas.length,38);assert.equal(D.pilas.filter(p=>p[5]<1).length,4);assert.equal(D.puentesObra.flatMap(p=>p.carros).length,7)
const largo=l=>l.reduce((s,p,i)=>i?s+hypot(p[0]-l[i-1][0],p[1]-l[i-1][1]):0,0),hecho=l=>l.tramos.reduce((s,[a,b])=>s+b-a,0)/largo(l.eje)
assert.ok(abs(hecho(D.glorieta)-.54)<.05,'glorieta al '+hecho(D.glorieta));assert.ok(D.puentesObra.every(p=>hecho(p)<.99),'un puente quedó terminado')
// ---------- Celdas: idempotencia, árboles, caras y peso ----------
const peso={}
for(const id of celdas){
 const d=structuredClone(crudas[id]);for(const p of d[3]){p[0]/=10;p[1]/=10}
 A.arboladoOnce(id,d);const s=JSON.stringify(d);A.arboladoOnce(id,d);assert.equal(JSON.stringify(d),s,'repetible '+id);assert.ok(!d[3].some(enObra),'árbol dentro de la obra')
 peso[id]=[0,1,2].map(n=>{let c=0;const punto=p=>assert.ok(p.every(Number.isFinite)&&p[1]>-6&&p[1]<28,id+' '+p)
  const b={face(m,p){assert.ok(['solid','glass','ladrilloFoto'].includes(m),m);assert.ok(p.length===3||p.length===4);p.forEach(punto);c+=p.length-2},rod(m,k,a,q,r,s,N=7){assert.equal(m,'solid');punto(a);punto(q);c+=N*2}}
  for(const _ of A.dibujar(b,{id},n,null,altura,T));return c})
 assert.ok(obra.includes(id)?peso[id][0]<760&&peso[id][1]<2400&&peso[id][2]<8600:peso[id][0]<420&&peso[id][1]<900&&peso[id][2]<3900,id+' pesa '+peso[id])
}
// ---------- Pisos y patios de carga ----------
const {suelo}=await import('../dist/calle13Suelo.js'),{patios}=await import('../dist/calle13Patios.js'),{agrupar,PISOS}={PISOS:['grass'+0x719177,'grass'+0xa9a765,'old'+0xf8efdc,'old'+0xc2a48c,'road'+0xb3b1aa],agrupar:l=>l.reduce((m,q)=>(m[q[0]]=(m[q[0]]??0)+1,m),{})}
let pintadas=0,mal=0,mirados=0,orilla=0;const pesoPiso=[0,0,0]
for(const [n0,[id,l]] of Object.entries(suelo).entries()){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,anillo=r=>Array.from({length:r.length/2},(_,k)=>[X+r[2*k]/2,Z+r[2*k+1]/2])
 const formas=l.map(([c,...r])=>{assert.ok(c>=0&&c<=4&&r.every(q=>q.length>=6&&q.every(v=>Number.isInteger(v)&&v>=0&&v<=512)),'contorno de '+id);const a=r.map(anillo),ar=q=>abs(q.reduce((s,[x,z],k)=>{const [u,v]=q[(k+1)%q.length];return s+x*v-u*z},0)/2);pintadas+=ar(a[0])-a.slice(1).reduce((s,q)=>s+ar(q),0);return [c,a]})
 if(n0%4&&id!=='-32_24'&&id!=='-49_17')continue
 for(const n of [0,1,2]){
  // Lo que se ve en un punto tiene que ser lo que dice el contorno: sin escalones de cuadro en ningún nivel.
  const piso=A.pisoLotes(i,j,T),tri=[],b={face(m,p,c,uv){assert.ok(['grass','old','road'].includes(m)&&p.length===3&&uv.length===6);const u=p.map(q=>[q[0],q[2]]);assert.ok((u[1][0]-u[0][0])*(u[2][1]-u[0][1])-(u[1][1]-u[0][1])*(u[2][0]-u[0][0])<=0,'piso boca abajo');tri.push([m,c,u])}}
  for(const _ of piso.preparar(n,b));pesoPiso[n]+=tri.length
  for(let k=0;k<90;k++){
   const x=X+2+((k*97.31+n0*13.7)%252),z=Z+2+((k*61.77+n0*29.3)%252),f=formas.filter(([,a])=>dentro(a[0],x,z)&&!a.slice(1).some(h=>dentro(h,x,z)));if(f.length>1)continue
   const alto=tri.filter(([,,u])=>dentro(u,x,z)).at(-1),q=piso.suelo(x,z),ve=alto?alto[0]+alto[1]:q?q[0]+q[1]:'',pide=f.length?PISOS[f[0][0]]:'';mirados++;if(alto)orilla++;if(ve!==pide)mal++}
 }}
assert.ok(pintadas>4e6,'los vacíos del occidente siguen en gris: '+pintadas);assert.ok(orilla>40,'nadie recorta la orilla');assert.ok(mal/mirados<.012,`el piso no sigue el contorno en ${mal} de ${mirados} puntos`)
for(const id of ['-31_24','-32_24'])assert.ok(!crudas[id][2].some(([q,r])=>q===3&&dentro(r.map(p=>p.map(v=>v/10)),-8060,6010)),'volvió la laguna rellena de la curva del Fucha')
const huella=([q,x,z,g])=>caja(x,z,q==='nhr'?6:q==='c'?12.2:13.6,q==='nhr'?2.3:2.6,g)
for(const [id,l] of Object.entries(patios)){
 const c=agrupar(l);assert.ok((c.f??0)+(c.p??0)+(c.t??0)<=12&&(c.c??0)<=2&&(c.nhr??0)<=2,id+' tiene demasiados: '+JSON.stringify(c))
 for(const [i,q] of l.entries()){const r=huella(q);for(const p of borde(r)){const [h,s]=holgura(p);assert.ok(h>3,`remolque a ${h.toFixed(1)} m de ${s} en ${p.map(floor)}`)}
  for(const [n,a] of casas)if(hypot(a[0][0]-q[1],a[0][1]-q[2])<260)assert.ok(!borde(r).some(p=>dentro(a,...p))&&!a.some(p=>dentro(r,...p)),`remolque metido en el predio ${n}`)
  for(const o of l.slice(i+1))assert.ok(!borde(r).some(p=>dentro(huella(o),...p)),'remolques encimados en '+id)}
}
for(const tipo of 'fptc')for(const n of [0,1,2]){let c=0;for(const _ of A.dibujarRemolque({face(m,p){assert.ok(p.length===3||p.length===4);c+=p.length-2}},[tipo,0,0,0,0],n));assert.ok(c<=[12,60,400][n]&&c>0,`remolque ${tipo} nivel ${n}: ${c} triángulos`)}
// ---------- Frentes ----------
const F=await import('../dist/calle13Frentes.js'),M=await import('../dist/almacenesMarcas.js'),hechos=new Set()
assert.ok(M.palabra('Z','#ffffff',{w:1,h:1,g:.2}).length===3&&M.palabra('X','#ffffff',{w:1,h:1,g:.2}).length===2&&M.frase('v','#ffffff',{w:1,x:1,g:.2}).length===2,'faltan la Z, la X o la v del trazador')
for(const id of celdas){
 const d=crudas[id],propios=d[1].filter(p=>F.frentes13.has(p[0])).map(p=>[...p.slice(0,3),p[3].map(q=>[q[0]/10,q[1]/10]),p[4]])
 for(const p of propios){hechos.add(p[0]);assert.ok(A.sustituye(p[0]),p[0]+' queda encima del genérico')}
 for(const q of [...propios.map(p=>['x',[p],p[0]]),[id,[],'sueltos '+id]])for(const n of [0,1,2]){
  // Hay huellas del catastro que ya rozan una vía de servicio: ahí el frente sólo puede salir lo que sale su lámina.
  const tope=min(.3,...q[1].flatMap(p=>borde(p[3]).map(v=>holgura(v)[0]-.25)))
  let c=0;const ver=p=>{assert.ok(p.every(Number.isFinite),q[2]+' '+p);if(p[1]<3)assert.ok(holgura([p[0],p[2]])[0]>tope,`${q[2]} sale a la calzada en ${floor(p[0])},${floor(p[2])}`)}
  const b={face(m,p){assert.ok(['solid','glass','ladrilloFoto'].includes(m),m);assert.ok(p.length===3||p.length===4);p.forEach(ver);c+=p.length-2},rod(m,k,a,e,r,s,N=7){ver(a);ver(e);c+=N*2}}
  for(const _ of F.dibujarFrentes(b,{id:q[0]},n,[[],q[1]],altura,T));
  assert.ok(c<=[380,800,1500][n],`${q[2]} pesa ${c} en el nivel ${n}`)}
}
assert.equal(hechos.size,F.frentes13.size,'predios sin celda: '+[...F.frentes13].filter(i=>!hechos.has(i)))
for(const l of D.lineas)for(const [x,z] of l)assert.ok(holgura([x,z])[0]>.5,'poste de energía en la calzada '+[x,z]+' '+holgura([x,z]))
console.log(`Calle 13: 38 columnas, ${puntos} puntos de tablero sin tránsito (${sobre} sobre el desvío), ${recorrido} m de calzada con paso, ${D.lineas.flat().length} apoyos; ${floor(pintadas/1e4)} ha con piso (${mirados} puntos contra el contorno, ${mal} distintos; orilla ${pesoPiso.join('/')} triángulos en una de cada cuatro celdas), ${Object.values(patios).flat().length} remolques y camiones, ${hechos.size} predios con frente; lejos/medio/cerca de la obra ${JSON.stringify(Object.fromEntries(obra.map(c=>[c,peso[c]])))}`)
