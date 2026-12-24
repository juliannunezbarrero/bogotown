// node source/prueba_salitreA.mjs
// Zona A de Salitre: andenes propios, letreros en vector, edificios en su lote, cercas con portería y nada sobre la calzada.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync,existsSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import * as zona from '../dist/salitreA.js'
import {suelos,arboles} from '../dist/salitreASuelo.js'
import * as rotulos from '../dist/rotulosSalitre.js'
import {sustituye as salitre} from '../dist/salitre.js'
import {sustituye as calle26} from '../dist/calle26.js'
import {sustituye as hyatt} from '../dist/salitreHyatt.js'
import {sustituye as gran} from '../dist/granEstacion.js'

const leer=id=>{
 const f=new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url)
 if(!existsSync(f))return null
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3])])for(const p of r){p[0]/=10;p[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 return d
}
const celdas={}
for(let i=-15;i<=-8;i++)for(let j=20;j<=25;j++){const d=leer(i+'_'+j);if(d)celdas[i+'_'+j]=d}
const tramos=Object.values(celdas).flatMap(d=>d[0]).flatMap(([w,,,r])=>r.slice(1).map((q,i)=>[r[i],q,w/100]))
const aCalzada=(x,z)=>Math.min(...tramos.map(([[a,b],[c,d],w])=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,z-b-t*v)-w}))

// 1. Los andenes: adoquín o losa en los puntos que en las fotos son andén y salían en concreto suelto o pasto.
const enTriangulo=(x,z,q)=>{const s=(a,b)=>(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]),r=[s(q[0],q[1]),s(q[1],q[2]),s(q[2],q[0])];return r.every(v=>v<=1e-6)||r.every(v=>v>=-1e-6)}
const pisoEn=(x,z)=>{
 const i=Math.floor((x+128)/256),j=Math.floor((z+243)/256),X=i*256-128,Z=j*256-243
 for(const [t,l] of Object.entries(suelos[i+'_'+j]??{}))for(let k=0;k<l.length;k+=6)if(enTriangulo(x,z,[0,2,4].map(o=>[X+l[k+o]/100,Z+l[k+o+1]/100])))return +t
}
for(const [x,z,t] of [[-3385,5285,0],[-3375,5265,0],[-3278,5282,0],[-3235,5320,0],[-3338,5648,0],[-3520,5590,2],[-3120,5785,2],[-3000,5790,1],[-2540,5820,1],[-3520,5535,3]])
 assert.equal(pisoEn(x,z),t,`piso en ${x},${z}`)
let triangulos=0,peor=Infinity
for(const [id,capas] of Object.entries(suelos)){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 for(const [t,l] of Object.entries(capas)){
  assert.equal(l.length%6,0);triangulos+=l.length/6
  if(t==='5')continue
  for(let k=0;k<l.length;k+=30){const x=X+l[k]/100,z=Z+l[k+1]/100;peor=Math.min(peor,aCalzada(x,z))}
 }
}
assert(peor>2.2,`piso sobre la calzada o la franja del bordillo: ${peor}`)
assert.equal(zona.andenPropio(-3292,5480),1);assert.equal(zona.andenPropio(-3560,5575),2);assert.equal(zona.andenPropio(-3700,5700),0)
assert.match(readFileSync(new URL('../dist/ciudad.js',import.meta.url),'utf8'),/andenPropio\?\.\(/)
for(const l of Object.values(arboles))for(const [x,z] of l)assert(aCalzada(x,z)>3,`árbol en la calle ${x},${z}`)

// 2. Letreros: contornos cerrados, sin puntas y sin la vieja tabla de letras.
const fuente=readFileSync(new URL('../dist/granEstacion.js',import.meta.url),'utf8')
assert(!/f\.texto\(|const letras=/.test(fuente),'Gran Estación sigue con letras de trazos')
for(const l of [rotulos.logoGE('#222222'),rotulos.logoExito(),rotulos.logoCine('#27418a'),rotulos.logoAC('#444444'),rotulos.logoFarmatodo(),rotulos.logoDislicores(),rotulos.logoCrepes()]){
 assert(l.length>12)
 for(const [c,p] of l){assert.match(c,/^#[0-9a-f]{6}$/);assert(p.length>2&&p.length<5&&p.flat().every(Number.isFinite))}
}
// Los tubos de la marquesina quedan por debajo del letrero, mirados desde el andén de enfrente.
const pie=5.75,ojo=1.65
for(const d of [20,28])assert(ojo+(3.8-ojo)*(d-1.16)/(d-5.9)<pie,'la marquesina tapa el letrero a '+d+' m')

// 3. Un predio, un solo modelo; y las piezas, finitas, en su sitio y fuera de la calzada.
const cuenta={}
for(const id of zona.celdasSalitreA){
 const d=celdas[id];if(!d)continue
 for(const [p] of d[1])if(zona.sustituye(p,id))for(const [n,f] of Object.entries({salitre,calle26,hyatt,gran}))assert(!f(p,id,2),`${n} también dibuja ${p}`)
 zona.arboladoOnce(id,d)
 for(let n=0;n<3;n++){
  let caras=0,antes=0,turno=0
  const v=(m,[x,y,z],piso)=>{
   assert([x,y,z].every(Number.isFinite),m)
   if(!piso&&y>.5&&y<4&&caras%7===0)assert(aCalzada(x,z)>.2,`${m} sobre la calzada ${[x,y,z].map(q=>q.toFixed(1))} en ${id}`)
  }
  const b={face(m,p,c,uv){caras++;assert(p.length===3||p.length===4);for(const q of p)v(m,q,['paving','pavers','grass','road'].includes(m));if(uv)assert.equal(uv.length,p.length*2)},
   box(m,c,x,y,z,w,h,l,a){caras+=5;assert([w,h,l].every(k=>k>0)&&Number.isFinite(a));v(m,[x,y,z])},
   rod(m,c,p,q,r){caras+=5;assert(r>0);v(m,p);v(m,q)}}
  for(const _ of zona.dibujar(b,{id},n,d,(x,z)=>.004*(x+3400)+.003*(z-5400),T)){turno=Math.max(turno,caras-antes);antes=caras}
  assert(turno<2600,`turno de ${turno} en ${id}`)
  ;(cuenta[id]??=[]).push(caras)
 }
}
// 4. Muros: la plaza de la Gobernación queda libre y sus edificios chocan.
const rects=[];zona.murosInstitucionales('-10_23',(...r)=>rects.push(r))
assert(rects.length>=20)
for(const [x,z,w,l,g] of rects){const u=(-2535-x)*Math.cos(g)+(5825-z)*Math.sin(g),q=(5825-z)*Math.cos(g)-(-2535-x)*Math.sin(g);assert(Math.abs(u)>w/2+.3||Math.abs(q)>l/2+.3,'muro en medio de la plaza')}
// 5. Cercas cerradas, con entrada.
for(const n of ['navarra','poniente','obelisco','oriente','gobernacion']){
 const c=JSON.parse(readFileSync(new URL(`./predios/cerramientos/salitre-${n}.json`,import.meta.url))),q=c.tramos[0].puntos
 assert(n==='poniente'||Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<.1,n+' abierta')
 assert(c.porterias.length,n+' sin portería')
}
console.log({'triángulos de piso':triangulos,'margen a la calzada':+peor.toFixed(2),'caras por celda (lejos, medio, cerca)':cuenta})
