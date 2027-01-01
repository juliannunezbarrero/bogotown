// Ejecutar el minimapa de juego.js sin WebGL ni una sala pública.
import {ejesMini,nombresMini} from '../dist/cartografia.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'

const juego=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')
const {PI,cos,sin,abs}=Math
const p={x:500,z:-100,seat:null,a:0,aim:0}
let norte,arriba,pinturas=0,recortes=0,marcas=0,angulo=0
const textos=[],pila=[]
const nodos={
 '#norteMini':{setAttribute(k,v){assert.equal(k,'transform');norte=v}},
 '#mini span':{classList:{toggle(k,v){assert.equal(k,'arriba');arriba=v}}}
}
const map={
 canvas:{style:{}},save(){pila.push(angulo)},restore(){angulo=pila.pop()},
 translate(){},scale(){},rotate(a){angulo+=a},drawImage(){recortes++;textos.length=0},
 measureText(t){return {width:t.length*12}},strokeText(){},fillText(t){textos.push([t,angulo])}
}
const red={activo:false,mini(ctx,escala){
 assert.equal(ctx,map)
 assert.equal(escala,p.seat?2.09:3.5)
 if(red.activo)marcas++
}}
let patrullas=0
const puntoMini=()=>{patrullas++}
const ley={estrellas:0,mini(ctx,scale,punto){
 assert.equal(ctx,map)
 if(ley.estrellas)punto()
}}
const roads=JSON.parse(await readFile(new URL('../dist/vias.json',import.meta.url),'utf8'))
const ctx={ejesMini,nombresMini,pintarTroncal:()=>[],roads,navegacion:{marca:null},escalaMini:1,p,red,ley,puntoMini,map,PI,cos,sin,abs,$:s=>nodos[s],plano:{},base:{},planoNucleo:()=>({}),telefono:false,hypot:Math.hypot,cars:[],
 clamp:(x,a,b)=>Math.max(a,Math.min(x,b)),fondoMini:{setTransform(){}},
 ciudad:{revision:1,pintar(){pinturas++;return []}},tienda:{mini(){}},mision:{mini(){}},
 mecanica:{mini(){}},camello:{sucio:false,mini(){}},
 // Sin misión ni turno: el minimapa pinta también tiendas, talleres, ropa y casas.
 enEncargo:()=>false,vestuario:{mini(){}},hogar:{mini(){}},puertaDeTejo:{mini(){}},
 // Los íconos se dibujan aparte: source/prueba_iconosMapa.mjs.
 empezarIconos(){},iconosTorcidos:()=>false}
const fuente=juego.slice(juego.indexOf('const norteMini='),juego.indexOf('function cam(dt)'))
const [orientar,mini]=runInNewContext(fuente+'\n;[orientarMini,mini]',ctx)
const cerca=(a,b)=>assert.ok(abs(a-b)<1e-8,a+' ≠ '+b)
function mirar(a){
 orientar(a)
 const giro=Number(map.canvas.style.transform.match(/^rotate\((.*)rad\)$/)[1])
 // Un punto que está justo enfrente del jugador debe quedar arriba.
 cerca(sin(a+giro),0)
 cerca(-cos(a+giro),-1)
 const [x,z]=norte.slice(10,-1).split(' ').map(Number)
 cerca(x-220,-86*cos(giro)+166*sin(giro))
 cerca(z-220,-86*sin(giro)-166*cos(giro))
 if(z>360)assert.ok(arriba)
 if(z<80)assert.ok(!arriba)
 mini()
}
for(let i=-16;i<=16;i++)mirar(i*PI/8)
assert.equal(pinturas,1)
assert.equal(recortes,1)
red.activo=true
mirar(0);mirar(0)
assert.equal(marcas,2)
red.activo=false
mirar(0);mirar(0)
assert.equal(recortes,4,'al salir de la sala se limpian las marcas una sola vez')
ley.estrellas=1
mirar(0);mirar(0)
assert.equal(patrullas,2)
ley.estrellas=0
mirar(0);mirar(0)
assert.equal(recortes,7,'al retirar la última patrulla se limpia su marca una vez')
ctx.camello.sucio=true
ctx.camello.mini=()=>{ctx.camello.sucio=false}
mirar(0);mirar(0)
assert.equal(recortes,8,'el destino se borra una vez al terminar un trabajo')
p.seat={}
p.a=PI/2;p.aim=PI/4
assert.match(juego,/orientarMini\(p\.a\+p\.aim\)/)
mirar(p.a+p.aim)
assert.equal(pinturas,2,'cambia el zoom al subir al vehículo')
Object.assign(p,{x:0,z:-115,seat:null})
for(let i=0;i<4;i++){
 const a=(i+.5)*PI/2
 mirar(a)
 assert.ok(textos.some(([t])=>t==='Cra. 16'),'la vía local debe verse en los cuatro rumbos')
 for(const [t,b] of textos)assert.ok(cos(b-a)>0,'rótulo invertido '+t)
}
assert.equal(pinturas,3)
ctx.ciudad.pintar=()=>{pinturas++;return [
 ['Avenida Carrera 11',[[550,800],[550,1500]]],
 ['Calle 82',[[400,1100],[690,1100]]],
 ['Conector',[[500,1130],[640,1130]]]
]}
Object.assign(p,{x:558,z:1110})
for(const a of [0,Math.PI/2+.1,Math.PI,Math.PI*1.55]){
 mirar(a)
 assert.ok(textos.some(([t])=>t==='Cra. 11'))
 assert.ok(textos.some(([t])=>t==='Cl. 82'))
 assert.ok(textos.every(([t,b])=>t!=='Conector'&&cos(b-a)>0))
}
assert.equal(pinturas,4,'girar no reconstruye el fondo fuera de Chicó')
ctx.navegacion.marca={}
let indicaciones=0
ctx.navegacion.indicar=()=>indicaciones++
mirar(0);mirar(0)
assert.equal(indicaciones,1)
ctx.navegacion.marca=null
mirar(0)
assert.equal(pinturas,4)
assert.equal(pila.length,0)
console.log('Minimapa con rumbo, norte, rótulos, zoom, caché y salida de la sala')
