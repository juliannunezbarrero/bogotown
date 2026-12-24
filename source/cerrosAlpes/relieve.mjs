// Escribe en las páginas de relieve la mesa de las vías de Cerros de los Alpes (relieve_fijas.json, de relieve.py). Aquí el suelo ya es IDECA
// 2025 y source/cruces/relieve_ideca.mjs no toca esas páginas.
//   node source/cerrosAlpes/relieve.mjs     (repetible: son cotas absolutas; va después de los demás guiones de relieve)
import {readFileSync} from 'node:fs'
import {N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const fijas=JSON.parse(readFileSync(new URL('./relieve_fijas.json',import.meta.url))),tocadas=new Set()
for(const p of leerPaginas())for(const [gz,gx,v] of fijas){
 const i=gx+51-p.u*96,j=gz+51-p.v*96
 if(i<0||j<0||i>=N||j>=N||p.q[j*N+i]===v)continue
 if(p.urbana)throw Error('La página '+p.u+'_'+p.v+' es SRTM: usar relieve_ideca.mjs')
 p.q[j*N+i]=v;tocadas.add(p)
}
for(const p of tocadas)guardarMatriz(p.ruta,p.q,N,N)
console.log('muestras',fijas.length,'páginas que cambian',[...tocadas].map(p=>p.u+'_'+p.v).join(' ')||'ninguna')
