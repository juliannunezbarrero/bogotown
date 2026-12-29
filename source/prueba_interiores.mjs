// node source/prueba_interiores.mjs
// Interiores vistos desde el puesto: la pantalla del articulado sigue el recorrido de verdad sin tocar la flota, los
// buses urbanos anuncian el paradero de su costado, cada modelo de carro da medidas sensatas, y al soltarlos no queda nada
// en la escena.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './autos/ver_cabina.mjs'
const {T}=await preparar(),D='../dist/'
const [{cabinaTM,rutaTM},{cabinaSITP,proximoParadero,rutaSITP},{cabinaCarro,medidasDe},{recorridosTM},{corredor,enlazar,posar},{prepararAutos,datosAuto}]=
 await Promise.all(['cabinaTM','cabinaSITP','cabinaCarro','recorridosTM','marchaTM','autosReales'].map(m=>import(D+m+'.js')))
// Articulado: ruta, destino y parada a lo largo de todos los recorridos.
const red=enlazar(recorridosTM.map(corredor)),o={};let muestras=0
for(const r of red){
 const q={tm:true,tomado:true,r,d:0,indice:0}
 for(let d=0;d<r.paradas.at(-1).d+10;d+=25){
  posar(r,d,o);const h=rutaTM(q,o.x,o.z)
  if(r.paradas.some(s=>Math.abs(d-s.d-12)<8))continue
  assert.deepEqual([h.codigo,h.destino,h.parada],[r.ruta,r.destino,r.paradas.find(s=>s.d+12>=d).nombre],`${r.nombre} a ${d} m`);muestras++
 }
 assert.deepEqual([q.d,q.indice,q.r===r],[0,0,true],'la cabina no mueve la flota')
}
assert.ok(muestras>5000)
{const r=red[0],q={tm:true,r,d:0,indice:0};posar(r,0,o);const antes=rutaTM(q,o.x,o.z).parada;assert.equal(rutaTM(q,o.x+900,o.z+900).parada,antes,'fuera de la troncal conserva la parada')}
// Urbanos: calle hacia el norte (−z) con un paradero a cada lado. Cuenta el del costado derecho.
const via=(n,...p)=>[0,0,n,p],celda=[[via('Avenida Carrera 15',[0,200],[0,-400]),via('Calle 93',[-100,-150],[100,-150]),via('Calle 90',[-100,50],[100,50])],,,,,[[2,8,-140],[2,-8,-40]]]
assert.deepEqual(proximoParadero([celda],2,100,0),{via:'Carrera 15',cruce:'Calle 93',falta:240})
assert.equal(proximoParadero([celda],-2,-100,Math.PI).cruce,'Calle 90')
assert.equal(proximoParadero([celda],2,-200,0),null)
const bus={bus:{ruta:'C19',destino:'Unicentro',puerta:0},real:'padron'}
assert.equal(rutaSITP(bus,{x:2,z:100,a:0,v:5},[celda]).parada,'Calle 93')
assert.equal(rutaSITP(bus,{x:900,z:900,a:0,v:5},[celda]).parada,'Unicentro')
// Carros: medidas de los modelos del catálogo.
const pedir=globalThis.fetch;globalThis.fetch=async(u,q)=>/^(autos|armas)\//.test(u)?new Response(await readFile(new URL('../dist/'+String(u).split('?')[0],import.meta.url))):pedir(u,q)
await prepararAutos()
const fichas=JSON.parse(await readFile(new URL('../dist/autos/indice.json',import.meta.url))),carros=Object.keys(fichas).filter(k=>!fichas[k].bus&&fichas[k].ruedas!==2&&k!=='ambulancia')
assert.ok(carros.length>25)
for(const real of [...carros,undefined]){
 assert.ok(!real||datosAuto(real),real+' sin ficha')
 const m=medidasDe({real,sport:!real})
 assert.ok(m.ojo.every(Number.isFinite)&&m.ojo[1]>=1.34&&m.ojo[1]<=1.9&&m.medio>=.62&&m.medio<=.92&&m.frente<-.5&&m.fondo>.2,`${real}: ${JSON.stringify(m)}`)
}
// Se arman, se quedan en pocas llamadas de dibujo y se van enteros.
const lienzo=()=>{const g=new Proxy({},{get:(t,k)=>k==='canvas'?{width:512}:t[k]??(()=>{}),set:(t,k,v)=>(t[k]=v,true)});return {width:0,height:0,getContext:()=>g}}
globalThis.document={createElement:lienzo}
const scene=new T.Scene(),camara=new T.PerspectiveCamera(),obj=new T.Object3D(),p={x:0,z:0,a:0,v:3,steer:.2},avisos=console.warn;console.warn=()=>{}
const casos=[[cabinaTM,[{tm:true,r:red[0],d:0,indice:0}]],[cabinaSITP,['padron','buseta','padrongnv','dual'].map(real=>({real,obj,bus:{ruta:'C19',destino:'Unicentro',puerta:0,servicio:real==='dual'?'dual':'zonal'}}))],[cabinaCarro,[...carros.map(real=>({real,obj})),{sport:true,obj}]]]
for(const [crear,autos] of casos){
 const c=crear({T,scene,mats:{},persona:()=>'hombre20'})
 for(const q of autos){
  c.actualizar(q,p,camara,()=>[celda]);let llamadas=0;scene.traverse(m=>{if(m.isMesh)llamadas++})
  assert.equal(scene.children.length,1);assert.ok(llamadas>5&&llamadas<32,`${crear.name} ${q.real}: ${llamadas} llamadas`)
 }
 c.actualizar(null);assert.equal(scene.children.length,0,crear.name+' deja restos')
}
await new Promise(r=>setTimeout(r,300));assert.equal(scene.children.length,0);console.warn=avisos
console.log('Interiores: bien ·',muestras,'puntos de troncal ·',carros.length+1,'carros')
process.exit(0)
