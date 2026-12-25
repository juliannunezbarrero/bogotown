// node source/prueba_nivelAutos.mjs
// Carros quietos: a media distancia usan 200 a 300 triángulos de la misma malla empacada, sin otro material ni otra
// llamada, con casi la misma imagen. El cambio no alterna sobre el límite, respeta el zoom y la sombra va con el cuerpo.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {prepararAutos,autoReal,medioAuto} from '../dist/autosReales.js'
import {compacto,instanciarAutos} from '../dist/autosQuietos.js'
import {cupo,sacar} from '../dist/cupos.js'
import {diferencia} from './autos/medio.mjs'
globalThis.fetch=async r=>new Response(await readFile(new URL('../dist/'+String(r).split('?')[0],import.meta.url)))
await prepararAutos()
const modelos=['duster1','logan2','picanto3','swift','mazda3','corollacross','twingo','grandi10','hb20','sportage4','tucson','cx5','corsa','polo','symbol','ecosport','vitara','hilux8','prado150','dolphin','spin','buseta','padron']
let peor=0
for(const k of modelos){
 const medio=medioAuto(k);assert.ok(medio,k+': sin nivel medio; falta correr source/autos/medio.mjs')
 const g=compacto(T,autoReal(k,false).partes,medio),n=g.userData.niveles,{position:p,color,acabadoDorado}=g.attributes
 assert.ok(n,k+': el nivel medio es de otra malla')
 assert.deepEqual([g.drawRange.start,g.drawRange.count],[0,n.cerca],k+': sin escoger nivel se ve la malla completa')
 assert.ok(n.medio>=600&&n.medio<=900,`${k}: ${n.medio/3} triángulos`)
 assert.ok(g.index.array.every(i=>i<p.count),k+': índice fuera de la malla')
 const P=Array.from({length:p.count},(_,i)=>[p.getX(i),p.getY(i),p.getZ(i)])
 const d=diferencia(color.array,acabadoDorado.array,P,g.index.array.subarray(0,n.cerca),g.index.array.subarray(n.cerca))
 assert.ok(d<.21,`${k}: la imagen cambia ${d.toFixed(3)}`);peor=Math.max(peor,d)
}
// Un lote de tres carros del mismo modelo a lo largo de z.
const cupos=[0,6,12].map(z=>cupo(0,z,.3,{modelo:'logan2'})),b={g:new T.Group()},mats={}
for(const _ of instanciarAutos(b,T,mats,()=>5,cupos.map(c=>[c.x,c.z,c.a,.2,c.modelo,0xa5a9ac,0,c]),2,null,'Prueba'));
const mallas=b.g.children.filter(o=>o.name.endsWith('compacto')),[m]=mallas,{niveles}=m.geometry.userData
assert.equal(mallas.length,1);assert.equal(b.g.children.length,2,'una malla y su mancha');assert.equal(m.count,3)
const camara=new T.PerspectiveCamera(71,16/9,.085,26000)
const ver=(z,gancho='onBeforeRender')=>{camara.position.set(0,7,z);camara.updateMatrixWorld();camara.updateProjectionMatrix()
 if(gancho==='onBeforeRender')m.onBeforeRender(null,null,camara,m.geometry,m.material,null);else m.onBeforeShadow(null,m,camara,null,m.geometry,null,null)
 const {start,count}=m.geometry.drawRange
 assert.ok(start===0&&count===niveles.cerca||start===niveles.cerca&&count===niveles.medio);return start?1:0}
assert.equal(ver(-60),0);assert.equal(ver(-250),1);assert.equal(ver(-250,'onBeforeShadow'),1);assert.equal(ver(250),1);assert.equal(ver(20),0)
// Manda el carro más próximo, no el centro del lote.
assert.equal(ver(12+90),0)
let cambios=0,antes=ver(-109);for(let i=0;i<200;i++){const v=ver(-110+3*Math.sin(i));cambios+=v!==antes;antes=v}
assert.ok(cambios<=1,cambios+' cambios sobre el límite')
let limite=0;for(let z=20;z<300;z++)if(ver(-z)){limite=z;break}
assert.ok(limite>=100&&limite<=125,'cambia a '+limite+' m')
camara.zoom=4;assert.equal(ver(-250),0,'con zoom se ve la malla completa');camara.zoom=1
// El que releva un carro de verdad desaparece en los dos niveles: comparten la matriz.
sacar(cupos[1],true);assert.ok(m.instanceMatrix.array.subarray(16,28).every(v=>v===0));sacar(cupos[1],false);assert.ok(m.instanceMatrix.array[16]!==0)
console.log(`Nivel medio: ${modelos.length} modelos, diferencia máxima ${peor.toFixed(3)}; cambia a ${limite} m, ${cambios} cambios sobre el límite`)
