// node source/prueba_franjaSeparador.mjs
// Nadie pasea por el separador de una autopista, y los andenes de siempre siguen con gente.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {separadores} from '../dist/franjaSeparador.js'

// Autopista de dos calzadas en x=±10 con separador de 3 m; andenes con el bordillo en x=±20.
const linea=(x,z,X,Z)=>[[x,z],[X,Z]]
const autopista=[[518,3,'Autopista',linea(-10,0,-10,-200)],[518,3,'Autopista',linea(10,0,10,-200)]]
const bordes=[linea(-1.5,0,-1.5,-200),linea(1.5,-200,1.5,0),linea(-20,-200,-20,0),linea(20,0,20,-200)]
// La franja por donde se camina queda hacia (-v,u): con v=-1, hacia +x.
const f=separadores(autopista,bordes)
assert.ok(f(-1.5,-100,0,-1),'separador angosto')
assert.ok(f(1.5,-100,0,1),'separador, por el otro bordillo')
assert.ok(!f(20,-100,0,-1),'andén abierto hacia las casas')
const calle=autopista.map(([w,,n,l])=>[w,1,n,l])
assert.ok(!separadores(calle,bordes)(-1.5,-100,0,-1),'en una calle el paseo central se conserva')

async function medir(id){
 const d=JSON.parse(gunzipSync(await readFile(new URL(`../dist/ciudad/${id}.bin`,import.meta.url))))
 for(const r of [...d[4],...d[0].map(v=>v[3])])for(const p of r){p[0]/=10;p[1]/=10}
 const inicio=performance.now(),g=separadores(d[0],d[4]);let n=0,fuera=0
 for(const r of d[4])for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1],[X,Z]=r[i],L=Math.hypot(X-x,Z-z)
  if(L<14)continue
  const k=Math.ceil(L/31),u=(X-x)/L,v=(Z-z)/L
  for(let h=0;h<k;h++){const s=(h+.5)*L/k;n++;if(g(x+s*u,z+s*v,u,v))fuera++}
 }
 return {id,tramos:n,separador:fuera,ms:+(performance.now()-inicio).toFixed(2)}
}
const avenida=await medir('urbana/-18_3'),barrio=await medir('0_0')
console.log(avenida,barrio)
// Fuera de la Autopista Norte, que ya filtra medianaNorte.js.
assert.ok(avenida.separador>25&&avenida.separador<avenida.tramos*.4,'separadores de avenida')
assert.equal(barrio.separador,0,'En el barrio no cambia nada')
