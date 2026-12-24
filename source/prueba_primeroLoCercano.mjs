// node source/prueba_primeroLoCercano.mjs
// Lo que se baja para entrar al juego va de cerca a lejos, y lo de lejos no empieza hasta quitar la pantalla de carga.
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const dist=new URL('../dist/',import.meta.url),leer=f=>readFileSync(new URL(f,dist),'utf8')
const espera=()=>new Promise(r=>setTimeout(r,0))
// Edificios de foto: la cola se ordena por la distancia de ahora, no por el turno en que se pidió.
{
 const fuente=leer('edificiosFoto.js'),codigo=fuente.slice(fuente.indexOf('const cola=[]'),fuente.indexOf('// Copiar un sector')).replaceAll('export ','')
 const orden=[],sueltos=[]
 const preparar=Function('traer','celdasFoto','cargados','pedidos',codigo+'\nreturn prepararFotos')(id=>{orden.push(id);return new Promise(r=>sueltos.push(r))},{has:()=>true},new Map(),new Map())
 const lejos={a:900,b:800,c:700,d:40,e:300,f:120};for(const id in lejos)preparar(id,()=>lejos[id])
 lejos.c=10
 for(let i=0;i<9;i++){sueltos.splice(0).forEach(r=>r(true));await espera()}
 assert.equal(orden.join(''),'abcdfe')
}
// Carros: manda la lista del más urgente al menos. Con la pantalla de carga puesta bajan cuatro a la vez.
{
 const fuente=leer('autosReales.js'),codigo=fuente.slice(fuente.indexOf('const cola=[],avisos'),fuente.indexOf('// Para una escena fija')).replaceAll('export ','')
 const orden=[],sueltos=[],indice=Object.fromEntries([...'abcdefgh'].map(k=>[k,{cerca:{}}]))
 const m=Function('leer','indice','comprobar','geometria','conInterior','agregarInterior','cercanos','reintentos',codigo+'\nreturn {autoListo,ordenarAutos,apurarAutos}')(
  f=>{orden.push(f[6]);return new Promise(r=>sueltos.push(r))},indice,()=>{},()=>{},()=>false,()=>{},new Map(),new Map())
 for(const k of 'abcdefgh')m.autoListo(k)
 assert.equal(orden.join(''),'ab')
 m.ordenarAutos([...'hgc'].map(real=>({real})));m.apurarAutos(true)
 assert.equal(orden.join(''),'abhg')
 for(let i=0;i<9;i++){sueltos.splice(0).forEach(r=>r(new ArrayBuffer(8)));await espera()}
 assert.equal(orden.join(''),'abhgcdef')
}
// Cuadras: con el alcance de entrada no se pide ninguna más lejana, aunque quede al frente; al soltarlo, sí.
{
 const fuente=leer('ciudad.js'),pedidas=[]
 const crear=Function('performance','construir','registrar','anotar',`
  const {min,max,hypot,floor,abs}=Math,mobile=false,R={cargar:1500,medio:1500,fino:400,armado:1}
  const sectorUrbano=()=>true,sectoresNorte=new Set(),T={Group:class{userData={}}},requestIdleCallback=undefined
  const scene={userData:{},add(){}},renderer={shadowMap:{}},liberar=()=>{},retirar=()=>{}
  ${fuente.slice(fuente.indexOf('const radio=mobile?')).replace('export function sectores','function sectores').replace(' function pedir(t){',' function pedir(t){anotar(t);cache.set(t.id,[]);return;')}
  return sectores()`)
 let reloj=0;const c=crear({now:()=>reloj},function*(){yield},()=>{},t=>pedidas.push(t.d)),p={x:40,z:-60,a:0,v:0,seat:null,aim:0}
 const andar=n=>{for(let k=0;k<n;k++){reloj+=16;c.actualizar(p.x,p.z,false,4,p)}}
 c.alcanceInicial=530;andar(400)
 assert.ok(pedidas.length>8&&pedidas.every(d=>d<=530),'sólo lo cercano')
 const antes=pedidas.length;c.alcanceInicial=Infinity;andar(1200)
 assert.ok(pedidas.length>antes&&pedidas.some(d=>d>1000),'al entrar llega el resto')
}
// La página anuncia de una vez todos los módulos que hacen falta para arrancar, y ninguno que no exista.
{
 const m=[...leer('index.html').matchAll(/rel="modulepreload" (?:data-auto )?href="\.\/([\w.-]+\.js)/g)].map(q=>q[1])
 assert.equal(new Set(m).size,m.length,'sin repetidos')
 assert.ok(m.length>250&&m.every(f=>existsSync(new URL(f,dist))))
}
console.log('Entrada al juego: edificios, carros y cuadras de cerca a lejos.')
