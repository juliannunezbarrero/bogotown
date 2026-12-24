// El relieve de source/cruces: repetible, con solapes iguales, sin las lomas de SRTM y válido
// también si el suelo de partida ya es IDECA.
//   node source/cruces/prueba_relieve_ideca.mjs
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {N,leerPaginas} from '../paginas_mdt.mjs'
import {fundir,leerZonas} from './relieve_ideca.mjs'
const [zonas,bases]=leerZonas(),paginas=leerPaginas(),copia=paginas.map(p=>({...p,q:p.q.slice()}))
// Las muestras que una zona fija después con cotas propias (suelo_<zona>.json.gz) no cuentan: relieve_ideca.mjs no las manda.
const datos=new URL('datos/',import.meta.url),fijas=new Set()
for(const f of readdirSync(datos).filter(f=>/^suelo_.+\.json\.gz$/.test(f)))for(const [gz,g0,c] of JSON.parse(gunzipSync(readFileSync(new URL(f,datos)))))c.forEach((v,k)=>fijas.add((g0+k)+','+gz))
fundir(copia,zonas,bases)
assert.equal(paginas.reduce((n,p,i)=>n+p.q.reduce((n,c,k)=>n+(c!==copia[i].q[k]&&!fijas.has((k%N-51+p.u*96)+','+((k/N|0)-51+p.v*96))),0),0),0,'falta correr node source/cruces/relieve_ideca.mjs')
const ver=new Map()
for(const p of paginas)for(let k=0;k<N*N;k++){
 if(k%N>5&&k%N<N-6&&k>5*N&&k<(N-6)*N)continue
 const id=(k%N-51+p.u*96)+','+((k/N|0)-51+p.v*96),c=ver.get(id)
 if(c!==undefined&&p.q[k]!==c)assert.fail('solape distinto en la muestra '+id)
 ver.set(id,p.q[k])
}
// Con IDECA en toda la ciudad queda IDECA (más las huellas alisadas) también en la orilla.
const pura=paginas.map(p=>({...p,q:p.q.slice()})),llena={}
// Donde dos zonas se tocan y no coinciden (la 30 y la 26 alisan cosas distintas), manda la de más peso, como en el juego.
const mejor=new Map();for(const [z,filas] of Object.entries(zonas))for(const [gz,g,,w] of filas)w.forEach((v,k)=>{const q=(g+k)+','+gz;if(!(mejor.get(q)?.[1]>=v))mejor.set(q,[z,v])})
for(const [z,filas] of Object.entries(zonas))llena[z]=filas.map(([gz,g,c])=>[gz,g,c,c.map((_,k)=>mejor.get((g+k)+','+gz)[0]===z?255:0)])
fundir(pura,llena)
assert.equal(fundir(pura,zonas,bases).informe.cambios,0,'no respeta una base de IDECA')
// Suelo de la 30 bajo sus puentes: con SRTM quedaba entre 4 y 9 m más arriba.
const cota=(x,z)=>{const u=Math.round(x/768),v=Math.round((z+115)/768),p=paginas.find(p=>p.u===u&&p.v===v);return p.q[(Math.round((z+115)/8)+51-v*96)*N+Math.round(x/8)+51-u*96]/40}
if(zonas['30'])for(const [n,x,z,h] of [['Calle 63',-1230,3759,.2],['Calle 53',-856,4716,2.8],['Calle 45',-520,5543,7.2],['Calle 13',-672,8162,15],['Calle 6',-870,9199,12.7]]){
 const c=cota(x,z);assert.ok(Math.abs(c-h)<1.6,`${n}: el suelo de la 30 está en ${c} m y no en ${h}`)
}
console.log('Relieve de source/cruces: repetible, solapes iguales y sin lomas bajo los puentes')
