// Vida del andén frente a los locales: carretas, canastillas, ropa colgada, llantas y tableros. La llama
// casasPopulares.js una vez por celda, sólo de cerca, con los frentes comerciales principales.
// Qué local escogió la casa se lee de las piezas que ya dibujó, y el andén, de las caras del suelo de la
// celda: así un puesto nunca cae sobre la calzada ni frente a una puerta. Al lado
// del puesto queda un metro libre; si sale más de medio metro, sin contar la franja de postes. Todo sale en la lámina '-calle': un solo dibujo.
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {celdasCasas} from './casasIndice.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
const {min,max,floor,round,abs,hypot,sin,cos,PI}=Math
const LAMINA='carpinteria',PIEL='pielPopular',PASO=1,POSTES=.95,BORDE=.3,TOPE=250
const calzadas=new Set(['adoquin','losas','asfaltoViejo'].map(k=>pieles[k]?.[0])),clave=(i,j)=>(i+4096)*8192+j+4096
const plastico=['#b0443c','#3f6a9c','#4f8a58','#b5964c','#3a3c40','#c8c6be'],pintura=['#b89a50','#b34e44','#4c7ca6','#d8d6cc','#5f9668'],lonas=['#4f8a5c','#b2473e','#3f6a9c','#b99a4c'],tela=['#8c3f44','#46628c','#c4b9a2','#4f7058','#3c3e46','#a85c74','#b08a4a']
const frutas=['ca_naranja','ca_tomate','ca_papa','ca_aguacate','ca_mango','ca_banano','ca_verdura']
let porUV
const llaveUV=(fam,u,v)=>fam+floor(u*1e5+.51)+'_'+floor(v*1e5+.51)
function nombres(){
 if(!porUV){porUV=new Map();for(const [n,[a,g,e,k,,,f='']] of Object.entries(piezas))porUV.set(llaveUV(f,e,1-g),n)}
 return porUV
}
const lista=a=>a.array??a
// Caras casi horizontales del suelo que quedan cerca de algún frente, en cuadros de 4 m.
function* leerSuelo(chunks,frentes){
 const C=4,cuadros=new Map(),hallar=(x,z)=>cuadros.get(clave(floor(x/C),floor(z/C)))
 for(const f of frentes)for(let s=-2;s<f.L+4;s+=2)for(let o=-2;o<10;o+=2){const k=clave(floor((f.x+f.u*s+f.v*o)/C),floor((f.z+f.v*s-f.u*o)/C));if(!cuadros.has(k))cuadros.set(k,[])}
 let vistas=0;yield
 for(const c of Object.values(chunks)){
  const piel=c.m.startsWith(PIEL);if(!piel&&!['road','paving','old','pavers','grass'].includes(c.m))continue
  const p=lista(c.pos),I=lista(c.i),U=lista(c.u),n=c.i.length
  for(let i=0;i<n;i+=3){
   if(++vistas%7000===0)yield
   const a=I[i]*3,b=I[i+1]*3,d=I[i+2]*3
   if(p[a+1]>.33||p[b+1]>.33||p[d+1]>.33||p[a+1]<.05||p[b+1]<.05||p[d+1]<.05)continue
   const D=(p[b]-p[a])*(p[d+2]-p[a+2])-(p[b+2]-p[a+2])*(p[d]-p[a]);if(abs(D)<.002)continue
   const x0=floor(min(p[a],p[b],p[d])/C),x1=floor(max(p[a],p[b],p[d])/C),z0=floor(min(p[a+2],p[b+2],p[d+2])/C),z1=floor(max(p[a+2],p[b+2],p[d+2])/C)
   let t;for(let j=x0;j<=x1;j++)for(let k=z0;k<=z1;k++)cuadros.get(clave(j,k))?.push(t??=[p[a],p[a+1],p[a+2],p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2],p[d]-p[a],p[d+1]-p[a+1],p[d+2]-p[a+2],D,
    c.m==='road'||piel&&calzadas.has(floor(U[I[i]*2]/128))?1:c.m==='grass'?2:0])
  }
 }
 // Altura del andén sobre el terreno en un punto; null si es calzada, prado o no hay suelo propio.
 return (x,z,cual)=>{
  let y=-1,tipo=3
  for(const t of hallar(x,z)??[]){
   const X=x-t[0],Z=z-t[2],w=(X*t[8]-Z*t[6])/t[9],h=(t[3]*Z-t[5]*X)/t[9];if(w<-1e-4||h<-1e-4||w+h>1.0001)continue
   const e=t[1]+w*t[4]+h*t[7];if(e>y){y=e;tipo=t[10]}
  }
  return cual?tipo:tipo?null:y
 }
}
// Puertas, cortinas y avisos que ya quedaron dibujados sobre cada frente.
function* leerPiezas(chunks,frentes){
 const C=8,cerca=new Map(),N=nombres()
 for(const f of frentes){
  f.vistas=[]
  for(let s=0;s<=f.L+C;s+=C/2){const k=clave(floor((f.x+f.u*min(s,f.L))/C),floor((f.z+f.v*min(s,f.L))/C)),l=cerca.get(k)??cerca.set(k,new Set()).get(k);l.add(f)}
 }
 let vistas=0
 for(const c of Object.values(chunks)){
  if(!c.m.startsWith(LAMINA))continue
  const fam=c.m.slice(LAMINA.length),p=lista(c.pos),I=lista(c.i),U=lista(c.u),n=c.i.length
  for(let i=0;i<n;i+=3){
   if(++vistas%1200===0)yield
   const a=I[i];if(i+3<n&&I[i+3]===a)i+=3;else continue
   const A=a*3,D=A+9,x=(p[A]+p[D])/2,z=(p[A+2]+p[D+2])/2,ci=floor(x/C),cj=floor(z/C)
   let nombre
   for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)for(const f of cerca.get(clave(ci+j,cj+k))??[]){
    const X=x-f.x,Z=z-f.z,o=X*f.v-Z*f.u,s=X*f.u+Z*f.v;if(o<-.05||o>1.2||s<0||s>f.L)continue
    const w=abs((p[D]-p[A])*f.u+(p[D+2]-p[A+2])*f.v);if(w<.4)continue
    nombre??=N.get(llaveUV(fam,U[a*2],U[a*2+1]));if(!nombre)continue
    const y=p[A+1]+f.altura(x,z)-f.piso
    if(!f.vistas.some(e=>e.nombre===nombre&&abs(e.s-s)<.05))f.vistas.push({nombre,tipo:nombre.replace(/^b?[a-z]+_/,''),s,o,w,y,h:p[A+4]-p[A+1]})
   }
  }
 }
}
// Cada puesto se arma en su propio marco: a, a lo largo del frente desde su centro; d, hacia la calle
// desde su espalda; y, desde el andén.
function mesaDe(f,s0,o0,Y,color){
 const k={tri:0},P=(a,y,d)=>f.P(s0+a,Y+y,o0+d)
 k.cara=(n,p,c='#ffffff')=>{const [a,g,e,h,,,m='']=piezas[n];f.b.face(LAMINA+m,p.map(q=>P(...q)),color(c),p.length===3?[e,1-g,(a+e)/2,1-h,a,1-g]:[e,1-g,e,1-h,a,1-h,a,1-g]);k.tri+=p.length-2}
 // Frente parado; con dos profundidades queda recostado.
 k.frente=(n,a,e,y,h,d,c,D=d)=>k.cara(n,[[a,y,d],[a,h,D],[e,h,D],[e,y,d]],c)
 k.lado=(n,a,y,h,d,D,c)=>k.cara(n,[[a,y,d],[a,h,d],[a,h,D],[a,y,D]],c)
 k.tapa=(n,a,e,d,D,y,c,Y1=y)=>k.cara(n,[[a,y,D],[a,Y1,d],[e,Y1,d],[e,y,D]],c)
 k.caja=(a,e,y,h,d,D,c,{n='ca_liso',alto='ca_liso',lado=n,atras=false,tono=c}={})=>{k.frente(n,a,e,y,h,D,c);if(atras)k.frente(n,e,a,y,h,d,c);k.lado(lado,a,y,h,d,D,c);k.lado(lado,e,y,h,D,d,c);if(alto)k.tapa(alto,a,e,d,D,h,tono)}
 k.tubo=(p,q,g,c)=>{const x=abs(q[0]-p[0])>abs(q[1]-p[1]);for(const w of x?[[0,g,0],[0,0,g]]:[[g,0,0],[0,0,g]])k.cara('ca_liso',[p.map((v,i)=>v-w[i]),q.map((v,i)=>v-w[i]),q.map((v,i)=>v+w[i]),p.map((v,i)=>v+w[i])],c)}
 // Anillos [y, radio, fondo] de N lados; el último puede cerrar en punta.
 k.torno=(a,d,N,aros,c,gira=0)=>{for(let j=1;j<aros.length;j++){const [y,r,R=r]=aros[j-1],[h,q,Q=q]=aros[j],C=Array.isArray(c)?c[(j-1)%c.length]:c
  for(let i=0;i<N;i++){const t=gira+i*2*PI/N,u=gira+(i+1)*2*PI/N,A=[a+cos(t)*r,y,d+sin(t)*R],E=[a+cos(u)*r,y,d+sin(u)*R];if(q<.004)k.cara('ca_liso',[A,[a,h,d],E],C);else k.cara('ca_liso',[A,[a+cos(t)*q,h,d+sin(t)*Q],[a+cos(u)*q,h,d+sin(u)*Q],E],C)}}}
 return k
}
const toma=(r,l)=>l[floor(r()*l.length)]
function sombrilla(k,a,d,r,g=.85){
 const c=toma(r,lonas),e=r()<.5?c:'#d6d2c4',N=8;k.tubo([a,.5,d],[a,2.36,d],.018,'#c6c8c8')
 for(let i=0;i<N;i++){const t=i*2*PI/N,u=(i+1)*2*PI/N,A=[a+cos(t)*g,2.06,d+sin(t)*g],E=[a+cos(u)*g,2.06,d+sin(u)*g],C=i%2?e:c;k.cara('ca_liso',[A,[a,2.4,d],E],C);k.cara('ca_liso',[[A[0],1.94,A[2]],A,E,[E[0],1.94,E[2]]],C)}
}
function silla(k,a,d,mira,c){
 const w=.26,e=a+mira*.27,z=a-mira*.27
 for(const t of [d-w,d+w])k.cara('bca_silla',[[e,0,t],[e,.84,t],[z,.84,t],[z,0,t]],c)
 k.cara('ca_liso',[[e,.42,d-w],[z,.42,d-w],[z,.42,d+w],[e,.42,d+w]],c);k.cara('bca_respaldo',[[z+mira*.05,.42,d-w],[z,.86,d-w],[z,.86,d+w],[z+mira*.05,.42,d+w]],c)
}
function fruta(k,n,a,e,d,D,y,alto){// montón: tapa y cuatro faldas
 const i=.09;k.tapa(n,a+i,e-i,d+i,D-i,y+alto);k.frente(n,a,e,y,y+alto,D,'#d8d8d8',D-i);k.frente(n,e,a,y,y+alto,d,'#d8d8d8',d+i)
 k.cara(n,[[a,y,d],[a+i,y+alto,d+i],[a+i,y+alto,D-i],[a,y,D]],'#cccccc');k.cara(n,[[e,y,D],[e-i,y+alto,D-i],[e-i,y+alto,d+i],[e,y,d]],'#cccccc')
}
function llanta(k,a,d,y,g=.31,h=.2,c='#2b2c2f'){k.torno(a,d,10,[[y,g*.93],[y+h*.5,g],[y+h,g*.93]],c)
 k.tapa('bca_llanta',a-g*.96,a+g*.96,d-g*.96,d+g*.96,y+h)}
// [ancho, fondo, dibujo]. Los de la acera (fondo mayor) van del lado del sardinel, con sombrilla.
const puestos={
 nevera:[.72,.62,(k,r)=>{const c=toma(r,['#a33a36','#d8d8d2','#3c5f8e','#d8d8d2']);k.caja(-.33,.33,.05,1.88,0,.6,c,{n:'ca_nevera',lado:'ca_liso'});k.frente('ca_nevera',-.33,.33,.05,1.88,.606)}],
 mesa:[1.62,.62,(k,r)=>{
  const c=toma(r,['#e6e4dc','#b0443c','#3f6a9c','#e6e4dc','#4f8a58']),m=r()<.6?c:'#e6e4dc',g=.33;silla(k,-.53,.31,1,c);silla(k,.53,.31,-1,c)
  k.frente('bca_mesa',-g,g,0,.72,.61,m);k.frente('bca_mesa',-g,g,0,.72,.01,m);k.lado('bca_mesa',-g,0,.72,.01,.61,m);k.lado('bca_mesa',g,0,.72,.01,.61,m);k.tapa('ca_liso',-g,g,.01,.61,.72,m)
  for(let i=0;i<2;i++)k.torno(-.12+i*.26,.22+r()*.2,5,[[.72,.032],[.88,.032],[.97,.012]],['#6b3b22','#4a2a1c'])
 }],
 gaseosa:[.95,.4,(k,r)=>{for(let i=0;i<2;i++){const c=toma(r,plastico),n=2+floor(r()*3),a=-.46+i*.48;for(let j=0;j<n;j++){const e=(r()-.5)*.04;k.caja(a+e,a+.44+e,j*.27,j*.27+.255,.02,.37,c,{n:'ca_reja',alto:j===n-1?'ca_liso':null,tono:'#4a3a2c'})}}}],
 frutas:[2.1,.74,(k,r,w)=>{
  const n=max(2,min(4,floor(w/.52))),A=n*.52/2,F=frutas.slice();for(let i=F.length;i>1;){const j=floor(r()*i--);[F[i],F[j]]=[F[j],F[i]]}
  for(let i=0;i<n;i++){
   const a=-A+i*.52+.01,e=a+.5,c=toma(r,plastico),C=toma(r,plastico)
   for(const y of [0,.26])k.frente('ca_reja',a,e,y,y+.25,.72,y?c:C);k.tapa(F[i%7],a+.02,e-.02,.38,.7,.5,'#ffffff',.56)
   k.frente('ca_reja',a,e,.52,.78,.36,C);k.tapa(F[(i+n)%7],a+.02,e-.02,.02,.34,.77,'#ffffff',.85)
   if(r()<.5)k.frente('ca_liso',a+.18,a+.32,.52,.62,.7,'#e8dca8')
  }
  for(const a of [-A,A]){const c=toma(r,plastico);for(let j=0;j<3;j++)k.lado('ca_reja',a,j*.26,j*.26+.25,.02,.36,c);for(let j=0;j<2;j++)k.lado('ca_reja',a,j*.26,j*.26+.25,.38,.72,c)}
 }],
 costales:[.98,.44,(k,r)=>{for(let i=0;i<2;i++){const a=-.24+i*.49,h=.62+r()*.14,w=.22,g=.17,t=.2,c=['#ffffff','#e4d8c4','#d8c4a4'][floor(r()*3)],n=r()<.6?'ca_papa':toma(r,frutas)
  const Q=[[a-w,g-.15],[a+w,g-.15],[a+w,g+.24],[a-w,g+.24]],R=[[a-t,g-.11],[a+t,g-.11],[a+t,g+.2],[a-t,g+.2]];for(let j=0;j<4;j++){const m=(j+1)%4;k.cara('ca_costal',[[Q[m][0],0,Q[m][1]],[R[m][0],h,R[m][1]],[R[j][0],h,R[j][1]],[Q[j][0],0,Q[j][1]]],c)}
  k.tapa(n,a-t,a+t,g-.11,g+.2,h-.02,'#ffffff',h+.05)}}],
 vitrina:[1,.5,(k,r)=>{const c=toma(r,['#a8463c','#b99a4c','#c8cac8','#3f6a9c']);k.caja(-.46,.46,.1,.86,.02,.48,c,{alto:null});k.caja(-.44,.44,.86,1.34,.05,.45,'#ffffff',{n:'ca_empanadas',tono:'#c2c4c4'})
  for(const a of [-.3,.3])k.lado('bca_rueda',a<0?-.468:.468,0,.4,.08,.44)
  for(let i=0;i<2;i++)k.torno(-.1+i*.14,.25,5,[[1.34,.03],[1.5,.03],[1.57,.006]],i?'#b0443c':'#b99a4c')}],
 tablero:[.72,.46,(k,r,w,f)=>{const n=f.rubro==='comida'?'ca_menu':'ca_promo',e='#8a6844';k.frente(n,-.32,.32,.02,1.02,.44,'#ffffff',.25);k.frente(n,.32,-.32,.02,1.02,.02,'#ffffff',.21);for(const a of [-.32,.32])k.cara('ca_liso',[[a,.3,.36],[a,1.02,.24],[a,.3,.09]],e)}],
 matera:[.68,.62,(k,r)=>{const c=toma(r,pintura);k.torno(0,.31,10,[[0,.27],[.11,.3],[.23,.27]],c);k.cara('ca_liso',[[-.2,.19,.11],[-.2,.19,.51],[.2,.19,.51],[.2,.19,.11]],'#3b2c22');const h=.75+r()*.35;for(const t of [.4,2]){const x=cos(t)*.42,z=sin(t)*.28;k.cara('bca_planta',[[-x,.17,.31-z],[-x,.17+h,.31-z],[x,.17+h,.31+z],[x,.17,.31+z]])}}],
 ropa:[1.42,.46,(k,r)=>{
  const a=.66,c='#a9abad',j=r()<.4;for(const s of [-a,a]){k.tubo([s,0,.23],[s,1.72,.23],.014,c);k.tubo([s-.004,.03,.03],[s+.004,.03,.43],.014,c)}
  k.frente('ca_liso',-a,a,1.69,1.72,.23,c);k.frente(j?'bca_jeans':'bca_ropa',-a+.02,a-.02,.62,1.72,.3,'#ffffff',.25);k.frente('bca_ropa',a-.05,-a+.05,.7,1.71,.13,'#c9c9c9',.2);if(r()<.5)k.caja(-.5,.1,.0,.3,.05,.4,'#ffffff',{n:'ca_carton',alto:'ca_carton'})
 }],
 maniquies:[1.1,.44,(k,r)=>{for(const a of [-.29,.29]){
  const c=toma(r,tela),s='#c2a288',h=r()*.06;k.torno(a,.22,6,[[.86+h,.155,.1],[1.02+h,.12,.085],[1.27+h,.165,.115],[1.4+h,.175,.075],[1.45+h,.05,.05]],c,.5);k.torno(a,.22,6,[[1.45+h,.05,.05],[1.56+h,.045,.045]],s,.5)
  k.tapa('ca_liso',a-.043,a+.043,.18,.26,1.56+h,s);for(const l of [-1,1])k.cara('ca_liso',[[a+l*.235,1.17+h,.25],[a+l*.165,1.42+h,.24],[a+l*.14,1.33+h,.24],[a+l*.175,1.14+h,.25]],c)
  k.tubo([a,0,.22],[a,.88,.22],.013,'#8d8f91');k.caja(a-.15,a+.15,0,.03,.08,.36,'#6d6f72',{})
 }}],
 zapatos:[1.26,.5,(k,r)=>{const c='#8b8d8f';k.frente('ca_zapatos',-.62,.62,.12,1.5,.46,'#ffffff',.2);for(const a of [-.62,.62])k.cara('ca_liso',[[a,.0,.46],[a,1.52,.2],[a,1.52,.04],[a,.0,.04]],c);k.frente('ca_liso',-.62,.62,0,.12,.46,c);k.tapa('ca_carton',-.55,.1,.05,.19,1.55)}],
 colgados:[1.25,.4,(k,r)=>{const c='#9a9c9e';k.frente('ca_colgados',-.58,.58,.22,1.72,.3,'#ffffff',.1);for(const a of [-.58,.58])k.cara('ca_liso',[[a,0,.36],[a,1.74,.1],[a,1.74,.06],[a,0,.3]],c);k.caja(-.5,.02,0,.24,.1,.38,'#ffffff',{n:'ca_carton',alto:'ca_carton'})}],
 llantas:[1.5,.68,(k,r)=>{
  const n=2+floor(r()*3);for(let i=0;i<n;i++)llanta(k,-.44+(r()-.5)*.06,.33,i*.2);if(r()<.6)llanta(k,.22,.33,0)
  const y=r()<.5?.21:0;k.frente('bca_letrero',.12,.74,y,y+.62,.6,'#ffffff',.5);k.frente('bca_llanta',.74,.12,y,y+.62,.44,'#ffffff',.36)
 }],
 baldes:[.95,.44,(k,r)=>{for(const a of [-.24,.24]){const c=toma(r,plastico),h=.3+floor(r()*3)*.09;k.torno(a,.22,8,[[0,.15],[.27,.19],[h+.04,.19]],c);k.cara('ca_liso',[[a-.15,.25+h*.1,.07],[a-.15,.25+h*.1,.37],[a+.15,.25+h*.1,.37],[a+.15,.25+h*.1,.07]],'#2c2c2e')}}],
 escobas:[.7,.46,(k,r)=>{const c=toma(r,plastico);k.torno(0,.23,8,[[0,.17],[.62,.21]],c);for(const t of [.2,1.8]){const x=cos(t)*.42,z=sin(t)*.2;k.cara('bca_escobas',[[-x,.12,.23-z],[-x,1.42,.23-z],[x,1.42,.23+z],[x,.12,.23+z]])}}],
 bultos:[.8,.5,(k,r)=>{const n=3+floor(r()*3);for(let i=0;i<n;i++){const e=(r()-.5)*.12,g=r()*.05;k.caja(-.32+e,.32+e,i*.14,i*.14+.125,.02+g,.42+g,i%2?'#8f8b82':'#bdb6a6',{})}}],
 cajas:[.85,.48,(k,r)=>{const t={n:'ca_carton',alto:'ca_carton'};k.caja(-.4,.12,0,.36,.03,.44,'#ffffff',t);k.caja(-.32,.08,.36,.64,.05,.4,'#efe4d6',t);if(r()<.7)k.caja(.16,.42,0,.3,.05,.38,'#f4ece0',t)}],
 bolsas:[.85,.5,(k,r)=>{for(const [a,g] of [[-.18,.16],[.16,.135]])k.torno(a,.25,6,[[0,g*.9],[g*.8,g*1.12],[g*1.9,g*.5],[g*2.5,.03],[g*2.9,.06]],r()<.7?'#26272a':'#c4c6c2',r()*2)}],
 // Vendedores con carreta: van hacia el sardinel y los dos costados quedan a la vista.
 fruta:[1.75,.8,(k,r)=>{
  const F=[toma(r,frutas),toma(r,frutas),toma(r,frutas)];if(F[1]===F[0])F[1]=F[0]==='ca_mango'?'ca_aguacate':'ca_mango'
  k.caja(-.75,.75,.6,.78,.04,.76,'#ffffff',{n:'ca_madera',alto:'ca_madera',atras:true});for(let i=0;i<3;i++)fruta(k,F[i],-.71+i*.48,-.25+i*.48,.1,.7,.78,.1+r()*.08)
  for(const d of [.02,.78])k.frente('bca_rueda',-.62,.06,0,.68,d,'#ffffff');for(const d of [.1,.7])k.tubo([.62,0,d],[.62,.6,d],.02,'#6b4d33');k.tubo([.7,.7,.12],[.98,.86,.12],.016,'#6b4d33');k.tubo([.7,.7,.68],[.98,.86,.68],.016,'#6b4d33')
  k.frente('ca_liso',-.2,.12,.95,1.17,.42,'#dcc873');sombrilla(k,.36,.4,r)
 },1],
 jugo:[1.15,.7,(k,r)=>{k.caja(-.48,.48,.14,.94,.08,.62,'#ffffff',{n:'ca_jugo',atras:true,tono:'#c6c8c8'});fruta(k,'ca_naranja',-.45,.12,.12,.58,.94,.17);k.caja(.2,.42,.94,1.24,.24,.46,'#b9bcbe',{atras:true});k.torno(.31,.35,6,[[1.24,.09],[1.36,.05],[1.37,0]],'#8f9294');for(const d of [.07,.63])for(const a of [-.3,.3])k.frente('bca_rueda',a-.13,a+.13,0,.26,d);sombrilla(k,-.1,.35,r)},1],
 tinto:[1,.62,(k,r)=>{k.caja(-.36,.36,.1,.88,.08,.54,'#ffffff',{n:'ca_tinto',atras:true,tono:'#9c9a92'});for(let i=0;i<3;i++)k.torno(-.24+i*.16,.24,6,[[.88,.058],[1.14,.058],[1.2,.035],[1.21,0]],[toma(r,['#a33a36','#3f6a9c','#b9bcbe','#4f8a58']),'#2c2d30'])
  k.caja(.14,.32,.88,1.0,.26,.46,'#dcd4c0',{});for(const d of [.07,.55])k.frente('bca_rueda',-.33,-.05,0,.28,d);sombrilla(k,.05,.31,r,.8)},1],
 empanada:[1.05,.7,(k,r)=>{const c=toma(r,['#a8463c','#b99a4c','#c8cac8']);k.caja(-.46,.46,.16,.88,.1,.6,c,{atras:true,alto:null});k.caja(-.44,.44,.88,1.36,.13,.57,'#ffffff',{n:'ca_empanadas',atras:true,tono:'#c2c4c4'});for(const d of [.09,.61])k.frente('bca_rueda',-.42,.02,0,.44,d);k.torno(.3,.35,5,[[1.36,.03],[1.52,.03],[1.58,.006]],'#b0443c');sombrilla(k,0,.35,r,.8)},1]
}
// Qué saca cada negocio: lo principal con su peso, y lo menor que lo acompaña.
const negocios={
 tienda:{van:[['nevera',4],['mesa',4],['gaseosa',3],['frutas',2]],extra:['gaseosa','cajas','tablero','matera','bolsas'],dentro:'ca_estantes'},
 panaderia:{van:[['vitrina',4],['mesa',4]],extra:['tablero','cajas','matera']},
 peluqueria:{van:[['tablero',2],['matera',4]],extra:['matera','bolsas']},
 ferreteria:{van:[['escobas',4],['baldes',4],['bultos',3]],extra:['baldes','bultos','cajas','escobas'],dentro:'ca_ferreteria'},
 papeleria:{van:[['colgados',5],['tablero',2]],extra:['tablero','cajas'],dentro:'ca_estantes'},
 comida:{van:[['tablero',4],['mesa',5]],extra:['tablero','costales','bolsas'],dentro:'ca_asadero'},
 miscelanea:{van:[['colgados',5],['ropa',2],['baldes',1]],extra:['cajas','baldes','tablero'],dentro:'ca_estantes'},
 llantas:{van:[['llantas',1]],extra:['matera','baldes'],dentro:'ca_taller'},
 carnes:{van:[['tablero',2],['gaseosa',2],['costales',1]],extra:['tablero','bolsas'],dentro:'ca_carnes'},
 drogueria:{van:[['tablero',1]],extra:['matera'],dentro:'ca_estantes'},
 fruver:{van:[['frutas',1]],extra:['costales','costales','frutas','cajas'],dentro:'ca_estantes'},
 moda:{van:[['ropa',5],['maniquies',5],['zapatos',4]],extra:['maniquies','ropa','cajas','tablero']},
 celulares:{van:[['colgados',5],['tablero',3]],extra:['tablero','cajas']},
 calle:{van:[['tinto',5],['fruta',5],['jugo',3],['empanada',4]],extra:[]}
}
const deAviso=['tienda','panaderia','peluqueria','ferreteria','papeleria','comida','miscelanea','llantas','carnes','drogueria','fruver','moda','celulares']
const motos=['boxer','crypton','pulsar','nmax'],coloresMoto=[0x8c2226,0x1c1e22,0x2b4c86,0x55585c,0x1c1e22]
function pesar(r,l){let s=0;for(const e of l)s+=e[1];s*=r();for(const e of l)if((s-=e[1])<0)return e[0];return l[0][0]}
// Arrume suelto en un patio: [x,z,u,v,lado,semilla,puesto], con u,v a lo largo del muro y el lado hacia afuera. Sin puesto se sortea.
const arrumes=['costales','cajas','gaseosa','costales','frutas','bultos','cajas','gaseosa','costales','cajas'],tonosPatio=new Map()
export const fondoDe=t=>puestos[t].slice(0,2)
export function arrume(b,sitio,y,altura,T){
 const r=dado(sitio[5]+1),cual=sitio[6];r();puestoSuelto(b,cual??arrumes[floor(r()*arrumes.length)],sitio,y,altura,T,r,cual?'moda':'fruver',cual?9:1.04)
}
const dado=s=>()=>{s=s*16807%2147483647;return s/2147483647}
// Cualquier puesto de la lista, por su nombre: ropa, maniquies, zapatos, colgados, bultos…
export function puestoSuelto(b,nombre,[x,z,u0,v0,lado,s],y,altura,T,r=dado(s+1),rubro='fruver',ancho=1.04){
 const u=u0*lado,v=v0*lado
 const f={b:{face:(m,p,c,uv)=>b.face(m,p.map(([a,h,e])=>[a,h-altura(a,e),e]),c,uv)},P:(a,h,o)=>{const X=x+u*a+v*o,Z=z+v*a-u*o;return [X,altura(X,Z)+h,Z]}}
 const [w,,dibujo]=puestos[nombre];dibujo(mesaDe(f,0,0,y,c=>tonosPatio.get(c)??tonosPatio.set(c,new T.Color(c)).get(c)),r,min(w,ancho),{rubro})
}
// San Victorino vive de la ropa: casi todos los locales la sacan al andén.
const mundoRopa=([x,z])=>x>1040&&x<1395&&z>8735&&z<8990
// d, si llega, son los datos de la celda: sirven para no tapar árboles ni paraderos.
export function* calle(b,frentes,T,mats,altura,d){
 const chunks=b.chunks;if(!chunks||!piezas.ca_liso||!celdasCasas.has('lamina-calle'))return
 const suelo=yield* leerSuelo(chunks,frentes);yield
 yield* leerPiezas(chunks,frentes);yield
 const tonos=new Map(),color=c=>tonos.get(c)??tonos.set(c,new T.Color(c)).get(c),puestas=[],parqueadas=[],carretas=[]
 const estorbo=[...(d?.[3]??[]).map(e=>[e[0],e[1],.55]),...(d?.[5]??[]).filter(e=>e[0]===3).map(e=>[e[1],e[2],3.2])]
 const en=(f,s,o)=>[f.x+f.u*s+f.v*o,f.z+f.v*s-f.u*o]
 // Los locales de adentro del predio, con otra casa delante, no dan a ninguna calle.
 frentes=frentes.filter(f=>![.4,1.2,2.2,3.4].some(o=>f.vecino(...en(f,f.L/2,o),f.id)))
 let medidos=0
 for(const f of frentes){if(++medidos%16===0)yield;f.medio=en(f,f.L/2,0);f.borde=0;for(let o=.1;o<8&&suelo(...en(f,f.L/2,o))!==null;o+=.2)f.borde=o;f.calzada=f.borde<7.8&&suelo(...en(f,f.L/2,f.borde+.2),1)===1}
 // ¿Cabe entre s±w/2 y o..o+D, parejo, con el paso libre y sin nada delante?
 const cabe=(f,s,w,o,D,acera)=>{
  let y0=null
  for(const i of [-1,0,1])for(const j of [0,.5,1]){const p=en(f,s+i*w/2,o+j*D),y=suelo(...p);if(y===null||f.vecino(...p,f.id))return null;y0??=y;if(abs(y-y0)>.03)return null}
  for(const i of [-1,0,1])for(let t=.25;t<(acera?POSTES:PASO+(D>.5?POSTES:BORDE))+.05;t+=.25)if(suelo(...en(f,s+i*w/2,o+D+t))===null)return null
  if(acera)for(let t=.1;t<=PASO;t+=.3)if(suelo(...en(f,s,o-t))===null)return null
  const [x,z]=en(f,s,o+D/2),g=hypot(w,D)/2
  for(const [X,Z,R] of puestas)if(hypot(X-x,Z-z)<R+g*.92)return null
  for(const [X,Z,R] of estorbo)if(hypot(X-x,Z-z)<R+g)return null
  return y0
 }
 let hechos=0
 for(const f of frentes){
  const {r}=f,azar=[r(),r(),r(),r()]
  if(f.L<2.2)continue
  // En cuadra muy comercial sale más mercancía al andén.
  let cuadra=0;for(const g of frentes)if(g!==f&&hypot(g.medio[0]-f.medio[0],g.medio[1]-f.medio[1])<38)cuadra++
  const victorino=mundoRopa(f.medio);if(azar[0]>(victorino?.94:cuadra>9?.82:cuadra>4?.68:.5))continue
  const V=f.vistas,tipo=e=>e.tipo[0]+(/^.\d/.test(e.tipo)?'':'*'),abajo=V.filter(e=>e.y<.7&&e.h>1.7)
  const abiertos=abajo.filter(e=>tipo(e)==='t'),cortinas=abajo.filter(e=>tipo(e)==='c'&&e.w<3.2),nuevo=V.map(e=>/^ca_a_([a-z]+)\d+$/.exec(e.nombre)?.[1]).find(Boolean),aviso=V.find(e=>/^a\d+$/.test(e.nombre)),propio=f.q.B.rubros?.[aviso?.nombre??V.find(e=>f.q.B.rubros[e.nombre])?.nombre]
  let rubro=nuevo??propio??deAviso[+aviso?.nombre.slice(1)]??(abiertos.some(e=>e.nombre==='t1')?'moda':abiertos.length?'tienda':'calle')
  if(victorino&&rubro!=='comida'&&azar[3]<.8)rubro=azar[3]<.62?'moda':'miscelanea'
  let entrada=toma(()=>azar[1],abiertos)
  // Con la cortina abajo no hay mercancía afuera: o el local abre, o sólo pasa un vendedor de carreta.
  if(!entrada&&cortinas.length&&negocios[rubro].dentro)entrada=toma(()=>azar[1],cortinas)
  else if(!entrada)rubro='calle'
  f.rubro=rubro
  const N=negocios[rubro],cierran=abajo.filter(e=>!abiertos.includes(e)&&!cortinas.includes(e)).map(e=>[e.s-e.w/2-.12,e.s+e.w/2+.12])
  // Frente al local abierto queda libre la entrada, de un metro largo, a un lado.
  for(const e of abiertos.includes(entrada)?abiertos:entrada?[entrada,...abiertos]:abiertos){const g=azar[2]<.5?1:-1,c=e.s+g*(e.w/2-.5);cierran.push([c-.53,c+.53])}
  cierran.sort((a,e)=>a[0]-e[0]);const libres=[];let s=.12;for(const [a,e] of [...cierran,[f.L-.12,f.L]]){if(a-s>.6)libres.push([s,a]);s=max(s,e)}
  let tri=0
  const sacados=new Set()
  // Dos carretas iguales no se paran en la misma cuadra.
  const vendedor=()=>{const l=negocios.calle.van.filter(([n])=>!carretas.some(([m,x,z])=>m===n&&hypot(x-f.medio[0],z-f.medio[1])<45));return l.length&&poner(pesar(r,l),true)}
  const poner=(nombre,carreta)=>{
   if(sacados.has(nombre)&&nombre!=='costales')return false
   if(carreta&&!f.calzada)return false
   const [w0,D,dibujo]=puestos[nombre]
   for(const h of libres.slice().sort((a,e)=>e[1]-e[0]-a[1]+a[0])){
    const w=nombre==='frutas'?max(1.04,min(w0,h[1]-h[0])):w0;if(h[1]-h[0]<w)continue
    const lado=azar[3]<.5,c=lado?h[0]+w/2:h[1]-w/2,losa=f.borde-2.42
    for(const o of carreta?[f.borde-POSTES-D-.12,f.borde-POSTES-D-.7,1.2]:[.1,.34,...losa>.1&&losa<1?[losa]:[]]){
     if(carreta&&o<PASO+.12)continue
     const y=cabe(f,c,w,o,D,carreta);if(y===null)continue
     const [x,z]=en(f,c,o+D/2),k=mesaDe(f,c,o,altura(x,z)+y-f.piso,color);sacados.add(nombre);if(carreta)carretas.push([nombre,x,z]);dibujo(k,r,w,f);tri+=k.tri;puestas.push([x,z,hypot(w,D)/2]);if(lado)h[0]+=w+.12;else h[1]-=w+.12
     return true
    }
   }
   return false
  }
  if(f.borde<1.7){
   // Andén angosto: nada en el piso; la mercancía cuelga de la pared, al lado de la entrada.
   const h=libres.sort((a,e)=>e[1]-e[0]-a[1]+a[0])[0],que={moda:'bca_ropa',miscelanea:'ca_colgados',papeleria:'ca_colgados',celulares:'ca_colgados'}[rubro]
   if(h&&que&&(cortinas.includes(entrada)||abiertos.length)){const w=min(1.4,h[1]-h[0]),c=azar[3]<.5?h[0]+w/2:h[1]-w/2,k=mesaDe(f,c,0,entrada.y,color);k.frente(que,-w/2,w/2,.95,2.05,.1,'#ffffff',.06)}
   if(cortinas.includes(entrada))f.poner(N.dentro,entrada.s,entrada.y,entrada.o+.014,entrada.w,entrada.h)
   continue
  }
  if(rubro==='calle')vendedor()
  else{
   let algo=poner(pesar(r,N.van))
   for(const e of N.van)if(!algo&&tri<TOPE)algo=poner(e[0])
   if(algo&&tri<150&&r()<.7&&poner(toma(r,N.extra))&&tri<110&&r()<.45)poner(toma(r,N.extra))
   if(algo&&N.dentro&&cortinas.includes(entrada))f.poner(N.dentro,entrada.s,entrada.y,entrada.o+.014,entrada.w,entrada.h)
   if(tri<130&&cuadra>4&&r()<.3)vendedor()
  }
  // Una moto parqueada junto a la pared, con la malla lejana del tráfico.
  if(parqueadas.length<6&&r()<.3)for(const h of libres){
   if(h[1]-h[0]<2.15)continue
   const c=(h[0]+h[1])/2,y=cabe(f,c,2,.15,.72);if(y===null)continue
   const [x,z]=en(f,c,.5),clave=motos[floor(r()*2)+2*(floor(abs(frentes[0].x))%2)],g=r()<.5?1:-1
   if(autoReal(clave,false)){parqueadas.push([x,z,Math.atan2(g*f.u,-g*f.v)+(r()-.5)*.16,y,clave,toma(r,coloresMoto),0]);puestas.push([x,z,1])}
   break
  }
  if(++hechos%3===0)yield
 }
 if(parqueadas.length)yield* instanciarAutos(b,T,mats,altura,parqueadas,2,null,'Motos del andén')
}
