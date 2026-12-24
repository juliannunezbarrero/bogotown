// node source/prueba_torresLejanas.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {torres,inexistentes} from '../dist/torresAltasDatos.js'
import {torresLejanas,relevados} from '../dist/torresLejanas.js'
import {santuarios} from '../dist/santuariosLejanos.js'
const {malla,registro,activa}=torresLejanas(T,()=>40,()=>({color:new T.Color(.5,.5,.5),azotea:0x888888}))
const g=malla.geometry,p=g.attributes.position,n=g.attributes.normal,c=g.attributes.centro,d=g.attributes.dato
// Una malla para toda la ciudad, sin descargas.
// Las torres y, en la misma malla, los santuarios de los cerros.
let sagrados=0;for(let i=0;i<g.index.count;i+=3)if(d.getZ(g.index.getX(i))>3.5)sagrados++
assert.ok(g.index.count/3-sagrados<2500,'triángulos de torres '+(g.index.count/3-sagrados))
assert.ok(sagrados/santuarios.length<2900,'triángulos por santuario '+sagrados/santuarios.length)
assert.equal(activa.array.length,torres.length+santuarios.length)
for(const [i,[id]] of torres.entries())assert.equal(activa.array[i],id?1:2)
assert.match(malla.material.vertexShader,/estado>1\.5&&distancia<310\./)
const cima=new Float32Array(torres.length)
const porCentro=new Map(torres.map(([id,,,x,z],i)=>[x+','+z,i]))
let afuera=0,muros=0
for(let i=0;i<p.count;i++){
 if(d.getZ(i)>3.5)continue
 for(const a of [p,n])assert.ok([a.getX(i),a.getY(i),a.getZ(i)].every(Number.isFinite))
 const k=porCentro.get(c.getX(i)+','+c.getY(i)),id=torres[k][0]
 assert.equal(d.getW(i),id?registro.get(id):k,'Cada predio debe ocultar todas sus torres')
 cima[k]=Math.max(cima[k],p.getY(i)-40)
 if(Math.abs(n.getY(i))<.5&&d.getZ(i)>=0){muros++;if(n.getX(i)*(p.getX(i)-c.getX(i))+n.getZ(i)*(p.getZ(i)-c.getY(i))>-1)afuera++}
 else if(d.getZ(i)<0&&Math.abs(n.getY(i))>.5)assert.ok(n.getY(i)>.99,'el techo mira hacia arriba')
}
assert.ok(afuera/muros>.93,'los muros miran hacia afuera: '+afuera/muros)
const alta=id=>cima[torres.findIndex(t=>t[0]===id)]
assert.ok(Math.abs(alta(2220365325)-198)<4,'Colpatria')
assert.ok(alta(2220111371)>185,'Atrio');assert.ok(alta(2220615188)>205,'Bacatá')
assert.ok(cima.every(h=>h>=98))
for(const [id,i] of registro){if(i>=torres.length){assert.equal(santuarios[i-torres.length].id,id);continue}assert.ok(relevados.has(id));assert.ok(i<torres.length)}
for(const id of inexistentes)assert.ok(!torres.some(t=>t[0]===id))
console.log({torres:torres.length,triangulos:g.index.count/3,masAlta:Math.max(...cima)})
