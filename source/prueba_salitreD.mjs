// node source/prueba_salitreD.mjs
// Zona D de Salitre: el Terminal y los conjuntos entre La Esperanza, la 68 y la Boyacá. Entra por sedes.js,
// como el juego: con el Terminal viejo (torre al fondo y sin buses) falla en la primera comprobación.
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const raiz=new URL('../',import.meta.url),leer=f=>readFile(new URL(f,raiz))
const CELDAS='-19_22 -20_20 -20_21 -20_22 -20_23 -19_23 -21_19 -21_20 -21_21 -21_22 -22_22 -16_22 -16_23 -17_21 -17_22 -17_23 -18_21 -18_22 -18_23'.split(' ')
const {T,cargar,mats,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad'),{Batch}=await cargar('render'),{altura,cargarPagina}=await cargar('relieve'),{prepararSede,conjuntoDe}=await cargar('sedes')
 const datos=new Map(),propias=new Set(),tabla={},coste=[]
 for(const id of CELDAS){
  const [i,j]=id.split('_').map(Number);await Promise.all([cargarPagina(i*256,j*256-115),prepararSede(id)])
  datos.set(id,abrir(JSON.parse(gunzipSync(await leer('dist/ciudad/urbana/'+id+'.bin'))),id))
 }
 const D=conjuntoDe('-19_22').find(g=>g.mod.predioDe)?.mod
 const dentro=([x,z],q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
 const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
 const vias=[...datos.values()].flatMap(d=>d[0].filter(v=>!(Math.abs(v[6]||0)>=1)).map(v=>[v[0]/100,v[3]]))
 const enCalzada=(x,z,m=0)=>vias.some(([w,p])=>p.some((q,i)=>i&&seg(x,z,p[i-1],q)<w+m))
 // La unidad del ancho depende de abrir(): medio ancho en metros.
 assert.ok(vias.every(([w])=>w>.5&&w<20),'anchos de vía en metros')
 let torre=0,rojo=0,azul=0,buses=0
 for(const id of CELDAS){
  const d=datos.get(id),fila=[]
  for(const n of [0,1,2]){
   const g=new T.Group(),b=new Batch(g,false);let tri=0
   const mira=(x,y,z,c)=>{
    assert.ok([x,y,z].every(Number.isFinite),id+' geometría inválida')
    if(n===2&&Math.hypot(x+4982,z-5450)<4)torre=Math.max(torre,y)
   }
   const cara=b.face.bind(b),caja=b.box.bind(b),barra=b.rod.bind(b)
   b.face=(m,p,c,...r)=>{assert.ok(mats[m]||m==='cerca',m);p.forEach(q=>mira(...q,c));tri+=p.length-2;if(n===2&&c==='#d0261f')rojo++;if(n===2&&c==='#1f4f96')azul++;if(c===0x1f2628&&n===2)buses+=.25;cara(m,p,c,...r)}
   b.box=(m,c,x,y,z,w,h,l,a)=>{assert.ok(w>0&&h>0&&l>0,id+' caja sin volumen');mira(x,y+h/2,z);tri+=12;caja(m,c,x,y,z,w,h,l,a)}
   b.rod=(m,c,p,q,r,s,N)=>{mira(...p);mira(...q);tri+=2*(N??6);barra(m,c,p,q,r,s,N)}
   for(const {mod,dibujo} of conjuntoDe(id)){
    if(D&&mod!==D||!D&&!mod.celdasDistritoCAN)continue
    const pasos=mod[dibujo](b,{id},n,d,altura,T,mats)
    for(;;){const c=process.threadCpuUsage(),p=pasos.next(),u=process.threadCpuUsage(c);coste.push((u.user+u.system)/1000);if(p.done)break}
   }
   fila.push(tri)
  }
  tabla[id]=fila.join(' / ')
 }
 assert.ok(torre>21,'la torre del Terminal va en la plazoleta, a la altura del módulo 2')
 assert.ok(D,'módulo de la zona D')
 assert.ok(rojo>20&&azul>60,'letreros «Terminal Bogotá» y «La Terminal» en trazo')
 // Ningún árbol pegado a un bus: los obstáculos largos del patio son los buses.
 for(const id of CELDAS)D.murosInstitucionales(id,(x,z,w,l,a)=>{
  if(l<6)return
  for(const d of datos.values())for(const [u,v] of d[3]){
   const s=(u-x)*Math.cos(a)+(v-z)*Math.sin(a),f=(u-x)*Math.sin(a)-(v-z)*Math.cos(a)
   assert.ok(Math.abs(s)>w/2+1||Math.abs(f)>l/2+1,'árbol pegado a un bus en '+[u,v])
  }
 })
 // Cuatro caras de vidrio por bus o microbús.
 assert.ok(buses>=105,'buses en el patio: '+buses)
 // La cercanía a la calle está al día: un dígito por cara, en el orden en que se dibujan.
 const {caras}=await cargar('salitreCalle')
 for(const d of datos.values())for(const [p,,,r] of d[1]){const l=D.carasDe(p,r);if(l)assert.equal(caras[p]?.length,l.length,p+': correr source/salitre/calle.mjs')}
 // Tope de triángulos de cerca por cuadra: el detalle fino va sólo donde pasa la calle (salitreCalle.js).
 // Aquí no hay catálogo de carros: los 34 taxis de -18_22 cuentan como volúmenes (612); en el juego son instancias.
 const topes={'-16_22':27200,'-16_23':8900,'-17_21':9700,'-17_22':36600,'-17_23':9500,'-18_21':11800,'-18_22':25300,'-18_23':12800,'-20_21':8600,'-21_20':21300,'-21_21':32500,'-21_22':6000}
 for(const [id,t] of Object.entries(topes))assert.ok(+tabla[id].split(' / ')[2]<=t,`${id}: ${tabla[id]} triángulos, tope de cerca ${t}`)
 for(const [id,[a,b,c]] of Object.entries(tabla).map(([k,v])=>[k,v.split(' / ').map(Number)]))assert.ok(a<=b&&b<=c,id+' niveles')
 // Cada predio lo dibuja un solo módulo y sus paredes no pisan calzada.
 for(const [id,d] of datos)for(const [p] of d[1]){
  const quienes=conjuntoDe(id).filter(g=>g.mod.sustituye?.(p,id,2))
  if(D.predioDe(p)){assert.equal(quienes.length,1,p+' lo dibujan '+quienes.length);propias.add(p)}
 }
 assert.ok(propias.size>=115,'predios con modelo propio: '+propias.size)
 // Lo que choca (torre, pilares, buses) está fuera de la calzada y, salvo el andén de buses, fuera de los edificios.
 let choques=0
 for(const id of CELDAS)D.murosInstitucionales(id,(x,z,w,l,a)=>{
  choques++
  for(const [u,v] of [[0,0],[-1,-1],[1,-1],[1,1],[-1,1]]){
   const X=x+Math.cos(a)*u*w/2-Math.sin(a)*v*l/2,Z=z+Math.sin(a)*u*w/2+Math.cos(a)*v*l/2
   assert.ok(!enCalzada(X,Z),`obstáculo sobre calzada en ${X.toFixed(1)},${Z.toFixed(1)}`)
   for(const d of datos.values())for(const [p,,,r] of d[1])assert.ok(!dentro([X,Z],r),`obstáculo dentro de ${p}`)
  }
 })
 assert.ok(choques>150)
 // Cerramientos: por fuera de la calzada, con sus entradas abiertas, y todos los predios encerrados salvo en ellas.
 const carpeta=new URL('source/predios/cerramientos/',raiz),lotes=JSON.parse(await leer('source/salitre/datos/lotes_osm.json')).lotes
 let rejas=0
 for(const f of (await readdir(carpeta)).filter(f=>f.startsWith('salitreD-'))){
  const c=JSON.parse(await readFile(new URL(f,carpeta)))
  for(const t of c.tramos)for(let i=1;i<t.puntos.length;i++){
   const [a,b]=[t.puntos[i-1],t.puntos[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1])
   for(let s=.5;s<L;s+=1){const q=[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L];assert.ok(!enCalzada(...q),f+' cruza calzada en '+q.map(Math.round))}
   rejas+=L
  }
  if(lotes[c.predio]){
   const largo=lotes[c.predio].reduce((s,p,i,r)=>s+Math.hypot(p[0]-r[(i+1)%r.length][0],p[1]-r[(i+1)%r.length][1]),0)
   assert.ok(c.tramos.reduce((s,t)=>s+t.puntos.reduce((l,p,i,r)=>i?l+Math.hypot(p[0]-r[i-1][0],p[1]-r[i-1][1]):l,0),0)>largo*.55,f+' lindero incompleto')
   assert.ok(c.porterias.length||/aticos|santamaria|avatar|altagracia|alameira/.test(f),f+' sin entrada')
  }
 }
 for(const f of ['salitreD','salitreDTerminal'])assert.ok(!/rotulo\(|fillText/.test(await leer('dist/'+f+'.js')),f+': letreros en trazo, no en texto')
 coste.sort((a,b)=>a-b)
 console.log('triángulos lejos / medio / cerca por celda');console.table(tabla)
 console.log({predios:propias.size,buses,obstaculos:choques,rejas:Math.round(rejas),turnos:coste.length,p99:+coste[Math.floor(coste.length*.99)].toFixed(2),max:+coste.at(-1).toFixed(2)})
}finally{await limpiar()}
