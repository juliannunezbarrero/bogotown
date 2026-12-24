// node source/prueba_ejeAmbiental.mjs
// Trazado del Eje Ambiental sobre una ladera supuesta: agua a nivel en cada vaso, nada sobre el carril de
// TransMilenio, andén libre junto al agua, árboles sin repetir y peso por nivel. Con relieve real: prueba_avenidaJimenez.
import assert from 'node:assert/strict'
import {celdasEjeAmbiental,dibujar,arboladoOnce,murosInstitucionales,vasos} from '../dist/ejeAmbiental.js'
import {albercas,pozos} from '../dist/avenidaJimenezDatos.js'
import {invasionTM} from '../dist/carrilTM.js'

const ladera=(x,z)=>50+.031*(x-1450)-.024*(z-8590)
const esquinas=([x,z,w,d,a],m=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*(w/2+m)*Math.cos(a)-v*(d/2+m)*Math.sin(a),z+u*(w/2+m)*Math.sin(a)+v*(d/2+m)*Math.cos(a)])
const bloquea=([x,z],[X,Z,w,d,a],m=.34)=>Math.abs((x-X)*Math.cos(a)+(z-Z)*Math.sin(a))<w/2+m&&Math.abs((z-Z)*Math.cos(a)-(x-X)*Math.sin(a))<d/2+m
const muros=[],registro=[]
let vistos=0
for(const id of celdasEjeAmbiental){
 const propios=[]
 murosInstitucionales(id,(...r)=>propios.push(r));muros.push(...propios)
 for(const r of propios){
  assert.ok(r.every(Number.isFinite)&&r[2]>0&&r[3]>0,id+' '+r)
  for(const p of esquinas(r))assert.ok(!invasionTM(...p,.1),'Obstáculo en el carril '+id+' '+p)
 }
 const d=[[],[],[],[]];arboladoOnce(id,d);arboladoOnce(id,d)
 for(const [i,[x,z]] of d[3].entries()){
  assert.ok(!invasionTM(x,z,.24),'Árbol sobre carril '+id+' '+[x,z])
  assert.ok(!propios.some(r=>r[2]>5&&bloquea([x,z],r,.3)),'Árbol dentro del agua '+[x,z])
  assert.ok(!d[3].slice(i+1).some(([u,v])=>Math.hypot(x-u,z-v)<2.8),'Árbol duplicado')
 }
 const caras=[]
 for(const n of [0,1,2]){
  let total=0,antes=0,paso=0
  const b={
   face(m,p,c,uv){
    total++
    assert.ok(p.length===3||p.length===4);assert.ok(p.flat().every(Number.isFinite),id);assert.match(c,/^#[0-9a-f]{6}$/)
    if(uv)assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
    if(m!=='estanque')return
    vistos++
    const y=p.map(([x,h,z])=>h+ladera(x,z))
    assert.ok(Math.max(...y)-Math.min(...y)<.011,'Agua inclinada '+id)
    assert.ok(p.every(([x,h])=>h>0),'Agua por debajo del andén '+id)
    assert.ok(p.every(([x,,z])=>!invasionTM(x,z)),'Agua sobre el carril')
    const [A,B,C]=p;assert.ok((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0,'Agua mirando hacia abajo')
   },
   box(m,c,x,y,z,w,h,d){total++;assert.ok([x,y,z].every(Number.isFinite)&&Math.min(w,h,d)>0)},
   rod(m,c,A,B,r,s){total++;assert.ok([...A,...B].every(Number.isFinite)&&r>0&&s>0)}
  }
  for(const _ of dibujar(b,{id},n,d,ladera,null,{estanque:true})){paso=Math.max(paso,total-antes);antes=total}
  assert.ok(paso<420,id+' lote de '+paso);caras.push(total)
 }
 assert.ok(caras[0]<=caras[1]&&caras[1]<caras[2],id+' '+caras);registro.push([id,...caras])
}
assert.ok(vistos>300,'Faltan láminas de agua')
// Cada vaso rebosa en el siguiente y el brocal sirve para sentarse.
for(const a of albercas){
 const {lista}=vasos(a,ladera)
 for(const [i,v] of lista.entries()){assert.ok(v.agua<v.tope-.1);if(i)assert.ok(v.agua>lista[i-1].agua,'El agua sube')}
}
// Junto a cada alberca se camina por los dos lados, y entre dos seguidas se cruza.
for(const [x,z,X,Z,w] of albercas){
 const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
 for(const o of [-1,1])for(let s=0;s<=l;s+=1){
  const p=[x+u*s-v*o*(w/2+.75),z+v*s+u*o*(w/2+.75)];assert.ok(!muros.some(r=>bloquea(p,r,.25)),'Andén cerrado '+p)
 }
}
assert.equal(pozos.length,19)
console.log('Eje Ambiental',albercas.length,'albercas',pozos.length,'pozos',muros.length,'obstáculos',JSON.stringify(registro))
