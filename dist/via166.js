// Calle 166 a ras de suelo: pintura, andenes, señales, postes y la esquina del parque San Diego en la Carrera 55A.
// Medidas de la ortofoto distrital 2025 (CC BY 4.0); lo que no se ve desde arriba, de fotos de calle de 2023 y 2025.
import {preparar166,materiales166,piezas166,cara,letras,anchoLetras,celdaDe,mezcla,dist,azar,chocar,via166,via54C,via55A} from './calle166Piezas.js'
import {pieles} from './casasPieles.js'
export const prepararCelda=preparar166
const {hypot,min,max,floor,ceil,round,abs,cos,sin,PI}=Math

// --- Cotas y colores ---
// Las losas del barrio van en .198 y el piso propio en .2: la pintura necesita .212 para no parpadear.
const PINTA=.212,PISO=.302,TIERRA=.19
const AMARILLO=0xb08c48,BLANCO=0xcbcbc5,GRIS=0x9a9c9b,NEGRO=0x1d1f21,VIAL=0xb48f45,LIMON=0xcfd22a,ROJO=0xb92a26

// --- Esquinas de la 55A ---
// u se aleja del vértice por la 166 y v por la 55A; los dos valen 0 en la cara del sardinel.
function esquina(C,A,B,r){
 const d=P=>{const l=dist(P,C);return [(P[0]-C[0])/l,(P[1]-C[1])/l]},a=d(A),b=d(B),c=a[0]*b[0]+a[1]*b[1],s=Math.sqrt(1-c*c)
 const Q=(u,v)=>[C[0]+a[0]*u+b[0]*v,C[1]+a[1]*u+b[1]*v],t=r*(1+c)/s,K=Q(r/s,r/s)
 // Arco del sardinel, de la 166 a la 55A; `m` lo mete hacia el andén.
 const arco=(m=0,N=6)=>{const p=Q(t,0),q=Q(0,t),x=[p[0]-K[0],p[1]-K[1]],y=[q[0]-K[0],q[1]-K[1]],w=Math.acos(min(1,max(-1,(x[0]*y[0]+x[1]*y[1])/r/r)));return Array.from({length:N+1},(_,i)=>{const f=sin(w*(1-i/N))/sin(w),g=sin(w*i/N)/sin(w),k=(r-m)/r;return [K[0]+(x[0]*f+y[0]*g)*k,K[1]+(x[1]*f+y[1]*g)*k]})}
 const D=a[0]*b[1]-a[1]*b[0],de=([x,z])=>{const X=x-C[0],Z=z-C[1];return [(X*b[1]-Z*b[0])/D,(a[0]*Z-a[1]*X)/D]}
 return {C,A,B,a,b,Q,de,K,t,r,arco}
}
export const PARQUE=esquina([-3998.4,-6799.6],[-4081.9,-6769.9],[-3968,-6695.3],4)
export const DROGUERIA=esquina([-3991.6,-6802],[-3968,-6810.6],[-3982.5,-6770.9],2.5)
const NORTE=esquina([-3993.5,-6809],[-3968,-6818.3],[-4005.1,-6851.7],2),JARDIN=esquina([-4000.3,-6806.5],[-4080.7,-6777.9],[-4025.5,-6899],2)
const P=PARQUE.Q

// --- Arbolado ---
// Los del parque van en [u,v,alto,tipo,taxón] de su esquina. La fila de la 55A tiene fuste alto y varios troncos (urapán);
// detrás, copas anchas y oscuras (caucho, magnolio, roble) que se tocan. Ninguno cae en la cancha ni en el andén.
export const ARBOLES=(()=>{
 const R=azar(5510),r=[],pon=(u,v,h,t)=>r.push([u+(R()-.5)*.7,v+(R()-.5)*.9,h+(R()-.5)*2.4,3+floor(R()*3),t])
 for(const v of [5.6,9.4,13.2,17.4,21.4,25.6,29.6,34,38.2,42.6,47,51.6,56.2,61])r.push([3.6+R()*.35,v+(R()-.5)*.8,14.6+R()*2.6,4,1])
 for(const [u,k] of [[8.6,0],[13.6,1],[18.6,0]])for(let j=0;j<7;j++)pon(u,6.4+k*2.6+j*5.4,14.6,[5,9,5,9][(j+k)%4])
 for(let j=0;j<7;j++)pon(24.5+j*5.6,5.4+(j%2)*.8,14.2,[5,5,9][j%3])
 for(let j=0;j<6;j++)pon(27+j*5.6,10.6+(j%2)*.5,14.4,[9,5,9][j%3])
 return r
})()
const PALMA=[-3688.7,-6916.35]
// Árboles genéricos que quedaban sobre el andén o en medio del monte del parque.
const SOBRAN=[[-3764.2,-6896.9],[-3719.5,-6903.2],[-3965.9,-6821],[-3981.2,-6803.9],[-3994.8,-6820.4],[-4009.1,-6805.3],[-4005.5,-6795.2],[-4005,-6765.4],[-4034.4,-6776.1],[-4041.3,-6782.4],[-3991.6,-6769.9],[-4033.8,-6796.4],[-4005.2,-6817.5],[-3984.3,-6744.9]]
export function arboladoOnce(id,d){
 d[3]=d[3].filter(([x,z])=>!SOBRAN.some(p=>hypot(x-p[0],z-p[1])<.6))
 const pon=(p,...q)=>{if(celdaDe(p)===id)d[3].push([...p,...q])}
 pon(PALMA,13,6,16)
 for(const [u,v,...q] of ARBOLES)pon(P(u,v),...q)
 // Jardín de los conjuntos, al otro lado de la 166: araucarias y arbolitos en flor detrás de la reja.
 for(const [u,v,...q] of [[13,6.4,15,7],[27,7.2,17,7],[8.4,4.6,5.5,3,9],[18.6,4.4,5,3,23],[33,5,6,3,9],[41,5.4,5.4,3,23],[49,6,9,4,4]])pon(JARDIN.Q(u,v),...q)
 // Sardinel redondeado en las dos esquinas del costado sur: aquí todavía viene en decímetros.
 for(const E of [PARQUE,DROGUERIA])for(const r of d[4]){
  const e=abs(r[0][0])>10000?10:1,i=r.findIndex(p=>hypot(p[0]/e-E.C[0],p[1]/e-E.C[1])<.4);if(i<0)continue
  const q=E.arco().map(p=>[p[0]*e,p[1]*e]),antes=r[(i||r.length)-1],cerca=p=>dist([antes[0]/e,antes[1]/e],p);if(cerca(E.A)>cerca(E.B))q.reverse()
  r.splice(i,1,...q)
 }
}
// La 55A y la 54C son asfalto gris (el genérico las pone en placas y en adoquín) y su pintura es la de abajo.
// El asfalto empieza y termina en cruces (Calle 165 y Calle 168A): en el borde de la celda se vería el corte con las placas.
export const pisoVia=(nombre,x,z)=>nombre==='Carrera 55A'&&z<-6682&&z>-7130?['road',0xffffff,6.3]:nombre==='Carrera 54C'&&z>-6922?['road',0xe2e0da,6.3]:null

// --- Andenes de la 166 ---
// [s0,o0,s1,o1]: borde de cada lote sobre la calle. El andén va del sardinel hasta ahí. Frente al colegio llega a su cerca.
const LOTES={
 norte:[[6,6.4,13.43,6.4],[13.43,4.12,27.74,4.07],[27.74,4.07,35.6,4.05],[35.6,6.4,43.58,6.4],[43.58,4.22,59.23,4.27],[59.23,6.83,67.4,6.75],[67.4,4.32,83.23,4.5],[83.24,7.41,91.3,7.51],[91.3,6.88,99.36,6.98],[99.36,6.98,107.08,7.06],[107.08,4.68,114.88,4.8],[114.88,7.27,122.85,7.24],[122.85,7.24,130.96,7.47],[130.96,4.46,138.97,4.65],[138.97,5.19,148.6,5.16],
  [160.64,5.1,184,5.29],[184,5.29,206.2,5.48],[206.2,5.5,214.6,5.5],[214.6,5.5,224.74,5.5],[224.74,7.87,232.75,7.71],[232.75,7.27,240.85,7.14],[240.85,7.77,248.86,7.61],[248.86,3.97,256.91,3.93],[256.91,7.22,264.92,7.16],[264.92,5.58,272.93,5.6],[272.93,4.97,280.85,4.87],[280.85,8.9,288.8,8.9],[288.8,4.04,296.83,3.97],[296.83,6.53,312.77,6.05],[312.77,6.05,321.08,5.75],[321.08,3.95,338.33,3.9]],
 sur:[[5.04,5.97,12.79,5.93],[12.79,6.56,30.8,6.56],[30.8,5.99,39.66,5.96],[39.66,5.96,48.45,5.79],[48.45,5.79,57.57,5.68],[57.57,6.22,66.45,6.1],[66.45,5.47,75.36,5.44],[75.36,5.44,84.07,5.4],[84.07,5.4,92.93,5.19],[92.93,5.19,101.77,5.2],[101.77,5.74,110.9,5.73],[110.9,5.1,119.68,5.02],[119.68,5.02,128.69,4.86],[128.71,5.5,137.79,4.76],[137.79,4.76,147.09,4.59],
  [159.91,4.6,169.43,4.6],[169.43,4.6,178.59,4.74],[178.59,4.74,196.09,4.89],[196.09,5.53,205.31,5.69],[205.31,5.15,214.4,5.25],[214.4,5.25,223.49,5.35],[223.49,5.53,232.31,5.65],[232.31,6.19,241.28,6.33],[241.28,5.7,250.39,5.89],[250.39,5.89,259.28,6.06],[259.28,6.06,277.27,6.33],[277.27,6.97,286.42,7.07],[286.42,6.5,295.36,6.67],[295.36,6.67,304.36,6.8],[304.36,7.43,313.16,7.64],[313.16,7.01,322.4,7.06],[322.4,7.06,331.36,7.44],[331.36,7.44,338.29,7.49]]
}
// Distancia del eje a la fachada donde puede llegar una acometida; nada en el colegio, las esquinas y las casas de un piso.
const BAJAS={norte:[[0,20],[147,226],[224,233],[280,289]],sur:[[146,161],[195,206],[276,287],[303,314]]}
const pano166=(g,s)=>{const l=g>0?'norte':'sur';if(BAJAS[l].some(([a,e])=>s>a&&s<e))return 0;const q=LOTES[l].find(([a,,e])=>s>a&&s<e);return q?q[1]+(q[3]-q[1])*(s-q[0])/(q[2]-q[0]):0}
const LOSAS=[['losas',0xf0ede6],['losas',0xd6d3cb],['anden',0xeeebe4],['losas',0xe4ded2],['cemento',0xe6e4de],['losas',0xc9c7c1]]
const estilo=(lado,s,i)=>s<49?'ladrillo':lado==='norte'&&s>206&&s<224?'rosado':lado==='sur'&&s>205.4&&s<223?'damero':LOSAS[(i*5+(lado==='sur'?2:0))%6]

// --- Bultos con choque: [punto, largo, ancho, rumbo del largo] ---
const rumboA=PARQUE.a,rumboB=PARQUE.b
const HIDRANTES=[P(5,.62),via166.F(26.2,-4.05)],BICITAXIS=[9.7,12.55,15.4,18.25,21.1,23.95].map((u,i)=>[P(u,.84),i])
const FRUTAS=P(2.42,5.3),BLANCOC=P(8.9,3.42),PUESTO=DROGUERIA.Q(1.5,1.5),MATERA=via166.F(17.3,-4.62)
export const bultos=[
 ...HIDRANTES.map(p=>[p,.36,.36,rumboA]),...BICITAXIS.map(([p])=>[p,2.5,1.1,rumboA]),
 [FRUTAS,1.7,.8,rumboB],[P(.42,5.5),1.7,.3,rumboB],[BLANCOC,1,.66,rumboA],[PUESTO,.8,.8,DROGUERIA.a],[MATERA,2.1,1.2,via166.rumbo(17)]
]
export function murosInstitucionales(id,rect){
 for(const [p,l,w,[u,v]] of bultos)if(celdaDe(p)===id)chocar(rect,[p[0]-u*l/2,p[1]-v*l/2],[p[0]+u*l/2,p[1]+v*l/2],w)
}
// Postes de concreto propios, por la acera norte (los genéricos van por la sur). [s,o,más]
export const POSTES=[[63,4.05,{luz:1}],[97.2,4.05],[127,4.05,{luz:1}],[159.3,4.05,{pie:0xe4e3df,trafo:1,luz:1}],[184.5,4.05,{pie:0xe4e3df}],[210,4.05,{pie:0xe4e3df}],[219.6,4.05,{luz:1,papel:1}],[243.5,4.05,{pie:0xd9a02a,rotulo:'ORNAMENTACION'}],[268,4.05,{luz:1}],[301,4.05],[317.5,4.05,{luz:1}]]
const SURES=[50.9,85.8,162.9,198.8,234.8,270.8,306.8,324.9]

export function* dibujar(b,t,n,d,altura,T,mats){
 materiales166(T,mats)
 const id=t.id,k=piezas166(b,altura,T,n),aqui=p=>celdaDe(p)===id
 // Polígono de piso mirando hacia arriba, con su textura en metros.
 const plano=(q,uv,m,c,y,E=2)=>{let S=0;for(let i=0;i<q.length;i++){const [a,e]=q[i],[f,g]=q[(i+1)%q.length];S+=a*g-f*e}
  let p=q.map(([x,z],i)=>[x,Array.isArray(y)?y[i]:y,z]),w=[];for(let i=0;i<q.length;i++)w.push([uv[2*i],uv[2*i+1]]);if(S>0){p=p.reverse();w=w.reverse()}
  cara(b,m,c,p,w.flat(),E)}
 const centro=q=>[q.reduce((s,p)=>s+p[0],0)/q.length,q.reduce((s,p)=>s+p[1],0)/q.length]
 const pinta=(q,c,y=PINTA)=>{if(aqui(centro(q)))k.pintura(q,c,y)}
 const Y=n===2?PISO:.31,paso=n===2?4:8
 // La piel se repite cada E metros: la s se cuenta desde un múltiplo cercano para no salirse de su capa.
 const base=(m,s)=>{const E=(pieles[m]?.[1]??2)*12;return floor(s/E)*E}
 // Franja que sigue una calle: a y e son los bordes [en s0, en s1]; `esc` agranda la textura.
 const tira=(via,s0,s1,a,e,m,c,y=Y,esc=1)=>{const N=max(1,ceil((s1-s0)/paso-.01)),l=(p,i)=>p[0]+(p[1]-p[0])*i/N;for(let i=0;i<N;i++){const p=s0+(s1-s0)*i/N,q=s0+(s1-s0)*(i+1)/N,r=[via.F(p,l(a,i)),via.F(q,l(a,i+1)),via.F(q,l(e,i+1)),via.F(p,l(e,i))];if(!aqui(centro(r)))continue
  const o=base(m,p);plano(r,[p-o,l(a,i),q-o,l(a,i+1),q-o,l(e,i+1),p-o,l(e,i)].map(v=>v*esc),m,c,y)}}
 // Lo mismo en una esquina, entre u0–u1 y v0–v1.
 const tapete=(E,u0,u1,v0,v1,m,c,y=Y)=>{const L=u1-u0>v1-v0,N=max(1,ceil((L?u1-u0:v1-v0)/paso-.01));for(let i=0;i<N;i++){const [a,e,f,g]=L?[u0+(u1-u0)*i/N,u0+(u1-u0)*(i+1)/N,v0,v1]:[u0,u1,v0+(v1-v0)*i/N,v0+(v1-v0)*(i+1)/N],r=[E.Q(a,f),E.Q(e,f),E.Q(e,g),E.Q(a,g)];if(!aqui(centro(r)))continue
  const o=base(m,a),w=base(m,f);plano(r,L?[a-o,f,e-o,f,e-o,g,a-o,g]:[f-w,a,f-w,e,g-w,e,g-w,a],m,c,y)}}
 // Abanico de la esquina redondeada, con su vértice en M, y las dos piezas que lo empatan con los tapetes desde u1 y v1.
 // Por fuera del arco, asfalto a la cota de la calzada.
 const redonda=(E,m,c,M,u1,v1)=>{if(!aqui(E.K))return;const q=E.arco(.21),r=E.arco(),f=E.Q(-.12,-.12),o=E.Q(...M),pon=(...p)=>plano(p,p.flatMap(E.de),m,c,Y)
  for(let i=0;i<6;i++){if(n)pon(o,q[i],q[i+1]);plano([f,r[i],r[i+1]],[f,r[i],r[i+1]].flat(),'road',0xffffff,.196,6.3)}
  if(n){pon(q[0],E.Q(u1,.21),E.Q(u1,M[1]),o);pon(q[6],o,E.Q(M[0],v1),E.Q(.21,v1))}}
 redonda(PARQUE,'adoquin',0xf4dcd2,[2.9,3.2],4.6,5);redonda(DROGUERIA,'losas',0xd2cec6,[3.1,3.8],3.5,4.4)
 yield* suelo();yield
 yield* pintura();yield
 if(!n)return
 yield* andenes();yield
 yield* postes();yield
 if(n<2&&id!=='-16_-26')return
 yield* menudo();yield
 if(id==='-16_-26')yield* esquinaParque()

 // --- Tierra del parque ---
 function* suelo(){
  if(id!=='-16_-26')return
  const R=azar(4030),g=n===2?3:n?5:9,tonos=[0x9c8468,0x8d785e,0xa08a6e,0x86805a],tono=(u,v)=>tonos[abs(round(sin(u*1.7+v*2.3)*43))%4]
  // Rodea la cancha y la zona de pasto del fondo; el borde lejano queda mordido.
  const orilla=v=>v<14?63:v<41?21.6-.09*(v-14):max(5.4,17-.42*(v-41)),filas=[3.2];for(let v=3.2+g;v<62;v+=g)filas.push(v)
  for(const c of [14,41])if(!filas.includes(c))filas.push(c);filas.sort((a,e)=>a-e)
  for(let j=1;j<filas.length;j++){const v0=filas[j-1],v1=filas[j];if(v1-v0<.05)continue;const U=orilla((v0+v1)/2),N=max(1,round((U-2.9)/(g*1.4)))
   for(let i=0;i<N;i++){const u0=2.9+(U-2.9)*i/N,u1=2.9+(U-2.9)*(i+1)/N,e=n&&i===N-1&&v0>14?1.1*sin(v0*1.9):0,E=n&&i===N-1&&v0>14?1.1*sin(v1*1.9):0,q=[P(u0,v0),P(u1+e,v0),P(u1+E,v1),P(u0,v1)]
    plano(q,q.flatMap(([x,z])=>[x,z-32768*5.3]),'old',[tono(u0,v0),tono(u1,v0),tono(u1,v1),tono(u0,v1)],TIERRA,5.3)}
   if(j%4===0)yield}
  if(!n)return
  // El corte entre el ladrillo y la tierra, y el cantero junto al sardinel de la 55A.
  for(let u=2.9;u<62.9;u+=6){const q=[P(u,3.2),P(u+6,3.2),P(u+6,3.45),P(u,3.45)];plano(q,q.flatMap(([x,z])=>[x,z-32768*5.3]),'old',0x8d785e,[Y,Y,TIERRA,TIERRA],5.3)}
  for(let v=3.2;v<61;v+=6){const q=[P(2.9,v),P(2.9,v+6),P(3.15,v+6),P(3.15,v)];plano(q,q.flatMap(([x,z])=>[x,z-32768*5.3]),'old',0x8d785e,[Y,Y,TIERRA,TIERRA],5.3)}
  for(let v=8.6;v<72;v+=6.4){const q=[P(.21,v),P(1.1,v),P(1.1,v+6.4),P(.21,v+6.4)];plano(q,q.flatMap(([x,z])=>[x,z-32768*5.3]),'old',0x7d6a50,Y+.008,5.3)}
  yield
  if(n<2)return
  // Hojarasca suelta, ocre y parda, más tupida bajo la fila de la 55A.
  yield
  const seca=[0xc09a5c,0xa5854e,0xcaa866,0x94784c,0xa9a05e]
  for(let i=0;i<1300;i++){const v=.3+R()**1.25*50,u=v>9&&R()<.22?.3+R()*2.5:3.3+R()**1.5*(orilla(v)-4),y=u<3?PISO+.012:TIERRA+.014;if(u>3&&v<3.6)continue;const [X,Z]=P(u,v),g=R()*6.28,r=.035+R()*.05,x=r*cos(g),z=r*sin(g);b.face('solid',[[X-x,y,Z-z],[X-z*.6,y+.006,Z+x*.6],[X+x,y,Z+z],[X+z*.6,y+.006,Z-x*.6]],seca[floor(R()*5)]);if(i%300===299)yield}
 }

 // --- Pintura ---
 function* pintura(){
  const raya=(via,s0,s1,o0,o1,c)=>{const N=max(1,ceil((s1-s0)/(n===2?4:12)));for(let i=0;i<N;i++){const a=s0+(s1-s0)*i/N,e=s0+(s1-s0)*(i+1)/N;pinta([via.F(a,o0),via.F(e,o0),via.F(e,o1),via.F(a,o1)],c)}}
  const linea=(p,q,w,c)=>{const l=dist(p,q),x=-(q[1]-p[1])/l*w/2,z=(q[0]-p[0])/l*w/2;pinta([[p[0]+x,p[1]+z],[q[0]+x,q[1]+z],[q[0]-x,q[1]-z],[p[0]-x,p[1]-z]],c)}
  // Rayas partidas en trozos para que cada una siga el piso.
  const larga=(p,q,w,c)=>{const N=max(1,ceil(dist(p,q)/5));for(let i=0;i<N;i++)linea(mezcla(p,q,i/N),mezcla(p,q,(i+1)/N),w,c)}
  // Islas de la 55A: contorno y franjas en diagonal. `oc` y `or` son los bordes, de norte a sur.
  const en=(l,z)=>{for(let i=1;i<l.length;i++)if(z<=l[i][1])return mezcla(l[i-1],l[i],max(0,(z-l[i-1][1])/(l[i][1]-l[i-1][1])));return l.at(-1)}
  const isla=(oc,or,franjas,sube)=>{
   for(const l of [oc,or])for(let i=1;i<l.length;i++)larga(l[i-1],l[i],.13,AMARILLO)
   for(const [a,e] of franjas){const q=[en(oc,a),en(or,max(or[0][1],a-sube)),en(or,max(or[0][1]+.1,e-sube)),en(oc,e)];pinta(q,0xa88f5c)}}
  if(id==='-16_-26'){
   isla([[-4003.4,-6828.4],[-4002.9,-6823.3],[-4001.2,-6816],[-3999.2,-6808.8]],[[-4003.4,-6828.4],[-4000.7,-6822.4],[-3998.4,-6813.8],[-3997,-6809.4]],[[-6824.6,-6823.2],[-6820.4,-6818.1],[-6815.6,-6813.4],[-6810.9,-6808.9]],2)
   isla([[-3993.7,-6793.4],[-3992.3,-6787],[-3991,-6781.4],[-3988.7,-6776]],[[-3991.2,-6794.4],[-3989.6,-6787],[-3988.4,-6781.4],[-3988.7,-6776]],[[-6792.4,-6790.7],[-6788.5,-6786.9],[-6784.8,-6783.4],[-6781.4,-6780.3]],2.2)
   larga([-3988.7,-6776],[-3986.3,-6767.6],.13,AMARILLO)
  }
  raya(via55A,60,120,-.06,.06,AMARILLO);raya(via55A,214,262,-.06,.06,AMARILLO)
  // Línea central de la 166: se corta en los cruces y en los letreros.
  for(const [a,e] of [[14.3,109.6],[119,139.5],[171,199],[207.8,294.4],[303.2,333]])raya(via166,a,e,-.065,.065,VIAL)
  for(const [a,e] of [[42.8,51.6],[61,86]]){raya(via54C,a,e,-.2,-.09,AMARILLO);raya(via54C,a,e,.09,.2,AMARILLO)}
  raya(via54C,5,27.5,-.06,.06,AMARILLO)
  yield
  if(!n)return
  // Pares y cebras de dos rayas.
  const cruza=(via,s,o0,o1,w=.4)=>raya(via,s,s+w,o0,o1,BLANCO)
  cruza(via166,4.4,-3.3,3.3,.3);cruza(via166,7.6,-3.3,3.3,.3);cruza(via166,13.2,-3.3,-.2);cruza(via166,141,.2,3.3);cruza(via166,144.9,-3.3,3.3,.3);cruza(via166,148.2,-3.3,3.3,.3)
  cruza(via166,157.2,-3.3,3.3,.3);cruza(via166,160.2,-3.3,3.3,.3);cruza(via166,164.6,-3.3,-.2);cruza(via166,333.5,.2,3.3)
  cruza(via54C,30.2,-3.3,3.3,.3);cruza(via54C,33.2,-3.3,3.3,.3)
  larga(P(.02,2.8),[-3990.75,-6799.05],.28,BLANCO)
  if(id==='-16_-26')for(let i=0;i<5;i++)linea(mezcla([-3994.6,-6792.6],[-3989.3,-6795.2],i/5+.02),mezcla([-3994.6,-6792.6],[-3989.3,-6795.2],i/5+.13),.2,BLANCO)
  for(const s of [336.4,351.6,354.6])for(let i=0;i<4;i++)raya(via166,s,s+.16,-3.2+i*1.7,-2.1+i*1.7,BLANCO)
  yield
  if(n<2)return
  // Flecha de carril: derecho y, si se pide, con giro a un lado (lado 1 = derecha de quien maneja).
  const flecha=(via,s,o,sen,lado=0)=>{const c=via.F(s,o),[a,e]=via.rumbo(s),u=a*sen,v=e*sen,F=(x,y)=>[c[0]+u*y-v*x,c[1]+v*y+u*x];if(!aqui(c))return
   const q=(...p)=>k.pintura(p.map(r=>F(...r)),BLANCO,PINTA);q([-.09,0],[.09,0],[.09,2.7],[-.09,2.7]);q([-.34,2.7],[.34,2.7],[0,4.3])
   if(lado){q([lado*.09,.7],[lado*.09,1],[lado*.62,1.75],[lado*.62,1.45]);q([lado*.5,1.05],[lado*.78,2.15],[lado*1.12,1.5])}}
  flecha(via166,20.5,-1.9,-1,1);flecha(via166,129.5,1.8,1,-1);flecha(via166,177,-1.8,-1);flecha(via166,319.5,1.8,1,-1)
  flecha(via54C,48.6,-1.9,-1,1);flecha(via55A,142.6,1.9,1,1);flecha(via55A,187,-2.3,-1)
  yield
  // Pentágono escolar: punta hacia donde se avanza y dos figuras del color del piso.
  const figura=(F,x,y,h,c,cota)=>{const g=(...p)=>k.pintura(p.map(([a,e])=>F(x+a*h,y+e*h)),c,cota);g([-.09,.84],[.09,.84],[.09,1],[-.09,1]);g([-.13,.45],[.13,.45],[.16,.8],[-.12,.8]);g([-.13,.45],[0,.45],[-.18,0],[-.3,0]);g([0,.45],[.13,.45],[.3,.02],[.17,0]);g([.12,.78],[.16,.66],[.36,.5],[.38,.6])}
  const pentagono=(via,s,o,sen)=>{const c=via.F(s,o),[a,e]=via.rumbo(s),u=a*sen,v=e*sen,F=(x,y)=>[c[0]+u*y-v*x,c[1]+v*y+u*x];if(!aqui(c))return
   const w=1.15;k.pintura([F(-w,-1.6),F(w,-1.6),F(w,.6),F(-w,.6)],0xb09358,PINTA);k.pintura([F(-w,.6),F(w,.6),F(0,1.75)],0xb09358,PINTA);figura(F,-.45,-1.25,1.25,0x77746c,PINTA+.009);figura(F,.42,-1.25,1.7,0x77746c,PINTA+.009)}
  pentagono(via166,78.5,1.85,1);pentagono(via166,212.9,-1.85,-1);pentagono(via166,287,1.85,1);pentagono(via54C,46.6,1.85,1);pentagono(via55A,207.9,-2,-1);yield
  // Recuadros amarillos de paso peatonal, con su figura en hueco.
  const recuadro=(via,s,o,L=2.2,W=1.05)=>{const c=via.F(s,o);if(!aqui(c))return;const [a,e]=via.rumbo(s),F=(x,y)=>[c[0]+a*y-e*x,c[1]+e*y+a*x],q=(x0,x1,y0,y1)=>k.pintura([F(x0,y0),F(x1,y0),F(x1,y1),F(x0,y1)],0xab8f58,PINTA)
   q(-L/2,L/2,-W/2,-W/2+.17);q(-L/2,L/2,W/2-.17,W/2);q(-L/2,-L/2+.2,-W/2+.17,W/2-.17);q(L/2-.2,L/2,-W/2+.17,W/2-.17);q(-L*.22,L*.26,-.1,.06);q(-L*.3,-L*.2,-.09,.09)}
  recuadro(via166,6.2,-1.8);recuadro(via166,6.2,1.8);recuadro(via166,146.7,-1.8);recuadro(via166,146.7,1.8);recuadro(via54C,31.8,-1.8);recuadro(via54C,31.8,1.8);recuadro(via55A,159.4,1.9);recuadro(via55A,159.6,-1.9)
  // Semicírculo del cruce de la 55A.
  if(id==='-16_-26')for(let i=0;i<7;i++){const f=j=>{const a=PI*j/7+.38;return [-3994.6+1.05*cos(a),-6797.9-1.05*sin(a)]};linea(f(i),f(i+1),.12,AMARILLO)}
  yield
  // Letreros: los lee quien maneja hacia ellos; la palabra de abajo queda primero.
  const rotulo=(texto,via,s,o,sen,ancho,alto=1.7)=>{const c=via.F(s,o);if(aqui(c)){const [a,e]=via.rumbo(s);k.letrero(texto,c,[a*sen,e*sen],alto,ancho,BLANCO,PINTA)}}
  rotulo('ZONA',via166,206,0,-1,3.2);rotulo('ESCOLAR',via166,202,0,-1,4.7);yield
  rotulo('ZONA',via166,111.4,0,1,3.2);rotulo('ESCOLAR',via166,115.6,0,1,4.7);rotulo('ZONA',via166,295.8,0,1,3.2);rotulo('ESCOLAR',via166,300,0,1,4.7);yield
  rotulo('ZONA',via54C,53.2,0,1,3.2);rotulo('ESCOLAR',via54C,57.4,0,1,4.7);rotulo('ZONA',via55A,202.6,-.4,-1,3.2);rotulo('ESCOLAR',via55A,198.6,-.4,-1,4.7);yield
  // Óvalo de 30 frente a la palma.
  {const c=via166.F(33,-1.85);if(aqui(c)){const [a,e]=via166.rumbo(33),F=(x,y)=>[c[0]-a*y+e*x,c[1]-e*y-a*x];for(let i=0;i<14;i++){const f=(j,r)=>{const g=j*PI/7;return F(1.1*r*cos(g),1.9*r*sin(g))};k.pintura([f(i,1),f(i+1,1),f(i+1,.86),f(i,.86)],BLANCO,PINTA)}k.letrero('30',F(0,-.75),[-a,-e],1.5,1.15,BLANCO,PINTA)}}
  // Estoperoles: tres hileras corridas de botones blancos.
  const boton=(via,s,o)=>{const p=via.F(s,o);if(aqui(p)){const q=i=>[p[0]+.062*cos(i*PI/3),p[1]+.062*sin(i*PI/3)];for(const i of [0,3])k.pintura([q(i),q(i+1),q(i+2),q(i+3)],0xe6e6e0,PINTA+.012)}}
  for(const [via,...q] of [[via166,124.6,133.1,136.4,138.9,168,172.6,179.3,318,326,330],[via54C,63.6,69.5],[via55A,127,139,145.6,150.5]])for(const s of q){for(let f=0;f<3;f++)for(let o=-3.1+f%2*.25;o<3.2;o+=.5)boton(via,s+f*.42,o);yield}
 }

 // --- Andenes ---
 function* andenes(){
  let c=0
  for(const lado of ['norte','sur']){const g=lado==='norte'?1:-1
   for(const [i,[s0,o0,s1,o1]] of LOTES[lado].entries()){
    const m=estilo(lado,(s0+s1)/2,i),a=[3.81*g,3.81*g],e=[o0*g,o1*g],w=o0-3.81
    const deco=(p,q,x,X,color,y=.009,piel='panete')=>{if(n===2)tira(via166,p,q,[x*g,x*g],[X*g,X*g],piel,color,Y+y)}
    if(m==='ladrillo'){
     tira(via166,s0,s1,a,e,'co_salmon',0xc8bdb8);if(w<1)continue
     // Guía táctil, junta amarilla contra el sardinel, remate gris en la fachada y bandas de concreto cada cinco metros.
     const x=4.92;deco(s0,s1,x,x+.36,0xc4a468);deco(s0,s1,3.83,3.9,0xcf9f3c);deco(s0,s1,o0-.36,o0-.04,0xb9b6ae,.009,'losas')
     for(let s=ceil(s0/5)*5;s<s1-.4;s+=5)deco(s,s+.42,3.91,o0-.37,0xc4c1b9,.018,'losas')
    }else if(m==='rosado'){
     tira(via166,s0,s1,a,e,'losas',0xf6ebe6)
     for(let s=s0+1.4;s<s1;s+=2.7)deco(s,s+.045,3.82,o0-.02,0xb4584a);deco(s0,s1,3.81+w*.52,3.85+w*.52,0xb4584a)
    }else if(m==='damero')tira(via166,s0,s1,a,e,'damero',0xc9b4aa,Y,.75)
    else{tira(via166,s0,s1,a,e,...m);if(w>.6)for(let s=s0+1.6;s<s1;s+=3.1)deco(s,s+.03,3.82,o0-.02,0x7c7972);deco(s0,s0+.06,3.82,min(o0,o1)-.02,0x6f6c66)}
    if(++c%5===0)yield
   }}
  // Rampas de garaje pintadas de amarillo.
  tira(via166,29.6,35.4,[3.82,3.82],[4.03,4.03],'panete',0xcfa03c,Y+.012)
  for(const [s0,s1] of [[28.3,31],[38.8,41],[41.3,43.6],[43.9,46.2],[46.5,48.7]])tira(via166,s0,s1,[-3.84,-3.84],[-5.72,-5.72],'panete',0xcfa03c,Y+(n===2?.03:.012))
  // Filo del sardinel pintado frente al poste de ornamentación.
  if(n===2)tira(via166,233,247,[3.62,3.62],[3.79,3.79],'panete',0xd0a240,.316)
  yield
  // Carrera 54C: el occidente llega a la cerca del colegio.
  const L=(s0,s1,a,e,m,c)=>tira(via54C,s0,s1,a,e,m,c)
  L(41.92,87,[-3.81,-3.81],[-7.6,-6.85],'losas',0xe2ded5);L(41.92,64.8,[3.81,3.81],[5.33,5.6],'losas',0xcfccc4);L(64.8,84,[3.81,3.81],[6.18,6.44],'losas',0xe6e1d6)
  L(4,18.8,[-3.81,-3.81],[-6.9,-6.92],'anden',0xeeebe4);L(18.8,34.1,[-3.81,-3.81],[-6.92,-7],'losas',0xdad6cd);L(4.7,19.1,[3.81,3.81],[5.24,5.59],'losas',0xe6e1d6);L(19.1,34.1,[3.81,3.81],[5.59,5.88],'losas',0xcfccc4)
  if(n===2){for(let s=44;s<86;s+=3.2)tira(via54C,s,s+.03,[-3.83,-3.83],[-6.8,-6.8],'panete',0x7c7972,Y+.009);for(let s=43;s<84;s+=2.9)tira(via54C,s,s+.03,[3.83,3.83],[5.3,5.3],'panete',0x7c7972,Y+.009)}
  yield
  // Carrera 55A: ladrillo en el parque y en el jardín de enfrente, concreto del lado de las casas.
  const LAD=['adoquin',0xf4dcd2],ROSA=['co_salmon',0xd0c0ba]
  tapete(PARQUE,4.6,63,.21,3.2,...LAD);tapete(PARQUE,.21,2.9,5,8.6,...LAD);tapete(PARQUE,1.1,2.9,8.6,72,...LAD)
  tapete(PARQUE,63,84,.21,2.6,...LAD)
  tapete(JARDIN,.21,84,.21,2.5,...ROSA);tapete(JARDIN,.21,2.6,2.5,95,...ROSA)
  tapete(NORTE,.21,2.35,.21,93,'losas',0xd9d5cc);tapete(NORTE,2.35,3.4,.21,.42,'losas',0xd9d5cc)
  tapete(DROGUERIA,.21,2.95,4.4,30.4,'losas',0xe0dcd3)
  if(n===2)for(let v=5;v<30;v+=2.8)tapete(DROGUERIA,.23,2.8,v,v+.03,'panete',0x7c7972,Y+.009)
 }

 // --- Marco local de un objeto: x adelante, z a la derecha, y sobre el suelo del centro ---
 function marco([X,Z],[u,v]){const H=altura(X,Z);return (x,y,z)=>{const a=X+u*x-v*z,c=Z+v*x+u*z;return [a,y+H-altura(a,c),c]}}
 function caja(M,m,c,x0,x1,y0,y1,z0,z1){const f=(...p)=>b.face(m,p.map(q=>M(...q)),c);f([x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]);f([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);f([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0])}
 function tubo(M,c,p,q,r=.015,N=4,m='solid'){b.rod(m,c,M(...p),M(...q),r,r,n===2?N:3)}
 function pano(M,c,...p){b.face('solid',p.map(q=>M(...q)),c)}
 function disco(M,c,x,y,z,r,N=10){const p=i=>[x+r*cos(i*2*PI/N),y+r*sin(i*2*PI/N),z];for(let i=1;i<N-1;i+=2)pano(M,c,p(0),p(i),p(i+1),p((i+2)%N))}
 function rueda(M,x,y,z,r,rin=0x8b8f92){disco(M,0x17181a,x,y,z,r);if(n===2)for(const e of [-1,1])disco(M,rin,x,y,z+e*.014,r*.74,8)}
 // Rueda delgada de bicicleta: aro abierto y cuatro radios.
 function aro(M,x,y,z,r){const N=n===2?14:8,p=(i,R)=>[x+R*cos(i*2*PI/N),y+R*sin(i*2*PI/N),z];for(let i=0;i<N;i++)pano(M,0x1a1b1d,p(i,r*.86),p(i,r),p(i+1,r),p(i+1,r*.86));if(n===2)for(let i=0;i<4;i++){const a=i*PI/4,u=cos(a)*r*.86,v=sin(a)*r*.86;pano(M,0x9a9da0,[x-u-v*.02,y-v+u*.02,z],[x+u-v*.02,y+v+u*.02,z],[x+u+v*.02,y+v-u*.02,z],[x-u+v*.02,y-v-u*.02,z])}}
 function sombrilla(M,x,z,y,r,colores,alto=.36){const N=8,p=i=>[x+r*cos(i*PI/4+.4),y,z+r*sin(i*PI/4+.4)];for(let i=0;i<N;i++){const a=p(i),e=p(i+1),c=colores[i%colores.length];pano(M,c,[x,y+alto,z],e,a);if(n===2)pano(M,c,a,e,[e[0],y-.1,e[2]],[a[0],y-.1,a[2]])}tubo(M,0xd8d8d4,[x,.28,z],[x,y+alto,z],.022)}
 function fruta(M,x,y,z,r,c){const p=[[-r,0],[0,-r],[r,0],[0,r]];for(let i=0;i<4;i++){const [a,e]=p[i],[f,g]=p[(i+1)%4];pano(M,c,[x+f,y,z+g],[x+a,y,z+e],[x,y+r*1.5,z])}}
 function hidrante(p){const M=marco(p,rumboA),c=0xb2332a;b.rod('solid',c,M(0,.29,0),M(0,.38,0),.15,.15,8);b.rod('solid',c,M(0,.38,0),M(0,.86,0),.095,.095,8);b.rod('solid',c,M(0,.86,0),M(0,.99,0),.12,.05,8);tubo(M,0xa52d26,[-.2,.7,0],[.2,.7,0],.055,6);tubo(M,0xa52d26,[0,.66,0],[0,.66,.2],.07,6)}

 // --- Señales: Q(x,y,fuera) en el plano de la lámina, vista por quien maneja hacia `sen` ---
 function senal(via,s,o,sen,piezas,{poste=1}={}){
  const p=via.F(s,o);if(!aqui(p))return;const [a,e]=via.rumbo(s),u=a*sen,v=e*sen,M=marco(p,[u,v]),Q=(x,y,f=0)=>M(-.05-f,y,x)
  const cu=(c,...q)=>b.face('solid',q.map(r=>Q(...r)),c),bola=(c,x,y,r,f,N=12)=>{const h=N===8?.5:0,g=i=>[x+r*sin((i+h)*2*PI/N),y+r*cos((i+h)*2*PI/N),f];for(let i=1;i<N-1;i+=2)cu(c,g(0),g((i+2)%N),g(i+1),g(i))}
  const figura=(x,y,h)=>{const g=(...r)=>cu(0x17181a,...r.map(([i,j])=>[x+i*h,y+j*h,.028]));bola(0x17181a,x+.02*h,y+.9*h,.1*h,.028,8);g([-.1,.42],[.12,.42],[.15,.78],[-.1,.78]);g([-.1,.42],[.02,.42],[-.16,0],[-.3,0]);g([0,.42],[.12,.42],[.3,.04],[.16,0]);g([.1,.76],[.12,.62],[.34,.46],[.38,.56]);g([-.08,.76],[-.34,.52],[-.28,.44],[-.06,.62])}
  if(poste)b.rod('solid',0xb9bcbc,M(0,.28,0),M(0,poste,0),.036,.036,n===2?6:3)
  for(const [tipo,y] of piezas){
   if(tipo==='30'){bola(GRIS,0,y,.38,-.02);bola(ROJO,0,y,.38,0);bola(0xe8e8e4,0,y,.3,.014);if(n===2)letras(b,'solid',0x17181a,'30',.27,(x,t)=>Q(x-anchoLetras('30',.14)*.135,y-.135+t,.028),{grueso:.2})}
   else if(tipo==='pare'){bola(0xc9cccc,0,y,.4,-.02,8);bola(0xe8e8e4,0,y,.4,0,8);bola(ROJO,0,y,.365,.014,8);if(n===2)letras(b,'solid',0xf0f0ec,'PARE',.2,(x,t)=>Q(x-anchoLetras('PARE',.14)*.1,y-.1+t,.028),{grueso:.2})}
   else{const w=tipo==='rombo'?.5:.42,l=tipo==='rombo'?[[0,-w],[w,0],[0,w],[-w,0]]:[[-w,-.4],[w,-.4],[w,.06],[0,.47],[-w,.06]],lam=(c,k2,f)=>{const q=l.map(([x,t])=>[x*k2,y+t*k2,f]);cu(c,...q.slice(0,4));if(q[4])cu(c,q[0],q[3],q[4])}
    lam(GRIS,1,-.02);lam(0x1c1d1e,1,0);lam(LIMON,.93,.014);if(n===2){if(tipo==='rombo')figura(0,y-.27,.56);else{figura(-.17,y-.3,.42);figura(.14,y-.3,.56)}}}
  }
 }

 // --- Postes, cables y señales ---
 function* postes(){
  const r=k.cable,cable=(p,y,q,h,caida,g=.014)=>{if(aqui(mezcla(p,q,.5)))r(p,y,q,h,caida,g,0x202224)}
  // Rollo de cable sobrante colgado del poste.
  const rollo=(M,x,y,z,R)=>{const N=9;for(let i=0;i<N;i++){const f=j=>{const a=j*2*PI/N;return M(x+R*cos(a),y+R*1.15*sin(a),z)};b.rod('hilo',0x1b1c1e,f(i),f(i+1),.035,.035,4)}}
  const L=POSTES.map(([s,o,q={}])=>({s,p:via166.F(s,o),u:via166.rumbo(s),q}))
  for(const [i,{s,p,u,q}] of L.entries()){
   const H=i%3?11:11.6
   if(aqui(p)){
    const M=marco(p,u);b.rod('cement',0xd2cec4,M(0,.2,0),M(0,H,0),.165,.1,n===2?9:5)
    if(q.pie)b.rod('solid',q.pie,M(0,.28,0),M(0,q.rotulo?3:2.5,0),.178,.172,n===2?9:5)
    // Cruceta con aisladores, caja de teléfono y mufas.
    caja(M,'solid',0x6f6a60,-.05,.05,H-.55,H-.44,-1.5,.35);tubo(M,0x55585a,[0,7.05,-.1],[0,7.3,-1.05],.03)
    if(n===2){for(const z of [-1.4,-.75,.2])b.rod('solid',0x5a3d33,M(0,H-.44,z),M(0,H-.24,z),.04,.03,5)
     rollo(M,.05,6.9,-.32,.3);if(i%2)rollo(M,-.16,7.3,-.3,.22);caja(M,'solid',0x2a2c2e,-.13,.13,5.6,6,-.36,-.17);caja(M,'solid',NEGRO,.3,.85,7.02,7.16,-.09,.06)}
    if(q.trafo){for(const z of [-.52,.52])b.rod('solid',0x9ea19c,M(.42,8.2,z),M(.42,9.15,z),.24,.24,n===2?10:6);caja(M,'solid',0x7b7d78,-.1,.7,8.06,8.2,-.85,.85);if(n===2){caja(M,'solid',0x8c8f8b,-.12,.75,9.15,9.24,-.8,.8);caja(M,'solid',0xb3b5b1,-.18,.18,4.4,5.2,-.42,-.18);for(let j=0;j<6;j++)k.cable([p[0],p[1]],9.2,[p[0]+(j%3-1)*.5,p[1]+(j%2-.5)*.7],7.4+j*.12,.35,.016)}}
    // Luminaria sobre la calzada y papeles pegados.
    if(q.luz){tubo(M,0x8b8f90,[0,8.9,-.1],[0,9.3,-1.5],.03);caja(M,'solid',0xa9adae,-.1,.1,9.25,9.36,-2.05,-1.45)}
    if(q.papel&&n===2)for(const [y,c] of [[1.75,0x4f7fb0],[2.02,0xe6e6e2],[1.45,0xdad6cc]])pano(M,c,[-.1,y,-.176],[.1,y,-.176],[.1,y+.24,-.176],[-.1,y+.24,-.176])
    if(q.rotulo&&n===2)yield* letrero(p,u,q.rotulo)
    if(n===2)yield
   }
   // Los cables van por el lado de la calzada: varias casas del norte casi tocan el sardinel.
   // Vano hasta el poste siguiente: la red alta tensa y, abajo, el enredo de telefonía con panzas distintas.
   const z=L[i+1];if(z){const [a,e]=u,N=n===2?6:3;for(let j=0;j<N;j++){const alto=j<2?[H-.25,0]:[7.5-(j-2)*.24,1],x=j<2?(j?-.75:-1.4):-1.15+j*.08,w=o=>[-e*o,a*o],m=w(x);cable([p[0]+m[0],p[1]+m[1]],alto[0],[z.p[0]+m[0],z.p[1]+m[1]],alto[0]-(j%2)*.12,.35+j*.17,j<2?.012:.016+j%3*.004)}}
   // Al poste de enfrente y a las fachadas.
   const g=[...SURES].sort((a,e)=>abs(a-s)-abs(e-s))[0],E=via166.F(g,-4.4);for(let j=0;j<(n===2?3:1);j++)cable(p,7.4-j*.3,E,7.9-j*.35,.45+j*.25,.013)
   if(n===2)for(const [ds,g,h] of [[-9,-1,5.1],[7.5,-1,4.9],[-5,1,5],[8,1,4.8]]){const o=pano166(g,s+ds);if(o){const F=via166.F(s+ds,(o+.02)*g);cable(p,7.1,F,h,.45,.006);if(aqui(mezcla(p,F,.5)))b.box('solid',0x55595b,F[0],h,F[1],.2,.26,.16,Math.atan2(u[1],u[0]))}}
   if(n===2)yield
  }
  // De la esquina de la 54C, hacia el norte por la cerca del colegio.
  {const c=L[3].p;for(const [j,[x,z]] of [[-3827.9,-6888.1],[-3837.3,-6911.7]].entries()){const a=j?[-3827.9,-6888.1]:c;for(let i=0;i<(n===2?5:2);i++)cable(a,7.6-i*.22,[x,z],7.6-i*.2,.3+i*.16,.015)}for(let i=0;i<(n===2?3:1);i++)cable(c,7.5-i*.3,[-3808.3,-6862.5],7.8-i*.3,.5+i*.2,.014)}
  yield
  // En el 95,8 ya está el disco genérico de 30: sólo le falta el pentágono, encima.
  senal(via166,95.8,4.13,1,[['escuela',3.42]],{poste:3.6});senal(via166,175.6,4.16,1,[['rombo',3.15],['30',2.35]],{poste:3.4});senal(via166,283.5,4.2,1,[['escuela',3.15],['30',2.38]],{poste:3.3});senal(via55A,146,-4.1,-1,[['rombo',3.1],['30',2.3]],{poste:3.4})
  {const p=JARDIN.Q(22,.62),q=via166.de(...p);senal(via166,q.s,q.o,1,[['rombo',3.1],['30',2.3]],{poste:3.4})}
  // El pare de la esquina del parque, para quien sale de la 166; desde la 55A se ve su espalda.
  {const q=via166.de(...P(2.6,.95));senal(via166,q.s,q.o,-1,[['pare',2.55]],{poste:2.8})}
 }
 // Palabra pintada de arriba abajo en el poste, mirando a la calle.
 function* letrero(p,[a,e],texto){
  // Hacia el suroriente: así la lee quien entra por la 166.
  const g=PI*.3,N=[-a*sin(g)+e*cos(g),-e*sin(g)-a*cos(g)],R=[N[1],-N[0]],H=altura(...p),h=.145
  for(const [i,c] of [...texto].entries()){const y=2.78-i*.187,w=anchoLetras(c,.14)*h;letras(b,'solid',0x232323,c,h,(x,t)=>{const s=x-w/2,f=.186-s*s*1.6,X=p[0]+N[0]*f+R[0]*s,Z=p[1]+N[1]*f+R[1]*s;return [X,y+t-.1+H-altura(X,Z),Z]},{grueso:.2,pasos:8})}
  yield
 }

 // --- Cosas menudas del andén ---
 function* menudo(){
  const tapa=(via,s,o,r=.42,c=0x47574f)=>{const p=via.F(s,o);if(!aqui(p))return;for(let i=1;i<9;i+=2){const f=j=>[p[0]+r*cos(j*PI/5),p[1]+r*sin(j*PI/5)];k.pintura([f(0),f(i),f(i+1),f((i+2)%10)],c,abs(o)<3.6?PINTA-.004:Y+.012)}}
  const rejilla=(via,s,o,c=0x4b5a54)=>{const p=via.F(s,o);if(!aqui(p))return;tira(via,s-.55,s+.55,[o-.25,o-.25],[o+.25,o+.25],'panete',0x2c302f,PINTA);for(let i=0;i<8;i++)tira(via,s-.52+i*.135,s-.46+i*.135,[o-.24,o-.24],[o+.24,o+.24],'panete',c,PINTA+.009)}
  if(n===2){
   for(const [s,o] of [[10,1.9],[9.4,-2.4],[31,.9],[88,-1.4],[126,1.2],[190,1.3],[238,-1.2],[309,1]])tapa(via166,s,o,.4,s<12?0x3e5c52:0x6a6a66)
   for(const [s,o] of [[11.5,3.2],[11.9,-3.2],[139.8,3.2],[163,3.2],[162.4,-3.2],[226,-3.2],[231,3.2]])rejilla(via166,s,o);tapa(via55A,164.6,.4,.42,0x6d6d6a);rejilla(via54C,44.6,-3.2);yield
   // Cajas de contador y registros en el andén.
   for(const [s,o] of [[21.5,-5.4],[33,-5],[60.5,-5.2],[84.9,5.8],[103,6],[150,-4.6],[173,4.6],[219,4.7],[236,5.6],[262,5.5]])tira(via166,s,s+.7,[o-.2,o-.2],[o+.2,o+.2],'panete',0x5e6a62,Y+.02)
   // Bolardos negros de la cuadra de ladrillo.
   for(const s of [13.9,20.8,23.6,27.2,37.4,49.6]){const p=via166.F(s,-3.96);if(aqui(p)){const M=marco(p,rumboA);b.rod('solid',NEGRO,M(0,.29,0),M(0,1,0),.055,.055,7);b.rod('solid',0x3a3c3e,M(0,1,0),M(0,1.04,0),.066,.05,7)}}
   yield
  }
  // Palma en matera amarilla de concreto, más ancha arriba.
  if(aqui(MATERA)&&n===2){const M=marco(MATERA,via166.rumbo(17)),c=0xd29a27,q=(y,l,w)=>[[-l,y,-w],[l,y,-w],[l,y,w],[-l,y,w]],A=q(.3,.86,.42),B=q(1.12,1.05,.58),D=q(1.12,.94,.47),E=q(1.02,.94,.47)
   for(let i=0;i<4;i++){const j=(i+1)%4;pano(M,c,A[j],A[i],B[i],B[j]);pano(M,0xddab3c,B[j],B[i],D[i],D[j]);pano(M,0x9a7422,D[j],D[i],E[i],E[j])}
   pano(M,0x4a3a2b,E[3],E[2],E[1],E[0]);const [x,z]=MATERA;for(const [i,g] of [[0,.5],[1,-.6],[2,.1]])k.arbusto([x+g,z+(i-1)*.18],{r:.32,alto:.4,y:1,verde:0x66804a})}
  if(aqui(HIDRANTES[1])&&n===2)hidrante(HIDRANTES[1])
  // Armario gris rayado y caneca.
  {const p=via166.F(11.4,5.1);if(aqui(p)&&n===2){const M=marco(p,via166.rumbo(11));caja(M,'cement',0xa9a59c,-.32,.32,.29,2.15,-.2,.2);caja(M,'solid',0x7d7a73,-.36,.36,2.15,2.22,-.24,.24);const R=azar(54);for(let i=0;i<9;i++){const x=-.24+R()*.36,y=.8+R()*1.1;pano(M,0x3d4246,[x,y,-.214],[x+.03,y-.02,-.214],[x+.14,y+.24*R(),-.214],[x+.11,y+.26*R()+.03,-.214])}}}
  {const p=via166.F(188,4.15);if(aqui(p)&&n===2){const M=marco(p,via166.rumbo(188));for(const x of [-.24,.24])tubo(M,0x6e7274,[x,.28,0],[x,1.15,0],.022,5);b.rod('solid',0x7a7f80,M(0,.55,0),M(0,1.12,0),.17,.21,9);b.rod('solid',0x5b6062,M(0,1.12,0),M(0,1.16,0),.22,.22,9)}}
 }

 // --- Esquina del parque ---
 function* esquinaParque(){
  const lejos=n<2,R=azar(1510)
  // Troncos de más: cada árbol de la fila sale en dos o tres varas que se abren bajo la copa.
  for(const [i,[u,v,h]] of ARBOLES.entries()){if(lejos&&i>13)break
   if(i>13&&i%2)continue;const N=lejos?1:i<14?3:2,g=R()*6.28
   for(let j=0;j<N;j++){const a=g+j*2.3+R()*.5,x=cos(a),z=sin(a),s=.95+R()*.8,c=[0xd2ccb6,0xc3bda8,0xdad2ba][(i+j)%3],q=(d,y)=>{const [X,Z]=P(u+x*d,v+z*d);return [X,y,Z]},y=.9+R()*(j?.8:1.2),e=j?.04:.34
    // La primera nace del suelo; las demás se abren en horqueta del tronco.
    if(!j)b.rod('trunk',c,q(.1,.1),q(e,y),.17,.14,lejos?3:5);b.rod('trunk',c,q(e,y),q(s,h*.42),.14,.09,lejos?3:5);if(!lejos)b.rod('trunk',c,q(s,h*.42),q(s*1.6,h*.62),.09,.045,4)}
   if(i%6===5)yield}
  yield
  // Matas del cantero y cinta amarilla entre troncos.
  if(!lejos){for(let i=0;i<64;i++){const v=8.9+R()**1.25*52,r=i%6?.2+R()*.26:.36+R()*.12,p=P(r+.1+R()*(.92-r),v),a=i%6?.22+R()*.4:.7+R()*.5;k.arbusto(p,{r,alto:a,y:PISO,verde:[0xdbe8a8,0xb8d088,0xe6e8a0,0xe8dca0][i%4],flor:i%9===4?0xf0dc80:undefined})}
   for(const [i,j] of [[0,1],[1,2],[2,3],[3,4]])for(const y of [.95,1.08]){const p=P(ARBOLES[i][0]-.24,ARBOLES[i][1]),q=P(ARBOLES[j][0]-.24,ARBOLES[j][1]),m=mezcla(p,q,.5),e=.12+.1*R();for(const [a,f,h,l] of [[p,m,y,y-e],[m,q,y-e,y+.03]])b.face('solid',[[a[0],h,a[1]],[f[0],l,f[1]],[f[0],l+.05,f[1]],[a[0],h+.05,a[1]]],0xd8b52c)}
   yield}
  // En la calle van parqueados sobre la calzada; aquí suben al andén, contra el sardinel, y queda libre todo el lado del parque.
  for(const [p,i] of BICITAXIS){bicitaxi(marco(p,i%4===2?rumboA:rumboA.map(x=>-x)),[0x1d3a88,0x182d6e,0x24479c,0x1b3478][i%4],i);yield}
  // Carrito de frutas con su sombrilla de colores y la bicicleta contra el sardinel.
  {const M=marco(FRUTAS,rumboB);caja(M,'solid',0xe2ded2,-.8,.8,.86,1,-.37,.37);if(n===2){caja(M,'solid',0x3f7d4a,-.82,-.55,.98,1.06,-.39,.39);tubo(M,0x3f7d4a,[.8,.95,-.3],[1.15,.98,-.3],.018);tubo(M,0x3f7d4a,[.8,.95,.3],[1.15,.98,.3],.018)
    const C=[0x7f9d33,0x93a93c,0xc9a532,0x4d6a2e,0xc9772c,0x8aa53a];for(let i=0;i<9;i++)for(let j=0;j<4;j++){const c=C[floor(i/1.6)%6];fruta(M,-.46+i*.145,1,-.26+j*.17,.085,c);if(i%2&&j%2)fruta(M,-.46+i*.145,1.09,-.2+j*.17,.08,c)}}
   for(const z of [-.36,.36])aro(M,.35,.59,z,.3);for(const z of [-.3,.3])tubo(M,0x55524a,[-.7,.3,z],[-.7,.87,z],.02)
   sombrilla(M,0,.05,2.3,1.12,[0xd06a62,0x8d80bd,0xdcc255,0xc95f5a,0x7f76b6,0xe0cf72]);const B=marco(P(.42,5.5),rumboB);bicicleta(B,0x2a2c30)}
  yield
  // Carrito blanco con sombrilla azul.
  {const M=marco(BLANCOC,rumboA);caja(M,'solid',0xe4e4df,-.42,.42,.5,1.16,-.3,.3);if(n===2){caja(M,'solid',0xc9cbc8,-.45,.45,1.16,1.2,-.33,.33);caja(M,'solid',0x7a4a34,-.36,.02,1.2,1.62,-.22,.2);caja(M,'solid',0xa8422f,.08,.36,1.2,1.42,-.2,.16);caja(M,'solid',0xd9dcd9,-.76,-.46,.42,.9,-.24,.24);for(let i=0;i<6;i++)fruta(M,-.7+i%3*.1,.9,-.12+floor(i/3)*.2,.06,[0xc23a30,0x3a78b0,0xe0c040][i%3])}
   for(const [x,z] of [[-.3,-.27],[.3,-.27],[-.3,.27],[.3,.27]])rueda(M,x,.4,z,.11);sombrilla(M,.05,.02,2.35,1.08,[0x5b62b0,0x6a70bd])}
  // Puesto rojo de la otra esquina.
  {const M=marco(PUESTO,DROGUERIA.a),r=0xc23530;for(const x of [-.36,.36])for(const z of [-.3,.3])tubo(M,r,[x,.29,z],[x,2.06,z],.018);for(const y of [.55,.86])caja(M,'solid',0xe6e4de,-.36,.36,y,y+.025,-.3,.3);caja(M,'solid',0xefeee9,-.55,.55,1.16,1.19,-.38,.38);caja(M,'solid',r,.33,.37,.32,1.14,-.3,.3);caja(M,'solid',0xdad7cf,-.37,-.33,.32,1.14,-.3,.3)
   if(n===2){for(let i=0;i<6;i++)for(const z of [-.36,.36])pano(M,i%2?0xefeee9:r,[-.42+i*.14,1.95,z*1.15],[-.28+i*.14,1.95,z*1.15],[-.28+i*.14,2.1,z*.7],[-.42+i*.14,2.1,z*.7]);const C=[0xc23530,0xe0a030,0x3f7d4a,0x8a5a3c];for(let i=0;i<12;i++)caja(M,'solid',C[i%4],-.3+i%4*.16,-.19+i%4*.16,[.575,.885,1.19][floor(i/4)],[.575,.885,1.19][floor(i/4)]+.14,-.2,.1)}
   sombrilla(M,0,0,2.2,.93,[0xc93a34,0xd2453d])}
  hidrante(HIDRANTES[0]);yield
  if(n<2)return
  // Arcos con tablero en los dos fondos de la cancha, y postes de la malla.
  const c=[[-4030.3,-6771.4],[-4021.2,-6749.3],[-4009.3,-6754.4],[-4018.6,-6776.4]]
  for(const [A,B,D] of [[c[0],c[3],c[1]],[c[1],c[2],c[0]]]){const m=mezcla(A,B,.5),l=dist(A,B),e=mezcla(c[0],c[2],.5),w=[(e[0]-m[0]),(e[1]-m[1])],h=hypot(...w),M=marco([m[0]+w[0]/h*.35,m[1]+w[1]/h*.35],[w[0]/h,w[1]/h]),o=0xdadad4
   for(const z of [-1.5,1.5]){tubo(M,o,[0,.15,z],[0,2.1,z],.045,6);tubo(M,o,[0,2.1,z],[-.8,.15,z],.025);tubo(M,o,[0,2.1,z*.35],[.25,2.95,z*.35],.03)}tubo(M,o,[0,2.1,-1.5],[0,2.1,1.5],.045,6)
   caja(M,'solid',0xe9e9e4,.24,.28,2.75,3.75,-.85,.85);for(let i=0;i<8;i++){const f=j=>[.55+.23*cos(j*PI/4),3.05,.23*sin(j*PI/4)];tubo(M,0xc2542c,f(i),f(i+1),.012,3)}}
  for(let i=0;i<4;i++){const A=c[i],B=c[(i+1)%4],l=dist(A,B),N=round(l/4);for(let j=0;j<N;j++)k.poste(mezcla(A,B,j/N),.15,i%2?4.2:2.6,.03,0x3d5a45)}
 }
 function bicicleta(M,c){for(const x of [-.52,.52])aro(M,x,.63,0,.34);const q=(x,y,X,Y,r=.016)=>tubo(M,c,[x,y,0],[X,Y,0],r,4);q(-.52,.63,-.05,.6);q(-.05,.6,-.2,1.12);q(-.05,.6,.36,1.05);q(-.18,1.05,.36,1.08);q(-.52,.63,-.18,1.02);q(.52,.63,.34,1.22);tubo(M,NEGRO,[.36,1.24,-.27],[.36,1.24,.27],.014);if(n===2)caja(M,'solid',NEGRO,-.33,-.09,1.12,1.18,-.06,.06)}
 function bicitaxi(M,c,i){
  // Cabina de lona sobre dos ruedas atrás; adelante, manubrio y una rueda. Las medidas salen de la foto.
  const y=.29,o=[0x17202f,0x1b2a5e][i%2]
  for(const z of [-.5,.5])rueda(M,-.55,y+.28,z,.28,0x5c6063);rueda(M,1.02,y+.28,0,.28,0x5c6063)
  caja(M,'solid',0x23262b,-.95,.28,y+.3,y+.4,-.44,.44);caja(M,'solid',o,-1,1,y+1.72,y+1.8,-.55,.55);pano(M,c,[-.96,y+.4,-.5],[-.96,y+.4,.5],[-.98,y+1.74,.5],[-.98,y+1.74,-.5])
  for(const z of [-.51,.51]){pano(M,c,[-.96,y+.36,z],[.26,y+.36,z],[.26,y+.86,z],[-.96,y+.86,z]);pano(M,c,[-.96,y+1.42,z],[.95,y+1.55,z],[.95,y+1.73,z],[-.96,y+1.73,z])}
  if(n<2)return
  for(const z of [-.5,.5]){pano(M,c,[-.96,y+.86,z],[-.55,y+.86,z],[-.62,y+1.44,z],[-.96,y+1.44,z]);tubo(M,0x3a3f48,[.26,y+.36,z],[.26,y+1.72,z],.018);tubo(M,0x3a3f48,[.95,y+.95,z*.8],[.95,y+1.72,z],.016)}
  caja(M,'solid',0x2b3f88,-.85,-.35,y+.4,y+.72,-.42,.42);caja(M,'solid',0x24346f,-.93,-.8,y+.72,y+1.25,-.42,.42)
  // Lona transparente del frente y paragolpes.
  pano(M,0x7f93ad,[.96,y+.95,-.42],[.96,y+.95,.42],[.96,y+1.55,.46],[.96,y+1.55,-.46]);pano(M,c,[1,y+.5,-.36],[1,y+.5,.36],[.96,y+.95,.42],[.96,y+.95,-.42])
  tubo(M,0x54585c,[.28,y+.4,0],[.86,y+.62,0],.028);tubo(M,0x54585c,[1.02,y+.28,.05],[.82,y+1.1,0],.022);tubo(M,NEGRO,[.8,y+1.1,-.3],[.8,y+1.1,.3],.016);caja(M,'solid',NEGRO,.34,.6,y+.72,y+.8,-.11,.11);tubo(M,0x54585c,[.46,y+.45,0],[.46,y+.74,0],.022)
  if(i%3===0)caja(M,'solid',0xb23a30,-1.02,-.97,y+.42,y+.56,-.46,.46)
 }
}
