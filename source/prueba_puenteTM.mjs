// Aspecto de los puentes de estación (puenteTM.js): familia asignada, paso
// libre por el eje de cada tramo, gálibo bajo la estructura y costo.
//   node source/prueba_puenteTM.mjs [--detalle]
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {pasarelas} from '../dist/pasarelas.js'
import {familiaPuente} from '../dist/puenteTM.js'
import {nivelPasarela} from '../dist/perfilPasarela.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from '../dist/pasarelasDatos.js'
import {pasarelasTM} from '../dist/accesosTM.js'

const {abs,hypot,max,min}=Math
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
await cargarRelieve()
// En los giros de escalera el modelo anterior ya tenía 31 tramos cruzados
// por una baranda; el trazado no cambia y no deben ser más.
const ESCALERAS=31
const familias={},choques=[],bajos=[]
let escaleras=0,cerca=0,lejos=0,puentes=0,mayor=0
for(const dato of datosPasarelas){
 const familia=familiaPuente(dato),[nombre,,refs,piezas,patas=[]]=dato
 if(pasarelasTM.includes(dato))assert.ok(familia,nombre+' llega a una estación y no tiene familia')
 if(!familia)continue
 puentes++;(familias[familia]??=[]).push(nombre)
 for(const [x,z] of [...refs,...piezas.flatMap(q=>q[2])])await cargarPagina(x,z)
 const xs=piezas.flatMap(q=>q[2].map(p=>p[0])),zs=piezas.flatMap(q=>q[2].map(p=>p[1]))
 const s=new T.Scene(),red=pasarelas(T,s,altura)
 const toma=d=>{
  red.actualizar(max(...xs)+d,(min(...zs)+max(...zs))/2)
  return s.children.filter(m=>m.name==='Pasarela · '+nombre).sort((a,b)=>b.geometry.index.count-a.geometry.index.count)[0]
 }
 const malla=toma(0),lejana=toma(200),g=malla.geometry,pos=g.attributes.position.array
 assert.ok(g.attributes.uv.count===g.attributes.position.count&&[pos,g.attributes.normal.array].every(a=>a.every(Number.isFinite)),nombre)
 const n=g.index.count/3
 cerca+=n;lejos+=lejana.geometry.index.count/3;mayor=max(mayor,n)
 malla.material.side=T.DoubleSide
 const alto=cotaPasarela(refs,altura),acceso=accesoPasarela(refs),Y=p=>nivelPasarela(p,alto,acceso,altura)+.008
 const tramos=[],pilas=[...patas]
 // Caja de cada triángulo: al rayo sólo van los que tocan la caja del tramo.
 const indice=g.index.array,cajas=new Float32Array(n*6)
 for(let k=0;k<n;k++)for(let e=0;e<3;e++){
  const u=pos[indice[k*3]*3+e],v=pos[indice[k*3+1]*3+e],w=pos[indice[k*3+2]*3+e]
  cajas[k*6+e]=min(u,v,w);cajas[k*6+3+e]=max(u,v,w)
 }
 g.computeBoundingSphere()
 const rayo=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3()
 for(const [tipo,ancho,q,ps] of piezas){
  for(const i of ps)pilas.push(q[i])
  for(let i=1;i<q.length;i++){
   const a=q[i-1],b=q[i],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)continue
   const ya=Y(a),yb=Y(b);tramos.push([a,b,ya,yb,l,ancho/2])
   let cruza=false
   const x0=min(a[0],b[0])-.01,x1=max(a[0],b[0])+.01,y0=min(ya,yb)+.3,y1=max(ya,yb)+1.13,z0=min(a[1],b[1])-.01,z1=max(a[1],b[1])+.01,cercanos=[]
   for(let k=0,c=0;k<n;k++,c+=6)if(cajas[c]<=x1&&cajas[c+3]>=x0&&cajas[c+2]<=z1&&cajas[c+5]>=z0&&cajas[c+1]<=y1&&cajas[c+4]>=y0)cercanos.push(indice[k*3],indice[k*3+1],indice[k*3+2])
   g.setIndex(cercanos)
   for(const h of [.33,.6,.88,1.1]){
    o.set(a[0],ya+h,a[1]);d.set(b[0]-a[0],yb-ya,b[1]-a[1]);const L=d.length()
    rayo.set(o,d.normalize());rayo.near=0;rayo.far=L
    const t=rayo.intersectObject(malla)[0]
    if(t&&tipo==='steps')cruza=true
    else if(t)choques.push(`${nombre} ${t.point.x.toFixed(1)},${t.point.z.toFixed(1)} a ${h} m del piso`)
   }
   escaleras+=cruza
  }
 }
 // Lejos de las pilas nada baja más que el fondo que supone el gálibo.
 for(let i=0;i<pos.length;i+=3){
  const x=pos[i],y=pos[i+1],z=pos[i+2]
  if(pilas.some(p=>(p[0]-x)**2+(p[1]-z)**2<5.76)||y<altura(x,z)+1.4)continue
  const ok=tramos.some(([a,b,ya,yb,l,w])=>{
   const u=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/(l*l),t=max(-.6/l,min(1+.6/l,u))
   return hypot(x-a[0]-(b[0]-a[0])*t,z-a[1]-(b[1]-a[1])*t)<w*1.45+.12&&y>=ya+(yb-ya)*t-.51-abs(yb-ya)/l*.6
  })
  if(!ok)bajos.push(`${nombre} ${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)}`)
 }
}
if(process.argv.includes('--detalle')){console.log(familias);console.log(choques.join('\n'));console.log(bajos.slice(0,40).join('\n'))}
console.log(Object.fromEntries(Object.entries(familias).map(([k,v])=>[k,v.length])),{puentes,cerca,lejos,mayor,choques:choques.length,escaleras,bajos:bajos.length})
assert.equal(choques.length,0,'Hay estructura atravesada en el paso')
assert.ok(escaleras<=ESCALERAS,'Más barandas atravesadas en escaleras que antes')
assert.equal(bajos.length,0,'La estructura invade el gálibo')
assert.ok(cerca<1.6*1097112&&lejos<1.15*759168,'Costo frente al modelo anterior')
