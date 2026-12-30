// Disparos: conductor dentro del carro, tiro en la cabeza, sangre y golpes en la chapa. Sin GPU.
//   node source/prueba_heridas.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {sangre} from '../dist/sangre.js'
import {herirConductor,inclinar,tocarConductor} from '../dist/conductorHerido.js'
const carro=()=>{
 const obj=new T.Group();obj.position.set(10,2,-5);obj.rotation.y=.4
 const persona=new T.Mesh(new T.BoxGeometry(.5,.9,.5).translate(-.4,1,-.1));persona.matrixAutoUpdate=false;obj.add(persona)
 return {obj,persona,x:10,z:-5,salud:100,marcha:9,huye:0}
}
const c=carro(),mundo=(x,y,z)=>{c.obj.updateMatrixWorld(true);return new T.Vector3(x,y,z).applyMatrix4(c.obj.matrixWorld)}
const tiro=(y,z=-.1)=>{const a=mundo(-6,y,z),b=mundo(6,y,z);return tocarConductor(T,c,a.x,a.y,a.z,b.x,b.y,b.z)}
assert.equal(tiro(1).cabeza,false);assert.equal(tiro(1.38).cabeza,true);assert.ok(tiro(1).t>.4&&tiro(1).t<.5)
assert.equal(tiro(1,1.5),null,'por el asiento de atrás no le da');assert.equal(tiro(1.8),null)
assert.equal(herirConductor(c,30,100),'peaton');assert.ok(c.huye>100&&c.marcha===9&&!c.tomado,'herido acelera')
assert.equal(herirConductor(c,30,101),'herida');assert.equal(herirConductor(c,1000,102),'bajaPeaton')
assert.ok(c.caido&&c.tomado&&c.marcha===0&&!c.huye);assert.equal(herirConductor(c,30,103),undefined);assert.equal(tiro(1),null)
assert.ok(inclinar(T,c,true)&&!inclinar(T,c,true)&&!c.persona.matrix.equals(new T.Matrix4()));inclinar(T,c,false);assert.ok(c.persona.matrix.equals(new T.Matrix4()))
// En la cabeza muere aunque el arma sea la más floja.
assert.match(await readFile(new URL('../dist/accion.js',import.meta.url),'utf8'),/arma&&objetivo\.cabeza\?CABEZA:/)
const scene=new T.Scene(),s=sangre(T,scene),[aire,suelo]=scene.children
const q={g:new T.Group(),salud:100},p={x:0,z:0,movilidad:{peatones:[q],ligeros:[]}}
s.actualizar(.1,p);assert.ok(!aire.visible&&!suelo.visible,'sin heridos no se dibuja')
s.brote(0,1.2,0,1,0);s.actualizar(.02,p);assert.ok(aire.visible&&aire.count===10)
q.salud=60;for(let i=0;i<200;i++){q.g.position.x+=.2;s.actualizar(1/30,p)}
assert.ok(!aire.visible&&suelo.count>8&&suelo.count<=18,'rastro: '+suelo.count)
const antes=suelo.count;q.salud=0;q.reaccion={caida:true,t:1};for(let i=0;i<30;i++)s.actualizar(1/30,p);assert.equal(suelo.count,antes+1,'un solo charco')
for(let i=0;i<200;i++)s.mancha(i%9,0,0,.05);assert.ok(suelo.count<=48);p.x=500;s.actualizar(.1,p);assert.ok(!suelo.visible)
console.log('Heridas: conductor, tiro en la cabeza, rastro y charco')
