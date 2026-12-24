// Suelo bajo las estaciones de TransMilenio que quedaron al borde de un talud.
//
//   node source/cruces/estaciones_relieve.mjs [--medir]     (después de relieve_ideca.mjs y de los <zona>_relieve.mjs)
//
// El piso de una estación sigue el terreno de su eje. Con una muestra cada 8 m, el terraplén de un puente que empieza en la
// punta de la estación (21 Ángeles) o el cerro que roza el andén (Portal 20 de Julio) se meten debajo: el andén quedaba
// enterrado por un lado y en el aire por el otro. Busca las estaciones cuyo andén no asienta y les pone, bajo la pieza y a
// una muestra alrededor, la cota mediana del suelo que ya tienen. Guarda lo que había: correrlo otra vez da lo mismo.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {gunzipSync,gzipSync} from 'node:zlib'
import {N,guardarMatriz,leerPaginas} from '../paginas_mdt.mjs'
const DIST=new URL('../../dist/',import.meta.url),BASE=new URL('datos/base_estaciones.json.gz',import.meta.url),medir=process.argv.includes('--medir')
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],DIST)));globalThis.requestAnimationFrame??=setImmediate
const {abs,cos,floor,hypot,round,sin}=Math,ASIENTO=[.75,1.9],CERCA=9,ALCANCE=22
const paginas=leerPaginas()
const sitios=(gx,gz)=>paginas.flatMap(p=>{const i=gx-p.u*96+51,j=gz-p.v*96+51;return i<0||j<0||i>=N||j>=N?[]:[[p,j*N+i]]})
const tocadas=new Set(),leer=(gx,gz)=>{const s=sitios(gx,gz);return s.length?s[0][0].q[s[0][1]]:null}
const escribir=(gx,gz,v)=>{for(const [p,k] of sitios(gx,gz))if(p.q[k]!==v){p.q[k]=v;tocadas.add(p)}}
const guardar=()=>{for(const p of tocadas)guardarMatriz(p.ruta,p.q,N,N);tocadas.clear()}
// Primero se deshace lo que este guion escribió, si nadie lo cambió después.
if(existsSync(BASE)&&!medir){for(const [gz,gx,previa,escrita] of JSON.parse(gunzipSync(readFileSync(BASE))))if(leer(gx,gz)===escrita)escribir(gx,gz,previa);guardar()}
const {contiene,cotaPiso,estacionesTM}=await import('../../dist/pisoTM.js'),{estacionesElevadas}=await import('../../dist/crucesZonas.js'),{altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
const base=[]
for(const e of estacionesTM){
 if(!e.abierta||estacionesElevadas[e.id])continue
 const [a,b,c,d]=e.caja;for(let x=a-260;x<=c+520;x+=380)for(let z=b-260;z<=d+520;z+=380)await cargarPagina(x,z)
 const suelo=[];let mal=0
 for(const p of e.piezas){
  const [a,b,c,d]=p.caja
  for(let x=a+.5;x<c;x+=1.5)for(let z=b+.5;z<d;z+=1.5)if(contiene(p.puntos,x,z)){
   const q=p.entrada,adentro=q?-((x-q[0])*sin(q[2])-(z-q[1])*cos(q[2])):99,y=altura(x,z);suelo.push([x,z,y])
   if(!(p.rampa&&adentro<p.rampa)){const h=cotaPiso(e,p,x,z,altura)-y;if(h<ASIENTO[0]||h>ASIENTO[1])mal++}
  }
 }
 if(!mal)continue
 let n=0,mayor=0
 for(let gx=floor((a-CERCA)/8);gx<=(c+CERCA)/8+1;gx++)for(let gz=floor((b-CERCA+115)/8);gz<=(d+CERCA+115)/8+1;gz++){
  const x=gx*8,z=gz*8-115,l=suelo.map(q=>[hypot(q[0]-x,q[1]-z),q[2]]);if(!l.some(q=>q[0]<CERCA))continue
  const v=l.filter(q=>q[0]<ALCANCE).map(q=>q[1]).sort((a,b)=>a-b),nueva=round(v[v.length>>1]*40),previa=leer(gx,gz)
  if(previa===null||abs(nueva-previa)<12)continue
  n++;mayor=Math.max(mayor,abs(nueva-previa)/40);base.push([gz,gx,previa,nueva]);if(!medir)escribir(gx,gz,nueva)
 }
 console.log(e.id,e.nombre,{malas:mal,de:suelo.length,muestras:n,mayor:+mayor.toFixed(2)})
}
// La lista de cotas propias, para que prueba_relieve_ideca.mjs no las reclame: [gz, gx, [cota]].
if(!medir){guardar();writeFileSync(BASE,gzipSync(JSON.stringify(base),{level:9}));writeFileSync(new URL('datos/suelo_estaciones.json.gz',import.meta.url),gzipSync(JSON.stringify(base.map(([gz,gx,,v])=>[gz,gx,[v]])),{level:9}))}
