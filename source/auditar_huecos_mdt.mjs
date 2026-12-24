// Busca huecos y picos falsos en todas las páginas del relieve.
//   node source/auditar_huecos_mdt.mjs [--ideca] [--todo]
// Inunda la rejilla completa desde sus bordes (y la rejilla invertida, para los
// picos): lo que queda bajo el agua es una depresión cerrada, y su profundidad se
// mide contra el punto más bajo de su propio borde, no contra un promedio. Las
// laderas de los cerros no cuentan porque desaguan.
//
// Es falso, y termina con código 1, cuando:
//  - la pared entre dos muestras vecinas (8 m) pasa de 200 % (el máximo del
//    terreno real, en los cerros, es 183 %); o
//  - es un hueco de más de 2 m con pared de más de 80 %, lejos de una obra. Las
//    zanjas reales del MDT, ya suavizadas por la rejilla, no llegan a 60 %.
// Con --ideca consulta cada candidato de las páginas del MDT de IDECA y dice si
// el dato original lo confirma. Las páginas urbanas vienen de SRTM (año 2000):
// ahí la diferencia informa, pero no decide. --todo lista todos los candidatos.
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {N,ESCALA,leerPaginas,consultarIdeca} from './paginas_mdt.mjs'
import {enMapa} from '../dist/cobertura.js'
import {cauces,pasosInferiores} from '../dist/crucesZonas.js'
import {libre as aObra} from './guadalupe/celdas.mjs'
import {tablerosOriginales} from '../dist/viaductos.js'
export const PARED=200,PARED_HUECO=80,FONDO=2

export function rejilla(paginas=leerPaginas()){
 const u0=Math.min(...paginas.map(p=>p.u)),v0=Math.min(...paginas.map(p=>p.v))
 const W=(Math.max(...paginas.map(p=>p.u))-u0+1)*96+9,H=(Math.max(...paginas.map(p=>p.v))-v0+1)*96+9
 const q=new Int32Array(W*H),hay=new Uint8Array(W*H);let costura=0 // hay: 1 IDECA, 2 SRTM
 for(const p of paginas)for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const k=((p.v-v0)*96+j+1)*W+(p.u-u0)*96+i+1,c=p.q[j*N+i]
  if(hay[k]&&q[k]!==c)costura++
  q[k]=c;hay[k]=p.urbana?2:1
 }
 return {q,hay,W,H,costura,punto:k=>[((k%W)-52)*8+u0*768,((k/W|0)-52)*8+v0*768-115]}
}
// Nivel del agua en cada muestra (inundación por prioridad con montículo binario).
function inundar({q,hay,W},s){
 const E=new Int32Array(q.length).fill(2**31-1),K=[],V=[]
 const meter=(k,v)=>{let i=K.length;K.push(k);V.push(v);while(i){const p=(i-1)>>1;if(V[p]<=v)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v}
 const sacar=()=>{
  const r=K[0],k=K.pop(),v=V.pop(),n=K.length
  if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&V[c+1]<V[c])c++;if(V[c]>=v)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=v}
  return r
 }
 for(let k=0;k<q.length;k++)if(hay[k]&&!(hay[k-1]&&hay[k+1]&&hay[k-W]&&hay[k+W])){E[k]=s*q[k];meter(k,E[k])}
 while(K.length){const k=sacar();for(const n of [k-1,k+1,k-W,k+W])if(hay[n]&&E[n]===2**31-1){E[n]=Math.max(E[k],s*q[n]);meter(n,E[n])}}
 return E
}
// Quebradas de los cerros con pared de más de 80 % también en el dato de IDECA a 2 m: [x,z,cota medida del fondo].
// Son reales mientras el fondo no se aparte más de 2 m de lo medido.
const QUEBRADAS=[[1536,3653,83.1],[1552,3661,85.6],[1304,3557,71.6]]
// Al nivelar una vía en la ladera su banca cierra la quebrada (la de La Calera, 19 m) o deja una muestra suelta de la rejilla
// de 8 m entre dos cortes (Montearroyo y la subida a La Calera, 2 a 3 m). Mismo formato: si el fondo cambia, vuelve a avisar.
const BANCAS=[[5000,-731,445.9],[760,-5643,116.2],[1704,5,131.1],[1696,-43,140.7],[1304,253,87.4]]
const en=(L,x,z,cota)=>L.some(([a,b,y])=>a===x&&b===z&&Math.abs(cota-y)<=2)
const quebradaReal=(x,z,cota)=>en(QUEBRADAS,x,z,cota)?'quebrada, igual en IDECA':''
// Los cauces que las zonas de source/cruces hunden bajo sus losas también son obra; cuenta dónde está la pared.
const cauceHondo=([x,z])=>cauces.has(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))?'cauce hondo':''
function cercaDeObra(x,z){
 const cerca=(eje,w)=>eje.some(([a,b],i)=>{
  if(!i)return false
  const [c,d]=eje[i-1],u=a-c,v=b-d,t=Math.max(0,Math.min(1,((x-c)*u+(z-d)*v)/(u*u+v*v||1)))
  return Math.hypot(x-c-u*t,z-d-v*t)<=w
 })
 for(const [nombre,rutas] of pasosInferiores)if(rutas.some(r=>cerca(r[5],r[0]+40)))return 'deprimido '+nombre
 if(x>-603&&x<-177&&z>-663&&z<-102)return 'intercambiador de la 94'
 for(const [grupo,nombre,,ancho,,,,eje] of tablerosOriginales)if(cerca(eje,ancho+20))return 'puente '+(nombre||grupo)
 return ''
}
// Los riscos de Monserrate pasan de 200 % también en el dato de IDECA (400 % junto al túnel del funicular).
// Ahí el relieve se compara con ese dato, ya bajado: sólo es falso si se aparta más de 2 m. A menos de 100 m de donde se
// acaban las celdas la cota baja o sube hasta la malla lejana, y una quebrada puede quedar cerrada: tampoco cuenta.
// En Guadalupe, además, la vía de 7 m y las terrazas llevan su banca: junto a ellas la rejilla de 8 m hace cortes.
// La vía a La Calera cruza quebradas de hasta 19 m de hondo, también en IDECA.
const CERROS=[['Monserrate','monserrate'],['Guadalupe','guadalupe'],['La Calera','laCalera']].map(([n,c])=>[n,JSON.parse(gunzipSync(readFileSync(new URL(c+'/mdt2025.json.gz',import.meta.url))))])
export function riscoReal(g){
 const {q,W,punto}=g,[x0,z0]=punto(0)
 const cota=k=>{let s=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)s+=q[k+j*W+i]*(i?1:4)*(j?1:4);return s/36}
 return k=>{
  for(const [cerro,M] of CERROS){
   const i=k%W-(M.g0-x0/8),j=(k/W|0)-(M.h0-(z0+115)/8)
   if(i<0||j<0||i>=M.ancho||j>=M.q.length/M.ancho)continue
   const [x,z]=punto(k)
   if(Math.abs(cota(k)-M.q[j*M.ancho+i])<2*ESCALA)return 'risco de '+cerro+', igual en IDECA'
   if(cerro==='Guadalupe'&&aObra(x,z)<14)return 'banca de la vía a Guadalupe'
   if([[100,0],[-100,0],[0,100],[0,-100],[70,70],[70,-70],[-70,70],[-70,-70]].some(([u,v])=>!enMapa(x+u,z+v)))return 'borde del mapa en '+cerro+', empatado con la malla lejana'
  }
  return ''
 }
}
export function auditar(g=rejilla()){
 const {q,hay,W}=g,r=[],risco=riscoReal(g)
 for(const [tipo,s] of [['hueco',1],['pico',-1]]){
  const E=inundar(g,s),visto=new Uint8Array(q.length)
  for(let k0=0;k0<q.length;k0++){
   if(!hay[k0]||visto[k0]||E[k0]-s*q[k0]<=ESCALA)continue
   const pila=[k0];visto[k0]=1
   let n=0,hondo=0,k=k0,pared=0,donde=k0
   while(pila.length){
    const c=pila.pop(),d=E[c]-s*q[c];n++
    if(d>hondo){hondo=d;k=c}
    for(const o of [c-1,c+1,c-W,c+W])if(hay[o]){
     if(Math.abs(q[o]-q[c])>pared){pared=Math.abs(q[o]-q[c]);donde=c}
     if(!visto[o]&&E[o]-s*q[o]>ESCALA){visto[o]=1;pila.push(o)}
    }
   }
   hondo/=ESCALA;pared=pared/ESCALA/8*100
   if(hondo<=FONDO)continue
   const [x,z]=g.punto(k),muro=g.punto(donde),real=risco(k)||(en(BANCAS,x,z,q[k]/ESCALA)?'banca de una vía en ladera':''),obra=cercaDeObra(x,z)||cauceHondo(muro)||quebradaReal(x,z,q[k]/ESCALA)||real
   r.push({tipo,x,z,hondo,pared,muro,n,cota:q[k]/ESCALA,fuente:hay[k]===1?'IDECA':'SRTM',obra,
    falso:!real&&pared>PARED||tipo==='hueco'&&pared>PARED_HUECO&&!obra})
  }
 }
 return r.sort((a,b)=>b.falso-a.falso||b.hondo-a.hondo)
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const g=rejilla(),r=auditar(g),falsos=r.filter(c=>c.falso)
 console.log('muestras',g.hay.reduce((s,v)=>s+(v>0),0),'· solapes distintos',g.costura)
 for(const f of ['IDECA','SRTM'])for(const t of ['hueco','pico'])console.log(`${f}: ${r.filter(c=>c.fuente===f&&c.tipo===t).length} ${t}s de más de ${FONDO} m`)
 if(process.argv.includes('--ideca')){
  const c=r.filter(c=>c.falso||c.fuente==='IDECA'||c.hondo>15),v=await consultarIdeca(c.map(c=>[c.x,c.z]))
  c.forEach((c,k)=>{c.ideca=Number.isNaN(v[k])?'IDECA sin dato':`IDECA ${v[k].toFixed(1)} (dif ${(c.cota-v[k]).toFixed(1)})`})
 }
 const corte=process.argv.includes('--todo')?Infinity:20
 for(const f of ['IDECA','SRTM'])for(const c of r.filter(c=>c.fuente===f).filter((c,k)=>c.falso||k<corte))
  console.log(c.falso?'FALSO':'     ',c.fuente,c.tipo.padEnd(5),`x ${c.x} z ${c.z}`.padEnd(18),`cota ${c.cota.toFixed(1)} · ${c.hondo.toFixed(1)} m · pared ${c.pared.toFixed(0)} % · ${c.n} muestras`,c.ideca??'',c.obra)
 console.log('falsos:',falsos.length)
 if(falsos.length||g.costura)process.exitCode=1
}
