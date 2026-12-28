// Datos de Salitre occidental (zona B): conjuntos con su lindero, porterías, jardines, y la Avenida del parque.
//
//   uv run -q --with shapely python -I source/salitre/cuerposB.py
//   node source/salitre/zonaB.mjs && node source/predios/cerramientos.mjs
//
// Lee source/salitre/datosB.json (OSM y copas) y las celdas; escribe dist/salitreBDatos.js y un archivo por
// conjunto en source/predios/cerramientos/salitreB-<conjunto>.json. Idempotente.
import {readFileSync,writeFileSync,readdirSync,unlinkSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url))
const {lotes,ejes,cruces,copas}=JSON.parse(readFileSync(RAIZ+'source/salitre/datosB.json','utf8'))
// Segunda ronda: los 76 predios vistos después, con sus huellas partidas por Catastro (source/salitre/cuerposB.py).
const {lotes:lotes2,cuerpos}=JSON.parse(readFileSync(RAIZ+'source/salitre/cuerposB.json','utf8'))
const partir=e=>(cuerpos[e[0]]??[[e[1]]]).map(([pisos,anillo])=>[e[0],pisos,anillo??e[2]])
const r2=v=>Math.round(v*100)/100||0,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const dentro=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[d,e]=p[j];if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c}
const aTramo=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l)):0;return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)}
const aLinea=(x,z,p)=>{let m=Infinity;for(let i=1;i<p.length;i++)m=Math.min(m,aTramo(x,z,p[i-1],p[i]));return m}
const area=p=>p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*z},0)/2
const centro=p=>[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
const celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const celdas={}
for(let i=-22;i<=-14;i++)for(let j=16;j<=22;j++){
 const d=JSON.parse(gunzipSync(readFileSync(`${RAIZ}dist/ciudad/urbana/${i}_${j}.bin`))),m=p=>p.map(([x,z])=>[x/10,z/10])
 celdas[i+'_'+j]={vias:d[0].map(v=>[v[0]/100,m(v[3]),v[2],v[6]]),predios:d[1].map(e=>[e[0],e[1],m(e[3])]).flatMap(partir),zonas:d[2].map(z=>[z[0],m(z[1])]),arboles:d[3].map(a=>[a[0]/10,a[1]/10]),bordes:d[4].map(m)}
}
const predios=Object.values(celdas).flatMap(c=>c.predios)
const vias=Object.values(celdas).flatMap(c=>c.vias).filter(v=>!(Math.abs(v[3]||0)>=1))
const bordes=Object.values(celdas).flatMap(c=>c.bordes)
const sendas=Object.values(celdas).flatMap(c=>c.zonas).filter(z=>z[0]>=6&&z[0]<=8)

// Lo que se vio en la calle: [reja, color, zócalo, alto del zócalo, alto, extras], y puertas [x,z,ancho,vista].
// vista=false: la puerta se dedujo de la aérea, no se vio en foto.
const negra='#1b1d1f',ladrillo='#a85a40',gris='#8d8d88'
const reja=(color,zocalo,altoZocalo,alto,mas={})=>({tipo:'reja-zocalo',color,zocalo,altoZocalo,alto,...mas})
const columna=(color,cada=6,material='brick')=>({columnas:{cada,color,ancho:.42,material}})
const ondulada=reja('#a9aaa7','#b0603f',.55,2,{seto:{alto:1.9,fondo:.7}})
const C={
 caicu:[reja(negra,ladrillo,.45,2),[[-4073,5105,6,true]]],
 ventura:[reja(negra,ladrillo,.75,2.3,{seto:{alto:.8,fondo:.6}}),[[-4125,5226,6,false]]],
 arrecife:[reja(negra,ladrillo,.75,2.1),[[-4148,5082,6,true]]],
 'ponto-verdi':[reja('#8f7d58',ladrillo,.4,2.4),[[-4156,4928,6,true]]],
 'plaza-real':[reja(negra,'#c4693f',.5,2,{seto:{alto:1,fondo:.7}}),[[-4188,4891,3.2,true]]],
 balcones:[reja(negra,ladrillo,.4,1.9),[[-4282,4834,6,true]]],
 santillana:[reja(negra,'#97968f',.8,2.4,columna(ladrillo,6.5)),[[-4300,5004,4,false]]],
 andalucia:[reja(negra,ladrillo,.75,2.3),[[-4236,5202,7,true]]],
 'cumbres-3':[reja(negra,ladrillo,.12,2.3,{seto:{alto:1.1,fondo:.8}}),[[-4303,5092,8,true]]],
 'parque-alameda':[reja(negra,'#2f5590',.4,1.9,{seto:{alto:1,fondo:.7}}),[[-4316,5207,7,true]]],
 'san-lorenzo':[reja('#24449c','#7f92a8',.45,2.2),[[-4457,5075,6,false]]],
 lausana:[reja(negra,ladrillo,.4,2,columna('#a7a39a',9,'cement')),[[-4411,4984,7,true]]],
 intisuyu:[reja(negra,ladrillo,.5,2.2,columna(ladrillo,8)),[[-4583,4937,7,true]]],
 inticaya:[reja(negra,ladrillo,.5,2.2,columna(ladrillo,6)),[[-4723,4925,6,false]]],
 'salitre-park':[reja(negra,'#8f8a80',.3,2.1,{seto:{alto:1.2,fondo:.8}}),[[-4592,4829,7,true]]],
 'verde-ocre':[reja(negra,'#8c8b85',.35,2.1,columna('#8c8b85',7,'cement')),[[-4567,4826,5,false]]],
 'los-andes':[reja(negra,ladrillo,.5,2),[[-4520,4718,5,false]]],
 'santa-cruz':[reja(negra,'#6f7379',.3,2.2),[[-4667,4701,7,true]]],
 'salvatierra-1':[reja(negra,ladrillo,.5,2),[[-4631,4722,4,false]]],
 'avenida-plaza':[reja(negra,gris,.1,2.3,columna(gris,3.2,'cement')),[[-4717,4668,6,true]]],
 fuentes:[reja(negra,ladrillo,.4,2),[[-4862,4654,7,true]]],
 'plaza-real-2':[reja(negra,'#5a4a4a',.45,2),[[-4899,4552,8,true]]],
 'torres-alba':[reja('#1e4635',ladrillo,.25,2.3,{seto:{alto:1,fondo:.7}}),[[-4893,4778,7,true]]],
 'el-salitral':[reja(negra,'#76787d',.45,2.1,{seto:{alto:1.1,fondo:.7}}),[[-4826,4756,5,false]]],
 'cumbres-1':[reja(negra,'#7b7a75',.15,2.1),[[-4862,4788,5,false]]],
 'cumbres-2':[reja(negra,'#7b7a75',.15,2.1),[[-4898,4842,8,true]]],
 'verde-lila':[reja(negra,'#8b8b8b',.1,2.1,columna('#8b8b8b',3.1,'cement')),[[-4752,4868,6,true]]],
 'arrayanes-rojo':[reja('#8c1f2b',ladrillo,.15,2),[[-4811,5026,8,true]]],
 'arrayanes-azul':[reja('#22458f',ladrillo,.15,2),[[-4984,4942,8,true]]],
 trento:[reja('#93835f',ladrillo,.1,1.9,{seto:{alto:1.1,fondo:.9}}),[[-5133,4672,8,true]]],
 toscana:[reja('#b7b8b1','#9d9c94',.25,2),[[-5314,4675,8,true]]],
 // Vistos el 24-dic-2026. Los barrotes grises de punta ondulada sobre ladrillo son los mismos en seis conjuntos.
 oporto:[reja('#4b4f4c','#8a8a80',.1,1.7,{seto:{alto:1.6,fondo:1}}),[[-5278,4344,6,false]]],
 mallorca:[reja(negra,'#b0977a',.5,2.1),[[-5124,4404,6,true]]],
 valdivia:[reja('#7d4a35','#b0603f',1.45,1.62),[[-5129,4531,7,true]]],
 rioja:[ondulada,[[-5299,4529,6,true]]],
 navarra:[ondulada,[[-5318,4546,6,true]]],
 mendoza:[ondulada,[[-5200,4515,5,false]]],
 piemonte:[ondulada,[[-5266,4657,7,true]]],
 chablis:[ondulada,[[-5260,4742,6,true]]],
 'carrera-70b':[ondulada,[[-5146,4606,7,true]]],
 ibiza:[reja('#7d6a49','#9c5f45',.35,2.1),[[-4798,4532,6,false]]],
 portal:[reja(negra,gris,.05,1.9,columna(gris,3.1,'cement')),[[-4722,4577,3.4,true]]],
 'avenida-parque':[reja(negra,gris,.05,2.2,columna(gris,3.1,'cement')),[[-4685,4598,5,true]]],
 'verde-69b':[reja(negra,ladrillo,.4,2.3,columna(ladrillo,6)),[[-4684,4812,7,true]]],
 'salvatierra-2':[reja(negra,ladrillo,.35,1.9),[[-4626,4637,3.4,true]]],
 'calle-25b':[reja(negra,ladrillo,.3,1.9),[[-4455,4732,6,false]]],
 'arrayanes-verde':[reja('#1f4d33',ladrillo,.35,2.1,{seto:{alto:1.7,fondo:.8}}),[[-4749,5147,8,true]]],
 'lote-69d':[{tipo:'lamina-obra',color:'#94868c',colorPoste:'#6f6a68',alto:2.6},[[-4790,4516.5,6,false]]],
 etb:[reja('#b3b4b2',ladrillo,.5,2.1),[[-5263,4431,4,true]]]
}
const dp=(q,tol)=>{if(q.length<3)return q;const a=q[0],b=q.at(-1);let k=0,mx=tol;for(let i=1;i<q.length-1;i++){const d=aTramo(...q[i],a,b);if(d>mx){mx=d;k=i}}return k?[...dp(q.slice(0,k+1),tol).slice(0,-1),...dp(q.slice(k),tol)]:[a,b]}
// Estrecha el anillo hasta sacarlo de andenes, calzadas y senderos: cada vértice entra lo que haga falta.
function ajustar(anillo,afuera=0){
 let p=anillo.filter((q,i,a)=>dist(q,a[(i+1)%a.length])>.4)
 if(area(p)<0)p.reverse()
 if(afuera){const m=p.length;p=p.map((q,i)=>{const a=p[(i+m-1)%m],b=p[(i+1)%m],l=dist(a,b);return [q[0]+(b[1]-a[1])/l*afuera,q[1]-(b[0]-a[0])/l*afuera]})}
 // Puntos cada 3 m, para no retirar un costado entero por un estorbo.
 const largo=[]
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],n=Math.max(1,Math.round(dist(a,b)/3));for(let k=0;k<n;k++)largo.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
 const estorba=(x,z,franco)=>{
  for(const [w,q] of vias)if(aLinea(x,z,q)<w+.5)return true
  for(const q of bordes)for(let i=1;i<q.length;i++){
   const [a,b]=[q[i-1],q[i]],l=dist(a,b);if(l<.05)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v,n=-(x-a[0])*v+(z-a[1])*u
   if(s>-.3&&s<l+.3&&n>-.6&&n<franco)return true
  }
  for(const [t,q] of sendas)if(aLinea(x,z,q)<(t===7?1.5:t===8?2.8:1.3))return true
  return false
 }
 const m=largo.length,sale=largo.map((q,i)=>{
  const a=largo[(i+m-1)%m],b=largo[(i+1)%m],l=dist(a,b)||1,N=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
  // El andén real trae pasto y losa: unos 5 m desde el sardinel. Si no caben, basta la banda de losa.
  for(const franco of [5.3,3])for(let d=.35;d<7;d+=.25){const x=q[0]+N[0]*d,z=q[1]+N[1]*d;if(!estorba(x,z,franco)&&!predios.some(e=>dentro(x,z,e[2])))return [d,N]}
  return [.35,N]
 })
 // El máximo entre vecinos evita dientes de sierra.
 const suave=sale.map(([,N],i)=>{let d=0;for(let k=-2;k<=2;k++)d=Math.max(d,sale[(i+k+m)%m][0]);return [largo[i][0]+N[0]*d,largo[i][1]+N[1]*d]})
 const fino=suave.filter((q,i)=>dist(q,suave[(i+1)%m])>.3)
 // Douglas-Peucker sobre el anillo abierto en su vértice más lejano.
 let j=0;fino.forEach((q,i)=>{if(dist(q,fino[0])>dist(fino[j],fino[0]))j=i})
 const r=[...dp(fino.slice(0,j+1),.3).slice(0,-1),...dp([...fino.slice(j),fino[0]],.3).slice(0,-1)]
 return r.map(q=>q.map(r2))
}
// Recorte de un polígono contra la celda (Sutherland-Hodgman).
function recortar(p,i,j){
 for(const [k,s,l] of [[0,1,i*256-128],[0,-1,-(i*256+128)],[1,1,j*256-243],[1,-1,-(j*256+13)]]){
  const q=[],f=a=>a[k]*s-l
  p.forEach((a,n)=>{const b=p[(n+1)%p.length],x=f(a),y=f(b);if(x>=0)q.push(a);if((x>=0)!==(y>=0)){const t=x/(x-y);q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}})
  p=q;if(p.length<3)return []
 }
 return p.map(q=>q.map(r2))
}
// abierto: donde no se vio el lindero o lo cruza una entrada de carros no va reja.
// Tramos de reja: se interrumpen donde el edificio llega al lindero, y pierden el seto donde no cabe.
function tramosDe(p,estilo,abierto=()=>false){
 const pts=[]
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],l=dist(a,b),n=Math.max(1,Math.round(l)),N=[-(b[1]-a[1])/l,(b[0]-a[0])/l];for(let k=0;k<n;k++)pts.push({q:[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],m:[a[0]+(b[0]-a[0])*(k+.5)/n,a[1]+(b[1]-a[1])*(k+.5)/n],N})}
 const cerca=([x,z],g)=>predios.some(e=>dentro(x,z,e[2])||aLinea(x,z,[...e[2],e[2][0]])<g)
 for(const o of pts)o.e=abierto(o.m)||cerca(o.m,.25)?2:estilo.seto&&cerca([o.m[0]+o.N[0]*1.05,o.m[1]+o.N[1]*1.05],.15)?1:0
 const n=pts.length,ini=pts.findIndex((o,i)=>o.e!==pts[(i+n-1)%n].e)
 if(ini<0)return pts[0].e===2?[]:[{...estilo,puntos:[...p,p[0]],cerrado:true}]
 const r=[];let act
 for(let k=0;k<n;k++){const o=pts[(ini+k)%n],s=pts[(ini+k+1)%n].q;if(!act||act.e!==o.e)r.push(act={e:o.e,puntos:[o.q.map(r2)]});act.puntos.push(s.map(r2))}
 return r.filter(t=>t.e<2&&t.puntos.length>2).map(({e,puntos})=>{const t={...estilo,puntos};if(e===1)delete t.seto;return t})
}
// La portería de éstos es un edificio que Catastro trae aparte, o un hueco entre torres: sin caseta suelta.
const sinCaseta=new Set(['oporto','mallorca','valdivia','portal','avenida-parque','verde-69b','salvatierra-2','calle-25b','arrayanes-verde','etb','carrera-70b','chablis','piemonte','lote-69d'])
// Lotes sin prado: tierra, o patio de ladrillo y rampas según la aérea.
const sinPrado=new Set(['etb','lote-69d','mallorca','valdivia','rioja','navarra'])
const porterias=[],jardines={},resumen=[],ids={}
for(const f of readdirSync(RAIZ+'source/predios/cerramientos/'))if(f.startsWith('salitreB-'))unlinkSync(RAIZ+'source/predios/cerramientos/'+f)
for(const [k,{osm,nombre,anillo,predios:lista}] of Object.entries({...lotes,...lotes2})){
 if(lista&&!C[k]){ids[k]=lista;continue}
 const [estilo0,puertas]=C[k],estilo=lista?{...estilo0,ligero:true,amplio:2}:estilo0,p=ajustar(anillo,{'san-lorenzo':4.5,etb:3.2}[k]??0),propios=lista?lista.map(id=>[id]):predios.filter(e=>dentro(...centro(e[2]),anillo)||e[2].filter(q=>dentro(...q,p)).length>e[2].length*.6)
 ids[k]=[...new Set(propios.map(e=>e[0]))]
 const c=centro(p),salidas=[]
 for(const [x,z,ancho,vista] of puertas){
  // Al lindero más cercano, con el vano entero dentro de un mismo lado.
  let mejor
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],l=dist(a,b),m=ancho/2+1
   if(l<ancho+2)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=Math.max(m,Math.min(l-m,(x-a[0])*u+(z-a[1])*v)),q=[a[0]+u*s,a[1]+v*s],d=dist(q,[x,z])
   if(!mejor||d<mejor.d)mejor={d,q,u,v,s,l}
  }
  const {q,u,v}=mejor
  salidas.push({x:r2(q[0]),z:r2(q[1]),ancho,tipo:'porton',relleno:'barrotes',color:estilo.color,pilares:.42,nota:vista?'vista en foto':'ubicación deducida de la aérea, sin ver en foto'})
  // La caseta va adentro, al lado con espacio libre de edificios.
  let sitio
  if(!sinCaseta.has(k))  for(const lado of [1,-1])for(const sep of [2.3,3.4])for(const fondo of [2.4,3.4]){
   if(sitio)continue
   const g=lado*(ancho/2+sep),X=q[0]+u*g-v*fondo,Z=q[1]+v*g+u*fondo
   const libre=[[0,0],[-2,-1.8],[2,-1.8],[2,1.8],[-2,1.8]].every(([a,b])=>{const e=X+u*a-v*b,f=Z+v*a+u*b;return dentro(e,f,p)&&!predios.some(o=>dentro(e,f,o[2]))})
   if(libre)sitio=[lado,r2(sep),r2(fondo)]
  }
  porterias.push([k,r2(q[0]),r2(q[1]),+u.toFixed(4),+v.toFixed(4),ancho,...(sitio??[0,0,0])])
  if(mejor.d>14)console.log('AVISO',k,'portería a',mejor.d.toFixed(1),'m de lo visto')
 }
 writeFileSync(`${RAIZ}source/predios/cerramientos/salitreB-${k}.json`,JSON.stringify({predio:(nombre||'Conjunto '+k)+' (Salitre occidental)',fuente:`Lindero de ${typeof osm==='string'?'Catastro':'OpenStreetMap'} ${osm} (${typeof osm==='string'?'CC BY 4.0':'ODbL'}), corrido adentro del andén por source/salitre/zonaB.mjs. Reja vista en fotos de calle, 2024 y 2025.`,dentro:c.map(r2),tramos:tramosDe(p,estilo,k==='mallorca'?([x,z])=>z<4292||x<-5180:undefined),porterias:salidas},null,1)+'\n')
 // Jardín del conjunto, metido 30 cm de la reja y partido por celdas.
 // En los nuevos, el borde del prado va más simple: cada quiebre pesa hasta de lejos, y lo tapa el seto.
 let m=0;p.forEach((q,i)=>{if(dist(q,p[0])>dist(p[m],p[0]))m=i})
 const prado=[...dp(p.slice(0,m+1),1.6).slice(0,-1),...dp([...p.slice(m),p[0]],1.6).slice(0,-1)]
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 if(!sinPrado.has(k))for(let i=Math.floor((Math.min(...xs)+128)/256);i<=Math.floor((Math.max(...xs)+128)/256);i++)for(let j=Math.floor((Math.min(...zs)+243)/256);j<=Math.floor((Math.max(...zs)+243)/256);j++){
  const q=recortar(lista?prado:p,i,j);if(q.length>2&&Math.abs(area(q))>4)(jardines[i+'_'+j]??=[]).push([k,q])
 }
 resumen.push(`${k}: ${propios.length} predios, ${p.length} vértices`)
}

// --- Avenida del parque: franja verde junto al sardinel, cintas de ladrillo del andén y árboles que faltaban. ---
const aEje=(x,z)=>Math.min(...ejes.map(e=>aLinea(x,z,e)))
const cortan=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)!==o(a,b,d)&&o(c,d,a)!==o(c,d,b)}
const franjas={},puntosCruce=cruces.filter(([t])=>t!=='tertiary')
for(const q of bordes)for(let i=1;i<q.length;i++){
 const [a,b]=[q[i-1],q[i]],l=dist(a,b);if(l<1.2)continue
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,n=Math.max(1,Math.round(l/4))
 for(let k=0;k<n;k++){
  const A=[a[0]+u*l*k/n,a[1]+v*l*k/n],B=[a[0]+u*l*(k+1)/n,a[1]+v*l*(k+1)/n],M=[(A[0]+B[0])/2,(A[1]+B[1])/2]
  if(aEje(...M)>6.4)continue
  const P=[M[0]-v*1.5,M[1]+u*1.5]
  // Fuera de esquinas, cebras, entradas y otras calzadas.
  if(vias.some(([w,e])=>aLinea(...P,e)<w+.6))continue
  if([.35,2.5].some(d=>[A,B].some(q=>vias.some(([w,e])=>aLinea(q[0]-v*d,q[1]+u*d,e)<w+.05))))continue
  // Un sendero que corre por el andén no interrumpe el pasto; uno que lo atraviesa, sí.
  if(puntosCruce.some(([t,e])=>{const g=t==='service'||t==='residential'?4:1.6;return e.some((c,i)=>i&&Math.abs((c[0]-e[i-1][0])*v-(c[1]-e[i-1][1])*u)>.5*dist(c,e[i-1])&&[-g,0,g].some(s=>cortan([M[0]+u*s+v,M[1]+v*s-u],[M[0]+u*s-v*2.6,M[1]+v*s+u*2.6],e[i-1],c)))}))continue
  if(porterias.some(g=>dist(P,[g[1],g[2]])<g[5]/2+9&&Math.abs((P[0]-g[1])*g[3]+(P[1]-g[2])*g[4])<g[5]/2+1))continue
  // Afuera hay andén después del pasto; en el separador, sólo prado.
  const lejos=[M[0]-v*4.6,M[1]+u*4.6];let parque=false
  for(let d=7;d<44&&!parque;d+=2)parque=aEje(M[0]-v*d,M[1]+u*d)<2.5
  const libre=!parque&&!predios.some(e=>dentro(...lejos,e[2]))
  ;(franjas[celdaDe(...M)]??=[]).push([r2(A[0]),r2(A[1]),r2(B[0]),r2(B[1]),libre?1:0])
 }
}
const arboles={}
let nuevos=0
const sembrar=(x,z,h,t)=>{(arboles[celdaDe(x,z)]??=[]).push([r2(x),r2(z),h,t]);nuevos++}
for(const [x,z,R] of copas){
 if(R>5.2)continue // sombras de edificio
 if(vias.some(([w,e])=>aLinea(x,z,e)<w+.7)||predios.some(e=>dentro(x,z,e[2])||aLinea(x,z,[...e[2],e[2][0]])<1.4)||sendas.some(([t,e])=>aLinea(x,z,e)<1.7))continue
 if(porterias.some(g=>dist([x,z],[g[1],g[2]])<g[5]/2+3.5))continue
 const s=Math.abs(Math.round(x*7+z*13))%10
 // Urapán, eucalipto, pino y sietecueros: las formas del censo vecino, con altura según la copa.
 sembrar(x,z,Math.round(Math.max(5,Math.min(15,4.5+R*2.6+(s%3)))),[0,1,2,0,5,1,0,2,1,0][s])
}
// Canecas y bancas del parque lineal, junto a los senderos.
const muebles=[]
for(const [t,q] of sendas)for(let i=1;i<q.length;i++){
 const [a,b]=[q[i-1],q[i]],l=dist(a,b);if(l<6)continue
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 for(const lado of [1,-1]){
  const M=[(a[0]+b[0])/2-v*2.4*lado,(a[1]+b[1])/2+u*2.4*lado]
  if(aEje(...M)>17||aEje(...M)<6.5||ejes.filter(e=>aLinea(...M,e)<24).length<2)continue
  if(muebles.some(m=>dist(m,M)<34)||vias.some(([w,e])=>aLinea(...M,e)<w+1.5)||sendas.some(([k,e])=>aLinea(...M,e)<1.9)||copas.some(c=>dist(c,M)<2)||Object.values(celdas).some(c=>c.zonas.some(z=>z[0]===4&&dentro(...M,z[1]))||c.arboles.some(o=>dist(o,M)<1.6)))continue
  muebles.push([r2(M[0]),r2(M[1]),+Math.atan2(v,u).toFixed(3)])
 }
}
ids.toscana.push(2209744388,2209744389) // pedazos de su torre que quedaron fuera del lindero
const J=v=>JSON.stringify(v)
writeFileSync(RAIZ+'dist/salitreBDatos.js',`// Generado por source/salitre/zonaB.mjs. No editar a mano.
// Predios de cada conjunto de Salitre occidental.
export const predios=${J(ids)}
// Huellas del juego que juntaban varias construcciones: pisos y anillo de cada una; sin anillo, sólo cambian los pisos.
export const cuerpos=${J(cuerpos)}
// Portería: conjunto, x, z, dirección del lindero (u,v), ancho; caseta: lado, separación y fondo (lado 0: sin caseta).
export const porterias=${J(porterias)}
// Prado de cada conjunto, por celda.
export const jardines=${J(jardines)}
// Avenida del parque, por celda: tramo de sardinel y si detrás del pasto sigue el andén.
export const franjas=${J(franjas)}
export const arboles=${J(arboles)}
export const muebles=${J(muebles)}
`)
console.log(resumen.join('\n'));console.log(porterias.length,'porterías,',porterias.filter(p=>!p[6]).length,'sin sitio para caseta,',nuevos,'árboles,',Object.values(franjas).flat().length,'tramos de franja,',muebles.length,'muebles')
