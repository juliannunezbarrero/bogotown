// Suelo de la Calle 26 entre la Carrera 3 y la 30, sin la zanja de los deprimidos ni los terraplenes de los puentes:
// esas obras las arma 26.mjs. El MDT de 8 m las convertía en laderas que ladeaban las calles y andenes vecinos.
//
//   node source/cruces/26_relieve.mjs [--medir]     (después de relieve_ideca.mjs y antes de 26.mjs)
//
// Escribe cotas absolutas (source/cruces/datos/suelo_26.json.gz, de 26_datos.py), así que es repetible y da lo mismo
// si el suelo de partida ya es IDECA. Filas: [gz, gx inicial, cotas en 1/40 m sobre 2550]; x = 8·gx, z = 8·gz − 115.
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import {RAIZ,N,leerPaginas,guardarMatriz} from '../paginas_mdt.mjs'
const {abs,ceil,floor,max}=Math,medir=process.argv.includes('--medir')
const donde=new Map(leerPaginas().map(p=>[p.u+'_'+p.v,p])),tocadas=new Set()
let muestras=0,cambios=0,mayor=0,suma=0
for(const [gz,g0,cotas] of JSON.parse(gunzipSync(readFileSync(join(RAIZ,'source/cruces/datos/suelo_26.json.gz')))))cotas.forEach((c,k)=>{
 const gx=g0+k;muestras++
 for(let v=floor((gz-51)/96);v<=ceil((gz+51)/96);v++)for(let u=floor((gx-51)/96);u<=ceil((gx+51)/96);u++){
  const i=gx+51-u*96,j=gz+51-v*96,p=donde.get(u+'_'+v)
  if(!p||i<0||i>=N||j<0||j>=N)continue
  const d=abs(p.q[j*N+i]-c)/40;suma+=d;mayor=max(mayor,d)
  if(d){p.q[j*N+i]=c;tocadas.add(p);cambios++}
 }
})
if(!medir)for(const p of tocadas)guardarMatriz(p.ruta,p.q,N,N)
console.log({muestras,cambios,paginas:[...tocadas].map(p=>p.u+'_'+p.v).join(' '),mayor:+mayor.toFixed(2)})
