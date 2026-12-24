// node source/prueba_laderas.mjs
// Lo que source/vacios/arbolar.mjs dejó en las celdas: nunca pasa del tope de árboles, planta sólo en
// suelo pintado de pasto y nada cae sobre calzadas, andenes, edificios, canchas ni agua.
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {leerCelda} from './parques/comun.mjs'
import {coberturaEn,coberturaSuelo} from '../dist/sueloPintado.js'
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])s=!s;return s}
const aLinea=(r,x,z)=>{let m=Infinity;for(let k=1;k<r.length;k++){const [a,b]=r[k-1],[c,d]=r[k],u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-t*u,z-b-t*v))}return m}
let celdas=0,arboles=0,maximo=0
for(const carpeta of ['ciudad/urbana','ciudad','ciudad/norte'])for(const f of readdirSync(new URL('../dist/'+carpeta,import.meta.url))){
 const m=/^(-?\d+)_(-?\d+)\.bin$/.exec(f);if(!m)continue
 const id=m[1]+'_'+m[2]
 if(!coberturaSuelo(+m[1],+m[2]))continue // fuera del suelo pintado no planta: ver versión de caché en ciudad.js
 const d=leerCelda(id),mios=d[3].filter(a=>a[5]==='ladera')
 if(!mios.length)continue
 celdas++;arboles+=mios.length;maximo=Math.max(maximo,d[3].length)
 assert.ok(d[3].length<=258,id+': '+d[3].length+' árboles')
 for(const [x,z,h,t,perfil] of mios){
  const donde=id+' '+x/10+','+z/10
  assert.ok(h>2&&h<=28&&t>=3&&t<=8&&perfil>=1&&perfil<=23,donde)
  assert.equal(coberturaEn(x/10,z/10),1,donde+' fuera del pasto pintado')
  for(const e of d[1])if(Array.isArray(e[3]))assert.ok(!dentro(e[3],x,z),donde+' dentro del edificio '+e[0])
  for(const [k,r] of d[2])if(k>=3&&k<=5)assert.ok(!dentro(r,x,z),donde+' en agua, cancha o plaza')
  for(const v of d[0])assert.ok(aLinea(v[3],x,z)>v[0]/20+20,donde+' sobre '+v[2])
 }
}
assert.ok(celdas>250&&arboles>20000,'las laderas están arboladas')
console.log('Laderas arboladas: '+arboles+' árboles y matas en '+celdas+' celdas; máximo '+maximo+' por celda')
