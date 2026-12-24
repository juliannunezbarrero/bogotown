// Escribe dist/caminosTM.js: por dónde llega y se va a pie la gente de cada
// estación. De cada boca, el puente hasta sus pies en la calle o la cebra hasta
// el andén, y de ahí 60 a 120 m por el andén hacia paraderos y fachadas.
//   node source/transmilenio/caminos.mjs [--solo texto] [--sigue] [--detalle]
// Se corre después de accesos.py. Usa los obstáculos reales del juego.
import {writeFile} from 'node:fs/promises'
import {calzada,cargarZona,celdas,enCebra,espacio,interiorAutonorte,invasionTM,relieve,solido} from './ciudad_a_pie.mjs'
const {estacionesTM}=await import('../../dist/pisoTM.js'),{salidasElevadas}=await import('../../dist/crucesZonas.js'),{nivelPasarela}=await import('../../dist/perfilPasarela.js')
const {accesoPasarela,cotaPasarela,datosPasarelas}=await import('../../dist/pasarelasDatos.js')
const {abs,atan2,ceil,cos,floor,hypot,max,min,round,sin}=Math
const altura=relieve.altura,arg=(k,d)=>{const i=process.argv.indexOf(k);return i<0?d:process.argv[i+1]??true}
const solo=arg('--solo',''),detalle=process.argv.includes('--detalle'),sigue=process.argv.includes('--sigue')
export const ESTACION=0,PUENTE=1,ANDEN=2,CALZADA=3
const LADO=.5,LARGO=[58,122]
const aSegmento=(x,z,a,b,c,d)=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return [hypot(x-a-t*u,z-b-t*v),t]}
// ---- Red de puentes ----------------------------------------------------------
const nodos=[],porCuadro=new Map(),tramos=[],tramosEn=new Map(),k4=(x,z)=>floor(x/4)+','+floor(z/4),k24=(x,z)=>floor(x/24)+','+floor(z/24)
function nodo(x,z,y){
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const n of porCuadro.get((floor(x/4)+i)+','+(floor(z/4)+j))??[])if(hypot(n.x-x,n.z-z)<.06&&abs(n.y-y)<.08)return n
 const n={x,z,y,v:[]};nodos.push(n);const k=k4(x,z);if(!porCuadro.has(k))porCuadro.set(k,[]);porCuadro.get(k).push(n);return n
}
const une=(a,b,w)=>{if(a===b)return;const l=hypot(a.x-b.x,a.z-b.z);a.v.push([b,l,w]);b.v.push([a,l,w])}
async function redPuentes(bocas){
 const cerca=datosPasarelas.filter(p=>p[3].some(([,,q])=>q.some(([x,z])=>bocas.some(b=>abs(b.q[0]-x)<260&&abs(b.q[1]-z)<260))))
 for(const p of cerca)for(const [,,q] of p[3])for(const [x,z] of q)await relieve.cargarPagina(x,z)
 for(const {e} of bocas)await relieve.cargarPagina(e.x,e.z)
 for(const p of cerca){
  const acceso=accesoPasarela(p[2]),alto=p[1]?0:cotaPasarela(p[2],altura)
  for(const [tipo,ancho,q] of p[3])for(let i=1;i<q.length;i++){
   const t={ancho,tipo,a:q[i-1],b:q[i],ya:nivelPasarela(q[i-1],alto,acceso,altura),yb:nivelPasarela(q[i],alto,acceso,altura)}
   if(hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])<.002)continue
   tramos.push(t);t.A=nodo(t.a[0],t.a[1],t.ya);t.B=nodo(t.b[0],t.b[1],t.yb);une(t.A,t.B,ancho)
   const m=ancho/2+2
   for(let i=floor((min(t.a[0],t.b[0])-m)/24);i<=floor((max(t.a[0],t.b[0])+m)/24);i++)for(let j=floor((min(t.a[1],t.b[1])-m)/24);j<=floor((max(t.a[1],t.b[1])+m)/24);j++){const k=i+','+j;if(!tramosEn.has(k))tramosEn.set(k,[]);tramosEn.get(k).push(t)}
  }
 }
 for(const n of nodos)n.punta=n.v.length===1
 // Un ramal puede nacer a mitad de otro tramo: se parte ahí para no caminar de más.
 for(const n of [...nodos])for(const t of tramosEn.get(k24(n.x,n.z))??[]){
  if(t.A===n||t.B===n)continue
  const [d,u]=aSegmento(n.x,n.z,t.a[0],t.a[1],t.b[0],t.b[1])
  if(d<.4&&abs(t.ya+(t.yb-t.ya)*u-n.y)<.12){une(n,t.A,min(n.v[0][2],t.ancho));une(n,t.B,min(n.v[0][2],t.ancho))}
 }
}
function corto(desde){
 const D=new Map([[desde,0]]),previo=new Map(),cola=[[0,desde]]
 while(cola.length){
  let i=0;for(let k=1;k<cola.length;k++)if(cola[k][0]<cola[i][0])i=k
  const [d,n]=cola.splice(i,1)[0];if(d>D.get(n)||d>520)continue
  for(const [m,l] of n.v)if(d+l<(D.get(m)??Infinity)){D.set(m,d+l);previo.set(m,n);cola.push([d+l,m])}
 }
 return [D,previo]
}
// Debajo de una rampa baja o contra su costado no se camina.
function bajoPuente(x,z){
 for(const t of tramosEn.get(k24(x,z))??[]){
  const [d,u]=aSegmento(x,z,t.a[0],t.a[1],t.b[0],t.b[1])
  if(d<t.ancho/2+.3){const h=t.ya+(t.yb-t.ya)*u-altura(x,z);if(h>.42&&h<2.75)return true}
 }
 return false
}
// ---- Suelo de la calle ---------------------------------------------------------
// Coste de caminar por una celda: 0 no se puede. El andén propio, los 2,4 m
// junto al bordillo, es lo barato; plazas y pasto se aceptan pero cuestan más.
let bandas=new Map(),frentes=new Map(),paraderos=[],suelo=new Map()
function indexar(){
 bandas=new Map();frentes=new Map();paraderos=[];suelo=new Map();aire=new Map()
 const meter=(m,s,r)=>{for(let i=floor((min(s[0],s[2])-r)/16);i<=floor((max(s[0],s[2])+r)/16);i++)for(let j=floor((min(s[1],s[3])-r)/16);j<=floor((max(s[1],s[3])+r)/16);j++){const k=i*65536+j;if(!m.has(k))m.set(k,[]);m.get(k).push(s)}}
 for(const d of celdas.values())if(d){
  for(const r of d[4])for(let i=1;i<r.length;i++)meter(bandas,[...r[i-1],...r[i]],3)
  for(const [,pisos,,r] of d[1])for(let i=0,j=r.length-1;i<r.length;j=i++)meter(frentes,[...r[j],...r[i],pisos],11)
  for(const [t,x,z] of d[5]??[])if(t===2)paraderos.push([x,z])
 }
}
function enBanda(x,z){
 for(const [a,b,c,d] of bandas.get(floor(x/16)*65536+floor(z/16))??[]){
  const u=c-a,v=d-b,l=hypot(u,v);if(!l)continue
  const s=((x-a)*u+(z-b)*v)/l,o=(-(x-a)*v+(z-b)*u)/l
  if(s>-.3&&s<l+.3&&o>.3&&o<2.45)return true
 }
 return false
}
function frente(x,z){
 let d=99
 for(const [a,b,c,e] of frentes.get(floor(x/16)*65536+floor(z/16))??[])d=min(d,aSegmento(x,z,a,b,c,e)[0])
 return d
}
const ci=v=>round(v/LADO),ck=(i,j)=>(i+65536)*262144+j+131072
let inicios=[]
function costo(i,j){
 const k=ck(i,j);let c=suelo.get(k);if(c!==undefined)return c
 const x=i*LADO,z=j*LADO,d=espacio.calleCercana(x,z)[0]
 c=0
 // Lejos de toda vía solo se anda en la plazoleta donde cae el puente.
 if((d<6||inicios.some(p=>hypot(p.x-x,p.z-z)<(p.puente?32:100)))&&(d>=.12||enCebra(x,z))&&!solido(x,z)&&!bajoPuente(x,z)){
  if(d<.12||invasionTM(x,z,.12))c=enCebra(x,z)?1.2:0
  else if(interiorAutonorte(x,z))c=enCebra(x,z)?1.3:3
  else c=enBanda(x,z)?d<.45?1.5:1:d<7?2:3
 }
 suelo.set(k,c);return c
}
// Con aire a los lados: pegado a un muro, un árbol o el bordillo cuesta más.
let aire=new Map()
function precio(i,j){
 const k=ck(i,j);let c=aire.get(k);if(c!==undefined)return c
 c=costo(i,j)
 if(c){let n=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])n=max(n,!costo(i+a,j+b)?.8:!costo(i+2*a,j+2*b)?.35:0);c+=n}
 aire.set(k,c);return c
}
const esCalzada=(x,z)=>calzada(x,z,0)
// Montículo binario por coste, en arreglos.
const LADOS=820,TODAS=LADOS*LADOS,PRECIO=new Float32Array(TODAS),ANDADO=new Float32Array(TODAS),RECORRIDO=new Float32Array(TODAS),PADRE=new Int32Array(TODAS),HECHA=new Uint8Array(TODAS)
let hp=[],hv=[]
function mete(p,v){let i=hp.length;hp.push(p);hv.push(v);while(i){const q=i-1>>1;if(hp[q]<=p)break;hp[i]=hp[q];hv[i]=hv[q];i=q}hp[i]=p;hv[i]=v}
function saca(){
 const r=hv[0],p=hp.pop(),v=hv.pop(),n=hp.length
 if(n){let i=0;for(;;){let a=2*i+1;if(a>=n)break;if(a+1<n&&hp[a+1]<hp[a])a++;if(p<=hp[a])break;hp[i]=hp[a];hv[i]=hv[a];i=a}hp[i]=p;hv[i]=v}
 return r
}
const VEC=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]].map(([a,b])=>[a,b,hypot(a,b)*LADO])
// Inunda la calle desde un punto. Cada celda guarda cuánto se ha andado por el
// andén: el destino se mide desde que se termina de cruzar.
function calle(x,z,u,v){
 let i0=0,j0=0,dm=9
 for(let i=ci(x)-6;i<=ci(x)+6;i++)for(let j=ci(z)-6;j<=ci(z)+6;j++){
  const X=i*LADO-x,Z=j*LADO-z,d=hypot(X,Z)+max(0,-(X*u+Z*v))*3+abs(X*v-Z*u)*.7
  if(d<dm&&costo(i,j)){dm=d;i0=i;j0=j}
 }
 if(dm>8)return null
 PRECIO.fill(1e9);HECHA.fill(0);hp=[];hv=[]
 const oi=i0-LADOS/2,oj=j0-LADOS/2,o=(LADOS/2)*LADOS+LADOS/2,hechas=[]
 PRECIO[o]=ANDADO[o]=RECORRIDO[o]=0;PADRE[o]=-1;mete(0,o)
 const celda=k=>({i:oi+floor(k/LADOS),j:oj+k%LADOS,l:ANDADO[k],c:PRECIO[k],k,get p(){return PADRE[k]<0?null:celda(PADRE[k])}})
 while(hp.length){
  const k=saca();if(HECHA[k])continue;HECHA[k]=1
  const fi=floor(k/LADOS),fj=k%LADOS,qi=oi+fi,qj=oj+fj,c=PRECIO[k],l=ANDADO[k],s=RECORRIDO[k]
  hechas.push(celda(k))
  if(l>LARGO[1]+3||s>300||fi<3||fj<3||fi>LADOS-4||fj>LADOS-4)continue
  for(const [a,b,w] of VEC){
   const h=k+a*LADOS+b;if(HECHA[h])continue
   const p=costo(qi+a,qj+b);if(!p)continue
   const d=c+w*precio(qi+a,qj+b);if(PRECIO[h]<=d)continue
   if(a&&b){ // no cortar esquinas
    if(abs(a)+abs(b)===2?!costo(qi+a,qj)||!costo(qi,qj+b):abs(a)===2?!costo(qi+a/2,qj)||!costo(qi+a/2,qj+b):!costo(qi,qj+b/2)||!costo(qi+a,qj+b/2))continue
   }
   // Los primeros metros de separador antes de una cebra no cuentan como andén.
   PRECIO[h]=d;ANDADO[h]=p===1||p===1.5||p===2?l+w:p===1.2||p===1.3?l<9?0:l:l+w*.5
   RECORRIDO[h]=s+w;PADRE[h]=k;mete(d,h)
  }
 }
 return {hechas,desvio:dm}
}
// Hasta tres destinos por pie: un paradero, un frente de comercio o el andén
// que sigue, repartidos en direcciones y calles distintas.
function destinos(red,cuantos,e){
 const c=[]
 // Entre las plataformas de un portal solo hay separadores del patio.
 const patio=q=>e.portal&&q.i*LADO>e.caja[0]&&q.i*LADO<e.caja[2]&&q.j*LADO>e.caja[1]&&q.j*LADO<e.caja[3]
 for(const q of red.hechas){
  if(q.l<LARGO[0]||q.l>LARGO[1]||costo(q.i,q.j)!==1||(q.i+q.j)%3)continue
  const x=q.i*LADO,z=q.j*LADO,f=frente(x,z);if(f>10)continue
  let n=1.2-abs(q.l-92)/60-(q.c-q.l)/90+(f<4.5?.5:0)
  if(paraderos.some(p=>hypot(p[0]-x,p[1]-z)<6))n+=1.3
  c.push([n,q])
 }
 // Sin fachadas cerca (un humedal, un parque): el andén que sigue.
 if(!c.length)for(const q of red.hechas)if(q.l>=LARGO[0]&&q.l<=LARGO[1]&&costo(q.i,q.j)<=2&&(q.i+q.j)%3===0)c.push([-abs(q.l-92)/60-(q.c-q.l)/60,q])
 // Plazas y peatonales sin bordillo. Un separador sin ningún andén al alcance no es un destino.
 if(!c.length&&red.hechas.some(q=>costo(q.i,q.j)<=1.5))for(const q of red.hechas){const s=RECORRIDO[q.k];if(q.l>=14&&s>=45&&s<125&&(q.i+q.j)%3===0)c.push([-abs(s-90)/60-costo(q.i,q.j)*.4-1,q])}
 c.sort((a,b)=>b[0]-a[0])
 const r=[]
 for(const [,q] of c){
  if(patio(q))continue
  if(r.length>=cuantos)break
  if(r.some(o=>hypot(o.i-q.i,o.j-q.j)*LADO<48))continue
  // No más de la mitad del andén en común con otro destino.
  const mias=new Set();let t=q.k,n=0;while(t>=0){if(ANDADO[t]>0)n++;mias.add(t);t=PADRE[t]}
  if(r.some(o=>{let t=o.k,m=0;while(t>=0){if(ANDADO[t]>0&&mias.has(t))m++;t=PADRE[t]}return m>n*.55}))continue
  r.push(q)
 }
 return r
}
// ---- De celdas a línea -----------------------------------------------------------
const costoEn=(x,z)=>costo(ci(x),ci(z)),precioEn=(x,z)=>precio(ci(x),ci(z))
// Costo de ir derecho; infinito si algo estorba.
function derecho(a,b){
 const l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,ceil(l/.25));let s=0
 for(let i=0;i<=n;i++){
  const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n,p=precioEn(x,z);if(!p)return Infinity;s+=p
  // Entre dos celdas libres puede quedar un poste delgado.
  if(p>costoEn(x,z)&&solido(x,z,.2))return Infinity
 }
 return s/(n+1)*l
}
function linea(q){
 const c=[];while(q){c.push([q.i*LADO,q.j*LADO,q.c]);q=q.p}
 c.reverse()
 const r=[c[0]]
 for(let i=0;i<c.length-1;){
  let j=min(c.length-1,i+90)
  for(;j>i+1;j--)if(derecho(c[i],c[j])<=(c[j][2]-c[i][2])*1.04+.25)break
  r.push(c[j]);i=j
 }
 return r.map(p=>[p[0],p[1]])
}
// Medio ancho libre a cada lado de un tramo, para repartir a la gente.
function libre(a,b){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l;let w=1.3
 for(let s=min(.4,l/2);s<=l;s+=.5)for(const g of [-1,1])for(let o=.25;o<w+.01;o+=.25)if(!costoEn(a[0]+u*s-v*o*g,a[1]+v*s+u*o*g)){w=o-.25;break}
 return max(0,w)
}
// Corta la línea donde cambia el suelo: [x,z,medio ancho,suelo del tramo que sigue].
function conSuelo(p){
 const r=[]
 for(let i=0;i<p.length-1;i++){
  const a=p[i],b=p[i+1],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)continue
  const n=max(1,ceil(l/.2));let desde=0,tipo=esCalzada(a[0]+(b[0]-a[0])*.02,a[1]+(b[1]-a[1])*.02)?CALZADA:ANDEN
  const punto=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  // El ancho se mide por trechos: un árbol estrecha tres metros, no la cuadra.
  const cierra=(t,otro)=>{
   const L=(t-desde)*l
   if(L>.01){
    const m=max(1,round(L/3)),anchos=Array.from({length:m},(_,k)=>libre(punto(desde+(t-desde)*k/m),punto(desde+(t-desde)*(k+1)/m)))
    for(let k=0,previo=-1;k<m;k++)if(k===0||abs(anchos[k]-previo)>.26||anchos[k]<previo){previo=anchos[k];r.push([...punto(desde+(t-desde)*k/m),previo,tipo])}
   }
   desde=t;tipo=otro
  }
  for(let k=1;k<n;k++){const [x,z]=punto((k+.5)/n),t=esCalzada(x,z)?CALZADA:ANDEN;if(t!==tipo&&(k/n-desde)*l>=.6&&(1-k/n)*l>=.3)cierra(k/n,t)}
  cierra(1,tipo)
 }
 r.push([...p.at(-1),r.at(-1)?.[2]??.5,ANDEN]);return r
}
// ---- Estaciones ---------------------------------------------------------------------
const abiertas=estacionesTM.filter(e=>e.abierta&&(!solo||e.nombre.includes(solo)))
await redPuentes(abiertas.flatMap(e=>e.entradas.filter(q=>q[4]).map(q=>({e,q}))))
// Con --solo se rehacen esas estaciones y con --sigue solo las que faltan; el resto se conserva.
const antes=solo||sigue?(await import('../../dist/caminosTM.js').catch(()=>({caminosTM:{}}))).caminosTM:{}
if(!sigue)for(const e of abiertas)delete antes[e.id]
async function escribir(){
 const filas=Object.entries({...antes,...salida}).map(([id,l])=>` ${id}:${JSON.stringify(l)}`)
 const destino=new URL('../../dist/caminosTM.js',import.meta.url)
 await writeFile(destino,`// Generado por source/transmilenio/caminos.mjs. © colaboradores de OpenStreetMap (ODbL).
// Caminos a pie entre cada estación y la calle: {id:[[boca,ramas],...]}. Una rama es
// [rama de la que nace o -1, fin, puntos]; fin es 0 si sigue en otras, 1 si llega
// a un destino en la ciudad y 2+j si entra por la boca j de la misma estación;
// cada punto,
// x y z en decímetros desde el ancla de la estación y medio ancho libre (dm)×4 +
// suelo del tramo que sigue: 0 estación, 1 puente, 2 andén, 3 calzada con cebra.
export const caminosTM={
${filas.join(',\n')}
}
`)
}
const salida={},informe=[]
for(const e of abiertas){
 if(sigue&&antes[e.id])continue
 if(informe.length%12===11)await escribir()
 const pies=[],filas=[],nota=[]
 for(const [i,q] of e.entradas.entries()){
  const o=[sin(q[2]),-cos(q[2])],dentro=[q[0]-o[0]*.6,q[1]-o[1]*.6],hw=max(.3,q[3]/2-.45),ramas=[[-1,[[...dentro,hw,ESTACION],[q[0],q[1],hw,q[4]?PUENTE:ANDEN]]]]
  // La estación va sobre un puente: se sale por arriba y la calle empieza donde el tablero llega al suelo.
  const arriba=!q[4]&&salidasElevadas[e.id]
  if(arriba){
   const [a,b]=arriba.slice(-2),l=hypot(b[0]-a[0],b[1]-a[1]);ramas.push([0,arriba.map(([x,z,,w,k])=>[x,z,w,k])])
   pies.push({ramas,padre:1,x:b[0],z:b[1],u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,ancho:b[3],cuantos:4});filas.push({i,ramas,puente:0});continue
  }
  if(!q[4]){pies.push({ramas,padre:0,x:q[0],z:q[1],u:o[0],v:o[1],ancho:hw,cuantos:4});filas.push({i,ramas,puente:0});continue}
  const pieza=e.piezas[q[5]],meta=nodos.filter(n=>hypot(n.x-q[0],n.z-q[1])<.14).sort((a,b)=>hypot(a.x-q[0],a.z-q[1])-hypot(b.x-q[0],b.z-q[1]))[0]
  if(!meta){nota.push(`${i}: sin puente en la red`);continue}
  const [D,previo]=corto(meta)
  const lado=n=>(n.x-q[0])*cos(e.a)+(n.z-q[1])*sin(e.a)>0
  let s=[...D.keys()].filter(n=>n!==meta&&n.punta&&n.y-altura(n.x,n.z)<.45).sort((a,b)=>D.get(a)-D.get(b))
  // Hasta dos pies por costado de la avenida, sin rodeos.
  const elegidos=[];for(const l of [true,false]){const m=s.filter(n=>lado(n)===l);for(const n of m)if(elegidos.filter(o=>lado(o)===l).length<2&&D.get(n)<D.get(m[0])*1.7+30&&!elegidos.some(o=>hypot(o.x-n.x,o.z-n.z)<4))elegidos.push(n)}
  if(!elegidos.length){
   // El puente solo une plataformas: es el transbordo hasta la otra boca.
   const otras=e.entradas.map((o,j)=>({o,j})).filter(({o,j})=>j!==i&&o[4]&&e.piezas[o[5]].grupo!==pieza.grupo).map(({o,j})=>({o,j,n:[...D.keys()].filter(n=>hypot(n.x-o[0],n.z-o[1])<.14)[0]})).filter(o=>o.n).sort((a,b)=>D.get(a.n)-D.get(b.n))
   for(const {o,j,n} of otras.slice(0,2)){
    const pts=[];for(let m=n;m!==meta;m=previo.get(m)){const p=previo.get(m),w=m.v.filter(q=>q[0]===p).reduce((t,q)=>max(t,q[2]),0)/2-.315;pts.unshift([p.x,p.z,max(.2,w),PUENTE])}
    ramas.push([0,[...pts,[o[0],o[1],max(.3,o[3]/2-.45),ESTACION],[o[0]-sin(o[2])*.6,o[1]+cos(o[2])*.6,.5,ESTACION]],2+j])
   }
   nota.push(`${i}: el puente solo llega a otra plataforma (${ramas.length-1} transbordos)`)
   if(ramas.length>1)filas.push({i,ramas,puente:1})
   continue
  }
  // Los caminos comparten tronco: se arma el árbol y se parte donde divergen.
  const hijos=new Map();for(const n of elegidos)for(let m=n;m!==meta;m=previo.get(m)){const p=previo.get(m);if(!hijos.has(p))hijos.set(p,new Set());hijos.get(p).add(m)}
  const fila={i,ramas,puente:1};filas.push(fila)
  const baja=(n,padre)=>{
   for(const h of hijos.get(n)??[]){
    const pts=[];let a=n,b=h
    const ancho=(a,b)=>max(.2,a.v.filter(q=>q[0]===b).reduce((m,q)=>max(m,q[2]),0)/2-.065-.25)
    for(;;){pts.push([a.x,a.z,ancho(a,b),PUENTE]);const s=hijos.get(b);a=b;if(!s||s.size!==1||elegidos.includes(b))break;b=[...s][0]}
    pts.push([a.x,a.z,pts.at(-1)[2],PUENTE])
    // Sobran los puntos en línea recta: la cota la da el piso en el juego.
    for(let k=pts.length-2;k>0;k--){const [p,q,r]=[pts[k-1],pts[k],pts[k+1]];if(abs(p[2]-q[2])<.02&&aSegmento(q[0],q[1],p[0],p[1],r[0],r[1])[0]<.03)pts.splice(k,1)}
    const id=ramas.push([padre,pts])-1
    if(elegidos.includes(a)){const c=previo.get(a),l=hypot(a.x-c.x,a.z-c.z);pies.push({ramas,padre:id,x:a.x,z:a.z,u:(a.x-c.x)/l,v:(a.z-c.z)/l,ancho:pts.at(-1)[2],puente:true,cuantos:elegidos.length>2?2:3})}
    baja(a,id)
   }
  }
  baja(meta,0)
 }
 const xs=pies.map(p=>p.x),zs=pies.map(p=>p.z)
 if(pies.length)await cargarZona(min(...xs)-190,min(...zs)-190,max(...xs)+190,max(...zs)+190)
 indexar();inicios=pies
 let puente=0,nivel=0,destinosN=0
 for(const p of pies){
  const red=calle(p.x+p.u*.5,p.z+p.v*.5,p.u,p.v),l=red?destinos(red,p.cuantos,e):[]
  if(!l.length&&!p.puente&&red){
   // Sin calle a la mano, queda pasar a la plataforma del frente.
   for(const [j,o] of e.entradas.entries())if(!o[4]&&hypot(o[0]-p.x,o[1]-p.z)>2){
    const X=o[0]+sin(o[2])*.8,Z=o[1]-cos(o[2])*.8,q=red.hechas.filter(q=>hypot(q.i*LADO-X,q.j*LADO-Z)<1.2).sort((a,b)=>a.c-b.c)[0]
    if(!q)continue
    const t=conSuelo([[p.x,p.z],...linea(q),[o[0],o[1]]]);t.pop()
    p.ramas.push([p.padre,[...t,[o[0],o[1],.8,ESTACION],[o[0]-sin(o[2])*.6,o[1]+cos(o[2])*.6,.5,ESTACION]],2+j]);p.transbordo=true
   }
   if(p.transbordo)nota.push(`boca ${p.x.toFixed(0)},${p.z.toFixed(0)}: solo transbordo`)
  }
  if(!l.length){nota.push(`${p.puente?'pie de puente':'boca a ras'} ${p.x.toFixed(0)},${p.z.toFixed(0)}: ${red?`solo ${round(red.hechas.reduce((m,q)=>max(m,q.l),0))} m de andén`:'sin salida libre'}`);p.muerto=true;continue}
  p.puente?puente++:nivel++;destinosN+=l.length
  for(const q of l)p.ramas.push([p.padre,conSuelo([[p.x,p.z],...linea(q)]),1])
 }
 // Fuera las ramas de puente que no llevan a ningún destino.
 const listas=[]
 for(const f of filas){
  const sirve=f.ramas.map(r=>!!r[2]);for(let k=f.ramas.length;k--;)if(sirve[k]&&f.ramas[k][0]>=0)sirve[f.ramas[k][0]]=true
  if(!sirve[0])continue
  const nuevo=[];let n=0;f.ramas.forEach((r,k)=>{nuevo[k]=sirve[k]?n++:-1})
  listas.push([f.i,f.ramas.filter((r,k)=>sirve[k]).map(([p,pts,fin])=>[p<0?-1:nuevo[p],fin??0,pts.flatMap(([x,z,w,k])=>[round((x-e.x)*10),round((z-e.z)*10),min(13,round(w*10))*4+k])])])
 }
 if(listas.length)salida[e.id]=listas
 informe.push({id:e.id,nombre:e.nombre,puente,nivel,destinos:destinosN,bocas:listas.length+'/'+e.entradas.length,nota})
 if(detalle||nota.length)console.log(e.id,e.nombre,'puente',puente,'nivel',nivel,'destinos',destinosN,nota.join(' | '))
}
console.log({estaciones:abiertas.length,conPuente:informe.filter(f=>f.puente).length,conCebra:informe.filter(f=>f.nivel).length,sinNada:informe.filter(f=>!f.destinos).map(f=>f.nombre)})
await escribir()
