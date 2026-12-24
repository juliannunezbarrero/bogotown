// node source/universidades/externado.mjs
// Escaleras y muros de contención del Externado, calculados sobre el relieve. Escribe
// dist/universidadesCandelariaDatos.js. Es idempotente; se corre otra vez si cambia el suelo del campus.
// Huellas: OSM y ortofoto 2017 del catastro. Cotas en metros sobre 2550, las del juego.
import {readFileSync,writeFileSync} from 'node:fs'
const dist=new URL('../../dist/',import.meta.url),vieja=globalThis.fetch
globalThis.fetch=async r=>new Response(readFileSync(new URL(String(r).split('?')[0],dist)))
const {altura,cargarPagina}=await import(dist+'relieve.js')
for(let x=2300;x<=2900;x+=200)for(let z=8400;z<=9100;z+=200)await cargarPagina(x,z)
const {hypot,ceil,floor,max,min,round,atan2}=Math,ALTO=.16,LIBRE=.24
// Pisos planos: [nombre, cota, anillo, acabado].
const pisos=[
 ['plazoletaNorte',105.2,[[2573.2,8838.2],[2582.4,8834.6],[2583.6,8837.6],[2580.2,8842.5],[2586.4,8857.2],[2583.5,8866],[2582,8873.5],[2571.2,8876.8],[2568.6,8872.4],[2573.4,8860.4],[2564.9,8840.9]],'laja'],
 ['empalme12',104.64,[[2580,8828.7],[2583.2,8827.4],[2581.9,8831.3],[2578,8831.3],[2578.6,8829.2]],'laja'],
 ['descansoBajoHI',131.96,[[2610.7,8611.4],[2612.7,8609.4],[2613.8,8610.4],[2613.8,8612.6],[2611,8612.6]],'plaza'],
 ['terrazaE',105.2,[[2541.6,8844],[2563.4,8835.9],[2573.4,8860.4],[2568.6,8872.4],[2556.5,8844.6],[2544,8850.5]],'gres'],
 ['terrazaSurE',105.2,[[2568.6,8872.4],[2571.2,8876.8],[2560.5,8898],[2556.2,8896.6]],'gres'],
 ['pisoA',107.36,[[2584.6,8841.1],[2586.3,8839.6],[2583.3,8832.2],[2587.4,8830.3],[2601.9,8864.6],[2595.4,8867.5]],'gres'],
 ['patioG',109.6,[[2545,8791.5],[2566.6,8783],[2569.4,8790.6],[2549.4,8798.3]],'gres'],
 ['plazoletaHI',138.95,[[2613.9,8617.4],[2617.6,8612.4],[2630.3,8608.6],[2631.1,8600.4],[2643.7,8601.9],[2645,8612],[2645.4,8636.4],[2637,8640.3],[2613.9,8640.5]],'plaza'],
 ['altoHI',140.23,[[2645,8612],[2651.4,8611.9],[2651.4,8637.2],[2645.4,8636.4]],'plaza'],
 ['descansoHI',138.95,[[2610.9,8637.2],[2613.9,8637.2],[2613.9,8640.5],[2610.9,8640.5]],'plaza']
]
// Escaleras: [nombre, ancho, eje, cotas de los extremos o null para seguir el suelo, acabado, tramos a lo ancho].
const escaleras=[
 ['calle12',9.4,[[2531.1,8842.4],[2602.5,8815.2]],null,'calle'],
 ['accesoPlazoleta',3.8,[[2580,8831.2],[2579.8,8837]],[104.64,105.2],'laja'],
 // Gradas al pie del Edificio A: suben de la plazoleta al piso cubierto, por tramos porque el suelo cae al sur.
 ['gradasA1',9,[[2577.7,8847.6],[2583.4,8845.2]],[105.2,107.36],'ladrillo'],
 ['gradasA2',9,[[2581.3,8855.9],[2587,8853.5]],[105.2,107.36],'ladrillo'],
 ['gradasA3',10,[[2585.6,8864.4],[2591,8862.1]],[105.6,107.36],'ladrillo'],
 ['surPlazoleta',4.4,[[2575.5,8875],[2571.4,8888]],[105.2,102.74],'laja'],
 ['costadoE',3.4,[[2535,8899.2],[2555.2,8906.8]],null,'ladrillo'],
 ['pasoG',4,[[2586.6,8819.2],[2571.6,8781.4]],null,'ladrillo'],
 ['orquideas1',3,[[2603,8811.2],[2616,8808.7]],null,'laja'],
 ['orquideas2',3,[[2616,8808.7],[2635.3,8809.1]],null,'laja'],
 ['orquideas3',3,[[2635.3,8809.1],[2653.2,8802.6]],null,'laja'],
 ['orquideas4',3,[[2653.2,8802.6],[2664.6,8796.7]],null,'laja'],
 ['caminoSur',2.2,[[2611.4,8822],[2628.6,8864]],null,'durmiente'],
 ['subidaHI',3.2,[[2597.2,8597.6],[2611.6,8611]],null,'plaza'],
 ['muroHI',2.8,[[2612.4,8612.2],[2612.4,8637.2]],[132.06,138.95],'plaza'],
 ['gradasHI',21,[[2641.6,8624],[2645.2,8624]],[138.95,140.23],'plaza']
]
const tramos=[]
for(const [nombre,w,[a,b],cotas,acabado] of escaleras){
 const L=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]]
 const suelo=u=>{let m=-1e9;for(let v=-w/2;v<=w/2+.01;v+=w/ceil(w/.6))m=max(m,altura(a[0]+d[0]*u+n[0]*v,a[1]+d[1]*u+n[1]*v));return m}
 const k=[]
 if(cotas){
  const N=max(1,round(Math.abs(cotas[1]-cotas[0])/ALTO)),alza=(cotas[1]-cotas[0])/N
  for(let i=0;i<N;i++){
   const u=i*L/N,y=cotas[0]+alza*(alza>0?i+1:i)
   for(const q of [u,u+L/N])if(suelo(q)>y-.05)console.log('asoma el suelo en',nombre,'u',q.toFixed(1),(suelo(q)-y).toFixed(2))
   k.push([u,y])
  }
 }else{
  const sube=suelo(L)>suelo(0),P=.05,N=ceil(L/P),q=[]
  for(let i=0;i<=N;i++)q.push(ceil((suelo(min(L,i*P))+LIBRE)/ALTO)*ALTO)
  if(sube)for(let i=1;i<=N;i++)q[i]=max(q[i],q[i-1]);else for(let i=N;i--;)q[i]=max(q[i],q[i+1])
  // La huella cubre el suelo hasta donde empieza la siguiente.
  for(let i=0;i<=N;i++)if(!k.length||Math.abs(q[i]-k.at(-1)[1])>.01)k.push([max(0,(i-(sube?1:0))*P),q[i]])
  k[0][0]=0
 }
 const huella=min(...k.slice(1).map((q,i)=>q[0]-k[i][0]));console.log(nombre,'L',L.toFixed(1),'peldaños',k.length,'de',k[0][1].toFixed(2),'a',k.at(-1)[1].toFixed(2),'huella mínima',huella.toFixed(2))
 tramos.push([nombre,acabado,+w.toFixed(2),a,b,k.map(q=>q.map(v=>round(v*100)/100))])
}
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[u,v]=p[j];if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c}return c}
function piso(x,z){
 let y=null
 for(const [,c,p] of pisos)if(dentro(p,x,z))y=max(y??-1e9,c)
 for(const [,,w,a,b,k] of tramos){
  const L=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,u=(x-a[0])*dx+(z-a[1])*dz,v=(z-a[1])*dx-(x-a[0])*dz
  if(u<0||u>L||Math.abs(v)>w/2)continue
  let c=k[0][1];for(const q of k)if(q[0]<=u)c=q[1]
  y=max(y??-1e9,c)
 }
 return y
}
for(const [n,c,p] of pisos){let m=-1e9;for(let i=0;i<p.length;i++)for(let t=0;t<1;t+=.1){const q=p[(i+1)%p.length];m=max(m,altura(p[i][0]+(q[0]-p[i][0])*t,p[i][1]+(q[1]-p[i][1])*t))}
 let e=0;for(let x=min(...p.map(q=>q[0]));x<max(...p.map(q=>q[0]));x+=.5)for(let z=min(...p.map(q=>q[1]));z<max(...p.map(q=>q[1]));z+=.5)if(dentro(p,x,z))e=max(e,altura(x,z)-c)
 console.log(n,c,'suelo al borde',m.toFixed(2),'asoma',e.toFixed(2))}
// Antepechos: donde el borde de un piso o de una escalera cae más de 70 cm.
const muros=[]
function borde(a,b,fuera,cota,caida=.7){
 const L=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,round(L/1)),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L
 let ini=null
 for(let i=0;i<=N;i++){
  let cae=false
  if(i<N){const u=(i+.5)*L/N,x=a[0]+dx*u+fuera[0]*.55,z=a[1]+dz*u+fuera[1]*.55,y=cota(u);const o=piso(x,z)??altura(x,z);cae=y-o>caida}
  if(cae&&ini===null)ini=i*L/N
  if(!cae&&ini!==null){
   const f=i*L/N,p=[a[0]+dx*ini,a[1]+dz*ini],q=[a[0]+dx*f,a[1]+dz*f]
   muros.push([...p,...q,cota(ini+.01),cota(f-.01)].map(v=>round(v*100)/100));ini=null
  }
 }
}
for(const [nombre,c,p] of pisos){
 const s=Math.sign(p.reduce((t,[x,z],i)=>t+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))
 p.forEach((a,i)=>{const b=p[(i+1)%p.length],L=hypot(b[0]-a[0],b[1]-a[1]);borde(a,b,[s*(b[1]-a[1])/L,-s*(b[0]-a[0])/L],()=>c,nombre==='descansoBajoHI'?1.1:.7)})
}
for(const [,,w,a,b,k] of tramos){
 const L=hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]],c=u=>{let y=k[0][1];for(const q of k)if(q[0]<=u)y=q[1];return y}
 for(const g of [-1,1])borde([a[0]+n[0]*g*w/2,a[1]+n[1]*g*w/2],[b[0]+n[0]*g*w/2,b[1]+n[1]*g*w/2],[n[0]*g,n[1]*g],c)
}
console.log('antepechos',muros.length)
const j=v=>JSON.stringify(v)
writeFileSync(new URL('universidadesCandelariaDatos.js',dist),`// Generado por source/universidades/externado.mjs. No editar a mano.
// Pisos planos [nombre, cota, anillo, acabado], escaleras [nombre, acabado, ancho, inicio, fin, [[avance, cota]...]]
// y antepechos [x0, z0, x1, z1, cota inicial, cota final] del Externado.
export const pisos=${j(pisos)}
export const tramos=${j(tramos)}
export const antepechos=${j(muros)}
`)
globalThis.fetch=vieja
process.exit(0)
