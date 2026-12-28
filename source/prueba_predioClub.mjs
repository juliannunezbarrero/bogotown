// Club de la Policía y Colegio de La Salle: datos por celda, geometría en los tres niveles, cupos
// libres y guion idempotente.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {spawnSync} from 'node:child_process'
import * as T from '../dist/three.module.min.js'
import {altura} from '../dist/relieve.js'
import {celdasPredioClub,dibujar,prepararCelda,plazasPredio} from '../dist/predioClub.js'
import {leerCelda} from './parques/comun.mjs'
import {fileURLToPath} from 'node:url'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
const lista=(await readFile(new URL('../dist/sedes.js',import.meta.url),'utf8')).match(/enCeldas\('([^']*)'\),\(\)=>import\('\.\/predioClub\.js'\)/)[1]
assert.deepEqual(lista.split(' ').sort(),[...celdasPredioClub].sort(),'Celdas registradas en sedes.js')
const materiales=new Set(['paving','pavers','road','solid','grass','estanque']),total=[0,0,0],predios=[]
let turno=0
for(const id of celdasPredioClub){
 const [i,j]=id.split('_').map(Number)
 await prepararCelda(id)
 for(const e of leerCelda(id)[1])predios.push([id+':'+e[0],e[3].map(([x,z])=>[x/10,z/10])])
 for(const n of [0,1,2]){
  let caras=0,antes=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&Math.abs(p[0]-i*256)<300&&Math.abs(p[2]-j*256+115)<300&&p[1]>-8&&p[1]<14,id+' punto '+p)
  const b={face(m,p,c,uv){caras++;assert.ok(materiales.has(m),m);p.forEach(punto);if(uv)assert.equal(uv.length,p.length*2)
    if(m!=='solid'){const [A,B,C]=p;assert.ok((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>=-1e-6,id+' cara boca abajo '+m)}},
   rod(m,c,a,q){caras+=8;punto(a);punto(q)},box(m,c,x,y,z){caras+=5;punto([x,y,z])}}
  for(const _ of dibujar(b,{id,i,j},n,null,altura,T,{estanque:{}})){turno=Math.max(turno,caras-antes);antes=caras}
  total[n]+=caras
 }
}
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
// La huella catastral del Club es más ancha que su edificio y pisa parte del parqueadero:
// parqueados.js descarta esos cupos con bloqueo(). Aquí sólo se vigila que sean pocos.
const tapados=plazasPredio.filter(([x,z])=>predios.some(([,r])=>dentro(r,x,z))).length
assert.ok(tapados<plazasPredio.length*.12,'Cupos sobre edificios: '+tapados)
assert.ok(total[0]<total[1]&&total[1]<total[2])
const r=spawnSync(process.execPath,[fileURLToPath(new URL('./predios/club.mjs',import.meta.url)),'--revisar'],{encoding:'utf8'})
assert.match(r.stdout,/celdas que cambian 0 \| módulo igual/,'El guion no es idempotente')
console.log({celdas:celdasPredioClub.length,caras:total,mayorTurno:turno,cupos:plazasPredio.length,tapados})
