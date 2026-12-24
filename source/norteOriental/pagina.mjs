// Página -4_-14 del relieve (x -3456 a -2688, z -11251 a -10483), que no existía: sin ella las celdas nuevas usarían la malla lejana,
// de 48 m. Nace con esa malla, empatada con las páginas vecinas; encima, relieve_ideca.mjs escribe IDECA 2025 en la zona norteOriental.
//   node source/norteOriental/pagina.mjs        sólo si falta; después: node source/cruces/relieve_ideca.mjs norteOriental
import {existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {CIUDAD,N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const U=-4,V=-14,ruta=join(CIUDAD,'urbana/mdt',U+'_'+V+'.bin')
if(existsSync(ruta)){console.log('La página ya existe');process.exit(0)}
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],new URL('../../dist/',import.meta.url))))
const {lejana,cargarRelieve}=await import('../../dist/relieve.js');await cargarRelieve()
const paginas=leerPaginas(),q=new Int32Array(N*N),fijo=new Map()
// Las tres muestras de cada orilla son las mismas de la vecina.
for(const p of paginas)if(Math.abs(p.u-U)<2&&Math.abs(p.v-V)<2)for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 const a=i+(U-p.u)*96,b=j+(V-p.v)*96;if(a>=0&&b>=0&&a<N&&b<N)fijo.set(j*N+i,p.q[b*N+a])
}
const cota=(i,j)=>Math.round(lejana((U*96+i-51)*8,(V*96+j-51)*8-115)*40),salto=[...fijo].map(([k,v])=>[k%N,k/N|0,v-cota(k%N,k/N|0)])
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 const k=j*N+i;if(fijo.has(k)){q[k]=fijo.get(k);continue}
 let d=1e9,s=0;for(const [a,b,v] of salto){const e=(a-i)**2+(b-j)**2;if(e<d){d=e;s=v}}
 const w=Math.max(0,1-Math.sqrt(d)/30);q[k]=cota(i,j)+Math.round(s*w*w*(3-2*w))
}
guardarMatriz(ruta,q,N,N);console.log('Página',U+'_'+V,'con',fijo.size,'muestras de sus vecinas')
