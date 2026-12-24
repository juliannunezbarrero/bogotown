// Cerramientos por datos: geometría de cada tipo en los tres niveles, esquina cerrada, colisión de
// peatón y vehículo con el índice real del juego, porterías abiertas y cerradas, y validación.
// node source/prueba_cerramientos.mjs
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {compilar,modulos,validar,celdaDe} from './predios/cerramientos.mjs'
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'cerramientos-'))
const cargar=n=>import(pathToFileURL(join(tmp,n+'.js')))
import * as T3 from '../dist/three.module.min.js'
const tipos=['reja-zocalo','malla-eslabonada','muro-ladrillo','muro-concreto','lamina-obra','polisombra','postes-puas']
// Un cuadro de 60 m por tipo, repartido entre celdas, y una U abierta. La esquina (128,13) es
// además un cruce de cuatro celdas.
const cuadro=(x,z)=>[[x,z],[x+60,z],[x+60,z+60],[x,z+60]]
const lugar=k=>[98+k*400,-17]
const predios=tipos.map((tipo,k)=>({archivo:tipo,datos:{predio:tipo,tramos:[{tipo,puntos:cuadro(...lugar(k)),cerrado:true,
  seto:tipo==='reja-zocalo',concertina:tipo!=='polisombra',grafiti:tipo.startsWith('muro'),maleza:tipo==='postes-puas',columnas:k%2===0}],
 porterias:[{x:lugar(k)[0]+15,z:lugar(k)[1]+.4,ancho:7,tipo:k%2?'talanquera':'porton',caseta:true},
  {x:lugar(k)[0],z:lugar(k)[1]+45,ancho:3},{x:lugar(k)[0]+60,z:lugar(k)[1]+15,ancho:6,abierta:false}]}}))
predios.push({archivo:'u',datos:{predio:'u',tramos:[{tipo:'muro-concreto',puntos:[[-300,-500],[-300,-440],[-240,-440],[-240,-500]]}]}})
const r=compilar(predios),m=modulos(r)
assert.deepEqual(modulos(compilar(predios)),m,'La generación no es repetible')
assert.deepEqual(r.avisos,[])
try{
 await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'cerramientosDatos.js'),m.datos),writeFile(join(tmp,'cerramientosIndice.js'),m.indice),
  writeFile(join(tmp,'render.js'),`import * as T from './three.module.min.js'
 export {T};export const scene=new T.Scene(),camera=new T.PerspectiveCamera(),renderer={shadowMap:{}},mobile=true,mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
 export class Batch{};export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v),rnd=Math.random,rand=(a,b)=>a,pick=a=>a[0]
 export const addMat=()=>{},semillaArbolado=()=>{}`)])
 const C=await cargar('cerramientos'),{celdasCerramientos}=await cargar('cerramientosIndice')
 assert.deepEqual([...celdasCerramientos].sort(),[...r.ids])
 // --- Geometría
 const materiales=new Set(['solid','cement','brick','glass','follaje','cerca'])
 const dibujar=(id,n)=>{
  const caras=[],b={face(m,p,c,uv,norms){caras.push({m,p,uv,norms,c})},box(m,c,x,y,z,w,h,d){assert.ok([x,y,z,w,h,d].every(Number.isFinite)&&w>0&&h>0&&d>0);caras.push({m,caja:[x,y,z,w,h,d],c})},
   rod(m,c,a,d){assert.ok([...a,...d].every(Number.isFinite));caras.push({m,vara:[a,d],c})}}
  let pasos=0,desde=0,mayor=0
  for(const _ of C.dibujar(b,{id},n,null,null,T3)){pasos++;mayor=Math.max(mayor,caras.length-desde);desde=caras.length}
  assert.ok(mayor<900,'Demasiada geometría en un turno: '+mayor)
  return caras
 }
 const total=[0,0,0]
 for(const [k,tipo] of tipos.entries()){
  const [x,z]=lugar(k),ids=r.ids.filter(id=>{const [i]=id.split('_').map(Number);return Math.abs(i*256-x)<300}),cuenta=[]
  for(const n of [0,1,2]){
   const caras=ids.flatMap(id=>dibujar(id,n)).filter(c=>{const q=c.p?.[0]??c.vara?.[0]??c.caja;return q[0]>x-20&&q[0]<x+80})
   for(const c of caras){
    assert.ok(materiales.has(c.m),c.m)
    if(!c.p)continue
    assert.ok(c.p.every(q=>q.every(Number.isFinite)),tipo)
    for(const [a,y,d] of c.p){
     assert.ok(y>=-1.01&&y<4,tipo+' cota '+y)
     // Todo queda pegado al lindero: a menos de 7,5 m (las hojas y la caseta van por dentro).
     const borde=Math.min(Math.abs(a-x),Math.abs(a-x-60),Math.abs(d-z),Math.abs(d-z-60))
     assert.ok(borde<7.5&&a>x-1.2&&a<x+61.2&&d>z-1.2&&d<z+61.2,tipo+' fuera del lindero')
    }
    if(c.m==='cerca'){const v=c.uv.filter((_,i)=>i%2);assert.equal(new Set(v.map(q=>Math.floor((q-1e-6)/16+1e-4))).size,1,'Paño con dos dibujos')}
   }
   cuenta.push(caras.length);total[n]+=caras.length
   assert.ok(caras.some(c=>c.m==='cerca')||tipo.startsWith('muro')||!n&&/puas|lamina/.test(tipo),tipo+' sin paño en nivel '+n)
  }
  assert.ok(cuenta[0]<cuenta[1]&&cuenta[1]<cuenta[2],tipo+' no se simplifica '+cuenta)
  console.log(tipo.padEnd(17),'caras por nivel',cuenta.join(' / '))
 }
 // Los muros miran hacia afuera por la calle: normal de la cara exterior.
 {
  const caras=dibujar(celdaDe(-270,-440),2).filter(c=>c.m==='cement'&&c.p&&Math.abs(c.p[0][1]-c.p[2][1])>1)
  const sur=caras.filter(c=>c.p.every(q=>q[2]>-439.93)&&c.p[0][0]<-250&&c.p[0][0]>-290)
  assert.ok(sur.length)
  for(const {p:[a,b,c]} of sur){const nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);assert.ok(nz>0,'Cara exterior invertida')}
 }
 // --- Esquina: los paños vecinos comparten el vértice en las dos caras del muro.
 {
  const c=C.trazar([[0,0],[10,0],[10,10]])
  for(const d of [-.12,.12]){assert.deepEqual(c.P(0,1,d,0).map(v=>+v.toFixed(6)),c.P(1,0,d,0).map(v=>+v.toFixed(6)));assert.deepEqual(c.P(0,1,d,0).map(v=>+v.toFixed(6)),[+(10-d).toFixed(6),0,+d.toFixed(6)])}
  const a=C.trazar([[0,0],[10,0],[10,10],[0,10],[0,0]]);assert.ok(a.cierra);assert.deepEqual(a.P(0,0,.1,0).map(v=>+v.toFixed(6)),a.P(3,1,.1,0).map(v=>+v.toFixed(6)))
  // Punta aguda: el inglete no se dispara.
  const p=C.trazar([[0,0],[10,0],[0,.5]]);assert.ok(Math.hypot(...p.mitra[1])<5)
 }
 // --- Colisión con el índice real de espacio.js y el gancho de sedes.js
 globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
 const espacio=await cargar('espacio'),{prepararSede}=await cargar('sedes')
 const celdas=new Set()
 for(const [k] of tipos.entries()){const [x,z]=lugar(k);for(const a of [-20,30,80])for(const d of [-20,30,80])celdas.add(celdaDe(x+a,z+d))}
 for(const id of celdas){await prepararSede(id)}
 // Suelo despejado: sólo cuentan los cerramientos. Una calzada ancha deja probar el vehículo.
 for(const id of celdas){const [i,j]=id.split('_').map(Number),z=j*256-115;espacio.registrar(id,[[[14000,0,'Prueba',[[i*256-128,z],[i*256+128,z]],0]],[],[],[]])}
 const pie=(x,z)=>espacio.bloqueo(x,z,.28,null,false),auto=(x,z,a)=>espacio.cabeAuto(x,z,a,{nivel:0},0,[])
 let probados=0
 for(const [k,tipo] of tipos.entries()){
  const [x,z]=lugar(k),vanos=[[x+15,z,3.5+.42],[x,z+45,1.5+.42]]
  const barrera=(X,Z)=>!vanos.some(([a,b,m])=>Math.hypot(X-a,Z-b)<m+.35)
  if(Math.abs(x)<350)continue // el barrio modelado a mano tiene sus propios obstáculos
  for(let s=0;s<60;s+=.5)for(const [X,Z,a] of [[x+s,z,Math.PI/2],[x+s,z+60,Math.PI/2],[x,z+s,0],[x+60,z+s,0]]){
   if(!barrera(X,Z))continue
   assert.ok(pie(X,Z),tipo+': hueco a pie en '+[X,Z]);assert.ok(auto(X,Z,a),tipo+': hueco en carro en '+[X,Z]);probados++
  }
  // Atravesar a paso de carrera y a 120 km/h: ningún paso salta el cerco.
  for(const paso of [.12,.55]){let choca=false;for(let d=-6;d<6;d+=paso)choca||=!!(paso<.2?pie(x+38,z+d):auto(x+38,z+d,0));assert.ok(choca,tipo+': se atraviesa')}
  // Entrar por las dos porterías abiertas, a pie y en carro por la ancha.
  for(let d=-8;d<=8;d+=.2){
   for(const o of [-1.6,0,1.6])assert.equal(pie(x+15+o,z+d),0,`${tipo}: portería tapada a pie en ${o}, ${d}`)
   assert.equal(auto(x+15,z+d,0),0,`${tipo}: portería tapada en carro en ${d}`)
   assert.equal(pie(x+d,z+45),0,`${tipo}: puerta peatonal tapada en ${d}`)
  }
  // Un salto por encima de mobiliario cercano tampoco omite el cerco.
  const salto=(x,z)=>espacio.bloqueo(x,z,.29,null,false,0,false,null,true)
  assert.equal(salto(x+15,z),0)
  assert.equal(salto(x+38,z),1)
  assert.equal(salto(x+60,z+15),1)
  // La portería cerrada no deja pasar.
  for(let o=-3;o<=3;o+=.25)assert.ok(pie(x+60+(k%2?0:0),z+15+o),tipo+': portería cerrada con hueco')
  assert.equal(pie(x+30,z+30),0,tipo+': interior bloqueado')
 }
 assert.ok(probados>2000)
 // --- Validación: un tramo sobre una vía, un andén y un edificio avisa; uno despejado, no.
 const celda=[[[400,0,'Calle X',[[0,-1000],[0,1000]],0]],[[77,2,0,[[200,-50],[300,-50],[300,50],[200,50]]]],[],[],[[[ -46,1000],[-46,-1000]]],[]]
 const avisos=p=>validar([{lugar:'t',p,seto:0}],id=>id==='0_0'?celda:[[],[],[],[],[],[]])
 const cruza=avisos([[-20,0],[40,0]])
 for(const que of ['Calle X','andén','edificio 77'])assert.ok(cruza.some(a=>a.includes(que)),que+' sin aviso: '+cruza)
 assert.deepEqual(avisos([[-20,9],[-9,9]]),[])
 // Datos malos: error claro, no geometría rota.
 const mal=(t,g=[])=>()=>compilar([{archivo:'x',datos:{tramos:[{tipo:'reja-zocalo',puntos:[[0,0],[9,0]],...t}],porterias:g}}])
 assert.throws(mal({tipo:'reja'}),/tipo desconocido/);assert.throws(mal({altura:3}),/campo desconocido/);assert.throws(mal({grafiti:true}),/grafiti/);assert.throws(mal({color:'negro'}),/#rrggbb/)
 assert.throws(mal({},[{x:0,z:90,ancho:4}]),/sin rumbo/)
 // Una portería suelta con rumbo se orienta como ?calle=: rumbo 0 entra hacia −Z.
 {const {porterias}=compilar([{archivo:'x',datos:{tramos:[{tipo:'reja-zocalo',puntos:[[0,0],[9,0]]}],porterias:[{x:0,z:90,ancho:4,rumbo:0}]}}]),p=Object.values(porterias)[0][0];assert.deepEqual([p.ux,p.uz],[-1,0])}
 console.log(`Cerramientos · ${tipos.length} tipos, ${total.join(' / ')} caras por nivel, esquina cerrada, ${probados} puntos sin hueco, porterías y validación verificadas.`)
}finally{await rm(tmp,{recursive:true,force:true})}
