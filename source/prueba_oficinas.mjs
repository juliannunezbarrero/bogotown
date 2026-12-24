// node source/prueba_oficinas.mjs
// Oficinas de empresas grandes: un solo modelo por predio, dentro de su lote, fuera de calzadas, con choque donde se ve
// lo construido, letreros con su placa detrás y tope de peso por nivel.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dentroDe} from '../dist/clinicasPiezas.js'
const lee=r=>readFileSync(new URL('../dist/'+r,import.meta.url)),hay=r=>existsSync(new URL('../dist/'+r,import.meta.url))
const renglon=String(lee('sedes.js')).split('\n').find(l=>l.includes("import('./oficinas.js')"));assert(renglon,'Sin conectar en sedes.js')
const M=await import('../dist/oficinas.js')
const cuadra=id=>{for(const c of ['urbana/','norte/',''])if(hay('ciudad/'+c+id+'.bin')){const d=JSON.parse(gunzipSync(lee('ciudad/'+c+id+'.bin')));return {predios:new Set(d[1].map(p=>p[0])),vias:d[0].map(v=>[v[0]/100,v[3].map(([x,z])=>[x/10,z/10]),v[2]])}}}
const terreno=(x,z)=>.01*(x+z),vistos=new Set(),resumen=[]
const tramo=(x,z,[a,b],[c,e])=>{const l=(c-a)**2+(e-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(e-b))/l));return Math.hypot(x-a-t*(c-a),z-b-t*(e-b))}
const borde=(x,z,r)=>Math.min(...r.map((p,i)=>tramo(x,z,p,r[(i+1)%r.length])))
for(const o of M.oficinas){
 const celdas=[o.celda,...o.celdas??[]],predios=new Set(),vias=[]
 for(const id of celdas){assert(new RegExp(`[ ']${id}[ ']`).test(renglon),'Celda sin conectar: '+id);const c=cuadra(id);c.predios.forEach(p=>predios.add(p));vias.push(...c.vias)
  const f='edificios/'+id+'.bin';if(hay(f)){const t=String(gunzipSync(lee(f)));for(const p in o.huellas)assert(!t.includes('"'+p+'":'),'Dos modelos en '+p)}}
 const huellas=[]
 for(const p in o.huellas){assert(predios.has(+p),`Predio ausente ${p} de ${o.nombre}`);assert(!vistos.has(p),'Predio repetido '+p);vistos.add(p);assert(M.sustituye(+p));huellas.push(...M.huellasCentro(+p))}
 const muros=[];for(const id of new Set([...celdas,...celdas.flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))})]))M.murosInstitucionales(id,(...m)=>{assert(m.length===5&&m.every(Number.isFinite),'Choque inválido');muros.push(m)})
 const choca=(x,z)=>huellas.some(r=>dentroDe(x,z,r)||borde(x,z,r)<1.3)||muros.some(([a,c,w,l,g])=>{const u=x-a,v=z-c;return Math.abs(u*Math.cos(g)+v*Math.sin(g))<w/2+.8&&Math.abs(-u*Math.sin(g)+v*Math.cos(g))<l/2+.8})
 const cuenta=[]
 for(const n of [2,1,0]){
  let caras=0,alto=0,turno=0,antes=0;const placas=[],letras=[],pies=[]
  const b={face(m,p,c,uv){
    caras+=p.length-2;assert(p.length===3||p.length===4,'Cara de '+p.length)
    for(const q of p){assert(q.every(Number.isFinite),'Vértice inválido en '+o.nombre);alto=Math.max(alto,q[1])}
    if(n!==2)return
    ;(uv?placas:letras).push(p)
    const s=p.filter(q=>q[1]<.6);if(p.length===4&&s.length===2&&Math.max(...p.map(q=>q[1]))>1.2)pies.push(s)
   },rod(){caras+=14},box(){caras+=12}}
  for(const _ of o.dibujo({b,T,n,altura:terreno,base:0})){turno=Math.max(turno,caras-antes);antes=caras}
  cuenta.push(caras);assert(turno<2600,`Turno largo en ${o.nombre}: ${turno}`)
  if(n!==2)continue
  assert(alto>o.alto[0]&&alto<o.alto[1],`${o.nombre} mide ${alto.toFixed(1)}`)
  // Nada al piso sobre una calzada, y todo con su choque.
  const pisa=[],sueltos=[]
  for(const [p,q] of pies){const x=(p[0]+q[0])/2,z=(p[2]+q[2])/2
   for(const [w,r,via] of vias)for(let i=1;i<r.length;i++)if(tramo(x,z,r[i-1],r[i])<w/2-.1)pisa.push(`${via} ${x.toFixed(1)},${z.toFixed(1)}`)
   if(!choca(x,z))sueltos.push(`${x.toFixed(1)},${z.toFixed(1)}`)}
  assert.deepEqual([...new Set(pisa)].slice(0,5),[],o.nombre+' sobre la calzada');assert.deepEqual([...new Set(sueltos)].slice(0,5),[],'Muro sin choque en '+o.nombre)
  if(o.letrero){
   assert(letras.length>40,'Sin letrero: '+o.nombre);const V=p=>new T.Vector3(...p)
   letras.forEach((p,i)=>{if(i%9)return
    const nor=V(p[1]).sub(V(p[0])).cross(V(p[2]).sub(V(p[0])));if(nor.length()<.002)return
    nor.normalize();if(Math.abs(nor.y)>.4)return
    const c=p.reduce((s,q)=>s.add(V(q)),V([0,0,0])).multiplyScalar(1/p.length),r=new T.Ray(c.clone().addScaledVector(nor,.02),nor.clone().negate()),t=new T.Vector3()
    assert(placas.some(f=>(f.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]]).some(k=>(r.intersectTriangle(...k.map(j=>V(f[j])),false,t)&&t.distanceTo(r.origin)<.7))),`Letra en el aire en ${o.nombre}: ${c.toArray().map(v=>v.toFixed(1))}`)
   })
  }
  for(const [que,r] of Object.entries(o.pasos??{}))for(let i=1;i<r.length;i++)for(let t=0;t<=1;t+=.04){const x=r[i-1][0]+(r[i][0]-r[i-1][0])*t,z=r[i-1][1]+(r[i][1]-r[i-1][1])*t;assert(!huellas.some(h=>dentroDe(x,z,h))&&!muros.some(m=>Math.hypot(m[0]-x,m[1]-z)<Math.min(m[2],m[3])*.7),`${o.nombre}, paso ${que} tapado en ${x.toFixed(1)}, ${z.toFixed(1)}`)}
 }
 cuenta.forEach((v,i)=>assert(v<=o.tope[i],`${o.nombre} pesa ${cuenta}, tope ${o.tope}`));resumen.push(o.nombre+' '+cuenta.join('/'))
}
// El modelo genérico de la 26 ya no dibuja El Tiempo.
assert(!(await import('../dist/calle26.js')).sustituye(2211751427,'-17_19'),'El Tiempo tiene dos modelos')
console.log('Triángulos cerca/medio/lejos:\n '+resumen.join('\n '))
