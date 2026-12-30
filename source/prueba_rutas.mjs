// La ruta del mapa: llega al destino, por calles, sin contravía y rápido.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {leerRed,buscar,calleDe,guia} from '../dist/rutas.js'
const g=leerRed(gunzipSync(readFileSync(new URL('../dist/ciudad/rutas.bin',import.meta.url))))
assert.ok(g.n>50000&&g.m>g.n)
const largo=r=>r.slice(1).reduce((s,b,i)=>s+Math.hypot(b[0]-r[i][0],b[1]-r[i][1]),0)
const ir=(o,d,op)=>{let r;const it=buscar(g,o,d,op);while(!(r=it.next()).done);return r.value}
// Desde Chicó, la Novena, Suba, Bosa y Usme hasta los demás.
const lugares=[[5,-140],[-2532,-10164],[-6330,-4726],[1758,8908],[-9000,7000],[-1500,14000]]
let peor=0
for(const a of lugares)for(const b of lugares)if(a!==b){
 const o={x:a[0],z:a[1]},d={x:b[0],z:b[1]},A=calleDe(g,o.x,o.z,0),B=calleDe(g,d.x,d.z),t=performance.now(),r=ir(o,d);peor=Math.max(peor,performance.now()-t)
 assert.ok(r?.length>1,a+' → '+b)
 assert.ok(Math.hypot(r[0][0]-A.x,r[0][1]-A.z)<1.5&&Math.hypot(r.at(-1)[0]-B.x,r.at(-1)[1]-B.z)<1.5)
 const recta=Math.hypot(a[0]-b[0],a[1]-b[1]);assert.ok(largo(r)<recta*1.9+800,'rodeo '+a+' → '+b+' '+largo(r)/recta)
 for(let i=1;i<r.length;i++)assert.ok(calleDe(g,(r[i][0]+r[i-1][0])/2,(r[i][1]+r[i-1][1])/2).d<1,'se sale de la calle')
}
// Cuánto va en contravía en trayectos cortos al azar: casi nada, y a pie da igual.
let s=7,contra=0,total=0;const azar=()=>(s=s*16807%2147483647)/2147483647
for(let k=0;k<60;k++){
 const i=Math.floor(azar()*g.n),o={x:g.x[i],z:g.z[i]},d={x:o.x+azar()*1600-800,z:o.z+azar()*1600-800};if(!calleDe(g,d.x,d.z))continue
 const r=ir(o,d),pie=ir(o,d,{carro:false});assert.ok(r&&pie);assert.ok(largo(pie)<=largo(r)+60)
 for(let j=1;j<r.length;j++){const u=r[j][0]-r[j-1][0],v=r[j][1]-r[j-1][1],l=Math.hypot(u,v),c=calleDe(g,(r[j][0]+r[j-1][0])/2,(r[j][1]+r[j-1][1])/2,Math.atan2(u,-v));total+=l;if(g.unico[c.e]&&(c.u*u+c.v*v)/l<-.5)contra+=l}
}
assert.ok(contra/total<.03,'contravía '+(100*contra/total).toFixed(1)+' %')
// En el juego: aparece, se gasta al avanzar, se rehace al desviarse y se borra al llegar.
const cola=[],api=guia({cargar:async()=>g,luego:f=>cola.push(f)}),p={x:5,z:-140,a:0,seat:{}},meta={x:600,z:900,color:'#abc'}
const paso=async()=>{api.actualizar(p,meta,.1);await null;await null;await null;while(cola.length)cola.shift()()}
for(let i=0;i<4;i++)await paso()
assert.ok(api.trazo);assert.equal(api.color,'#abc');await paso();const antes=api.metros
const [x,z]=api.trazo[Math.min(3,api.trazo.length-2)];p.x=x;p.z=z;await paso();assert.ok(api.metros<antes)
const v=api.version;p.x+=150;p.z-=150;for(let i=0;i<14;i++)await paso();assert.ok(api.version>v,'no se rehízo')
p.x=meta.x;p.z=meta.z;await paso();assert.equal(api.trazo,null)
api.actualizar({x:0,z:0,seat:{avion:true}},meta,.1);assert.equal(api.trazo,null)
console.log('Rutas: peor búsqueda',peor.toFixed(0),'ms repartidos; contravía',(100*contra/total).toFixed(1),'%')
