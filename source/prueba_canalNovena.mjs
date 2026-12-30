// Canal del barrio San Antonio: cauce continuo, puentes que se pueden cruzar, agua que no, y casas y copas en su sitio.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const C=await import('../dist/canalNovena.js'),{dentro}=await import('../dist/almacenesMarcas.js')
assert.ok(C.TOTAL>1050&&C.TOTAL<1080)
let casas=0,agua=0;const mojado=[],predios=[],arboles=[]
for(const id of C.celdasCanal){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const l of [d[0].map(v=>v[3]),d[1].map(p=>p[3]),d[2].map(z=>z[1])])for(const r of l)for(const q of r){q[0]/=10;q[1]/=10}
 for(const t of d[3]){t[0]/=10;t[1]/=10}
 C.arboladoOnce(id,d);const n=d[2].length;C.arboladoOnce(id,d);assert.equal(d[2].length,n,'se aplicó dos veces')
 for(const z of d[2]){if(z[2]==='canal'){agua++;mojado.push(z[1])}else if(z[0]===3)assert.ok(z[1].some(p=>C.sobreEje(...p).d>8),'quedó el agua plana')}
 casas+=d[1].filter(p=>C.sustituye(p[0])).length;predios.push(...d[1]);arboles.push(...d[3])
}
assert.equal(casas,10);assert.ok(agua>60)
const enAgua=(x,z)=>mojado.some(q=>dentro(q,x,z))
// En cada puente se pasa de orilla a orilla; a tres metros, no.
for(const p of C.puentes){const {s}=C.sobreEje(...p),a=C.perfil(s),b=C.perfil(s+3);for(let w=-4;w<=4;w+=.5)assert.ok(!enAgua(a[0]+w*a[2],a[1]+w*a[3]),'puente mojado');assert.ok(enAgua(b[0],b[1]),'se cruza por el agua')}
for(let s=5;s<C.TOTAL-5;s+=5){const p=C.perfil(s);assert.ok(predios.every(e=>!dentro(e[3],p[0],p[1])),'edificio en el canal')}
for(const [x,z] of arboles)assert.ok(C.sobreEje(x,z).d>3.5,'árbol en el agua')
const choques=[];for(const id of C.celdasCanal)C.obstaculosFerroviarios(id,(...r)=>choques.push(r))
for(const r of choques)assert.ok(r.every(Number.isFinite)&&r[2]>0)
assert.ok(choques.length>25)
console.log('Canal de la Novena:',Math.round(C.TOTAL),'m,',C.puentes.length,'puentes,',casas,'casas,',choques.length,'choques')
