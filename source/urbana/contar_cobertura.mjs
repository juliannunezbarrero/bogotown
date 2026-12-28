// Áreas de OSM por etiqueta (con 'tipo' delante si coberturas.json las pinta): cuántas hay, cuántas hectáreas
// ocupan dentro del mapa y cuántas de ésas son hoy concreto por defecto.
//   node source/urbana/contar_cobertura.mjs [archivo de áreas] [--detalle clave=valor | todas=1]
// Con RASTER=archivo guarda ahí el raster del suelo y lo reutiliza: calcularlo pide cerca de 1 GB.
// Si cambian las celdas hay que borrar ese archivo.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {rasterVacios} from '../vacios/raster.mjs'
import {areas,clasificar} from './coberturas.mjs'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url))
const a=process.argv.slice(2),k=a.indexOf('--detalle'),detalle=k<0?null:a.splice(k,2)[1]
const copia=process.env.RASTER,P=2
let G,W,H,X0,Z0
if(copia&&existsSync(copia)){G=readFileSync(copia);({W,H,X0,Z0}=JSON.parse(readFileSync(copia+'.json','utf8')))}
else{
 ({G,W,H,X0,Z0}=await rasterVacios(RAIZ,{pintado:true}))
 if(copia){writeFileSync(copia,G);writeFileSync(copia+'.json',JSON.stringify({W,H,X0,Z0}))}
}
function recorrer(p,f){
 let a=Infinity,b=-Infinity
 for(const [,z] of p[0]){a=Math.min(a,z);b=Math.max(b,z)}
 for(let r=Math.max(0,Math.floor((a-Z0)/P));r<=Math.min(H-1,Math.floor((b-Z0)/P));r++){
  const zc=Z0+(r+.5)*P,xs=[]
  for(const an of p)for(let k=0,m=an.length-1;k<an.length;m=k++){const [x1,z1]=an[k],[x2,z2]=an[m];if((z1>zc)!==(z2>zc))xs.push(x1+(zc-z1)*(x2-x1)/(z2-z1))}
  xs.sort((p,q)=>p-q)
  for(let k=0;k+1<xs.length;k+=2)for(let c=Math.max(0,Math.ceil((xs[k]-X0)/P-.5));c<=Math.min(W-1,Math.floor((xs[k+1]-X0)/P-.5));c++)f(r*W+c)
 }
}
const claves=['natural','landuse','leisure','landcover','golf','waterway','place','amenity','man_made','aeroway','tourism','military','boundary']
const filas=new Map(),lista=[]
for(const {id,t,P:pp} of areas(a[0])){
 const tipo=clasificar(t,id),etq=claves.filter(c=>t[c]).map(c=>c+'='+t[c])[0]||'otra'
 let m2=0,gris=0,sx=0,sz=0
 for(const p of pp)recorrer(p,q=>{if(!G[q])return;m2+=4;if(G[q]===8){gris+=4;sx+=q%W;sz+=(q/W)|0}})
 if(!m2)continue
 const clave=(tipo?'tipo '+tipo+(id[0]==='r'?' relación ':' vía '):'')+etq
 const f=filas.get(clave)||{etiqueta:clave,vias:0,relaciones:0,ha:0,concreto:0}
 filas.set(clave,f);f[id[0]==='r'?'relaciones':'vias']++;f.ha+=m2/1e4;f.concreto+=gris/1e4
 if(detalle&&(detalle==='todas=1'||detalle===etq||t[detalle.split('=')[0]]===detalle.split('=')[1]))lista.push({id,ha:+(m2/1e4).toFixed(2),gris:+(gris/1e4).toFixed(2),x:gris?Math.round(X0+sx/(gris/4)*P):null,z:gris?Math.round(Z0+sz/(gris/4)*P):null,t:JSON.stringify(t).slice(0,140)})
}
if(detalle)for(const l of lista.sort((a,b)=>b.gris-a.gris).slice(0,+(process.env.N||25)))console.log(l.id.padEnd(12),String(l.ha).padStart(8),String(l.gris).padStart(8),l.x+','+l.z,l.t)
else for(const f of [...filas.values()].sort((a,b)=>b.concreto-a.concreto).filter(f=>f.concreto>=+(process.env.MIN||.2)))console.log(f.etiqueta.padEnd(46),String(f.vias).padStart(6),String(f.relaciones).padStart(4),f.ha.toFixed(1).padStart(9),f.concreto.toFixed(1).padStart(8))
