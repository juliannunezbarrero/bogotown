// Avenida Ciudad de Cali, de Suba a Bosa: separadores, muro de concreto, franjas de pasto, ladrillo y asfalto a
// los lados, hileras de árboles, barandas del puente del humedal y los frentes que se reconocen.
import {altura as relieve,cargarPagina} from './relieve.js'
import {bandas,clases,contornos,copas,eje,muros,pasto,rojo,sueltos} from './caliSeparador.js'
import {franjas,hileras} from './caliFranjas.js'
import {barandas,sobraSendero,torres} from './caliDatos.js'
import {alEje} from './caliEje.js'
import {dibujarFrentes,sustituye} from './caliFrentes.js'
const {abs,atan2,ceil,floor,hypot,max,min}=Math
export {sustituye}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// Punto a s metros de Suba y o metros del centro; o positivo al oriente.
export function enEje(s,o){const i=min(eje.length-2,floor(s/20)),a=eje[i],b=eje[i+1],t=s/20-i,l=hypot(b[0]-a[0],b[1]-a[1]);return [a[0]+(b[0]-a[0])*t+(b[1]-a[1])/l*o,a[1]+(b[1]-a[1])*t-(b[0]-a[0])/l*o]}
const partir=(a,b,paso)=>{const n=ceil(hypot(b[0]-a[0],b[1]-a[1])/paso),p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return Array.from({length:n},(_,k)=>[p(k/n),p((k+1)/n)])}
const porCelda=l=>{const m=new Map();for(const q of l){const k=celdaDe((q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2);m.has(k)?m.get(k).push(q):m.set(k,[q])}return m}
// Muro New Jersey y barandas, en tramos cortos que siguen el terreno; cada uno es de la celda donde cae su centro.
const tramosMuro=porCelda(muros.flatMap(q=>q.slice(1).flatMap((b,i)=>partir(q[i],b,9))))
const tramosBaranda=porCelda(barandas.flatMap(([a,b,o,e,c])=>{const n=ceil((b-a)/5),p=i=>enEje(a+(b-a)*i/n,o+(e-o)*i/n);return Array.from({length:n},(_,i)=>[p(i),p(i+1),c])}))
const huellas=torres.map(([id,pisos,q])=>{const r=q.map(([s,o])=>enEje(s,o).map(v=>Math.round(v*10)/10));return [id,pisos,r,celdaDe(r.reduce((s,p)=>s+p[0]/4,0),r.reduce((s,p)=>s+p[1]/4,0))]})
// Puente sobre el brazo del humedal Juan Amarillo: ni pasto ni árboles.
const PUENTE=[3716,3814],enPuente=(x,z)=>{const [d,,,s]=alEje(x,z);return d<21&&s>PUENTE[0]&&s<PUENTE[1]}
// --- Separadores (source/cali/separador.py) ---
const islas=[...contornos,...bandas].map((r,n)=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<r.length;i+=2){a=min(a,r[i]);b=max(b,r[i]);c=min(c,r[i+1]);d=max(d,r[i+1])}return {r,a,b,c,d,clase:clases[n],banda:n>=contornos.length}})
const islasDe=new Map()
for(const q of islas)for(let i=floor((q.a+128)/256);i<=floor((q.b+128)/256);i++)for(let j=floor((q.c+243)/256);j<=floor((q.d+243)/256);j++){const k=i+'_'+j;islasDe.has(k)?islasDe.get(k).push(q):islasDe.set(k,[q])}
// Ancho del contorno que pasa por el punto, medido sobre el eje más atravesado a su borde y proyectado a la perpendicular.
function ancho(r,x,z){
 let w=1e9,K=1e9,dentro=false
 for(const e of [0,1]){
  const p=e?z:x,q=e?x:z;let lo=-1e9,hi=1e9,k=0,s=false
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i+e],b=r[j+e];if((a>p)===(b>p))continue;const t=(p-a)/(b-a),y=r[i+1-e]+(r[j+1-e]-r[i+1-e])*t;if(y>q){s=!s;hi=min(hi,y)}else if(y>lo){lo=y;k=(r[j+1-e]-r[i+1-e])/(b-a)}}
  if(!e)dentro=s;if(s&&abs(k)<K){K=abs(k);w=(hi-lo)/hypot(1,k)}
 }
 return dentro?w-1:-1
}
// Lo pregunta ciudad.js por cada losa del borde: cuánto entra el separador desde el sardinel. Positivo, pasto; negativo, piso duro:
// concreto o, frente a Plaza Imperial, ladrillo. Entre dos calzadas es medio separador; en una banda junto a TransMilenio, todo su ancho.
const deLadrillo=s=>s>860&&s<1250
export function separadorVerde(x,z){
 for(const q of islasDe.get(celdaDe(x,z))??[]){
  if(x<q.a||x>q.b||z<q.c||z>q.d)continue
  const w=ancho(q.r,x,z);if(w<0)continue
  const v=min(2.57,max(q.clase===3?.24:.36,q.banda?w:w/2+.06)),s=q.clase?0:alEje(x,z)[3]
  return q.clase||s>PUENTE[0]&&s<PUENTE[1]||deLadrillo(s)?-v:v
 }
 return 0
}
separadorVerde.duro=(x,z)=>deLadrillo(alEje(x,z)[3])?['pavers',0xc8a693,2.08]:undefined
// Andén en ladrillo donde se ve así en la calle y en la aérea; en lo demás, losa. Sin sardineles de colores ni baldosa ajedrezada en la avenida.
const ladrillo=[[0,3730],[5200,5840],[6900,7140],[20650,23540]]
separadorVerde.sinPintar=(x,z)=>{const [d,,m,s]=alEje(x,z);return d>=m?0:d<m-9.5?2:ladrillo.some(([a,b])=>s>a&&s<b)?3:2}
const pisoDe={P:[1],L:[5],A:[5,'asfalto'],R:[5,'recebo']}
export const celdasCali=[...new Set([...islasDe.keys(),...Object.keys(franjas),...Object.keys(sueltos),...tramosMuro.keys(),...tramosBaranda.keys(),...huellas.map(h=>h[3]),...eje.filter(Boolean).map(p=>celdaDe(p[0],p[1])),
 // Celdas donde sólo cae un frente.
 '-32_-18','-24_-7','-27_12','-30_30','-31_31','-31_32','-32_34','-38_47','-28_18'])]
const mias=new Set(celdasCali)
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const aLinea=(p,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t))}return m}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
export function arboladoOnce(id,d){
 if(!mias.has(id)||d[2].some(z=>z[3]==='cali'))return
 // Corre antes de pasar los bordes a metros: los retazos se buscan en decímetros.
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 d[2]=d[2].filter(z=>!(z[0]>=6&&z[0]<=8&&sobraSendero.some(l=>z[1].every(p=>aLinea(p,l)<1.6))))
 const duros=(franjas[id]??[]).filter(f=>f[0]==='A').map(f=>f[1])
 d[3]=d[3].filter(([x,z])=>!sobraSendero.some(l=>aLinea([x,z],l)<2.4)&&!duros.some(r=>dentro(r,x,z))&&!enPuente(x,z))
 let k=0;for(const q of [...copas[id]??[],...hileras[id]??[]])if(!d[3].some(([x,z])=>(x-q[0])**2+(z-q[1])**2<9)&&!enPuente(q[0],q[1])&&!sobraSendero.some(l=>aLinea(q,l)<2.6))d[3].push([...q,k++%4?2:1])
 for(const [p,r,desde] of franjas[id]??[]){const [t,m]=pisoDe[p];d[2].push([t,r,m,desde])}
 for(const [t,pisos,r,k] of huellas)if(k===id)d[1].push([t,pisos,1,r.map(p=>[...p]),[0,1,2,3]])
 d[2].push([5,[],'mapa','cali'])
}
export function obstaculosTerrazas(id,rect){
 for(const [a,b] of tramosMuro.get(id)??[])rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.6,atan2(b[1]-a[1],b[0]-a[0]))
 for(const [a,b] of tramosBaranda.get(id)??[])rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.2,atan2(b[1]-a[1],b[0]-a[0]))
}
function* pisos(b,id,n,T){
 const color=c=>new T.Color(c),cara=(m,r,y,c,rep)=>{const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],y,r[i+1]]);for(let k=2;k<p.length;k++){const q=[p[0],p[k-1],p[k]];if((q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0])>0)q.reverse();b.face(m,q,c,q.flatMap(([x,,z])=>[x/rep,z/rep]))}}
 for(const [,,r] of sueltos[id]??[])cara('road',r,.181,color(0xbcbcbf),6.3)
 if(!n)return
 const verde=color(0x99c67c),lad=color(0xc8a693),losa=color(0xcfcabc);for(const r of pasto[id]??[])if(enPuente(r[0],r[1]))cara('paving',r,.262,losa,2.9);else cara('grass',r,.262,verde,5.8);for(const r of rojo[id]??[])cara('pavers',r,.262,lad,2.08);yield
}
// Perfil de cada tramo: pares [desplazamiento, alto] de un lado al otro, con y sobre el terreno de cada extremo.
function perfil(b,a,e,puntos,c){
 const l=hypot(e[0]-a[0],e[1]-a[1]),u=(e[0]-a[0])/l,v=(e[1]-a[1])/l,P=(p,[o,y])=>[p[0]-v*o,y,p[1]+u*o]
 for(let i=1;i<puntos.length;i++)b.face('solid',[P(e,puntos[i-1]),P(a,puntos[i-1]),P(a,puntos[i]),P(e,puntos[i])],Array.isArray(c)?c[i-1]:c)
}
const NJ=[[-.3,.1],[-.27,.28],[-.1,.5],[-.08,.95],[.08,.95],[.1,.5],[.27,.28],[.3,.1]],NJlejos=[[-.24,.1],[-.09,.95],[.09,.95],[.24,.1]]
function* cercas(b,id,n,T){
 if(!n)return
 let k=0
 for(const [a,e] of tramosMuro.get(id)??[]){const c=['#a5a39b','#9b9991','#aaa79f'][k++%3];perfil(b,a,e,n===2?NJ:NJlejos,new T.Color(c))}
 yield
 if(n<2)return
 const gris=new T.Color('#a19e95')
 for(const [a,e,c] of tramosBaranda.get(id)??[]){
  const C=new T.Color(c);perfil(b,a,e,[[-.14,.1],[-.14,.48],[.14,.48],[.14,.1]],gris)
  for(const y of [.72,1.08])perfil(b,a,e,[[-.05,y],[-.05,y+.1],[.05,y+.1],[.05,y],[-.05,y]],C)
  for(const t of [.02,.5]){const x=a[0]+(e[0]-a[0])*t,z=a[1]+(e[1]-a[1])*t,l=hypot(e[0]-a[0],e[1]-a[1]),q=[x+(e[0]-a[0])/l*.14,z+(e[1]-a[1])/l*.14];perfil(b,[x,z],q,[[-.08,.48],[-.08,1.22],[.08,1.22],[.08,.48]],C);for(const [p,s] of [[[x,z],1],[q,-1]]){const u=(e[0]-a[0])/l,v=(e[1]-a[1])/l;const f=[[p[0]-v*.08*s,.48,p[1]+u*.08*s],[p[0]+v*.08*s,.48,p[1]-u*.08*s],[p[0]+v*.08*s,1.22,p[1]-u*.08*s],[p[0]-v*.08*s,1.22,p[1]+u*.08*s]];b.face('solid',f,C)}}
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!mias.has(t.id))return
 yield* pisos(b,t.id,n,T)
 yield* cercas(b,t.id,n,T)
 yield* dibujarFrentes(b,n,d,altura,T)
}
