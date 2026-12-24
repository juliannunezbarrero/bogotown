// Teatros de Chapinero y Teusaquillo: Nacional Fanny Mikey (con las casas de ladrillo de su cuadra).
// Cada fachada se mide contra foto de calle y sustituye su predio.
// En las fachadas t corre de izquierda a derecha vista desde la calle, y es la altura sobre el andén y s sale hacia la calle.
const predios={
 '2_10':[2007614826,97890019,61110407,1580202860],
 '2_14':[2219165203,2219165204],
 '1_11':[741684677,81208390,895809099,1063364392,192756162,235899594,388322560],
 '2_24':[2219206155,2219206156],
 '6_23':[2220340739],
 '1_12':[2218821174],
 '0_22':[2218534442]
}
export const celdasTeatros=Object.keys(predios)
export const prediosTeatros=Object.values(predios).flat()
export const sustituye=(id,sector)=>predios[sector]?.includes(id)??false

const frente=(a,z)=>{const l=Math.hypot(z[0]-a[0],z[1]-a[1]),d=[(z[0]-a[0])/l,(z[1]-a[1])/l];return {o:[(a[0]+z[0])/2,(a[1]+z[1])/2],d,n:[-d[1],d[0]],l}}
const en=(f,t,s=0)=>[f.o[0]+f.d[0]*t+f.n[0]*s,f.o[1]+f.d[1]*t+f.n[1]*s]
export const nacional=frente([514.15,2407.6],[503.65,2406.95])
// Casa de ladrillo al oriente: hastial y cuerpo retirado; al occidente, casa plana, hastial con maderas y ala de la esquina.
const hastialO=frente([521.45,2411.65],[517.05,2411.2]),retiroO=frente([517,2413.4],[513.65,2413.1])
const plana=frente([503.35,2409.3],[495.5,2408.5]),hastial=frente([495.5,2408.45],[486.75,2408.8]),ala=frente([486.75,2408.8],[479.35,2408.25])
export const cercaJardin=frente([521.8,2408.2],[514.45,2407.7])

const astorF=frente([292.55,2817.7],[316.25,2820.5])
const casaF=frente([460.9,5984.95],[467.35,6009.2]),andenCasa=frente([456.9,5986],[463.2,6010.2])
const parqueF=frente([1656,5909.2],[1668.2,5906.7]),andenParque=frente([1656.6,5912.2],[1668.8,5909.7])
const royalF=frente([211.95,2847.5],[226.85,2894]),andenRoyal=frente([208.5,2848.5],[223.4,2895])
const casaEF=frente([48.1,5586.05],[32.95,5562.65]),cercaE=frente([50.8,5584.4],[35.7,5561.1])
const hoja=(f,t0,t1,s0,s1)=>[en(f,t0,s0),en(f,t1,s0),en(f,t1,s1),en(f,t0,s1)]
// El vestíbulo del Teatro Libre queda bajo la marquesina y se pisa: chocan el muro, el fondo y la sala.
const huellas={
 // El teatro queda atrás de su terraza: sólo chocan la sala, el costado de la valla y las barandas.
 2220340739:[[en(parqueF,-6.2,0),en(parqueF,-2.45,0),en(parqueF,-2.45,-3),en(parqueF,2.55,-3),en(parqueF,2.55,0),en(parqueF,6.2,0),en(parqueF,6.2,-4),[1681.2,5900],[1680.3,5895],[1666.6,5897.9],[1666,5894.9],[1665,5895.1],[1661.9,5878.5],[1662.9,5878.3],[1661.3,5871.5],[1665.2,5870.6],[1664.7,5868.7],[1645.3,5872.7],[1645.6,5874.7],[1649.4,5873.8],[1650.7,5880.8],[1651.7,5880.6],[1654.8,5897.3]]],
 741684677:[[[289.3,2783.7],[297.2,2783.8],[298.4,2812.9],[294.6,2812.4],[294.2,2817.9],[292.5,2817.7]]],
 81208390:[[[297.2,2783.8],[303.2,2784],[306.5,2813.8],[298.3,2812.9]]],
 895809099:[[[303.2,2784],[313.2,2784.3],[316.4,2820.2],[309.6,2819.4],[310.2,2814.3],[306.5,2813.8]]],
 1063364392:[],
 192756162:[[[283.6,2813.4],[283,2802],[290.6,2801.2],[292.2,2814.4]]],
 2219165203:[[[463.6,3336.1],[478.4,3331.6],[478.4,3336.3],[484.75,3336.3],[482.8,3362.8],[463.7,3363.2],[461.2,3338.3]]]
}
export const huellasNacional=id=>huellas[id]
// Puertas por las que se llega a pie: teatro, punto frente a la hoja.
export const accesos=[['Teatro Nacional',en(nacional,1.9,.6)],['La Casa del Teatro Nacional',en(casaF,0,.75)],['Teatro El Parque',en(parqueF,0,-2.3)],['Royal Center',en(royalF,11.6,.75)],['Casa E Borrero',en(casaEF,-9.5,.8)],['Astor Plaza',en(astorF,-1,-4.8)],['Teatro Libre',[479,3334]],['Teatro Libre, puertas negras',[482.2,3335.7]]]
export function murosInstitucionales(id,rect){
 if(id==='1_11'){const g=Math.atan2(astorF.d[1],astorF.d[0]);for(const [t,s,a,l] of [[-11.7,1.3,.2,3.4],[5.2,1.3,.2,3.8],[8.6,3.15,6.6,.2],[11.7,4.4,.25,2.2]]){const p=en(astorF,t,s);rect(p[0],p[1],a,l,g)}}
 if(id==='1_12')for(const [t,z,a,l] of [[7.8,2.62,23.4,.12],[22,3.85,4.7,.12]]){const p=en(royalF,t,z);rect(p[0],p[1],a,l,Math.atan2(royalF.d[1],royalF.d[0]))}
 if(id==='0_22')for(const [t,z,a,l] of [[4.45,-.4,18.9,.9],[-13.6,-.15,.5,.4]]){const p=en(cercaE,t,z);rect(p[0],p[1],a,l,Math.atan2(cercaE.d[1],cercaE.d[0]))}
 if(id==='2_24')for(const [t,z,a,l] of [[-3.1,.9,3,1.6],[4.22,1.35,.25,2.7]]){const p=en(casaF,t,z);rect(p[0],p[1],a,l,Math.atan2(casaF.d[1],casaF.d[0]))}
 if(id==='6_23')for(const [t,z,a,l] of [[-5.2,.9,2,1.2],[5.65,.9,1.9,1.2],[13.5,-2.95,12.6,1.3],[-4.05,1.05,.84,1.7],[4.45,1.05,.84,1.7]]){const p=en(parqueF,t,z);rect(p[0],p[1],a,l,Math.atan2(parqueF.d[1],parqueF.d[0]))}
 if(id==='2_14')rect(485.3,3331.2,.8,.8)
 if(id==='2_10'){
  const c=cercaJardin,p=en(c,.9,0);rect(p[0],p[1],5.5,.3,Math.atan2(c.d[1],c.d[0]))
  const g=en(hastial,2.2,.6);rect(g[0],g[1],4.2,1.1,Math.atan2(hastial.d[1],hastial.d[0]))
 }
}

// Árboles que la foto no muestra delante de las entradas, y locales genéricos que caían sobre estas fachadas.
const talados={'2_10':[[511.4,2400.8]],'2_13':[[473.3,3320.8]],'2_24':[[455.4,5988.9]]}
const sinLocal={'2_10':[[482,522,2404,2416]],'1_11':[[281,331,2808,2831]],'2_24':[[448,472,5965,6012]],'1_12':[[205,230,2845,2898]],'0_22':[[28,54,5558,5590]]}
export function arboladoOnce(id,d){
 const fuera=talados[id];if(fuera)d[3]=d[3].filter(([x,z])=>!fuera.some(q=>Math.hypot(q[0]-x,q[1]-z)<.6))
 const zonas=sinLocal[id];if(zonas&&d[6])d[6]=d[6].filter(([x,z])=>!zonas.some(q=>x/10>q[0]&&x/10<q[1]&&z/10>q[2]&&z/10<q[3]))
}

// Terrazas y gradas por las que se sube a pie: [frente, andén que da la cota, t0, t1, s0, s1 del descanso, alto, gradas, huella].
const andenAstor=frente([292.4,2824.6],[316.6,2827.5])
const terrazas=[[astorF,andenAstor,-11.7,5.1,-5.5,2.85,1.15,4,.36],[royalF,andenRoyal,-4,19.6,-.35,2.7,1.2,5,.34],[royalF,andenRoyal,-24.4,-4,0,2.9,.62,3,.36],[casaF,andenCasa,-1.6,4.1,-.3,1.2,1,5,.36],[parqueF,andenParque,-3.75,4.1,-3,.9,.85,4,.34]]
let suelo=null
// Alto del piso sobre el terreno, para el peatón (lo consulta sedes.js).
export function pisoMuelle(x,z){return suelo?pisoEn(terrazas,suelo,x,z):null}
function pisoEn(terrazas,suelo,x,z){
 for(const [f,a,t0,t1,s0,s1,alto,N,paso] of terrazas){
  const u=x-f.o[0],v=z-f.o[1],t=u*f.d[0]+v*f.d[1],s=u*f.n[0]+v*f.n[1]
  if(t<t0||t>t1||s<s0||s>s1+(N-1)*paso)continue
  const h=cotaDe(suelo,a)+alto-Math.max(0,Math.ceil((s-s1)/paso))*alto/N-suelo(x,z)
  if(h>.2)return h
 }
 return null
}
const cotaDe=(altura,f)=>Math.max(...[-.5,-.25,0,.25,.5].map(k=>altura(...en(f,f.l*k,1.2))))+.17

function taller(b,altura,T,n){
 // Cara con la normal hacia fuera respecto de ref; sólo de tres o cuatro puntos.
 function poli(m,c,p,nx,ny,nz){
  const [a,q,r]=p,ux=q[0]-a[0],uy=q[1]-a[1],uz=q[2]-a[2],vx=r[0]-a[0],vy=r[1]-a[1],vz=r[2]-a[2]
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
  if(x*x+y*y+z*z<1e-10)return
  if(x*nx+y*ny+z*nz<0)p=p.slice().reverse()
  const plano=Math.abs(ny)>.8,h=Math.hypot(nx,nz)||1
  const uv=p.flatMap(([x,y,z])=>plano?[x%100*.5,z%100*.5]:[((x%100)*nz-(z%100)*nx)/h*.5,y%50*.5])
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 }
 // Todo lo que sigue recibe w={f,y}: un frente y la cota de su andén.
 const P=(w,t,y,s)=>{const q=en(w.f,t,s);return [q[0],w.y+y,q[1]]}
 const cara=(w,m,c,p,s)=>poli(m,c,p.map(([t,y])=>P(w,t,y,s)),w.f.n[0],0,w.f.n[1])
 const panel=(w,m,c,t0,t1,y0,y1,s)=>cara(w,m,c,[[t0,y0],[t1,y0],[t1,y1],[t0,y1]],s)
 // Lámina plana de contorno libre, con huecos.
 function lamina(w,m,c,contorno,s,huecos=[]){
  const v=q=>q.map(p=>new T.Vector2(p[0],p[1])),todos=[contorno,...huecos].flat()
  for(const k of T.ShapeUtils.triangulateShape(v(contorno),huecos.map(v)))cara(w,m,c,k.map(i=>todos[i]),s)
 }
 // Canto entre dos profundidades siguiendo una línea; hacia=1 mira a su izquierda.
 function canto(w,m,c,linea,s0,s1,hacia=1,cerrado=false){
  const N=linea.length
  for(let i=0;i<N-(cerrado?0:1);i++){
   const [a,e]=linea[i],[q,g]=linea[(i+1)%N],l=Math.hypot(q-a,g-e);if(l<1e-4)continue
   const x=-(g-e)/l*hacia,y=(q-a)/l*hacia
   poli(m,c,[P(w,a,e,s0),P(w,q,g,s0),P(w,q,g,s1),P(w,a,e,s1)],w.f.d[0]*x,y,w.f.d[1]*x)
  }
 }
 const area=p=>p.reduce((s,[x,y],i)=>s+x*p[(i+1)%p.length][1]-y*p[(i+1)%p.length][0],0)
 // Pieza con relieve: cara al frente y cantos.
 function relieve(w,m,c,contorno,s0,s1,huecos=[]){
  lamina(w,m,c,contorno,s1,huecos)
  canto(w,m,c,contorno,s0,s1,area(contorno)>0?-1:1,true)
  for(const h of huecos)canto(w,m,c,h,s0,s1,area(h)>0?1:-1,true)
 }
 // Moldura entre dos líneas con el mismo número de puntos.
 function moldura(w,m,c,A,B,s0,s1,cerrado=false,soloCara=false){
  for(let i=0;i<A.length-(cerrado?0:1);i++){const j=(i+1)%A.length;cara(w,m,c,[A[i],A[j],B[j],B[i]],s1)}
  if(soloCara)return
  const lado=Math.sign((A[1][0]-A[0][0])*(B[0][1]-A[0][1])-(A[1][1]-A[0][1])*(B[0][0]-A[0][0]))||1
  canto(w,m,c,A,s0,s1,-lado,cerrado);canto(w,m,c,B,s0,s1,lado,cerrado)
 }
 function caja(w,m,c,t0,t1,y0,y1,s0,s1,mt=m){
  panel(w,m,c,t0,t1,y0,y1,s1)
  const D=w.f.d,N=w.f.n
  poli(m,c,[P(w,t0,y0,s0),P(w,t0,y0,s1),P(w,t0,y1,s1),P(w,t0,y1,s0)],-D[0],0,-D[1])
  poli(m,c,[P(w,t1,y0,s0),P(w,t1,y0,s1),P(w,t1,y1,s1),P(w,t1,y1,s0)],D[0],0,D[1])
  poli(mt,c,[P(w,t0,y1,s0),P(w,t1,y1,s0),P(w,t1,y1,s1),P(w,t0,y1,s1)],0,1,0)
  if(y0>.3)poli(m,c,[P(w,t0,y0,s0),P(w,t1,y0,s0),P(w,t1,y0,s1),P(w,t0,y0,s1)],0,-1,0)
 }
 // Muro de costado o de fondo entre dos puntos del marco, mirando hacia (lt,ls).
 const costado=(w,m,c,a,q,y0,y1,lt,ls)=>poli(m,c,[P(w,a[0],y0,a[1]),P(w,q[0],y0,q[1]),P(w,q[0],y1,q[1]),P(w,a[0],y1,a[1])],w.f.d[0]*lt+w.f.n[0]*ls,0,w.f.d[1]*lt+w.f.n[1]*ls)
 const techo=(w,m,c,p)=>poli(m,c,p.map(([t,y,s])=>P(w,t,y,s)),0,1,0)
 const fondo=(w,m,c,p)=>poli(m,c,p.map(([t,y,s])=>P(w,t,y,s)),0,-1,0)
 const vara=(w,c,a,q,r,m='solid')=>{const u=P(w,...a),v=P(w,...q);b.rod(m,c,[u[0],u[1]-altura(u[0],u[2]),u[2]],[v[0],v[1]-altura(v[0],v[2]),v[2]],r,r,r<.03?3:n===2?5:4)}
 // Globo de luz: de noche lo enciende el difusor que ya usan los faroles del Virrey.
 function globo(w,t,y,s,r,c='#f1efe4',m='difusorVirrey'){
  const q=en(w.f,t,s),L=n===2&&r>.14?8:5,A=n===2?[-1,-.6,.6,1]:[-1,0,1]
  const pt=(i,h)=>{const k=Math.sqrt(Math.max(0,1-h*h))*r,g=i*2*Math.PI/L;return [q[0]+Math.cos(g)*k,w.y+y+h*r,q[1]+Math.sin(g)*k]}
  for(let j=0;j<A.length-1;j++)for(let i=0;i<L;i++){
   const g=(i+.5)*2*Math.PI/L,h=(A[j]+A[j+1])/2,x=Math.cos(g),z=Math.sin(g)
   const a=pt(i,A[j]),e=pt(i+1,A[j]),d=pt(i+1,A[j+1]),o=pt(i,A[j+1])
   poli(m,c,Math.abs(A[j])===1&&A[j]<0?[a,d,o]:A[j+1]===1?[a,e,d]:[a,e,d,o],x,h,z)
  }
 }
 // Copa podada en bola: racimos del follaje del juego alrededor de un corazón oscuro.
 function copa(w,t,y,s,r){
  globo(w,t,y,s,r*(n===2?.66:.82),'#3b4d2b','solid')
  if(n<2)return
  const q=en(w.f,t,s),N=22
  for(let i=0;i<N;i++){
   const h=1-2*(i+.5)/N,g=i*2.39996,l=Math.sqrt(1-h*h),x=l*Math.cos(g),z=l*Math.sin(g),R=r*.56,a=-Math.sin(g),c=Math.cos(g),U=[-h*Math.cos(g),l,-h*Math.sin(g)]
   const v=(m,o)=>{const X=q[0]+x*r*.78+R*(a*m+U[0]*o),Z=q[1]+z*r*.78+R*(c*m+U[2]*o);return [X,w.y+y+h*r*.72+R*U[1]*o-altura(X,Z),Z]}
   b.face('follaje',[v(-1,-1),v(1,-1),v(1,1),v(-1,1)],h>.2?0xb9c89a:h>-.4?0x9db083:0x7f9168,[.505,.505,.994,.505,.994,.994,.505,.994])
  }
 }
 const cota=f=>cotaDe(altura,f)
 return {n,altura,T,poli,P,cara,panel,lamina,canto,relieve,moldura,caja,costado,techo,fondo,vara,globo,copa,cota}
}
const arco=(cx,cy,rx,ry,a0,a1,pasos)=>Array.from({length:pasos+1},(_,i)=>{const a=(a0+(a1-a0)*i/pasos)*Math.PI/180;return [cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]})
const espejo=p=>p.map(([x,y])=>[-x,y]).reverse()
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]]

// ------------------------------------------------------------------ Letras
// Dibujo de cada letra en una caja de alto 1: trazos rectos [x0,y0,x1,y1,grueso] y curvas [cx,cy,rx,ry,a0,a1,grueso].
// g es trazo grueso y d delgado, como en la romana tallada; las patas (remates) van aparte.
const g=.17,d=.08
const romanas={
 A:[.86,[[.10,0,.42,1,d],[.76,0,.44,1,g],[.22,.36,.62,.36,d]],[[.10,0],[.76,0]]],
 B:[.68,[[.16,0,.16,1,g],[.16,.96,.36,.96,d],[.16,.53,.38,.53,d],[.16,.04,.38,.04,d]],[],[[.36,.745,.19,.215,-90,90,.13],[.38,.285,.22,.245,-90,90,.14]]],
 C:[.80,[[.72,.70,.72,.90,d]],[],[[.45,.5,.36,.46,48,312,.13]]],
 D:[.86,[[.16,0,.16,1,g],[.16,.96,.38,.96,d],[.16,.04,.38,.04,d]],[],[[.38,.5,.37,.46,-90,90,.14]]],
 E:[.64,[[.16,0,.16,1,g],[.16,.96,.56,.96,d],[.16,.52,.46,.52,d],[.16,.04,.58,.04,d],[.56,.80,.56,1,d],[.58,0,.58,.22,d]],[]],
 G:[.88,[[.72,.70,.72,.90,d],[.72,.10,.72,.46,g],[.58,.46,.84,.46,d]],[],[[.45,.5,.36,.46,48,312,.13]]],
 I:[.34,[[.17,0,.17,1,g]],[[.17,0],[.17,1]]],
 L:[.62,[[.16,0,.16,1,g],[.16,.04,.56,.04,d],[.56,0,.56,.24,d]],[[.16,1]]],
 M:[1.04,[[.13,0,.17,1,d],[.17,1,.50,.10,g],[.50,.10,.85,1,d],[.86,1,.90,0,g]],[[.13,0],[.90,0]]],
 N:[.88,[[.15,0,.15,1,d],[.15,1,.72,0,g],[.72,0,.72,1,d]],[[.15,0],[.72,1]]],
 O:[.92,[],[],[[.46,.5,.37,.46,0,360,.13]]],
 Q:[.92,[[.52,.26,.86,-.12,g]],[],[[.46,.5,.37,.46,0,360,.13]]],
 K:[.82,[[.16,0,.16,1,g],[.70,1,.26,.44,d],[.32,.54,.68,0,g]],[[.16,0],[.16,1],[.70,1],[.70,0]]],
 P:[.72,[[.16,0,.16,1,g],[.16,.96,.36,.96,d],[.16,.46,.36,.46,d]],[[.16,0]],[[.36,.71,.22,.25,-90,90,.14]]],
 Z:[.74,[[.08,.96,.66,.96,d],[.08,.04,.68,.04,d],[.64,.96,.12,.04,g],[.10,.78,.10,.98,d],[.66,.04,.66,.24,d]],[]],
 R:[.80,[[.16,0,.16,1,g],[.16,.96,.36,.96,d],[.16,.50,.36,.50,d],[.38,.50,.70,0,g]],[[.16,0],[.72,0]],[[.36,.73,.20,.23,-90,90,.13]]],
 S:[.60,[],[],[[.30,.74,.17,.22,35,270,.12],[.30,.26,.19,.22,-145,90,.13]]],
 T:[.76,[[.38,0,.38,1,g],[.06,.96,.70,.96,d],[.06,.78,.06,1,d],[.70,.78,.70,1,d]],[[.38,0]]],
 U:[.86,[[.17,.36,.17,1,g],[.69,.36,.69,1,d]],[[.17,1],[.69,1]],[[.43,.36,.26,.32,180,360,.11]]],
 V:[.84,[[.12,1,.42,0,g],[.42,0,.72,1,d]],[[.12,1],[.72,1]]],
 X:[.84,[[.12,1,.70,0,g],[.68,1,.12,0,d]],[[.12,1],[.70,1],[.12,0],[.70,0]]],
 'É':[.64,[[.16,0,.16,1,g],[.16,.96,.56,.96,d],[.16,.52,.46,.52,d],[.16,.04,.58,.04,d],[.56,.80,.56,1,d],[.58,0,.58,.22,d],[.30,1.10,.48,1.30,.10]],[]],
 ' ':[.42,[],[]]
}
// Palo seco grueso: avisos de lámina del San Jorge y del Jorge Eliécer Gaitán. g es el grueso del trazo.
const palo=g=>{const m=g/2,a=1-m;return {
 A:[.80,[[m+.02,0,.40,1,g],[.78-m,0,.40,1,g],[.2,.28,.6,.28,g*.85]],[]],
 C:[.76,[],[],[[.42,.5,.42-m,.5-m,48,312,g]]],
 D:[.76,[[.03+m,0,.03+m,1,g],[.03+m,a,.34,a,g],[.03+m,m,.34,m,g]],[],[[.34,.5,.40-m,.5-m,-90,90,g]]],
 E:[.60,[[.03+m,0,.03+m,1,g],[.03+m,a,.58,a,g],[.03+m,.5,.52,.5,g*.9],[.03+m,m,.58,m,g]],[]],
 G:[.82,[[.76-m,.5,.76-m,.16,g],[.44,.46,.76,.46,g*.85]],[],[[.42,.5,.42-m,.5-m,48,318,g]]],
 H:[.76,[[.03+m,0,.03+m,1,g],[.73-m,0,.73-m,1,g],[.03+m,.5,.73-m,.5,g*.9]],[]],
 I:[.24,[[.12,0,.12,1,g]],[]],
 J:[.50,[[.44-m,.28,.44-m,1,g]],[],[[.22,.28,.22-m,.28-m,180,360,g]]],
 L:[.56,[[.03+m,0,.03+m,1,g],[.03+m,m,.54,m,g]],[]],
 M:[.96,[[.03+m,0,.03+m,1,g],[.03+m,1,.48,.12,g],[.93-m,1,.48,.12,g],[.93-m,0,.93-m,1,g]],[]],
 N:[.78,[[.03+m,0,.03+m,1,g],[.03+m,1,.75-m,0,g],[.75-m,0,.75-m,1,g]],[]],
 O:[.88,[],[],[[.44,.5,.44-m,.5-m,0,360,g]]],
 P:[.66,[[.03+m,0,.03+m,1,g],[.03+m,a,.34,a,g],[.03+m,.46,.34,.46,g]],[],[[.34,.73-m*.5,.30-m,.27-m*.5,-90,90,g]]],
 R:[.70,[[.03+m,0,.03+m,1,g],[.03+m,a,.34,a,g],[.03+m,.46,.34,.46,g],[.32,.46,.62,0,g]],[],[[.34,.73-m*.5,.30-m,.27-m*.5,-90,90,g]]],
 S:[.64,[],[],[[.32,.74-m*.4,.29-m,.26-m*.5,30,270,g],[.32,.27+m*.1,.30-m,.27-m*.5,-150,90,g]]],
 T:[.64,[[.32,0,.32,1,g],[.01,a,.63,a,g]],[]],
 U:[.76,[[.03+m,.34,.03+m,1,g],[.73-m,.34,.73-m,1,g]],[],[[.38,.34,.35-m,.34-m,180,360,g]]],
 Y:[.76,[[.38,0,.38,.46,g],[.08,1,.38,.40,g],[.68,1,.38,.40,g]],[]],
 Z:[.66,[[.04,a,.62,a,g],[.55,.93,.11,.07,g],[.04,m,.62,m,g]],[]],
 '-':[.42,[[.05,.48,.37,.48,g*.9]],[]],' ':[.34,[],[]]
}}
const palosMedios=palo(.165),bloque={...palo(.24),'!':[.26,[[.13,.3,.13,1,.24],[.13,0,.13,.18,.24]],[]],Q:[.9,[[.52,.34,.84,0,.22]],[],[[.44,.5,.32,.38,0,360,.24]]],W:[.98,[[.13,1,.27,0,.2],[.27,0,.49,.9,.19],[.49,.9,.71,0,.19],[.71,0,.85,1,.2]],[]],B:[.7,[[.15,0,.15,1,.24],[.15,.88,.36,.88,.24],[.15,.51,.38,.51,.2],[.15,.12,.38,.12,.24]],[],[[.36,.73,.2,.17,-90,90,.24],[.38,.29,.22,.19,-90,90,.24]]],'¿':[.6,[[.3,.82,.3,1,.22],[.3,.5,.3,.72,.22]],[],[[.3,.28,.19,.18,90,350,.22]]],V:[.8,[[.13,1,.4,.05,.24],[.67,1,.4,.05,.24]],[]],X:[.78,[[.13,0,.65,1,.24],[.65,0,.13,1,.24]],[]],1:[.44,[[.3,0,.3,1,.24],[.3,.88,.08,.72,.16]],[]],3:[.66,[],[],[[.31,.73,.21,.17,-90,150,.22],[.32,.29,.23,.19,-150,90,.24]]],7:[.62,[[0,.88,.6,.88,.24],[.18,0,.48,.8,.24]],[]],8:[.68,[],[],[[.34,.74,.2,.16,0,360,.22],[.34,.29,.23,.18,0,360,.24]]],F:[.6,[[.15,0,.15,1,.24],[.15,.88,.58,.88,.24],[.15,.5,.5,.5,.2]],[]],6:[.68,[[.13,.3,.13,.66,.24]],[],[[.34,.31,.22,.2,0,360,.24],[.38,.64,.25,.25,60,180,.22]]],9:[.68,[[.55,.3,.55,.7,.24]],[],[[.34,.67,.22,.22,0,360,.24],[.34,.3,.21,.2,200,360,.22]]],'?':[.6,[[.3,0,.3,.18,.22],[.3,.28,.3,.5,.22]],[],[[.3,.72,.19,.18,-90,170,.22]]]}
Object.assign(palosMedios,{4:[.64,[[.46,0,.46,1,.165],[.42,.95,.06,.34,.14],[.03,.3,.62,.3,.15]],[]],6:[.62,[[.115,.3,.115,.66,.165]],[],[[.31,.3,.2,.22,0,360,.165],[.35,.66,.235,.26,70,180,.165]]],9:[.62,[[.505,.34,.505,.7,.165]],[],[[.31,.7,.2,.22,0,360,.165],[.27,.34,.235,.26,250,360,.165]]],F:[.56,[[.12,0,.12,1,.165],[.12,.92,.54,.92,.165],[.12,.5,.48,.5,.15]],[]],'.':[.2,[[.1,0,.1,.17,.165]],[]],V:[.76,[[.1,1,.38,.03,.165],[.66,1,.38,.03,.165]],[]],B:[.66,[[.12,0,.12,1,.165],[.12,.92,.36,.92,.165],[.12,.51,.38,.51,.15],[.12,.08,.38,.08,.165]],[],[[.36,.73,.19,.19,-90,90,.165],[.38,.29,.2,.21,-90,90,.165]]],Q:[.88,[[.5,.3,.8,0,.165]],[],[[.44,.5,.36,.42,0,360,.165]]],0:[.62,[],[],[[.31,.5,.23,.42,0,360,.165]]],1:[.36,[[.24,0,.24,1,.165],[.24,.92,.05,.76,.13]],[]],2:[.62,[[.02,.08,.6,.08,.165],[.52,.6,.1,.1,.165]],[],[[.31,.7,.22,.22,-20,170,.165]]],5:[.62,[[.08,.92,.56,.92,.165],[.12,.5,.12,.95,.165]],[],[[.29,.3,.24,.22,-150,110,.165]]]})
// Letra del Teatro Nacional: palo seco angosto, arcos de medio punto y travesaño en diagonal.
const nz=.115,lado=.34,corte=[[.1,.64],[.1,.50],[.24,.33],[.24,.47]],pie=[.0575,0,.0575,.83,nz],pieD=[.2825,0,.2825,.83,nz],arriba=[.17,.83,.1125,.1125,0,180,nz],abajo=[.17,.17,.1125,.1125,180,360,nz]
const nacionales={
 A:[lado,[pie,pieD],[],[arriba],[corte]],N:[lado,[[.0575,0,.0575,1,nz],[.2825,0,.2825,1,nz]],[],[],[corte]],
 T:[.32,[[.16,0,.16,1,nz],[0,.945,.32,.945,.11]],[]],E:[.26,[[.0575,0,.0575,1,nz],[.1,.95,.26,.95,.1],[.1,.53,.26,.53,.085],[.1,.045,.26,.045,.09]],[]],
 R:[lado,[[.0575,0,.0575,1,nz],[.1,.9425,.18,.9425,nz],[.1,.515,.2,.515,.09],[.2825,.60,.2825,.83,nz],[.2825,0,.2825,.42,nz]],[],[[.17,.83,.1125,.1125,0,90,nz]],[[[.19,.56],[.19,.47],[.225,.42],[.34,.42],[.31,.515],[.34,.60],[.225,.60]]]],
 O:[lado,[[.0575,.17,.0575,.83,nz],[.2825,.17,.2825,.83,nz]],[],[arriba,abajo]],
 C:[lado,[[.0575,.17,.0575,.83,nz],[.17,.9425,.34,.9425,nz],[.2825,.86,.2825,.93,nz],[.2825,.17,.2825,.2,nz]],[],[[.17,.83,.1125,.1125,90,180,nz],abajo]],
 D:[lado,[[.0575,0,.0575,1,nz],[.1,.9425,.18,.9425,nz],[.1,.0575,.18,.0575,nz],[.2825,.17,.2825,.83,nz]],[],[[.17,.83,.1125,.1125,0,90,nz],[.17,.17,.1125,.1125,270,360,nz]]],
 S:[lado,[[.0575,.66,.0575,.83,nz],[.2825,.17,.2825,.36,nz]],[],[arriba,abajo],[[[0,.67],[.115,.67],[.34,.36],[.225,.36]]]],
 I:[.115,[[.0575,0,.0575,1,nz]],[]],L:[.3,[[.0575,0,.0575,1,nz],[.1,.045,.3,.045,.09]],[]],' ':[.03,[],[]]
}
// Escribe centrado en t; alto en metros. escala da mayúsculas grandes y pequeñas por palabra.
function letrero(k,w,abc,texto,t,y,alto,s0,s1,c,{sep=.08,mayor=1,pareja=false,inclina=0}={}){
 const altos=[...texto].map((l,i)=>i===0||texto[i-1]===' '?alto*mayor:alto)
 let x=t-[...texto].reduce((a,l,i)=>a+(abc[l][0]+sep)*altos[i],-sep*alto)/2
 const curva=k.n===2?18:9
 for(const [i,l] of [...texto].entries()){
  const h=altos[i],[ancho,rectas,patas,curvas=[],placas=[]]=abc[l],q=(u,v)=>[x+(u+v*inclina)*h,y+v*h]
  for(const [a,e,o,r,z] of rectas){
   const L=Math.hypot(o-a,r-e),px=-(r-e)/L*z/2,py=(o-a)/L*z/2,oblicua=Math.abs(o-a)>.02&&Math.abs(r-e)>.02
   // Las diagonales se cortan horizontales en la línea de base y en la de arriba.
   const p=oblicua?[[a-z/2*L/Math.abs(r-e),e],[a+z/2*L/Math.abs(r-e),e],[o+z/2*L/Math.abs(r-e),r],[o-z/2*L/Math.abs(r-e),r]]:[[a+px,e+py],[a-px,e-py],[o-px,r-py],[o+px,r+py]]
   const m=p.map(([u,v])=>q(u,v))
   if(k.n===2)k.relieve(w,'solid',c,m,s0,s1);else k.lamina(w,'solid',c,m,s1)
  }
  for(const [u,v] of patas){const m=rect(u-.13,u+.13,v?.95:0,v?1:.05).map(p=>q(...p));k.lamina(w,'solid',c,m,s1+.004)}
  for(const [cx,cy,rx,ry,a0,a1,z] of curvas){
   const N=Math.max(4,Math.round(curva*Math.abs(a1-a0)/360)),A=[],B=[]
   for(let j=0;j<=N;j++){
    const a=(a0+(a1-a0)*j/N)*Math.PI/180,C=Math.cos(a),S=Math.sin(a)
    // Más gruesa a los lados que arriba y abajo.
    const e=pareja?z/2:z*(.62+.38*C*C)/2
    A.push(q(cx+C*(rx+e),cy+S*(ry+e)));B.push(q(cx+C*(rx-e),cy+S*(ry-e)))
   }
   k.moldura(w,'solid',c,A,B,s0,s1+.002,false,k.n<2)
  }
  for(const p of placas){const m=p.map(([u,v])=>q(u,v));if(k.n===2)k.relieve(w,'solid',c,m,s0,s1);else k.lamina(w,'solid',c,m,s1)}
  x+=(ancho+sep)*h
 }
}

// ------------------------------------------------------------------ Piezas comunes
const rojo='#b3262b',rojoNal='#b22a2c',ladrillo='#8f6350',ladrilloOscuro='#6f4c3e',ladrilloClaro='#9c6b52',blancoMadera='#d9d6cf',tejaRoja='#a8604a',hierro='#23272a',negro='#17191b',cristal='#3f5158',grisClaro='#d4d5d3'
// Volumen de paredes y tapa plana sobre un contorno del mapa; quita omite caras por índice.
function prisma(k,ring,y0,y1,m,c,mt='cement',ct='#77756f',quita=[]){
 const X=ring.reduce((a,p)=>a+p[0],0)/ring.length,Z=ring.reduce((a,p)=>a+p[1],0)/ring.length
 let giro=0;ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length];giro+=p[0]*q[1]-q[0]*p[1]})
 ring.forEach((p,i)=>{
  if(quita.includes(i))return
  const q=ring[(i+1)%ring.length],s=Math.sign(giro),nx=(q[1]-p[1])*s,nz=-(q[0]-p[0])*s
  k.poli(m,c,[[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],nx,0,nz)
 })
 if(mt)for(const t of k.T.ShapeUtils.triangulateShape(ring.map(p=>new k.T.Vector2(...p)),[]))k.poli(mt,ct,t.map(i=>[ring[i][0],y1,ring[i][1]]),0,1,0)
 return [X,Z]
}
// Ventana con marco saliente, vidrio, parteluces y travesaños.
function ventana(k,w,t0,t1,y0,y1,s,{c=blancoMadera,g=.07,col=2,fil=1,sal=.07,v=cristal,alfeizar=null}={}){
 k.panel(w,'glass',v,t0,t1,y0,y1,s+.015)
 if(!k.n)return
 const m=k.n===2?(a,e,i,o,q)=>k.caja(w,'solid',c,a,e,i,o,s,s+q):(a,e,i,o,q)=>k.panel(w,'solid',c,a,e,i,o,s+q)
 m(t0-g,t0,y0-g,y1+g,sal);m(t1,t1+g,y0-g,y1+g,sal);m(t0,t1,y1,y1+g,sal);m(t0,t1,y0-g,y0,sal)
 if(k.n<2)return
 for(let i=1;i<col;i++){const t=t0+(t1-t0)*i/col;k.panel(w,'solid',c,t-.025,t+.025,y0,y1,s+.04)}
 for(let i=1;i<fil;i++){const y=y0+(y1-y0)*i/fil;k.panel(w,'solid',c,t0,t1,y-.02,y+.02,s+.035)}
 if(alfeizar)k.caja(w,'cement',alfeizar,t0-.14,t1+.14,y0-g-.1,y0-g,s,s+.14)
}
// Reja de barrotes delante de un vano.
function barrotes(k,w,t0,t1,y0,y1,s,N,c=hierro,trav=[0,1]){
 for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N;k.panel(w,'solid',c,t-.012,t+.012,y0,y1,s)}
 for(const u of trav){const y=y0+(y1-y0)*u;k.panel(w,'solid',c,t0,t1,y-.02,y+.02,s+.004)}
}
// Figura humana de cartel: cabeza, melena, tronco y piernas en color plano.
function figura(k,w,t,y,h,s,piel,pelo,ropa,pierna,ancho=1){
 const p=(u,v)=>[t+u*h*ancho,y+v*h],c=(x,z,a,e,N)=>arco(t+x*h,y+z*h,a*h,e*h,0,360,N).slice(0,-1)
 k.lamina(w,'solid',pelo,c(0,.875,.105,.125,8),s)
 k.lamina(w,'solid',piel,c(0,.86,.07,.09,8),s+.003)
 k.lamina(w,'solid',ropa,[p(-.09,.42),p(.09,.42),p(.17,.72),p(.10,.77),p(-.10,.77),p(-.17,.72)],s+.002)
 if(pierna)for(const l of [-1,1])k.cara(w,'solid',pierna,[p(l*.005,.43),p(l*.09,.43),p(l*.075,0),p(l*.02,0)],s+.001)
}
// Muñeco del Teatro Nacional: la cara es una sola pieza recortada, con ojo, dientes y cortes de lámina.
function muneco(k,w,t,y,alto,s0,s1,c,corte){
 const E=alto/301,q=([u,v])=>[t+(u-160)*E,y+(343-v)*E]
 const borde=[[75,62],[90,42],[125,44],[170,82],[181,72],[215,74],[221,103],[240,102],[293,155],[262,184],[240,190],[195,240],[200,256],[160,300],[90,343],[92,305],[103,286],[38,205],[36,195],[46,130],[45,103],[70,102]].map(q)
 if(k.n===2&&s1-s0>.03)k.relieve(w,'solid',c,borde,s0,s1);else k.lamina(w,'solid',c,borde,s1)
 if(!corte||k.n<2)return
 const linea=(...p)=>{for(let i=0;i<p.length-1;i++){const a=q(p[i]),e=q(p[i+1]),L=Math.hypot(e[0]-a[0],e[1]-a[1]),x=-(e[1]-a[1])/L*4*E,z=(e[0]-a[0])/L*4*E;k.cara(w,'solid',corte,[[a[0]+x,a[1]+z],[a[0]-x,a[1]-z],[e[0]-x,e[1]-z],[e[0]+x,e[1]+z]],s1+.006)}}
 linea([38,129],[74,129],[97,120]);linea([145,131],[196,131]);linea([98,85],[97,122],[75,150]);linea([37,196],[82,198]);linea([104,226],[128,250],[106,279]);linea([172,183],[151,206],[166,222]);linea([214,170],[236,189]);linea([198,157],[226,138],[262,162])
 k.lamina(w,'solid','#e9e6df',arco(...q([126,98]),12*E,14*E,0,360,10).slice(0,-1),s1+.006);k.lamina(w,'solid','#2b2526',arco(...q([126,98]),6*E,8*E,0,360,8).slice(0,-1),s1+.01)
 for(const u of [157,171,185])k.cara(w,'solid','#e9e6df',[[u-7,116],[u+7,116],[u,105]].map(q),s1+.006)
}

// ------------------------------------------------------------------ Teatro Nacional Fanny Mikey
function* dibujarNacional(k,p){
 const {n}=k,f=nacional,w={f,y:k.cota(f)},fino=n===2,A=f.l/2,D=-2.2
 // Linderos del lote: de la calle al fondo.
 const ori=u=>[p.d[0]+(p.c[0]-p.d[0])*u,p.d[1]+(p.c[1]-p.d[1])*u],occ=u=>[p.a[0]+(p.b[0]-p.a[0])*u,p.a[1]+(p.b[1]-p.a[1])*u]
 const Y=w.y
 // Torre de cuatro pisos con terraza sobre la entrada; atrás, dos naves bajas a dos aguas.
 const torre=[en(f,-A,D),en(f,A,D),occ(.3),ori(.3)],nave=[ori(.3),occ(.3),occ(.995),ori(.995)]
 prisma(k,torre,Y-1,Y+14.1,'ladrilloFoto',ladrillo,'cement','#6d6964',[0])
 prisma(k,nave,Y-1,Y+7,'cement','#b9a578',null,null,[0])
 for(const [a,e] of [[0,.5],[.5,1]]){
  const m=(q,r,u)=>[q[0]+(r[0]-q[0])*u,q[1]+(r[1]-q[1])*u],[P,Q,R,S]=[m(nave[0],nave[1],a),m(nave[0],nave[1],e),m(nave[3],nave[2],e),m(nave[3],nave[2],a)],c=m(P,Q,.5),g=m(S,R,.5),h=Y+7,H=Y+8.5
  k.poli('clay',ladrilloOscuro,[[P[0],h,P[1]],[c[0],H,c[1]],[g[0],H,g[1]],[S[0],h,S[1]]],1,2,0)
  k.poli('clay',ladrilloOscuro,[[Q[0],h,Q[1]],[c[0],H,c[1]],[g[0],H,g[1]],[R[0],h,R[1]]],-1,2,0)
  k.poli('cement','#b9a578',[[S[0],h,S[1]],[R[0],h,R[1]],[g[0],H,g[1]]],0,0,1)
 }
 yield
 // Cara de la torre: machones en los extremos, dos columnas de vidrio y paño central.
 const V=[[-4.95,-3.8],[3.62,4.98]],pisos=[[4.8,7.05],[7.75,9.95],[10.65,12.85]]
 for(const [a,e,s] of [[-A,-4.95,.12],[-3.8,3.62,0],[4.98,A,.12]]){k.panel(w,'ladrilloFoto',ladrillo,a,e,4.6,14.1,D+s);if(n&&s)for(const l of [-1,1])k.costado(w,'ladrilloFoto',ladrillo,[l<0?a:e,D-.35],[l<0?a:e,D+s],4.6,14.1,l,0)}
 for(const [a,e] of V){
  for(const [y0,y1] of [[7.05,7.75],[9.95,10.65],[12.85,14.1]]){k.panel(w,'ladrilloFoto',ladrilloOscuro,a,e,y0,y1,D);if(fino)k.fondo(w,'cement','#5b4a42',[[a,y0,D-.35],[e,y0,D-.35],[e,y0,D],[a,y0,D]])}
  for(const [y0,y1] of pisos){
   k.panel(w,'glass','#34444d',a,e,y0,y1,D-.35)
   if(fino){k.costado(w,'ladrilloFoto',ladrilloOscuro,[a,D-.35],[a,D],y0,y1,1,0);k.costado(w,'ladrilloFoto',ladrilloOscuro,[e,D-.35],[e,D],y0,y1,-1,0);k.techo(w,'cement','#5b4a42',[[a,y0,D-.35],[e,y0,D-.35],[e,y0,D],[a,y0,D]]);k.panel(w,'solid',negro,a,a+.06,y0,y1,D-.33);k.panel(w,'solid',negro,e-.06,e,y0,y1,D-.33);k.panel(w,'solid',negro,a,e,y1-.09,y1,D-.33);if(y0<5)k.panel(w,'solid',negro,(a+e)/2-.03,(a+e)/2+.03,y0,y1,D-.33)}
  }
 }
 if(n){
  k.caja(w,'cement','#5f4a40',-A,A,14.1,14.22,D-.35,D+.16)
  ventana(k,w,-1.05,.8,4.95,6.2,D,{c:negro,col:3,g:.05,sal:.03})
 }
 yield
 // Valla de la programación sobre su armazón negro.
 {
  const a=-4.05,e=3.32,y0=7.75,y1=13.55,s=D+.55,W=e-a,x=u=>a+W*u,z=v=>y0+(y1-y0)*v
  k.caja(w,'solid',negro,a-.07,e+.07,y0-.07,y1+.07,D+.12,s-.02)
  k.panel(w,'solid','#dfe0df',a,e,y0,y1,s)
  k.panel(w,'solid','#31523a',x(.02),x(.49),z(.12),z(.81),s+.01);k.panel(w,'solid','#2456a5',x(.51),x(.985),z(.12),z(.81),s+.01)
  if(n){
   for(const [u,v,c] of [[.63,.745,'#2ba38c'],[.745,.865,'#c23a5e'],[.865,.985,'#e2703a']])k.panel(w,'solid',c,x(u),x(v),z(.12),z(.81),s+.014)
   k.cara(w,'solid','#7eb05a',[[x(.02),z(.68)],[x(.10),z(.71)],[x(.10),z(.81)],[x(.02),z(.81)]],s+.014);k.cara(w,'solid','#7eb05a',[[x(.10),z(.755)],[x(.41),z(.75)],[x(.49),z(.70)],[x(.49),z(.81)]],s+.014);k.panel(w,'solid','#7eb05a',x(.10),x(.44),z(.755),z(.81),s+.014)
   const F=(u,v,h,...c)=>figura(k,w,x(u),z(v),h,s+.02,...c)
   F(.25,.30,2.55,'#d3a183','#2b1e1a','#b9c2c0',null,1.1);F(.12,.27,2.2,'#dcae90','#7a3b22','#6b2630',null,1.1);F(.38,.27,2.3,'#cf9d80','#5d5048','#cdbcae',null,1.15);F(.25,.23,1.75,'#d8a88a','#3a2a22','#34406a',null)
   F(.57,.16,2.7,'#d9ac90','#c89a63','#17181b','#17181b');F(.69,.16,2.7,'#d9ac90','#8a5a34','#e6e6e4','#1b1c1f');F(.805,.16,2.65,'#d2a284','#5d3322','#b9a487','#b9a487');F(.92,.16,2.65,'#d9ac90','#3a231b','#1c1c1f','#6b6d72')
   if(fino){
    letrero(k,w,bloque,'NO HAY',x(.255),z(.27),.62,s+.02,s+.034,'#eef0ec',{sep:.06});letrero(k,w,bloque,'DINERO',x(.255),z(.165),.56,s+.02,s+.034,'#eef0ec',{sep:.06});k.panel(w,'solid','#c8302f',x(.17),x(.34),z(.135),z(.155),s+.03)
    k.panel(w,'solid','#f08a2b',x(.525),x(.70),z(.60),z(.765),s+.026);k.panel(w,'solid','#e34b8e',x(.54),x(.685),z(.615),z(.75),s+.03)
    letrero(k,w,bloque,'OH!',x(.612),z(.64),.46,s+.03,s+.044,'#4b2a86',{sep:.07});letrero(k,w,bloque,'DIOSAS',x(.845),z(.655),.4,s+.02,s+.034,'#eef0ec',{sep:.06})
    k.panel(w,'solid','#2f6fd0',x(.76),x(.94),z(.605),z(.635),s+.03);k.panel(w,'solid','#f08a2b',x(.50),x(.73),z(.225),z(.26),s+.052)
    k.lamina(w,'solid',rojo,arco(x(.085),z(.915),.3,.3,0,360,14).slice(0,-1),s+.01);muneco(k,w,x(.085),z(.915)-.2,.4,s,s+.016,'#ecebe8',null)
    letrero(k,w,nacionales,'TEATRO NACIONAL',x(.285),z(.89),.27,s,s+.01,'#4c4d50',{sep:.2,pareja:true})
    for(let i=0;i<3;i++)k.panel(w,'solid','#7b7d80',x(.64+i*.115),x(.64+i*.115+.085),z(.905),z(.925),s+.01)
    letrero(k,w,bloque,'CO CREA',x(.13),z(.035),.26,s,s+.01,'#26282b',{sep:.12});k.panel(w,'solid','#4c4d50',x(.63),x(.96),z(.045),z(.065),s+.01)
   }
   // Celosía del armazón por debajo y reflectores arriba.
   for(let i=0;i<(fino?9:4);i++){const t=a+.3+i*(W-.6)/(fino?8:3);k.vara(w,negro,[t,y0-.05,s-.1],[t,y0-.5,D+.05],.03);if(fino){k.vara(w,negro,[t,y1+.05,s-.2],[t,y1+.35,s+.55],.02);const q=[t,y1+.34,s+.55];k.caja(w,'difusorVirrey','#c9ccc9',t-.09,t+.09,q[1]-.07,q[1]+.03,q[2]-.05,q[2]+.12)}}
   k.vara(w,negro,[a,y0-.42,D+.3],[e,y0-.42,D+.3],.035);k.vara(w,'#5b5f61',[1.1,14.1,D],[.5,15.3,D+1],.03);k.caja(w,'solid','#4a4e50',.38,.62,15.25,15.37,D+.9,D+1.25)
  }
 }
 yield
 // Entrada de un piso: viga de ladrillo con la caja negra del nombre.
 const y0=3.1,y1=4.75
 for(const [a,e,c,d] of [[-A,A,y0,3.33],[-A,A,4.42,y1],[-A,-4.85,3.33,4.42],[4.75,A,3.33,4.42]])k.panel(w,'ladrilloFoto',ladrilloClaro,a,e,c,d,0)
 k.panel(w,'solid','#1d1f22',-4.85,4.75,3.33,4.42,-.16)
 for(const l of [-1,1])k.costado(w,'ladrilloFoto',ladrilloClaro,[l*A,D],[l*A,0],y0,y1,l,0)
 k.techo(w,'cement','#7b6c60',[[-A,y1,D],[A,y1,D],[A,y1,0],[-A,y1,0]]);k.fondo(w,'cement','#3a3734',[[-A,y0,D],[A,y0,D],[A,y0,0],[-A,y0,0]])
 const F=-.55
 if(!n){k.panel(w,'glass','#2c3439',-A,A,-.5,y0,F);k.panel(w,'solid',rojoNal,-2.9,3.75,3.6,4.2,-.1);k.costado(w,'solid',negro,[-A,F],[-A,0],-.5,y0,-1,0);k.costado(w,'solid',negro,[A,F],[A,0],-.5,y0,1,0);return}
 for(const [a,e,c,d,nt,ny] of [[-4.85,4.75,3.33,3.33,0,1],[-4.85,4.75,4.42,4.42,0,-1]])(ny>0?k.techo:k.fondo)(w,'cement','#4a3a32',[[a,c,-.16],[e,c,-.16],[e,d,0],[a,d,0]])
 for(const [t,l] of [[-4.85,1],[4.75,-1]])k.costado(w,'cement','#4a3a32',[t,-.16],[t,0],3.33,4.42,l,0)
 letrero(k,w,nacionales,'TEATRO NACIONAL',.42,3.52,.735,-.15,-.03,rojoNal,{sep:.28,pareja:true})
 muneco(k,w,-3.55,3.5,.8,-.15,-.03,rojoNal,'#1d1f22')
 if(fino)letrero(k,w,palosMedios,'10-25',2.05,3.13,.17,0,.03,'#3a332f',{sep:.1})
 // Baranda de tubo de la terraza y reflectores del letrero.
 for(let i=0;i<=(fino?5:2);i++){const t=-A+.08+i*(2*A-.16)/(fino?5:2);k.vara(w,negro,[t,y1,-.15],[t,y1+1.05,-.15],.03)}
 for(const y of fino?[y1+1.05,y1+.12]:[y1+1.05]){k.vara(w,negro,[-A+.08,y,-.15],[A-.08,y,-.15],.028);for(const l of [-1,1])k.vara(w,negro,[l*(A-.08),y,-.15],[l*(A-.08),y,D],.028)}
 if(fino)for(const t of [-2.6,2.3]){k.vara(w,negro,[t,y1-.05,-.05],[t,y1+.02,.5],.018);k.caja(w,'difusorVirrey','#5b5d5e',t-.13,t+.13,y1-.1,y1,.42,.6)}
 yield
 // Vestíbulo: piso, fondo oscuro con taquilla iluminada y puertas de vidrio de marco negro.
 const Q=-2.1
 k.panel(w,'solid','#24201f',-A+.2,A-.2,-.05,y0,Q);k.techo(w,'cement','#3b3836',[[-A,.03,Q],[A,.03,Q],[A,.03,F],[-A,.03,F]])
 k.panel(w,'cement','#4a4744',-A,A,-1,.03,F+.02)
 k.panel(w,'difusorVirrey','#8a6f4e',-4.6,-2.2,1.05,2.2,Q+.03);k.caja(w,'solid','#5a2023',-4.7,-2.1,.03,1.05,Q,Q+.35)
 if(fino){for(const t of [-4.2,-3,-.2,1.5,3.4,4.6])k.fondo(w,'difusorVirrey','#f3e6c8',[[t-.11,y0-.02,-1.3],[t+.11,y0-.02,-1.3],[t+.11,y0-.02,-1.08],[t-.11,y0-.02,-1.08]])
  k.techo(w,'solid','#1c1a1b',[[1.05,.045,-1.5],[2.75,.045,-1.5],[2.75,.045,-.6],[1.05,.045,-.6]]);muneco(k,{f:{...f,o:en(f,0,F+.05)},y:w.y},1.35,.06,.01,0,0,rojo,null)}
 for(const [t,l] of [[-A,-1],[A,1]]){k.costado(w,'solid',negro,[t,D],[t,0],-1,y0,l,0);k.costado(w,'solid',negro,[t-l*.18,D],[t-l*.18,0],0,y0,-l,0);k.panel(w,'solid',negro,Math.min(t,t-l*.18),Math.max(t,t-l*.18),-.4,y0,-.02)}
 // Pilar de concreto con dilataciones.
 k.caja(w,'cement','#b5ada0',-1.28,-.62,-.3,y0,F-.1,-.02);if(fino)for(const y of [.85,1.6,2.35])k.caja(w,'solid','#4b4742',-1.285,-.615,y,y+.025,F-.1,-.012)
 const hojaV=(a,e,s=F,giro=0)=>{
  const g=giro?{f:{o:en(f,giro<0?a:e,F),d:[f.d[0]*.35-giro*f.n[0]*.94,f.d[1]*.35-giro*f.n[1]*.94],n:[f.n[0]*.35+giro*f.d[0]*.94,f.n[1]*.35+giro*f.d[1]*.94]},y:w.y}:w
  const [t0,t1]=giro?(giro<0?[0,e-a]:[a-e,0]):[a,e],q=giro?0:s
  k.panel(g,'glass','#2f3a40',t0,t1,.08,2.85,q)
  for(const [i,o,c,d] of [[t0,t0+.09,.03,2.95],[t1-.09,t1,.03,2.95],[t0,t1,2.85,2.95],[t0,t1,.03,.16]])k.panel(g,'solid',negro,i,o,c,d,q+.02)
  if(fino){k.panel(g,'solid','#a7abaa',t0+.09,t1-.09,1.08,1.5,q+.012);const c=(t0+t1)/2;k.moldura(g,'solid','#3c4043',arco(c,1.29,.17,.17,0,360,12),arco(c,1.29,.145,.145,0,360,12),0,q+.018,true,true);muneco(k,g,c,1.18,.22,q,q+.018,'#3c4043',null);k.caja(g,'solid','#8b8f90',t0+.14,t0+.17,.85,1.75,q+.02,q+.06)}
 }
 k.panel(w,'solid',negro,-A,A,2.95,y0,F+.03)
 hojaV(-5.05,-3.5);hojaV(-3.48,-2.4);hojaV(-2.38,-1.3);hojaV(-.6,-.02);hojaV(0,1.02,F,-1);hojaV(2.78,3.6);hojaV(3.62,5.05)
 if(fino){k.panel(w,'solid','#c9cbc9',-4.85,-3.72,.75,1.65,F+.035);k.panel(w,'solid','#8a8d90',-4.6,-4.0,1.2,1.24,F+.04)}
 yield
 // Andén de adoquín delante de la entrada.
 const q=(t,s,e=.235)=>{const [x,z]=en(f,t,s);return [t,k.altura(x,z)+e-w.y,s]}
 for(let i=0;i<4;i++){const a=-A+i*A/2,e=a+A/2;k.techo(w,'pavers','#a5705c',[q(a,0),q(e,0),q(e,2.6),q(a,2.6)])}
 k.panel(w,'cement','#8b8279',-A,A,-.6,.03,-.01);k.techo(w,'cement','#8b8279',[[-A,.03,F],[A,.03,F],[A,.03,-.01],[-A,.03,-.01]])
}
// Casa de ladrillo del oriente, con marcos rojos, antejardín y cerca.
function* dibujarCasaOriente(k){
 const {n}=k,w={f:hastialO,y:k.cota(hastialO)},r={f:retiroO,y:w.y},Y=w.y,A=hastialO.l/2,fino=n===2
 const cuerpo=[[517.05,2411.2],[521.45,2411.65],[521.05,2421.6],[523.35,2421.75],[522.65,2428.35],[519.45,2428.15],[518.3,2438.6],[514.4,2438.2],[516.05,2423.5],[512.7,2422.8],[513.65,2413.1],[517,2413.4]]
 // Cuerpo delantero de dos pisos; atrás baja a uno.
 prisma(k,[cuerpo[0],cuerpo[1],cuerpo[2],cuerpo[9],cuerpo[10],cuerpo[11]],Y-1,Y+7.35,'ladrilloFoto',ladrillo,null)
 prisma(k,[cuerpo[8],cuerpo[2],cuerpo[3],cuerpo[4],cuerpo[5],cuerpo[6],cuerpo[7]],Y-1,Y+3.6,'ladrilloFoto',ladrillo,'clay',tejaRoja)
 const C=t=>9-Math.abs(t)*1.65/A
 k.cara(w,'ladrilloFoto',ladrillo,[[-A,7.35],[A,7.35],[A,7.5],[0,9]],0);k.cara(w,'ladrilloFoto',ladrillo,[[-A,7.35],[0,9],[-A,7.5]],0)
 const F=-10.4
 for(const l of [-1,1])k.techo(w,'clay',tejaRoja,[[0,9,-.1],[0,9,F],[l*(A+.35),7.28,F],[l*(A+.35),7.28,-.1]])
 k.techo(r,'clay',tejaRoja,[[-1.9,7.25,.45],[1.75,7.25,.45],[1.75,8.9,-3.6],[-1.9,8.9,-3.6]]);k.techo(r,'clay',tejaRoja,[[-1.9,8.9,-3.6],[1.75,8.9,-3.6],[2.1,7.3,-9.4],[-1.9,7.3,-9.4]])
 k.costado(r,'ladrilloFoto',ladrillo,[1.66,-9],[1.66,-3.6],7.3,7.4,1,0)
 if(!n){for(const [g,a,e,y0,y1] of [[w,-1.2,1,2.3,3.9],[w,-1.2,-.2,5.5,7.05],[w,.15,.95,5.5,7.05],[r,-1.2,1.3,5.5,7]])k.panel(g,'solid',cristal,a,e,y0,y1,.03);return}
 yield
 // Remate del hastial, faja de sogas y marcos rojos.
 for(const l of [-1,1])k.moldura(w,'ladrilloFoto',ladrilloOscuro,[[l*(A+.05),7.3],[0,8.93]],[[l*(A+.05),7.68],[0,9.34]],-.1,.12)
 k.caja(w,'ladrilloFoto',ladrilloOscuro,-A,A,4.72,4.86,0,.06);k.caja(r,'ladrilloFoto',ladrilloOscuro,-1.65,1.65,4.72,4.86,0,.06)
 const R={c:rojo,g:.13,col:2,fil:3,sal:.1}
 ventana(k,w,-1.1,-.3,5.55,7.0,0,R);ventana(k,w,.25,1.05,5.55,7.0,0,R);ventana(k,w,-1.05,1.0,2.35,3.95,0,{...R,col:4})
 ventana(k,r,-1.25,-.35,5.55,6.95,0,R);ventana(k,r,.3,1.2,5.55,6.95,0,R);ventana(k,r,-.9,.9,2.35,3.95,0,{...R,c:'#6b3a2c'})
 k.caja(w,'solid',rojo,-A,A,-.6,.55,0,.03)
 if(fino){k.vara(r,hierro,[-1.5,7.2,.12],[-1.5,0,.12],.05)}
 yield
 // Antejardín: muro bajo, reja con puntas y machones; al oriente queda el paso.
 const c={f:cercaJardin,y:k.cota(cercaJardin)},T0=-1.85,T1=3.65
 k.caja(c,'ladrilloFoto',ladrillo,T0,T1,-.8,.95,-.12,.12)
 for(const t of [T0,T1])k.caja(c,'ladrilloFoto',ladrillo,t-.2,t+.2,-.8,1.75,-.2,.2)
 k.caja(c,'cement','#8d7a6c',T0+.2,T1-.2,.95,1.0,-.14,.14)
 if(fino){barrotes(k,c,T0+.2,T1-.2,1,1.75,0,26,hierro,[.12,.9]);for(let i=0;i<=1;i++)barrotes(k,c,-3.55+i*.85,-2.75+i*.85,.1,1.7,0,6,hierro,[.05,.5,1])}
 else k.panel(c,'solid','#3a3d3e',T0,T1,1.62,1.68,0)
 for(const [t,s,h] of [[3,-1.6,.75],[2.3,-3.4,.6]])k.copa(c,t,.9+h*.4,s,h)
}
// Casas de ladrillo del occidente: tejados de barro y maderas blancas de aire inglés.
function* dibujarCasasOccidente(k){
 const {n}=k,fino=n===2,a={f:plana,y:k.cota(plana)},h={f:hastial,y:a.y},g={f:ala,y:a.y},Y=a.y,B=blancoMadera,L='ladrilloFoto'
 const A=plana.l/2,H=hastial.l/2,G=ala.l/2
 // Fondo común del lote.
 const fondoA=[502.05,2420.9],fondoH=[494.6,2420.2],fondoG=[485.8,2419.3],fondoZ=[479,2418.5]
 prisma(k,[en(plana,-A),en(plana,A),fondoH,fondoA],Y-1,Y+7.2,L,ladrillo,'cement','#79736d')
 prisma(k,[en(hastial,-H),en(hastial,H),fondoG,fondoH],Y-1,Y+7.4,L,ladrillo,null)
 prisma(k,[en(ala,-G),en(ala,G),fondoZ,fondoG],Y-1,Y+7.4,L,ladrillo,null)
 // Hastial: cumbrera hacia el fondo.
 k.cara(h,L,ladrillo,[[-H,7.4],[H,7.4],[0,11.3]],0)
 for(const l of [-1,1])k.techo(h,'clay',tejaRoja,[[0,11.3,-.08],[0,11.3,-10.6],[l*(H+.25),7.2,-10.6],[l*(H+.25),7.2,-.08]])
 k.costado(h,L,ladrillo,[-H,-10.6],[H,-10.6],7.4,7.5,0,-1);k.poli(L,ladrillo,[k.P(h,-H,7.4,-10.6),k.P(h,H,7.4,-10.6),k.P(h,0,11.3,-10.6)],-h.f.n[0],0,-h.f.n[1])
 // Ala: cumbrera paralela a la calle, con buhardilla y culata en la esquina.
 k.techo(g,'clay',tejaRoja,[[-G-2.2,7.25,.4],[G+.1,7.25,.4],[G+.1,10.9,-4.9],[-G-2.2,10.9,-4.9]]);k.techo(g,'clay',tejaRoja,[[-G-2.2,10.9,-4.9],[G+.1,10.9,-4.9],[G+.1,7.25,-10.3],[-G-2.2,7.25,-10.3]])
 k.poli(L,ladrillo,[k.P(g,G,7.4,0),k.P(g,G,7.4,-10.2),k.P(g,G,10.8,-4.9)],g.f.d[0],0,g.f.d[1])
 // Segundo piso retirado de la casa plana.
 {const t0=-2.95,t1=3.5,s=-1.5;k.caja(a,L,ladrillo,t0,t1,7.2,9.1,s-6,s,'cement');k.panel(a,'glass',cristal,-2.4,-.65,7.65,8.75,s+.02);k.panel(a,'glass',cristal,.25,2.2,7.65,8.75,s+.02);if(n){k.caja(a,'cement','#cfcac0',t0-.1,t1+.1,9.0,9.18,s-6,s+.25);for(const [u,v] of [[-2.4,-.65],[.25,2.2]])for(let i=0;i<=3;i++){const t=u+(v-u)*i/3;k.panel(a,'solid','#3a3330',t-.03,t+.03,7.65,8.75,s+.04)}}}
 if(!n){
  for(const [w,t0,t1,y0,y1] of [[a,-3.6,-1.2,4.4,5.8],[a,-3.6,-1.2,.9,2.8],[a,-.5,2.1,.2,2.9],[h,-2.6,-.8,4.85,6.2],[h,.5,2.4,4.85,6.2],[h,.3,4.1,.4,3],[h,-3.4,-.5,.8,3],[g,-3.1,-2.3,4.95,6.3],[g,-1,-.1,4.95,6.3],[g,.9,3.4,4.95,6.3],[g,-1.5,.2,1.3,2.9],[g,.8,3.4,1.3,2.9]])k.panel(w,'solid','#46555a',t0,t1,y0,y1,.03)
  return
 }
 yield
 // Casa plana: ventanas de reja blanca y portón de madera con arco rebajado.
 k.caja(a,'cement','#cfcac0',-A,A,7.06,7.24,-.1,.12);k.caja(a,L,ladrilloOscuro,-A,A,3.75,3.9,0,.05)
 const v={c:B,g:.08,sal:.08}
 ventana(k,a,-3.55,-1.2,4.4,5.75,0,{...v,col:5});ventana(k,a,-.62,.18,4.4,5.75,0,{...v,col:2,fil:3});ventana(k,a,1.0,1.85,4.4,5.75,0,{...v,col:2,fil:3})
 ventana(k,a,-3.55,-1.2,.95,2.75,0,{...v,col:4});ventana(k,a,2.8,3.45,1.0,2.75,0,{...v,col:1,fil:2})
 if(fino){barrotes(k,a,-3.5,-1.25,.98,2.72,.06,12,B,[.33,.66]);barrotes(k,a,-3.5,-1.25,4.43,5.72,.06,12,B,[.5])}
 {
  const c=.8,A1=arco(c,2.25,1.32,.72,0,180,fino?12:6),A2=arco(c,2.25,1.08,.52,0,180,fino?12:6)
  k.lamina(a,'solid','#4e3a2d',[[c-1.08,.12],[c+1.08,.12],...A2],.02);k.moldura(a,'solid',B,[[c+1.32,.12],...A1,[c-1.32,.12]],[[c+1.08,.12],...A2,[c-1.08,.12]],0,.14)
  k.caja(a,L,ladrilloOscuro,c-1.7,c+1.7,-.5,.12,-.1,.55)
  if(fino)for(let i=0;i<4;i++){const t=c-1.02+i*.52;k.caja(a,'solid','#5d4636',t,t+.45,.2,2.2,.02,.05);k.panel(a,'glass','#2b3437',t+.09,t+.36,1.2,2.1,.055)}
 }
 yield
 // Hastial: maderas blancas sobre el ladrillo.
 const palo=(...q)=>{for(let i=0;i<q.length-1;i++){const [x,y]=q[i],[u,z]=q[i+1],L=Math.hypot(u-x,z-y),e=-(z-y)/L*.055,r=(u-x)/L*.055;k.cara(h,'solid',B,[[x+e,y+r],[x-e,y-r],[u-e,z-r],[u+e,z+r]],.035)}}
 const alto=t=>11.3-Math.abs(t)*3.9/H
 for(const l of [-1,1])k.moldura(h,'solid',B,[[l*(H+.3),6.95],[0,11.12]],[[l*(H+.3),7.28],[0,11.45]],-.1,.16)
 palo([-H,3.75],[H,3.75]);palo([-H,4.45],[H,4.45]);palo([-H+.1,6.55],[H-.1,6.55]);palo([-3,7.75],[3.4,7.75])
 for(const t of [-3.9,-2.95,-.35,.2,2.75,3.9])palo([t,3.75],[t,Math.min(alto(t)-.25,7.75)])
 for(const [x,y,u,z] of [[-2.9,7.8,-2.1,8.6],[2.1,7.8,3.1,8.45],[-.75,9.45,-.75,10.45],[.45,9.45,.45,10.7],[-.75,10.45,.45,10.7]])palo([x,y],[u,z])
 ventana(k,h,-1.85,-.8,8.15,9.3,0,{...v,col:4,fil:2});ventana(k,h,.4,1.5,8.15,9.3,0,{...v,col:4,fil:2})
 ventana(k,h,-2.6,-.75,4.85,6.15,0,{...v,col:3});ventana(k,h,.45,2.4,4.85,6.15,0,{...v,col:3})
 // Vitrina en chaflán y garaje con marco blanco.
 {
  const m=[[-3.75,0],[-3.05,.55],[-1.05,.55],[-.45,0]]
  for(let i=0;i<3;i++){const [p,q]=[m[i],m[i+1]],nt=p[1]-q[1],ns=q[0]-p[0];k.costado(h,L,ladrillo,p,q,-.6,.85,nt,ns);k.costado(h,'glass',cristal,p,q,.85,2.75,nt,ns);k.costado(h,'solid',B,p,q,2.75,3.05,nt,ns)}
  k.techo(h,'cement','#cfcac0',m.map(([t,s])=>[t,3.05,s]));if(fino)for(const [t,s] of m)k.caja(h,L,ladrillo,t-.12,t+.12,.6,2.75,s-.12,s+.03)
  k.panel(h,'solid','#14171a',.3,4.05,.45,2.95,.02);k.caja(h,'solid',B,.02,.3,.2,3.1,0,.16);k.caja(h,'solid',B,4.05,4.33,.2,3.1,0,.16);k.caja(h,'solid',B,-.1,4.38,2.95,3.45,0,.3)
  if(fino)barrotes(k,h,.35,4.0,.5,2.93,.07,24,'#4a4f50',[.35,.7])
  for(let i=0;i<3;i++)k.caja(h,L,'#7d564a',.1,4.3,-.8,.45-i*.17,i*.36-.05,(i+1)*.36)
 }
 yield
 // Ala de la esquina.
 k.caja(g,'solid',B,-G,G,7.2,7.36,0,.3);k.caja(g,L,ladrilloOscuro,-G,G,3.75,3.88,0,.05)
 ventana(k,g,-3.05,-2.35,4.95,6.25,0,{...v,col:2,fil:3});ventana(k,g,-1,-.15,4.95,6.25,0,{...v,col:2,fil:3});ventana(k,g,.95,3.35,4.95,6.25,0,{...v,col:4,alfeizar:B})
 k.panel(g,'solid','#1c1f21',-3.5,-2.1,.15,2.85,.02);k.caja(g,'solid',B,-3.6,-2,2.85,3.05,0,.12);if(fino)barrotes(k,g,-3.5,-2.1,.15,2.85,.06,10,hierro,[.4,.8])
 for(const [t0,t1] of [[-1.35,.25],[.9,3.35]]){ventana(k,g,t0,t1,1.25,2.85,0,{c:'#3b3330',g:.05,col:2});k.caja(g,'solid',B,t0-.12,t1+.12,2.95,3.12,0,.1);if(fino){k.panel(g,'solid','#d9d6cf',t0+.15,(t0+t1)/2-.08,1.45,2.6,.045);for(let i=0;i<3;i++)k.panel(g,'solid',i?'#7b7d80':rojo,t0+.25,(t0+t1)/2-.18,2.25-i*.25,2.34-i*.25,.05)}}
 for(const t of [.58,G-.08])k.vara(g,B,[t,7.2,.1],[t,0,.1],.05)
 k.caja(g,L,ladrillo,.1,3.2,8.2,9.65,-3.6,-1.7,'clay');ventana(k,g,.25,3.05,8.45,9.45,-1.7,{...v,col:6,fil:2});k.caja(g,'solid',B,-.05,3.35,9.6,9.75,-3.6,-1.4)
 if(fino)for(const t of [-1.2,-.4,1.4])k.caja(g,'solid',B,t,t+.5,.1,.62,0,.05)
 // Culata de la esquina, sobre el paso.
 const e={f:frente(en(ala,G),fondoZ),y:Y},E=e.f.l/2
 for(const t of [-3,.4])ventana(k,e,t,t+.8,4.95,6.25,0,{...v,col:2,fil:2});ventana(k,e,-1,-.1,8.2,9.3,0,{...v,col:2,fil:2})
 for(const [u,z] of [[-E,0],[E,0]])k.moldura(e,'solid',B,[[u,7.1],[0,10.72]],[[u,7.4],[0,11.02]],-.05,.14)
}


// ------------------------------------------------------------------ Teatro Libre de Chapinero
// Tambor de lámina acanalada en arco de círculo sobre una marquesina de luz con letras movibles.
const LIBRE={c:[474.5,3340],R:13.25,M:14.25,ini:-27,fin:-149}
// Frente tangente al arco en el ángulo g (grados); al occidente crece t.
const tangente=(g,R)=>{const a=g*Math.PI/180,n=[Math.cos(a),Math.sin(a)];return {o:[LIBRE.c[0]+n[0]*R,LIBRE.c[1]+n[1]*R],d:[n[1],-n[0]],n,l:1}}
export const marquesina={...tangente(-85,LIBRE.M),l:8}
export const muroLibre=frente([478.4,3331.65],[463.7,3336.1])
const cra11=frente([461.4,3338.6],[463.85,3363])
const murales=frente([515.05,3358.4],[493.45,3357.8])
function* dibujarLibre(k,p){
 const {n}=k,fino=n===2,{c:C,R,M,ini,fin}=LIBRE,Y=k.cota(frente([483,3329],[466,3331])),w0={f:muroLibre,y:Y}
 const pt=(g,r)=>{const a=g*Math.PI/180;return [C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r]}
 // Banda curva: caras verticales, y anillos horizontales entre dos radios.
 const banda=(m,c,a,e,y0,y1,r,N)=>{for(let i=0;i<N;i++){const g=a+(e-a)*i/N,h=a+(e-a)*(i+1)/N,P=pt(g,r),Q=pt(h,r),q=pt((g+h)/2,1);k.poli(m,c,[[P[0],Y+y0,P[1]],[Q[0],Y+y0,Q[1]],[Q[0],Y+y1,Q[1]],[P[0],Y+y1,P[1]]],q[0]-C[0],0,q[1]-C[1])}}
 const anillo=(m,c,a,e,y,r0,r1,N,ny)=>{for(let i=0;i<N;i++){const g=a+(e-a)*i/N,h=a+(e-a)*(i+1)/N,A=pt(g,r0),B=pt(h,r0),D=pt(h,r1),E=pt(g,r1);k.poli(m,c,[[A[0],Y+y,A[1]],[B[0],Y+y,B[1]],[D[0],Y+y,D[1]],[E[0],Y+y,E[1]]],0,ny,0)}}
 const N=fino?20:n?12:7
 // Planta alta: arco al frente y lados rectos que se cierran hacia el escenario; el techo baja hacia atrás.
 const G0=-38,G1=-148,E=[483.2,3351.6],W=[470.6,3353.4],alto=14.6,bajo=10.6
 const borde=[];for(let i=0;i<=N;i++)borde.push(pt(G0+(G1-G0)*i/N,R))
 const yT=q=>q[1]<3336?alto:alto+(bajo-alto)*Math.min(1,(q[1]-3336)/16)
 const claro='#a3a6a3',sombra='#8a8e8c'
 // Lámina acanalada: de cerca, dobleces de verdad; de lejos, un tono medio.
 const acanalada=(P,Q,ribs,nx,nz)=>{
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),e=[nx*.07,nz*.07],K=ribs*2
  for(let i=0;i<K;i++){
   const u=i/K,v=(i+1)/K,a=i%2,A=[P[0]+(Q[0]-P[0])*u-(a?e[0]:0),P[1]+(Q[1]-P[1])*u-(a?e[1]:0)],B=[P[0]+(Q[0]-P[0])*v-(a?0:e[0]),P[1]+(Q[1]-P[1])*v-(a?0:e[1])]
   k.poli('cement',a?sombra:claro,[[A[0],Y+6.2,A[1]],[B[0],Y+6.2,B[1]],[B[0],Y+yT(B),B[1]],[A[0],Y+yT(A),A[1]]],nx,0,nz)
  }
 }
 const lados=[...borde.slice(1).map((q,i)=>[borde[i],q]),[borde[N],W],[E,borde[0]]]
 for(const [i,[P,Q]] of lados.entries()){
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]),m=[(P[0]+Q[0])/2-C[0],(P[1]+Q[1])/2-3341],s=Math.sign((Q[1]-P[1])*m[0]-(Q[0]-P[0])*m[1])||1,nx=(Q[1]-P[1])/L*s,nz=-(Q[0]-P[0])/L*s
  if(fino&&i!==N)acanalada(P,Q,Math.round(L/.42),nx,nz)
  else k.poli('cement','#989b99',[[P[0],Y+6.2,P[1]],[Q[0],Y+6.2,Q[1]],[Q[0],Y+yT(Q),Q[1]],[P[0],Y+yT(P),P[1]]],nx,0,nz)
 }
 k.poli('cement','#8f8b84',[[E[0],Y-1,E[1]],[W[0],Y-1,W[1]],[W[0],Y+bajo,W[1]],[E[0],Y+bajo,E[1]]],0,0,1)
 // Cubierta: abanico entre el arco y el fondo.
 const eje=[[borde[N>>1][0],3336]];for(let i=0;i<N;i++)k.poli('cement','#7f8483',[[borde[i][0],Y+yT(borde[i]),borde[i][1]],[borde[i+1][0],Y+yT(borde[i+1]),borde[i+1][1]],[eje[0][0],Y+alto,3336]],0,1,0)
 for(const [A,B] of [[borde[0],E],[E,W],[W,borde[N]]])k.poli('cement','#7f8483',[[A[0],Y+yT(A),A[1]],[B[0],Y+yT(B),B[1]],[eje[0][0],Y+alto,3336]],0,1,0)
 yield
 if(n){
  // Remate de lámina oscura, costado oriental con zócalo pintado y antena.
  banda('solid','#4a4f51',G0,G1,alto-.05,alto+.3,R+.12,N);anillo('solid','#5c6163',G0,G1,alto+.3,R-.2,R+.12,N,1)
  if(fino){k.vara({f:tangente(-93,R),y:Y},'#2b2e30',[0,alto,0],[.15,alto+2.6,0],.03);k.vara({f:tangente(-93,R),y:Y},'#2b2e30',[0,alto-2,.12],[0,alto,.12],.025)}
 }
 const cost={f:frente(E,borde[0]),y:Y},H=cost.f.l/2
 k.panel(cost,'cement','#8d8a83',-H,H,-1,6.2,-.02)
 if(n){const tono=['#c4632f','#2d7f93','#e0a93a','#38506e','#b8433c','#5d9b7a'];for(let i=0;i<(fino?14:5);i++){const N2=fino?14:5,a=-H+.3+i*(2*H-.6)/N2,e=a+(2*H-.6)/N2;k.cara(cost,'solid',tono[i*5%6],[[a,-.4],[e,-.4],[e,2.5+.5*Math.sin(i*2.1)],[a,2.7+.4*Math.cos(i*1.7)]],.02);if(fino){const c=(a+e)/2,r=.36+.12*(i%3);k.lamina(cost,'solid',tono[(i*5+2)%6],arco(c,1.3+.4*Math.sin(i),r,r*1.3,0,360,9).slice(0,-1),.035);k.lamina(cost,'solid',i%2?'#e8dfcd':'#23303a',arco(c+.1,1.3+.4*Math.sin(i),r*.45,r*.5,0,360,7).slice(0,-1),.045)}}}
 yield
 // Marquesina: canto de concreto, caja de luz con rieles y repisa.
 const B=N
 banda('cement','#9d978c',ini,fin,3.2,3.75,M,B);banda('cement','#a39d92',ini,fin,6.12,6.4,M,B)
 banda('difusorVirrey','#c0d3d3',ini,fin,3.75,6.12,M-.06,B)
 anillo('cement','#8b867d',ini,fin,6.4,M-3.2,M,B,1);anillo('cement','#4c4a47',ini,fin,3.2,M-7,M,B,-1)
 for(const [g,l] of [[ini,-1],[fin,1]]){const f=tangente(g,M);k.costado({f,y:Y},'cement','#98928a',[0,-3.2],[0,0],3.2,6.4,l,0)}
 const w=g=>({f:tangente(g,M),y:Y})
 const cartel=(a,e,y0,y1,c,s=.0)=>banda('solid',c,a,e,y0,y1,M+s,Math.max(1,Math.round(Math.abs(e-a)/5)))
 cartel(-96,-107,4.3,5.75,'#1b2226');cartel(-50,-64,4.15,5.7,'#2a1c3c');cartel(-39,-49.5,4.15,5.7,'#5a3c9c');cartel(-107.7,-116.5,4.15,5.7,'#c9a02f');cartel(-28,-34,4.05,5.8,'#e6e8e6')
 // Muro de ladrillo de la esquina, vestíbulo retirado y columna roja.
 const L=muroLibre.l/2
 k.panel(w0,'ladrilloFoto','#a45f45',-L,L,.35,2.85,0);k.panel(w0,'cement','#7d766c',-L,L,-1,.35,.02);k.panel(w0,'solid','#191b1c',-L,L,2.85,3.2,-.3);k.techo(w0,'cement','#5f594f',[[-L,2.85,-.6],[L,2.85,-.6],[L,2.85,0],[-L,2.85,0]])
 const re={f:frente([478.4,3336.3],[478.4,3331.65]),y:Y},fo={f:frente([484.9,3336.3],[478.4,3336.3]),y:Y},or={f:frente([484.9,3331.9],[484.9,3336.3]),y:Y}
 k.panel(fo,'ladrilloFoto','#8a4f3a',-3.25,3.25,-1,3.2,0)
 // La cara que mira al oriente es la entrada principal, de vidrio.
 const rx={f:frente([478.4,3336.3],[478.4,3331.65]),y:Y};rx.f.n=[1,0]
 k.panel(rx,'glass','#2a3338',-2.32,2.32,-.6,2.95,0);k.panel(rx,'difusorVirrey','#6d5a40',-1.7,1.7,2.95,3.2,.0)
 if(!n)return
 yield
 for(let i=1;i<5;i++)banda('solid','#c8cfd0',ini,fin,3.75+i*.474-.02,3.75+i*.474+.02,M+.02,B)
 if(fino){
  for(let i=1;i<12;i++){const q=w(ini+(fin-ini)*i/12);k.panel(q,'solid','#8fa3a4',-.012,.012,3.75,6.12,.0)}
  // Letras movibles, cada una sobre su punto del arco.
  const curvo=(texto,g,y,h,sep=.13,c='#17191b',m0=.03)=>{let t=-[...texto].reduce((a,l)=>a+(bloque[l][0]+sep)*h,-sep*h)/2;for(const l of texto){const z=bloque[l][0]*h;if(l!==' ')letrero(k,w(g-(t+z/2)/M*180/Math.PI),bloque,l,0,y,h,m0,m0+.03,c);t+=z+sep*h}}
  curvo('WENSES Y LALA',-82.5,5.2,.43,.16);curvo('HOY 8PM',-84.5,4.72,.43,.16);curvo('TEATRO LIBRE',-128,5.2,.43,.1);curvo('DESDE 1973',-128.5,4.72,.43,.12)
  // Carteles: El exorcista, El traductor y el programa del mes, con dibujo propio.
  curvo('EL EXORCISTA',-59.6,4.85,.27,.08,'#ece9ef',.05);cartel(-51,-55,4.2,5.65,'#70539a',.03);for(const [u,r,c] of [[-53,.42,'#c9a48c'],[-53,.2,'#6a3b52']])k.lamina(w(u),'solid',c,arco(0,4.95,r*.7,r,0,360,9).slice(0,-1),.07+.02*(r<.3))
  for(const [y,z,c] of [[5.2,5.65,'#23232c'],[4.72,5.15,'#e05a2c'],[4.2,4.67,'#8f6bd0']])cartel(-39.6,-48.8,y,z,c,.02)
  const z=w(-112.1);for(let i=0;i<8;i++){const a=i*Math.PI/4;k.cara(z,'solid',i%2?'#d9c07a':'#a8262b',[[0,4.95],[Math.cos(a-.25)*1.05,4.95+Math.sin(a-.25)*.7],[Math.cos(a+.25)*1.05,4.95+Math.sin(a+.25)*.7]],.04)};k.lamina(z,'solid','#e9dccb',arco(0,5.05,.17,.24,0,360,9).slice(0,-1),.06);k.lamina(z,'solid','#22201f',[[-.32,4.3],[.32,4.3],[.2,4.85],[-.2,4.85]],.06)
  for(let i=0;i<6;i++)cartel(-28.6,-33.2,4.2+i*.26,4.28+i*.26,'#3a3d40',.02)
  // Reflectores de la repisa y bombillos bajo la marquesina.
  for(const g of [-40,-58,-88,-93,-122,-137]){k.vara(w(g),negro,[0,6.4,-.15],[0,6.62,-.05],.02);k.caja(w(g),'difusorVirrey','#4d5254',-.16,.16,6.6,6.82,-.16,0)}
  for(const g of [-34,-50,-66,-84,-102,-120])for(const s of [-1.2]){const q=w(g);k.fondo(q,'difusorVirrey','#f3e6c8',[[-.16,3.18,s-.16],[.16,3.18,s-.16],[.16,3.18,s+.16],[-.16,3.18,s+.16]])}
 }
 yield
 {
  // Columna roja con base de concreto; puertas negras de ojo de buey y cartelera del vestíbulo.
  const r=.42,q={f:tangente(-41,M-1.1),y:Y},lad=fino?12:8,cir=arco(0,0,r,r,0,360,lad),bas=arco(0,0,.72,.72,0,360,lad)
  for(let i=0;i<lad;i++){const [a,e]=[cir[i],cir[i+1]],[u,v]=[bas[i],bas[i+1]];k.costado(q,'solid','#a3282c',a,e,.3,3.2,a[0]+e[0],a[1]+e[1]);k.costado(q,'cement','#8b857b',u,v,-.8,.3,u[0]+v[0],u[1]+v[1]);k.techo(q,'cement','#9a948a',[[0,.3,0],[u[0],.3,u[1]],[v[0],.3,v[1]]])}
  k.panel(fo,'solid','#1f2326',-1.5,.25,.05,2.5,.05);for(const t of [-1.06,-.19]){k.lamina(fo,'glass','#4a5357',arco(t,1.75,.17,.17,0,360,fino?12:7).slice(0,-1),.07);k.moldura(fo,'solid','#c9b98f',arco(t,1.75,.21,.21,0,360,fino?12:7),arco(t,1.75,.16,.16,0,360,fino?12:7),.05,.09,true,true)}
  if(fino){k.panel(fo,'solid','#101314',-.64,-.61,.05,2.5,.055);k.caja(fo,'solid','#2a2d2f',.8,2.7,1.15,2.25,0,.08);k.panel(fo,'difusorVirrey','#4a4436',.9,2.6,1.25,2.15,.085)}
  for(let i=0;i<=5;i++){const t=-2.32+i*.928;k.panel(rx,'solid','#1a1d1f',t-.05,t+.05,-.1,2.95,.03)}k.panel(rx,'solid','#1a1d1f',-2.32,2.32,2.15,2.23,.035)
  // Marco de la programación sobre el ladrillo.
  k.caja(w0,'solid','#c9cbc8',-3.1,.35,.95,2.5,0,.08);k.panel(w0,'solid','#26222f',-3.0,-1.35,.98,2.47,.09);k.panel(w0,'solid','#b98f2c',-1.3,.28,1.02,2.43,.09)
  if(fino){for(const [y,c] of [[2.0,'#1d1d22'],[1.5,'#6a4aa5'],[1.02,'#9a6fc9']]){k.panel(w0,'solid',c,-2.97,-1.38,y,y+.43,.095);k.panel(w0,'solid','#e9e6ef',-2.85,-1.95,y+.14,y+.24,.1)}
   for(let i=0;i<8;i++){const a=i*Math.PI/4;k.cara(w0,'solid',i%2?'#d9c07a':'#a8262b',[[-.5,1.75],[-.5+Math.cos(a-.25)*.72,1.75+Math.sin(a-.25)*.62],[-.5+Math.cos(a+.25)*.72,1.75+Math.sin(a+.25)*.62]],.1)}k.lamina(w0,'solid','#e9dccb',arco(-.5,1.85,.14,.2,0,360,9).slice(0,-1),.11);k.lamina(w0,'solid','#22201f',[[-.78,1.15],[-.22,1.15],[-.33,1.66],[-.67,1.66]],.11)
   for(let i=1;i<5;i++)k.panel(w0,'solid','#7f4735',-L,L,.35+i*.5-.012,.35+i*.5+.012,.006)}
 }
 yield* dibujarCarrera11(k,Y)
 yield
 // Tablero de ajedrez verde pintado en la plazoleta, sin tocar la calzada.
 if(!fino)return
 const eje11=[[478.9,3314.1],[469.5,3316.1],[455.9,3322],[457.4,3341]],lejos=([x,z])=>Math.min(...eje11.slice(1).map((b,i)=>{const a=eje11[i],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}))
 const verdes=['#477a38','#2b4f42','#6b8b30','#2c7050','#85963a','#243b36']
 const losa=(f,i,j,l)=>{const v=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>en(f,a*l,-b*l));if(v.some(q=>lejos(q)<4.7))return;k.poli('solid',verdes[(i*7+j*5+((i^j)&1)*3+600)%6],v.map(([x,z])=>[x,k.altura(x,z)+.232,z]),0,1,0)}
 const f1=frente([479.6,3320.4],[464.6,3322.8]),f2=frente([491.5,3329.8],[481.2,3321.6])
 for(let i=-8;i<8;i++)for(let j=0;j<5;j++)losa(f1,i,j,.95)
 for(let i=-7;i<7;i++)for(let j=0;j<4;j++)losa(f2,i,j,.95)
}
// Sede del teatro sobre la Carrera 11: ladrillo, cintas de ventana y ojos de buey.
function* dibujarCarrera11(k,Y0){
 const {n}=k,fino=n===2,w={f:cra11,y:k.cota(cra11)},A=cra11.l/2,H=12.9,F=-.8,L='ladrilloFoto',c='#a86a50',Y=w.y
 k.panel(w,L,c,-A,A,3.2,H,0);k.fondo(w,'cement','#2f2c2a',[[-A,3.2,F],[A,3.2,F],[A,3.2,0],[-A,3.2,0]])
 const S=-8.4;k.techo(w,'cement','#7a5a4c',[[-A,H,S],[A,H,S],[A,H,0],[-A,H,0]])
 k.costado(w,L,c,[-A,S],[-A,0],3.2,H,-1,0);k.costado(w,L,c,[A,S],[A,0],-1,H,1,0);k.costado(w,L,c,[-A,S],[A,S],6,H,0,-1)
 k.panel(w,'cement','#77716a',-A,A,-1,3.2,F)
 if(!n)return
 for(let p=0;p<3;p++){
  const y=p*2.95
  for(const [a,e] of [[-11,-6.6],[2.3,9.6]]){k.panel(w,'glass','#32414a',a,e,4.95+y,5.65+y,.01);if(fino){for(let i=0;i<=5;i++){const t=a+(e-a)*i/5;k.panel(w,'solid','#23272a',t-.03,t+.03,4.95+y,5.65+y,.025)}k.panel(w,L,ladrilloOscuro,a-.1,e+.1,4.82+y,4.95+y,.03);k.panel(w,L,ladrilloOscuro,a-.1,e+.1,5.65+y,5.78+y,.03)}}
  k.panel(w,'glass','#32414a',-1.3,.55,y+(p?5.2:5.55),y+(p?6.35:6.05),.01);if(fino)k.panel(w,'solid','#23272a',-.1,-.04,y+(p?5.2:5.55),y+(p?6.35:6.05),.025)
  if(p<2){const o=arco(-3.85,5.7+y,.56,.56,0,360,fino?16:8);k.lamina(w,'glass','#3b4a52',o.slice(0,-1),.01);k.moldura(w,L,ladrilloOscuro,arco(-3.85,5.7+y,.7,.7,0,360,fino?16:8),o,0,.04,true,true)}
 }
 yield
 // Primer piso retirado: puerta negra de ojos de buey, óculo de ladrillo, portería y persiana.
 k.panel(w,L,c,-12.3,-8.2,-.6,2.75,F+.05);k.panel(w,L,c,-7.6,-4.5,-.6,2.75,F+.05);k.panel(w,'solid','#1f2326',-6.3,-4.85,.05,2.55,F+.08)
 for(const t of [-5.93,-5.22]){k.lamina(w,'glass','#4a5357',arco(t,1.85,.15,.17,0,360,8).slice(0,-1),F+.1);k.moldura(w,'solid','#c9b98f',arco(t,1.85,.2,.22,0,360,8),arco(t,1.85,.15,.17,0,360,8),F+.08,F+.12,true,true)}
 k.lamina(w,'glass','#2c363b',arco(-2.95,1.8,.5,.56,0,360,12).slice(0,-1),F+.03);k.moldura(w,L,c,arco(-2.95,1.8,.76,.84,0,360,12),arco(-2.95,1.8,.5,.56,0,360,12),F,F+.1,true)
 ventana(k,w,-1,.7,.05,2.6,F,{c:'#6d6a63',g:.12,col:2});k.panel(w,'difusorVirrey','#5c523f',-.95,-.2,2.2,2.5,F+.05)
 k.panel(w,'ladrilloFoto','#6d3f31',1.0,2.4,-.6,2.75,F+.05);k.panel(w,'solid','#9a9c9b',2.6,4.3,.9,3.05,F+.03)
 if(fino)for(let i=0;i<14;i++)k.panel(w,'solid','#6d7070',2.68,4.22,1+i*.145,1.06+i*.145,F+.04)
 k.panel(w,L,c,4.5,A,-.6,2.85,F+.05)
}
// Edificio de los murales, al sur de la plazoleta.
function* dibujarMurales(k,p){
 const {n}=k,fino=n===2,w={f:murales,y:k.cota(murales)},A=murales.l/2,Y=w.y
 prisma(k,p,Y-1,Y+8.8,'cement','#a59779','cement','#77736c')
 if(!n)return
 const tono=['#6b4a9c','#d2577f','#e08a3c','#2f8f9c','#2b3352','#e3c15a','#4b7f4e','#b63d3f'],N=5
 k.panel(w,'solid','#4c3478',-A,A,8.05,8.8,.05)
 for(let i=0;i<=N;i++){const t=-A+.35+i*(2*A-.7)/N;k.caja(w,'cement','#b7a67c',t-.35,t+.35,-1,8.1,0,.3)}
 // Mural del cuerpo que toca al teatro: figura de perfil sobre selva y agua.
 {
  const m={f:frente([493.2,3351.35],[483.25,3350.85]),y:Y},B=m.f.l/2,s=.03
  k.panel(m,'solid','#2f7f8c',-B,B,.2,8.7,s);k.panel(m,'solid','#27566f',-B,B,6.6,8.7,s+.01);k.cara(m,'solid','#4b8a4f',[[-B,.2],[B,.2],[B,3.4],[-B,2.2]],s+.01);k.cara(m,'solid','#d09a35',[[-B,.2],[-.6,.2],[-1.9,3.1],[-B,2.6]],s+.02)
  k.lamina(m,'solid','#a4573f',[[-4.4,2.6],[-1.6,2.6],[-1.9,4.3],[-1.3,4.9],[-1.2,5.6],[-1.45,6.6],[-2.3,7.3],[-3.3,7.2],[-3.9,6.3],[-3.7,5.1],[-4.3,4.4]],s+.03);k.lamina(m,'solid','#3a2523',[[-3.9,6.3],[-3.3,7.3],[-2.2,7.5],[-1.4,6.8],[-2.3,6.7],[-3.2,6.1],[-3.6,5.3]],s+.04)
  for(let i=0;i<(fino?9:4);i++){const x=-.9+(i%5)*1.15,y=1+((i*37)%11)*.42,r=.35+.12*(i%3);k.lamina(m,'solid',tono[(i*3+2)%8],[[x-r,y],[x,y-r*.5],[x+r,y],[x,y+r*1.6]],s+.03+.002*i)}
  k.panel(m,'glass','#39474f',.4,4.4,5.1,6.3,s+.05)
 }
 yield
 for(let i=0;i<N;i++){
  const a=-A+.7+i*(2*A-.7)/N,e=a+(2*A-.7)/N-.7
  for(let j=0;j<3;j++){
   const y=.25+j*2.7,s=(i*3+j*5)%8
   k.panel(w,'solid',tono[s],a,e,y,y+1.4,.03);k.panel(w,'glass','#39474f',a,e,y+1.4,y+2.5,.02)
   if(!fino)continue
   for(let q=1;q<4;q++){const t=a+(e-a)*q/4;k.panel(w,'solid','#2b2e31',t-.025,t+.025,y+1.4,y+2.5,.035)}
   const c=a+(e-a)*(.3+.13*((i+j)%4)),r=.5
   k.lamina(w,'solid',tono[(s+3)%8],arco(c,y+.68,r*1.1,r,0,360,10).slice(0,-1),.045);k.lamina(w,'solid',tono[(s+5)%8],arco(c+.12,y+.72,r*.55,r*.55,0,360,8).slice(0,-1),.055)
   for(const l of [-1,1])k.lamina(w,'solid',l>0?'#efe7d6':'#1f2230',arco(c+l*.16,y+.8,.09,.07,0,360,6).slice(0,-1),.065)
   k.cara(w,'solid',tono[(s+6)%8],[[e-1.1,y+.05],[e-.1,y+.05],[e-.2,y+1.3],[e-.7,y+.75]],.045);k.cara(w,'solid',tono[(s+1)%8],[[a+.1,y+.05],[a+.8,y+.05],[a+.35,y+1.25]],.045)
  }
 }
}


// ------------------------------------------------------------------ Astor Plaza
export const astor=astorF
const naranja=frente([283.6,2813.4],[292.3,2814.4]),pepe=frente([318.95,2827],[328.85,2828.2])
function* dibujarAstor(k){
 const {n}=k,fino=n===2,f=astor,w={f,y:k.cota(andenAstor)},Y=w.y,A=f.l/2,m='cement',marmol='#c9c3b7',marmolS='#a9a297',H=20
 const at=(t,s)=>en(f,t,s)
 // Cuerpo alto sobre la calle y sala más baja hasta el fondo del lote.
 prisma(k,[at(-A,0),at(A,0),[314.4,2799.6],[291,2797]],Y+5.65,Y+H,m,marmol,m,'#7d7b76',[0]);prisma(k,[at(-A,-5.5),at(A,-1),[314.4,2799.6],[291,2797]],Y-1,Y+5.65,m,marmolS,null,null,[0])
 prisma(k,[[291,2797],[314.4,2799.6],[312.9,2784.6],[289.6,2784]],Y-1,Y+9,m,'#8f8b84',m,'#6f7071',[0])
 k.fondo(w,m,'#b9b5ab',[[-A,5.65,-6],[A-1.2,5.65,-6],[A,5.65,0],[-A,5.65,0]])
 // Fachada de mármol con la cinta de ventanas.
 for(const [a,e,c,d] of [[-A,A,5.65,6.95],[-A,-10.5,6.95,8.2],[7.7,A,6.95,8.2],[-A,A,8.2,H]])k.panel(w,m,marmol,a,e,c,d,0)
 k.panel(w,'glass','#2f3b41',-10.5,7.7,6.95,8.2,n?-.3:-.02)
 yield
 const piso=1.15,F=-5.5
 // Terraza de granito y gradas; el lote llega hasta el andén.
 const T0=-A,T1=5.1,S1=2.9
 k.techo(w,'paving','#b9b4a8',[[T0,piso,F],[T1,piso,F],[T1,piso,S1],[T0,piso,S1]])
 for(let i=0;i<4;i++){const y=piso-(i+1)*.29;k.caja(w,m,i%2?'#8f897e':'#989286',T0+.1,T1,i<3?-1:-1,i<3?y+.29:y+.29,S1-.05,S1+(i+1)*.36);if(!n)break}
 k.costado(w,m,'#8f897e',[T0,F],[T0,S1],-1,piso,-1,0);k.costado(w,m,'#8f897e',[T1,F],[T1,S1],-1,piso,1,0)
 // Fondo del vestíbulo exterior.
 const x0=-A+1.7
 k.panel(w,m,marmolS,-A,x0,piso,5.65,F+4.9);k.costado(w,m,marmolS,[x0,F],[x0,F+4.9],piso,5.65,1,0);k.costado(w,m,marmolS,[T1,F],[T1,-.35],piso,5.65,-1,0)
 k.panel(w,'glass','#262d31',x0,T1,piso,3.85,F);k.panel(w,'solid','#2b2c30',x0,T1,3.85,5.65,F)
 k.panel(w,m,marmolS,T1,A,-1,5.65,-.35);k.costado(w,m,marmolS,[A,-1.1],[A,-.35],-1,5.65,1,0)
 k.panel(w,'solid','#2a1530',5.45,10.7,2.0,4.75,-.25)
 if(!n){k.panel(w,'solid','#b5533f',-9.6,-.6,15,16.9,.1);k.panel(w,'solid','#b5533f',-4.5,5.6,12.6,14.6,.1);return}
 // Junta de las losas de mármol y manchas del tiempo.
 if(fino){
  for(let y=9.4;y<H;y+=1.2)k.panel(w,m,'#aaa498',-A,A,y,y+.025,.006)
  for(let i=1;i<20;i++){const t=-A+i*2*A/20;k.panel(w,m,'#aaa498',t-.012,t+.012,8.2,H,.006);k.panel(w,m,'#aaa498',t-.012,t+.012,5.65,6.95,.006)}
  for(let i=0;i<26;i++){const t=-A+.7+((i*7.3)%(2*A-1.4)),y=8.6+((i*4.7)%9.8);k.panel(w,m,i%3?'#bcb4a6':'#d5cfc3',t-.58,t+.58,y,y+1.15,.004)}
 }
 k.caja(w,'solid','#5c5a55',-A,A,H,H+.12,-.4,.06)
 for(const [a,e,y,q] of [[-10.5,7.7,6.95,1],[-10.5,7.7,8.2,-1]])(q>0?k.techo:k.fondo)(w,m,marmolS,[[a,y,-.3],[e,y,-.3],[e,y,0],[a,y,0]])
 for(let i=0;i<=(fino?20:8);i++){const t=-10.5+i*18.2/(fino?20:8);k.panel(w,'solid','#1c2022',t-.04,t+.04,6.95,8.2,-.27)}
 yield
 // ASTOR PLAZA en letras de caja, de base escalonada.
 letrero(k,w,romanas,'ASTOR',-5.1,15,1.95,0,.2,'#b5533f',{sep:.19});letrero(k,w,romanas,'PLAZA',.55,12.6,2.05,0,.2,'#b5533f',{sep:.24})
 if(fino)k.caja(w,'solid','#3a3b3c',-1.4,3.6,16.55,16.65,.25,.4)
 yield
 // Puertas, valla corrida de obras y cielo raso con bombillos.
 for(let i=0;i<=(fino?12:6);i++){const t=x0+(T1-x0)*i/(fino?12:6);k.panel(w,'solid','#17191b',t-.05,t+.05,piso,3.85,F+.03)}
 k.panel(w,'difusorVirrey','#6b5a42',-7.5,2.8,3.35,3.85,F+.02)
 k.caja(w,'solid','#d5d6d4',x0+.15,T1-.15,3.95,5.5,F,F+.12)
 const s=F+.13,V=[[-9.9,-5.2],[-5.1,-.7],[-.6,4.8]]
 for(const [i,c] of ['#e8e4dc','#e9d9ec','#1c1c20'].entries())k.panel(w,'solid',c,V[i][0],V[i][1],4.0,5.45,s)
 k.panel(w,'solid','#2f7a52',-9.9,-8.9,4.0,5.45,s+.01);k.panel(w,'solid','#c23a35',-6.6,-5.2,4.0,4.6,s+.01);k.panel(w,'solid','#d9442f',.5,2.4,4.0,5.45,s+.01)
 if(fino){
  letrero(k,w,bloque,'VOS PUEDES',-3.35,4.55,.42,s+.01,s+.02,'#8a4fb0',{sep:.05});letrero(k,w,bloque,'CONDE MATALLANA',-7.4,4.75,.24,s+.01,s+.02,'#22382c',{sep:.05})
  letrero(k,w,bloque,'¿DE QUIEN',1.45,5.0,.25,s+.02,s+.03,'#f0ece4',{sep:.05});letrero(k,w,bloque,'ES LA AREPA?',1.45,4.6,.23,s+.02,s+.03,'#f0ece4',{sep:.04});figura(k,w,-1.3,4.0,1.45,s+.02,'#d9ac90','#5d3322','#d8c9d9',null,1.1);figura(k,w,.15,4.0,1.35,s+.02,'#c99677','#1c1918','#3a3d42',null,1.1);figura(k,w,-9.4,4.0,1.3,s+.02,'#cf9d80','#2b1e1a','#5a2730',null,1.1)
  for(let i=0;i<7;i++)for(const z of [-4.2,-2.6,-1])k.fondo(w,'difusorVirrey','#f3e6c8',[[-9.4+i*2.2,5.64,z-.09],[-9.2+i*2.2,5.64,z-.09],[-9.2+i*2.2,5.64,z+.09],[-9.4+i*2.2,5.64,z+.09]])
  // Franjas de los vidrios.
  for(const [a,e,c] of [[-10,-8.1,'#c9cbc9'],[-7.9,-3.2,'#b9bbb9'],[.9,4.7,'#c9cbc9']])k.panel(w,'solid',c,a,e,2.15,2.75,F+.04)
  letrero(k,w,palosMedios,'ASTOR',-9,2.33,.26,F+.045,F+.05,'#2b2c30',{sep:.08});letrero(k,w,palosMedios,'GRUPO ALTAVISTA',-5.55,2.3,.3,F+.045,F+.05,'#2b2c30',{sep:.08});letrero(k,w,palosMedios,'ASTOR PLAZA',2.8,2.33,.26,F+.045,F+.05,'#2b2c30',{sep:.08})
 }
 // Costado de la taquilla: nombre en bronce y tres ventanillas.
 {
  const c={f:frente(at(T1,F),at(T1,-.35)),y:Y};c.f.n=[-f.d[0],-f.d[1]];const o={...c}
  for(let i=0;i<3;i++){const t=-1.55+i*1.0;k.caja(o,'solid','#3b3a38',t-.05,t+.85,2.15,3.3,0,.08);k.panel(o,i===1?'difusorVirrey':'glass',i===1?'#8a7a58':'#39434a',t+.03,t+.77,2.25,3.2,.09);if(fino)k.caja(o,'cement','#8d877c',t-.05,t+.85,2.02,2.15,0,.28)}
  if(fino){letrero(k,o,romanas,'ASTOR',-.75,4.5,.36,0,.05,'#6b4f33',{sep:.12});letrero(k,o,romanas,'PLAZA',.1,3.95,.36,0,.05,'#6b4f33',{sep:.12})}
 }
 yield
 // Valla grande: cuatro actrices sobre fondo púrpura.
 k.caja(w,'solid','#1c1b1e',5.35,10.8,1.9,4.85,-.35,-.27)
 for(const [i,c] of ['#5a1f55','#7b2a6b','#6a2560','#8c3478'].entries())k.panel(w,'solid',c,5.45+i*1.31,6.76+i*1.31,2.75,4.75,-.24)
 for(const [i,c] of [['#1b1716'],['#241a18'],['#3a2119'],['#a86b3c']].entries())figura(k,w,6.1+i*1.31,2.95,1.75,-.22,'#d9ac90',c[0],i%2?'#15141a':'#c2376f',null,1.25)
 if(fino){letrero(k,w,bloque,'PLANCHANDO EL DESPECHO',8.05,2.62,.3,-.2,-.19,'#f0a3a8',{sep:.02});letrero(k,w,palosMedios,'TEATRO ASTOR PLAZA',8.05,2.32,.14,-.22,-.21,'#e8e4e6',{sep:.08});for(let i=0;i<6;i++)k.panel(w,'solid','#cfc8d0',5.8+i*.75,6.3+i*.75,2.08,2.16,-.22)
  for(let i=0;i<6;i++){k.vara(w,negro,[5.7+i,4.85,-.3],[5.7+i,5.1,.25],.015);k.caja(w,'difusorVirrey','#5b5d5e',5.6+i,5.8+i,5.0,5.1,.18,.32)}}
 // Baranda negra de la terraza y entrada del parqueadero, a rayas azules y amarillas.
 k.caja(w,'solid','#1d1f21',-A+.05,-A+.2,piso,2.05,-.4,S1+.4)
 for(const l of [T1+.05]){k.caja(w,'solid','#1d1f21',l,l+.15,piso-.3,1.95,-.35,S1+.6)}
 k.caja(w,'solid','#1d1f21',T1+.2,A-.1,.9,1.75,3.05,3.2);k.panel(w,'solid','#121315',T1+.2,A-.1,-.6,.9,2.6);k.techo(w,'solid','#1b1c1e',[[T1+.2,.12,-.35],[A,.12,-.35],[A,.12,5.4],[T1+.2,.12,5.4]].map(([t,,z])=>{const p=at(t,z);return [t,k.altura(p[0],p[1])+.24-Y,z]}))
 {
  const N=fino?16:6,R=[{f:frente(at(T1+.25,3.2),at(T1+.25,5.6)),y:Y,l:1},{f:frente(at(A-.15,5.6),at(A-.15,3.2)),y:Y,l:-1}]
  k.caja(w,'solid','#2f5f9c',T1+.2,A-.1,1.3,1.75,3.2,3.25)
  for(let i=0;i<N;i++){const t=T1+.25+i*(A-.35-T1)/N,d=(A-.35-T1)/N;k.cara(w,'solid',i%2?'#2f5f9c':'#d9a52f',[[t,.9],[t+d,.9],[t+d+.0,1.3],[t,1.3]],3.27)}
  if(fino){letrero(k,w,palosMedios,'PARQUEADERO',(T1+A)/2,1.42,.24,3.26,3.28,'#e9c33c',{sep:.1})
   k.caja(w,'solid','#d9a52f',A-.35,A-.1,-.4,1.0,3.3,5.5);k.caja(w,'solid','#2456a5',A-1.35,A-.55,1.75,2.5,3.2,3.27);letrero(k,w,bloque,'P',A-.95,1.86,.52,3.27,3.3,'#f0f1ef')}
 }
}
// Edificio naranja de apartamentos al occidente.
function* dibujarNaranja(k,anillos){
 const {n}=k,fino=n===2,w={f:naranja,y:k.cota(frente([283.7,2824],[292.4,2824]))},Y=w.y,A=naranja.l/2,c='#b8694b',atras=[[290.2,2798],[282.6,2797.2]]
 prisma(k,[en(naranja,-A),en(naranja,A),...atras],Y-1,Y+11.9,'cement',c,'cement','#80766d',[0])
 k.panel(w,'cement',c,-A,A,2.9,11.9,0);k.panel(w,'cement','#7a4a38',-A,A,-1,2.9,n?-1.2:-.01);if(n)k.fondo(w,'cement','#8c5a46',[[-A,2.9,-1.2],[A,2.9,-1.2],[A,2.9,0],[-A,2.9,0]])
 k.caja(w,'cement',c,.6,A,11.9,14.6,-9,-.05)
 for(let p=0;p<4;p++){
  const y=3.55+p*2.8
  for(const [a,e] of p===3?[[1.1,A-.35]]:[[-A+.4,.35],[1.1,A-.35]])ventana(k,w,a,e,y,y+1.6,p===3?-.05:0,{c:'#2e2c2b',g:.05,col:e-a>3?4:3,sal:.06,v:'#6f7f83'})
  if(fino&&p<3)k.caja(w,'cement','#9c5840',-A,A,y-.42,y-.34,0,.05)
 }
 if(!n)return
 k.vara(w,hierro,[-A+.1,12.8,-.15],[.5,12.8,-.15],.025);for(let i=0;i<6;i++)k.vara(w,hierro,[-A+.1+i*.9,11.9,-.15],[-A+.1+i*.9,12.8,-.15],.02)
 for(const [a,e] of [[-A+.4,-.5],[.2,A-.4]]){k.panel(w,'solid','#5d4438',a,e,0,2.5,-1.17);if(fino)for(let i=1;i<6;i++)k.panel(w,'solid','#4a362d',a,e,i*.42,i*.42+.03,-1.16)}
}
// Casa crema del oriente, con frontón y locales.
function* dibujarPepe(k){
 const {n}=k,fino=n===2,w={f:pepe,y:k.cota(pepe)},Y=w.y,A=pepe.l/2,c='#cdb98d',cs='#b09c72'
 prisma(k,[en(pepe,-A),en(pepe,A),[330.7,2812.5],[326.8,2812],[326.9,2810.7],[320.9,2810.2]],Y-1,Y+7,'cement',c,'cement','#8b8378',[0])
 k.panel(w,'cement',c,-A,A,3.2,7,0);k.panel(w,'cement',cs,-A,A,-1,3.2,-.02)
 k.cara(w,'cement',c,[[-A+.8,7],[A-.8,7],[0,8.7]],-.05);k.caja(w,'cement',cs,-A,A,6.8,7.1,0,.35)
 const V=[-3.7,-1.25,1.25,3.7]
 if(!n){for(const t of V)k.panel(w,'solid','#4b5356',t-.75,t+.75,4.4,6.1,.03);k.panel(w,'solid','#2a2624',-A+.4,A-.4,0,2.7,.01);return}
 for(const l of [-1,1])k.moldura(w,'cement',cs,[[l*(A-.6),7.05],[0,8.62]],[[l*(A-.6),7.3],[0,8.95]],-.1,.3)
 for(const t of V){ventana(k,w,t-.72,t+.72,4.4,6.1,0,{c:'#b7a67c',g:.14,col:4,fil:2,v:'#3b464a'});if(fino)k.relieve(w,'cement',cs,[[t-.14,6.2],[t+.14,6.2],[t+.2,6.6],[t-.2,6.6]],0,.12)}
 yield
 for(const [a,e] of [[-A+.45,-1.1],[-.6,1.6],[2.0,A-.35]])k.panel(w,'solid','#1f1b1a',a,e,.1,2.75,.0)
 k.caja(w,'solid','#dba62c',-A+.4,-.75,3.0,3.75,0,.14);k.caja(w,'solid','#d9cf9a',.2,A-.3,3.0,3.6,0,.12)
 for(const [a,e] of [[-A+.35,-.7]]){k.poli('solid','#222326',[k.P(w,a,2.95,.1),k.P(w,e,2.95,.1),k.P(w,e,2.35,1.15),k.P(w,a,2.35,1.15)],w.f.n[0],1,w.f.n[1]);k.panel(w,'solid','#222326',a,e,2.12,2.35,1.15)}
 if(fino){letrero(k,w,bloque,'PEPE RONI',-2.85,3.27,.38,.14,.17,'#201c1a',{sep:.07});letrero(k,w,palosMedios,'PIZZERIA',-2.85,2.17,.14,1.15,1.16,'#ececea',{sep:.14});letrero(k,w,palosMedios,'LIBROS Y ANTIGUEDADES',2.4,3.2,.2,.12,.14,'#3a5b3c',{sep:.06})
  k.caja(w,'solid','#8a2c22',-3.6,-2.6,.75,1.5,.1,.7);k.caja(w,'solid','#1d1b1b',-3.55,-2.65,.1,.75,.12,.65);for(const t of [-A+.5,-1.2,A-.5])k.caja(w,'solid','#d9912c',t-.09,t+.09,-.6,.55,0,1.5)
  k.panel(w,'difusorVirrey','#8d6a3c',-A+.6,-1.3,1.7,2.5,.01)}
}


// ------------------------------------------------------------------ La Casa del Teatro Nacional
const inka=frente([453.2,5972.2],[457,5985.6])
function* dibujarCasaTeatro(k,anillo){
 const {n}=k,fino=n===2,f=casaF,w={f,y:k.cota(andenCasa)},Y=w.y,A=f.l/2,m='cement',piedra='#cdb9a8',granito='#35383c',H=10.4
 const NE=[492,5974.6],SE=[499,5998.6],medio=.42,mez=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u],a=en(f,-A),z=en(f,A)
 prisma(k,[a,z,mez(z,SE,medio),mez(a,NE,medio)],Y-1,Y+H-.1,m,piedra,m,'#9da0a2',[0]);prisma(k,[mez(a,NE,medio),mez(z,SE,medio),SE,NE],Y-1,Y+7.4,m,'#a39a8f',m,'#6f7071',[0])
 for(const [p,q,c,d] of [[-A,-2.08,-1,H-.1],[1.88,A,-1,H-.1],[-2.08,1.88,-1,1],[-2.08,1.88,3.58,H-.1]])k.panel(w,m,piedra,p,q,c,d,0);k.caja(w,'solid','#3b3e42',-A-.05,A+.05,9.95,H+.05,-.4,.22)
 const c3=[[-10.55,-9.3],[-8.85,-7.6],[-7.15,-5.9],[-3.95,-2.45],[-1.85,1.9],[2.5,3.95],[5.85,6.9],[7.55,8.65],[9.3,10.6]],izq=[[-10.6,-9.35],[-8.8,-7.6],[-7.05,-5.9]],der=[[5.7,6.8],[7.15,8.5],[8.95,10.1]],marco='#c9ccca',vid='#46555c'
 const v={c:marco,g:.045,sal:.04,v:vid}
 if(!n){for(const [t0,t1] of c3)k.panel(w,'solid',vid,t0,t1,8.45,9.7,.02);for(const [t0,t1] of [...izq,...der])for(const [p,q] of [[5.05,6.95],[1.5,3.45]])k.panel(w,'solid',vid,t0,t1,p,q,.02);k.panel(w,'solid',granito,-4.5,4.7,0,7.25,.3);k.panel(w,'solid','#c98a94',-2.05,1.85,3.95,6.85,.32);k.panel(w,'solid','#b5432f',-4,3.85,7.45,8.2,.1);return}
 for(const [t0,t1] of c3)ventana(k,w,t0,t1,8.45,9.7,0,{...v,col:t1-t0>3?5:2,alfeizar:fino?'#a3938a':null})
 for(const [i,L] of [izq,der].entries())for(const [j,[t0,t1]] of L.entries())for(const [p,q] of [[5.05,6.95],[1.5,3.45]]){if(!i&&!j&&p<2)continue;ventana(k,w,t0,t1,p,q,0,{...v,col:2});if(fino&&p<2)barrotes(k,w,t0,t1,p,q,.05,6,'#3a3d40',[.33,.66])}
 // Paños de estuco claro entre pisos y pilastras de granito oscuro.
 for(const [t0,t1] of [[-8.85,-5.85],[5.65,10.15]])for(const [p,q] of [[3.6,4.95],[.95,1.4]])k.panel(w,m,'#ddd5c8',t0,t1,p,q,.012)
 for(const t of [-9.05,-7.32,6.98,8.72])k.caja(w,'solid',granito,t-.2,t+.2,-.6,7.05,0,.14)
 yield
 // Portón de lámina gris del garaje.
 k.panel(w,'solid','#8f9494',-12,-9.55,.02,2.75,.03);k.panel(w,'solid','#33383a',-12,-9.55,2.75,3.5,.015)
 if(fino){barrotes(k,w,-12,-9.55,2.75,3.5,.05,12,'#8f9494',[0,1]);for(let i=0;i<=6;i++)k.panel(w,'solid','#7a7f80',-12+i*.408-.012,-12+i*.408+.012,.02,2.75,.045);for(const y of [.55,1.3,2.05])k.panel(w,'solid','#7a7f80',-12,-9.55,y,y+.04,.045)}
 // Enchape de piedra en lajas a los lados de la portada.
 for(const [t0,t1] of [[-5.8,-4.5],[4.7,5.6]]){k.panel(w,'paving','#cbb58c',t0,t1,-.6,7.2,.05);if(fino)for(let i=0;i<26;i++){const y=.1+i*.273;k.panel(w,'solid',i%3?'#b39c74':'#dcc9a3',t0+(i*.37%.5),t1-(i*.53%.6),y,y+.03,.058)}}
 // Portada de granito con carteles, marquesina, taquilla y puertas de madera en rejilla.
 const s=.42
 for(const [t0,t1] of [[-4.5,-4],[-2.4,-2.08],[1.88,2.22],[4.02,4.7]])k.caja(w,'solid',granito,t0,t1,-.6,7.27,-.3,s)
 k.caja(w,'solid',granito,-4.5,4.7,6.9,7.27,-.3,s);k.caja(w,'solid','#54585b',-4.9,5.5,3.58,3.8,0,1.35)
 const Z=.25
 k.panel(w,'solid','#17414f',-4,-2.4,3.8,6.9,Z);k.panel(w,'solid','#c98a94',-2.08,1.88,3.8,6.9,Z);k.panel(w,'solid','#dfdad0',2.22,4.02,3.8,6.9,Z)
 k.panel(w,'solid','#1a1c22',-4,-2.4,1.35,3.58,Z);k.panel(w,'solid','#1b1d1f',-2.08,1.88,1,3.58,-.28);k.panel(w,'solid',granito,-4,-2.4,-.6,1.35,Z);k.panel(w,'solid',granito,2.22,4.02,-.6,1.35,Z);k.panel(w,'solid','#d3d4d2',2.22,4.02,1.35,3.58,Z)
 if(fino)for(let i=1;i<18;i++)k.panel(w,'solid','#b4b6b5',2.22,4.02,1.35+i*.115,1.362+i*.115,Z+.006)
 for(const [a,e] of [[-2.08,-1.15],[.95,1.88]]){k.panel(w,'solid','#a56a35',a,e,1.02,3.5,-.2);for(let i=0;i<(fino?9:4);i++)for(let j=0;j<4;j++){const d=(e-a)/4,h=2.4/(fino?9:4);k.panel(w,'solid','#4c2f1d',a+j*d+.04,a+(j+1)*d-.04,1.07+i*h,1.07+i*h+h*.72,-.19)}}
 if(fino){barrotes(k,w,-1.15,.95,1.02,3.5,-.1,14,'#101213',[.02,.36,.66,.98]);k.panel(w,'difusorVirrey','#6b5136',-1.0,.8,2.6,3.4,-.27)}
 yield
 if(fino){
  // Carteles con dibujo propio.
  const F=(t,y,h,...c)=>figura(k,w,t,y,h,Z+.02,...c)
  F(-3.55,5.55,1.1,'#d9a07a','#3a2119','#c4702f',null,1.3);F(-2.85,5.4,1.1,'#d9ac90','#241a18','#2b7f86',null,1.3);F(-3.6,4.45,1.05,'#d9ac90','#a5522a','#7a2f35',null,1.3);F(-2.85,4.6,.95,'#cf9d80','#7a4a26','#2f5c70',null,1.3)
  letrero(k,w,bloque,'LA CASA',-3.0,4.33,.2,Z+.03,Z+.04,'#ece9e2',{sep:.05});letrero(k,w,bloque,'NEGRA',-3.0,4.07,.22,Z+.03,Z+.04,'#ece9e2',{sep:.05})
  letrero(k,w,bloque,'RELATOS',-.1,5.95,.62,Z+.01,Z+.02,'#d8dc9a',{sep:.06});k.panel(w,'solid','#c8323a',-1.2,1.7,5.82,6.05,Z+.03);letrero(k,w,bloque,'OBSCENOS',.35,5.86,.15,Z+.03,Z+.04,'#f0ece4',{sep:.25})
  for(let i=0;i<5;i++){F(-1.35+i*.62,4.25,1.25,'#d9ac90',['#a5672f','#7a3b22','#2b1e1a','#5d3322','#c89a63'][i],'#a34f5e','#caa07f',1.2);k.panel(w,'solid','#8f8a4f',-1.48+i*.62,-1.22+i*.62,4.2,4.62,Z+.012)}F(-.35,4.5,1.7,'#b58468','#1c1614','#1d1c22','#1d1c22');F(.6,4.5,1.7,'#d9ac90','#3a231b','#1d1c22','#1d1c22')
  letrero(k,w,palosMedios,'TEATRONACIONAL.CO',-.1,3.92,.13,Z+.01,Z+.02,'#f0ece4',{sep:.06})
  letrero(k,w,palosMedios,'CENTRO DE',3.12,6.35,.17,Z+.01,Z+.02,'#3a3b3d',{sep:.08});letrero(k,w,palosMedios,'FORMACION',3.12,6.1,.17,Z+.01,Z+.02,'#3a3b3d',{sep:.08});k.panel(w,'solid','#a5392c',2.45,3.8,4.75,6.0,Z+.01);k.panel(w,'solid','#2a211c',2.53,3.72,4.83,5.92,Z+.016);for(let i=0;i<4;i++)F(2.75+i*.24,4.95,.8,'#d9b06a','#1c1614','#cfa048','#cfa048');for(const y of [4.5,4.32,4.14])k.panel(w,'solid','#7d7f82',2.5,3.75,y,y+.07,Z+.01)
  letrero(k,w,bloque,'DOCE',-3.35,2.75,.25,Z+.02,Z+.03,'#a9c4c9',{sep:.05});letrero(k,w,bloque,'TUMBAS',-3.2,2.45,.27,Z+.02,Z+.03,'#a9c4c9',{sep:.03});F(-3.6,1.5,.95,'#d9ac90','#1c1614','#4a2320',null,1.3);F(-2.8,1.5,.9,'#d9ac90','#8a2c22','#8a2430',null,1.3);F(-3.2,2.85,.7,'#cf9d80','#2b1e1a','#2a2f3a',null,1.3)
  for(const t of [-3.2,-.1,3.1]){k.vara(w,negro,[t,7.2,s],[t,7.45,s+.35],.015);k.caja(w,'difusorVirrey','#5b5d5e',t-.12,t+.12,7.38,7.46,s+.28,s+.45)}
  for(const t of [-3.2,-1.2,1,3])k.fondo(w,'difusorVirrey','#f3e6c8',[[t-.1,3.575,.7],[t+.1,3.575,.7],[t+.1,3.575,.9],[t-.1,3.575,.9]])
 }
 // Nombre en letras de lámina roja, con el muñeco en medio.
 letrero(k,w,nacionales,'LA  CASA  DEL',-2.42,7.45,.68,.05,.17,'#c1462f',{sep:.09,pareja:true});letrero(k,w,nacionales,'TEATRO  NACIONAL',1.93,7.45,.68,.05,.17,'#c1462f',{sep:.075,pareja:true});muneco(k,w,-.6,7.42,.76,.05,.17,'#c1462f',piedra)
 if(fino)for(const t of [-8.5,-.4,7.6]){k.vara(w,hierro,[t,H,-.1],[t+.25,H+.75,.7],.022);k.caja(w,'difusorVirrey','#b9bcba',t+.1,t+.42,H+.68,H+.78,.55,.9)}
 yield
 // Descanso, gradas y jardinera de granito.
 k.techo(w,'paving','#8f908c',[[-1.6,1,-.3],[4.1,1,-.3],[4.1,1,1.2],[-1.6,1,1.2]])
 for(let i=0;i<5;i++)k.caja(w,m,i%2?'#85868a':'#909194',-1.6,4.1,-.8,1-i*.2,-.3,1.2+i*.36)
 k.caja(w,'solid',granito,4.1,4.35,-.8,1.05,0,2.7);k.caja(w,'solid',granito,-4.6,-1.6,-.8,.95,.1,1.7)
 if(fino){for(let i=0;i<14;i++)k.globo(w,-4.35+i*.2,.98,.5+.35*(i%3),.11,i%2?'#c9c2b4':'#aaa396','solid');for(let i=0;i<=1;i++)k.vara(w,'#6b7072',[-5.2+i*2.2,-.1,2.9],[-5.2+i*2.2,.75,2.9],.025);for(let i=0;i<9;i++){const t=-5.2+i*.275;k.vara(w,'#6b7072',[t,.05,2.7],[t,.7,3.1],.018)}}
 // Faroles negros y cintas de ladrillo del antejardín.
 const q=(t,z,e=.236)=>{const p=en(f,t,z);return [t,k.altura(p[0],p[1])+e-Y,z]}
 for(const t of [-2.4,9.8]){const b=q(t,4.6)[1];k.vara(w,'#24272a',[t,b-.3,4.6],[t,b+6.2,4.6],.07);k.vara(w,'#24272a',[t,b+5.7,4.6],[t+.2,b+6,3.5],.035);k.caja(w,'difusorVirrey','#c9ccca',t+.02,t+.38,b+5.95,b+6.03,3.2,3.7)}
 if(fino){
  const cinta=(a0,b0,a1,b1,c='#a5583f')=>{const L=Math.hypot(a1-a0,b1-b0),x=-(b1-b0)/L*.17,z=(a1-a0)/L*.17,N=Math.max(1,Math.round(L/3));for(let i=0;i<N;i++){const u=i/N,v=(i+1)/N,P=(e,l)=>q(a0+(a1-a0)*e+x*l,b0+(b1-b0)*e+z*l);k.techo(w,'pavers',c,[P(u,-1),P(v,-1),P(v,1),P(u,1)])}}
  cinta(-12.4,5.6,12.4,5.6);for(let i=0;i<4;i++){const a=-12.2+i*6.2;cinta(a,.4,a,5.5);cinta(a+.2,5.4,a+6,.4)}
 }
}
// Restaurante Inka: casa blanca con toldo rojo y seto.
function* dibujarInka(k,anillo){
 const {n}=k,fino=n===2,w={f:inka,y:k.cota(inka)},Y=w.y,A=inka.l/2,B='#dedbd4',r='#a32c2c',D=-3
 prisma(k,[en(inka,-A,D),en(inka,A,D),[468.6,5981.9],[464.7,5968.5]],Y-1,Y+6.3,'cement',B,'cement','#3c3e40',[0]);k.panel(w,'cement',B,-A,A,-1,6.3,D)
 k.caja(w,'solid','#2c2e30',-A-.1,A+.1,6.0,6.45,D-.2,D+.45);k.panel(w,'solid','#2a2523',-A+.3,A-.3,.1,2.9,D+.02)
 for(const [a,e] of [[-A+.5,-.4],[.6,A-.6]])ventana(k,w,a,e,3.95,5.6,D,{c:'#25282a',g:.09,col:2,sal:.06,v:'#5b666b'})
 // Toldo con faldón y nombre.
 const t0=-A+.1,t1=A-.6
 k.poli('solid',r,[k.P(w,t0,3.55,D+.05),k.P(w,t1,3.55,D+.05),k.P(w,t1,2.85,.1),k.P(w,t0,2.85,.1)],w.f.n[0]*.3,1,w.f.n[1]*.3);k.panel(w,'solid',r,t0,t1,2.3,2.85,.1)
 k.panel(w,'cement',B,-A,A,-1,.9,-.05);k.techo(w,'cement',B,[[-A,.9,-.35],[A,.9,-.35],[A,.9,-.05],[-A,.9,-.05]])
 if(!n)return
 for(const y of [.2,.5])k.panel(w,'solid','#b8322f',-A,A-1.6,y,y+.13,-.03)
 k.caja(w,'solid','#3f5230',-A+.1,A-.3,.9,1.65,-.75,-.12)
 if(fino){for(let i=0;i<26;i++)k.copa(w,-A+.4+i*.49,1.45+.12*(i%3),-.42,.36)
  letrero(k,w,romanas,'COCINA PERUANA',-.2,2.42,.33,.1,.12,'#e9d7c4',{sep:.1});for(const t of [t0+.1,0,t1-.1])k.vara(w,'#3a3d40',[t,-.3,.02],[t,2.85,.02],.03)}
 k.caja(w,'solid',r,-3.2,1.4,6.35,7.35,D-.05,D+.15)
 if(fino){letrero(k,w,romanas,'INKA',-1.9,6.6,.55,D+.15,D+.18,'#e6e3dc',{sep:.06});for(let i=0;i<5;i++)k.lamina(w,'solid','#e6e3dc',[[-.6+i*.36,6.85],[-.45+i*.36,6.68],[-.3+i*.36,6.85],[-.45+i*.36,7.02]],D+.16)}
}


// ------------------------------------------------------------------ Teatro El Parque, en el Parque Nacional
const ocre='#b98d47',cal='#e6e4dd'
function* dibujarParque(k){
 const {n}=k,fino=n===2,f=parqueF,w={f,y:k.cota(andenParque)},m='cement',P=(t,s)=>en(f,t,s),Y=w.y
 // Volumen de contorno libre en (t,s): muros, tapa y filete ocre en la corona.
 const cuerpo=(c,y0,y1,{tapa='#8d918f',filete=true}={})=>{
  const N=c.length;let g=0;c.forEach(([a,b],i)=>{const [d,e]=c[(i+1)%N];g+=a*e-d*b});const s=Math.sign(g)
  c.forEach((a,i)=>{const e=c[(i+1)%N],nt=(e[1]-a[1])*s,ns=-(e[0]-a[0])*s,L=Math.hypot(nt,ns);if(L<.01)return;k.costado(w,m,cal,a,e,y0,y1,nt,ns)
   if(filete&&n){const o=.12/L,u=[a[0]+nt*o,a[1]+ns*o],v=[e[0]+nt*o,e[1]+ns*o];k.costado(w,'solid',ocre,u,v,y1-.2,y1+.02,nt,ns);if(fino){k.techo(w,'solid',ocre,[[a[0],y1+.02,a[1]],[e[0],y1+.02,e[1]],[v[0],y1+.02,v[1]],[u[0],y1+.02,u[1]]]);k.fondo(w,'solid',ocre,[[a[0],y1-.2,a[1]],[e[0],y1-.2,e[1]],[v[0],y1-.2,v[1]],[u[0],y1-.2,u[1]]])}}})
  for(const t of k.T.ShapeUtils.triangulateShape(c.map(p=>new k.T.Vector2(...p)),[]))k.techo(w,m,tapa,t.map(i=>[c[i][0],y1,c[i][1]]))
 }
 const r=fino?6:n?3:1,cuarto=(ct,cs,R,a,b)=>arco(ct,cs,R,R,a,b,r)
 // Sala, caja del escenario y franja de camerinos del fondo.
 cuerpo([[-4.9,-6],[-4.7,-28.9],[5.7,-28.9],[5.4,-6]],-2,8.8);cuerpo([[-5.6,-28.9],[-5.5,-36],[6.7,-36],[6.6,-28.9]],-2,10.6);cuerpo([[-9.3,-36],[-9.3,-37.9],[10.3,-37.9],[10.3,-36]],-2,4.4)
 // Torres bajas del frente, con la esquina de adentro redondeada.
 cuerpo([[-6.2,0],[-6.2,-7],[-2.4,-7],...cuarto(-3.6,-1.2,1.2,0,90)],-1.5,6.2);cuerpo([[6.2,0],[6.2,-7],[2.5,-7],...cuarto(3.7,-1.2,1.2,180,90)],-1.5,6.2)
 // Centro retirado, ranura vertical y remate.
 k.panel(w,m,cal,-2.5,2.6,-1,8.8,-3);k.costado(w,m,cal,[-2.5,-6],[-2.5,-3],6,8.8,-1,0);k.costado(w,m,cal,[2.6,-6],[2.6,-3],6,8.8,1,0);k.techo(w,m,'#8d918f',[[-2.5,8.8,-6],[2.6,8.8,-6],[2.6,8.8,-3],[-2.5,8.8,-3]])
 k.caja(w,m,cal,-.5,.75,8.8,9.35,-3.8,-2.9);k.panel(w,'glass','#39454a',.03,.25,4.6,8.3,-2.98);if(n){k.caja(w,'solid',ocre,-2.5,-.5,8.6,8.82,-3,-2.88);k.caja(w,'solid',ocre,.75,2.6,8.6,8.82,-3,-2.88)}
 // Ala oriental de un piso.
 cuerpo([[6.2,-4],[6.4,-9],[20.4,-9],[20.3,-4]],-1.5,4.9)
 yield
 // Vestíbulo abierto: dintel ocre curvo, ventanas de esquina y puerta de hierro.
 const y0=3.75,y1=4.25,piso=.85,mar=[[-3.75,-3],[-3.75,1.0],...cuarto(-2.75,1,1,180,90).slice(1),...cuarto(3.2,1,1,90,0),[4.2,-3]]
 for(let i=0;i<mar.length-1;i++){const [a,e]=[mar[i],mar[i+1]],nt=a[1]-e[1],ns=e[0]-a[0];k.costado(w,'solid',ocre,a,e,y0,y1,nt,ns);k.techo(w,m,'#a8a59b',[[.2,y1,-3],[a[0],y1,a[1]],[e[0],y1,e[1]]]);k.fondo(w,m,'#d9d6cd',[[.2,y0,-3],[a[0],y0,a[1]],[e[0],y0,e[1]]])
  if(fino)k.costado(w,'solid','#8a6426',[a[0]+nt*.01,a[1]+ns*.01],[e[0]+nt*.01,e[1]+ns*.01],4.0,4.06,nt,ns)}
 if(!n){k.panel(w,'solid','#2a2523',-.85,.95,piso,3.2,-2.95);return}
 k.panel(w,m,'#dcd9d0',-2.5,2.6,piso,y0,-2.97);k.techo(w,'paving','#a99a86',[[-2.5,piso,-3],[2.6,piso,-3],[2.6,piso,0],[-2.5,piso,0]])
 k.techo(w,'pavers','#8d5341',[[-3.75,piso,0],[4.1,piso,0],[4.1,piso,.9],[-3.75,piso,.9]])
 for(let i=0;i<4;i++)k.caja(w,'ladrilloFoto','#8d5341',-3.75,4.1,-.8,piso-i*.212,0,.9+i*.34)
 k.caja(w,'solid','#2b2523',-.9,1.0,piso,3.15,-2.97,-2.85);if(fino){barrotes(k,w,-.82,.92,piso+.05,3.05,-2.83,12,'#5b4836',[.02,.35,.98]);k.panel(w,'difusorVirrey','#5a4a34',-.8,.9,2.55,3.0,-2.845);k.vara(w,'#8a7142',[.05,1.6,-2.8],[.05,2.4,-2.8],.02)}
 k.fondo(w,'difusorVirrey','#f3e6c8',[[-.1,3.74,-1.6],[.3,3.74,-1.6],[.3,3.74,-1.2],[-.1,3.74,-1.2]]);if(fino)for(const t of [-2,2.2])k.fondo(w,'difusorVirrey','#f3e6c8',[[t-.12,3.74,.2],[t+.12,3.74,.2],[t+.12,3.74,.44],[t-.12,3.74,.44]])
 // Ventanas de esquina con antepecho y dintel ocres.
 for(const [a,e,l] of [[-4.6,-2.45,-1],[2.55,5.3,1]]){
  k.panel(w,'glass','#38444a',a,e,2.45,3.4,.02);k.caja(w,'solid',ocre,a-.1,e+.1,2.28,2.45,0,.16);k.caja(w,'solid',ocre,a-.1,e+.1,3.4,3.55,0,.16)
  for(let i=0;i<=(fino?6:3);i++){const t=a+(e-a)*i/(fino?6:3);k.panel(w,'solid','#33302c',t-.03,t+.03,2.45,3.4,.04)}if(fino)k.panel(w,'solid','#33302c',a,e,2.9,2.95,.045)
 }
 // Carteles del teatro a los lados de la puerta: títere, sol y nombre.
 for(const c of [-1.72,1.85]){
  k.caja(w,'solid','#5b4836',c-.5,c+.5,1.35,3.05,-2.97,-2.88);k.panel(w,'solid','#d9a640',c-.45,c+.45,1.4,3.0,-2.875);k.panel(w,'solid','#e4d9b8',c-.45,c+.45,1.4,1.75,-2.87)
  if(!fino)continue
  k.lamina(w,'solid','#c2492f',arco(c-.08,2.3,.27,.2,0,360,10).slice(0,-1),-2.865);k.lamina(w,'solid','#2f6f8c',[[c+.02,1.95],[c+.35,2.05],[c+.25,2.45],[c+.08,2.3]],-2.86);k.lamina(w,'solid','#e9dccb',arco(c-.1,2.36,.1,.1,0,360,8).slice(0,-1),-2.855);k.lamina(w,'solid','#1f1f22',arco(c-.1,2.36,.035,.045,0,360,6).slice(0,-1),-2.85)
  letrero(k,w,bloque,'TEATRO',c,2.76,.15,-2.875,-2.86,'#7a2a20',{sep:.05});letrero(k,w,bloque,'EL PARQUE',c,1.52,.115,-2.87,-2.855,'#26282b',{sep:.04})
 }
 yield
 // Costado occidental: tres ventanas altas y puerta de postigos rojos con gradas; oriental: puertas grises.
 const lado=(t,s,dir)=>{const o=P(t,s);return {f:{o,d:dir<0?f.n.slice():f.n.map(v=>-v),n:f.d.map(v=>v*dir),l:10},y:Y}}
 const O=lado(-5.55,-32.5,-1),S=lado(-4.94,-17,-1),R=lado(5.74,-17,1),U=lado(6.65,-32.5,1)
 for(const q of [O,U]){for(let i=0;i<3;i++){k.panel(q,'glass','#4a5c66',-1.5+i*1.1,-.75+i*1.1,3.2,6.6,.03);if(fino)for(let j=1;j<4;j++)k.panel(q,'solid','#2a2d2f',-1.5+i*1.1,-.75+i*1.1,3.2+j*.85,3.24+j*.85,.04)}k.caja(q,'solid',ocre,-1.7,1.65,2.95,3.2,0,.18);k.caja(q,'solid',ocre,-1.7,1.65,6.6,6.8,0,.14)}
 for(const [q,l] of [[S,1],[R,-1]]){
  const c=-6.5*l;k.panel(q,'solid','#24282a',c-.55,c+.55,.55,2.85,.03);k.caja(q,'solid',ocre,c-.75,c+.75,2.85,3.02,0,.12);for(const u of [-1,1])k.caja(q,'solid','#a8432e',c+u*.85-.27,c+u*.85+.27,.55,2.85,0,.07)
  for(let i=0;i<3;i++)k.caja(q,'ladrilloFoto','#8d5341',c-.9,c+.9,-1.2,.55-i*.18,0,.35+i*.3)
  for(const u of [-1.5,3.5]){k.panel(q,'solid','#8d9294',u*l-.5,u*l+.5,.2,2.35,.03);k.caja(q,'solid',ocre,u*l-.65,u*l+.65,2.35,2.5,0,.1)}
 }
 // Ala oriental: cinta de ventanas entre filetes y calado de concreto.
 const E={f:{o:P(13.25,-4),d:f.d,n:f.n,l:14},y:Y}
 k.caja(E,'solid',ocre,-6.9,7,2.2,2.36,0,.14);k.caja(E,'solid',ocre,-6.9,7,3.3,3.46,0,.14)
 for(const [a,e] of [[-6.4,-4.4],[-2.6,-.9],[1,2.9],[3.1,4.6],[4.8,6.6]]){k.panel(E,'glass','#38444a',a,e,2.36,3.3,.02);if(fino)for(let i=0;i<=3;i++){const t=a+(e-a)*i/3;k.panel(E,'solid','#33302c',t-.03,t+.03,2.36,3.3,.035)}}
 k.panel(E,'solid','#9fa3a2',-3.7,-2.8,0,2.2,.03);k.panel(E,m,'#cfccc4',-.7,.8,.1,3.3,.03);if(fino)for(let i=0;i<4;i++)for(let j=0;j<8;j++)k.panel(E,'solid','#6b6d6c',-.6+i*.35,-.38+i*.35,.25+j*.38,.5+j*.38,.04)
 yield
 // Jardineras de ladrillo con agapantos, materas de barro y camino de piedra.
 const q=(t,s,e=.236)=>{const p=P(t,s);return [t,k.altura(p[0],p[1])+e-Y,s]},suelo=(t,s)=>q(t,s,.19)[1]
 const mata=(t,s,h)=>{const y=suelo(t,s)+.35;for(let i=0;i<5;i++){const a=i*1.257+t,x=Math.cos(a),z=Math.sin(a);k.poli('solid',i%2?'#5f7a3c':'#4b6632',[k.P(w,t-z*.05,y,s+x*.05),k.P(w,t+z*.05,y,s-x*.05),k.P(w,t+x*h*.8,y+h*.75,s+z*h*.8)],0,1,0)}if(fino&&Math.round(t*7)%3===0){k.vara(w,'#6f8a4a',[t,y,s],[t+.05,y+h*1.35,s],.012);k.globo(w,t+.05,y+h*1.4,s,.09,'#7f86c9','solid')}}
 for(const [a,e,s0,s1] of [[-6.2,-4.2,.3,1.5],[4.7,6.6,.3,1.5],[7.2,19.8,-3.6,-2.3]]){
  const y=suelo((a+e)/2,s1);k.caja(w,'ladrilloFoto','#8d5341',a,e,y-.6,y+.34,s1-.14,s1);k.caja(w,'ladrilloFoto','#8d5341',a,a+.14,y-.6,y+.34,s0,s1);k.caja(w,'ladrilloFoto','#8d5341',e-.14,e,y-.6,y+.34,s0,s1);k.techo(w,'solid','#4a3a2c',[[a,y+.24,s0],[e,y+.24,s0],[e,y+.24,s1],[a,y+.24,s1]])
  const N=Math.round((e-a)*(fino?2.6:1.2));for(let i=0;i<N;i++)mata(a+.3+i*(e-a-.6)/(N-1),s0+.35+.5*(i%2),.62+.1*(i%3))
 }
 for(const t of [-4.05,4.45]){k.caja(w,'ladrilloFoto','#8d5341',t-.42,t+.42,-.8,piso,.2,1.9);const N=fino?10:6,A=arco(0,0,.34,.34,0,360,N),B=arco(0,0,.22,.22,0,360,N);for(let i=0;i<N;i++){const nt=A[i][0]+A[i+1][0],ns=A[i][1]+A[i+1][1];k.poli('solid','#9b5a3c',[k.P(w,t+B[i][0],piso,1+B[i][1]),k.P(w,t+B[i+1][0],piso,1+B[i+1][1]),k.P(w,t+A[i+1][0],piso+.62,1+A[i+1][1]),k.P(w,t+A[i][0],piso+.62,1+A[i][1])],f.d[0]*nt+f.n[0]*ns,0,f.d[1]*nt+f.n[1]*ns)}k.copa(w,t,piso+1.35,1,.5)}
 // Camino de lajas: piedras irregulares que casan entre sí, a ras y con la pendiente; por debajo asoma la junta.
 for(let i=0;i<7;i++){const a=-6.2+i*3.75,e=a+3.75,s0=i<3?2.3:i<4?1.8:-2.2,s1=i<3?5.4:i<4?5.2:3.4;k.techo(w,m,fino?'#6b675e':'#8f8a7f',[q(a,s0,.225),q(e,s0,.225),q(e,s1,.225),q(a,s1,.225)])}
 if(fino)for(const [a,e,s0,s1] of [[-6.2,5.05,2.3,5.4],[5.05,8.8,1.8,5.2],[8.8,20.05,-2.2,3.4]]){
  const C=Math.round((e-a)/.85),R=Math.round((s1-s0)/.7),azar=(i,j,z)=>{const v=Math.sin(i*127.1+j*311.7+z*74.7+a)*43758.5453;return v-Math.floor(v)-.5}
  const v=(i,j)=>[a+(e-a)/C*(i+(i&&i<C?azar(i,j,1)*.55:0)),s0+(s1-s0)/R*(j+(j&&j<R?azar(i,j,2)*.55:0))]
  for(let i=0;i<C;i++)for(let j=0;j<R;j++){
   const p=[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)],ct=(p[0][0]+p[1][0]+p[2][0]+p[3][0])/4,cs=(p[0][1]+p[1][1]+p[2][1]+p[3][1])/4
   k.techo(w,m,['#8d887d','#969084','#857f75','#918a7c'][Math.floor((azar(i,j,3)+.5)*4)],p.map(([t,u])=>q(ct+(t-ct)*.955,cs+(u-cs)*.955,.24)))
  }
 }
}


// ------------------------------------------------------------------ Royal Center y el edificio de Davivienda
// Trazo de pincel: línea quebrada [t,y,grueso] con puntas redondeadas por el propio adelgazamiento.
function pincel(k,w,c,puntos,s){
 // De cerca, la curva pasa suave por los puntos calcados.
 if(k.n===2){
  const Q=puntos,R=[]
  for(let i=0;i<Q.length-1;i++){const [a,b,e,d]=[Q[Math.max(0,i-1)],Q[i],Q[i+1],Q[Math.min(Q.length-1,i+2)]];for(let j=0;j<4;j++){const u=j/4;R.push([0,1,2].map(m=>.5*(2*b[m]+(e[m]-a[m])*u+(2*a[m]-5*b[m]+4*e[m]-d[m])*u*u+(3*b[m]-a[m]-3*e[m]+d[m])*u*u*u)))}}
  puntos=[...R,Q[Q.length-1]]
 }
 const P=puntos.map(([t,y,g],i)=>{const a=puntos[Math.max(0,i-1)],e=puntos[Math.min(puntos.length-1,i+1)],L=Math.hypot(e[0]-a[0],e[1]-a[1])||1,x=-(e[1]-a[1])/L*g/2,z=(e[0]-a[0])/L*g/2;return [[t+x,y+z],[t-x,y-z]]})
 for(let i=0;i<P.length-1;i++)k.cara(w,'solid',c,[P[i][0],P[i][1],P[i+1][1],P[i+1][0]],s)
}
// «Royal» manuscrito y degradados de la fachada, calcados sobre la foto en una hoja de 1066 × 556.
const hojaRoyal=([u,v,g])=>[3.3+(u-45)*.0189,14.2-(v-118)*.0187,(g??0)*.0187]
const royalTrazos=[
 [[205,298,5],[150,303,8],[95,307,9],[58,302,9],[45,290,9],[58,272,8],[100,249,9],[150,230,10],[220,208,11],[285,192,12],[330,187,13],[352,195,14],[346,218,14],[318,243,13],[275,265,12],[235,282,10],[205,294,8],[225,308,10],[255,316,11],[292,313,5]],
 [[256,222,6],[236,248,12],[208,284,13],[178,322,13],[155,352,12],[143,370,5]],
 [[346,238,8],[326,247,12],[312,272,13],[309,295,13],[322,304,12],[341,289,12],[353,262,12],[350,243,10],[364,234,6],[378,222,6]],
 [[378,220,6],[368,246,12],[368,265,12],[382,266,11],[402,246,11],[416,220,8]],[[416,220,8],[404,258,13],[388,302,13],[368,336,13],[344,350,11],[322,346,9],[326,330,8],[356,308,7],[398,285,6],[425,268,4]],
 [[474,206,8],[450,215,12],[430,240,13],[424,262,13],[436,272,12],[458,256,12],[474,230,11],[482,208,8]],[[482,208,8],[474,232,12],[478,247,10],[498,238,7],[512,220,5]],
 [[541,118,5],[533,150,12],[518,192,13],[509,226,13],[516,246,13],[538,236,11],[560,208,9],[581,175,4]]
]
const degradados=[[383,517,80,115],[655,798,155,193],[230,370,345,381],[513,663,403,441],[80,222,453,491],[967,1040,353,391],[820,983,468,510],[20,135,50,76]]
// Letra de Davivienda: trazo redondo, A y V sin travesaño, E de medio aro.
const dv=.13,davi={
 D:[1.02,[[.075,.07,.075,.93,dv],[.075,.935,.4,.935,dv],[.075,.065,.4,.065,dv]],[],[[.4,.5,.53,.435,-90,90,dv]]],
 A:[1.0,[[.06,0,.40,.86,dv],[.94,0,.60,.86,dv]],[],[[.5,.80,.13,.13,20,160,dv]]],
 V:[1.0,[[.06,1,.40,.14,dv],[.94,1,.60,.14,dv]],[],[[.5,.20,.13,.13,200,340,dv]]],
 I:[.16,[[.08,0,.08,1,dv]],[]],
 E:[.86,[[.12,.5,.74,.5,.11],[.45,.935,.84,.935,dv],[.45,.065,.84,.065,dv]],[],[[.45,.5,.38,.435,90,270,dv]]],
 N:[.98,[[.075,0,.075,1,dv],[.905,0,.905,1,dv],[.10,.96,.88,.04,dv]],[]]
}
export const royal=royalF
function* dibujarRoyal(k,anillo){
 const {n}=k,fino=n===2,f=royalF,w={f,y:k.cota(frente([208.5,2848.5],[223.4,2895]))},Y=w.y,A=f.l/2,M=-4,m='cement',azul='#1f4598',azulO='#183672',blanco='#dfe1e2'
 const m1=en(f,M),m2=[272.6,2872.4]
 // Dos cuerpos del mismo predio: el banco en la esquina de la Calle 67 y el teatro al sur.
 prisma(k,[en(f,-A),[271.2,2852],[274.6,2866.2],m2,m1],Y-1,Y+21.4,m,'#bdbab3',m,'#7f7f7c',[4]);prisma(k,[m1,m2,[275.4,2881],[276,2890.8],[228.7,2897.1],en(f,A)],Y-1,Y+19.5,m,'#a7a6a2',m,'#6f7174',[5])
 // Teatro: pantalla de paneles blancos, cinta de vidrio, coronación y torre azules.
 const P=1.2
 k.panel(w,'solid',blanco,M,21.7,5.6,17.1,0);k.panel(w,'glass','#39434c',M,21.7,17.1,18.9,-.15);k.panel(w,'solid',azul,M,21.7,18.9,23.2,0);k.techo(w,m,'#6f7174',[[M,23.2,-9],[21.7,23.2,-9],[21.7,23.2,0],[M,23.2,0]])
 k.costado(w,'solid',azulO,[M,-9],[M,0],19,23.2,-1,0);k.costado(w,'solid',azulO,[M,-9],[21.7,-9],19,23.2,0,-1)
 k.caja(w,'solid',azul,21.7,A,-.6,24.7,-9,.25,m)
 for(const [a,e] of [[1.4,4.2],[8.7,11.4],[15.6,18.3]])k.panel(w,'solid','#141a26',a,e,21.0,22.1,.02)
 k.panel(w,'solid',azulO,M,21.7,P,5.6,-.35);for(const [a,e] of [[5.4,9.2],[9.7,13.6],[14.1,18]])k.panel(w,'glass','#151a20',a,e,P+.1,3.6,-.3)
 // Marquesina, terraza y gradas de ladrillo.
 k.caja(w,'solid',azul,M,22.4,4.85,5.6,-.35,2.3);k.techo(w,'pavers','#9c5743',[[M,P,-.35],[19.6,P,-.35],[19.6,P,2.7],[M,P,2.7]])
 for(let i=0;i<(n?5:1);i++)k.caja(w,'ladrilloFoto',i%2?'#8f4f3d':'#9c5743',M,19.6,-.8,P-i*.24,2.6,2.7+(n?i:3)*.34)
 k.caja(w,m,'#a3a29d',19.6,A,-.8,.75,.25,3.9)
 // Banco: primer piso de vidrio, banda blanca y celosía metálica.
 k.panel(w,m,'#a7a49c',-A,M,-.8,1.45,0);k.panel(w,'glass','#2f383d',-A,M,1.45,7.3,-.12);k.panel(w,m,'#c4c1ba',-A,M,7.3,9.2,.35);k.fondo(w,m,'#9d9a93',[[-A,7.3,-.12],[M,7.3,-.12],[M,7.3,.35],[-A,7.3,.35]])
 k.panel(w,'solid',n?'#4c5154':'#85898b',-A+3.4,M,9.2,17.6,0);k.panel(w,m,'#c4c1ba',-A,-A+3.4,9.2,17.6,.35);k.panel(w,m,'#c4c1ba',-A,M,17.6,19.3,.35);k.panel(w,'glass','#39434c',-A,M,19.3,20.6,.05);k.panel(w,m,'#b5b2ab',-A,M,20.6,21.4,.2)
 k.caja(w,'solid','#d3d5d4',-A+.8,-14.2,4.15,5.25,-.1,.22)
 if(!n){k.panel(w,'solid','#23407f',4,14.6,9.7,13,.05);k.panel(w,'solid','#c02a2e',-21.4,-15.6,4.4,5,.24);return}
 yield
 // Celosía de lamas horizontales por paños.
 for(let i=0;i<(fino?34:12);i++){const h=8.4/(fino?34:12),y=9.2+i*h;k.poli('solid',i%5?'#a9adae':'#989c9e',[k.P(w,-A+3.4,y,.03),k.P(w,M,y,.03),k.P(w,M,y+h*.62,.2),k.P(w,-A+3.4,y+h*.62,.2)],f.n[0],.4,f.n[1])}
 for(let i=0;i<=4;i++){const t=-A+3.4+i*(M+A-3.4)/4;k.panel(w,'solid','#5a5f61',t-.05,t+.05,9.2,17.6,.21)}
 for(let i=0;i<=8;i++){const t=-A+.15+i*(M+A-.3)/8;for(const q of [-.18,.18])k.panel(w,'solid','#a9aca9',t+q-.045,t+q+.045,1.2,7.3,-.02);k.panel(w,'solid','#d0d1ce',t-.12,t+.12,19.3,20.6,.12);k.panel(w,'solid','#d0d1ce',t+1.1,t+1.34,19.3,20.6,.12)}
 k.panel(w,'solid','#2b3033',-14.2,M,4.1,5.3,-.1)
 // Casita y nombre del banco.
 {
  const t=-22.55,s=.24;k.lamina(w,'solid','#d9682c',arco(t,4.72,.4,.23,0,360,fino?14:8).slice(0,-1),s);k.lamina(w,'solid','#c02a2e',[[t-.48,4.78],[t+.48,4.78],[t+.3,5.08],[t-.3,5.08]],s+.01);if(fino){k.lamina(w,'solid','#c02a2e',arco(t,5.05,.3,.1,0,180,6),s+.01);k.lamina(w,'solid','#f0c23c',[[t-.08,4.48],[t+.08,4.48],[t+.08,4.72],[t-.08,4.72]],s+.012);for(const l of [-1,1])k.lamina(w,'solid','#5b2b6e',arco(t+l*.26,4.6,.08,.09,0,360,6).slice(0,-1),s+.012)}
  letrero(k,w,davi,'DAVIVIENDA',-18.55,4.42,.56,s-.02,s+.05,'#bf2a2e',{sep:.09,pareja:true})
 }
 // Terraza del banco con gradas de tableta roja.
 k.techo(w,'pavers','#a5604b',[[-A,.62,0],[M,.62,0],[M,.62,2.9],[-A,.62,2.9]]);for(let i=0;i<3;i++)k.caja(w,'ladrilloFoto','#a34c37',-A,M,-.8,.62-i*.2,2.8,2.9+i*.36)
 yield
 // Paneles blancos: juntas, degradados de rosa a azul y nombre.
 if(fino){for(let i=1;i<11;i++){const t=M+i*25.7/11;k.panel(w,'solid','#c3c6c8',t-.015,t+.015,5.6,17.1,.012)}for(let y=6.2;y<17;y+=.72)k.panel(w,'solid','#cdd0d1',M,21.7,y,y+.018,.012)}
 for(const [a,e,b,c] of degradados){const [t0,y1]=hojaRoyal([a,b]),[t1,y0]=hojaRoyal([e,c]),N=fino?6:2;for(let i=0;i<N;i++){const u=i/(N-1),mez=(p,q)=>Math.round(p+(q-p)*u).toString(16).padStart(2,'0');k.panel(w,'solid','#'+mez(214,56)+mez(74,104)+mez(116,184),t0+(t1-t0)*i/N,t0+(t1-t0)*(i+1)/N,y0,y1,.025)}}
 for(const z of royalTrazos)pincel(k,w,'#1c3768',z.map(hojaRoyal),.06)
 letrero(k,w,bloque,'CENTER',12.65,9.62,.62,.03,.06,'#1c3768',{sep:.1,inclina:.22})
 // Aletas de la cinta, reflectores y tirantes de la marquesina, avisos de localidad y puertas de servicio.
 for(let i=0;i<=(fino?22:8);i++){const t=M+.2+i*25.3/(fino?22:8);k.caja(w,'solid',azul,t-.06,t+.06,16.95,19,-.15,.16)}
 for(let i=0;i<6;i++){const t=-2+i*4.4;k.caja(w,'difusorVirrey','#3b3f44',t-.32,t+.32,5.75,6.02,1.0,1.4);if(fino){k.vara(w,'#4b4f54',[t,5.6,1.2],[t,5.8,1.2],.03);k.vara(w,'#7f8588',[t+1.3,5.6,2.0],[t+1.9,8.2,.02],.015);k.fondo(w,'difusorVirrey','#dfe6f4',[[t-.14,4.84,.9],[t+.14,4.84,.9],[t+.14,4.84,1.15],[t-.14,4.84,1.15]])}}
 if(fino)for(const [t,q] of [[7.3,'PALCO'],[11.65,'PLATINO'],[16.05,'GENERAL']]){k.panel(w,'solid','#17191c',t-.62,t+.62,3.95,4.25,-.32);letrero(k,w,palosMedios,q,t,4.03,.14,-.32,-.31,'#d9c27a',{sep:.08})}
 k.panel(w,'difusorVirrey','#4a5a86',5.4,18,3.6,3.72,-.33)
 for(const [a,e] of [[19.9,21],[21.25,22.25]])k.panel(w,'solid','#111419',a,e,.8,3.55,a<21.7&&e<21.7?-.3:.28);k.panel(w,'solid','#111419',22.7,23.7,.8,3.1,.28)
 // Barandas doradas de filas, sobre la terraza y bajando la rampa.
 const oro='#a98a45',tramo=(a,e,y0,s,N)=>{for(const y of [y0+.12,y0+1.02,y0+1.12])k.panel(w,'solid',oro,a,e,y-.025,y+.025,s);for(let i=0;i<=N;i++){const t=a+(e-a)*i/N;k.panel(w,'solid',oro,t-(i%8?.014:.03),t+(i%8?.014:.03),y0,y0+1.12,s+.004)}}
 tramo(M+.1,19.5,P,2.62,fino?130:26);if(fino)tramo(M+.1,19.5,P,1.1,90);tramo(19.7,A-.1,.75,3.85,fino?32:8)
}

// ------------------------------------------------------------------ Casa E Borrero (antes Casa Ensamble)
function* dibujarCasaE(k,anillo){
 const {n}=k,fino=n===2,f=casaEF,w={f,y:k.cota(cercaE)},Y=w.y,A=f.l/2,m='cement',marmol='#3b4a42',losa='#8e8a82',L='ladrilloFoto'
 const q=(t,s)=>en(f,t,s),fondoS=[23.6,5601.7],fondoN=[17.4,5578.7]
 // Primer piso hundido bajo la losa; segundo de mármol verde; tercero de vidrio con cubierta volada.
 prisma(k,[q(-12.6,-1.2),q(9.2,-1.2),[25.6,5572.8],[17.8,5579],[22.6,5586.2],[16.9,5589.6],[23.6,5601.9]],Y-1,Y+6.5,m,'#8a857b',m,'#6f6d68',[0])
 k.panel(w,'solid','#2a2624',-12.6,9.2,-.6,3,-1.2)
 k.caja(w,'solid','#4a3c35',-12.6,9.2,2.95,3.45,-1.2,.35);k.panel(w,m,marmol,-12.6,9.2,3.45,6.45,-.6);for(const l of [-1,1])k.costado(w,m,marmol,[l<0?-12.6:9.2,-1.2],[l<0?-12.6:9.2,-.6],3.45,6.45,l,0)
 k.caja(w,m,losa,-12.9,9.5,6.45,7.05,-1.2,.45)
 k.caja(w,'glass','#34424a',-7.6,6.0,7.05,8.95,-9.5,-1.2,m);k.caja(w,'solid','#33373a',-8.5,6.7,8.95,9.2,-10,-.2)
 const V=[[-6.05,-.5,'#1f62b0'],[-.35,5.9,'#6f8fa6']],C=[[-10.9,-6.2],[1.35,4.6]]
 for(const [a,e,c] of V)k.panel(w,'solid',c,a,e,7.25,8.82,-1.05)
 k.panel(w,'solid','#a8a3b4',-10.8,-6.3,4.05,6.2,-.45);k.panel(w,'solid','#c9d6da',1.45,4.5,4.0,6.2,-.45);k.panel(w,'glass','#232b2e',-3.85,-.65,3.6,6.4,-.55)
 k.caja(w,L,'#96553f',-12.4,-11.5,6.9,9.0,-3.2,-2.4);k.caja(w,m,'#6b4637',-12.5,-11.4,9,9.12,-3.3,-2.3)
 if(!n)return
 yield
 // Vetas del mármol, puerta de rejilla dorada y marcos de bombillos.
 if(fino)for(let i=0;i<34;i++){const t=-12.3+((i*4.37)%21),y=3.6+((i*1.93)%2.5);if(t>-11&&t<-6.1||t>-4&&t<-.6||t>1.2&&t<4.7)continue;k.cara(w,m,i%2?'#5d6f64':'#2b3732',[[t,y],[t+.14,y+.05],[t+.6,y+.55],[t+.4,y+.5]],-.59)}
 for(const [a,e] of [[-3.85,-2.75],[-1.75,-.65]]){k.panel(w,'solid','#6b6047',a,e,3.6,5.6,-.53);if(fino)for(let i=0;i<4;i++)for(let j=0;j<7;j++)k.panel(w,'solid','#1f2526',a+.06+i*.27,a+.27+i*.27,3.7+j*.27,3.89+j*.27,-.52)}
 for(const t of [-3.87,-2.75,-1.75,-.65])k.panel(w,'solid','#8f8a7c',t-.04,t+.04,3.6,6.4,-.5);k.panel(w,'solid','#8f8a7c',-3.85,-.65,5.58,5.68,-.5);k.panel(w,'difusorVirrey','#7a6748',-2.7,-1.8,5.7,6.3,-.52);if(fino){k.panel(w,'solid','#dcd9cf',-2.6,-1.9,5.42,5.58,-.48);letrero(k,w,palosMedios,'41-69',-2.25,5.45,.1,-.48,-.47,'#222526',{sep:.08})}
 for(const [a,e] of C){const y0=3.9,y1=6.35;k.panel(w,'solid','#17181a',a,e,y0,y1,-.5);const N=fino?Math.round((e-a)/.24):0;for(let i=0;i<=N;i++)for(const y of [y0+.06,y1-.06]){const t=a+.06+(e-a-.12)*i/(N||1);k.panel(w,'difusorVirrey','#e8dfc4',t-.035,t+.035,y-.035,y+.035,-.43)}for(let i=1;i<(fino?10:0);i++)for(const t of [a+.06,e-.06]){const y=y0+.06+(y1-y0-.12)*i/10;k.panel(w,'difusorVirrey','#e8dfc4',t-.035,t+.035,y-.035,y+.035,-.43)}}
 yield
 if(fino){
  const s=-1.03,F=(t,y,h,z,...c)=>figura(k,w,t,y,h,z,...c)
  letrero(k,w,romanas,'EL PRINCIPIO DE',-4.35,8.35,.18,s,s+.01,'#ece4d0',{sep:.06});letrero(k,w,romanas,'ARQUIMEDES',-3.25,7.72,.52,s,s+.02,'#d9a35a',{sep:.06});k.lamina(w,'solid','#d9a35a',[[-2.95,8.28],[-2.83,8.28],[-2.72,8.4],[-2.84,8.4]],s+.02);for(let i=0;i<2;i++)k.panel(w,'solid','#c9d6ea',-3.9+i*.3,-1.9-i*.2,7.5-i*.12,7.55-i*.12,s)
  F(.35,7.28,1.25,s,'#d9ac90','#d9ac90','#c9c6bb',null,1.7);F(1.25,7.4,1.4,s-.002,'#cf9d80','#241a18','#23262b',null,1.5);F(2.05,7.35,1.35,s,'#d9ac90','#5d3322','#4a78a8',null,1.6);F(2.95,7.28,1.3,s,'#d9ac90','#b5a48f','#cfccc4',null,1.7);k.panel(w,'solid','#1f62b0',3.6,5.9,7.25,8.82,s+.012);letrero(k,w,bloque,'DESDE EL 6 DE FEBRERO',4.7,8.15,.15,s+.012,s+.022,'#eef0f2',{sep:.03})
  k.lamina(w,'solid','#d4442f',arco(5.55,8.55,.19,.19,0,360,10).slice(0,-1),s+.02)
  // Carteles del segundo piso.
  const z=-.44;k.panel(w,'solid','#c23b44',-10.65,-9.1,5.4,6.05,z);letrero(k,w,bloque,'BUSCO AL HOMBRE',-9.88,5.78,.13,z,z+.01,'#ece9e4',{sep:.02});letrero(k,w,bloque,'DE MI VIDA',-9.88,5.55,.13,z,z+.01,'#ece9e4',{sep:.02});for(const [i,c] of ['#2f3b57','#4a5f86','#8a2c3a'].entries())F(-8.7+i*.85,4.75,1.3,z,'#d9ac90',i===1?'#8a2c22':'#2b1e1a',c,null,1.5);k.panel(w,'solid','#a8794a',-10.1,-6.45,4.35,4.85,z+.02);for(let i=1;i<4;i++)k.panel(w,'solid','#7d5732',-10.1,-6.45,4.35+i*.125,4.36+i*.125,z+.025);k.panel(w,'solid','#c23b6a',-10.7,-6.4,4.1,4.22,z)
  for(let i=0;i<7;i++)F(2.0+i*.32,4.75+.08*(i%2),.95,z,'#d9ac90','#2b1e1a',['#2f6fd0','#c23b44','#e0a93a','#5a9b4a','#8a4fb0','#e2703a','#2f3b57'][i],['#1d1f22','#e0a93a','#2f3b57'][i%3],1.1);k.panel(w,'solid','#5d6b72',1.9,4.1,4.3,4.38,z)
 }
 // Baranda del balcón, lonas naranjas y toldo.
 for(const y of [3.95,4.45])k.vara(w,'#24282a',[-12.5,y,.25],[9.1,y,.25],.03);for(let i=0;i<=(fino?12:5);i++){const t=-12.5+i*21.6/(fino?12:5);k.vara(w,'#24282a',[t,3.45,.25],[t,4.45,.25],.025)}
 k.cara(w,'solid','#c9562a',[[-12.2,3.5],[-7.4,3.5],[-8.3,4.05],[-12.2,4.1]],.3);k.cara(w,'solid','#c9562a',[[0,3.5],[4.2,3.5],[4.2,4.0],[1.2,4.05]],.3);k.cara(w,'solid','#c9562a',[[4.2,3.5],[7.8,3.5],[6.6,3.95],[4.2,4.0]],.3)
 k.poli('solid','#54473f',[k.P(w,-12,3.2,.35),k.P(w,1.2,3.2,.35),k.P(w,1.2,2.8,1.7),k.P(w,-12,2.8,1.7)],f.n[0]*.3,1,f.n[1]*.3)
 // Entrada del garaje en ladrillo, puertas y columnas verdes.
 k.panel(w,'solid','#8d8377',-12.3,-10.8,0,2.9,-1.17);k.panel(w,L,'#8a4f3a',-10.7,-6.2,-.4,2.95,-1.18);k.panel(w,'solid','#6b3f2a',-7.6,-6.5,.05,2.5,-1.15);k.lamina(w,'solid','#241d1a',arco(-7.05,1.75,.2,.2,0,360,10).slice(0,-1),-1.14)
 for(const [a,e] of [[-5.6,-2.4],[-2.1,.8],[1.4,4.2],[4.6,8.6]]){k.panel(w,'glass','#2f3a3d',a,e,.6,2.8,-1.16);if(fino)for(let i=0;i<=3;i++){const t=a+(e-a)*i/3;k.panel(w,'solid','#1a1d1e',t-.03,t+.03,.6,2.8,-1.14)}}k.panel(w,'difusorVirrey','#66543a',-5.6,.8,2.5,2.8,-1.13)
 for(const t of [-5.9,1.1,4.4])k.caja(w,'solid','#2f4f42',t-.16,t+.16,-.6,2.95,-.35,-.03)
 yield
 // Muro bajo de laja con jardinera, reja y portón; prado con arquitos hacia la calle.
 const c={f:cercaE,y:Y},T0=-5.0,T1=cercaE.l/2,su=(t,s)=>{const p=en(cercaE,t,s);return k.altura(p[0],p[1])+.19-Y}
 k.caja(c,'paving','#b7a88b',T0,T1,-.8,.75,-.3,0);k.caja(c,m,'#cdbf9f',T0-.05,T1,.75,.83,-.36,.06)
 for(const [t,h] of [[T0-.15,1.35],[-13.6,1.35],[-6.2,.0]])if(h)k.caja(c,'paving','#b7a88b',t-.25,t+.25,-.8,h,-.35,.05)
 if(fino){
  for(let i=1;i<5;i++)k.panel(c,'solid','#93866c',T0,T1,-.1+i*.17,-.085+i*.17,.005)
  barrotes(k,c,-13.3,-5.45,.1,1.25,-.15,30,'#1d2022',[.04,.5,.97]);for(let i=0;i<6;i++)k.panel(c,'solid','#17191a',-12.7+i*1.4,-12.45+i*1.4,.45,1.05,-.13)
  for(let i=0;i<30;i++){const a=T0+.4+i*(T1-T0-.8)/29,h=.35+.2*(i%3),r=.42;for(let j=0;j<5;j++){const g=j*1.257+i,x=Math.cos(g),z=Math.sin(g);k.poli('solid',['#4f6f3a','#5f7f42','#3f5a30'][(i+j)%3],[k.P(c,a-z*.05,.75,-.7+x*.05),k.P(c,a+z*.05,.75,-.7-x*.05),k.P(c,a+x*r,.75+h*1.7,-.7+z*r)],0,1,0)}}
  // Yuca de hojas en espada frente a la puerta.
  for(let i=0;i<34;i++){const g=i*2.4,e=.25+.9*((i*7)%10)/10,x=Math.cos(g)*Math.cos(e),z=Math.sin(g)*Math.cos(e),t=-1.6,h=1.7;k.poli('solid',i%2?'#71804a':'#56683a',[k.P(c,t-z*.05,1.25,-1.1+x*.05),k.P(c,t+z*.05,1.25,-1.1-x*.05),k.P(c,t+x*h,1.25+Math.sin(e)*h,-1.1+z*h)],0,1,.2)}
  for(const [t,h] of [[6.5,1],[9.5,1.1],[3.6,.7]])k.copa(c,t,1.0+h*.4,-1,h)
  for(let i=0;i<24;i++){const a=T0+.3+i*.78,A2=arco(a+.39,0,.39,.38,0,180,6);for(let j=0;j<6;j++)k.vara(c,'#1f2426',[A2[j][0],su(a,1.5)+A2[j][1],1.5],[A2[j+1][0],su(a,1.5)+A2[j+1][1],1.5],.012)}
 }
 for(let i=0;i<4;i++){const a=T0+i*(T1-T0)/4,e=T0+(i+1)*(T1-T0)/4;k.techo(c,'grass','#7f9a5a',[[a,su(a,.05)+.05,.05],[e,su(e,.05)+.05,.05],[e,su(e,1.5)+.05,1.5],[a,su(a,1.5)+.05,1.5]])}
 // Aviso redondo de Casa E, sobre el muro del vecino.
 {
  const b={f:frente(q(-13.3,-.5),q(-13.3,2.4)),y:Y};b.f={...b.f,n:f.d.slice()}
  k.caja(b,'solid','#a9a9a6',-1.35,1.35,3.2,6.3,-.12,.05);k.lamina(b,'solid','#c23a30',arco(0,4.95,1.0,1.05,0,360,fino?22:10).slice(0,-1),.07)
  if(fino){letrero(k,b,romanas,'CASA E',0,4.95,.36,.07,.09,'#ecebe8',{sep:.02});letrero(k,b,romanas,'BORRERO',0,4.5,.27,.07,.09,'#ecebe8',{sep:.02});k.panel(b,'solid','#6b6c6c',-.6,.6,3.55,3.62,.06)}
 }
}

export function* dibujar(b,t,n,datos,altura,T){
 if(!predios[t.id])return
 suelo=altura
 const k=taller(b,altura,T,n),anillo=new Map(datos[1].map(p=>[p[0],p[3]]))
 if(t.id==='2_10'){
  if(anillo.has(2007614826))yield* dibujarNacional(k,{a:[503.65,2406.95],b:[499.3,2445.9],c:[509.95,2446.1],d:[514.15,2407.6]})
  if(anillo.has(97890019))yield* dibujarCasaOriente(k)
  if(anillo.has(61110407))yield* dibujarCasasOccidente(k)
 }
 if(t.id==='2_14'){
  if(anillo.has(2219165203))yield* dibujarLibre(k)
  const p=anillo.get(2219165204);if(p)yield* dibujarMurales(k,p)
 }
 if(t.id==='1_11'){
  if(anillo.has(895809099))yield* dibujarAstor(k)
  if(anillo.has(192756162))yield* dibujarNaranja(k)
  if(anillo.has(388322560))yield* dibujarPepe(k)
 }
 if(t.id==='2_24'){
  if(anillo.has(2219206155))yield* dibujarCasaTeatro(k)
  if(anillo.has(2219206156))yield* dibujarInka(k)
 }
 if(t.id==='6_23'&&anillo.has(2220340739))yield* dibujarParque(k)
 if(t.id==='1_12'&&anillo.has(2218821174))yield* dibujarRoyal(k)
 if(t.id==='0_22'&&anillo.has(2218534442))yield* dibujarCasaE(k)
}
// Para la prueba: letrero, color de la letra, color de la placa, frente y ancho real en metros.
export const letrerosTeatros=[
 ['TEATRO NACIONAL',rojoNal,'#1d1f22',nacional,[6.2,8]],
 ['Cartelera del Teatro Libre','#17191b','#c0d3d3',marquesina,[4,6]],
 ['ASTOR PLAZA','#b5533f','#c9c3b7',astor,[14,17]],
 ['LA CASA DEL TEATRO NACIONAL','#c1462f','#cdb9a8',casaF,[7.2,9.2]],
 ['Royal Center','#1c3768','#dfe1e2',royalF,[9.5,12.5]],['DAVIVIENDA','#bf2a2e','#d3d5d4',royalF,[5,7.6]]
]
// Lo que sale del lote a propósito: [frente, t0, t1, s0, s1, altura mínima].
export const salientes=[
 [nacional,-5.4,5.4,0,2.7],[astor,-12.1,12.1,-1,6],[pepe,-5.1,5.1,-1,1.7],[naranja,-5,5,-12,.2],[royalF,-24.8,24.8,0,4.5],[casaEF,-14.2,14.2,-1,5.2],[inka,-7.2,7.2,-4,.4],[casaF,-12.7,12.7,-1,6],[parqueF,-7,20.4,-40,6],[cercaJardin,-4,4.2,-4.6,.3],[hastial,-4.6,4.7,0,1.2],
 // Marquesina y tambor vuelan sobre la plazoleta; debajo, la columna, el tablero pintado y los carteles.
 [marquesina,-15,14,-14,1,3.1],[marquesina,-13,-6,-27,1],[muroLibre,-20,8.5,0,14],[marquesina,-22,14,-9,9]
]
// Terrazas a las que se sube: punto arriba, alto mínimo sobre el terreno y punto del andén, donde no hay realce.
export const subidas=[['Astor Plaza',en(astorF,-1,0),.8,en(astorF,-1,6)],['Royal Center',en(royalF,8,1.2),.7,en(royalF,8,5.5)],['La Casa del Teatro Nacional',en(casaF,1,.8),.6,en(casaF,1,4)],['Teatro El Parque',en(parqueF,0,.4),.4,en(parqueF,0,3.4)]]
// Herramientas que reutiliza teatrosCiudad.js.
export {taller,frente,en,arco,rect,romanas,palo,bloque,palosMedios,letrero,prisma,ventana,barrotes,cotaDe,pisoEn}
