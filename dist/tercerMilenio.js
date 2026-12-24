// Parque Tercer Milenio: eje de ladrillo, canchas, pista de trote, patinódromo, bicicrós, patinaje de calle, juegos, taludes
// con graderías, porterías y arboleda. Planta en tercerMilenioDatos.js.
// El lindero y las mallas de las canchas son datos de source/predios/cerramientos/tercerMilenio.json.
import {pisos,colores,canchas,bmx,patines,pista,fuentes,techos,gradas,materas,jardineras,plazaAzul,arboles,lindero,trote,senderos,gastados,vaso,islas,triples,postes,bancas,oscuros} from './tercerMilenioDatos.js'
import {tools} from './parquesSalitre.js'
import {taller as piezas,abecedario,letrero} from './patrimonioCentroPiezas.js'
import {cargarPagina} from './relieve.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,atan2,abs}=Math
export const celdasMilenio=['4_36','4_37','5_36','5_37']
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const largo=(a,b)=>hypot(b[0]-a[0],b[1]-a[1]),mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],medio=r=>r.reduce(([x,z],q)=>[x+q[0]/r.length,z+q[1]/r.length],[0,0])
export function dentro(x,z,r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
// Casetas de Catastro que ya no están o que aquí llevan su techo de verdad.
const demolidos={'4_36':[2219877890,2219877891,2219877892,2219877893,2219877894,2219877895],'4_37':[2219881990],'5_36':[2220144136,2220144137,2220144138],'5_37':[2220148235]}
// Casetas cerradas: chocan con su huella.
const cerradas=techos.map((t,i)=>[4200000101+i,...t]).filter(t=>t[4])
const mias=new Set(cerradas.map(t=>t[0]))
export const sustituye=id=>mias.has(id)

// Recorta el lindero al cuadro de la celda (Sutherland y Hodgman).
function recortar(r,id){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
 for(const [e,v,s] of [[0,x0,1],[0,x0+256,-1],[1,z0,1],[1,z0+256,-1]]){
  const o=[];r.forEach((a,k)=>{const b=r[(k+1)%r.length],A=(a[e]-v)*s>=0,B=(b[e]-v)*s>=0;if(A)o.push(a);if(A!==B)o.push(mezcla(a,b,(v-a[e])/(b[e]-a[e])))});r=o
 }
 return r.map(p=>[...p])
}
export function arboladoOnce(id,d){
 const fuera=demolidos[id];if(!fuera||d[2].some(q=>q[3]==='milenio'))return
 d[1]=d[1].filter(p=>!fuera.includes(p[0]))
 // Prados, canchas, senderos y pista del mapa salen: el parque trae los suyos. El prado lo pone
 // el piso base de la celda (pradoBase): el contorno sólo queda para el mapa.
 d[2]=d[2].filter(([tipo,r])=>{
  let n=0,N=0
  if(tipo<6&&r.length>2){ // superficies: por su interior, que el borde de varias es el mismo lindero
   const X=r.map(p=>p[0]),Z=r.map(p=>p[1]),x0=min(...X),z0=min(...Z),w=max(...X)-x0,f=max(...Z)-z0
   for(let i=0;i<12;i++)for(let j=0;j<12;j++){const x=x0+(i+.5)*w/12,z=z0+(j+.5)*f/12;if(dentro(x,z,r)){N++;n+=dentro(x,z,lindero)}}
   if(N)return n<N*.6
  }
  for(let k=1;k<=r.length;k++)for(const t of [.25,.75])n+=dentro(...mezcla(r[k-1],r[k%r.length],t),lindero)
  return n<r.length*.9
 })
 d[2].push([1,recortar(lindero,id),'mapa','milenio']);d[0].tonoPasto??=0x99d49d
 d[3]=d[3].filter(([x,z])=>!dentro(x,z,lindero))
 for(const a of arboles)if(celdaDe(a[0],a[1])===id&&lomo(a[0],a[1])<.2&&!duro(a[0],a[1]))d[3].push([...a])
 for(const [pid,r] of cerradas)if(celdaDe(...medio(r))===id)d[1].push([pid,1,6,r.map(p=>[...p]),[]])
}
// Todo cuadro del piso base que toque el parque va en pasto; lo que sobra afuera lo cubre el andén de ladrillo.
export const pradoBase=()=>(x,z,r)=>[[0,0],[-r,-r],[r,-r],[r,r],[-r,r]].some(([a,b])=>dentro(x+a,z+b,lindero))
// Donde no crece un árbol: canchas, cauchos y ciclovía.
const macizos=[...canchas.map(c=>c[3]),...triples.map(t=>t[3]),...colores.map(c=>c[1]),pista,...pisos.filter(p=>p[0]==='asfalto').map(p=>p[1]),...techos.map(t=>t[0])]
const duro=(x,z)=>macizos.some(r=>dentro(x,z,r))||distancia(trote,x,z)<1.7
function distancia(l,x,z){let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v))}return m}

// ---------- Talud entre el eje y las canchas, con la gradería en la cara occidental ----------
const CRESTA=2.1,HILERAS=5,[gA,gB,gC,gD]=gradas
export function lomo(x,z){
 if(x<1118||x>1151||z<9250||z>9362)return 0
 const t=(z-gA[1])/(gD[1]-gA[1])
 if(t>=0&&t<=1){const a=gA[0]+(gD[0]-gA[0])*t,b=gB[0]+(gC[0]-gB[0])*t;if(x>=a&&x<b)return CRESTA*min(HILERAS,floor((x-a)/(b-a)*HILERAS)+1)/HILERAS;if(x<a)return 0}
 const dx=x-1135,dz=max(9274-z,0,z-9338),e=hypot(dx/(dx>0?14.5:9.5),dz/17),s=max(0,1-e);return CRESTA*min(1,s*s*(3-2*s)*1.12)
}
// El prado es el piso base de la celda: todo lo del parque va a ras con él, once centímetros por debajo del andén corriente.
const RAS=.11
export function pisoMuelle(x,z){return dentro(x,z,lindero)?.19-RAS+lomo(x,z)+lomoBmx(x,z):null}

// ---------- Bicicrós: óvalo de tierra con peralte y lomos ----------
const PASO=1.1,ancho=2.7,falda=1.1
const ovalo=(()=>{ // eje de la pista cada 1,1 m, con su normal
 const V=bmx.length,F=[]
 for(let i=0;i<V;i++)for(let j=0;j<12;j++){const [a,b,c,d]=[-1,0,1,2].map(e=>bmx[(i+e+V)%V]),t=j/12,f=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);F.push([f(0),f(1)])}
 const L=F.map((p,i)=>largo(p,F[(i+1)%F.length])),T=L.reduce((s,l)=>s+l,0),N=round(T/PASO),C=[];let i=0,s=0
 for(let k=0;k<N;k++){const m=k*T/N;while(s+L[i]<m)s+=L[i++];C.push(mezcla(F[i],F[(i+1)%F.length],(m-s)/L[i]))}
 const g=medio(C);return C.map((p,k)=>{const a=C[(k+N-1)%N],b=C[(k+1)%N],l=largo(a,b);let n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];if(n[0]*(p[0]-g[0])+n[1]*(p[1]-g[1])<0)n=[-n[0],-n[1]];return [...p,...n]})
})()
// Un lomo cada seis pasos y medio: subida corta, mesa y bajada. o: metros desde el eje, positivo hacia afuera.
const perfil=k=>[.62,.62,.2,0,0,.2][(k%6+6)%6]
const cotaBmx=(k,o)=>abs(o)>ancho+falda?0:(.16+perfil(k)+max(0,o)/ancho*.35)*min(1,(ancho+falda-abs(o))/falda)
export function lomoBmx(x,z){
 if(x<1206||x>1278||z<9166||z>9222)return 0
 let m=1e9,j=0;for(let k=0;k<ovalo.length;k++){const q=ovalo[k],d=(x-q[0])**2+(z-q[1])**2;if(d<m){m=d;j=k}}
 const [a,b,u,v]=ovalo[j],o=(x-a)*u+(z-b)*v,s=(x-a)*-v+(z-b)*u,i=ovalo[(j+1)%ovalo.length],e=(i[0]-a)*-v+(i[1]-b)*u>0===s>0?1:-1,t=min(1,abs(s)/PASO)
 return cotaBmx(j,o)*(1-t)+cotaBmx((j+e+ovalo.length)%ovalo.length,o)*t
}

// ---------- Portería norte y sur ----------
// Marco de izquierda a derecha viendo desde afuera; cuatro vanos de ocho metros, el segundo más alto. abiertos: por donde se entra.
const porterias=[{a:[1187.6,9110.2],b:[1155.6,9108.2],abiertos:[0,1]},{a:[1152,9474.8],b:[1176.8,9477.1],abiertos:[1],vanos:3}]
const vanosDe=q=>{const N=q.vanos??4;return Array.from({length:N+1},(_,i)=>mezcla(q.a,q.b,i/N))}
const focos=[[1199,9263],[1262.5,9227.5],[1315,9325],[1247,9360.5],[1186.5,9320],[1240,9365],[1096,9273],[1124,9347],[1282,9128],[1337,9190]]
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,f,a=0)=>{if(celdaDe(x,z)===id)rect(x,z,w,f,a)}
 for(const q of porterias){
  const V=vanosDe(q),g=atan2(q.b[1]-q.a[1],q.b[0]-q.a[0])
  for(const [x,z] of V)pon(x,z,1.2,1.2,g)
  for(let i=1;i<V.length;i++)if(!q.abiertos.includes(i-1))pon(...mezcla(V[i-1],V[i],.5),largo(V[i-1],V[i]),.16,g)
 }
 for(const [x,z] of postes)pon(x,z,.3,.3);for(const [x,z] of focos)pon(x,z,.4,.4)
 for(const [x,z] of bancas)pon(x,z,.5,2.2)
 for(const [x,z] of materas)pon(x,z,1.6,1.6);for(const [x,z] of jardineras)pon(x,z,1.3,5,.02)
 for(const r of fuentes){const [x,z]=medio(r);pon(x,z,largo(r[0],r[1]),largo(r[1],r[2]),0)}
 for(const [t,,,cerrado] of techos)if(!cerrado)for(const [x,z] of t){const [a,b]=mezcla([x,z],medio(t),.06);pon(a,b,.3,.3)}
 for(const [x,z,w,l,h,a] of modulos)if(h>.35)pon(x,z,w,l,a)
 for(const [x,z,r] of juegos)pon(x,z,r,r)
 for(const [x,z] of triples)pon(x,z,.8,.8)
 // Baranda del patinódromo: cuatro lados con dos entradas en las puntas.
 for(const i of [0,1,2,3]){const a=pista[i],b=pista[(i+1)%4],g=atan2(b[1]-a[1],b[0]-a[0]),L=largo(a,b);if(i%2)pon(...mezcla(a,b,.5),L,.16,g);else for(const t of [.2,.8])pon(...mezcla(a,b,t),L*.4,.16,g)}
}

// Patinaje de calle: cajones, rampas y planos. x, z, ancho, largo, alto, rumbo y tipo (0 cajón, 1 rampa, 2 baranda).
const modulos=[[1231,9415,5,6,1.3,.5,1],[1243,9411,6,3,.5,.35,0],[1250,9423,1.2,7,.45,-.45,0],[1255,9435,5,4,1.1,2.7,1],[1262,9452,1,6,.4,-.4,0],[1268,9468,5,4,1.2,2.8,1],
 [1212,9438,5,4,1,-1.2,1],[1224,9443,6,1,.45,.42,0],[1236,9449,4,.1,.55,.42,2],[1248,9462,5,4,1,1.95,1],[1192,9452,4,4,1.1,-1.45,1],[1206,9455,6,1.1,.4,.17,0],[1222,9460,5,.1,.55,.22,2],[1238,9468,5,1.2,.5,.3,0]]
// Juegos infantiles: x, z, ancho que estorba y tipo (torre, domo, trepadora, columpio).
const juegos=[[1091,9149,7,'domo'],[1134,9146,4,'torre'],[1122,9142,3,'trepadora'],[1143,9150,2.4,'trepadora'],[1101,9202,4.6,'torre'],[1112,9203,3,'torre'],[1077,9201,2.6,'domo'],[1122,9197,3,'columpio'],[1145,9172,2.6,'trepadora'],[1148,9182,3,'columpio'],[1099,9394,3,'trepadora'],[1064,9400,2.4,'trepadora'],[1046,9445,3.4,'torre']]

// Cintas del eje: [desde, hasta, ancho].
const cintas=[[[1157.2,9109],[1151.9,9372],.55],[[1158.5,9109],[1153.2,9312],.22],[[1189.6,9111],[1186.4,9372],.55],[[1177.6,9110],[1173.7,9372],.4],[[1181.4,9110.4],[1178,9372],.4],[[1152,9372.6],[1186.4,9373.6],.7],[[1153.6,9313.4],[1173.6,9313.6],.5]]
const lunares=[[1096,9160,3.2,'#b4636e'],[1106,9138,2.6,'#8fa6c8'],[1112,9152,2.2,'#d5a1ac'],[1101,9141,1.6,'#e4dbe2'],[1123,9133,2.4,'#d5a1ac'],[1131,9149,2.8,'#8fa6c8'],[1141,9144,2.2,'#b4636e'],[1147,9148,1.7,'#7d8fb8'],[1118,9146,1.6,'#b4636e'],[1072,9200,3,'#7fa7bd'],[1083,9202,2.4,'#b4636e'],[1091,9198,3.4,'#a94f5c'],[1108,9200,3.8,'#7d8fb8'],[1117,9205,2.4,'#b4636e'],[1126,9197,2.6,'#d5a1ac'],[1104,9207,1.8,'#d5a1ac'],[1149,9172,2,'#7d8fb8'],[1142,9180,2.6,'#e4dbe2'],[1149,9184,2.4,'#33508f'],[1107,9393,2,'#8fa6c8'],[1094,9390,1.8,'#b4636e']]
// ---------- Suelos ----------
// Los tonos son los que se ven en la aérea. El material liso, de cara al sol del mediodía, devuelve unas dos veces y media la luz
// que se le da: sin rebajarlo, todo color medio sale blanco.
const sol=new Map(),real=(c,f=.4)=>{const k=c+f;if(!sol.has(k))sol.set(k,'#'+[1,3,5].map(i=>{let v=parseInt(c.slice(i,i+2),16)/255;v=(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)*f;return round((v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)*255).toString(16).padStart(2,'0')}).join(''));return sol.get(k)}
const tonos={ladrillo:['pavers','#dcae9c'],rosado:['pavers','#ecd0c2'],anden:['pavers','#d3a797'],asfalto:['road','#a9a9ac'],losa:['paving','#c9c6bd']}
function suelos(k,n){
 const {cota}=tools(k.b,k.altura,k.T,n),tope=n===2?7.6:n?22:90
 const alto=(x,z)=>{const h=lomo(x,z);return (n?cota([x,z]):0)+h}
 const cara=(m,p,h,c,u)=>k.b.face(m,p.map(([x,z])=>[x,h+alto(x,z),z]),c,u??p.flatMap(([x,z])=>[(x-1000)/2,(z-9100)/2]))
 // Polígono partido hasta que siga el terreno, siempre cara arriba.
 const piso=(r,h,c,m='solid',filtro)=>{
  for(const t of k.T.ShapeUtils.triangulateShape(r.map(q=>new k.T.Vector2(...q)),[])){
   const p=t.map(i=>r[i]);if((p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])>0)p.reverse()
   const cola=[p]
   while(cola.length){
    const q=cola.pop(),l=[0,1,2].map(i=>largo(q[i],q[(i+1)%3])),j=l.indexOf(max(...l))
    if(l[j]>tope){const A=q[j],B=q[(j+1)%3],C=q[(j+2)%3],M=mezcla(A,B,.5);cola.push([A,M,C],[M,B,C])}
    else if(!filtro||filtro(...medio(q)))cara(m,q,h,c)
   }
  }
 }
 const raya=(a,b,w,h,c,m='solid')=>{
  const L=largo(a,b);if(L<.05)return
  const N=ceil(L/(n===2&&(lomo(...a)>.02||lomo(...b)>.02||lomo(...mezcla(a,b,.5))>.02)?1.5:tope)),u=[(b[0]-a[0])/L*w/2,(b[1]-a[1])/L*w/2]
  for(let i=0;i<N;i++){const A=mezcla(a,b,i/N),B=mezcla(a,b,(i+1)/N);cara(m,[[A[0]-u[1],A[1]+u[0]],[B[0]-u[1],B[1]+u[0]],[B[0]+u[1],B[1]-u[0]],[A[0]+u[1],A[1]-u[0]]],h,c)}
 }
 return {piso,raya,cara,alto,b:k.b}
}
function* cancha(k,S,[tipo,tono,borde,r],n){
 const [a,b,c,d]=r,W=largo(a,b),L=largo(b,c),P=(u,v)=>mezcla(mezcla(a,b,u),mezcla(d,c,u),v),M=(x,y)=>P(.5+x/W,y/L)
 const linea=real('#e6e6de',.55),pinta=(p,h,c)=>S.piso(p,h,real(c)),caja=(x0,x1,y0,y1,w=.08)=>{const q=[M(x0,y0),M(x1,y0),M(x1,y1),M(x0,y1)];for(let i=0;i<4;i++)S.raya(q[i],q[(i+1)%4],w,.205,linea)}
 const anillo=(x,y,R,N,w,a0=0,a1=2*PI)=>{let p=null;for(let i=0;i<=N;i++){const t=a0+(a1-a0)*i/N,q=M(x+R*cos(t),y+R*sin(t));if(p)S.raya(p,q,w,.205,linea);p=q}}
 if(tipo==='futbol'){
  const F=n===2?max(6,round(L/8)):1;for(let i=0;i<F;i++)S.piso([P(0,i/F),P(1,i/F),P(1,(i+1)/F),P(0,(i+1)/F)],.19,i%2?'#a9cf9f':'#9cc592','grass')
  if(!n)return;yield
  const g=L>70,m=g?2.6:1.2,X=W/2-m;caja(-X,X,m,L-m,g?.13:.1);S.raya(M(-X,L/2),M(X,L/2),g?.13:.1,.205,linea);if(n<2)return
  anillo(0,L/2,g?9.15:3,g?26:14,g?.13:.1);yield
  for(const [y,s] of [[m,1],[L-m,-1]]){
   caja(-(g?16:5),g?16:5,min(y,y+s*(g?14:5)),max(y,y+s*(g?14:5)),.1);if(g)caja(-7,7,min(y,y+s*5),max(y,y+s*5),.1)
   const w=g?3.66:1.6,h=g?2.44:2,A=M(-w,y),B=M(w,y),y0=.2;k.b.rod('solid','#e9e9e4',[A[0],y0,A[1]],[A[0],y0+h,A[1]],.06,.06,5);k.b.rod('solid','#e9e9e4',[B[0],y0,B[1]],[B[0],y0+h,B[1]],.06,.06,5);k.b.rod('solid','#e9e9e4',[A[0],y0+h,A[1]],[B[0],y0+h,B[1]],.06,.06,5)
  }
  return
 }
 pinta(r,.19,borde);if(!n)return
 const m=tipo==='tenis'?2:.9;pinta([M(-W/2+m,m),M(W/2-m,m),M(W/2-m,L-m),M(-W/2+m,L-m)],.196,tono);if(n<2)return;yield
 caja(-W/2+m,W/2-m,m,L-m)
 if(tipo==='basket'){
  S.raya(M(-W/2+m,L/2),M(W/2-m,L/2),.08,.205,linea)
  const disco=(x,y,R,c,a0=0,a1=2*PI,N=16)=>S.piso(Array.from({length:N+1},(_,i)=>{const t=a0+(a1-a0)*i/N;return M(x+R*cos(t),y+R*sin(t))}).slice(0,a1-a0>6?N:N+1),.2,real(c))
  disco(0,L/2,1.8,'#c4514a')
  for(const [y,s] of [[m,1],[L-m,-1]]){disco(0,y,5.6,borde,s>0?0:PI,s>0?PI:2*PI);anillo(0,y,5.6,14,.08,s>0?0:PI,s>0?PI:2*PI);caja(-1.9,1.9,min(y,y+s*4.6),max(y,y+s*4.6))
   const [x,z]=M(0,y-s*.35),[X,Z]=M(0,y+s*.75),[c1,s1]=[(b[0]-a[0])/W,(b[1]-a[1])/W],h=k.altura(x,z)+.2,V=(q,y)=>[q[0],y-k.altura(q[0],q[1]),q[1]]
   k.b.rod('solid','#33507f',V([x,z],h),V([x,z],h+3),.09,.08,6);k.b.rod('solid','#33507f',V([x,z],h+3),V([X,Z],h+3.2),.06,.05,5)
   const T=(u,y)=>V([X+c1*u,Z+s1*u],h+y),tab=[T(-.9,2.8),T(.9,2.8),T(.9,3.85),T(-.9,3.85)];k.b.face('solid',tab,'#e4e6e6');k.b.face('solid',[...tab].reverse(),'#e4e6e6')}
 }else if(tipo==='tenis'){S.raya(M(-W/2+m,L/2),M(W/2-m,L/2),.08,.205,linea);for(const y of [L*.28,L*.72])S.raya(M(-W/2+m+1,y),M(W/2-m-1,y),.08,.205,linea);S.raya(M(0,L*.28),M(0,L*.72),.08,.205,linea)}
 if(tipo!=='basket'){const A=M(-W/2+.4,L/2),B=M(W/2-.4,L/2),h=tipo==='voley'?2.3:1.05,t=tipo==='voley'?1.4:.1;for(const q of [A,B])k.b.rod('solid','#3a3f42',[q[0],.1,q[1]],[q[0],.2+h,q[1]],.05,.05,5);k.b.rod('solid','#e6e6de',[A[0],.2+h,A[1]],[B[0],.2+h,B[1]],.03,.03,4);k.b.rod('solid','#8d9396',[A[0],.2+t,A[1]],[B[0],.2+t,B[1]],.015,.015,3)}
}

// ---------- Piezas ----------
function caja(k,[x,z],h,w,alto,f,c,a=0,m='solid'){k.b.box(m,c,x,h+alto/2,z,w,alto,f,a)}
function* pistas(k,S,n){
 if(!n&&k.id!=='5_36')return
 // Trote: azul grisáceo con sus dos filetes.
 if(n) for(let i=1;i<trote.length;i++){if(!k.aqui(...mezcla(trote[i-1],trote[i],.5)))continue;S.raya(trote[i-1],trote[i],2.8,.176,real('#8492ad'));if(n===2){const [a,b]=[trote[i-1],trote[i]],l=largo(a,b)||1,u=[-(b[1]-a[1])/l*1.25,(b[0]-a[0])/l*1.25];for(const s of [-1,1])S.raya([a[0]+u[0]*s,a[1]+u[1]*s],[b[0]+u[0]*s,b[1]+u[1]*s],.12,.182,real('#c3cad6'))}if(i%12===0)yield}
 if(n)for(const l of senderos)for(let i=1;i<l.length;i++)if(k.aqui(...mezcla(l[i-1],l[i],.5)))S.raya(l[i-1],l[i],2.6,max(lomo(...l[i]),lomo(...l[i-1]))>.1?.3:.172,'#dcae9c','pavers')
 yield
 if(k.id==='5_36'){
  // Bicicrós: calle de tierra con faldas que mueren en el prado.
  const M=ovalo.length,J=n===2?1:n?6:12,cortes=n===2?[-ancho-falda,-ancho,0,ancho,ancho+falda]:[-ancho-.6,ancho+.6]
  for(let k=0;k<M;k+=J){
   const j=min(k+J,M)%M,q=(e,o)=>{const [x,z,u,v]=ovalo[e],X=x+u*o,Z=z+v*o;return [X,.16+S.alto(X,Z)+(n===2?cotaBmx(e,o):.2),Z]}
   for(let i=1;i<cortes.length;i++){
    const p=[q(k,cortes[i-1]),q(j,cortes[i-1]),q(j,cortes[i]),q(k,cortes[i])],s=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);if(s>0)p.reverse()
    const sube=n===2&&perfil(k)!==perfil(j);S.b.face('old',p,sube?'#c98e5c':i===2||i===3?'#efbb83':'#d9a46c',p.flatMap(([x,,z])=>[(x-1200)/5.3,(z-9150)/5.3-32768]))
   }
   if(k%24===23)yield
  }
  yield
  // Patinódromo: concreto pintado de azul pálido, puntas turquesa y cancha gris con baranda.
  const {a,b,fuera,dentro:D}=patines,g=atan2(b[1]-a[1],b[0]-a[0]),E=n===2?12:n?6:4,lazo=R=>[...Array.from({length:E+1},(_,i)=>{const t=g+PI/2+PI*i/E;return [a[0]+R*cos(t),a[1]+R*sin(t)]}),...Array.from({length:E+1},(_,i)=>{const t=g-PI/2+PI*i/E;return [b[0]+R*cos(t),b[1]+R*sin(t)]})]
  S.piso(lazo(fuera),.18,real('#9fb6d2'));S.piso(lazo(D),.187,real('#66acc0'));S.piso(pista,.194,real('#b9c1cb'))
  if(n===2){for(const R of [fuera-.2,D+1.9,D+3.8]){const l=lazo(R);for(let i=0;i<l.length;i++)S.raya(l[i],l[(i+1)%l.length],.1,.2,real('#d5dde8'))}
   for(let i=0;i<4;i++){const p=pista[i],q=pista[(i+1)%4],L=largo(p,q);for(const [s,e] of i%2?[[0,1]]:[[0,.4],[.6,1]]){const A=mezcla(p,q,s),B=mezcla(p,q,e);for(const w of [1,-1]){const f=[[A[0],.2,A[1]],[B[0],.2,B[1]],[B[0],1.3,B[1]],[A[0],1.3,A[1]]];k.b.face('solid',w>0?f:f.reverse(),'#dfe3e6')}k.b.rod('solid','#3f69a8',[A[0],1.32,A[1]],[B[0],1.32,B[1]],.05,.05,4)}void L}
   S.raya(mezcla(pista[1],pista[2],.5),mezcla(pista[3],pista[0],.5),.1,.204,real('#b8584c'))}
  yield
  // Plaza de los círculos.
  const disco=(c,R,N)=>Array.from({length:N},(_,i)=>[c[0]+R*cos(i*2*PI/N),c[1]+R*sin(i*2*PI/N)])
  S.piso(disco(plazaAzul,12,n===2?24:10),.18,real('#27407c'))
  if(n===2)for(let i=0;i<8;i++){const t=i*PI/4,c=i%4?[plazaAzul[0]+6.4*cos(t),plazaAzul[1]+6.4*sin(t)]:[plazaAzul[0]+(i?-2.7:2.7),plazaAzul[1]],l=disco(c,2.5,14);for(let j=0;j<14;j++)S.raya(l[j],l[(j+1)%14],.14,.19,real('#5b78bd'))}
 }
}
function* cubiertas(k,n){
 for(const [r,alto,tono,cerrado] of techos){
  const c=medio(r);if(!k.aqui(...c))continue
  const y=k.altura(...c),V=([x,z],h)=>[x,y+h-k.altura(x,z),z],o=r.map(p=>mezcla(p,c,cerrado?0:-.03))
  const arriba=o.map(p=>V(p,alto)),s=(r[1][0]-r[0][0])*(r[2][1]-r[0][1])-(r[1][1]-r[0][1])*(r[2][0]-r[0][0])
  k.b.face('solid',s>0?[...arriba].reverse():arriba,tono)
  if(!cerrado)k.b.face('solid',s>0?o.map(p=>V(p,alto-.18)):o.map(p=>V(p,alto-.18)).reverse(),'#6b6f72')
  for(let i=0;i<4;i++){
   const a=o[i],b=o[(i+1)%4],f=(h,H,t)=>{const q=[V(a,h),V(b,h),V(b,H),V(a,H)];k.b.face(h<0?'concretoFoto':'solid',s>0?q.reverse():q,t)}
   if(cerrado)f(-.5,alto,'#d8d6ce');f(alto-.35,alto+.02,cerrado?tono:'#4a4f52')
   if(cerrado&&n===2){const p=(t,h,w=.04)=>{const e=mezcla(a,b,t),l=largo(a,b),q=s>0?[(b[1]-a[1])/l*w,-(b[0]-a[0])/l*w]:[-(b[1]-a[1])/l*w,(b[0]-a[0])/l*w];return V([e[0]+q[0],e[1]+q[1]],h)},q=[p(.2,.3),p(.42,.3),p(.42,2.4),p(.2,2.4)],w=[p(.55,1.1),p(.85,1.1),p(.85,2.2),p(.55,2.2)];k.b.face('solid',s>0?q:q.reverse(),'#50606a');k.b.face('glass',s>0?w:w.reverse(),'#4a565c')}
   if(!cerrado&&n){const [x,z]=mezcla(r[i],c,.06);k.b.rod('solid','#54595c',[x,.1,z],V([x,z],alto-.15),.1,.1,n===2?6:3)}
  }
  yield
 }
}
function* talud(k,S,n){
 if(k.id!=='4_37'&&k.id!=='4_36')return
 const nx=n===2?14:n?5:3,nz=n===2?22:n?7:3,x0=1118,x1=1150.5,z0=9252,z1=9361
 // La gradería va aparte; el prado del talud la rodea.
 const [a,b]=[1124,1133.4]
 const X=[...new Set([...Array.from({length:nx+1},(_,i)=>x0+(x1-x0)*i/nx),a,b])].sort((p,q)=>p-q),Z=[...new Set([...Array.from({length:nz+1},(_,i)=>z0+(z1-z0)*i/nz),gA[1]-.02,gD[1]+.02])].sort((p,q)=>p-q)
 for(let j=1;j<Z.length;j++)for(let i=1;i<X.length;i++){
  const cx=(X[i-1]+X[i])/2,cz=(Z[j-1]+Z[j])/2;if(cz>gA[1]&&cz<gD[1]&&cx<b||!k.aqui(cx,cz))continue
  const q=[[X[i-1],Z[j]],[X[i],Z[j]],[X[i],Z[j-1]],[X[i-1],Z[j-1]]];if(q.every(p=>lomo(...p)<.03))continue
  k.b.face('grass',q.map(([x,z])=>[x,.165+S.alto(x,z),z]),'#a9c98f',q.flatMap(([x,z])=>[(x-1000)/6.3,(z-9100)/6.3]))
 }
 yield
 if(k.id!=='4_37')return
 const N=n===2?HILERAS:n?2:1
 for(let i=0;i<N;i++){
  const p=(u,v)=>mezcla(mezcla(gA,gB,u),mezcla(gD,gC,u),v),h=CRESTA*(i+1)/N,h0=CRESTA*i/N,u=i/N,w=(i+1)/N,V=([x,z],y)=>[x,.17+y,z],T=n===2?5:1
  for(let t=0;t<T;t++){const e=t/T,f=(t+1)/T;k.b.face('concretoFoto',[V(p(u,f),h),V(p(w,f),h),V(p(w,e),h),V(p(u,e),h)],i%2?'#bdb9af':'#c6c2b8');k.b.face('concretoFoto',[V(p(u,e),h0-(i?0:.4)),V(p(u,f),h0-(i?0:.4)),V(p(u,f),h),V(p(u,e),h)],'#a29e95')}
  k.b.face('concretoFoto',[V(p(w,0),-.4),V(p(u,0),-.4),V(p(u,0),h),V(p(w,0),h)],'#a9a59b');k.b.face('concretoFoto',[V(p(u,1),-.4),V(p(w,1),-.4),V(p(w,1),h),V(p(u,1),h)],'#a9a59b')
 }
}
const gruesa=abecedario(.17,.15)
function* entradas(k,p,n){
 for(const q of porterias){
  if(!k.aqui(...mezcla(q.a,q.b,.5)))continue
  const V=vanosDe(q),d=[(q.b[0]-q.a[0])/largo(q.a,q.b),(q.b[1]-q.a[1])/largo(q.a,q.b)],g=atan2(d[1],d[0]),verde='#2f5a48'
  for(const [i,v] of V.entries()){const h=k.altura(...v),alto=3.7;caja(k,v,-.3,1.15,alto+.3,1.15,'#a9b4b6',g,'concretoFoto')
   if(n===2){const s=[-d[1]*-.59,d[0]*-.59],P=(u,y)=>[v[0]-s[0]+d[0]*u,y,v[1]-s[1]+d[1]*u];k.b.face('solid',[P(-.4,.1),P(.4,.1),P(0,1.9)],'#3f7a52',[0,0,1,0,.5,1]);void h}}
  yield
  for(let i=1;i<V.length;i++){
   const A=V[i-1],B=V[i],L=largo(A,B),alta=i===2,M=mezcla(A,B,.5),y0=k.altura(...M),P=(t,h)=>{const e=mezcla(A,B,t);return [e[0],y0+h-k.altura(...e),e[1]]},base=alta?4.7:3.2
   for(const t of [.09,.91])k.b.rod('solid',verde,P(t,0),P(t,base+1.3),.06,.06,4)
   k.b.rod('solid',verde,P(.09,base+1.3),P(.91,base+1.3),.05,.05,4)
   const w={o:[M[0]-d[1]*.12,M[1]+d[0]*.12],d,n:[-d[1],d[0]],y:y0+base}
   p.panel(w,'solid','#2c8fc6',-L*.37,L*.37,0,1.12,0);p.hacia(w,'solid','#23597a',[[-L*.37,0,-.05],[L*.37,0,-.05],[L*.37,1.12,-.05],[-L*.37,1.12,-.05]],0,0,-1)
   if(n===2){letrero(p,w,gruesa,'PARQUE TERCER MILENIO',0,.52,L*.0385,.02,.03,'#f2f4f4',.1);p.panel(w,'solid','#d5dde0',-L*.17,L*.17,.14,.38,.02)}
   // Hojas de barrotes horizontales: cerradas, o abiertas hacia adentro.
   const hojas=q.abiertos.includes(i-1)?[[A,.09,1],[B,.91,-1]]:[[null]]
   for(const [e,t] of hojas){
    const R=e?(()=>{const o=mezcla(A,B,t);return (u,h)=>{const x=o[0]+d[1]*u*L*.4,z=o[1]-d[0]*u*L*.4;return [x,y0+h-k.altura(x,z),z]}})():(u,h)=>P(.1+u*.8,h)
    if(n<2){const f=[R(0,.2),R(1,.2),R(1,2.5),R(0,2.5)];continue}
    for(let h=.25;h<2.6;h+=.26)k.b.rod('solid',verde,R(0,h),R(1,h),.028,.028,3);for(const u of [0,.5,1])k.b.rod('solid',verde,R(u,.1),R(u,2.6),.045,.045,4)
   }
   yield
  }
 }
}
function* mobiliario(k,S,n){
 for(const [x,z] of postes)if(n&&k.aqui(x,z)){k.b.rod('solid','#6c7a83',[x,.1,z],[x,12,z],.14,.08,n===2?6:3);if(n===2)for(const e of [-1,1]){k.b.rod('solid','#6c7a83',[x,11.8,z],[x+e*1.5,12.1,z],.05,.05,4);k.b.box('difusorVirrey','#e3e0d2',x+e*1.7,12.1,z,.75,.1,.3,0)}}
 for(const [x,z] of focos)if(n&&k.aqui(x,z)){k.b.rod('solid','#8a9296',[x,.1,z],[x,15,z],.2,.12,n===2?6:3);if(n===2)for(const s of [-1,1])for(const h of [14.3,15]){k.b.box('solid','#4a5054',x+s*.7,h,z,.9,.5,.25,0)}}
 yield
 if(n){
  for(const r of fuentes)if(k.aqui(...medio(r))){for(let i=0;i<4;i++){const a=r[i],b=r[(i+1)%4],L=largo(a,b),[x,z]=mezcla(a,b,.5);caja(k,[x,z],.15,L+.35,.35,.4,'#c3bfb2',atan2(b[1]-a[1],b[0]-a[0]),'concretoFoto')}S.piso(r,.2,'#a9a48f','paving')}
  for(const [x,z] of materas)if(k.aqui(x,z)){caja(k,[x,z],.1,1.6,.55,1.6,'#3a3d3f');caja(k,[x,z],.6,1.35,.45,1.35,'#4f6b3c')}
  for(const [x,z] of jardineras)if(k.aqui(x,z)){caja(k,[x,z],.1,1.3,.5,5,'#bab6ab',.02,'concretoFoto');caja(k,[x,z],.55,1,.3,4.6,'#3f4b38',.02)}
 }
 if(n<2)return
 for(const [x,z] of bancas)if(k.aqui(x,z)){caja(k,[x,z],.5,.5,.1,2.2,'#c2beb3',0,'concretoFoto');for(const e of [-.7,.7])caja(k,[x,z+e],.12,.4,.38,.16,'#aaa69b',0,'concretoFoto')}
 yield
 // Patinaje de calle.
 for(const [x,z,w,l,h,a,t] of modulos)if(k.aqui(x,z)){
  const c=cos(a),s=sin(a),P=(u,v,y)=>[x+u*c-v*s,.19+y,z+u*s+v*c]
  if(t===2){k.b.rod('solid','#8f9699',P(-w/2,0,h),P(w/2,0,h),.035,.035,5);for(const u of [-w/2,0,w/2])k.b.rod('solid','#8f9699',P(u,0,0),P(u,0,h),.03,.03,4);continue}
  if(!t){caja(k,[x,z],.19,w,h,l,'#cfc7b6',a,'concretoFoto');k.b.rod('solid','#b8493c',P(-w/2,l/2,h),P(w/2,l/2,h),.05,.05,4);continue}
  // Rampa curva: cuatro tramos, espalda recta y costados.
  const N=4,f=i=>[l/2-l*.8*i/N,h*(1-cos(i/N*1.35))/(1-cos(1.35))]
  for(let i=0;i<N;i++){const [v,y]=f(i),[V,Y]=f(i+1);k.b.face('concretoFoto',[P(-w/2,v,y),P(w/2,v,y),P(w/2,V,Y),P(-w/2,V,Y)],i%2?'#c2baa9':'#cbc3b2');for(const e of [-1,1]){const q=[P(e*w/2,v,0),P(e*w/2,V,0),P(e*w/2,V,Y),P(e*w/2,v,y)];k.b.face('concretoFoto',e<0?q.reverse():q,'#a9a191')}}
  const v=f(N)[0];k.b.face('concretoFoto',[P(-w/2,v,h),P(w/2,v,h),P(w/2,-l/2,h),P(-w/2,-l/2,h)],'#d8b24a');k.b.face('concretoFoto',[P(w/2,-l/2,0),P(-w/2,-l/2,0),P(-w/2,-l/2,h),P(w/2,-l/2,h)],'#a9a191')
  for(const e of [-1,1]){const q=[P(e*w/2,v,0),P(e*w/2,-l/2,0),P(e*w/2,-l/2,h),P(e*w/2,v,h)];k.b.face('concretoFoto',e<0?q.reverse():q,'#a9a191')}
 }
 yield
 // Pista ondulada del suroriente: labio levantado del vaso e islas con falda.
 if(k.id==='5_37'){
  const N=vaso.length,A=vaso.map((p,i)=>{const a=vaso[(i+N-1)%N],b=vaso[(i+1)%N],l=largo(a,b);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]}),fuera=dentro(vaso[0][0]+A[0][0]*.3,vaso[0][1]+A[0][1]*.3,vaso)?-1:1
  const q=(i,o,h)=>{const e=i%N,x=vaso[e][0]+A[e][0]*o*fuera,z=vaso[e][1]+A[e][1]*o*fuera;return [x,.17+h,z]}
  for(let i=0;i<N;i++)for(const [o,h,O,H,c] of [[.9,0,.25,.5,'#a79a62'],[.25,.5,-.05,.5,'#4a4d45'],[-.05,.5,-1.1,.02,'#7f8b72']]){const p=[q(i,o,h),q(i+1,o,h),q(i+1,O,H),q(i,O,H)],s=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);k.b.face('concretoFoto',s>0?p.reverse():p,real(c,.75))}
  for(const [x,z,rx,rz,c] of islas){const E=(i,q,h)=>[x+rx*q*cos(i*PI/8),.2+h,z+rz*q*sin(i*PI/8)];for(let i=0;i<16;i++){k.b.face('concretoFoto',[E(i,1,0),E(i+1,1,0),E(i+1,.66,.38),E(i,.66,.38)].reverse(),real('#b3a59a',.75));k.b.face('solid',[E(i,.66,.38),E(i+1,.66,.38),E(0,0,.42)].reverse(),real(c),[0,0,1,0,.5,1])}}
 }
 yield
 for(const [x,z,r,tipo] of juegos)if(k.aqui(x,z)){juego(k,x,z,r,tipo);yield}
}
const vivos=['#d9583f','#e8b23a','#3f7fc0','#57a05a','#8a5fae']
function juego(k,x,z,r,tipo){
 const P=(u,h,v)=>[x+u,.2+h,z+v],q=r/2
 if(tipo==='domo'){ // loma de caucho con espiral
  const N=10,R=[[q,0],[q*.72,.75],[q*.42,1.5],[q*.2,1.9]]
  for(let j=1;j<R.length;j++)for(let i=0;i<N;i++){const a=i*2*PI/N,b=(i+1)*2*PI/N;k.b.face('solid',[P(R[j-1][0]*cos(b),R[j-1][1],R[j-1][0]*sin(b)),P(R[j-1][0]*cos(a),R[j-1][1],R[j-1][0]*sin(a)),P(R[j][0]*cos(a),R[j][1],R[j][0]*sin(a)),P(R[j][0]*cos(b),R[j][1],R[j][0]*sin(b))],j%2?'#b4636e':'#d5c7cf')}
  k.b.rod('solid','#b4636e',P(0,1.85,0),P(0,2.05,0),R[3][0],R[3][0]*.9,8);return
 }
 if(tipo==='torre'){
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.b.rod('solid',vivos[2],P(a*q*.5,0,b*q*.5),P(a*q*.5,3.1,b*q*.5),.07,.07,5)
  k.b.box('solid','#7a5236',x,.2+1.4,z,q*1.1,.12,q*1.1,0)
  for(const [i,[a,b]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const [c,d]=[[1,-1],[1,1],[-1,1],[-1,-1]][i],w=q*.68;k.b.face('solid',[P(c*w,3,d*w),P(a*w,3,b*w),P(0,4,0)],vivos[i%2?0:1],[0,0,1,0,.5,1]);k.b.face('solid',[P(a*w,3,b*w),P(c*w,3,d*w),P(0,4,0)],vivos[i%2?0:1],[0,0,1,0,.5,1])}
  for(const s of [1,-1]){const f=[P(-.4,1.45,q*.55),P(.4,1.45,q*.55),P(.4,.12,q*.55+2.6),P(-.4,.12,q*.55+2.6)];k.b.face('solid',s>0?f.reverse():f,vivos[1])}
  for(let i=0;i<5;i++)k.b.rod('solid','#9aa0a3',P(-q*.55-.25,.25+i*.28,-.35),P(-q*.55-.25,.25+i*.28,.35),.025,.025,4);return
 }
 if(tipo==='trepadora'){ // malla de cuerdas en pirámide
  k.b.rod('solid','#5a6165',P(0,0,0),P(0,3.4,0),.08,.06,6)
  for(let i=0;i<6;i++){const a=i*PI/3,b=(i+1)*PI/3;k.b.rod('solid',vivos[0],P(q*cos(a),0,q*sin(a)),P(0,3.3,0),.025,.025,3);for(const t of [.25,.5,.75])k.b.rod('solid',vivos[0],P(q*(1-t)*cos(a),3.3*t,q*(1-t)*sin(a)),P(q*(1-t)*cos(b),3.3*t,q*(1-t)*sin(b)),.02,.02,3)}
  return
 }
 for(const s of [-1,1])for(const t of [-1,1])k.b.rod('solid',vivos[3],P(s*q,0,t*.9),P(s*q,2.4,0),.05,.05,4)
 k.b.rod('solid',vivos[3],P(-q,2.4,0),P(q,2.4,0),.05,.05,5)
 for(const u of [-.45,.45]){for(const d of [-.2,.2])k.b.rod('solid','#777c7f',P(u*q+d,2.4,0),P(u*q+d,.55,0),.012,.012,3);k.b.box('solid','#2f3335',x+u*q,.75,z,.5,.05,.22,0)}
}

// Mismo constructor de la celda, once centímetros más abajo.
function aRas(b){
 const q=Object.create(b),y=p=>[p[0],p[1]-RAS,p[2]]
 q.face=(m,p,c,uv,N)=>b.face(m,p.map(y),c,uv,N);q.rod=(m,c,a,e,...r)=>b.rod(m,c,y(a),y(e),...r);q.box=(m,c,x,h,...r)=>b.box(m,c,x,h-RAS,...r)
 return q
}
export function* dibujar(b,t,n,_d,altura,T){
 const id=t.id,k={b:aRas(b),n,T,altura,id,aqui:(x,z)=>celdaDe(x,z)===id},S=suelos(k,n)
 for(const [clase,r] of pisos){
  if(!n&&(clase==='anden'||clase==='rosado')||n<2&&clase==='anden')continue
  const [m,c]=tonos[clase];S.piso(r,clase==='anden'?.172:clase==='ladrillo'?.17:clase==='rosado'?.174:.182,c,m,k.aqui)
  yield
 }
 // Prado gastado: manchas de tierra clara donde más se pisa.
 if(n===2)for(const [i,[x,z,a,e]] of gastados.entries()){const r=Array.from({length:11},(_,j)=>{const t=j*2*PI/11,q=.72+.28*abs(sin(j*2.3+i));return [x+a*q*cos(t),z+e*q*sin(t)]});S.piso(r,lomo(x,z)>.2?.235:.163,'#d8c49a','old',(x,z)=>k.aqui(x,z)&&!duro(x,z))}
 if(n)for(const [c,r,capa] of colores)S.piso(r,capa?.19:.18,real(c),'solid',k.aqui)
 // Manchas redondas del caucho de los juegos.
 if(n===2)for(const [x,z,r,c] of lunares)if(k.aqui(x,z))S.piso(Array.from({length:16},(_,i)=>[x+r*cos(i*PI/8),z+r*sin(i*PI/8)]),.19,real(c))
 yield
 // Eje: cintas claras en los bordes y a los lados de la ciclovía, franjas de ladrillo oscuro y manchas de uso.
 if(n){
  const claro='#d8cfbe'
  for(const [a,b,w] of cintas)if(n===2||w>.4)for(let i=0;i<8;i++){const p=mezcla(a,b,i/8),q=mezcla(a,b,(i+1)/8);if(k.aqui(...mezcla(p,q,.5)))S.raya(p,q,w,.19,claro,'paving')}
  if(n===2){
   for(let z=9126.5;z<9312;z+=15.1)if(k.aqui(1165,z)){const [w,c,d,e]=[1157.2,1174.8,1179.6,1188.6].map(x=>x-(z-9110)*.0135);S.raya([w,z],[c,z],.7,.181,'#b0705c','pavers');S.raya([d,z],[e,z],.7,.181,'#b0705c','pavers')}
   for(const [i,[x,z,a,e]] of oscuros.entries())S.piso(Array.from({length:12},(_,j)=>{const t=j*PI/6,q=.74+.26*abs(sin(j*2.1+i));return [x+a*q*cos(t),z+e*q*sin(t)]}),.177,'#a87f73','pavers',k.aqui)
  }
 }
 yield
 for(const [x,z,g,r] of triples)if(n&&k.aqui(x,z)){
  S.piso(r,.18,real('#7fa9cc'));if(n<2)continue
  for(let i=0;i<3;i++){
   const a=g+PI/2+i*2*PI/3,P=(u,v)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)]
   S.piso([P(0,-1.5),P(5.4,-1.5),P(5.4,1.5),P(0,1.5)],.187,real('#22356f'));const c=P(5.6,0);S.piso(Array.from({length:14},(_,j)=>[c[0]+1.8*cos(j*PI/7),c[1]+1.8*sin(j*PI/7)]),.192,real('#c0605c'))
   for(const v of [-1.5,1.5])S.raya(P(.6,v),P(5.4,v),.08,.197,real('#dfe4ea',.55))
   const [X,Z]=P(1.15,0),V=(u,v,h)=>{const [e,f]=P(u,v);return [e,h,f]},tab=[V(1.05,-.9,2.9),V(1.05,.9,2.9),V(1.05,.9,3.95),V(1.05,-.9,3.95)]
   k.b.rod('solid','#33507f',[x,2.6,z],[X,3.4,Z],.06,.05,5);k.b.face('solid',tab,'#d5d8d8');k.b.face('solid',[...tab].reverse(),'#b8bcbd')
   for(let j=0;j<8;j++)k.b.rod('solid','#c5502f',V(1.33+.23*cos(j*PI/4),.23*sin(j*PI/4),3.05),V(1.33+.23*cos((j+1)*PI/4),.23*sin((j+1)*PI/4),3.05),.02,.02,3)
  }
  k.b.rod('solid','#33507f',[x,.1,z],[x,3.9,z],.14,.1,7);yield
 }
 for(const c of canchas)if(k.aqui(...medio(c[3]))){yield* cancha(k,S,c,n);yield}
 yield* pistas(k,S,n)
 yield* cubiertas(k,n)
 yield* talud(k,S,n)
 if(n)yield* entradas(k,piezas(k.b,altura,T,n),n)
 yield* mobiliario(k,S,n)
}
