// Canchas planas de los colegios de Suba donde el relieve ya era de IDECA: relieve_ideca.mjs no toca esas páginas.
//   node source/cruces/suba_relieve.mjs     (repetible; las cotas salen de suba_relieve.py)
import {readFileSync} from 'node:fs'
import {N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const fijas=JSON.parse(readFileSync(new URL('./datos/suba_fijas.json',import.meta.url))),tocadas=new Set()
for(const p of leerPaginas())for(const [gz,gx,v] of fijas){
 // Cada muestra se cambia en todas las páginas que la repiten.
 const i=gx+51-p.u*96,j=gz+51-p.v*96
 if(i<0||j<0||i>=N||j>=N||p.q[j*N+i]===v)continue
 p.q[j*N+i]=v;tocadas.add(p)
}
for(const p of tocadas)guardarMatriz(p.ruta,p.q,N,N)
console.log('muestras',fijas.length,'páginas que cambian',tocadas.size)
