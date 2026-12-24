// node source/prueba_salitreB.mjs
// Salitre occidental: hitos con su volumen y sus logos en vector, nada sobre calzada, porterías despejadas.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync,existsSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
const existe=f=>existsSync(new URL('../dist/'+f,import.meta.url))
const viejo=readFileSync(new URL('../dist/salitre.js',import.meta.url),'utf8')
assert(!viejo.includes("'SALITRE PLAZA'"),'salitre.js todavía escribe Salitre Plaza con cuadritos')
assert(existe('salitreB.js'),'falta el módulo de la zona B')
const {sustituye:previo}=await import('../dist/salitre.js')
const A=await import('../dist/salitreB.js'),datos=await import('../dist/salitreBDatos.js')
const C=existe('salitreBConjuntos.js')?await import('../dist/salitreBConjuntos.js'):null
assert(existe('salitreBSueltos.js'),'faltan los edificios sueltos de la segunda ronda')
const S=existe('salitreBSueltos.js')?await import('../dist/salitreBSueltos.js'):null
const modulos=[A,C,S].filter(Boolean)
const leer=id=>{
 const d=JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url))))
 for(const r of [...d[0].map(v=>v[3]),...d[1].map(e=>e[3]),...d[2].map(z=>z[1]),...d[4]])for(const p of r){p[0]/=10;p[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 d.pisos=Object.fromEntries(d[1].map(e=>[e[0],e[1]]))
 return d
}
const ids=[...new Set([...A.celdasSalitreB,...(C?.celdasConjuntos??[]),...(S?.celdasSueltos??[])])],celdas=Object.fromEntries(ids.map(id=>[id,leer(id)]))
const vias=ids.flatMap(id=>celdas[id][0]).filter(v=>!(Math.abs(v[6]||0)>=1)).flatMap(([w,,,r])=>r.slice(1).map((q,i)=>[...r[i],...q,w/100]))
const aCalzada=(x,z)=>{let m=Infinity;for(const [a,b,c,d,w] of vias){if(Math.abs(a-x)>400||Math.abs(b-z)>400)continue;const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-t*u,z-b-t*v)-w)}return m}
for(const id of Object.keys({...datos.franjas,...datos.arboles}))assert(A.celdasSalitreB.has(id),'celda sin módulo '+id)
// Los 76 predios de la segunda ronda: cada construcción con sus pisos. La capa urbana le daba a la portería y al salón
// los de la torre, y a Oporto le faltaba una torre.
if(C&&S){
 const {cuerpos}=JSON.parse(readFileSync(new URL('./salitre/cuerposB.json',import.meta.url))),ids76=Object.keys(cuerpos).map(Number)
 assert.equal(ids76.length,76)
 const partes=ids.flatMap(id=>celdas[id][1]).flatMap(C.cuerposDe),de=id=>partes.filter(e=>e[0]%2**32===id)
 for(const id of ids76){assert(modulos.some(m=>m.sustituye(id,'',2)),'sin modelo propio '+id);assert(de(id).length,'falta '+id)}
 for(const id of [2209736192,2210240001,2211259913,2211259915,2211259916,2211259927,2211751424,2210756098,2210244107])assert(de(id).every(e=>e[1]<3),id+': una portería o un salón con pisos de torre')
 assert.equal(['2209736193','2209736194','2210240000','2210240002'].flatMap(i=>de(+i)).filter(e=>e[1]===14).length,4,'Oporto tiene cuatro torres')
 assert.equal(new Set(partes.map(e=>e[0])).size,partes.length,'identificador repetido')
 const viejo26=readFileSync(new URL('../dist/calle26.js',import.meta.url),'utf8')
 assert(!/2211751427|2211259928/.test(viejo26),'calle26.js todavía dibuja El Tiempo o el hotel')
}
// Un predio, un solo dibujo.
const propios=ids.flatMap(id=>celdas[id][1].map(e=>e[0])).filter(id=>modulos.some(m=>m.sustituye(id,'',2)))
assert([2211759616,2212242953,2211759618].every(id=>propios.includes(id)))
for(const id of propios){assert(!previo(id,'',2),'salitre.js también dibuja '+id);assert.equal(modulos.filter(m=>m.sustituye(id,'',2)).length,1)}
// Choques fuera de la calzada y dentro de celdas atendidas.
let choques=0
for(const m of modulos){
 for(const id of ids)m.murosInstitucionales(id,(...r)=>{choques++;assert(r.length===5&&r.every(Number.isFinite))})
 for(const [x,z,w,l,g] of m.obstaculos)for(const i of [-1,0,1])for(const j of [-1,0,1]){
  const u=i*w/2,v=j*l/2,X=x+u*Math.cos(g)-v*Math.sin(g),Z=z+u*Math.sin(g)+v*Math.cos(g)
  assert(aCalzada(X,Z)>.6,`obstáculo sobre la calzada (${X.toFixed(1)},${Z.toFixed(1)})`)
 }
}
assert.equal(choques,modulos.reduce((s,m)=>s+m.obstaculos.length,0),'hay obstáculos en celdas sin módulo')
// Por cada portería se pasa: ni caseta ni murete en el vano.
if(C)for(const [k,x,z,u,v,ancho] of datos.porterias)for(const s of [-ancho/2+.5,0,ancho/2-.5])for(const d of [-2.5,0,2.5]){
 const X=x+u*s-v*d,Z=z+v*s+u*d
 for(const [a,b,w,l,g] of C.obstaculos){const p=(X-a)*Math.cos(g)+(Z-b)*Math.sin(g),q=-(X-a)*Math.sin(g)+(Z-b)*Math.cos(g);assert(Math.abs(p)>w/2+.2||Math.abs(q)>l/2+.2,'puerta tapada en '+k)}
}
// La cercanía a la calle está al día: un dígito por cara, en el orden en que se dibujan.
if(C){const {caras}=await import('../dist/salitreCalle.js');for(const id of ids)for(const e of celdas[id][1])for(const [p,pisos,,r] of C.cuerposDe(e)){const l=C.carasDe(p,r,pisos);if(l)assert.equal(caras[p]?.length,l.length,p+': correr source/salitre/calle.mjs')}}
const cuenta={},colores=new Set()
// Tope de triángulos de cerca por cuadra, en el peor caso: sin el material de fachadas genéricas. El detalle fino va
// sólo donde pasa la calle (salitreCalle.js); con marco, vidrio y balcón sueltos por ventana eran más del doble.
const topes={'-16_20':42200,'-17_20':25600,'-19_19':37400,'-16_21':7900,'-17_21':6900,'-18_19':23000,'-18_20':17500,'-17_19':8000,'-20_20':6400,'-20_19':16800,'-21_19':15700,'-19_20':19000,'-19_18':13000,'-18_18':1400,'-18_21':3700,'-20_17':11600,'-20_18':11600,'-21_17':2900,'-21_18':13600}
for(const id of ids){
 const d=celdas[id];for(const m of modulos)m.arboladoOnce(id,d)
 for(const a of datos.arboles[id]??[])assert(aCalzada(a[0],a[1])>.3,'árbol en la calzada '+a)
 for(let n=0;n<3;n++)for(const m of modulos){
  let total=0,tri=0,antes=0,turno=0
  const mira=(mat,[x,y,z])=>{
   assert([x,y,z].every(Number.isFinite),mat+' '+id);assert(y>-3&&y<60,mat+' '+y)
   if(y<4.4&&y>.3&&total%3===0)assert(aCalzada(x,z)>-.05,`${mat} sobre la calzada ${id} ${[x,y,z].map(q=>q.toFixed(1))}`)
  }
  const b={chunks:{},
   face(mat,p,c,uv){
    total++;tri+=p.length-2;assert(p.length===3||p.length===4);for(const q of p)mira(mat,q)
    if(uv)assert.equal(uv.length,p.length*2);assert(Number.isFinite(c),mat+' sin color')
    const [P,Q,R]=p.map(q=>new T.Vector3(...q)),N=Q.clone().sub(P).cross(R.clone().sub(P))
    assert(N.length()>1e-7,`cara sin área ${mat} ${id} ${JSON.stringify(p)}`)
    if(mat==='paving'||mat==='grass')assert(N.y>0,mat+' boca abajo')
    colores.add(c)
   },
   box(mat,c,x,y,z,w,h,l,a){total++;tri+=12;assert([w,h,l].every(k=>k>0)&&Number.isFinite(a));mira(mat,[x,y,z])},
   rod(mat,c,p,q,r,s=r,N=7){total++;tri+=2*N;assert(r>0&&s>0&&Math.hypot(...p.map((k,i)=>k-q[i]))>1e-6);mira(mat,p);mira(mat,q);colores.add(c)}
  }
  for(const _ of m.dibujar(b,{id},n,d,(x,z)=>.003*(x+4400)+.002*(z-5000),T)){turno=Math.max(turno,total-antes);antes=total}
  turno=Math.max(turno,total-antes)
  assert(turno<2600,`turno de ${turno} en ${id} nivel ${n}`)
  if(n===2&&m===C)assert(tri<=(topes[id]??1000),`${id}: ${tri} triángulos de cerca en los conjuntos, tope ${topes[id]??1000}`)
  const q=cuenta[n]??={triangulos:0,turno:0,peor:0};q.triangulos+=tri;q.turno=Math.max(q.turno,turno);if(tri>q.peor){q.peor=tri;q.celda=id}
 }
}
for(const [c,q] of [[0x4fa457,'hoja de Salitre Plaza'],[0xd8685a,'punto de éxito'],[0xe2383c,'rojo de Claro'],[0x8cc63f,'óvalo de Carulla'],[0x3b3f6b,'nombre de Maloka'],[0xf1b91c,'cilindro de la iglesia']])assert(colores.has(c),'falta '+q)
console.log({predios:propios.length,choques,arboles:Object.values(datos.arboles).flat().length,'triángulos por nivel':cuenta})
