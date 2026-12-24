// node source/prueba_caras_empalmadas.mjs
// Dos caras de distinto color en el mismo plano titilan a cualquier distancia.
// Comprueba en sectores reales que ninguna pareja quede empalmada al dibujar.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const fuente=readFileSync(new URL('../dist/edificiosFoto.js',import.meta.url),'utf8')
const i=fuente.indexOf('export function* separarCaras('),j=fuente.indexOf('\n}\n',i)+3
assert.ok(i>0&&j>i)
const {separarCaras}=await import('data:text/javascript,'+encodeURIComponent(fuente.slice(i,j)))
assert.ok(fuente.includes('yield* separarCaras(')&&fuente.includes('s*(capas[i]+'),'El dibujo usa la separación')
const resolver=g=>{let r;do r=g.next();while(!r.done);return r.value}
function empalmes(p,capas){
 const {caras,columnas}=p,n=columnas?columnas[0].length:caras.length,v=columnas?(i,j)=>columnas[j][i]:(i,j)=>caras[i][j],planos=new Map();let t=0
 for(let i=0;i<n;i++){
  const k=v(i,0);if(k>=6)continue
  const s=k&1?1:-1,e=v(i,7)+s*(capas?.[i]??0),q=[Math.min(v(i,3),v(i,4)),Math.max(v(i,3),v(i,4)),Math.min(v(i,5),v(i,6)),Math.max(v(i,5),v(i,6)),v(i,1),v(i,2)],c=k+6*e
  for(const p of planos.get(c)??[])if((p[4]!==q[4]||p[5]!==q[5])&&Math.min(p[1],q[1])-Math.max(p[0],q[0])>2&&Math.min(p[3],q[3])-Math.max(p[2],q[2])>2)t++
  planos.has(c)?planos.get(c).push(q):planos.set(c,[q])
 }
 return t
}
const dir=new URL('../dist/edificios/',import.meta.url),bins=readdirSync(dir).filter(f=>f.endsWith('.bin'))
let antes=0,ahora=0,edificios=0,visto=false,ms=0,peor=0
for(const f of bins.filter((f,k)=>k%9===0||f==='0_1.bin'||f==='0_3.bin')){
 const d=JSON.parse(gunzipSync(readFileSync(new URL(f,dir))));const E=d.edificios||d.fachadas
 for(const [id,p] of Object.entries(E)){
  edificios++;antes+=empalmes(p)
  const t=performance.now(),capas=resolver(separarCaras(p)),dt=performance.now()-t;ms+=dt;peor=Math.max(peor,dt)
  assert.ok(capas.every(c=>c<=9));assert.equal(p.capas,capas);ahora+=empalmes(p,capas)
  if(id==='2115721512')visto=true
 }
}
assert.ok(antes>1000);assert.ok(ahora<antes*.002,`Quedan ${ahora} de ${antes}`)
console.log(`Caras empalmadas en ${edificios} edificios: ${antes} antes, ${ahora} ahora; ${(ms/edificios).toFixed(2)} ms por edificio, peor ${peor.toFixed(0)} ms por turnos${visto?'; incluye el 2115721512':''}`)
