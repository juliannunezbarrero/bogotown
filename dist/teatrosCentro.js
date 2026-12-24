// Teatros del centro: Faenza (con el Teatro de Bogotá y el edificio de ladrillo de su cuadra), San Jorge,
// México y Jorge Eliécer Gaitán.
// Cada fachada se mide contra foto de calle y sustituye su predio.
// En las fachadas t corre de izquierda a derecha vista desde la calle, y es la altura sobre el andén y s sale hacia la calle.
const predios={
 '7_30':[2220607017,2220607018,2220606979],
 '7_31':[2220611105,2220611132],
 '4_34':[2219869792]
}
export const celdasTeatros=Object.keys(predios)
export const prediosTeatros=Object.values(predios).flat()
export const sustituye=(id,sector)=>predios[sector]?.includes(id)??false

const frente=(a,z)=>{const l=Math.hypot(z[0]-a[0],z[1]-a[1]),d=[(z[0]-a[0])/l,(z[1]-a[1])/l];return {o:[(a[0]+z[0])/2,(a[1]+z[1])/2],d,n:[-d[1],d[0]],l}}
const en=(f,t,s=0)=>[f.o[0]+f.d[0]*t+f.n[0]*s,f.o[1]+f.d[1]*t+f.n[1]*s]
// El plano del muro queda 35 cm adentro del lote: zócalo y cornisas no pasan de la línea del predio.
export const faenza=frente([1862.75,7713.25],[1888.45,7714.75])
// El lote se abre hacia atrás: la galería oriental sigue su lindero, no la perpendicular del frente.
const galeria=frente([1888.2,7709],[1889.05,7663.6])
export const bogota=frente([1844.2,7712.3],[1862.5,7713.35])
export const esquina=frente([1828.4,7715.15],[1843.7,7716.45])

export const sanJorge=frente([953.1,8526.25],[956.2,8498.55])
const sanJorgeNorte=frente([956.25,8498.5],[914.6,8493.35])

export const mexico=frente([1845.15,7733.25],[1818.95,7731.75])
export const gaitan=frente([1700.95,7666.02],[1693.15,7627.83])
// Muro bajo del parqueadero, entre el México y la vía de servicio; el portón queda abierto.
export const tapia=frente([1862.2,7734.35],[1845.7,7733.4])
const tramosTapia=[[-8.2,-2.2],[3.4,8.2]]

const hoja=(f,t0,t1,s0,s1)=>[en(f,t0,s0),en(f,t1,s0),en(f,t1,s1),en(f,t0,s1)]
// Vestíbulo exterior del Teatro de Bogotá: 6,5 m de plazoleta por la que sí se camina.
const huellas={
 2220607018:[hoja(bogota,-9.1,9.1,-46,-7.6),hoja(bogota,-9.3,-8.7,-7.7,-.6)]
}
// Los vestíbulos abiertos del México y del Gaitán se pisan: chocan sus costados y el fondo de puertas.
huellas[2220611132]=[
 [[1818.7,7747.2],en(mexico,13.1,-5.1),en(mexico,-13.1,-5.1),[1843.5,7755.7],[1844.1,7756.5],[1846.2,7790.4],[1839.6,7789.7],[1839.8,7792.2],[1823.9,7791.2],[1823.7,7788.4],[1824.8,7788.4],[1823.7,7783.1],[1821.3,7783.2]],
 hoja(mexico,-13.1,-6.4,-5.2,-.9),hoja(mexico,4.8,13.1,-5.2,-.9)
]
huellas[2220606979]=[
 [en(gaitan,19.4,-6.3),en(gaitan,-19.4,-6.3),[1675.1,7667.1],[1674.9,7663.1],[1653.1,7664.8],[1652.9,7668],[1648.5,7668.1],[1647.8,7680.6],[1634.4,7680.1],[1634.6,7632.1],[1673.5,7630.2]],
 hoja(gaitan,-19.4,-8.6,-6.4,0),hoja(gaitan,10.4,19.4,-6.4,0)
]
export const huellasNacional=id=>huellas[id]
// Puertas por las que se llega a pie: teatro, punto frente a la hoja y rumbo hacia ella.
export const accesos=[
 ['Faenza',en(faenza,0,.75)],['Faenza, costado',en(faenza,10.9,.75)],['Teatro de Bogotá',en(bogota,0,-6.9)],
 ['Teatro México',en(mexico,0,-4.6)],['Jorge Eliécer Gaitán',en(gaitan,.9,-5.8)],['Taquillas del Gaitán',en(gaitan,9.6,-3.3)]
]
export const materas=[-5.6,6.4]
export function murosInstitucionales(id,rect){
 if(id==='7_30')for(const t of materas){const p=en(bogota,t,-1.6);rect(p[0],p[1],.3,.3)}
 if(id==='7_31')for(const [a,e] of tramosTapia){const p=en(tapia,(a+e)/2,-.15);rect(p[0],p[1],e-a,.3,Math.atan2(tapia.d[1],tapia.d[0]))}
}

// En las fotos de 2023 y 2025 no hay árboles delante del Faenza ni del México.
const talados={'7_31':[[1884.7,7718.7],[1832.1,7725.3]]}
export function arboladoOnce(id,d){
 const fuera=talados[id];if(fuera)d[3]=d[3].filter(([x,z])=>!fuera.some(q=>Math.hypot(q[0]-x,q[1]-z)<.6))
}

const crema='#dcd2bb',cremaClara='#e9e1cc',gris='#8b8a86',grisOscuro='#6f6f6d',amarillo='#d9c184',oro='#c9ab62'
const madera='#654032',maderaOscura='#4b3029',hierro='#24282a',cortina='#cfd2cd',negro='#1b1f21',cristal='#3f5158'
// El sol del juego enciende el rojo: van apagados para que se vean como en la foto.
const ladrillo='#96705f',corten='#5b3f38',cortenOscuro='#4a332e'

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
 const cota=f=>Math.max(...[-.5,-.25,0,.25,.5].map(k=>altura(...en(f,f.l*k,1.2))))+.17
 return {n,altura,P,cara,panel,lamina,canto,relieve,moldura,caja,costado,techo,fondo,vara,globo,copa,cota}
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
 R:[.80,[[.16,0,.16,1,g],[.16,.96,.36,.96,d],[.16,.50,.36,.50,d],[.38,.50,.70,0,g]],[[.16,0],[.72,0]],[[.36,.73,.20,.23,-90,90,.13]]],
 S:[.60,[],[],[[.30,.74,.17,.22,35,270,.12],[.30,.26,.19,.22,-145,90,.13]]],
 T:[.76,[[.38,0,.38,1,g],[.06,.96,.70,.96,d],[.06,.78,.06,1,d],[.70,.78,.70,1,d]],[[.38,0]]],
 U:[.86,[[.17,.36,.17,1,g],[.69,.36,.69,1,d]],[[.17,1],[.69,1]],[[.43,.36,.26,.32,180,360,.11]]],
 V:[.84,[[.12,1,.42,0,g],[.42,0,.72,1,d]],[[.12,1],[.72,1]]],
 X:[.84,[[.12,1,.70,0,g],[.68,1,.12,0,d]],[[.12,1],[.70,1],[.12,0],[.70,0]]],
 'É':[.64,[[.16,0,.16,1,g],[.16,.96,.56,.96,d],[.16,.52,.46,.52,d],[.16,.04,.58,.04,d],[.56,.80,.56,1,d],[.58,0,.58,.22,d],[.30,1.10,.48,1.30,.10]],[]],
 ' ':[.42,[],[]]
}
// Faenza: bastón grueso con pie saliente a la izquierda, tal como está fundido en la placa.
const faenzas={
 F:[.62,[[.17,0,.17,1,.17],[.08,.92,.58,.92,.15],[.17,.53,.46,.53,.13],[.06,.04,.28,.04,.09]],[]],
 A:[.74,[[.12,0,.32,1,.15],[.62,0,.42,1,.15],[.20,.28,.54,.28,.12],[.28,.94,.46,.94,.12],[.03,.04,.22,.04,.09],[.53,.04,.72,.04,.09]],[]],
 E:[.62,[[.17,0,.17,1,.17],[.17,.92,.58,.92,.15],[.17,.52,.46,.52,.13],[.17,.08,.58,.08,.15]],[]],
 N:[.74,[[.14,0,.14,1,.15],[.14,.96,.60,.04,.16],[.60,0,.60,1,.15]],[]],
 Z:[.62,[[.06,.92,.56,.92,.15],[.50,.92,.12,.08,.16],[.06,.08,.58,.08,.15]],[]]
}
// Teatro de Bogotá: palo seco delgado, con la T inicial de asta larga.
const secas={
 A:[.74,[[.06,0,.36,1,.10],[.66,0,.36,1,.10],[.18,.30,.54,.30,.09]],[]],
 B:[.62,[[.13,0,.13,1,.10],[.13,.95,.34,.95,.10],[.13,.53,.36,.53,.10],[.13,.05,.36,.05,.10]],[],[[.34,.74,.17,.21,-90,90,.10],[.36,.29,.20,.24,-90,90,.10]]],
 E:[.56,[[.13,0,.13,1,.10],[.13,.95,.50,.95,.10],[.13,.52,.44,.52,.10],[.13,.05,.50,.05,.10]],[]],
 G:[.82,[[.72,.45,.72,.12,.10],[.48,.45,.77,.45,.09]],[],[[.43,.5,.34,.45,45,315,.10]]],
 O:[.86,[],[],[[.43,.5,.36,.45,0,360,.10]]],
 R:[.64,[[.13,0,.13,1,.10],[.13,.95,.34,.95,.10],[.13,.50,.34,.50,.10],[.34,.50,.58,0,.10]],[],[[.34,.725,.18,.225,-90,90,.10]]],
 T:[.62,[[.31,0,.31,1,.10],[.02,.95,.60,.95,.10]],[]],
 't':[.62,[[.31,-.36,.31,1,.10],[.02,.95,.60,.95,.10]],[]],
 d:[.40,[[.32,.36,.32,.86,.06]],[],[[.20,.50,.11,.13,0,360,.06]]],
 e:[.36,[[.08,.50,.29,.50,.05]],[],[[.19,.50,.11,.13,0,315,.06]]],
 ' ':[.30,[],[]]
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
const palos=palo(.2),palosFinos=palo(.06),palosMedios=palo(.165)
// Escribe centrado en t; alto en metros. escala da mayúsculas grandes y pequeñas por palabra.
function letrero(k,w,abc,texto,t,y,alto,s0,s1,c,{sep=.08,mayor=1}={}){
 const altos=[...texto].map((l,i)=>i===0||texto[i-1]===' '?alto*mayor:alto)
 let x=t-[...texto].reduce((a,l,i)=>a+(abc[l][0]+sep)*altos[i],-sep*alto)/2
 const curva=k.n===2?18:9
 for(const [i,l] of [...texto].entries()){
  const h=altos[i],[ancho,rectas,patas,curvas=[]]=abc[l],q=(u,v)=>[x+u*h,y+v*h]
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
    const e=z*(.62+.38*C*C)/2
    A.push(q(cx+C*(rx+e),cy+S*(ry+e)));B.push(q(cx+C*(rx-e),cy+S*(ry-e)))
   }
   k.moldura(w,'solid',c,A,B,s0,s1+.002,false,k.n<2)
  }
  x+=(ancho+sep)*h
 }
}

// ------------------------------------------------------------------ Faenza
const FAENZA={
 // Mitad derecha de la línea de cornisa, del pilar al centro.
 cornisa:[[12.55,12.05],[9.6,12.05],[6.7,13.2],[3.75,14.75],[3.75,16.75],[2.6,17.15],[0,17.75]],
 paño:[[9.25,1.35],[9.25,8.9],[9.02,9.7],[8.5,10.4],[6.7,11.6],[3.5,12.65],[0,13.05]],
 aro:{ext:[[6.0,1.4],[5.62,2.0],[5.47,2.7],[5.5,3.5],[5.68,4.5]],int:[[2.85,1.4],[3.4,2.05],[4.0,3.05],[4.42,4.15],[4.64,5.1]]}
}
const simetrico=p=>[...p,...espejo(p.slice(0,-1))]
function* dibujarFaenza(k){
 const {n}=k,f=faenza,w={f,y:k.altura(...en(f,0,1))+.2},fino=n===2
 // La calle sube 80 cm de una punta a otra: cada puerta lateral tiene su umbral.
 const umbral=l=>Math.max(.15,k.altura(...en(f,l*10.9,.9))+.3-w.y)
 const pasos=fino?20:n?10:6
 const corn=simetrico(FAENZA.cornisa),S=.12
 // Cuerpo: el frontis de piedra tiene 5,5 m de fondo; detrás, la nave a dos aguas y la galería de vitrales del costado oriental.
 const caraFrente=[[12.35,-.8],...corn,[-12.35,-.8]]
 const D=-5.6,Z=-53.6
 for(const l of [-1,1])k.costado(w,'cement',crema,[l*12.35,D],[l*12.35,0],-.6,12.05,l,0)
 for(let i=0;i<corn.length-1;i++)k.techo(w,'cement',grisOscuro,[[...corn[i],.0],[...corn[i+1],.0],[...corn[i+1],D],[...corn[i],D]].map(([t,y,s])=>[t,y-.25,s]))
 k.costado(w,'cement',crema,[-12.35,D],[12.35,D],8,12,0,-1)
 k.lamina({f:{o:f.o,d:f.d,n:f.n.map(v=>v)},y:w.y},'cement',crema,[[12.3,11.8],[9.6,11.8],[3.75,14.5],[3.75,16.5],[0,17.4],[-3.75,16.5],[-3.75,14.5],[-9.6,11.8],[-12.3,11.8]],D)
 for(const l of [-1,1]){const e=l<0?-12.35:9.4;k.costado(w,'cement','#b9b0a0',[e,Z],[e,D],-.6,9.6,l,0)}
 k.costado(w,'cement','#b9b0a0',[-12.35,Z],[9.4,Z],-.6,9.6,0,-1)
 k.techo(w,'cement','#c9cbc9',[[-1.5,13.4,D],[9.6,9.5,D],[9.6,9.5,Z],[-1.5,13.4,Z]])
 k.techo(w,'cement','#8f9596',[[-12.5,9.5,D],[-1.5,13.4,D],[-1.5,13.4,Z],[-12.5,9.5,Z]])
 k.cara(w,'cement','#b9b0a0',[[-12.35,9.6],[-1.5,13.4],[9.4,9.6]],Z)
 yield
 // Galería oriental, retirada del frontis: columnas blancas y ventanales.
 {
  const y1=7.5,g={f:galeria,y:w.y},M=galeria.l/2
  k.panel(g,'cement',cremaClara,-M,M,-1.2,3.6,0)
  k.panel(g,'glass',cristal,-M,M,3.6,6.4,-.18)
  k.panel(g,'cement',cremaClara,-M,M,6.4,y1,0)
  k.techo(g,'cement','#d8d4c8',[[-M,y1,-5],[M,y1,-3],[M,y1,0],[-M,y1,0]])
  k.costado(g,'cement',cremaClara,[M,-3],[M,0],-1.2,y1,1,0)
  if(n)for(let t=-M+.2;t<M;t+=(M*2-.4)/(fino?13:6)){
   k.caja(g,'cement',cremaClara,t-.2,t+.2,-1.2,6.5,-.05,.22)
   if(fino)k.caja(g,'cement',crema,t-.3,t+.3,6.2,6.5,0,.3)
  }
  k.caja(g,'cement',crema,-M,M,6.95,7.2,0,.3);k.caja(g,'cement',crema,-M,M,3.35,3.6,0,.2)
  // Ventana alta en el costado del frontis.
  const c={f:{o:en(f,12.35,-2.6),d:[-f.n[0],-f.n[1]],n:f.d,l:5},y:w.y}
  k.panel(c,'glass',cristal,-.45,.45,5.3,8.2,.03);k.caja(c,'cement',gris,-2.6,2.95,9.2,9.65,0,.3)
 }
 yield
 // Frente. Lejos basta con el color de cada pieza; de cerca los vanos tienen fondo.
 const {aro}=FAENZA,centro=[0,5.9]
 const ext=[...aro.ext,...arco(...centro,5.8,5.8,2,178,pasos*2),...espejo(aro.ext)]
 const int=[...aro.int,...arco(...centro,4.66,4.66,0,180,pasos*2),...espejo(aro.int)]
 const mitad=[...int,[-2.4,1.4],[-2.4,.05],[2.4,.05],[2.4,1.4]]
 const paño=simetrico(FAENZA.paño)
 const ventana=l=>{const c=l*7.2;return [[c-.66,1.62],[c+.66,1.62],[c+.66,8.55],[c+.45,8.9],[c-.45,8.9],[c-.66,8.55]]}
 const puertaL=l=>[[l*10.9-.68,umbral(l)],[l*10.9+.68,umbral(l)],...arco(l*10.9,3.72,.68,.7,0,180,fino?10:6)]
 const ojo=l=>arco(l*10.85,7.4,.52,.46,0,360,fino?18:10).slice(0,-1)
 if(!n){
  k.lamina(w,'cement',crema,caraFrente,0)
  k.lamina(w,'ladrilloFoto',ladrillo,paño,.05)
  k.lamina(w,'cement',crema,int,.12)
  k.moldura(w,'solid',amarillo,ext,ext.map((p,i)=>{const j=i*(int.length-1)/(ext.length-1),a=int[Math.floor(j)],e=int[Math.ceil(j)],u=j%1;return [a[0]+(e[0]-a[0])*u,a[1]+(e[1]-a[1])*u]}),0,.14,false,true)
  k.panel(w,'solid',madera,-1.85,1.85,.1,4.5,.16);k.panel(w,'glass',cristal,-1.9,1.9,5.75,9.7,.16)
  for(const l of [-1,1]){
   k.panel(w,'glass',cristal,l*3.4-.6,l*3.4+.6,2.6,8,.16)
   k.panel(w,'solid',cortina,l*7.2-.66,l*7.2+.66,1.6,8.8,.1)
   k.panel(w,'solid',madera,l*10.9-.68,l*10.9+.68,.1,4.2,.05)
  }
  k.moldura(w,'solid',grisOscuro,corn,corn.map(([t,y])=>[t,y-.75]),0,.3,false,true)
  return
 }
 // Muro con huecos: pilares y tímpano de piedra, paño de ladrillo hundido 6 cm.
 // El paño y la puerta central abren el contorno de la piedra por debajo.
 k.lamina(w,'cement',crema,[...caraFrente,[-2.4,-.8],[-2.4,1.35],...paño.slice().reverse(),[2.4,1.35],[2.4,-.8]],S,[puertaL(-1),puertaL(1),ojo(-1),ojo(1)])
 k.canto(w,'cement',crema,paño,.02,S,-1)
 k.lamina(w,'ladrilloFoto',ladrillo,[...paño,[-6,1.35],...ext.slice().reverse(),[6,1.35]],.02,[ventana(-1),ventana(1)])
 k.moldura(w,'cement',cremaClara,paño,paño.map(([t,y],i,p)=>[t*(1+.2/9.25),y+(y>9?.2:0)]),S,.22)
 yield
 // Zócalo partido en las tres puertas.
 for(const [a,e] of [[-12.55,-11.95],[-9.85,-2.5],[2.5,9.85],[11.95,12.55]]){
  k.caja(w,'cement',gris,a,e,-.8,.72,0,.34);k.caja(w,'cement',cremaClara,a,e,.72,1.12,0,.27)
  k.caja(w,'cement',gris,a,e,1.12,1.42,0,.42)
 }
 yield
 // Aro en herradura: dos molduras grises y la franja amarilla de rosetas.
 const entre=(A,B,u)=>A.map((p,i)=>{const j=i*(B.length-1)/(A.length-1),a=B[Math.floor(j)],e=B[Math.ceil(j)],v=j%1;return [p[0]+(a[0]+(e[0]-a[0])*v-p[0])*u,p[1]+(a[1]+(e[1]-a[1])*v-p[1])*u]})
 const L1=entre(ext,int,.25),L2=entre(ext,int,.74),L3=entre(ext,int,1)
 k.moldura(w,'cement',gris,ext,L1,0,.3);k.moldura(w,'solid',amarillo,L1,L2,0,.14,false,true);k.moldura(w,'cement',gris,L2,L3,0,.24)
 {
  const medio=entre(ext,int,.5),total=[];let acum=0
  for(let i=0;i<medio.length;i++){if(i)acum+=Math.hypot(medio[i][0]-medio[i-1][0],medio[i][1]-medio[i-1][1]);total.push(acum)}
  const en2=q=>{let i=1;while(i<total.length-1&&total[i]<q)i++;const u=(q-total[i-1])/(total[i]-total[i-1]);return [medio[i-1][0]+(medio[i][0]-medio[i-1][0])*u,medio[i-1][1]+(medio[i][1]-medio[i-1][1])*u]}
  const N=fino?46:0
  for(let i=0;i<N;i++){
   const [t,y]=en2(1.9+(acum-3.8)*i/(N-1)),r=.215
   k.moldura(w,'solid',cremaClara,arco(t,y,r,r,0,360,8),arco(t,y,r*.68,r*.68,0,360,8),.14,.2,true,true)
   k.lamina(w,'solid',oro,arco(t,y,r*.36,r*.36,0,360,6).slice(0,-1),.19)
  }
  // Medallones de los arranques, con su voluta a cada lado.
  for(const l of [-1,1]){
   const c=[l*4.55,2.3]
   k.lamina(w,'solid','#c3b89b',arco(...c,.66,.66,0,360,fino?18:10).slice(0,-1),.2)
   for(const [a,e,q] of [[.66,.54,gris],[.44,.34,cremaClara]])k.moldura(w,'solid',q,arco(...c,a,a,0,360,fino?18:10),arco(...c,e,e,0,360,fino?18:10),.2,.3,true)
   if(fino){
    for(let i=0;i<8;i++){const a=i*Math.PI/4,p=(r,o)=>[c[0]+Math.cos(a+o)*r,c[1]+Math.sin(a+o)*r];k.cara(w,'solid',oro,[p(.05,0),p(.2,-.3),p(.29,0),p(.2,.3)],.27)}
    k.lamina(w,'solid',cremaClara,arco(l*4.72,3.28,.3,.3,0,360,10).slice(0,-1),.2);k.lamina(w,'solid',oro,arco(l*4.72,3.28,.13,.13,0,360,8).slice(0,-1),.23)
    for(const q of [3.55,5.42])k.moldura(w,'solid','#c3b89b',arco(l*q,1.72,.24,.24,-90,200,8),arco(l*q,1.72,.12,.12,-90,200,8),.14,.24)
   }
  }
 }
 yield
 // Interior del aro: piedra clara con sus vanos hundidos.
 const Q=-.28
 const altos=l=>{const p=[[2.85,5.75],[4.28,5.75],[4.14,6.6],[3.82,7.4],[3.35,8.05],[2.85,8.42]];return l>0?p:espejo(p)}
 const bajos=l=>{const p=[[2.85,1.75],[3.3,2.45],[3.85,3.35],[4.18,4.2],[4.28,4.72],[2.85,4.72]];return l>0?p:espejo(p)}
 const muesca=[[-1.86,.1],[1.86,.1],[1.86,3.75],[1.66,3.86],[1.56,4.1],[1.3,4.3],[1.2,4.55],[-1.2,4.55],[-1.3,4.3],[-1.56,4.1],[-1.66,3.86],[-1.86,3.75]]
 const lunetas=[[-1.9,-1.12],[-.92,.92],[1.12,1.9]]
 const techoTres=t=>9.05+.82*Math.sqrt(Math.max(0,1-(t/2.05)**2))
 const montante=([a,e])=>[[a,9.05],[e,9.05],...Array.from({length:5},(_,i)=>{const t=e+(a-e)*i/4;return [t,techoTres(t)]})]
 const vanos=[altos(-1),altos(1),bajos(-1),bajos(1),muesca,...lunetas.map(([a,e])=>rect(a,e,5.75,8.88)),...lunetas.map(montante)]
 k.lamina(w,'cement',crema,[...mitad],.06,vanos)
 for(const v of vanos)k.canto(w,'cement',cremaClara,v,Q,.06,1,true)
 k.panel(w,'cement',gris,-2.4,2.4,-.5,.16,.3);k.techo(w,'cement',negro,[[-2.4,.16,Q],[2.4,.16,Q],[2.4,.16,.3],[-2.4,.16,.3]])
 for(const v of [altos(-1),altos(1),...lunetas.map(([a,e])=>rect(a,e,5.75,8.88))])k.lamina(w,'solid',cortina,v,Q)
 for(const v of [bajos(-1),bajos(1),...lunetas.map(montante)])k.lamina(w,'glass',cristal,v,Q)
 yield
 const palo=(t0,t1,y0,y1,s=Q+.05,c=madera)=>k.panel(w,'solid',c,t0,t1,y0,y1,s)
 // Carpintería de los tres ventanales y de los dos cuartos de rueda.
 for(const [a,e] of lunetas){
  const partes=e-a>1?4:2
  for(let i=0;i<=partes;i++){const t=a+(e-a)*i/partes,g=i%2&&partes===4?.035:.05;palo(Math.max(a,t-g),Math.min(e,t+g),5.75,8.88)}
  for(const y of [5.75,6.4,8.2,8.8])palo(a,e,y,y+.07)
  if(fino)for(let i=0;i<(partes===4?6:3);i++){const u=a+(e-a)*i/(partes===4?6:3),v=u+(e-a)/(partes===4?6:3);k.vara(w,madera,[u,9.07,Q+.04],[v,techoTres(v)-.04,Q+.04],.018);k.vara(w,madera,[v,9.07,Q+.04],[u,techoTres(u)-.04,Q+.04],.018)}
 }
 for(const l of [-1,1]){
  const t=(a)=>l*a,techoLado=q=>8.42-(q-2.85)**1.9*1.35
  for(const q of [3.2,3.55,3.9])palo(Math.min(t(q-.025),t(q+.025)),Math.max(t(q-.025),t(q+.025)),5.75,Math.max(5.9,techoLado(q)))
  palo(Math.min(t(2.85),t(4.2)),Math.max(t(2.85),t(4.2)),6.35,6.42);palo(Math.min(t(2.85),t(4.28)),Math.max(t(2.85),t(4.28)),5.75,5.83)
  if(fino){
   const p=arco(2.85,5.75,1.05,2.05,2,88,7),e=arco(2.85,5.75,1.1,2.1,2,88,7)
   k.moldura(w,'solid',madera,p.map(([x,y])=>[l*x,y]),e.map(([x,y])=>[l*x,y]),Q,Q+.06,false,true)
   // Rejas de hierro de los vanos bajos: abanico y barrotes con volutas.
   const hie='#8b9290',borde=q=>q<3.3?1.75+(q-2.85)*1.55:q<3.85?2.45+(q-3.3)*1.64:3.35+(q-3.85)*3
   for(let i=0;i<9;i++){const q=2.93+i*.15;k.vara(w,hie,[l*q,borde(q)+.05,Q+.08],[l*q,4.7,Q+.08],.011)}
   for(const r of [.95,1.1]){const a=arco(2.85,2.35,r,r*1.05,8,90,6);for(let i=0;i<a.length-1;i++)k.vara(w,madera,[l*a[i][0],a[i][1],Q+.09],[l*a[i+1][0],a[i+1][1],Q+.09],.022)}
   for(let i=0;i<4;i++){const q=3.02+i*.32,v=arco(q,4.45,.1,.1,0,300,6);for(let j=0;j<v.length-1;j++)k.vara(w,hie,[l*v[j][0],v[j][1],Q+.09],[l*v[j+1][0],v[j+1][1],Q+.09],.011)}
  }
  // Pilastra: dos filetes grises, capitel y mascarón.
  const c=l*2.36
  k.caja(w,'cement',cremaClara,c-.2,c+.2,1.42,8.9,.06,.16)
  for(const q of [-.33,.33])k.caja(w,'cement',gris,c+q-.1,c+q+.1,1.42,8.9,.06,.24)
  k.caja(w,'cement',gris,c-.55,c+.55,8.92,9.12,.06,.42);k.caja(w,'cement','#a5a29a',c-.48,c+.48,9.12,9.34,.06,.36)
  if(fino){
   k.relieve(w,'cement','#a9a79f',[[c-.13,7.35],[c+.13,7.35],[c+.2,7.9],[c+.29,8.4],[c+.26,8.9],[c-.26,8.9],[c-.29,8.4],[c-.2,7.9]],.16,.34)
   k.relieve(w,'cement','#bdbab0',arco(c,8.5,.17,.23,0,360,10).slice(0,-1),.34,.46)
   for(const q of [-.2,0,.2])k.caja(w,'cement','#9a978f',c+q-.05,c+q+.05,7.0+Math.abs(q),7.6,.16,.28)
   k.relieve(w,'cement',gris,[[c-.2,1.75],[c+.2,1.75],[c+.17,2.05],[c,2.35],[c-.17,2.05]],.16,.24)
   // Brazo de hierro con cinco globos.
   k.vara(w,hierro,[c,6.9,.3],[c,5.75,.42],.03)
   for(const [t,y,s] of [[-.2,6.45,.5],[.2,6.45,.5],[-.31,5.72,.5],[.31,5.72,.5],[0,5.5,.62]]){k.vara(w,hierro,[c,6.0,.42],[c+t*1.1,y+.16,s],.018);k.globo(w,c+t,y,s,y>6?.075:.135)}
  }else k.globo(w,c,5.7,.45,.22)
 }
 yield
 // Dintel, arquillo amarillo sobre el ventanal y hojas de la puerta.
 for(const y of [5.32,5.02])k.caja(w,'cement',y>5.2?gris:cremaClara,-1.92,1.92,y,y+.14,.06,.2)
 for(const l of [-1,1])for(const y of [5.32,5.0])k.caja(w,'cement',y>5.2?gris:cremaClara,Math.min(l*2.8,l*4.45),Math.max(l*2.8,l*4.45),y,y+.13,.06,.18)
 {
  const A=arco(0,9.3,2.8,1.17,0,180,pasos),B=arco(0,9.3,2.62,1.02,0,180,pasos),C=arco(0,9.3,2.2,.7,0,180,pasos),E=arco(0,9.3,2.05,.6,0,180,pasos)
  k.moldura(w,'cement',gris,A,B,.06,.26);k.moldura(w,'solid',amarillo,B,C,.06,.16,false,true);k.moldura(w,'cement',gris,C,E,.06,.22)
  if(fino)for(let i=0;i<13;i++){
   const a=(16+148*i/12)*Math.PI/180,p=(u,o)=>[Math.cos(a+o)*(2.2+.42*u),9.3+Math.sin(a+o)*(.7+.32*u)]
   k.cara(w,'solid',i%2?cremaClara:oro,[p(.18,-.042),p(.82,-.042),p(.82,.042),p(.18,.042)],.19)
  }
 }
 k.lamina(w,'solid',maderaOscura,muesca,Q+.02)
 for(let i=0;i<6;i++){
  const a=-1.8+i*.6,e=a+.6
  k.caja(w,'solid',madera,a+.03,e-.03,.17,1.2,Q,Q+.08)
  k.panel(w,'glass',negro,a+.12,e-.12,1.25,3.05,Q+.05)
  for(const [t0,t1] of [[a+.02,a+.12],[e-.12,e-.02]])k.panel(w,'solid',madera,t0,t1,1.2,3.15,Q+.08)
  k.panel(w,'solid',madera,a+.02,e-.02,3.05,3.2,Q+.08)
  if(i&&i<5){k.panel(w,'glass',negro,a+.12,e-.12,3.72,4.25,Q+.05)}
  k.panel(w,'glass',negro,a+.1,e-.1,3.36,3.52,Q+.05)
  if(fino){
   for(const y of [.28,.78])k.caja(w,'solid',maderaOscura,a+.13,e-.13,y,y+.38,Q+.08,Q+.1)
   for(const q of [.2,.3,.4])k.vara(w,'#99a19e',[a+q,1.28,Q+.08],[a+q,3.02,Q+.08],.008)
   for(const y of [1.42,2.05,2.85]){const v=arco(a+.3,y,.13,.13,0,180,6);for(let j=0;j<v.length-1;j++)k.vara(w,'#99a19e',[...v[j],Q+.09],[...v[j+1],Q+.09],.009)}
  }
 }
 for(const y of [3.2,3.56])k.caja(w,'solid',madera,-1.84,1.84,y,y+.12,Q,Q+.12)
 k.caja(w,'solid',madera,-.03,.03,.17,3.2,Q,Q+.14)
 yield
 // Ventanas altas del ladrillo: marco gris con hombros, dos cuerpos y antepecho de piedra.
 for(const l of [-1,1]){
  const c=l*7.2,v=ventana(l),mx=[[c-.96,1.42],[c+.96,1.42],[c+.96,8.75],[c+1.1,8.85],[c+1.1,9.1],[c+.62,9.32],[c-.62,9.32],[c-1.1,9.1],[c-1.1,8.85],[c-.96,8.75]]
  k.canto(w,'cement',gris,v,Q,.24,1,true)
  k.lamina(w,'cement',gris,mx,.24,[v]);k.canto(w,'cement',gris,mx,.02,.24,-1,true)
  k.panel(w,'solid',cortina,c-.66,c+.66,5.75,8.55,Q);k.cara(w,'solid',cortina,[[c-.66,8.55],[c+.66,8.55],[c+.45,8.9],[c-.45,8.9]],Q)
  k.panel(w,'glass',cristal,c-.66,c+.66,1.6,4.7,Q)
  k.caja(w,'cement',cremaClara,c-.66,c+.66,4.7,5.75,Q,.08);k.caja(w,'cement',gris,c-.66,c+.66,5.02,5.18,.08,.18)
  const m=(t0,t1,y0,y1,c2=madera)=>k.panel(w,'solid',c2,c+t0,c+t1,y0,y1,Q+.05)
  for(const t of [-.66,-.04,.58])m(t,t+.08,1.6,4.7);for(const t of [-.66,-.04,.58])m(t,t+.08,5.75,8.8)
  for(const y of [1.6,2.2,3.75,4.1,4.62])m(-.66,.66,y,y+.08)
  m(-.6,.6,1.66,2.2,maderaOscura);for(const y of [5.75,6.25,8.1])m(-.66,.66,y,y+.07)
  if(fino){
   for(const t of [-.36,.27]){m(t,t+.035,2.2,4.7);m(t,t+.035,6.25,8.8)}
   for(const q of [-1,1])for(const [a,e] of [[-.6,-.04],[.04,.6]])k.vara(w,madera,[c+(q>0?a:e),5.82,Q+.06],[c+(q>0?e:a),6.25,Q+.06],.02)
  }
 }
 yield
 // Pilares: puerta de medio punto, ojo de buey, farol y cornisa intermedia.
 for(const l of [-1,1]){
  const c=l*10.9,v=puertaL(l),o=ojo(l),u=umbral(l)
  k.canto(w,'cement',gris,v,Q,S,1,true);k.canto(w,'cement',gris,o,Q,S,1,true)
  const marco=[[c+.68,u],...arco(c,3.72,.68,.7,0,180,pasos),[c-.68,u]],fuera=[[c+1.02,u],...arco(c,3.72,1.02,1.04,0,180,pasos),[c-1.02,u]]
  k.moldura(w,'cement',gris,fuera,marco,S,.32)
  k.lamina(w,'glass',negro,v,Q)
  k.caja(w,'solid',maderaOscura,c-.64,c+.64,u,1.35,Q,Q+.05)
  for(const t of [-.68,-.07,0,.6])k.panel(w,'solid',madera,c+t,c+t+.08,u,3.5,Q+.07)
  for(const y of [u,1.3,3.45,3.66])k.panel(w,'solid',madera,c-.68,c+.68,y,y+.13,Q+.075)
  k.moldura(w,'solid',madera,arco(c,3.72,.68,.7,0,180,pasos),arco(c,3.72,.58,.6,0,180,pasos),Q,Q+.08,false,true)
  k.caja(w,'cement',negro,c-1.0,c+1.0,-.7,u,Q,.36);if(l<0)k.caja(w,'cement',grisOscuro,c-1.0,c+1.0,-.7,u-.2,.3,.66)
  k.lamina(w,'solid',negro,o,Q)
  const O=(r,q)=>arco(l*10.85,7.4,r,q,0,360,fino?20:10)
  k.moldura(w,'cement',gris,O(.92,.84),O(.52,.46),S,.32,true)
  k.caja(w,'cement',gris,l*10.85-1.35,l*10.85-.8,7.28,7.62,S,.36);k.caja(w,'cement',gris,l*10.85+.8,l*10.85+1.35,7.28,7.62,S,.36)
  k.relieve(w,'cement',gris,[[l*10.85-.18,8.1],[l*10.85+.18,8.1],[l*10.85+.3,9.25],[l*10.85-.3,9.25]],S,.4)
  k.caja(w,'cement',gris,...(l<0?[-12.62,-9.2]:[9.2,12.62]),9.25,9.5,0,.36);k.caja(w,'cement',gris,...(l<0?[-12.7,-9.1]:[9.1,12.7]),9.5,9.72,0,.46)
  if(fino){
   for(let i=0;i<4;i++){const a=i*Math.PI/4;k.vara(w,madera,[l*10.85+Math.cos(a)*.5,7.4+Math.sin(a)*.44,Q+.1],[l*10.85-Math.cos(a)*.5,7.4-Math.sin(a)*.44,Q+.1],.018)}
   k.moldura(w,'solid',madera,O(.3,.27),O(.26,.23),Q,Q+.12,true,true)
   for(let i=0;i<9;i++){const a=(200+140*i/8)*Math.PI/180;k.lamina(w,'solid','#bfb5a0',arco(l*10.85+Math.cos(a)*1.03,7.4+Math.sin(a)*.96,.09,.09,0,360,6).slice(0,-1),.2)}
   for(const t of [-.45,-.32,.32,.45].flatMap(t=>[t]))k.vara(w,'#99a19e',[c+t,1.45,Q+.08],[c+t,3.42,Q+.08],.009)
   for(let i=1;i<6;i++){const a=i*Math.PI/6;k.vara(w,'#99a19e',[c,3.8,Q+.09],[c+Math.cos(a)*.56,3.76+Math.sin(a)*.56,Q+.09],.01)}
   k.vara(w,grisOscuro,[l*10.85,5.35,S+.05],[l*10.85,5.75,S+.24],.045);k.vara(w,grisOscuro,[l*10.85,5.75,S+.24],[l*10.85,5.92,S+.24],.07)
  }
  k.globo(w,l*10.85,6.08,S+.24,.19)
 }
 yield
 // Cornisa: tres resaltos que siguen la línea del remate.
 const baja=(p,q)=>p.map(([t,y])=>[t,y-q])
 k.moldura(w,'cement',grisOscuro,baja(corn,.12),baja(corn,.4),0,.56);k.moldura(w,'cement',gris,baja(corn,.4),baja(corn,.62),0,.4);k.moldura(w,'cement',gris,baja(corn,.62),baja(corn,.78),0,.27)
 k.moldura(w,'cement',gris,corn,baja(corn,.14),D,.6)
 // Placa con el nombre fundido.
 const placa=(a,h)=>[[-a,13.85-h],[a,13.85-h],[a,15.75+h],[a*.62,16.0+h],[0,16.22+h],[-a*.62,16.0+h],[-a,15.75+h]]
 k.relieve(w,'cement',grisOscuro,placa(2.4,.12),S,.34);k.lamina(w,'solid','#cbbf96',placa(2.18,-.1),.36)
 for(const [t,y] of [[-2.05,14.05],[2.05,14.05],[-2.05,15.55],[2.05,15.55]])k.lamina(w,'solid',oro,arco(t,y,.14,.14,0,360,8).slice(0,-1),.4)
 letrero(k,w,faenzas,'FAENZA',0,14.35,.92,.36,.45,'#e0d8bf',{sep:.07})
 yield
 // Clave con cartela y farol de cuatro globos.
 k.relieve(w,'cement',gris,[[-.34,10.75],[.34,10.75],[.42,11.6],[.62,11.95],[.62,12.75],[-.62,12.75],[-.62,11.95],[-.42,11.6]],0,.5)
 for(const l of [-1,1])k.relieve(w,'cement',gris,[[l*.6,11.65],[l*1.5,11.5],[l*1.7,11.72],[l*1.2,11.86],[l*.95,12.25],[l*.62,12.35]],.02,.3)
 k.vara(w,hierro,[0,12.0,.55],[0,13.45,.62],.035);k.globo(w,0,13.55,.62,.14)
 for(const [t,y,s] of [[-.36,12.45,.72],[.36,12.45,.72],[0,12.1,.86]]){k.vara(w,hierro,[0,12.55,.6],[t,y+.12,s],.022);k.globo(w,t,y,s,.15)}
 // Remates en abanico: la palmeta del centro y las dos medias palmetas de los pilares.
 const hojaDe=(c,a,r0,r1,g,s0,s1,q)=>{const A=a*Math.PI/180,p=(r,o)=>[c[0]+Math.cos(A)*r-Math.sin(A)*o,c[1]+Math.sin(A)*r+Math.cos(A)*o];k.relieve(w,'cement',q,[p(r0,-g*.45),p(r1*.86,-g),p(r1,-g*.35),p(r1,g*.35),p(r1*.86,g),p(r0,g*.45)],s0,s1)}
 k.caja(w,'cement',gris,-1.5,1.5,17.35,17.8,-.6,.35)
 for(const [i,a] of [14,40,64,90,116,140,166].entries())hojaDe([0,17.8],a,.25,[1.25,1.5,1.8,2.15,1.8,1.5,1.25][i],i===3?.34:.27,-.35,i%2?.08:.18,i%2?gris:'#9a9994')
 for(const l of [-1,1]){
  k.caja(w,'cement',gris,...(l<0?[-12.3,-10]:[10,12.3]),12.05,12.45,-1.5,.2)
  for(const [i,a] of [28,50,72,92].entries())hojaDe([l*(10.5),12.45],l>0?a:180-a,.2,[1.35,1.75,1.95,1.7][i],.24,-.5,i%2?0:.1,i%2?gris:'#9a9994')
  k.globo(w,l*12.0,12.68,-.1,.2,gris,'solid')
 }
}

// ------------------------------------------------------------------ Teatro de Bogotá
function* dibujarBogota(k){
 const {n}=k,f=bogota,w={f,y:k.cota(f)},fino=n===2,M=9.1
 const F=-6.4,G=-7.6,Z=-46,N=fino?18:n?9:4
 // Nave a dos aguas.
 k.costado(w,'cement','#a9a49a',[-M,Z],[-M,F],-.6,9.6,-1,0);k.costado(w,'cement','#a9a49a',[M,Z],[M,F],-.6,9.6,1,0)
 k.costado(w,'cement','#a9a49a',[-M,Z],[M,Z],-.6,9.6,0,-1);k.cara(w,'cement','#a9a49a',[[-M,9.6],[M,9.6],[0,11.9]],Z);k.cara(w,'cement','#8d8f8e',[[-M,9.6],[M,9.6],[0,11.9]],-9)
 k.techo(w,'cement','#8a9094',[[-M,9.6,-9],[0,11.9,-9],[0,11.9,Z],[-M,9.6,Z]]);k.techo(w,'cement','#aeb3b4',[[0,11.9,-9],[M,9.6,-9],[M,9.6,Z],[0,11.9,Z]])
 k.techo(w,'cement','#7f8482',[[-M,9.55,F-2.7],[M,9.55,F-2.7],[M,9.55,F],[-M,9.55,F]])
 yield
 // Pantalla curva de acero oxidado, en hiladas; entre ella y el Faenza queda una rendija de vidrio.
 const T0=-8.7,T1=8.05,saca=t=>F+2.6*(1-((t-(T0+T1)/2)/((T1-T0)/2))**2),y0=4.15,y1=9.95,H=n?10:1
 for(let i=0;i<N;i++){
  const a=T0+(T1-T0)*i/N,e=T0+(T1-T0)*(i+1)/N,s=saca(a),r=saca(e)
  const q=(y,c,g=0)=>k.costado(w,'solid',c,[a,s+g],[e,r+g],y[0],y[1],-(r-s)/(e-a),1)
  for(let j=0;j<H;j++){
   const h=(y1-y0)/H,b=y0+j*h
   q([b,b+h-(n?.03:0)],[corten,'#614239','#563b34','#5e4038'][(j*7+Math.floor(i/3)*5)%4])
   if(n)q([b+h-.03,b+h],'#33221e',-.02)
  }
  k.techo(w,'solid',cortenOscuro,[[a,y1,s],[e,y1,r],[e,y1,F-.4],[a,y1,F-.4]]);k.fondo(w,'solid',cortenOscuro,[[a,y0,s],[e,y0,r],[e,y0,G],[a,y0,G]])
  // Matas del borde de la cubierta.
  if(fino)for(let j=0;j<3;j++){const u=(j+.5)/3,t=a+(e-a)*u,z=s+(r-s)*u-.5;k.vara(w,j%2?'#5d7443':'#728650',[t,y1,z],[t+.12*(j-1),y1+.35+.12*((i+j)%3),z],.07)}
 }
 for(const [t,l] of [[T0,-1],[T1,1]])k.costado(w,'solid',cortenOscuro,[t,F-.4],[t,F],y0,y1,l,0)
 k.panel(w,'glass',cristal,T1,M,y0,9.6,F-.3);if(n)for(let y=y0;y<9.5;y+=1.36)k.panel(w,'solid','#5a4038',T1,M,y,y+.07,F-.27)
 yield
 // Friso de madera con el nombre, puertas de vidrio y culata de concreto del costado occidental.
 const V=-6.2
 k.caja(w,'solid','#6b4632',-8.7,M,3.35,4.15,G,V)
 if(n)for(let y=3.5;y<4.1;y+=.16)k.panel(w,'solid','#54362a',-8.7,M,y,y+.02,V+.01)
 k.panel(w,'glass',negro,-8.7,M,.05,3.35,G);k.panel(w,'cement','#6c6a62',-8.7,M,-.7,.05,G)
 if(n){
  for(let t=-8.7;t<=M+.01;t+=1.37)k.caja(w,'solid','#6c6a62',t-.03,t+.03,.02,3.35,G,G+.07)
  k.panel(w,'solid','#6c6a62',-8.7,M,2.35,2.41,G+.05)
  if(fino)for(let t=-8.05;t<M;t+=1.37)for(const q of [-.08,.08])k.vara(w,'#c0c2be',[t+q,.8,G+.12],[t+q,1.9,G+.12],.018)
  // Luces empotradas bajo la pantalla y bolardos de piso.
  for(let t=-7.8;t<8.5;t+=fino?1.8:3.6)k.fondo(w,'difusorVirrey','#f3ead2',[[t-.09,y0-.8,-6.5],[t+.09,y0-.8,-6.5],[t+.09,y0-.8,-6.32],[t-.09,y0-.8,-6.32]])
  // «TEATRO de BOGOTÁ»: T de asta larga y la preposición pequeña, sin tilde en el letrero.
  letrero(k,w,secas,'tEATRO de BOGOTA',-3.6,3.6,.42,V+.02,V+.1,'#c9ad6d',{sep:.07})
 }
 k.caja(w,'cement','#a7a49a',-M-.05,-8.72,-.6,5.2,G,-.7)
 yield
 // Piso de la plazoleta y sus dos arbolitos podados en bola, cada uno en su alcorque.
 for(let i=0;i<4;i++){
  const a=-8.7+i*4.45,q=(t,s)=>{const p=en(f,t,s);return [t,k.altura(p[0],p[1])+.225-w.y,s]}
  for(let j=0;j<2;j++)k.techo(w,'paving','#c3b8a6',[q(a,G+j*3.8),q(a+4.45,G+j*3.8),q(a+4.45,G+(j+1)*3.8),q(a,G+(j+1)*3.8)])
 }
 if(n)for(const t of materas){
  const p=en(f,t,-1.6),y=k.altura(p[0],p[1])+.24-w.y
  k.techo(w,'solid','#3b3129',[[t-.7,y,-2.3],[t+.7,y,-2.3],[t+.7,y,-.9],[t-.7,y,-.9]])
  k.vara(w,'#6b5340',[t,y,-1.6],[t,y+1.25,-1.6],.07)
  k.copa(w,t,y+2.0,-1.6,.98)
 }
}

// ------------------------------------------------------------------ Edificio de ladrillo de la Calle 22 con Carrera 5A
function* dibujarEsquina(k,p){
 const {n}=k,f=esquina,w={f,y:k.cota(f)},fino=n===2,L=f.l/2,H=13.6
 // Los demás lados del predio, con ventanas sobre la carrera 5A.
 const s=Math.sign(p.reduce((a,[x,z],i)=>a+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))
 for(let i=0;i<p.length;i++){
  const a=p[i],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]);if(l<.3)continue
  const c=s>0?frente(e,a):frente(a,e),v={f:c,y:w.y}
  // Los dos tramos sobre la Calle 22 los hace la fachada, recta.
  if(c.n[1]>.9&&c.o[1]>7714)continue
  k.panel(v,'ladrilloFoto',ladrillo,-l/2,l/2,-1.2,H-.6,0)
  k.caja(v,'cement',crema,-l/2,l/2,H-.8,H-.55,-.1,.06)
  if(n&&l>5&&c.n[0]<-.8&&a[0]<1830)for(let y=4.6;y<12;y+=3.1)for(let t=-l/2+1.6;t<l/2-1;t+=3){
   k.panel(v,'glass',cristal,t-.7,t+.7,y,y+1.5,.03);k.panel(v,'solid','#c9ccc8',t-.04,t+.04,y,y+1.5,.05)
  }
 }
 const tris=k.techoLibre(p,w.y+H-.62,'#8b8178')
 yield
 // Fachada: base de piedra con locales, tres franjas de ventanas con antepecho y remate escalonado en el eje.
 const X=.12
 k.panel(w,'ladrilloFoto',ladrillo,-L,L,3.7,H,X)
 k.panel(w,'cement',crema,-L,L,-.6,3.7,X+.03);k.caja(w,'cement',crema,-L,L,3.6,3.95,0,.42)
 const columnas=[[-5.0,2.9],[.75,3.1],[5.55,1.9]]
 for(let i=0;i<3;i++)for(const [c,a] of columnas){
  const y=4.0+i*3.05
  k.caja(w,'cement',crema,c-a/2-.15,c+a/2+.15,y,y+1.25,0,X+.14)
  k.panel(w,'glass',cristal,c-a/2,c+a/2,y+1.25,y+2.7,X+.02)
  if(n){
   k.caja(w,'cement',gris,c-a/2-.2,c+a/2+.2,y+1.25,y+1.33,0,X+.2)
   const q=a>2.5?6:4;for(let j=0;j<=q;j++){const t=c-a/2+a*j/q;k.panel(w,'solid','#c9ccc8',t-.03,t+.03,y+1.33,y+2.7,X+.05)}
   if(fino)for(const h of [1.75,2.2])k.panel(w,'solid','#c9ccc8',c-a/2,c+a/2,y+h,y+h+.035,X+.05)
   if(c===.75)for(const t of [-.95,.95])k.caja(w,'cement',crema,c+t-.13,c+t+.13,y+1.25,y+2.75,0,X+.12)
  }
 }
 if(n)for(const c of [-1.75,-1.45,-1.15,2.65,2.95,3.25])k.caja(w,'ladrilloFoto','#87604f',c-.07,c+.07,3.95,H-.7,X,X+.12)
 k.caja(w,'cement',crema,-1,2.5,H-.55,H-.2,0,.4)
 k.relieve(w,'cement',crema,[[-1.1,H],[2.6,H],[2.6,H+.45],[1.75,H+.7],[1.55,H+1.25],[-.05,H+1.25],[-.25,H+.7],[-1.1,H+.45]],-.3,X+.16)
 for(const [a,e] of [[-L,-1.1],[2.6,L]])k.caja(w,'cement',crema,a,e,H,H+.18,-.35,X+.12)
 yield
 // Primer piso: dos locales con cortina enrollable, portón de hierro forjado y dos tiendas.
 for(const [a,e,c] of [[-6.6,-3.2,'#a9aeb0'],[-2.1,-.7,'#a9aeb0'],[3.2,4.1,'#65558f'],[4.9,6.3,'#a9aeb0']]){
  k.panel(w,'glass',negro,a,e,.1,2.7,X+.05);k.caja(w,'solid',c,a-.05,e+.05,2.65,3.15,X,X+.16)
  if(fino)for(let y=2.7;y<3.12;y+=.09)k.panel(w,'solid','#7f8486',a-.05,e+.05,y,y+.02,X+.17)
 }
 k.panel(w,'solid',negro,.1,1.7,.1,3.0,X+.05)
 if(fino)for(let i=0;i<7;i++)for(let j=0;j<6;j++)k.vara(w,'#d3d4cf',[.18+j*.24,.5+i*.35+(j%2?.09:0),X+.08],[.42+j*.24,.5+i*.35+(j%2?0:.09),X+.08],.014)
}

// ------------------------------------------------------------------ Teatro San Jorge
// Se dibuja con su portada completa, como estuvo hasta 2019: torre alta en la esquina con el aviso de bandera,
// torre menor al sur y pilastra central con relieve. Está cerrado y en obra; la valla y las cubiertas de lata son pasajeras.
const azul='#95afbf',azulHondo='#7b95a7',azulClaro='#a9c0cc',revoque='#d8c69c',encalado='#cfc5ae',rojo='#8f3428'
// Pintura caída: manchas del revoque amarillento, siempre las mismas.
function desconchado(k,w,c,t0,t1,y0,y1,s,cuantos,semilla){
 let a=semilla;const r=()=>(a=(a*16807)%2147483647)/2147483647
 for(let i=0;i<cuantos;i++){
  const x=t0+(t1-t0)*r(),y=y0+(y1-y0)*r(),R=.05+.2*r()**2,p=Array.from({length:6},(_,j)=>{const g=j*Math.PI/3+r()*.5,q=R*(.55+.7*r());return [Math.min(t1,Math.max(t0,x+Math.cos(g)*q)),Math.min(y1,Math.max(y0,y+Math.sin(g)*q*1.5))]})
  k.lamina(w,'cement',c,p,s)
 }
}
// Relieve de figuras y hojas: láminas levantadas sobre un fondo hundido.
function bajorrelieve(k,w,t0,t1,y0,y1,s,c,semilla,cuantas){
 let a=semilla;const r=()=>(a=(a*16807)%2147483647)/2147483647,W=t1-t0,H=y1-y0
 k.panel(w,'cement',c[0],t0,t1,y0,y1,s)
 for(let i=0;i<cuantas;i++){
  const x=t0+W*(.16+.68*((i%3+.25+.5*r())/3)),y=y0+H*(.1+.8*((Math.floor(i/3)+r())/Math.ceil(cuantas/3))),g=-1.1+2.2*r()+Math.PI/2,L=H*(.10+.10*r()),b=W*(.05+.06*r())
  const C=Math.cos(g),S=Math.sin(g),q=(u,v)=>[Math.min(t1-.03,Math.max(t0+.03,x+u*C-v*S)),Math.min(y1-.03,Math.max(y0+.03,y+u*S+v*C))]
  k.relieve(w,'cement',c[1+i%2],[q(-L,0),q(-L*.2,-b),q(L*.6,-b*.8),q(L,0),q(L*.6,b*.8),q(-L*.2,b)],s,s+.05+.05*r())
 }
}
// Ventana de hierro en cuadrícula; los vidrios faltantes quedan oscuros.
function reja(k,w,t0,t1,y0,y1,s,cols,filas,c='#7d8283',vidrio=cristal){
 k.panel(w,vidrio===negro?'solid':'glass',vidrio,t0,t1,y0,y1,s)
 if(!k.n)return
 const g=.028
 for(let i=0;i<=cols;i++){const t=t0+(t1-t0)*i/cols;k.panel(w,'solid',c,Math.max(t0,t-g),Math.min(t1,t+g),y0,y1,s+.04)}
 if(k.n===2)for(let j=0;j<=filas;j++){const y=y0+(y1-y0)*j/filas;k.panel(w,'solid',c,t0,t1,Math.max(y0,y-g),Math.min(y1,y+g),s+.045)}
}
function* dibujarSanJorge(k,p){
 const {n}=k,f=sanJorge,w={f,y:k.cota(f)-.1},fino=n===2,B=-.75
 const L=f.l/2,lat={f:sanJorgeNorte,y:w.y},M=sanJorgeNorte.l/2
 // Sala baja, muros del lote y cubierta oscura.
 const s=Math.sign(p.reduce((a,[x,z],i)=>a+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))
 for(let i=0;i<p.length;i++){
  const a=p[i],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]),c=s>0?frente(e,a):frente(a,e)
  if(l<.3||c.n[0]>.9||c.n[1]<-.9&&l>30)continue
  k.panel({f:c,y:w.y},'cement','#a99f8a',-l/2,l/2,-3.4,6,0)
 }
 // La cubierta empieza detrás de la portada: hasta el lindero asomaría como un alero.
 k.techoLibre([[914.6,8493.5],en(f,L-.1,-3.5),en(f,-L+.1,-3.5),...p.slice(p.findIndex(q=>q[0]===937))],w.y+5.95,'#62615c')
 yield
 // Costado de la Calle 14: muro ciego que baja de la torre a la sala con el borde de la cubierta.
 const perfil=[[-M,-3.6],[M,-3.6],[M,6],[-M+10.4,6],[-M+4.9,14],[-M+3.9,14.3],[-M+3.9,18],[-M,18]]
 k.lamina(lat,'cement',encalado,perfil,0)
 k.moldura(lat,'cement','#4a4a47',[[-M+4.4,14.35],[-M+10.5,6.12],[M,6.12]],[[-M+4.4,14.0],[-M+10.4,5.75],[M,5.75]],-.4,.14)
 if(n)k.lamina(lat,'cement','#d9d7d0',[[-M,-3.6],[M,-3.6],[M,2.4],[-M+22,2.7],[-M+12,3.4],[-M+4,3.9],[-M,3.6]],.03)
 if(fino){desconchado(k,lat,'#a8997c',-M,-M+4,3,17.5,.04,16,911);desconchado(k,lat,'#b0a68f',-M+6,M,-1,5.5,.045,22,417)}
 yield
 const torre=(t0,t1,alto,corn,fondoT)=>{
  const c=(t0+t1)/2,W=t1-t0
  k.panel(w,'cement',azul,t0,t1,-2.4,alto,0)
  for(const [t,l] of [[t0,-1],[t1,1]])if(!(l>0&&t>13))k.costado(w,'cement',l<0&&t<-13?encalado:azulHondo,[t,fondoT],[t,0],-2.4,alto,l,0)
  k.costado(w,'cement',encalado,[t0,fondoT],[t1,fondoT],5,alto,0,-1)
  k.techo(w,'cement','#6b6a64',[[t0,alto-.05,fondoT],[t1,alto-.05,fondoT],[t1,alto-.05,0],[t0,alto-.05,0]])
  k.caja(w,'cement',azulHondo,t0,t1,alto-.22,alto,fondoT,.06)
  if(!n)return
  const h=W/2
  for(const l of [-1,1]){
   const q=(x,y)=>l>0?[c+x,c+y]:[c-y,c-x]
   // Cornisa escalonada sólo sobre las dos alas; el eje sube liso.
   for(const [j,[y0,y1,z]] of [[corn-.55,corn-.3,.09],[corn-.3,corn,.14],[corn,corn+.16,.17]].entries())k.caja(w,'cement',j===1?azulClaro:azulHondo,...q(h*.36,h),y0,y1,0,z)
   // Marcos hundidos en escalera y estrías verticales.
   for(const [j,x] of [.30,.40,.50].entries())k.caja(w,'cement',j%2?azulClaro:azul,...q(h*x,h*x+.13),.25,corn-.55,0,.13-.035*j)
   k.caja(w,'cement',azulHondo,...q(h*.66,h*.70),.6,corn-1.1,0,.05);k.caja(w,'cement',azulHondo,...q(h*.94,h*.98),.6,corn-1.1,0,.05);k.caja(w,'cement',azulHondo,...q(h*.66,h*.98),corn-1.1,corn-.98,0,.05)
   const m=q(h*.5,h*.86),y0=corn+.75,y1=alto-.7
   if(y1-y0>.6)k.relieve(w,'cement',azulClaro,rect(...m,y0,y1),0,.07,[rect(m[0]+.12,m[1]-.12,y0+.12,y1-.12)])
   if(fino){desconchado(k,w,revoque,...q(h*.52,h),1.2,alto-.3,.055,Math.round(alto*3),Math.round(5471+l*99+c*13));desconchado(k,w,'#d2c4a2',...q(h*.72,h),corn+.2,alto-.3,.06,16,771+l)}
  }
 }
 torre(8.2,L,18,14.9,-3.9)
 yield
 torre(-L,-9.5,13.6,11.4,-4.2)
 yield
 // Ventanas de los ejes de las torres y portones tapiados.
 const c1=(8.2+L)/2,c2=(-L-9.5)/2
 for(const [c,vs] of [[c1,[[7.5,9.9],[3.9,6.7]]],[c2,[[6.9,8.8],[3.9,6.0]]]]){
  for(const [y0,y1] of vs){reja(k,w,c-.55,c+.55,y0,y1,.03,3,5,'#8d9290',negro);if(n)k.caja(w,'cement',azulHondo,c-.7,c+.7,y0-.14,y0,0,.14)}
  if(n){k.relieve(w,'cement',azulHondo,rect(c-1.1,c+1.1,-.2,3.2),0,.12,[rect(c-.9,c+.9,-.15,2.9)]);k.panel(w,'ladrilloFoto','#9a8273',c-.9,c+.9,-.4,2.0,.03);k.panel(w,'cement',azulHondo,c-.9,c+.9,2.0,2.9,.04)}
 }
 yield
 // Cuerpo central entre las torres.
 const eje=-.65,esp=t=>2*eje-t
 k.lamina(w,'cement',azul,[[-9.5,3.4],[8.2,3.4],[8.2,9.9],[4.0,9.9],[4.0,8.6],[esp(4.0),8.6],[esp(4.0),9.9],[-9.5,9.9]],B)
 k.techo(w,'cement','#77756e',[[-9.5,8.3,-5],[8.2,8.3,-5],[8.2,8.3,B],[-9.5,8.3,B]])
 k.techo(w,'cement','#55544f',[[-9.5,5.96,-10.6],[8.2,5.96,-10.6],[8.2,8.3,-5],[-9.5,8.3,-5]])
 k.techo(w,'cement','#55544f',[[8.2,5.96,-10.6],[L,5.96,-10.6],[L,14,-4.9],[8.2,14,-4.9]])
 k.techo(w,'cement','#55544f',[[8.2,14,-4.9],[L,14,-4.9],[L,14.2,-3.9],[8.2,14.2,-3.9]])
 k.cara({f:{o:en(f,8.2,0),d:[f.n[0],f.n[1]],n:[-f.d[0],-f.d[1]]},y:w.y},'cement',encalado,[[-10.6,5.9],[-3.9,5.9],[-3.9,14.2],[-4.9,14]],0)
 k.caja(w,'cement',azulHondo,4.0,8.2,9.72,9.95,B-.3,B+.1);k.caja(w,'cement',azulHondo,-9.5,esp(4.0),9.72,9.95,B-.3,B+.1);k.caja(w,'cement',azulHondo,esp(4.0),4.0,8.42,8.65,B-.3,B+.08)
 if(n)for(const l of [0,1]){
  const q=(a,e)=>l?[esp(e),esp(a)]:[a,e]
  reja(k,w,...q(4.35,5.75),4.4,7.4,B+.03,4,5,'#8d9290',l?negro:cristal);reja(k,w,...q(1.9,4.0),4.5,6.2,B+.03,6,3,'#8d9290',negro)
  k.caja(w,'cement',azulHondo,...q(1.8,5.85),4.28,4.42,B,B+.12)
  const m=q(5.0,7.85)
  k.relieve(w,'cement',azulClaro,rect(m[0]-.12,m[1]+.12,7.63,9.47),B,B+.1,[rect(...m,7.75,9.35)])
  bajorrelieve(k,w,...m,7.75,9.35,B+.02,['#8f8a7c','#a8a292','#99927f'],l?3301:7717,fino?15:3)
  if(fino)desconchado(k,w,revoque,...q(1.7,8.1),4.3,8.3,B+.018,46,l?1213:8821)
 }
 if(n)reja(k,w,-4.9,-4.1,7.2,7.95,B+.03,3,2,'#8d9290',negro)
 // Pilastra central escalonada, con puerta alta y relieve de hojas.
 for(const [h,y,z] of [[1.55,10.7,.14],[1.25,11.15,.24],[.95,11.6,.34]])k.caja(w,'cement',h===1.25?azulClaro:azul,eje-h,eje+h,3.9,y,B-.5,B+z)
 k.panel(w,'glass',negro,eje-.5,eje+.5,4.0,7.2,B+.37)
 if(n){k.panel(w,'solid','#6d7472',eje-.5,eje+.5,6.3,7.2,B+.4);for(const t of [-.5,-.02,.46])k.panel(w,'solid','#8d9290',eje+t,eje+t+.04,4.0,6.3,B+.4)
  bajorrelieve(k,w,eje-.55,eje+.55,7.7,10.8,B+.36,['#8f8a7c','#a8a292','#99927f'],5557,fino?15:3)}
 yield
 // Marquesina con el bastidor de la cartelera y, debajo, las tres rejas plegables del vestíbulo cerrado.
 const a=-7.7,e=6.4,F=-.1
 k.caja(w,'cement',azulHondo,a,e,3.35,3.9,B-1.4,F);k.panel(w,'cement',azulHondo,-9.5,8.2,-2,3.4,B)
 k.panel(w,'solid','#7c6b57',a,e,3.95,4.62,F-.06)
 if(n){
  for(let y=4.06;y<4.6;y+=.17)k.panel(w,'solid','#5b4d3f',a,e,y,y+.025,F-.045)
  for(let t=a;t<=e+.01;t+=fino?.78:2.35)k.panel(w,'solid','#a3a7a4',t-.02,t+.02,3.9,4.66,F-.03)
  for(const y of [3.9,4.62])k.panel(w,'solid','#a3a7a4',a,e,y,y+.045,F-.02)
  for(const [t0,t1] of [[-6.6,-3.4],[-2.5,1.2],[2.1,5.3]]){
   k.panel(w,'solid','#14181a',t0,t1,-.05,2.95,B+.03)
   k.caja(w,'cement',azul,t0-.35,t0,-.4,3.35,B,B+.2);k.caja(w,'cement',azul,t1,t1+.35,-.4,3.35,B,B+.2)
   const N=fino?14:5
   for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N;k.panel(w,'solid','#4e5557',t-.018,t+.018,0,2.95,B+.07)}
   if(fino)for(let i=0;i<N;i++){const t=t0+(t1-t0)*i/N,v=t+(t1-t0)/N;for(let j=0;j<4;j++){const y=.15+j*.7;k.vara(w,'#5b6365',[i%2?v:t,y,B+.09],[i%2?t:v,y+.7,B+.09],.011)}}
   for(const y of [.05,1.45,2.85])k.panel(w,'solid','#4e5557',t0,t1,y,y+.05,B+.075)
  }
 }
 yield
 // Aviso de bandera: lámina roja con canto claro y SAN JORGE en vertical por las dos caras.
 const t=c1,y0=10.5,y1=18.25,z0=.12,z1=1.12
 for(const l of [-1,1]){
  const cara={f:{o:en(f,t+l*.15,0),n:f.d.map(v=>v*l),d:l>0?[f.d[1],-f.d[0]]:[-f.d[1],f.d[0]]},y:w.y},x=l>0?[-z1,-z0]:[z0,z1]
  k.lamina(cara,'solid',rojo,[[x[0],y0+.35],[x[1],y0+.1],[x[1],y1],[x[0],y1]],0)
  if(n)[...'SAN JORGE'].forEach((h,i)=>{if(h!==' ')letrero(k,cara,palos,h,(x[0]+x[1])/2,y1-.86-i*.83,.68,.01,.07,'#e6e0cd')})
  if(fino)[...'SAN JORGE'].forEach((h,i)=>{if(h!==' ')letrero(k,cara,palosFinos,h,(x[0]+x[1])/2,y1-.86-i*.83+.02,.64,.07,.085,'#6a625a')})
 }
 k.panel(w,'solid','#d5cfbf',t-.15,t+.15,y0+.35,y1,z1);k.costado(w,'solid','#d5cfbf',[t-.15,z0],[t+.15,z0],y0+.1,y1,0,-1);k.techo(w,'solid','#d5cfbf',[[t-.15,y1,z0],[t+.15,y1,z0],[t+.15,y1,z1],[t-.15,y1,z1]])
 if(n){
  for(const y of [11.4,14.2,17.2])k.caja(w,'solid','#5b5f60',t-.04,t+.04,y,y+.08,0,z0)
  // TEATRO-CINE, letras de lámina paradas sobre el borde de la torre.
  k.caja(w,'solid','#5b5f60',8.6,L-.4,18.02,18.08,-.12,-.04)
  letrero(k,w,palos,'TEATRO-CINE',c1,18.08,.72,-.12,-.03,'#bcb6a6',{sep:.055})
 }
}

// ------------------------------------------------------------------ Teatro México (Universidad Central)
const barro=['#b08a68','#a57a5c','#b7937a','#96765c'],barroRojo=['#b5745a','#a8664f'],junta='#5a4638',arenisca=['#dccfab','#d5c69f','#e2d7b8'],viga='#a8a393'
// Una pieza de barro prehispánica: 0 greca en espiral, 1 mascarón, 2 bigornia.
function pieza(k,w,tipo,t,y,a,h,s,c){
 k.panel(w,'solid',c,t+.02,t+a-.02,y+.02,y+h-.02,s)
 const q=(x0,x1,y0,y1,d)=>k.panel(w,'solid',d?junta:'#c9a884',t+a*x0,t+a*x1,y+h*y0,y+h*y1,s+.012)
 if(tipo===0){q(.14,.86,.80,.88,1);q(.78,.86,.14,.80,1);q(.14,.78,.14,.22,1);q(.14,.22,.22,.64,1);q(.22,.62,.56,.64,1);q(.54,.62,.36,.56,1)}
 else if(tipo===1){k.cara(w,'solid',junta,[[t+a*.12,y+h*.72],[t+a*.88,y+h*.72],[t+a*.70,y+h*.88],[t+a*.30,y+h*.88]],s+.012);q(.42,.58,.46,.72,1);q(.24,.42,.60,.68,1);q(.58,.76,.60,.68,1);q(.22,.78,.14,.24,0)}
 else{q(.14,.86,.80,.88,1);q(.14,.86,.12,.20,1);q(.38,.62,.40,.60,1);q(.14,.30,.46,.54,1);q(.70,.86,.46,.54,1)}
}
function* dibujarMexico(k,p){
 const {n}=k,f=mexico,w={f,y:k.altura(...en(f,0,1))+.17},fino=n===2,M=13.1,F=-5.2,J=-.9
 const s=Math.sign(p.reduce((a,[x,z],i)=>a+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))
 for(let i=0;i<p.length;i++){
  const a=p[i],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]),c=s>0?frente(e,a):frente(a,e)
  if(l<.3||c.n[1]<-.9&&c.o[1]<7736)continue
  k.panel({f:c,y:w.y},'cement',c.n[0]>.8?'#e6e4de':'#b3aa9b',-l/2,l/2,-1.4,11.4,0)
  if(n&&c.n[0]>.8)k.panel({f:c,y:w.y},'ladrilloFoto',ladrillo,-l/2,l/2,10.5,11.4,.03)
 }
 k.techoLibre(huellas[2220611132][0],w.y+11.35,'#8d949a')
 // Volumen de la fachada: remate liso, franja, paño de barro y viga; todo vuela sobre la entrada.
 k.caja(w,'cement',viga,-M,M,9.0,12.5,-9,-.25);k.costado(w,'cement',viga,[M,-9],[-M,-9],11.3,12.5,0,-1)
 k.caja(w,'cement',viga,-M,M,8.95,9.4,-.3,-.02);k.panel(w,'solid',junta,-M,M,4.42,8.95,-.16)
 k.caja(w,'cement','#b3ae9e',-M,M,3.45,4.42,-6,0)
 for(const l of [-1,1])k.costado(w,'cement',l<0?'#e6e4de':'#b3aa9b',[l*M,-6],[l*M,-.16],-1.4,9.4,l,0)
 yield
 // Paño de 62 por 9 piezas. A media distancia, franjas de color.
 const C=62,R=9,a=2*M/C,h=4.42/R
 let r=7919;const al=()=>(r=(r*16807)%2147483647)/2147483647
 if(fino)for(let j=0;j<R;j++){
  for(let i=0;i<C;i++){const t=-M+i*a,rojiza=t>3.0&&t<6.7,c=rojiza?barroRojo:barro;pieza(k,w,(i+j)%2?1:j%2?2:0,t,4.47+j*h,a,h,-.1,c[Math.floor(al()*c.length)])}
  if(j%3===2)yield
 }
 else for(let j=0;j<R;j++)for(let i=0;i<(n?12:1);i++){const A=2*M/(n?12:1),t=-M+i*A;k.panel(w,'solid',n&&i>6&&i<9?barroRojo[j%2]:barro[(i*3+j)%4],t,t+A,4.5+j*h,4.44+(j+1)*h,-.1)}
 yield
 // Cajas de piedra a los lados de la entrada, claraboya corrida y fondo del vestíbulo.
 const cajas=[[-M+.5,-6.4],[4.8,M-.3]]
 for(const [t0,t1] of cajas){
  k.panel(w,'cement',arenisca[0],t0,t1,-1.4,3.05,J)
  k.costado(w,'cement',arenisca[1],t0<0?[t1,F]:[t0,F],t0<0?[t1,J]:[t0,J],-1.4,3.05,t0<0?1:-1,0)
  k.costado(w,'cement',arenisca[1],t0<0?[t0,F]:[t1,F],t0<0?[t0,J]:[t1,J],-1.4,3.05,t0<0?-1:1,0)
  k.caja(w,'cement','#5d574c',t0-.1,t1+.1,3.0,3.1,F,J+.15);k.panel(w,'glass',cristal,t0,t1,3.1,3.45,J+.02)
  if(n)for(let t=t0;t<=t1+.01;t+=(t1-t0)/5)k.panel(w,'solid','#3d3b36',t-.04,t+.04,3.1,3.45,J+.05)
  if(fino)for(let j=0;j<5;j++)for(let t=t0+(j%2)*.5;t<t1-.55;t+=1.02)if(al()>.45)k.panel(w,'cement',arenisca[1+Math.floor(al()*2)],t+.02,Math.min(t1,t+1.0),.05+j*.6,.62+j*.6,J+.012)
 }
 k.panel(w,'cement',arenisca[1],-6.4,4.8,-1.4,3.45,F);k.fondo(w,'cement','#cfc8b6',[[-M,3.45,F],[M,3.45,F],[M,3.45,-.02],[-M,3.45,-.02]])
 k.panel(w,'glass',negro,-4.1,4.5,-.5,2.75,F+.06);k.panel(w,'glass',cristal,-4.3,4.7,2.95,3.4,F+.05)
 if(n){
  for(let i=0;i<=8;i++){const t=-4.1+8.6*i/8,g=i%2?.03:.05;k.caja(w,'solid','#b9bbb8',t-g,t+g,-.5,2.75,F+.06,F+.13)}
  for(const y of [1.05,2.72])k.panel(w,'solid','#b9bbb8',-4.1,4.5,y,y+.07,F+.12)
  // Carteleras: una en el fondo y otra en el costado de la taquilla.
  const costado={f:{o:en(f,4.8,-3.2),d:[-f.n[0],-f.n[1]],n:[-f.d[0],-f.d[1]]},y:w.y}
  for(const [q,t] of [[w,-5.3],[costado,0]]){const z=q===w?F:0;k.caja(q,'solid','#2c2a28',t-.48,t+.48,.75,2.2,z,z+.07);k.panel(q,'solid','#8c8f88',t-.41,t+.41,.82,2.13,z+.075);k.panel(q,'solid','#b8563c',t-.33,t+.33,1.45,2.05,z+.085);k.panel(q,'solid','#e4dcc6',t-.33,t+.33,.9,1.35,z+.085)}
  // Reja forjada de la taquilla: cuadros, círculos y rombos.
  k.panel(w,'solid','#1c1d1c',6.9,8.25,-.2,2.95,J+.03)
  for(const [t0,t1] of [[6.9,6.96],[7.55,7.61],[8.19,8.25]])k.panel(w,'solid','#a9aca6',t0,t1,-.2,2.95,J+.08)
  if(fino){
   for(const y of [.05,.75,1.12,1.88,2.25,2.85])k.panel(w,'solid','#a9aca6',6.9,8.25,y,y+.03,J+.08)
   for(const t of [7.25,7.9]){k.moldura(w,'solid','#a9aca6',arco(t,1.5,.3,.3,0,360,12),arco(t,1.5,.27,.27,0,360,12),J,J+.085,true,true);for(const y of [.4,2.55])k.relieve(w,'solid','#a9aca6',rect(t-.2,t+.2,y-.2,y+.2),J+.05,J+.08,[rect(t-.17,t+.17,y-.17,y+.17)])}
  }
  // Luces del cielo raso.
  for(let i=0;i<(fino?7:4);i++)for(const z of [-1.6,-3.8]){const t=-5.4+i*(fino?1.55:3.1);k.fondo(w,'difusorVirrey','#f2ead6',[[t-.1,3.44,z-.1],[t+.1,3.44,z-.1],[t+.1,3.44,z+.1],[t-.1,3.44,z+.1]])}
 }
 yield
 // Piso de tableta roja con cintas claras, a ras del andén.
 const q=(t,z,e=.225)=>{const p=en(f,t,z);return [t,k.altura(p[0],p[1])+e-w.y,z]}
 for(let i=0;i<5;i++){const t=-6.4+i*2.24;k.techo(w,'pavers','#a5563f',[q(t,F),q(t+2.24,F),q(t+2.24,-.1),q(t,-.1)]);if(n)k.techo(w,'solid','#c8bfae',[q(t+1.1,F,.235),q(t+1.17,F,.235),q(t+1.17,-.1,.235),q(t+1.1,-.1,.235)])}
 if(!n)return
 // Letreros: TEATRO MÉXICO en bronce sobre la viga y el escudo de la universidad arriba.
 letrero(k,w,romanas,'TEATRO MÉXICO',0,3.72,.36,.005,.05,'#b8924a',{sep:.05,mayor:1.28})
 letrero(k,w,romanas,'UNIVERSIDAD',.2,11.0,.38,-.245,-.19,'#5d5578',{sep:.03})
 letrero(k,w,romanas,'CENTRAL',.2,10.48,.38,-.245,-.19,'#5d5578',{sep:.03})
 for(let i=0;i<4;i++){
  const A=i*Math.PI/2,g=(u,v)=>[.2+u*Math.cos(A)-v*Math.sin(A),12.0-.02+(u*Math.sin(A)+v*Math.cos(A))*.88]
  k.relieve(w,'solid','#5f7f52',[g(.17,-.07),g(.26,-.17),g(.40,-.19),g(.43,-.12),g(.62,0),g(.43,.12),g(.40,.19),g(.26,.17),g(.17,.07)],-.245,-.2)
  if(fino){const B=A+Math.PI/4,o=(u,v)=>[.2+u*Math.cos(B)-v*Math.sin(B),11.98+(u*Math.sin(B)+v*Math.cos(B))*.88];k.moldura(w,'solid','#4f6f45',Array.from({length:9},(_,j)=>{const x=j*Math.PI/4;return o(.27+Math.cos(x)*.13,Math.sin(x)*.07)}),Array.from({length:9},(_,j)=>{const x=j*Math.PI/4;return o(.27+Math.cos(x)*.09,Math.sin(x)*.04)}),-.245,-.2,true,true)}
 }
 k.relieve(w,'solid','#8c2f35',arco(.2,11.98,.12,.11,0,360,12).slice(0,-1),-.245,-.18)
 yield
 // Muro bajo de piedra amarilla del parqueadero vecino, con sus óculos y la viga gris del portón.
 const v={f:tapia,y:k.cota(tapia)-.2},L=tapia.l/2
 for(const [t0,t1] of tramosTapia){k.caja(v,'cement','#d8bd82',t0,t1,-.9,2.55,-.3,0);if(fino)for(let j=0;j<4;j++)for(let t=t0+(j%2)*.3;t<t1-.5;t+=.62)if(al()>.5)k.panel(v,'cement',['#cda96b','#e2cd9c','#c99f63'][Math.floor(al()*3)],t+.01,t+.6,.02+j*.62,.62+j*.62,.012)}
 k.caja(v,'cement','#77756e',-L,L,2.55,3.1,-.45,.15)
 for(const t of [-L+1.1,-L+2.8,-L+4.5]){k.moldura(v,'cement','#cbb27c',arco(t,1.45,.62,.47,0,360,14),arco(t,1.45,.5,.36,0,360,14),0,.06,true);k.lamina(v,'solid',negro,arco(t,1.45,.5,.36,0,360,14).slice(0,-1),.03)}
}

// ------------------------------------------------------------------ Teatro Municipal Jorge Eliécer Gaitán
const piedra='#d3c6ab',piedraSombra='#bfb196',bronce='#4a4138',bronceClaro='#8d8370',marmol='#8f7760'
function* dibujarGaitan(k,p){
 const {n}=k,f=gaitan,w={f,y:k.altura(...en(f,.9,1))+.17},fino=n===2,E=.9,L=f.l/2-.05,F=-6.4
 const s=Math.sign(p.reduce((a,[x,z],i)=>a+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0))
 for(let i=0;i<p.length;i++){
  const a=p[i],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]),c=s>0?frente(e,a):frente(a,e)
  if(l<.3||c.n[0]>.9&&c.o[0]>1690)continue
  k.panel({f:c,y:w.y},'cement','#b5ab96',-l/2,l/2,-2,13.4,0)
 }
 k.techoLibre(huellas[2220606979][0],w.y+13.3,'#8b857b')
 // Cubierta roja de la sala, a dos aguas.
 {const v={f:{o:[1670,7647.4],d:[1,0],n:[0,1]},y:w.y},A=16.5,B=15.6
  k.techo(v,'cement','#8b5f57',[[-A,13.4,B],[A,13.4,B],[A,16.6,0],[-A,16.6,0]]);k.techo(v,'cement','#7f554e',[[-A,16.6,0],[A,16.6,0],[A,13.4,-B],[-A,13.4,-B]])
  for(const l of [-1,1]){const c={f:{o:[1670+l*A,7647.4],d:[0,-l],n:[l,0]},y:w.y};k.cara(c,'cement','#b5ab96',[[-B,13.3],[B,13.3],[0,16.6]],0)}}
 yield
 // Cuerpo alto de piedra: alas, dos machones y cinco calles entre pilastras.
 const cx=i=>E+3.75*i,ala=-.55,calle=-.6,alto=20
 for(const [a,e,y,z,D] of [[-L,-13.9,15.5,ala,-3.2],[-13.9,-7.9,alto,0,-7],[9.7,15.7,alto,0,-7],[15.7,L,15.5,ala,-3.2]]){
  k.caja(w,'cement',piedra,a,e,3.9,y,D,z);k.costado(w,'cement',piedraSombra,[a,D],[e,D],12,y,0,-1)
 }
 k.panel(w,'cement',piedra,-7.9,9.7,4.15,19,calle);k.techo(w,'cement','#8b857b',[[-7.9,18.9,-7],[9.7,18.9,-7],[9.7,18.9,calle],[-7.9,18.9,calle]]);k.costado(w,'cement',piedraSombra,[-7.9,-7],[9.7,-7],12,19,0,-1)
 for(let i=-2;i<2;i++){
  const c=cx(i+.5)
  for(const [h,y,z] of [[.93,20.1,-.05],[.68,20.4,.08],[.40,20.75,.2]])k.caja(w,'cement',h===.68?piedraSombra:piedra,c-h,c+h,4.2,y,h===.93?-1.6:calle,z)
 }
 if(n)for(const c of [-10.9,12.7])for(const q of [-.34,0,.34])k.caja(w,'cement',piedraSombra,c+q-.09,c+q+.09,6.6,alto,0,.09)
 yield
 // Ventanas, tres relieves y máscara en cada calle.
 for(let i=-2;i<=2;i++){
  const c=cx(i),t0=c-.93,t1=c+.93
  k.panel(w,'glass',cristal,t0,t1,7.4,10.3,calle+.03)
  if(!n){k.panel(w,'cement','#a99c82',t0,t1,10.7,18.3,calle+.03);continue}
  for(let j=0;j<=3;j++){const t=t0+(t1-t0)*j/3;k.panel(w,'solid','#5d523f',Math.max(t0,t-.045),Math.min(t1,t+.045),7.4,10.3,calle+.07)}
  for(let j=0;j<=4;j++){const y=7.4+2.9*j/4;k.panel(w,'solid','#5d523f',t0,t1,Math.max(7.4,y-.035),Math.min(10.3,y+.035),calle+.075)}
  k.caja(w,'cement',piedraSombra,t0,t1,10.3,10.62,calle,calle+.14)
  for(let j=0;j<3;j++){
   const y=10.75+j*2.05
   bajorrelieve(k,w,t0,t1,y,y+1.78,calle+.03,['#a1937a','#cdbf9f','#b7a88a'],3000+i*97+j*1301+400,fino?12:3)
   for(const q of [1.80,1.90,2.0])k.caja(w,'cement',piedraSombra,t0,t1,y+q-.025,y+q+.025,calle,calle+.09)
  }
  // Máscara de teatro: óvalo con melena, ojos y boca.
  const m=arco(c,17.75,.52,.62,0,360,fino?14:8).slice(0,-1);k.relieve(w,'cement','#b7a88a',m,calle,calle+.14)
  if(fino){
   for(let j=0;j<8;j++){const g=(20+j*20)*Math.PI/180;k.relieve(w,'cement',j%2?'#a1937a':'#cdbf9f',arco(c+Math.cos(g)*.4,17.75+Math.sin(g)*.5,.17,.17,0,360,6).slice(0,-1),calle+.05,calle+.2)}
   k.relieve(w,'cement','#cdbf9f',arco(c,17.62,.3,.42,0,360,10).slice(0,-1),calle+.14,calle+.24)
   for(const [x,y,a,b] of [[-.12,17.75,.06,.04],[.12,17.75,.06,.04],[0,17.4,.12,(i&1)?.05:.08]])k.lamina(w,'solid','#5f5442',arco(c+x,y,a,b,0,360,8).slice(0,-1),calle+.25)
  }
 }
 yield
 // Alas: columna de ventanas de bloque de vidrio, y pendones de la programación en la del sur.
 for(const c of [-16.5,17.6])for(const [y0,y1] of [[4.5,6.3],[6.65,8.4],[8.75,10.4],[10.75,12.3],[12.65,14.1]]){
  k.panel(w,'glass','#8fa3a3',c-.85,c+.85,y0,y1,ala+.03)
  if(n){k.relieve(w,'cement',piedraSombra,rect(c-.97,c+.97,y0-.1,y1+.1),ala,ala+.08,[rect(c-.85,c+.85,y0,y1)])
   if(fino){for(let j=1;j<6;j++)k.panel(w,'solid','#b9c0ba',c-.85+j*.283-.012,c-.85+j*.283+.012,y0,y1,ala+.05);for(let y=y0+.28;y<y1-.05;y+=.28)k.panel(w,'solid','#b9c0ba',c-.85,c+.85,y-.012,y+.012,ala+.055)}}
 }
 if(n){
  for(const [t,a,b,c2] of [[-18.55,'#2a2530','#b5463a','#d8c9a0'],[-14.75,'#dfc8a2','#b9603f','#5a6d86']]){
   k.caja(w,'solid',a,t-.72,t+.72,4.7,10.6,ala,ala+.12);k.panel(w,'solid',b,t-.56,t+.56,7.1,9.6,ala+.13);k.panel(w,'solid',c2,t-.56,t+.56,5.6,6.6,ala+.13);k.lamina(w,'solid',c2,arco(t,8.35,.4,.75,0,360,10).slice(0,-1),ala+.14)
  }
  // Celosía de concreto y ventanita de bloque del machón sur.
  k.panel(w,'solid','#574a3b',-13.35,-12.65,7.5,9.0,.03);for(let i=0;i<4;i++)k.panel(w,'cement',piedra,-13.38+i*.235,-13.31+i*.235,7.5,9.0,.06);for(let j=0;j<5;j++)k.panel(w,'cement',piedra,-13.35,-12.65,7.47+j*.37,7.54+j*.37,.065)
 }
 yield
 // Primer piso en mármol: galería, vitrina, vestíbulo hundido y taquillas.
 const V0=-8.6,V1=10.4
 for(const [a,e,z] of [[-L,-13.9,ala+.1],[-13.9,V0,.06],[V1,15.7,.06],[15.7,L,ala+.1]]){k.panel(w,'cement',marmol,a,e,-1.6,3.9,z);k.panel(w,'cement','#6d5a48',a,e,-1.6,.35,z+.03)}
 for(const [t,l] of [[V0,1],[V1,-1]])k.costado(w,'cement',marmol,[t,F],[t,.06],-1.6,3.9,l,0)
 k.panel(w,'cement',marmol,V0,V1,-1.6,4.2,F);k.fondo(w,'cement','#d9d2c2',[[V0,4.15,F],[V1,4.15,F],[V1,4.15,.3],[V0,4.15,.3]])
 k.caja(w,'solid',bronce,V0,V1,2.85,3.95,F,F+.25);for(const [t,l] of [[V0,1],[V1,-1]])k.costado(w,'solid',bronce,[t+l*.2,F],[t+l*.2,.1],2.85,3.95,l,0)
 k.panel(w,'solid','#1c1a18',-17.5,-15.4,-.7,3.1,ala+.15);k.panel(w,'glass',negro,-13.4,-10.2,.45,3.1,.1);k.panel(w,'glass',negro,11.6,15.2,.45,3.1,.1);k.panel(w,'glass',negro,16.3,18.9,.2,3.1,ala+.15)
 if(n){
  for(let y=3.0;y<3.9;y+=.2)k.caja(w,'solid',bronceClaro,V0,V1,y,y+.07,F+.25,F+.31)
  // Puertas de madera con ojo de buey y zócalo de latón, en cuatro grupos.
  for(let i=0;i<4;i++){
   const g=V0+.75+i*4.5
   k.caja(w,'solid','#c2a468',g-.05,g+3.85,-.7,2.55,F,F+.04)
   for(let j=0;j<4;j++){
    const t=g+j*.95;k.panel(w,'solid',j%2?'#80502f':'#895735',t+.02,t+.93,-.7,2.5,F+.07)
    k.panel(w,'solid','#b79a58',t+.06,t+.89,-.65,.28,F+.08);k.lamina(w,'glass',negro,arco(t+.475,1.7,.17,.2,0,360,fino?12:6).slice(0,-1),F+.085)
    if(fino)k.moldura(w,'solid','#c2a468',arco(t+.475,1.7,.21,.24,0,360,12),arco(t+.475,1.7,.17,.2,0,360,12),F,F+.09,true,true)
   }
  }
  // Taquillas en la pared del norte.
  const c={f:{o:en(f,V1,-3.3),d:[-f.n[0],-f.n[1]],n:[-f.d[0],-f.d[1]]},y:w.y}
  for(let i=0;i<4;i++){const t=-2.2+i*1.3;k.caja(c,'solid','#74492c',t-.08,t+1.1,.95,2.35,0,.1);k.panel(c,i===2?'difusorVirrey':'glass',i===2?'#e8dcbc':negro,t+.04,t+.98,1.07,2.23,.11);k.caja(c,'solid','#74492c',t-.08,t+1.1,.85,.95,0,.3)}
  // Reja y nombre de la galería; pantalla de la vitrina y placa del teatro.
  if(fino)for(let i=0;i<8;i++)k.panel(w,'solid','#a08a5a',-17.45+i*.28,-17.41+i*.28,-.6,3.0,ala+.19)
  k.caja(w,'cement',bronce,-18,-14.9,3.25,3.4,ala,ala+.35);letrero(k,w,romanas,'GALERIA',-16.45,3.42,.4,ala+.2,ala+.28,'#d9c99c',{sep:.1})
  k.panel(w,'solid','#2f6d74',-12.7,-10.9,.8,2.6,.13);k.lamina(w,'solid','#7fb7a0',[[-12.5,.95],[-11.4,.95],[-11.0,2.4],[-12.0,2.1]],.14)
  k.caja(w,'solid','#5b5a4c',-9.75,-8.85,2.15,3.05,.06,.12);k.lamina(w,'solid','#b8a566',arco(-9.3,2.65,.2,.25,0,360,10).slice(0,-1),.13)
 }
 yield
 const q=(t,z,e=.225)=>{const p=en(f,t,z);return [t,k.altura(p[0],p[1])+e-w.y,z]}
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){const t=V0+i*3.8,z=F+j*3.2,A=j?0:z+3.2;k.techo(w,'paving','#d6ccb8',[q(t,z),q(t+3.8,z),q(t+3.8,A),q(t,A)])}
 if(fino)for(const z of [-5.4,-1.2])k.techo(w,'solid','#5b5048',[q(V0+.6,z,.236),q(V1-.6,z,.236),q(V1-.6,z+.22,.236),q(V0+.6,z+.22,.236)])
 yield
 // Marquesina de puntas redondas: tubos de bronce, tablero blanco de letras movibles y cielo raso con luces.
 const A=-11.6,Z=13.4,y0=4.2,y1=6.1,P=3.6,r=1.0,pts=[[A,0],[A,P-r],...arco(A+r,P-r,r,r,180,90,n?4:2).slice(1),...arco(Z-r,P-r,r,r,90,0,n?4:2),[Z,0]]
 const banda=(m,c,a,e,g)=>{for(let i=0;i<pts.length-1;i++){const [t,u]=pts[i],[v,x]=pts[i+1],L=Math.hypot(v-t,x-u)||1,nt=-(x-u)/L,ns=(v-t)/L;if(L<.01)continue;k.costado(w,m,c,[t+nt*g,u+ns*g],[v+nt*g,x+ns*g],a,e,nt,ns)}}
 banda('solid',bronce,y0,y1,0)
 for(let i=1;i<pts.length-2;i++){k.techo(w,'cement','#6b645a',[[E,y1,0],[pts[i][0],y1,pts[i][1]],[pts[i+1][0],y1,pts[i+1][1]]]);k.fondo(w,'cement','#ded8ca',[[E,y0,0],[pts[i][0],y0,pts[i][1]],[pts[i+1][0],y0,pts[i+1][1]]])}
 k.techo(w,'cement','#6b645a',[[E,y1,0],[pts[0][0],y1,0],[pts[1][0],y1,pts[1][1]]]);k.fondo(w,'cement','#ded8ca',[[E,y0,0],[A,y0,0],[A,y0,P-r]]);k.techo(w,'cement','#6b645a',[[E,y1,0],[Z,y1,P-r],[Z,y1,0]]);k.fondo(w,'cement','#ded8ca',[[E,y0,0],[Z,y0,P-r],[Z,y0,0]])
 k.panel(w,'difusorVirrey','#e9ebe8',-8.1,9.9,4.5,5.85,P+.02)
 if(n){
  for(let i=0;i<5;i++){const y=4.55+i*.27;for(const [a,e] of [[A+r,-8.15],[9.95,Z-r]])k.caja(w,'solid',bronceClaro,a,e,y,y+.11,P-.02,P+.09);for(const [c,g0,g1] of [[A+r,180,90],[Z-r,90,0]]){const u=arco(c,P-r,r+.05,r+.05,g0,g1,4);for(let j=0;j<4;j++){const [t,v]=u[j],[x,z]=u[j+1];k.costado(w,'solid',bronceClaro,[t,v],[x,z],y,y+.11,(t+x)/2-c,(v+z)/2-P+r)}}}
  banda('solid','#2f2a25',y0,y0+.2,.05);banda('solid','#2f2a25',y1-.15,y1+.03,.07)
  for(let i=1;i<5;i++)k.panel(w,'solid','#7d8180',-8.1,9.9,4.5+i*.27-.008,4.5+i*.27+.008,P+.03)
  if(fino)for(let i=0;i<=30;i++)k.panel(w,'solid','#9da19f',-8.1+i*.6-.008,-8.1+i*.6+.008,4.5,5.85,P+.028)
  letrero(k,w,palos,'HOY',-7.3,5.3,.44,P+.03,P+.05,'#1f2022',{sep:.1});letrero(k,w,palos,'GALA DANZA MAYOR',1.6,4.95,.44,P+.03,P+.05,'#1f2022',{sep:.42})
  // El nombre, en letras de lámina paradas sobre el borde.
  letrero(k,w,palosMedios,'TEATRO MUNICIPAL JORGE ELIECER GAITAN',1.3,6.22,.72,P-.35,P-.22,'#e3d3a8',{sep:.075});k.caja(w,'solid','#3b352e',-9.6,12.2,6.13,6.2,P-.4,P-.18)
  for(let i=0;i<(fino?9:5);i++)for(const z of [.9,2.5]){const t=-9.6+i*(fino?2.6:5.2);k.fondo(w,'difusorVirrey','#f4ecd8',[[t-.12,y0-.01,z-.12],[t+.12,y0-.01,z-.12],[t+.12,y0-.01,z+.12],[t-.12,y0-.01,z+.12]])}
  for(const t of [-9.6,11.4]){k.vara(w,'#4a4540',[t,6.1,2.2],[t+.35,11.6,3.4],.045);k.globo(w,t+.35,11.65,3.41,.08,'#4a4540','solid')}
 }
}

// Bolardos cónicos negros del borde del andén norte, donde no hay plazoleta.
const bolardos=[1849,1855.4,1861.8,1868.2,1874.6,1881,1887.4].map(x=>[x,7718.5+(x-1865.5)*(x<1865.5?.0847:.0716)])
export const bolardosTeatros=bolardos
export function* dibujar(b,t,n,datos,altura,T){
 if(!predios[t.id])return
 const k=taller(b,altura,T,n),anillo=new Map(datos[1].map(p=>[p[0],p[3]]))
 k.techoLibre=(p,y,c)=>{for(const q of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[])){const v=q.map(i=>[p[i][0],y-altura(...p[i]),p[i][1]]);const [a,e,r]=v,g=(e[2]-a[2])*(r[0]-a[0])-(e[0]-a[0])*(r[2]-a[2]);b.face('cement',g<0?v.reverse():v,c,v.flatMap(([x,,z])=>[x%100*.5,z%100*.5]))}}
 if(t.id==='7_30'){
  if(anillo.has(2220607017))yield* dibujarFaenza(k)
  if(anillo.has(2220607018))yield* dibujarBogota(k)
  if(anillo.has(2220606979))yield* dibujarGaitan(k,anillo.get(2220606979))
 }
 if(t.id==='4_34'&&anillo.has(2219869792))yield* dibujarSanJorge(k,anillo.get(2219869792))
 if(t.id==='7_31'){
  const p=anillo.get(2220611105);if(p)yield* dibujarEsquina(k,p)
  if(anillo.has(2220611132))yield* dibujarMexico(k,anillo.get(2220611132))
  if(n)for(const [x,z] of bolardos)b.rod('solid','#26292a',[x,.2,z],[x,.75,z],.13,.2,n===2?8:5)
 }
}
// Para la prueba: letrero, color de la letra, color de la placa, frente y ancho real en metros.
export const letrerosTeatros=[
 ['FAENZA','#e0d8bf','#cbbf96',faenza,[2.8,4.6]],['TEATRO DE BOGOTÁ','#c9ad6d','#6b4632',bogota,[3.6,6]],
 ['TEATRO-CINE','#bcb6a6',null,sanJorge,[4,5.8]],
 ['TEATRO MÉXICO','#b8924a','#b3ae9e',mexico,[3.4,5.2]],['UNIVERSIDAD CENTRAL','#5d5578',viga,mexico,[3,4.6]],
 ['JORGE ELIÉCER GAITÁN','#e3d3a8',null,gaitan,[17,21.5]],['Cartelera del Gaitán','#1f2022','#e9ebe8',gaitan,[12,18]]
]
