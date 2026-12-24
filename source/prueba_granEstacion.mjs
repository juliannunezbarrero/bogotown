// node source/prueba_granEstacion.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye,celdasGranEstacion,arboladoOnce,murosInstitucionales,obstaculos,casillas,casillasTablero,tablero,piezasAjedrez,blancoAjedrez,negroAjedrez,A} from '../dist/granEstacion.js'
import {sustituye as salitre} from '../dist/salitre.js'

const leer=id=>{
 const d=JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url))))
 for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3]),...d[2].map(z=>z[1])])for(const p of r){p[0]/=10;p[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 return d
}
const celdas=Object.fromEntries([...celdasGranEstacion,'-14_21'].map(id=>[id,leer(id)]))
const vias=Object.values(celdas).flatMap(d=>d[0])
// Distancia al borde de la calzada más cercana: negativa si está encima.
const aCalzada=([x,z])=>Math.min(...vias.flatMap(([w,,,r])=>r.slice(1).map(([c,d],i)=>{
 const [a,b]=r[i],u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return Math.hypot(x-a-t*u,z-b-t*v)-w/100
})))
const predios=Object.values(celdas).flatMap(d=>d[1].map(e=>e[0])).filter(sustituye)
assert.deepEqual(predios.sort(),[2213185032,2213631488,2213631489,2213631490])
assert(predios.every(id=>!salitre(id,'',2)),'salitre.js sigue dibujando Gran Estación')

let registrados=0
for(const id of celdasGranEstacion)murosInstitucionales(id,(...r)=>{registrados++;assert(r.every(Number.isFinite))})
assert.equal(registrados,obstaculos.length,'hay obstáculos fuera de las celdas del módulo')
let minimo=Infinity
for(const [x,z,w,l,g] of obstaculos)for(const i of [-1,0,1])for(const j of [-1,0,1]){
 const u=i*w/2,v=j*l/2,d=aCalzada([x+u*Math.cos(g)-v*Math.sin(g),z+u*Math.sin(g)+v*Math.cos(g)])
 minimo=Math.min(minimo,d)
 assert(d>1,`obstáculo sobre la calzada (${x.toFixed(1)},${z.toFixed(1)}): ${d.toFixed(1)}`)
}
// Ajedrez de la plaza: cuántas casillas, dónde queda el tablero pequeño y contraste suficiente para leerlo.
const fan=casillas(),chico=casillasTablero(),luz=c=>[16,8,0].reduce((s,d,i)=>{const v=(c>>d&255)/255;return s+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0)
assert.equal(fan.length,139);assert.equal(chico.length,64);assert.equal(chico.filter(q=>q[4]).length,32)
const contraste=(luz(blancoAjedrez)+.05)/(luz(negroAjedrez)+.05)
assert(contraste>7,'ajedrez sin contraste: '+contraste.toFixed(1))
// Esquinas del tablero en la aérea: norte, este, sur y oeste, con menos de un metro de error.
for(const [i,[x,z]] of [[-3362,5257.5],[-3342.2,5268.6],[-3353.7,5287.8],[-3373.2,5276.9]].entries()){
 const [a,b,c,d]=tablero,q=A.p(...[[a,d],[b,d],[b,c],[a,c]][i]);assert(Math.hypot(q[0]-x,q[1]-z)<1,`esquina ${i} del tablero en ${q.map(v=>v.toFixed(1))}`)
}
// Las casillas embaldosan: no se montan entre ellas ni dejan huecos dentro del abanico.
for(let u=16;u<92;u+=1.7)for(let n=100;n<177;n+=1.7){
 if(u<tablero[1]&&n>tablero[2])continue
 assert.equal(fan.filter(q=>u>q[0]&&u<=q[1]&&n>q[2]&&n<=q[3]).length,1,`casilla en ${u.toFixed(1)},${n.toFixed(1)}`)
}
assert.equal(piezasAjedrez.length,32);assert.equal(piezasAjedrez.filter(q=>q[4]).length,16)

const cuenta={}
for(const id of celdasGranEstacion){
 const d=celdas[id];arboladoOnce(id,d)
 assert(d[3].every(a=>a.length===4&&a.every(Number.isFinite)&&aCalzada(a)>-.5||!A.local(a).every(v=>v>-60&&v<200)))
 for(let n=0;n<3;n++){
  let total=0,antes=0,turno=0,techo=0
  const v=(m,[x,y,z])=>{
   assert([x,y,z].every(Number.isFinite),m)
   techo=Math.max(techo,y)
   assert(x>-3530&&x<-3190&&z>5205&&z<5680&&y>-3&&y<56,`${m} fuera de sitio ${[x,y,z]}`)
   if(y<4.5&&y>.35)assert(aCalzada([x,z])>-.3,`${m} sobre la calzada ${[x,y,z].map(q=>q.toFixed(1))}`)
  }
  const b={
   face(m,p,c,uv,normas){
    total++
    assert(p.length===3||p.length===4);for(const q of p)v(m,q)
    if(uv)assert.equal(uv.length,p.length*2,m)
    assert(Number.isFinite(c))
    const [P,Q,R]=p.map(q=>new T.Vector3(...q)),N=Q.clone().sub(P).cross(R.clone().sub(P))
    assert(N.length()>1e-6,`cara sin área ${m} ${JSON.stringify(p)}`)
    if(normas)assert(N.dot(new T.Vector3(...normas[0]))>0,'esfera al revés')
    // Pisos y pavimentos miran hacia arriba.
    if(['paving','grass','paint'].includes(m))assert(N.y>0,m+' boca abajo')
   },
   box(m,c,x,y,z,w,h,l,a){total++;assert([w,h,l].every(k=>k>0)&&Number.isFinite(a));v(m,[x,y,z])},
   rod(m,c,p,q,r,s=r){total++;assert(r>0&&s>0&&Math.hypot(...p.map((k,i)=>k-q[i]))>1e-6);v(m,p);v(m,q)}
  }
  for(const _ of dibujar(b,{id},n,d,(x,z)=>.004*(x+3400)+.003*(z-5400),T)){turno=Math.max(turno,total-antes);antes=total}
  turno=Math.max(turno,total-antes)
  assert(turno<1800,`turno de ${turno} en ${id}`)
  cuenta[id+' n'+n]=[total,turno,+techo.toFixed(1)]
 }
}
assert(cuenta['-13_22 n0'][2]>48,'falta la torre del medio')
console.log({obstaculos:registrados,margenCalzada:+minimo.toFixed(1),'piezas, mayor turno y techo':cuenta})
