// Mismos obstáculos y calzadas con el filtro de proximidad y la búsqueda completa.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {carriles} from '../dist/carriles.js'

const dist=new URL('../dist/',import.meta.url)
const fuente=(await readFile(new URL('espacio.js',dist),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export \{.*\}$/gm,'').replace(/^export /gm,'')
const cars=[],traffic=[],nada=()=>{}
const deps={carriles,cars,traffic,walls:[],obstacles:[],murosSector:nada,
 obstaculosEje93:nada,obstaculosMetro:nada,obstaculosObras:nada,obstaculosParque:nada}
const {bloqueo,registrar,retirar,calleCercana,fueraCalzada,buscarCalle}=new Function(...Object.keys(deps),
 fuente+'\nreturn {bloqueo,registrar,retirar,calleCercana,fueraCalzada,buscarCalle}')(...Object.values(deps))
let semilla=21249
function azar(){semilla=(1664525*semilla+1013904223)>>>0;return semilla/4294967296}
for(let i=0;i<170;i++){
 const q={x:280+205*azar(),z:775+125*azar(),a:azar()*6.28,nivel:i%8===0?3:0}
 if(i%9===0)q.contorno={centro:-3.2,ancho:1.3,largo:6.8}
 ;(i%3===0?cars:traffic).push(q)
}
for(let i=0;i<=2;i++)for(let j=2;j<=4;j++){
 const id=i+'_'+j
 const vias=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+id+'.bin',dist))))[0]
 for(const via of vias)for(const p of via[3]){p[0]/=10;p[1]/=10}
 registrar(id,[vias,[],[],[]])
}
const cache={listas:[[]],x:Infinity,z:Infinity}
const pilotos={listas:[[]],autos:[],cotas:new Float64Array(0)}
let libres=0,bloqueados=0
for(let t=0;t<300;t++){
 for(const q of traffic){q.x+=.1*Math.sin(q.a);q.z-=.1*Math.cos(q.a)}
 pilotos.x=cache.x=Infinity;pilotos.preparada=false
 if(t===240)retirar('2_4')
 const X=280+azar()*205,Z=775+azar()*125
 for(let j=0;j<100;j++){
  const x=X+j*.08,z=Z+azar()*4,r=[.13,.14,.24,.30,.41,.43][j%6]
  const hit=bloqueo(x,z,r)
  if(hit===1)bloqueados++
  else if(!hit)libres++
  assert.equal(bloqueo(x,z,r,null,true,0,false,cache),hit)
  assert.equal(bloqueo(x,z,r,null,true,0,false,pilotos),hit)
  assert.equal(buscarCalle(x,z,true),calleCercana(x,z)[0]<=-.74)
  for(const m of [.18,.25])assert.equal(fueraCalzada(x,z,m),calleCercana(x,z)[0]>m)
 }
}
assert.ok(libres&&bloqueados)
// Pasadas consecutivas de vida(): el mismo peatón se queda quieto y cambia
// la flota. El filtro debe considerar el auto que llega y su nivel en cada paso.
const peatones={listas:[[]],autos:[],cotas:new Float64Array(0)}
const furgon={x:0,z:0,a:0,contorno:{ancho:1.3,largo:6.8,centro:-3.2}}
traffic.push(furgon)
for(const [x,nivel,hit] of [[0,0,0],[320,0,1],[320,3,0],[0,3,0]]){
 furgon.x=x;furgon.z=710
 peatones.x=Infinity;peatones.preparada=false
 assert.equal(bloqueo(320,701,.275,null,true,nivel,false,peatones),hit)
}
traffic.pop()
// Borde de sector y margen exacto. La vía pertenece a la celda vecina.
registrar('4_4',[[[374,0,'Borde',[[893,875],[893,950]]]],[],[],[]])
for(const dx of [-1e-7,0,1e-7]){
 const x=896+dx
 assert.equal(buscarCalle(x,902,true),calleCercana(x,902)[0]<=-.74)
}
assert.equal(buscarCalle(896,902,true),true)
retirar('4_4')
assert.equal(buscarCalle(896,902,true),false)
// El tablero de Salidas sólo se puede usar desde la cota alta.
registrar('-38_10',[[[400,0,'Salidas',[[-9740,2450],[-9740,2520]],1,0,1]],[],[],[]])
assert.equal(buscarCalle(-9740,2480,true,0),false)
assert.equal(buscarCalle(-9740,2480,true,4),true)
console.log({libres,bloqueados,huellas:30000,calzadas:60000})
