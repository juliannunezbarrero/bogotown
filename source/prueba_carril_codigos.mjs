// node source/prueba_carril_codigos.mjs
// La red de TransMilenio se guarda en códigos: los tramos se arman al pedirlos, siguen unidos en cada junta y el módulo pesa poco.
import assert from 'node:assert/strict'
import {setFlagsFromString} from 'node:v8'
import {runInNewContext} from 'node:vm'
setFlagsFromString('--expose-gc')
const gc=runInNewContext('gc'),peso=()=>{for(let i=0;i<3;i++)gc();const u=process.memoryUsage();return (u.heapUsed+u.arrayBuffers)/1048576}
// Primero lo que importa carrilTM.js, para pesar sólo lo suyo.
for(const m of ['planificador','medianaNorte','redTM','recortes','operacionTM','recorridosTM','estructurasTM','crucesZonas','avenidaJimenezDatos','relieve','desniveles'])await import('../dist/'+m+'.js')
const antes=peso(),{losasTM,enCarrilTM,realceTM}=await import('../dist/carrilTM.js'),mide=peso()-antes
assert.ok(mide<20,'la red de TransMilenio ocupa '+mide.toFixed(1)+' MiB')
const l=losasTM();assert.ok(l.length>50000)
let juntas=0,bloques=0
for(let i=0;i<l.length;i++){
 const e=l[i],n=l[i+1]
 assert.ok([...e.p,...e.q,...e.normalA,...e.normalB,e.ancho,e.s,e.f,e.escala].every(Number.isFinite)&&e.f>e.s)
 if(n&&n.s===e.f&&n.p[0]===e.q[0]&&n.p[1]===e.q[1])juntas++
 if(e.bloques)bloques++
}
assert.ok(juntas>l.length*.7,'las juntas no coinciden');assert.ok(bloques>1000,'faltan los segregadores de la Autonorte')
const medio=l.filter(e=>!e.faldon).slice(0,20000).filter(e=>!enCarrilTM((e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2))
assert.equal(medio.length,0,'un tramo quedó fuera de su propio carril')
assert.ok(l.some(e=>e.bloques&&realceTM(e.p[0]+(e.ancho-.05)*e.normalA[0],e.p[1]+(e.ancho-.05)*e.normalA[1])>0))
assert.deepEqual(losasTM()[1234],l[1234],'dos pedidos dan lo mismo')
console.log(l.length,'tramos;',mide.toFixed(1),'MiB en Node')
process.exit(0)
