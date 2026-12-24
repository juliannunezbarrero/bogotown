// node source/prueba_salitreC.mjs
// Zona C de Salitre: Clínica Colombia, El Refugio, conjuntos, porterías y cerramientos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import * as C from '../dist/salitreC.js'
import * as viejo from '../dist/salitre.js'
import {puertas} from '../dist/salitreCPorterias.js'
import {dentroDe,centro} from '../dist/salitreCPiezas.js'
import {validar,compilar} from './predios/cerramientos.mjs'
import {predios as cercas} from './salitre/cerramientos_c.mjs'
const lee=r=>readFileSync(new URL(r,import.meta.url)),celdas='-15_22 -15_23 -15_24 -14_22 -14_23 -14_24 -14_25 -13_23 -13_24 -13_25 -12_23 -12_24 -11_24 -11_25'.split(' ')
const terreno=(x,z)=>.012*(x+4000)+.008*(z-5200),anillos=new Map(),alturas=new Map()
const medidos=new Set([2212722177,2212722178,2212722179,2212722180,2212722181,2213189127,2213639690,2214086152,2213193225])
let caras=0,turno=0
for(const id of celdas){
 const d=JSON.parse(gunzipSync(lee('../dist/ciudad/urbana/'+id+'.bin')))
 for(const p of d[1]){p[3]=p[3].map(q=>q.map(v=>v/10));p[3].c=centro(p[3]);anillos.set(p[0],p[3])}
 for(const n of [2,1,0]){
  let t=0,ant=0
  const mide=(x,y,z)=>{assert(Number.isFinite(x+y+z),'Vértice inválido en '+id);assert(x>-3970&&x<-2840&&z>5505&&z<6260&&y>-3&&y<75,`Fuera de la zona en ${id}: ${x},${y},${z}`)
   if(n===2)for(const [k,r] of anillos)if(medidos.has(k)&&Math.abs(x-r.c[0])<70&&Math.abs(z-r.c[1])<70&&dentroDe(x+(r.c[0]-x)*.03,z+(r.c[1]-z)*.03,r))alturas.set(k,Math.max(alturas.get(k)??0,y))}
  let salto=0
  const b={face(m,p,c,uv){t++;assert(p.length===3||p.length===4);if(uv)assert.equal(uv.length,p.length*2);if(n<2||salto++%3===0)for(const v of p)mide(...v);else for(const v of p)assert(Number.isFinite(v[0]+v[1]+v[2]))},
   box(){t+=6},rod(m,c,a,e){t+=6;mide(...a);mide(...e)}}
  for(const _ of C.dibujar(b,{id},n,d,terreno,T)){turno=Math.max(turno,t-ant);ant=t}
  turno=Math.max(turno,t-ant);if(n===2)caras+=t
 }
}
// Un solo modelo por predio: ni salitre.js ni el catálogo de fotos los vuelven a dibujar.
for(const id of C.propios){assert(anillos.has(id),'Predio ausente '+id);for(const n of [1,2]){assert(C.sustituye(id,'',n),'Sin dibujar '+id);assert(!viejo.sustituye(id,'',n),'Dos modelos en '+id)}}
assert.match(String(lee('../dist/edificiosFoto.js')),/2212722177,2212722181/,'La clínica quedaría con su modelo de fotos encima')
// Alturas que se ven en foto: torre de consultorios, clínica, pabellones bajos, El Refugio y salones comunales.
for(const [id,a,c] of [[2212722177,43,48],[2212722178,33,38],[2212722179,7,9.6],[2212722180,3,5],[2212722181,3.5,5.5],[2213189127,20,24],[2213639690,3,4.5],[2214086152,2.4,4.4],[2213193225,48,56]]){const y=alturas.get(id);assert(y>a&&y<c,`Altura de ${id}: ${y}`)}
assert(turno<1500,'Turno largo '+turno)
// Cerramientos: nada sobre calzada ni andén, y cerrados salvo portería y edificio.
const r=compilar(cercas.map(([archivo,datos])=>({archivo,datos}))),avisos=validar(r.lineas).filter(a=>!/\b1 m, de/.test(a))
assert.deepEqual(avisos,[],'Rejas mal puestas')
assert(cercas.length>=29,'Faltan cerramientos')
for(const [n,d] of cercas)assert.deepEqual(JSON.parse(lee('predios/cerramientos/'+n+'.json')),JSON.parse(JSON.stringify(d)),'Correr source/salitre/cerramientos_c.mjs: '+n)
// Porterías: sus cuerpos no pisan calzada ni andén, y en cada conjunto se entra a pie o en carro.
const rects=[];for(const id of celdas)C.murosInstitucionales(id,(x,z,w,l,a=0)=>rects.push([x,z,w,l,a]))
assert(rects.length>90,'Pocos choques: '+rects.length);for(const q of rects)assert(q.every(Number.isFinite)&&q[2]>0&&q[3]>0,'Choque inválido '+q)
const bordes=rects.flatMap(([x,z,w,l,a],i)=>{const e=(s,d)=>[x+s*w*Math.cos(a)-d*l*Math.sin(a),z+s*w*Math.sin(a)+d*l*Math.cos(a)],q=[e(-.5,-.5),e(.5,-.5),e(.5,.5),e(-.5,.5)];return q.map((p,j)=>({lugar:'portería en '+x.toFixed(0)+','+z.toFixed(0),p:[p,q[(j+1)%4]],seto:0}))})
const pisa=validar(bordes).filter(a=>!/edificio|peatonal|\b1 m, de/.test(a));assert.deepEqual(pisa,[],'Porterías sobre la vía')
const choca=(x,z)=>rects.some(([X,Z,w,l,a])=>{const u=(x-X)*Math.cos(a)+(z-Z)*Math.sin(a),v=-(x-X)*Math.sin(a)+(z-Z)*Math.cos(a);return Math.abs(u)<w/2+.3&&Math.abs(v)<l/2+.3})
for(const p of puertas)for(const [s,,tipo] of p.portones)for(let d=.4;d>-1.6;d-=.25){const x=p.en[0]+p.eje[0]*s-p.eje[1]*d,z=p.en[1]+p.eje[1]*s+p.eje[0]*d;assert(!choca(x,z),`${p.nombre}: algo tapa el acceso de carros en ${x.toFixed(1)},${z.toFixed(1)}`)}
// Ningún conjunto enrejado queda sin por dónde entrar.
for(const [n,d] of cercas)if(!/refugio/.test(n)){const p=puertas.find(q=>q.nombre===d.predio);assert(d.porterias?.length||p,'Sin entrada: '+n);for(const g of d.porterias??[])if(g.nota)assert(!choca(g.x,g.z),'Acceso tapado: '+n)}
console.log({predios:C.propios.size,porterias:puertas.length,cerramientos:cercas.length,caras,turno,choques:rects.length})
