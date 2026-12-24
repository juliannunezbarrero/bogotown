// node source/prueba_desvio.mjs
// Un carro atascado planea dar reversa y salir por otra calle. La ruta de prueba se recorta detrás de donde está el carro: si queda
// con menos tramos que su índice, leía fuera de la lista y el error detenía el juego.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const f=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8')
const entre=(a,b)=>{const i=f.indexOf(a),j=f.indexOf(b,i);assert.ok(i>=0&&j>i,a);return f.slice(i,j)}
const {desvio,posicion,indiceTramo}=Function(`const {min,max,abs,hypot,atan2,sin,cos,ceil,floor}=Math
 const claveNodo=(x,z)=>x*1000+z|0,enCorredor=()=>true
 const despejado=(q,r,p,desde,hasta)=>{for(let d=desde;d<=hasta;d+=.8)posicion(r,d);return true}
 ${entre('function giroLegal(','function enVista(')}
 ${entre('function desvio(','function sobrepaso(')}
 return {desvio,posicion,indiceTramo}`)()
const nodo=(x,z)=>({x,z,salidas:[]})
function tramo(a,b){const l=Math.hypot(b.x-a.x,b.z-a.z),s={a,b,l,u:(b.x-a.x)/l,v:(b.z-a.z)/l,carril:1,pasoCarril:3,ancho:3,tipo:1,nombre:'',sentido:1,nivelRuta:0};a.salidas.push(s);return s}
// Una vía larga, un cruce y después muchos nodos juntos. La otra salida del cruce es un solo tramo largo.
const n=[nodo(0,0),nodo(100,0)];for(let k=1;k<=8;k++)n.push(nodo(100+k,0));n.push(nodo(300,0))
const via=n.slice(1).map((b,k)=>tramo(n[k],b)),otra=nodo(100,200);tramo(n[1],otra)
const r={pasos:[],l:0,d:103.4,i:0,siguiente:null,semilla:1,usados:new Set()}
for(const s of via){r.pasos.push({s,inicio:r.l});r.l+=s.l}
r.i=indiceTramo(r,r.d);assert.ok(r.i>=3)
const d=r.d-8.5,salida=desvio({},r,{},d)
assert.ok(salida,'debía salir por la otra calle')
assert.equal(salida.pasos.length,2)
// Al terminar la reversa la ruta nueva reemplaza a la del carro, con su índice.
Object.assign(r,salida);r.d=d
assert.equal(r.i,0);assert.ok(r.pasos[r.i].inicio<=r.d);assert.ok(posicion(r,r.d).slice(0,3).every(Number.isFinite))
console.log('Desvío en reversa: la ruta nueva trae su propio índice.')
