// node source/prueba_estadoFisico.mjs
// La grasa del personaje: sube al comer, baja sólo con lo que de verdad se recorre, frena la carrera y la recuperación
// únicamente con exceso, y se conserva entre partidas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const elem=()=>({addEventListener(){},style:{},clases:new Set(),classList:{remove(){},add(){},toggle(){}},appendChild(){},nodes:{},querySelector(k){return this.nodes[k]??=elem()}})
const guardado=new Map();let escrituras=0
Object.assign(globalThis,{localStorage:{getItem:k=>guardado.get(k)??null,setItem:(k,v)=>{escrituras++;guardado.set(k,v)}},
 document:{head:elem(),body:elem(),createElement:elem},requestAnimationFrame:f=>f()})
const {salud,estadoFisico}=await import('../dist/salud.js')
const CLAVE='bogotown.fisico',poner=g=>guardado.set(CLAVE,JSON.stringify({grasa:g})),cerca=(a,b,e=.01)=>assert.ok(Math.abs(a-b)<e,a+' ≠ '+b)
const nueva=p=>salud({hud:elem(),say(){},p})

// Empieza bien, y lo dañado o fuera de rango no rompe nada.
assert.equal(estadoFisico().grasa,20)
for(const [v,g] of [['{',20],['null',20],['{"grasa":"x"}',20],['{"grasa":-5}',0],['{"grasa":900}',100]]){guardado.set(CLAVE,v);assert.equal(estadoFisico().grasa,g,v)}

// La carrera baja poco a poco desde 20; la recuperación, desde 50. Las dos tienen fondo.
for(const [g,agilidad,ritmo,tope] of [[0,1,1,100],[20,1,1,100],[50,.8425,1,100],[60,.79,.88,94],[100,.58,.4,70]]){
 poner(g);const f=estadoFisico();cerca(f.agilidad,agilidad);cerca(f.ritmo,ritmo);cerca(f.tope,tope);assert.equal(f.pasado,g>50)
}

// Un kilómetro de cada cosa, a 60 cuadros. Quieto, en moto, en bici eléctrica o en carro no se gasta nada.
const DT=1/60
function recorrer(p,v,metros=1000){poner(60);const s=nueva(p);for(let m=0;m<metros;m+=v*DT)s.actualizar(DT);return 60-s.fisico.grasa}
cerca(recorrer({seat:null,velocidad:1.7},1.7),6,.02)
cerca(recorrer({seat:null,velocidad:5.25},5.25),10,.02)
cerca(recorrer({seat:{ride:true,tipo:'bike'},v:8},8),4,.02)
for(const p of [{seat:null,velocidad:0},{seat:{ride:true,tipo:'moto'},v:15},{seat:{ride:true,tipo:'ebike'},v:9},{seat:{},v:15},{seat:{avion:true},v:50}])assert.equal(recorrer(p,10),0)
// Con toda la grasa se corre a 3 m/s, y aun así cuenta como correr.
cerca(recorrer({seat:null,velocidad:5.25*.58},5.25*.58),10,.02)
// Guardar en cada cuadro trabaría el celular.
escrituras=0;recorrer({seat:null,velocidad:5.25},5.25);assert.ok(escrituras<=21,escrituras+' escrituras en un kilómetro')

// Comer: cabe con la vida llena sólo si engorda, y nunca pasa de 100.
{
 poner(20);const p={seat:null,velocidad:0},s=nueva(p),tinto={vida:10},empanada={vida:18,grasa:8}
 assert.equal(s.cabe(tinto),false);assert.equal(s.cabe(empanada),true)
 for(let i=0;i<20;i++)s.comer(empanada)
 assert.equal(s.fisico.grasa,100);assert.equal(s.vida,100);assert.equal(s.cabe(empanada),false)
 s.actualizar(DT);cerca(p.agilidad,.58);assert.equal(estadoFisico().grasa,100,'se conserva')
 // Sola, la vida llega hasta el tope; comiendo, hasta 100.
 s.dañar(80,'x',true);assert.equal(s.cabe(tinto),true)
 for(let t=0;t<90;t+=DT)s.actualizar(DT)
 cerca(s.vida,70);for(let i=0;i<3;i++)s.comer(tinto);cerca(s.vida,100)
 // Recuperarse no le quita vida a quien ya tiene más que el tope.
 for(let t=0;t<10;t+=DT)s.actualizar(DT)
 cerca(s.vida,100)
}

// La parrilla: E abre la carta con las cuatro cosas, se puede repetir, y se cierra al alejarse o al subirse a algo.
{
 const codigo=readFileSync(new URL('../dist/economia.js',import.meta.url),'utf8').replace(/^import .*$/gm,'')
 Object.assign(globalThis,{tr:s=>s,pesos:n=>'$'+n,doble:a=>a,glifo:a=>a,arsenal:{plata:15000,alCambiar(){}}})
 const {COMIDAS,parrilla}=await import('data:text/javascript;base64,'+Buffer.from(codigo).toString('base64'))
 const hijos=[],hud={appendChild:o=>hijos.push(o)},gente={abierto:null,abrir(d){this.abierto=d},soltar(d){if(this.abierto===d)this.abierto=null}}
 const p={x:0,z:0,seat:null},comido=[];let cabe=true
 const asador=parrilla({hud,gente,p,cabe:()=>cabe,comer:c=>{comido.push(c);arsenal.plata-=c.precio}}),caja=hijos[0]
 const apagados=()=>[...caja.innerHTML.matchAll(/data-op="(\w+)" disabled/g)].map(m=>m[1])
 const CARTA=['parrilla','arepaHuevo','empanada','hamburguesa']
 assert.equal(caja.hidden,true);asador.abrir({x:1,z:1});assert.equal(caja.hidden,false);assert.equal(asador.abierta,true)
 assert.deepEqual([...caja.innerHTML.matchAll(/data-op="(\w+)"/g)].map(m=>m[1]),CARTA);assert.deepEqual(apagados(),[])
 const comprar=k=>caja.querySelector(`[data-op=${k}]`).onclick()
 comprar('hamburguesa');comprar('empanada');assert.deepEqual(comido,[COMIDAS.hamburguesa,COMIDAS.empanada])
 assert.equal(arsenal.plata,500);assert.deepEqual(apagados(),CARTA,'sin plata no se puede')
 arsenal.plata=5000;asador.actualizar();assert.deepEqual(apagados(),['hamburguesa'])
 cabe=false;asador.actualizar();assert.deepEqual(apagados(),CARTA,'lleno');cabe=true
 gente.abierto.e();assert.equal(caja.hidden,true);assert.equal(gente.abierto,null)
 asador.abrir({x:1,z:1});p.x=9;asador.actualizar();assert.equal(asador.abierta,false);p.x=0
 asador.abrir({x:1,z:1});p.seat={};asador.actualizar();assert.equal(caja.hidden,true);assert.equal(gente.abierto,null)
 for(const [k,c] of Object.entries(COMIDAS))assert.ok(c.grasa===undefined||c.grasa>0&&c.grasa<=20,k)
 // Lo frito engorda; lo dulce, apenas.
 for(const k of ['hamburguesa','arepaHuevo','empanada','polloDorado'])assert.ok(COMIDAS[k].grasa>=10,k)
 for(const k of ['obleas','helados','chaza','donaDorado','crepeDorado'])assert.ok(COMIDAS[k].grasa<=3,k)
 for(const k of ['tinto','frutas','globos'])assert.equal(COMIDAS[k].grasa,undefined,k)
}

// El cuerpo: engorda sobre todo la barriga, no abre la malla y deja quietas las manos y los pies.
{
 globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:128,height:128})
 const {readFile}=await import('node:fs/promises')
 globalThis.fetch=async u=>new Response(await readFile(new URL(u)))
 const T=await import('../dist/three.module.min.js'),{protagonista}=await import('../dist/protagonista.js')
 const scene=new T.Scene(),q=protagonista(T,scene,{sinEquipo:true});q.engordar(1);await q.listo
 const m=scene.getObjectByProperty('isSkinnedMesh',true),{position:p,skinIndex:s,skinWeight:w}=m.geometry.attributes,d=m.geometry.morphAttributes.position[2],juntos=new Map()
 let barriga=0
 for(let i=0;i<p.count;i++){
  const x=d.getX(i),y=d.getY(i),z=d.getZ(i),l=Math.hypot(x,y,z)
  assert.ok(l<.21,'vértice '+i+' se mueve '+l)
  const fijo=[0,1,2,3].reduce((t,c)=>t+(/Hand|Foot/.test(m.skeleton.bones[s.getComponent(i,c)].name)?w.getComponent(i,c):0),0)
  if(fijo>.98)assert.ok(l<.002,'mano o pie '+l)
  if(p.getZ(i)>.1&&p.getY(i)>.9&&p.getY(i)<1.1)barriga=Math.max(barriga,z)
  // Los vértices repetidos en las costuras de la textura se mueven igual.
  const k=[p.getX(i),p.getY(i),p.getZ(i)].map(n=>n.toFixed(5)).join(),o=juntos.get(k)
  if(o)assert.ok(Math.hypot(x-o[0],y-o[1],z-o[2])<.012,'costura abierta');else juntos.set(k,[x,y,z])
 }
 assert.ok(barriga>.1,'barriga '+barriga)
 for(const g of [0,.4,1]){q.engordar(g);q.actualizar(DT,{x:0,y:0,z:0,a:0,velocidad:5});cerca(m.morphTargetInfluences[2],g)}
}

// La carrera del juego usa la agilidad, y la caminata la mitad.
assert.match(readFileSync(new URL('../dist/control.js',import.meta.url),'utf8'),/run\?5\.25\*agil:\.85\+\.85\*agil/)
console.log('grasa: comer, ejercicio, exceso, guardado y productos OK')
