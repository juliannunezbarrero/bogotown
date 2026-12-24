// Logos de los centros comerciales que faltaban, en vector: contornos y trazos propios, medidos sobre las vistas de calle. Mismo formato de almacenesMarcas.js: logo(n) → [color, puntos, capa], con y hacia
// arriba, centrado en x y apoyado en y=0. n: 2 trae todo; 1 y 0 dejan placas y figuras sin letras.
import {cinta,arco,frase,palabra,mover,inclinar,placa,disco} from './almacenesMarcas.js'
// Letras que faltan en frase(): z, j, v y las tildes.
const propias={
 z:(w,x,g)=>[[[0,x-g],[w*.86,x-g],[w*.86,x],[0,x]],[[0,0],[w*.86,0],[w*.86,g],[0,g]],[[0,g*.9],[g*1.25,g*.9],[w*.86,x-g*.9],[w*.86-g*1.25,x-g*.9]]],
 j:(w,x,g)=>[[[g*.9,-x*.3],[g*1.9,-x*.3],[g*1.9,x],[g*.9,x]],[[0,-x*.42],[g*1.5,-x*.42],[g*1.9,-x*.3],[0,-x*.42+g*.8]],[[g*.9,x*1.18],[g*1.9,x*1.18],[g*1.9,x*1.18+g],[g*.9,x*1.18+g]]],
 v:(w,x,g)=>[[[0,x],[w*.44,0],[w*.44+g*.5,g*.3],[g*1.15,x]],[[w*.88,x],[w*.88-g*1.15,x],[w*.44-g*.35,g*.3],[w*.44+g*.35,0]]]
}
/** Un renglón de palo seco, con z, j, v, á, é y ñ. De lejos queda en una sola franja del mismo largo. */
export function renglon(t,color,{w,x,g,aire=g*.6,H=x*1.42},n=2){
 let u=0;const o=[]
 for(const c of t){
  if(c===' '){u+=w*.6;continue}
  const base={á:'a',é:'e',ñ:'n'}[c]??c,p=propias[base]?.(w,x,g)??frase(base,color,{w,x,g,H}).map(q=>q[1]),X=p.flat().map(q=>q[0]),a=Math.min(...X),b=Math.max(...X)
  for(const q of p)o.push([color,q.map(([s,r])=>[s-a+u,r])])
  if(c==='é'||c==='á')o.push([color,[[u+w*.4,x*1.16],[u+w*.4+g,x*1.16],[u+w*.62+g,x*1.5],[u+w*.62,x*1.5]]])
  if(c==='ñ')o.push([color,[[u+w*.12,x*1.2],[u+w*.8,x*1.26],[u+w*.8,x*1.26+g*.8],[u+w*.12,x*1.2+g*.8]]])
  u+=b-a+aire
 }
 const m=(u-aire)/2
 return n<2?[placa(color,-m,m,x*.3,x*.72)]:o.map(([c,p])=>[c,p.map(([s,r])=>[s-m,r])])
}
const plano=(l,z)=>mover(l,0,0,1,z)
/** Altavista Centro Comercial: nueve discos y nombre blanco sobre azul. Mide 11 × 5. */
export function logoAltavista(n=2){
 const o=[placa('#2446b0',-5.5,5.5,0,5)],N='#e8963a',A='#3f86d8',V='#8fcf3f',R='#cf6fae'
 for(const [i,c] of [N,A,A,A,V,R,V,V,V].entries())o.push(...disco(c,-4.75+(i%3)*.98,4.05-(i/3|0)*1.12,.44,n===2?14:4,1))
 o.push(...mover(renglon('ltavista','#f3f4f5',{w:.72,x:.84,g:.24,aire:.09},n),2.05,2.1,1,1),['#f3f4f5',[[-2,2.1],[-1.62,2.1],[-.62,3.9],[-1.05,3.9]],1],['#f3f4f5',[[-.92,3.9],[-.55,3.9],[-.42,2.1],[-.8,2.1]],1],...(n===2?[['#f3f4f5',[[-1.6,2.5],[-.6,2.5],[-.6,2.8],[-1.45,2.8]],1]]:[]))
 if(n===2)o.push(...mover(palabra('CENTRO COMERCIAL','#f3f4f5',{w:.29,h:.56,g:.12,r:.11,aire:.055}),1.75,.95,1,1))
 return o
}
/** Royal Films en letras sueltas. Mide 8 × 1. */
export const logoRoyal=c=>(n=2)=>n<2?[placa(c,-4,4,.2,.8)]:palabra('ROYAL FILMS',c,{w:.52,h:1,g:.19,r:.18,aire:.1})
// ---------- Gran Plaza ----------
// Estrella de brochazos: cinco puntas de colores con canto negro alrededor de un pentágono claro. Mide 3,3 × 2,8.
function estrella(n){
 const P=[[.13,1.08],[1.75,.7],[1,-1.32],[-1.4,-1.67],[-1.5,.2]],V=[[.43,.52],[.72,-.12],[-.2,-.65],[-.65,-.35],[-.28,.43]],C=['#e07f2c','#cf2f35','#efb62a','#2f9448','#57aede'],N='#26282a',o=[]
 const corre=(q,k,c)=>q.map(([x,y])=>[c[0]+(x-c[0])*k,c[1]+(y-c[1])*k]),cen=q=>[0,1].map(i=>q.reduce((s,p)=>s+p[i],0)/q.length)
 for(let i=0;i<5;i++){const t=[V[(i+4)%5],P[i],V[i]],c=cen(t);if(n===2)o.push([N,corre(t,1.12,c),0]);o.push([C[i],n===2?corre(t,.74,c):t,1])}
 if(n===2)o.push([N,[V[0],V[1],V[2],V[3]],0],[N,[V[0],V[3],V[4]],0])
 const v=n===2?corre(V,.8,cen(V)):V;o.push(['#e6e7e6',[v[0],v[1],v[2],v[3]],1],['#e6e7e6',[v[0],v[3],v[4]],1])
 return mover(o,0,1.67)
}
/** Gran Plaza con el nombre de la sede debajo. Mide unos 11 × 2,8. */
export const logoGranPlaza=sede=>(n=2)=>{
 const c='#2b2d2f',o=mover(estrella(n),-3.9,0)
 o.push(...mover(renglon('Gran Plaza',c,{w:.72,x:.8,g:.2,aire:.1,H:1.14},n),1.75,1.1))
 if(n===2)o.push(...mover(inclinar(renglon(sede,c,{w:.36,x:.38,g:.11,aire:.07,H:.62}),.06),1.95,.34))
 return o
}
/** «Bienvenidos» en blanco sobre un seto con flores fucsia. Mide 8 × 2,2. */
export function letreroBienvenidos(n=2){
 const o=[placa('#3c4f2c',-4,4,0,2.2)]
 if(n<2)return [...o,placa('#f3f3f0',-3.2,3.2,.7,1.4,1)]
 for(const [x,y,r] of [[-3.7,1.8,.3],[-3.5,.45,.4],[-2.5,.3,.3],[-1.9,1.9,.28],[-.6,1.95,.22],[.4,.27,.26],[1.7,1.93,.24],[2.4,.33,.32],[3.6,1.7,.36],[3.7,.5,.28]])o.push(...disco('#d0558f',x,y,r,8,1))
 return [...o,...mover(renglon('Bienvenidos','#f5f5f2',{w:.6,x:.72,g:.2,aire:.09,H:1.08}),0,.6,1,2)]
}
/** BODYTECH en blanco sobre placa oscura. Mide 6,4 × 1,2. */
export const logoBodytech=(n=2)=>[placa('#2c2e31',-3.2,3.2,0,1.2),...(n===2?mover(palabra('BODYTECH','#f1f2f1',{w:.5,h:.66,g:.17,r:.16,aire:.08}),0,.27,1,1):[])]
/** Happy City: letras blancas en fichas de colores y «CITY» morado. Mide 5 × 2,4. */
export function logoHappyCity(n=2){
 const o=[],C=['#e2622e','#4a4f54','#3f9a4a','#e2622e','#3f86c8']
 for(const [i,l] of [...'HAPPY'].entries()){const x=-2+i,y=1.15+(i%2)*.14;o.push([C[i],[[x-.54,y-.06],[x+.5,y+.04],[x+.56,y+1.12],[x-.48,y+1.02]],0]);if(n===2)o.push(...mover(palabra(l,'#f4f3ef',{w:.44,h:.74,g:.17,r:.15}),x,y+.16,1,1))}
 return [...o,...(n===2?mover(inclinar(palabra('CITY','#6a4b9a',{w:.5,h:.86,g:.2,r:.18,aire:.1}),.08),.9,0):[placa('#6a4b9a',-.3,2.1,.1,.8)])]
}
/** surtitodo, con su estrella roja sobre la segunda t. Mide 4 × 1,2. */
export const logoSurtitodo=c=>(n=2)=>[...renglon('surtitodo',c,{w:.44,x:.5,g:.15,aire:.05,H:.84},n),['#c9282d',[[0,.98],[.3,.86],[.28,1.16]],0],['#c9282d',[[-.02,1.1],[.42,1.1],[.18,.9]],0]]
/** Una palabra suelta del color dado (de lejos, una franja). */
export const logoFranja=(c,t='Compensar')=>(n=2)=>renglon(t,c,{w:.6,x:.72,g:.17,aire:.09,H:1.05},n)
/** Jamar en blanco, para ponerlo sobre la placa roja. Mide 4 × 1,4. */
export const logoJamar=(n=2)=>renglon('Jamar','#f4f4f2',{w:.62,x:.66,g:.21,aire:.05,H:.94},n)
// ---------- Milenio Plaza ----------
// Dos medias lunas que se cierran a la izquierda, entre un borde de afuera y otro de adentro.
const luna=(c,a,b,z)=>a.slice(1).flatMap((q,i)=>{const p=[a[i],q,b[i+1],b[i]],d=p.filter((v,j)=>{const u=p[(j+1)%p.length];return Math.hypot(v[0]-u[0],v[1]-u[1])>.01});return [[c,d,z]]})
/** Milenio Plaza: medias lunas amarilla y azul, nombre en dos colores y, si se pide, «mi centro». Mide 6 × 4,4 (6,2 con «mi centro»). */
export const logoMilenio=(centro=true,claro='#1f3f9c')=>(n=2)=>{
 const am='#e0ac1e',o=[...luna(am,[[-.55,3.75],[1.45,3.62],[2.75,2.95],[2.9,2.6],[2.35,2.15],[-.2,1.65],[-2.8,1.42]],[[-.55,3.75],[1.35,3.45],[2.25,2.92],[2.32,2.62],[1.85,2.3],[-.2,1.78],[-2.8,1.42]],0),
  ...luna(claro,[[-.6,3.42],[.95,3.32],[1.8,2.95],[1.88,2.7],[1.4,2.42],[-.1,2.04],[-2,1.8]],[[-.6,3.42],[.6,3.16],[1.22,2.85],[1.24,2.7],[.85,2.48],[-.3,2.12],[-2,1.8]],0)]
 if(n<2)o.push(placa(claro,-2.95,-1.35,.1,1),placa(am,-1.2,2.95,.1,1))
 else o.push(...mover(palabra('MI',claro,{w:.78,h:1.14,g:.32,r:.2,aire:.12}),-2,0),...mover(palabra('LENIO',am,{w:.56,h:1.14,g:.29,r:.22,aire:.09}),.9,0),...mover(renglon('plaza',claro,{w:.24,x:.24,g:.08,aire:.16}),1.9,-.42))
 if(centro)o.push(...mover(inclinar(renglon('mi centro',am,{w:.56,x:.68,g:.1,aire:.13,H:1.05},n),.14),1.2,-1.72))
 return mover(o,0,centro?1.75:.5)
}
/** Banco de Bogotá y Banco Caja Social: su emblema y su nombre en blanco sobre azul. Miden 3 × 3. */
export function logoBancoBogota(n=2){
 const o=[placa('#1f3f94',-1.5,1.5,0,3)];if(n<2)return [...o,...disco('#e2662c',0,1.95,.6,6,1)]
 return [...o,...cinta(arco(0,1.95,.52,.52,-150,120,9),.2).map(q=>['#d8323a',q,1]),...cinta(arco(.05,1.95,.24,.24,30,300,7),.17).map(q=>['#f0a92e',q,1]),...mover(renglon('Banco de','#f3f4f6',{w:.21,x:.23,g:.07,aire:.045}),0,.82,1,1),...mover(renglon('Bogotá','#f3f4f6',{w:.21,x:.23,g:.07,aire:.045}),0,.36,1,1)]
}
export function logoCajaSocial(n=2){
 const o=[placa('#1d5fae',-1.8,1.8,0,3)];if(n<2)return [...o,...disco('#e9eef4',-.75,1.7,.5,6,1)]
 for(let i=0;i<8;i++){const t=i*Math.PI/4,c=Math.cos(t),s=Math.sin(t);o.push(...disco('#f1f4f8',-.8+c*.56,1.55+s*.56,.12,6,1),...disco('#f1f4f8',-.8+c*.3,1.55+s*.3,.08,6,1))}
 return [...o,...mover(renglon('Banco','#f1f4f8',{w:.21,x:.23,g:.065,aire:.045}),.66,1.72,1,1),...mover(renglon('Caja Social','#f1f4f8',{w:.17,x:.2,g:.055,aire:.035}),.76,1.2,1,1)]
}
// ---------- Mi Centro El Porvenir ----------
/** Pájaro rojo con hojas, «micentro» y los dos renglones chicos. Mide 8,7 × 3,1. */
export function logoMiCentro(n=2){
 const N='#1e1c22',R='#c9303a',q=(c,p,z)=>[c,p.map(([x,y])=>[(x-788)/38,(512-y)/38]),z]
 const o=[q(R,[[700,397],[714,407],[718,425],[682,420]],0),q(R,[[682,420],[718,425],[716,445],[677,447]],0),q(R,[[677,447],[716,445],[706,462],[664,467]],0),q('#8f1f2a',[[714,404],[725,408],[715,413]],0),
  q('#e08a3a',[[625,458],[645,445],[664,455],[646,463]],0),q('#e9e6e2',[[627,471],[646,462],[664,464],[644,476]],0)]
 if(n<2)return [...o,placa(N,-1.4,4.3,.75,1.35)]
 o.push(q(N,[[684,467],[690,467],[690,487],[684,487]],0),q('#ece9e4',[[704,424],[708,440],[692,458],[684,444]],1),q(R,[[703,430],[705,431],[689,455],[687,453]],2))
 for(const [a,b] of [[698,438],[694,444]])o.push(q(R,[[a,b],[a+7,b-3],[a+7,b-1],[a,b+2]],2))
 return [...o,...mover(renglon('micentro',N,{w:.64,x:.76,g:.145,aire:.09,H:1.06}),1.44,.66),...mover(renglon('Centro Comercial',N,{w:.17,x:.19,g:.06,aire:.03}),2.95,1.76),...mover(renglon('El Porvenir',N,{w:.27,x:.3,g:.09,aire:.045}),2.95,.1)]
}
/** CINEMARK en rojo, con la raya que sale de la ce y remata en punta. Mide 7,6 × 1,6. */
export function logoCinemark(n=2){
 const c='#b3262f',o=[[c,[[-3.75,.05],[3.1,.05],[3.8,.3],[-3.4,.3]],0]]
 if(n<2)return [...o,placa(c,-3.7,3.4,.6,1.4)]
 return [...o,[c,[[-3.8,.18],[-3.5,.18],[-3.36,.9],[-3.7,.9]],0],...mover(inclinar(palabra('CINEMARK',c,{w:.6,h:1.12,g:.25,r:.22,aire:.08}),.1),-.05,.48)]
}
/** Mercado Colsubsidio: nombre blanco sobre azul y esquina amarilla. Mide 9 × 2,2. */
export const logoMercado=(n=2)=>[placa('#1f62b0',-4.5,4.5,0,2.2),['#efb920',[[2.9,0],[4.5,0],[4.5,2.2],[3.9,2.2]],1],...mover(renglon('mercado','#f4f6f8',{w:.72,x:.72,g:.22,aire:.09},n),-.6,.95,1,1),...(n===2?mover(renglon('Colsubsidio','#f4f6f8',{w:.28,x:.29,g:.085,aire:.045}),.9,.3,1,1):[])]
