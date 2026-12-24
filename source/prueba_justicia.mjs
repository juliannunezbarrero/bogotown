// node source/prueba_justicia.mjs
// Sitios de justicia: un solo modelo por predio, nada sobre calzada ni andén, choque donde está lo que se ve, letreros con
// su placa detrás, puertas por donde se camina, gente y carros en su sitio, y tope de peso por nivel.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import * as M from '../dist/justicia.js'
import * as D from '../dist/justiciaDatos.js'
import {dentroDe} from '../dist/clinicasPiezas.js'
import {validar} from './predios/cerramientos.mjs'
const lee=r=>readFileSync(new URL('../dist/'+r,import.meta.url)),renglon=String(lee('sedes.js')).split('\n').find(l=>l.includes("import('./justicia.js')"))
assert(renglon,'Sin conectar en sedes.js')
const {hypot}=Math,terreno=(x,z)=>.01*(x+z),resumen={},vias=[]
const cuadra=id=>{for(const c of ['urbana/','norte/',''])if(existsSync(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url)))return JSON.parse(gunzipSync(lee('ciudad/'+c+id+'.bin')))}
const aTramo=(x,z,[a,b],[e,f])=>{const l=(e-a)**2+(f-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(e-a)+(z-b)*(f-b))/l));return hypot(x-a-t*(e-a),z-b-t*(f-b))}
const todas=[]
for(const c of M.sitios){
 const celdas=[c.celda,...c.celdas??[]],hay=new Set()
 for(const id of celdas){
  assert(renglon.includes(id),'Celda sin conectar: '+id);const d=cuadra(id);for(const p of d[1])hay.add(p[0]);for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10)),v[2]])
  const f='edificios/'+id+'.bin';if(existsSync(new URL('../dist/'+f,import.meta.url))){const t=String(gunzipSync(lee(f)));for(const p in c.huellas)assert(!t.includes('"'+p+'":'),'Dos modelos en '+p)}
 }
 const huellas=[]
 for(const p in c.huellas){assert(hay.has(+p),`Predio ausente ${p} de ${c.nombre}`);assert(M.sustituye(+p));huellas.push(...M.huellasCentro(+p))}
 todas.push(...huellas)
 const muros=c.muros??[],enMuro=(x,z,m)=>muros.some(([a,b,w,l,g])=>{const s=(x-a)*Math.sin(g)-(z-b)*Math.cos(g),d=(x-a)*Math.cos(g)+(z-b)*Math.sin(g);return Math.abs(s)<l/2+m&&Math.abs(d)<w/2+m})
 const choca=(x,z)=>huellas.some(r=>dentroDe(x,z,r)),cerca=(x,z)=>huellas.some(r=>r.some((a,i)=>aTramo(x,z,a,r[(i+1)%r.length])<1))
 const cuenta=[]
 for(const n of [2,1,0]){
  let caras=0,antes=0,turno=0,alto=0;const placas=[],letras=[],bajas=new Set()
  const b={face(m,p,k,uv){
    caras+=p.length-2;assert(p.length===3||p.length===4,'Cara de '+p.length)
    for(const q of p){assert(q.every(Number.isFinite),'Vértice inválido en '+c.nombre);alto=Math.max(alto,q[1])}
    if(n!==2||m==='cerca')return
    if(uv)placas.push(p);else if(m==='solid')letras.push(p)
    const ys=p.map(q=>q[1]);if(p.length===4&&Math.min(...ys)<.5&&Math.max(...ys)>1.2){const s=p.filter(q=>q[1]<.6);if(s.length===2)bajas.add(JSON.stringify(s.map(q=>[+q[0].toFixed(2),+q[2].toFixed(2)])))}
   },rod(){caras+=14},box(){caras+=12}}
  for(const id of celdas)for(const _ of M.dibujar(b,{id},n,null,terreno,T,null,c)){turno=Math.max(turno,caras-antes);antes=caras}
  cuenta.push(caras);assert(turno<1700,`Turno largo en ${c.nombre}: ${turno}`)
  if(n!==2)continue
  assert(alto>c.alto[0]&&alto<c.alto[1],`${c.nombre} mide ${alto.toFixed(1)}`)
  if(c.letrero)assert(letras.length>c.letrero,`Sin letrero en ${c.nombre}: ${letras.length}`)
  const V=p=>new T.Vector3(...p)
  letras.forEach((p,i)=>{if(i%7)return
   const nor=V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0])));if(nor.length()<.002||p[3]&&nor.dot(V(p[2]).sub(V(p[0])).cross(V(p[3]).sub(V(p[0]))))<=0)return
   nor.normalize();const o=p.reduce((s,q)=>s.add(V(q)),V([0,0,0])).multiplyScalar(1/p.length);if(Math.abs(nor.y)>.4)return
   const r=new T.Ray(o.clone().addScaledVector(nor,.02),nor.clone().negate()),t=new T.Vector3()
   assert(placas.some(f=>(f.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]]).some(k=>r.intersectTriangle(...k.map(j=>V(f[j])),false,t)&&t.distanceTo(r.origin)<.6)),`Letra en el aire en ${c.nombre}: ${o.toArray().map(v=>v.toFixed(1))}`)
  })
  const pies=[...bajas].map(s=>JSON.parse(s)),pisa=validar(pies.map(p=>({lugar:c.nombre,p,seto:0}))).filter(a=>!/ [01] m, de/.test(a)&&!Object.keys(c.huellas).some(p=>a.includes('edificio '+p+',')))
  assert.deepEqual(pisa.slice(0,6),[],'Sobre la calzada o el andén')
  const sueltos=pies.filter(([[a,e],[f,g]])=>{const x=(a+f)/2,z=(e+g)/2;return !choca(x,z)&&!cerca(x,z)&&!enMuro(x,z,.6)&&!c.sinChoque?.(x,z)})
  assert.deepEqual(sueltos.slice(0,4),[],'Muro sin choque en '+c.nombre)
  // De la calle a cada entrada, sin tropezar.
  for(const [que,r] of Object.entries(c.pasos??{}))for(let i=1;i<r.length;i++)for(let t=0;t<=1;t+=.04){const x=r[i-1][0]+(r[i][0]-r[i-1][0])*t,z=r[i-1][1]+(r[i][1]-r[i-1][1])*t;assert(!choca(x,z)&&!enMuro(x,z,.3),`${c.nombre}: ${que} tapado en ${x.toFixed(1)}, ${z.toFixed(1)}`)}
 }
 cuenta.forEach((v,i)=>assert(v<=c.tope[i],`${c.nombre} pesa ${cuenta}, tope ${c.tope}`));resumen[c.nombre]=cuenta.join('/')
}
// Gente, muros y carros: fuera de la calzada y de los edificios.
const enVia=(x,z,m)=>vias.find(([w,p])=>p.some((q,i)=>i&&aTramo(x,z,p[i-1],q)<w+m))
for(const g of D.genteJusticia){assert(!enVia(g.x,g.z,.2),`Persona en la calzada: ${g.x}, ${g.z}`);assert(!todas.some(r=>dentroDe(g.x,g.z,r)),`Persona dentro de un edificio: ${g.x}, ${g.z}`)}
const cupos=M.parqueaderos.flatMap(l=>l.cupos)
for(const q of cupos)for(const s of [-2.2,0,2.2]){const x=q.x+q.u*s,z=q.z+q.v*s;assert(!enVia(x,z,.3)&&!todas.some(r=>dentroDe(x,z,r)),`Carro mal puesto en ${x.toFixed(1)}, ${z.toFixed(1)}`)}
for(const p of D.puestosJusticia)assert(vias.some(([w,l])=>l.some((q,i)=>i&&aTramo(p.x,p.z,l[i-1],q)<w+22)),`Puesto lejos de la calle: ${p.x}, ${p.z}`)
console.log('Triángulos cerca/medio/lejos:',resumen,D.genteJusticia.length,'personas,',cupos.length,'cupos')
