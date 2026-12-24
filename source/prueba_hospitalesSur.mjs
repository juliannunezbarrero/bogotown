// node source/prueba_hospitalesSur.mjs
// Hospitales del sur: un solo modelo por predio, muros fuera de calzada y andén, letreros con su placa detrás,
// choque donde está lo que se ve, entradas libres para caminar y el antiguo Hospital de Bosa sin letrero.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import * as M from '../dist/hospitalesSur.js'
import {dentroDe} from '../dist/clinicasPiezas.js'
import {validar} from './predios/cerramientos.mjs'
const lee=r=>readFileSync(new URL('../dist/'+r,import.meta.url)),sedes=String(lee('sedes.js'))
const renglon=sedes.split('\n').find(l=>l.includes("import('./hospitalesSur.js')"));assert(renglon,'Sin conectar en sedes.js')
const terreno=(x,z)=>.01*(x+z),resumen={}
const cuadra=id=>{for(const c of ['urbana/','norte/',''])if(existsSync(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url)))return JSON.parse(gunzipSync(lee('ciudad/'+c+id+'.bin')))}
for(const c of M.hospitales){
 const celdas=[c.celda,...c.celdas??[]],hay=new Set()
 for(const id of celdas){assert(renglon.includes(id),'Celda sin conectar: '+c.nombre);for(const p of cuadra(id)[1])hay.add(p[0])
  const f='edificios/'+id+'.bin';if(existsSync(new URL('../dist/'+f,import.meta.url))){const t=String(gunzipSync(lee(f)));for(const p in c.huellas)assert(!t.includes('"'+p+'":'),'Dos modelos en '+p)}}
 const huellas=[]
 for(const p in c.huellas){assert(hay.has(+p),`Predio ausente ${p} de ${c.nombre}`);assert(M.sustituye(+p));huellas.push(...M.huellasCentro(+p))}
 const enMuro=(x,z,g=0)=>(c.muros??[]).some(([a,b,w,l,q])=>{const u=x-a,v=z-b;return Math.abs(u*Math.cos(q)+v*Math.sin(q))<w/2+g&&Math.abs(-u*Math.sin(q)+v*Math.cos(q))<l/2+g})
 const choca=(x,z)=>huellas.some(r=>dentroDe(x,z,r))||enMuro(x,z),cerca=(x,z)=>huellas.some(r=>r.some(([a,b],i)=>{const [e,f]=r[(i+1)%r.length],l=(e-a)**2+(f-b)**2,t=Math.max(0,Math.min(1,((x-a)*(e-a)+(z-b)*(f-b))/l));return Math.hypot(x-a-t*(e-a),z-b-t*(f-b))<1.1}))
 const cuenta=[]
 for(const n of [2,1,0]){
  let caras=0,antes=0,turno=0,alto=0;const placas=[],letras=[],bajas=new Set()
  const deCarro=p=>(c.ambulancias??[]).some(a=>Math.hypot(a[0]-p[0],a[1]-p[2])<3.4)
  const b={face(m,p,k,uv){
    caras+=p.length-2;assert(p.length===3||p.length===4,'Cara de '+p.length)
    for(const q of p){assert(q.every(Number.isFinite),'Vértice inválido en '+c.nombre);alto=Math.max(alto,q[1])}
    if(n!==2||deCarro(p[0]))return
    if(uv)placas.push(p);else letras.push(p)
    const ys=p.map(q=>q[1])
    if(p.length===4&&Math.min(...ys)<.5&&Math.max(...ys)>1.2){const s=p.filter(q=>q[1]<.6);if(s.length===2)bajas.add(JSON.stringify(s.map(q=>[+q[0].toFixed(2),+q[2].toFixed(2)])))}
   },rod(){caras+=14},box(){caras+=12}}
  for(const _ of M.dibujar(b,{id:c.celda},n,null,terreno,T)){turno=Math.max(turno,caras-antes);antes=caras}
  cuenta.push(caras);assert(turno<1700,`Turno largo en ${c.nombre}: ${turno}`)
  if(n!==2)continue
  assert(alto>c.alto[0]&&alto<c.alto[1],`${c.nombre} mide ${alto.toFixed(1)}`)
  if(c.sinLetrero)assert(!letras.length,'Sobra letrero en '+c.nombre);else assert(letras.length>(c.pocasLetras?20:60),'Sin letrero: '+c.nombre)
  const V=p=>new T.Vector3(...p)
  letras.forEach((p,i)=>{if(i%7)return
   const nor=V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0])));if(nor.length()<.002||p[3]&&nor.dot(V(p[2]).sub(V(p[0])).cross(V(p[3]).sub(V(p[0]))))<=0)return // astilla o cruce de una unión
   nor.normalize();const o=p.reduce((s,q)=>s.add(V(q)),V([0,0,0])).multiplyScalar(1/p.length);if(Math.abs(nor.y)>.4)return
   const r=new T.Ray(o.clone().addScaledVector(nor,.02),nor.clone().negate()),t=new T.Vector3()
   assert(placas.some(f=>(f.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]]).some(k=>r.intersectTriangle(...k.map(j=>V(f[j])),false,t)&&t.distanceTo(r.origin)<.5)),`Letra en el aire en ${c.nombre}: ${o.toArray().map(v=>v.toFixed(1))}`)
  })
  // Muros al piso: fuera de la calzada y del andén, y con choque donde se ven.
  const pies=[...bajas].map(s=>JSON.parse(s)),pisa=validar(pies.filter(p=>!c.portico?.((p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2)).map(p=>({lugar:c.nombre,p,seto:0}))).filter(a=>!/ [01] m, de/.test(a)&&!Object.keys(c.huellas).some(p=>a.includes('edificio '+p+',')))
  assert.deepEqual(pisa.slice(0,6),[],'Sobre la calzada o el andén')
  const sueltos=pies.filter(p=>{const x=(p[0][0]+p[1][0])/2,z=(p[0][1]+p[1][1])/2;return !choca(x,z)&&!cerca(x,z)&&!enMuro(x,z,2.4)&&!(c.sinChoque?.(x,z))})
  assert.deepEqual(sueltos.slice(0,4),[],'Muro sin choque en '+c.nombre)
  for(const [x,z] of c.ambulancias??[])assert(!choca(x,z),c.nombre+': ambulancia dentro de un edificio')
  // Recorridos a pie: de la calle a cada entrada sin tropezar.
  for(const [que,r] of Object.entries(c.pasos))for(let i=1;i<r.length;i++)for(let t=0;t<=1;t+=.04){const x=r[i-1][0]+(r[i][0]-r[i-1][0])*t,z=r[i-1][1]+(r[i][1]-r[i-1][1])*t;assert(!choca(x,z),`${c.nombre}: ${que} tapado en ${x.toFixed(1)}, ${z.toFixed(1)}`)}
 }
 // Tope de peso: de cerca menos del 20 % de la celda; a media distancia y de lejos, menos del 3 %.
 cuenta.forEach((v,i)=>assert(v<=c.tope[i],`${c.nombre} pesa ${cuenta}, tope ${c.tope}`));resumen[c.nombre]=cuenta.join('/')
}
console.log('Triángulos cerca/medio/lejos:',resumen)
