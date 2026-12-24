// node source/prueba_choqueAereo.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {choqueAereo,mapaAlturas} from '../dist/choqueAereo.js'
import {crear,avanzar} from '../dist/avioneta.js'
assert.equal(typeof crear,'function');assert.equal(typeof avanzar,'function')
const caja=(x,z,w,h,l)=>new T.Mesh(new T.BoxGeometry(w,h,l).translate(x,h/2,z),new T.MeshBasicMaterial())
const g=new T.Group();g.add(caja(0,0,20,60,20),caja(60,0,30,3,30))
// Una torre que se angosta: a media altura el choque depende de la forma y no de la caja.
g.add(new T.Mesh(new T.CylinderGeometry(2,20,100,4,1).rotateY(Math.PI/4).translate(-80,50,0),new T.MeshBasicMaterial()))
const hoja=new T.MeshBasicMaterial();g.add(new T.Mesh(new T.BoxGeometry(12,20,12).translate(0,10,80),hoja))
const choca=choqueAereo({ciudad:{activos:new Map([['0_0',{g}]])},altura:()=>0,mats:{follaje:hoja}})
const en=(x,z,y,a=0,alabeo=0)=>choca({x,z,y,a,alabeo,cabeceo:0,u:40})
for(let k=0;k<50;k++)en(0,0,70)
assert.ok(en(0,0,40),'dentro del edificio');assert.ok(!en(0,0,63),'por encima del techo')
assert.ok(!en(0,20,40),'a 10 m de la fachada, de frente');assert.ok(en(0,12,40),'la nariz ya toca')
assert.ok(en(14,0,40),'la punta del ala toca');assert.ok(!en(14,0,40,0,1.4),'con el ala vertical pasa')
assert.ok(!en(60,0,1),'un muro de 3 m no es edificio');assert.ok(!en(0,80,8),'las copas no matan')
assert.ok(en(-80,0,60));assert.ok(!en(-64,0,85),'arriba la torre es angosta');assert.ok(en(-68,0,15),'abajo es ancha')
assert.ok(!en(600,600,10),'sin cuadra cargada')
// Costo de una cuadra de 130 mil triángulos.
const grande=new T.Mesh(new T.PlaneGeometry(250,250,255,255).rotateX(-Math.PI/2));let peor=0,total=0
for(const p=mapaAlturas([grande],-144,-259);;){const t=performance.now(),r=p.next();const d=performance.now()-t;total+=d;if(r.done)break;peor=Math.max(peor,d)}
console.log('mapa de 130 mil triángulos',total.toFixed(1),'ms en turnos de',peor.toFixed(2),'ms como mucho')
// Un hangar de la cuadra vecina que se asoma a la del avión: se choca aunque nunca se entre a la suya.
{const h=new T.Group();h.add(caja(0,15,30,8,20));const lado=choqueAereo({ciudad:{activos:new Map([['0_0',{g:new T.Group()}],['0_1',{g:h}]])},altura:()=>0,mats:{}})
 let toca=false;for(let x=-60;x<0&&!toca;x+=.25)toca=lado({x,z:8,y:0,a:Math.PI/2,alabeo:0,cabeceo:0,u:15})
 assert.ok(toca,'el hangar vecino también frena')}
// Los cables no son un muro hasta el piso.
{const hilo=new T.MeshBasicMaterial(),h=new T.Group();h.add(new T.Mesh(new T.BoxGeometry(40,.1,.1).translate(0,8,0),hilo))
 const libre=choqueAereo({ciudad:{activos:new Map([['0_0',{g:h}]])},altura:()=>0,mats:{hilo}});for(let k=0;k<9;k++)assert.ok(!libre({x:0,z:2,y:0,a:0,alabeo:0,cabeceo:0,u:5}),'se pasa por debajo de un cable')}
console.log('Correcto')
