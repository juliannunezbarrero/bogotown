// node source/prueba_clinicasPrivadas.mjs
// Clínicas privadas: un solo modelo por predio, volumen dentro de su lote, nada sobre la calzada, letreros con placa detrás.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import * as M from '../dist/clinicasPrivadas.js'
import {dentroDe} from '../dist/clinicasPiezas.js'
import {validar} from './predios/cerramientos.mjs'
const lee=r=>readFileSync(new URL('../dist/'+r,import.meta.url)),sedes=String(lee('sedes.js')),foto=String(lee('edificiosFoto.js'))
const renglon=sedes.split('\n').find(l=>l.includes("import('./clinicasPrivadas.js')"));assert(renglon,'Sin conectar en sedes.js')
const terreno=(x,z)=>.01*(x+z),anillos=new Map(),resumen={}
const cuadra=id=>{for(const c of ['urbana/','norte/',''])if(existsSync(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url)))return JSON.parse(gunzipSync(lee('ciudad/'+c+id+'.bin')))}
for(const c of M.clinicas){
 for(const id of [c.celda,...c.celdas??[]])assert(renglon.includes(id),'Celda sin conectar: '+c.nombre)
 for(const id of [c.celda,...c.celdas??[]])for(const p of cuadra(id)[1])anillos.set(p[0],p[3].map(q=>q.map(v=>v/10)))
 for(const p of c.predios){
  assert(anillos.has(p),`Predio ausente ${p} de ${c.nombre}`);assert(M.sustituye(p))
  // Si hay modelo de fotos, tiene que estar excluido.
  const f='edificios/'+c.celda+'.bin';if(existsSync(new URL('../dist/'+f,import.meta.url))&&String(gunzipSync(lee(f))).includes('"'+p+'":'))assert(foto.includes(String(p)),'Dos modelos en '+p)
 }
 const lotes=c.predios.map(p=>anillos.get(p)),cuenta=[]
 const lejos=(x,z)=>Math.min(...lotes.map(r=>dentroDe(x,z,r)?0:Math.min(...r.map(([a,b],i)=>{const [e,f]=r[(i+1)%r.length],l=(e-a)**2+(f-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(e-a)+(z-b)*(f-b))/l));return Math.hypot(x-a-t*(e-a),z-b-t*(f-b))}))))
 for(const n of [2,1,0]){
  let caras=0,antes=0,turno=0,alto=0,fuera=0;const placas=[],letras=[],bajas=new Set()
  const b={face(m,p,k,uv){
    caras+=p.length-2;assert(p.length===3||p.length===4,'Cara de '+p.length)
    const piso=p.every(q=>q[1]<.4&&q[1]>.1) // asfalto y plazoletas: van fuera del edificio
    for(const q of p){assert(q.every(Number.isFinite),'Vértice inválido en '+c.nombre);alto=Math.max(alto,q[1]);if(!piso&&q[1]>-1&&caras%3===0&&!(c.ambulancias??[]).some(a=>Math.hypot(a[0]-q[0],a[1]-q[2])<3.2))fuera=Math.max(fuera,lejos(q[0],q[2]))}
    if(n!==2)return
    if(uv){assert.equal(uv.length,p.length*2);placas.push(p)}else if(!(c.ambulancias??[]).some(a=>Math.hypot(a[0]-p[0][0],a[1]-p[0][2])<3.2))letras.push(p)
    // Pie de los muros: lo que nace del suelo y sube más de un metro.
    if(p.length===4&&Math.min(...p.map(q=>q[1]))<.5&&Math.max(...p.map(q=>q[1]))>1.2){const s=p.filter(q=>q[1]<.8);if(s.length===2)bajas.add(JSON.stringify(s.map(q=>[+q[0].toFixed(2),+q[2].toFixed(2)])))}
   },rod(){caras+=14},box(){caras+=12}}
  for(const _ of M.dibujar(b,{id:c.celda},n,null,terreno,T)){turno=Math.max(turno,caras-antes);antes=caras}
  cuenta.push(caras);assert(turno<1500,`Turno largo en ${c.nombre}: ${turno}`)
  assert(alto>c.alto[0]&&alto<c.alto[1],`${c.nombre} mide ${alto.toFixed(1)}`);assert(fuera<(c.vuelo??3),`${c.nombre} se sale ${fuera.toFixed(1)} m del lote en n=${n}`)
  if(n!==2)continue
  // Letreros: detrás de cada trazo, a menos de 45 cm, hay un muro o una placa que lo contiene.
  assert(letras.length>20,'Sin letrero: '+c.nombre)
  const V=p=>new T.Vector3(...p)
  letras.forEach((p,i)=>{if(i%9)return
   if(V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0]))).length()<.002)return // astilla de una unión
   const o=p.reduce((s,q)=>s.add(V(q)),V([0,0,0])).multiplyScalar(1/p.length),nor=V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0]))).normalize(),r=new T.Ray(o.clone().addScaledVector(nor,.02),nor.clone().negate()),t=new T.Vector3()
   assert(placas.some(f=>(f.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]]).some(k=>r.intersectTriangle(...k.map(j=>V(f[j])),false,t)&&t.distanceTo(r.origin)<.5)),`Letra en el aire en ${c.nombre}: ${o.toArray().map(v=>v.toFixed(1))}`)
  })
  const bordes=[...bajas].map(s=>({lugar:c.nombre,p:JSON.parse(s),seto:0})),pisa=validar(bordes).filter(a=>/calzada|v[ií]a/i.test(a)&&!/Vía de servicio/.test(a)&&!/\b[01] m, de/.test(a))
  assert.deepEqual(pisa.slice(0,5),[],'Sobre la calzada')
  // Las ambulancias no quedan dentro de un muro.
  for(const [x,z] of c.ambulancias??[])assert(![...anillos.values()].some(r=>dentroDe(x,z,r)),`${c.nombre}: ambulancia dentro de un edificio`)
 }
 assert(cuenta[2]<900&&cuenta[1]<4400&&cuenta[0]<14000,`${c.nombre} pesa de lejos ${cuenta}`);resumen[c.nombre]=cuenta.join('/')
}
console.log('Triángulos cerca/medio/lejos:',resumen)
