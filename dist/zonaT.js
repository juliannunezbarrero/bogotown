// Zona T peatonal: piso, mobiliario y los catorce frentes que sólo se ven caminando por ella.
// Las esquinas y las calles con carros tienen su modelo de fotos (edificiosFoto.js); aquí van los de adentro,
// que no salían en esas fotos. Plano en zonaTPlano.js, avisos en zonaTMarcas.js, gente en zonaTVida.js.
import {T as Tres,mats,addMat} from './render.js'
import {arbustoOnce} from './arborizacion.js'
import {cristalesParque} from './parque.js'
import {BARRA as B,TALLO as T,enMarco,aMarco,rumboDe,mesas,parasoles,materas,bancas,postes,calentadores,puestos,canecas,musicos,guirnaldas,BOLARDOS,obstaculosT,suerte} from './zonaTPlano.js'
import {adoquinDeNoche} from './adoquinDeNoche.js'
import {marcasT,caras} from './zonaTMarcas.js'
const {cos,sin,PI,min,max,floor,ceil,round,hypot}=Math
export {obstaculosT}

// Color propio de noche: el material mate con luz en uv.x que ya usa Monserrate (mismo programa).
function materiales(){
 cristalesParque()
 if(!mats.calMonserrate){
  const m=addMat('calMonserrate',null,{side:2},'outgoingLight+=timeOfDay*vColor*vUv.x*vec3(.24,.205,.15);')
  m.defines={...m.defines,USE_UV:1}
 }
 adoquinDeNoche(Tres,mats,suerte)
}

// ---------- Piso ----------
// Focos que ya se ven en la calle: postes, parasoles con bombillos, calentadores, puestos y vitrinas. [x,z,fuerza,radio]
const focos=[
 ...postes.map(([m,s,d])=>[...enMarco(m,s,d+(d>2?-1:1)*1.05),.95,3.1]),
 ...parasoles.map(([m,s,d,t])=>[...enMarco(m,s,d),t===2?.85:.6,2]),
 ...calentadores.map(([m,s,d])=>[...enMarco(m,s,d),.5,1.4]),...puestos.map(([m,s,d])=>[...enMarco(m,s,d),.45,1.5]),
 // Lo que se riega por las puertas y ventanas de cada costado.
 ...[[B,12,33,7.6,.3],[B,33,48,2.6,.5],[B,87,97,9.6,.5],[B,38,49,-6,.55],[B,49,69,-9.4,.75],[B,69,114,-9,.6],[T,20,40,10.6,.5],[T,40,60,11.2,.6],[T,60,70,14.6,.5],[T,34,55,-5,.6],[T,55,70.5,-5,.55],[T,14,20,13.6,.55]].flatMap(([m,s0,s1,d,f])=>Array.from({length:max(1,round((s1-s0)/3))},(_,i,n=max(1,round((s1-s0)/3)))=>[...enMarco(m,s0+(i+.5)*(s1-s0)/n,d),f,2.2]))
]
const luzPiso=(x,z)=>{let l=.1;for(const [X,Z,f,r] of focos){const d=((x-X)**2+(z-Z)**2)/(r*r);if(d<9)l+=f*Math.exp(-d*.5)}return min(1.5,l)}
const Y=.355
// Borde norte del carril de la barra: ahí empieza el tallo.
const NORTE=3.05
function* piso(b){
 const losa=(m,s0,s1,S0,S1,d0,d1,c,mat='baldosaT',y=Y,t=1.28)=>{
  // s0,s1 sobre d0 y S0,S1 sobre d1: los paños del cruce terminan en diagonal.
  // Las esquinas giran de modo que la cara mire hacia arriba: el adoquín sólo se dibuja por ese lado.
  const punto=(a,e)=>{const i=s0+(s1-s0)*a,f=S0+(S1-S0)*a;return [i+(f-i)*e,d0+(d1-d0)*e]}
  const fino=mat==='baldosaT',n=fino?max(1,ceil(max(Math.abs(s1-s0),Math.abs(S1-S0))/2-.01)):1,k=fino?max(1,ceil((d1-d0)/2-.01)):1
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
   const p=[punto(i/n,j/k),punto((i+1)/n,j/k),punto((i+1)/n,(j+1)/k),punto(i/n,(j+1)/k)],q=p.map(([s,d])=>{const [x,z]=enMarco(m,s,d);return [x,y,z]})
   b.face(mat,q,c,p.flatMap(([s,d])=>[d/t,s/t]),fino?q.map(([x,,z])=>[0,1+luzPiso(x,z),0]):null)
  }
 }
 const CARRO=[0xbd8b77,0xb78471,0xc3927e],LADO=[0xcbae98,0xc4a590,0xd1b5a0],GRIS=0x8f8d88,TACTIL=0x9b9790
 // Franjas de cada calle: [d0,d1,colores,material,escala].
 const barra=[[-7.4,-3.5,LADO],[-3.5,-3.25,GRIS,'solid'],[-3.25,2.3,CARRO],[2.3,2.45,GRIS,'solid'],[2.45,2.9,TACTIL,,.52],[2.9,NORTE,GRIS,'solid']]
 const tallo=[[-6.4,-.62,LADO],[-.62,-.45,GRIS,'solid'],[-.45,.1,TACTIL,,.52],[.1,.3,GRIS,'solid'],[.3,6,CARRO],[6,6.2,GRIS,'solid'],[6.2,6.55,0x57544f,'solid'],[6.55,6.75,GRIS,'solid'],[6.75,12.7,LADO]]
 const tono=(c,i,j)=>Array.isArray(c)?c[(i*7+j*3)%3]:c
 for(let i=0;i<26;i++){
  const s=12.4+i*4
  for(const [j,[d0,d1,c,m,t]] of barra.entries())losa(B,s,s+4,s,s+4,d0,d1,tono(c,i,j),m,Y,t)
  // Costado sur hasta las fachadas, que se retiran más entre Bruder y Totto.
  if(s<92)losa(B,s,s+4,s,s+4,-11.6,-7.4,tono(LADO,i,1))
  if(i%6===5)yield
 }
 // Andén norte de la barra, a lado y lado del tallo; de 7,2 m para arriba el paño sigue el rumbo del tallo.
 const corte=(d,D)=>{const [,b0]=aMarco(B,...enMarco(T,0,d)),[,b1]=aMarco(B,...enMarco(T,1,d));return (D-b0)/(b1-b0)}
 const enB=(d,D)=>aMarco(B,...enMarco(T,corte(d,D),d))[0],A=7.2
 const o0=enB(12.7,NORTE),O0=enB(12.7,A),e0=enB(-6.4,NORTE),E0=enB(-6.4,A)
 for(let s=12.4;s<o0;s+=4){const f=s+4>=o0;losa(B,s,f?o0:s+4,s,f?O0:s+4,NORTE,A,tono(LADO,round(s),0));if(f)break}
 for(let s=80;s<114;s+=4)losa(B,s,min(114,s+4),s,min(114,s+4),NORTE,A,tono(LADO,round(s),1))
 losa(B,e0,80,E0,80,NORTE,A,LADO[2])
 const g0=enB(-20,A),G0=enB(-20,11.9);losa(B,g0,90,G0,90,A,11.9,LADO[0]);for(let s=90;s<112;s+=4)losa(B,s,min(112,s+4),s,min(112,s+4),A,11.9,tono(LADO,round(s),2))
 for(const [d0,d1,S] of [[12.7,17.2,20],[17.2,19,12],[-11.2,-6.4,18.7],[-16.4,-11.2,12.9]]){const a=corte(d0,A),q=corte(d1,A),m=(max(a,q)+S)/2;losa(T,a,m,q,m,d0,d1,LADO[1]);losa(T,m,S,m,S,d0,d1,LADO[0])}
 yield
 for(const [j,[d0,d1,c,m,t]] of tallo.entries())for(let i=0,s=0;s<89;i++,s=4*i){
  const a=i?s:corte(d0,NORTE),q=i?s:corte(d1,NORTE)
  losa(T,a,s+4,q,s+4,d0,d1,tono(c,i,j),m,Y,t)
 }
 // Retiros más hondos: frente a los parasoles rojos y al 60.
 for(const [s0,s1] of [[30.2,39.9],[60.2,69.8]])for(let s=s0;s<s1;s+=3.5)losa(T,s,min(s1,s+3.5),s,min(s1,s+3.5),12.7,17,tono(LADO,round(s),1))
 losa(T,28.6,34.6,28.6,34.6,-11.6,-6.4,LADO[1])
 yield
 // Rejilla de la cuneta y tapas de las cajas de servicios.
 const tapa=(m,s,d,w,l,c,y=Y+.004)=>losa(m,s-w/2,s+w/2,s-w/2,s+w/2,d-l/2,d+l/2,c,'solid',y)
 for(let s=5.2;s<89;s+=.42)tapa(T,s,6.375,.26,.2,0x161513,Y+.004)
 for(const [m,s,d,w,l] of [[T,40.6,8.7,1.2,.95],[T,45,9.6,1.3,1.1],[T,46.4,8.3,1.1,1.1],[T,58,7.6,1.3,.9],[T,36.4,-4.8,1,1],[B,68.2,-5.6,1.15,.8],[B,66.7,-6.6,1.15,.8],[B,77.6,-7.4,1,.7],[B,64,-5,1.1,1.1],[B,84,4.6,1.3,.9],[B,56,-6.9,1.3,1]]){tapa(m,s,d,w,l,0x827d77);tapa(m,s,d,w-.14,l-.14,0x6f6b66,Y+.006)}
 // Alcorques de concreto de los árboles sembrados en la T.
 for(const [m,s,d,w] of [[T,11.4,-4.2,1.9],[T,21.5,-4.2,1.6],[T,63.4,-3.2,1.5],[T,7.6,8.1,1.9],[T,25.9,8.7,2.6],[T,33.4,8.8,2.4],[T,55.3,9,2.8],[T,83.3,8.6,2.8]]){tapa(m,s,d,w,w,0x9c9992);tapa(m,s,d,w-.36,w-.36,0x4a3a2c,Y+.008)}
 yield
}

// ---------- Mobiliario ----------
const caja=(b,m,c,s,y,d,w,h,l,g=0,mat='solid')=>{const [x,z]=enMarco(m,s,d);b.box(mat,c,x,y+h/2,z,w,h,l,rumboDe(m)+g)}
const palo=(b,m,c,[s,y,d],[S,Q,D],r,n=5,R=r,mat='solid')=>{const [x,z]=enMarco(m,s,d),[X,Z]=enMarco(m,S,D);b.rod(mat,c,[x,y,z],[X,Q,Z],r,R,n)}
const cara=(b,m,pts,c,mat='solid',uv)=>b.face(mat,pts.map(([s,y,d])=>{const [x,z]=enMarco(m,s,d);return [x,y,z]}),c,uv)
// Tapa de un cilindro: horizontal, o de frente a la calle si `parada`.
const disco=(b,m,c,s,y,d,r,parada=false)=>{const q=k=>{const a=k*PI/4;return [s+r*cos(a),y+(parada?r*sin(a):0),d+(parada?0:r*sin(a))]};for(let k=0;k<6;k+=2)cara(b,m,[q(0),q(k+1),q(k+2),q(min(7,k+3))],c)}
const brillo=f=>[f,0,f,0,f,0,f,0]
function silla(b,m,s,d,ds,dd,tipo,y){
 const alta=tipo===2,h=alta?.74:.43,c=[0x7a4a2c,0xc7a571,0x9c1f22][tipo],g=ds?PI/2:0
 caja(b,m,c,s,y+h,d,.42,.045,.42)
 caja(b,m,tipo===1?0x55432f:c,s+ds*.2,y+h+.07,d+dd*.2,.42,alta?.24:.42,.035,g)
 // Dos marcos laterales: a un metro ya se leen como cuatro patas.
 for(const k of [-1,1]){
  const a=ds?0:k*.18,e=ds?k*.18:0
  palo(b,m,alta?c:0x2b2622,[s+a+ds*.19,y,d+e+dd*.19],[s+a+ds*.16,y+h,d+e+dd*.16],.018,3)
  palo(b,m,alta?c:0x2b2622,[s+a-ds*.19,y,d+e-dd*.19],[s+a-ds*.16,y+h,d+e-dd*.16],.018,3)
 }
}
function mesa(b,[m,s,d,tipo,n,alto],i){
 const y=Y+alto,h=tipo===2?1.04:.73
 if(tipo===1){palo(b,m,0x3c3a37,[s,y+h-.03,d],[s,y+h,d],.42,10,.42);const [x,z]=enMarco(m,s,d);for(let k=0;k<4;k++){const p=[0,1,2].map(j=>{const a=(k*2+j)*PI/4;return [x+.42*cos(a),y+h,z+.42*sin(a)]});b.face('solid',[[x,y+h,z],...p.reverse()],0xb9a58a)}}
 else caja(b,m,tipo?0x8a5a33:[0x8d5a35,0x6f4a30][i%2],s,y+h-.04,d,.8,.045,.8)
 palo(b,m,0x242424,[s,y+.03,d],[s,y+h-.04,d],.035,5);caja(b,m,0x242424,s,y,d,.42,.03,.42)
 // Vasos, plato y servilletero.
 const v=suerte(i,4)-.5
 palo(b,m,0xd9b25a,[s+.18,y+h,d+.2*v],[s+.18,y+h+.13,d+.2*v],.032,5);palo(b,m,0xe8e4da,[s-.2,y+h,d-.12],[s-.2,y+h+.015,d-.12],.11,7);disco(b,m,0xf1ede4,s-.2,y+h+.016,d-.12,.11)
 palo(b,m,0x5b2f26,[s-.05,y+h,d+.16],[s-.05,y+h+.2,d+.16],.028,5)
 const l=[[0,1],[0,-1],[1,0],[-1,0]]
 for(let k=0;k<n;k++){const [ds,dd]=l[k];silla(b,m,s+ds*.74,d+dd*.74,ds,dd,tipo,y)}
}
function parasol(b,[m,s,d,tipo,lado]){
 const r=[1.62,1.7,1.86,1.24][tipo],tela=[0x1d1e20,0x8e1e24,0xd9cfb8,0x7d7f80][tipo],Q=Y+[2.72,2.62,2.8,2.6][tipo],cima=Q+[.62,.6,.72,.5][tipo]
 const esq=[[-r,-r],[r,-r],[r,r],[-r,r]]
 for(let k=0;k<4;k++){
  const [a,e]=esq[k],[f,h]=esq[(k+1)%4],n=k%2?tela:new Tres.Color(tela).multiplyScalar(.86).getHex()
  // La lona se enciende por dentro con los bombillos de su propia terraza.
  cara(b,m,[[s,cima,d],[s+a,Q,d+e],[s+f,Q,d+h]],n,'calMonserrate',[4.2,0,1.2,0,1.2,0])
  cara(b,m,[[s+a,Q,d+e],[s+a,Q-.2,d+e],[s+f,Q-.2,d+h],[s+f,Q,d+h]],n,'calMonserrate',brillo(1.2))
  const u=tipo===2?5:3;for(let j=0;j<u;j++){const t=(j+.5)/u;caja(b,m,0xffe2ad,s+a+(f-a)*t,Q-.31,d+e+(h-e)*t,.06,.09,.06,0,'warm')}
  palo(b,m,tipo===2?0xa9713f:0x3b3a38,[s,cima-.05,d],[s+a*.98,Q-.02,d+e*.98],.016,3)
 }
 if(tipo===3){palo(b,m,0x3f4143,[s,Y,d],[s,cima,d],.03,5);caja(b,m,0x5b5b59,s,Y,d,.6,.08,.6);return}
 // Brazo: base con contrapeso, mástil inclinado y tirante hasta la cima.
 const M=d+lado*1.62,metal=tipo===1||tipo===2?0xa8622f:0x9aa0a4,codo=[s,Y+(tipo===2?2.5:2.35),M+lado*.12]
 caja(b,m,tipo===0?0x6e7174:0x9c5a2c,s,Y,M,.72,tipo?.26:.2,.72)
 palo(b,m,metal,[s,Y+.2,M],codo,.055,6);palo(b,m,metal,codo,[s,cima+.1,d+lado*.2],.045,6)
 palo(b,m,0x2a2a2a,[s,cima+.1,d+lado*.2],[s,cima-.1,d],.03,4)
 if(tipo===0)for(const k of [-1,1])palo(b,m,0x77777a,[s+k*.3,Y,M],[s+k*.3,Y+.44,M],.13,6,.07)
}
function planta(b,x,y,z,n,largo,c,i){
 // Hojas anchas en abanico, de plátano o filodendro: dos caras por hoja.
 for(let k=0;k<n;k++){
  const a=k*2.4+i,l=largo*(.75+.4*suerte(k,i)),u=cos(a),v=sin(a),h=l*(.55+.35*suerte(i,k)),w=.13*largo+.05
  const M=[x+u*l*.5,y+h,z+v*l*.5],F=[x+u*l,y+h*.72,z+v*l]
  b.face('solid',[[x,y,z],[M[0]-v*w,M[1],M[2]+u*w],F,[M[0]+v*w,M[1],M[2]-u*w]],c[k%c.length])
 }
}
const HOJA=[0x3f6b32,0x55823c,0x2f5629,0x6b9443]
function matera(b,[m,s,d,tipo,l=1],i){
 const [x,z]=enMarco(m,s,d),gris=0xa39d92
 if(tipo<2){
  const h=tipo?.8:.74
  b.rod('cement',gris,[x,Y,z],[x,Y+h*.55,z],tipo?.3:.24,tipo?.33:.42,10);b.rod('cement',gris,[x,Y+h*.55,z],[x,Y+h,z],tipo?.33:.42,tipo?.35:.46,10)
  b.rod('solid',0x3d3126,[x,Y+h-.07,z],[x,Y+h-.06,z],.4,.01,8)
  if(i%3===2)planta(b,x,Y+h-.08,z,9,.75,[0x6b7f46,0x8a9a52],i);else arbustoOnce(b,x,z,.95+.35*suerte(i,2),Y+h-.1)
 }else if(tipo===4){caja(b,m,gris,s,Y,d,.9,.44,.7,.3,'cement');arbustoOnce(b,x,z,.55,Y+.4)}
 else{
  caja(b,m,tipo===2?0xd8d5cc:0x4b4a45,s,Y,d,l,.52,.56)
  caja(b,m,0x3b2f25,s,Y+.52,d,l-.1,.015,.46)
  const n=ceil(l/.62)
  for(let k=0;k<n;k++){const [a,c]=enMarco(m,s-l/2+(k+.5)*l/n,d);if(tipo===2)planta(b,a,Y+.5,c,6,.92,HOJA,i+k);else arbustoOnce(b,a,c,.62,Y+.48)}
 }
}
function banca(b,[m,s,d]){
 // Lámina gris plegada: tablero de 2 m que baja en dos triángulos hacia puntas opuestas.
 const c=0x6d7470,o=0x59605c,h=Y+.46,A=[s-1,h,d-.3],C=[s+1,h,d-.3],D=[s+1,h,d+.3],E=[s-1,h,d+.3]
 const a=[s-1.02,Y,d-.32],e=[s-.62,Y,d+.32],f=[s+1.02,Y,d+.32],g=[s+.62,Y,d-.32],n=[s,h-.17,d-.2],p=[s,h-.17,d+.2]
 for(const [q,t] of [[[A,E,D,C],c],[[A,C,n],o],[[E,D,p],o],[[A,a,n],c],[[C,g,n],c],[[E,e,p],o],[[D,f,p],o],[[A,a,e,E],c],[[C,g,f,D],c],[[a,e,p,n],o],[[g,f,p,n],o]])cara(b,m,q,t)
}
function poste(b,[m,s,d]){
 const k=d>2?-1:1
 palo(b,m,0x8b9195,[s,Y,d],[s,6.7,d],.085,7,.06,'steel');caja(b,m,0x8f8d88,s,Y,d,.7,.03,.7)
 palo(b,m,0x8b9195,[s,6.7,d],[s,7.25,d+k*.42],.045,5,.045,'steel');palo(b,m,0x8b9195,[s,7.25,d+k*.42],[s,7.3,d+k*.8],.045,5,.045,'steel')
 caja(b,m,0x3d4246,s,7.24,d+k*1.05,.22,.09,.62);cara(b,m,[[s-.09,7.235,d+k*.8],[s-.09,7.235,d+k*1.3],[s+.09,7.235,d+k*1.3],[s+.09,7.235,d+k*.8]],0xfff1d6,'calMonserrate',brillo(9))
}
function* mobiliario(b){
 for(const [i,q] of mesas.entries()){mesa(b,q,i);if(i%6===5)yield}
 for(const [i,q] of parasoles.entries()){parasol(b,q);if(i%5===4)yield}
 for(const [i,q] of materas.entries()){matera(b,q,i);if(i%6===5)yield}
 for(const q of bancas)banca(b,q)
 for(const q of postes)poste(b,q)
 yield
 for(const [m,s,d] of calentadores){
  // Calentador de pirámide: jaula, llama y sombrero.
  caja(b,m,0x5d5a55,s,Y,d,.46,.5,.46)
  for(const [a,e] of [[-1,-1],[1,-1],[1,1],[-1,1]])palo(b,m,0x5d5a55,[s+a*.21,Y+.5,d+e*.21],[s+a*.1,Y+1.95,d+e*.1],.016,3)
  palo(b,m,0xff9a3c,[s,Y+.52,d],[s,Y+1.7,d],.05,5,.015,'warm');palo(b,m,0x5d5a55,[s,Y+1.95,d],[s,Y+2.12,d],.3,4,.03)
 }
 for(const [m,s,d,c] of canecas){caja(b,m,c,s,Y+.06,d,.55,.88,.56);caja(b,m,new Tres.Color(c).multiplyScalar(.8).getHex(),s,Y+.94,d,.6,.06,.62)}
 for(const d of BOLARDOS)palo(b,B,0x2b2d2f,[13.1,Y,d],[13.1,Y+.8,d],.07,7),disco(b,B,0x3a3c3e,13.1,Y+.8,d,.07)
 for(const [i,[m,s,d,que]] of puestos.entries()){
  const k=d>0?-1:1
  caja(b,m,que==='dulces'?0x3a3f45:0x4b3326,s,Y+.1,d,1.5,.7,.62)
  for(let j=0;j<24;j++)caja(b,m,[0xd63b2f,0xf0b429,0x2f8f4e,0x2f6fb5,0xe8e4da,0xb54a8e][(j*5+i)%6],s-.66+(j%8)*.19,Y+.8+.05*floor(j/8),d+k*(.2-.2*floor(j/8)),.15,que==='dulces'?.1:.03,.15)
  if(que==='dulces'){const q=Y+2.35;for(let j=0;j<8;j++){const p=t=>[s+1.25*cos(t*PI/4),q-.42,d+1.25*sin(t*PI/4)];cara(b,m,[[s,q,d],p(j),p(j+1)],j%2?0x1f4f86:0x2a6aa8)}palo(b,m,0xb9bcbd,[s,Y+.8,d],[s,q,d],.02,4);caja(b,m,0xffe9b8,s,q-.4,d,.12,.12,.12,0,'warm')}
 }
 // Amplificador, cajón y guitarra (la sostiene el músico de zonaTVida.js).
 {const [m,s,d]=musicos,g=[s-.5,Y+1.06,d+.2]
  caja(b,m,0x1b1b1c,s+.15,Y,d-.35,.5,.46,.3);cara(b,m,[[s-.05,Y+.06,d-.19],[s-.05,Y+.4,d-.19],[s+.35,Y+.4,d-.19],[s+.35,Y+.06,d-.19]],0x46423c)
  caja(b,m,0x9a6234,s+.75,Y,d-.05,.32,.46,.32)
  palo(b,m,0xb8803f,[g[0]+.1,g[1],g[2]-.05],[g[0]+.1,g[1],g[2]+.06],.2,9);palo(b,m,0xb8803f,[g[0]-.16,g[1]+.05,g[2]-.05],[g[0]-.16,g[1]+.05,g[2]+.06],.15,9)
  for(const z of [-.05,.06]){disco(b,m,0xc88f4a,g[0]+.1,g[1],g[2]+z,.2,true);disco(b,m,0xc88f4a,g[0]-.16,g[1]+.05,g[2]+z,.15,true)}
  disco(b,m,0x2a1a10,g[0]-.06,g[1]+.02,g[2]+.066,.05,true)
  palo(b,m,0x4a2f1c,[g[0]-.28,g[1]+.08,g[2]+.03],[g[0]-.78,g[1]+.24,g[2]+.03],.025,4)}
 yield
 for(const [M,s0,s1,d0=7.4,d1=-1.7] of guirnaldas){
  const a=[s0,6.2,d0],e=[s1,6.2,d1],q=t=>[a[0]+(e[0]-a[0])*t,6.2-1.05*sin(PI*t),a[2]+(e[2]-a[2])*t],n=max(9,round(hypot(e[0]-a[0],e[2]-a[2])/.85))
  for(let j=0;j<n;j++){const p=q(j/n),r=q((j+1)/n);palo(b,M,0x2a2826,p,r,.009,3,.009,'hilo');if(j)caja(b,M,0xffe2ad,p[0],p[1]-.15,p[2],.075,.12,.075,0,'warm')}
 }
 yield
}

// ---------- Frentes ----------
// Cada frente trabaja en su fachada: s de derecha a izquierda de quien la mira, y sobre el andén y d hacia la calle.
const fachada=(b,m,s0,s1,d,lado)=>frenteDe(b,enMarco(m,lado>0?s0:s1,d),m.u*lado,m.v*lado,s1-s0)
// Entre dos esquinas; la calle queda a la izquierda de quien va de la primera a la segunda.
const entre=(b,[x,z],[X,Z])=>{const l=hypot(X-x,Z-z);return frenteDe(b,[x,z],(X-x)/l,(Z-z)/l,l)}
function frenteDe(b,[x,z],u,v,L){
 const p=(s,y,D)=>[x+u*s+v*D,y,z+v*s-u*D]
 const pa=(mat,c,s,y,w,h,D,t=1,uv)=>b.face(mat,[p(s-w/2,y,D),p(s-w/2,y+h,D),p(s+w/2,y+h,D),p(s+w/2,y,D)],c,uv??[0,0,0,h/t,w/t,h/t,w/t,0])
 const bloque=(c,s,y,D,w,h,q,mat='solid')=>{
  const a=s-w/2,e=s+w/2,f=y+h,g=D+q,t=mat==='solid'?1:3
  b.face(mat,[p(a,y,g),p(a,f,g),p(e,f,g),p(e,y,g)],c,[0,0,0,h/t,w/t,h/t,w/t,0])
  b.face(mat,[p(a,y,D),p(a,f,D),p(a,f,g),p(a,y,g)],c,[0,0,0,h/t,q/t,h/t,q/t,0]);b.face(mat,[p(e,y,g),p(e,f,g),p(e,f,D),p(e,y,D)],c,[0,0,0,h/t,q/t,h/t,q/t,0])
  b.face('solid',[p(a,f,D),p(e,f,D),p(e,f,g),p(a,f,g)],c)
  if(y>.6)b.face('solid',[p(a,y,D),p(a,y,g),p(e,y,g),p(e,y,D)],c)
 }
 const luz=(c,s,y,w,h,D,f=3)=>pa('calMonserrate',c,s,y,w,h,D,1,brillo(f))
 const vara=(c,a,e,r,n=5,mat='solid')=>b.rod(mat,c,p(...a),p(...e),r,r,n)
 const plano=(c,pts,mat='solid',uv)=>b.face(mat,pts.map(q=>p(...q)),c,uv)
 // Aviso en vector: h es el alto de la mayúscula; f, lo que alumbra de noche.
 const aviso=(k,s,y,h,D,f=5)=>{
  for(const cinta of marcasT[k]){const sube=cinta[1]===0x1b1c1f?.012:cinta[0]===.24?.02:0
   for(const [c,q] of caras(cinta))b.face('calMonserrate',q.map(([a,e])=>p(s-a*h,y+e*h,D+sube)),c,brillo(sube===.012?0:f))}
 }
 // Local hondo: piso, cielo, fondo y costados. `f` es la luz de adentro.
 const salon=(a,e,y,h,q,{fondo=0xb39a7d,muro=0x8d7a66,cielo=0x3a332d,suelo=0x6b5442,f=2.4}={})=>{
  // De noche, más claro arriba, donde están las lámparas.
  f*=1.75;const w=e-a,s=(a+e)/2,u8=brillo(f*.7)
  pa('calMonserrate',fondo,s,y,w,h,-q,1,[f*.6,0,f*1.25,0,f*1.25,0,f*.6,0])
  plano(suelo,[[a,y,-q],[e,y,-q],[e,y,.02],[a,y,.02]],'calMonserrate',brillo(f*.45));plano(cielo,[[a,y+h,-q],[a,y+h,0],[e,y+h,0],[e,y+h,-q]],'calMonserrate',u8)
  plano(muro,[[a,y,-q],[a,y+h,-q],[a,y+h,0],[a,y,0]],'calMonserrate',u8);plano(muro,[[e,y,0],[e,y+h,0],[e,y+h,-q],[e,y,-q]],'calMonserrate',u8)
  for(let k=0,n=max(2,round(w/1.7));k<n;k++)pa('warm',0xffffff,a+(k+.5)*w/n,y+h-.07,.5,.05,-q*.5+.6*(k%2))
 }
 const vidrio=(a,e,y,h,D=.04)=>pa('vitrina93',0x8fa3a5,(a+e)/2,y,e-a,h,D)
 const estantes=(a,e,y,h,D,col,f=3,g=.24)=>{
  f*=1.5
  const filas=max(2,round(h/.42))
  for(let j=0;j<filas;j++){
   const Q=y+j*h/filas;luz(0x4a3526,(a+e)/2,Q,e-a,.05,D+.3,f*.7)
   for(let s=a+.14,k=0;s<e-.1;s+=g,k++)luz(col[floor(suerte(j*9+k,a+Q)*col.length)],s,Q+.05,g*.68,h/filas*(.5+.25*suerte(k,j)),D+.27,f)
  }
 }
 const maniqui=(s,y,D,ropa,falda,f=3)=>{
  f*=1.4
  luz(falda,s,y+.1,.26,.78,D,f);luz(ropa,s,y+.86,.42,.62,D+.02,f);luz(0xcdb8a2,s,y+1.52,.15,.22,D,f)
  for(const k of [-1,1])luz(ropa,s+k*.25,y+.9,.1,.55,D-.02,f)
 }
 const baranda=(a,e,y,D,c=0x26282a)=>{for(const h of [.5,1])vara(c,[a,y+h,D],[e,y+h,D],.022,4);for(let s=a;s<=e+.01;s+=(e-a)/max(1,round((e-a)/1.3)))vara(c,[s,y,D],[s,y+1,D],.022,4)}
 return {L,p,pa,bloque,luz,vara,plano,aviso,salon,vidrio,estantes,maniqui,baranda}
}
// Caja del predio: muros sobre la huella, menos las aristas que tienen fachada propia, y cubierta.
function cuerpo(b,ring,H,c,mat,omite=[]){
 const t=mat==='solid'?1:3
 for(let i=0;i<ring.length;i++){
  if(omite.includes(i))continue
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z)
  b.face(mat,[[x,-.2,z],[x,H,z],[X,H,Z],[X,-.2,Z]],c,[0,0,0,(H+.2)/t,l/t,(H+.2)/t,l/t,0])
 }
 const q=ring.map(([x,z])=>new Tres.Vector2(x,z))
 for(const [i,j,k] of Tres.ShapeUtils.triangulateShape(q,[]))b.face('solid',[k,j,i].map(l=>[ring[l][0],H-.02,ring[l][1]]),0x6f6d68)
}
const LAD='ladrilloFoto',CON='concretoFoto',ROJIZO=0xa5583a

function* bershka(b,ring){
 cuerpo(b,ring,14.6,0xb9b4ab,CON,[0])
 const e=fachada(b,B,48.8,58.8,-11,1),{L,bloque,luz,pa}=e
 e.salon(.3,L-.3,Y+.05,3.7,6,{fondo:0xc9b18c,muro:0xd8cdb9,cielo:0x9a6a3c,f:4.2})
 for(let k=0;k<9;k++)bloque(0xa8743f,L/2,3.62,-.5-k*.6,L-.7,.16,.12)
 e.estantes(.5,3.4,.6,2.3,-5.8,[0x3c4a63,0xd8d2c8,0x8a3b35,0x25272b],3.6,.36);e.estantes(6.4,L-.5,.6,2.3,-5.8,[0x7e8a72,0x25272b,0xc9b9a3,0x40587a],3.6,.36)
 for(const [s,r,f] of [[1.2,0x25272b,0x40587a],[2.3,0xc7b299,0x2b2b2d],[7.4,0x8a3b35,0x33363b],[8.7,0xe3ddd2,0x4d5f7c]])e.maniqui(s,.55,-.7,r,f,3.6)
 e.vidrio(.35,3.5,.5,3.2);e.vidrio(6.4,L-.35,.5,3.2)
 for(const s of [.18,3.6,6.3,L-.18])bloque(0x26272a,s,Y,-.1,.34,3.6,.3)
 bloque(0x232427,L/2,3.95,-.1,L,.95,.55);e.aviso('bershka',L/2+.9,4.13,.56,.47,6)
 yield
 // Tres pisos de aletas claras entre bandas negras, corridas de piso a piso.
 pa('glass',0x4b5355,L/2,4.9,L,9.4,-.12)
 for(let f=0;f<3;f++){
  const y=4.9+f*3.15
  for(let k=0;k<8;k++){const s=.55+k*1.27+[0,.35,-.1][f];if(s<L-.2)bloque([0xc9b49b,0xbfa88d,0xd2bfa8][(k+f)%3],s,y,-.08,.46,2.8,.34)}
  bloque(0x2a2b2e,L/2,y+2.8,-.1,L,.35,.5)
 }
 for(const s of [.1,L-.1])bloque(0x2a2b2e,s,4.9,-.1,.2,9.6,.5)
}
function* totto(b,ring){
 cuerpo(b,ring,13.2,0x55555a,CON,[3])
 const e=fachada(b,B,58.8,68.85,-11.5,1),{L,bloque,luz}=e,N=0x1b1c1f
 e.salon(1.2,L-1.2,Y+.05,3.3,6,{fondo:0xd9a53a,muro:0x4a4a4e,cielo:0x2b2b2e,f:3.6})
 e.estantes(1.5,L-1.5,.55,2.7,-5.7,[0xd23b2a,0x2a6db0,0x1f2023,0x3f8f55,0xe0a02c,0x7b3f8c],3.6,.46)
 for(let k=0;k<4;k++){const s=2.4+k*1.7;bloque(0x3b3b3e,s,Y,-2.6,.9,.62,.7);luz([0xd23b2a,0x2a6db0,0xe0a02c,0x3f8f55][k],s,1,.5,.6,-2.1,3.4)}
 e.vidrio(1.3,3.7,.5,3);e.vidrio(6.2,L-1.3,.5,3)
 for(const s of [.55,L-.55])bloque(N,s,Y,-.1,1.1,12.5,.4)
 // Salpicaduras blancas en las jambas y la silueta de ciudad al pie.
 for(let k=0;k<46;k++){const s=k%2?.1+.9*suerte(k,1):L-1+.9*suerte(k,2),y=.6+3.1*suerte(k,3),r=.02+.07*suerte(k,4);e.plano(0xe9e8e4,[[s-r,y,.312],[s,y+r*1.4,.312],[s+r,y,.312],[s,y-r,.312]])}
 for(let k=0;k<5;k++)e.pa('solid',0x7c7e80,.14+k*.2,Y,.18,.5+.6*suerte(k,7),.316)
 yield
 // Láminas de color: de verde limón a naranja y rojo, y de vuelta.
 const rampa=[[0,0xb7c22a],[.22,0xd8c02a],[.42,0xe0862a],[.62,0xc3271f],[.78,0xb8241d],[.9,0xe08a2a],[1,0xc3c42c]],a=new Tres.Color(),o=new Tres.Color()
 const color=t=>{let i=1;while(i<rampa.length-1&&t>rampa[i][0])i++;const [x,p]=rampa[i-1],[y,q]=rampa[i];return a.setHex(p).lerp(o.setHex(q),max(0,min(1,(t-x)/(y-x)))).getHex()}
 for(const [y,h,q] of [[5.35,3.1,.08],[9.2,3.2,0]]){
  for(let k=0;k<26;k++){const w=(L-2.2)/26,s=L-1.1-(k+.5)*w,c=color(max(0,min(1,k/25+q)));e.plano(c,[[s-w/2,y,-.32],[s-w/2,y+h,-.32],[s+w/2,y+h,-.1],[s+w/2,y,-.1]],'calMonserrate',brillo(2.6))}
  bloque(N,L/2,y+h,-.1,L,.72,.46);yield
 }
 bloque(N,L/2,4.6,-.1,L,.78,.4)
 bloque(0x202124,L/2,3.72,-.1,6.7,1.62,1.35);e.aviso('totto',L/2,4.02,.86,1.27,6)
 // Lona publicitaria: sólo las dos figuras, sin el texto de la campaña.
 e.vara(0x2b2b2d,[2.5,13.1,.4],[2.5,13.1,1.05],.03);bloque(0xe6e4df,3.1,6.1,.92,2.3,7,.03)
 for(const [s,c] of [[2.7,0x2a2b2e],[3.55,0xb9b2a6]]){e.pa('solid',c,s,8.6,.5,1.5,.96);e.pa('solid',c===0x2a2b2e?0x55575a:0xd8d2c6,s,10.1,.55,1.1,.96);e.pa('solid',0xb08a6c,s,11.25,.24,.32,.96)}
}
function* pullBear(b,ring,oysho){
 const H=12.3,e=oysho?fachada(b,B,78.95,89.1,-10.8,1):fachada(b,B,68.9,78.95,-11.45,1),{L,bloque,luz,pa}=e,W=0xe4e3df
 cuerpo(b,ring,H,W,CON,[oysho?1:0])
 const tramos=oysho?[[.4,3.2],[3.7,6.4],[6.9,L-.4]]:[[.4,2.9],[3.1,7],[7.2,L-.4]]
 e.salon(.3,L-.3,Y+.05,oysho?3.2:3.9,5,{fondo:oysho?0xb9a28a:0xd9d5cc,muro:0xc9c3b8,cielo:0x6a655e,f:3.8})
 for(const [i,[a,z]] of tramos.entries()){
  if(i!==1){e.vidrio(a,z,.62,oysho?2.7:2.6);bloque(W,(a+z)/2,Y,-.1,z-a,.27,.3)
   for(let k=0;k<2;k++)e.maniqui(a+.6+k*(z-a-1.2),.65,-.6,[0x2e3035,0x8fa0b0,0xd9d2c5,0x6a3f3a][(k+i)%4],[0x3a4a66,0x2b2b2d,0x8a7a66][(k*2+i)%3],3.6)
  }
  e.estantes(a+.1,z-.1,.6,2.2,-4.8,oysho?[0xe2cfc4,0xc79a90,0xf0ebe2,0x8d8a90]:[0x3a4a66,0x2b2b2d,0xd9d2c5,0x7d8a6b],3.2,.34)
 }
 if(oysho){
  bloque(0x1d1e20,L/2,3.45,-.1,L-.8,.95,.32);e.aviso('oysho',L/2,3.68,.5,.24,6)
  for(const s of [3.45,6.65])bloque(0x1d1e20,s,Y,-.06,.12,3.1,.22)
 }else{
  pa('solid',0x4c5355,L/2,3.35,L-.8,1.05,.03);e.aviso('pull',L/2,3.42,.94,.34,6)
  for(const s of [3,7.1])bloque(W,s,Y,-.1,.2,3,.34)
 }
 for(const s of [.2,L-.2])bloque(W,s,Y,-.1,.4,4.3,.4)
 bloque(W,L/2,4.45,-.1,L,.5,.62);yield
 // Arriba: bloque de vidrio en cuadrícula, o paneles claros con cortinas en arco.
 for(const y of [4.95,8.45]){
  if(oysho)for(let k=0;k<3;k++){
   const w=(L-.8)/3,s=.4+(k+.5)*w;pa('glass',0x9aa39f,s,y,w-.2,3.2,.02);luz(0xd3cec0,s,y+.1,w-.5,2.5,.05,1.4)
   for(let j=0;j<6;j++){const t=j*PI/6,r=(j+1)*PI/6,R=(w-.5)/2;e.plano(0xd3cec0,[[s,y+2.55,.052],[s+R*cos(t),y+2.55+.5*sin(t),.052],[s+R*cos(r),y+2.55+.5*sin(r),.052]],'calMonserrate',brillo(1.4))}
   bloque(W,s+w/2,y,-.05,.16,3.2,.2)
  }else{
   luz(0xb4c0bd,L/2,y,L-.8,3.2,.02,1.5)
   for(let k=1;k<33;k++)pa('solid',0xdfe3e0,.4+k*(L-.8)/33,y,.035,3.2,.05)
   for(let k=1;k<11;k++)pa('solid',0xdfe3e0,L/2,y+k*3.2/11,L-.8,.035,.055)
  }
  bloque(W,L/2,y+3.2,-.1,L,.32,.4);yield
 }
 for(const s of [.2,L-.2])bloque(W,s,4.9,-.1,.4,H-4.9,.36)
}
function* bruder(b,ring){
 cuerpo(b,ring,5.7,0x3b3a39,CON,[1])
 const e=fachada(b,B,38.35,48.75,-8.2,1),{L,bloque,luz}=e,N=0x222326
 e.salon(.3,L-.3,Y+.05,3.1,7,{fondo:0x7b4f2f,muro:0x5a4030,cielo:0x2a2320,suelo:0x4f3a2b,f:3})
 e.estantes(2.2,L-2.2,1.5,1.7,-6.8,[0xb5762c,0x3f6b32,0x7a2d22,0xd9b25a,0x2f3a45],4,.2);bloque(0x6b4326,L/2,Y,-5.6,6.4,1.1,.6);luz(0xc9b89a,L/2,1.46,6.5,.06,-4.95,3)
 for(let k=0;k<6;k++)e.vara(0xc0702f,[2.4+k*1.1,1.5,-5.3],[2.4+k*1.1,1.95,-5.3],.05,6)
 for(const s of [.15,2.7,5.2,7.7,L-.15])bloque(N,s,Y,-.1,.24,3.2,.26)
 for(const [a,z] of [[.3,2.6],[7.8,L-.3]]){bloque(0x4a2f20,(a+z)/2,Y,-.05,z-a,.85,.18);e.vidrio(a,z,1.2,2.2)}
 yield
 // Toldo de lona gris sobre la terraza y la marquesina negra del letrero.
 for(let k=0;k<5;k++){const w=L/5,a=k*w,z=a+w;e.plano(k%2?0x7a7b7a:0x868786,[[a,3.05,2.9],[a,3.72,.1],[z,3.72,.1],[z,3.05,2.9]]);e.plano(0x6f7070,[[a,3.05,2.9],[z,3.05,2.9],[z,2.8,2.9],[a,2.8,2.9]]);e.vara(0x3a3b3c,[a+.02,3.05,2.88],[a+.02,3.74,.1],.022,4)}
 for(const s of [.1,L/2,L-.1])e.vara(0x3a3b3c,[s,Y,2.85],[s,3.05,2.85],.035,5)
 bloque(N,L/2,3.75,-.2,L,2,.7);bloque(0x303134,L/2,5.7,-.3,L+.2,.12,.95);e.aviso('bruder',L/2,4.16,1.02,.52,7)
 // Buhardilla con su ventana.
 bloque(0xb9b6ae,2.6,5.7,-3.2,3,2.1,1.8);e.pa('glass',0x51595b,2.6,6.1,2.3,1.3,-1.38)
}
// Marquesina de vidrio de Vapiano: parales negros, techo inclinado y divisiones bajas.
function* vapiano(b,ring){
 cuerpo(b,ring,7.9,ROJIZO,LAD)
 const e=fachada(b,B,33.2,48,6.9,-1),{L,bloque,luz,pa,vara}=e,N=0x1f2022,F=3.45
 // Muro de ladrillo del frente sur, que va en leve diagonal: las ventanas salen de él.
 for(const [s,w] of [[4.6,3.4],[9.4,3.4]]){bloque(0x8f8a80,s,4.55,.5,w+.3,.16,.3,CON);pa('glass',0x4d5759,s,4.7,w,1.7,.72);for(const k of [-1,0,1])pa('solid',N,s+k*w/3,4.7,.07,1.7,.74);bloque(N,s,6.4,.5,w+.2,.1,.32)}
 e.aviso('vapiano',4.6,6.72,.62,.76,7)
 luz(0xb98a4a,L/2,Y,L-.6,3.1,.72,2.2);e.estantes(8.6,13.4,1.5,1.7,.74,[0x3f6b32,0xd9b25a,0x7a2d22,0x2f3a45,0xe8e4da],4,.2);bloque(0x5a3b28,11,Y,1.2,4.8,1.05,.5);luz(0xe9e5dc,11,1.41,4.9,.05,1.72,2.5)
 for(const s of [3,6])pa('glass',0x6b5a3f,s,.5,1.4,2.4,.75)
 yield
 const n=8
 for(let k=0;k<=n;k++){const s=k*L/n;vara(N,[s,3.98,.7],[s,3.18,F],.04,4);if(k%2===0)vara(N,[s,Y,F],[s,3.18,F],.055,4)}
 for(const [y,D] of [[3.98,.7],[3.58,2.1],[3.18,F]])vara(N,[0,y,D],[L,y,D],.045,4)
 for(let k=0;k<n;k++){const a=k*L/n,z=a+L/n;e.plano(0x9fb0b2,[[a,3.18,F],[a,3.98,.7],[z,3.98,.7],[z,3.18,F]],'vitrina93')}
 bloque(N,L/2,2.86,F-.06,L,.34,.14);for(const s of [2.6,8.4])e.aviso('vapiano',s,2.92,.2,F+.1,7)
 e.vidrio(0,L,Y,1.15,F);for(const s of [0,L])e.plano(0x8fa3a5,[[s,Y,.7],[s,2.9,.7],[s,2.9,F],[s,Y,F]],'vitrina93')
 for(let k=0;k<7;k++)e.pa('warm',0xffffff,1+k*2.1,3.3,.35,.05,2.6)
 // Plantas colgantes sobre la barra.
 for(let k=0;k<9;k++){const [x,,z]=e.p(8.6+k*.6,0,1.5);planta(b,x,3.3,z,5,-.6,HOJA,k)}
 yield
 // Torre de la esquina con sus ojos de buey, y el machón de concreto.
 const t=fachada(b,T,13,20,15.6,-1)
 t.bloque(ROJIZO,3.6,Y,-.4,5.4,9.6,.55,LAD);t.bloque(0xb3aa98,.55,Y,-.4,.85,9.4,.75,CON)
 for(const [s,y] of [[4.8,5.6],[3.3,6.9],[4.8,8]]){const q=(r,k)=>[s+r*cos(k*PI/7),y+r*sin(k*PI/7),0];for(let k=0;k<14;k++){const a=q(.42,k),z=q(.42,k+1),A=q(.56,k),Z=q(.56,k+1);for(const v of [a,z])v[2]=.17;for(const v of [A,Z])v[2]=.19;t.plano(0x7c4730,[A,Z,z,a]);t.plano(0x3e4a50,[[s,y,.165],a,z],'calMonserrate',brillo(1.5))}}
 // Al pie, puertas de vidrio y el toldo negro que dobla la esquina.
 for(const [a,z] of [[1.3,3.5],[3.8,6.2]]){t.luz(0xb98a4a,(a+z)/2,Y+.1,z-a,2.5,.165,2.6);t.vidrio(a,z,Y+.1,2.5,.2);t.bloque(N,(a+z)/2,Y+.1,.15,.08,2.5,.08)}
 for(let k=0;k<3;k++){const w=2.3,a=.1+k*w,z=a+w;t.plano(k%2?0x26272a:0x202124,[[a,2.9,2],[a,3.4,.15],[z,3.4,.15],[z,2.9,2]])}
 // Costado y ochava que miran al cruce: ventanales con marco negro y visera de teja oscura.
 for(const [i,j] of [[5,6],[4,5],[3,4]]){
  const o=entre(b,ring[i],ring[j]),w=o.L-.5;if(w<.8)continue
  o.luz(0xb98a4a,o.L/2,Y+.2,w,2.5,.04,2.6);o.vidrio(.25,o.L-.25,Y+.2,2.5,.08);const n=max(1,round(w/1.2));for(let k=0;k<=n;k++)o.bloque(N,.25+k*w/n,Y+.2,.02,.08,2.5,.1)
  o.plano(0x2a2b2d,[[0,2.95,1.1],[0,3.6,.05],[o.L,3.6,.05],[o.L,2.95,1.1]]);o.pa('glass',0x505a5c,o.L/2,4.8,w*.8,1.4,.05);o.bloque(0x8f8a80,o.L/2,4.64,0,w*.8+.2,.14,.16,CON)
 }
 t.bloque(0x202124,3.55,2.56,1.97,6.9,.34,.05);t.aviso('vapiano',3.5,2.63,.2,2.04,8)

}
function* vapianoOriente(b,ring){
 cuerpo(b,ring,8,ROJIZO,LAD,[1])
 // Frente al tallo. s=0 al norte: bar de piedra oscura, ladrillo con el letrero, machón y muro verde.
 const e=fachada(b,T,20.05,30,12.3,-1),{L,bloque,luz,pa,vara}=e,N=0x1f2022
 e.salon(.2,L-.4,Y+.05,3,5,{fondo:0x8a5a38,muro:0x7a4a34,cielo:0x2a2522,f:3});e.estantes(.6,3.4,1.2,1.8,-4.8,[0xd9b25a,0x7a2d22,0x3f6b32,0xe8e4da],4,.2)
 for(let k=0;k<4;k++){const s=1.2+k*2.1;bloque(0x6b4326,s,1.05,-2.4,.8,.05,.8);e.vara(0x222222,[s,Y,-2],[s,1.05,-2],.03,4);e.vara(0x2a2a2a,[s,3.3,-2],[s,2.5,-2],.008,3);e.luz(0xffc673,s,2.3,.3,.2,-1.9,7)}
 for(const s of [.1,3.6,5.9,8.3])bloque(ROJIZO,s,Y,-.15,.42,3.1,.3,LAD)
 e.vidrio(.3,3.4,.45,2.9);e.vidrio(3.8,5.7,.45,2.9)
 bloque(0x3a3632,1.75,3.4,-.3,3.6,3.1,.4,CON);pa('glass',0x4a4f4e,1.75,4.3,2.6,1.3,.12);for(const s of [.9,1.75,2.6])pa('solid',N,s,4.3,.06,1.3,.14)
 bloque(ROJIZO,5.7,3.4,-.3,4.4,3.9,.42,LAD);pa('glass',0x505a5c,5.7,4.6,3.3,1.25,.14);for(const k of [-1.65,-.55,.55,1.65])pa('solid',N,5.7+k,4.6,.07,1.25,.16)
 e.plano(0x4a4b4c,[[3.5,7.3,.12],[3.5,8.2,-1.1],[7.9,8.2,-1.1],[7.9,7.3,.12]]);e.aviso('vapiano',5.7,6.22,.6,.17,8)
 bloque(0xb3aa98,8.35,Y,-.4,.85,8.9,.75,CON);yield
 bloque(ROJIZO,9.4,3.3,-.4,1.3,6.2,.5,LAD)
 for(let k=0;k<26;k++){const [x,,z]=e.p(8.95+.95*suerte(k,1),0,.12);planta(b,x,3.9+5.2*suerte(k,2),z,3,.5,k%7===3?[0x9a2a2a,0xb5433a]:HOJA,k)}
 // Baranda y techo de vidrio de la terraza alta.
 e.baranda(.1,3.4,6.5,.05);for(const s of [.1,1.7,3.3])vara(N,[s,6.5,-.1],[s,8.9,-.1],.04,4);e.plano(0x9fb0b2,[[0,8.6,.3],[0,9.2,-3],[3.4,9.2,-3],[3.4,8.6,.3]],'vitrina93')
 // Toldo negro corrido con el nombre en la caída.
 for(let k=0;k<4;k++){const w=L/4,a=k*w,z=a+w;e.plano(k%2?0x26272a:0x202124,[[a,2.95,2.1],[a,3.45,.1],[z,3.45,.1],[z,2.95,2.1]]);e.vara(0x3a3b3c,[a+.03,2.93,2.1],[a+.03,3.42,.1],.02,4)}
 bloque(0x202124,L/2,2.6,2.08,L,.35,.05);for(const s of [2.4,7.2])e.aviso('vapiano',s,2.68,.19,2.15,8)
}
function* parasolesRojos(b,ring){
 cuerpo(b,ring,6.6,ROJIZO,LAD,[2])
 const e=fachada(b,T,30.05,39.95,16.85,-1),{L,bloque,pa,vara}=e,N=0x1f2022
 e.salon(.2,L-.2,Y+.05,2.9,4,{fondo:0x8a4b33,muro:0x6b3d2c,cielo:0x241f1d,f:2.8});e.estantes(5.5,9.2,1.2,1.7,-3.8,[0xd9b25a,0x7a2d22,0x3f6b32],4,.2)
 for(const s of [.15,3.3,6.5,L-.15])bloque(0x2a2624,s,Y,-.1,.26,3,.24)
 bloque(ROJIZO,L/2,3.3,-.2,L,3.5,.3,LAD);for(const s of [2.6,7.2]){pa('glass',0x505a5c,s,4.3,2.7,1.5,.12);for(const k of [-1,0,1])pa('solid',0xded9cf,s+k*1.35,4.3,.09,1.5,.14);bloque(0xb3aa98,s,4.14,-.05,3,.14,.3,CON)}
 // Techo bajo y plano sobre la terraza, con cortinas de lona recogidas.
 bloque(N,L/2,3.15,.1,L,.3,4.05);for(const s of [.12,3.3,6.6,L-.12])vara(N,[s,Y,4],[s,3.15,4],.05,4)
 for(let k=0;k<5;k++)e.plano(0x8a8d8a,[[.2+k*2,2.35,4.02],[.2+k*2,3.15,4.02],[1.9+k*2,3.15,4.02],[1.9+k*2,2.35,4.02]],'vitrina93')
 for(let k=0;k<6;k++)pa('warm',0xffffff,1+k*1.6,3.1,.3,.05,2+(k%2))
 yield
}
function* cerveceria(b,ring){
 cuerpo(b,ring,5.9,0x34322f,CON,[2])
 const e=fachada(b,T,40.05,50,12.7,-1),{L,bloque,luz,pa,vara}=e,N=0x1d1e20
 // s=0 al norte. Vitrina sobre murete de ladrillo hasta 5,7 y entrada abierta hasta el sur.
 e.salon(.25,L-.2,Y+.05,4.7,7,{fondo:0x7d4a30,muro:0x6e4029,cielo:0x1f1c1a,suelo:0x58422f,f:3})
 e.estantes(.6,5.2,1.7,2.2,-6.8,[0xb5762c,0x2f3a45,0x7a2d22,0xd9b25a,0x3f6b32],4.5,.18);bloque(0x4b2f1d,2.9,Y,-5.8,5,1.12,.7);luz(0xb98a4a,2.9,1.48,5.1,.06,-5.05,3.5)
 // Tanques de cobre.
 for(const s of [6.5,7.8,9]){vara(0xb8713c,[s,Y+.4,-5.6],[s,3.1,-5.6],.5,10,'steel');b.rod('steel',0xc98a50,e.p(s,3.1,-5.6),e.p(s,3.55,-5.6),.5,.14,10)}
 bloque(ROJIZO,2.95,Y,-.12,5.5,.78,.26,LAD);bloque(0x8a4a33,2.95,Y+.78,-.16,5.5,.07,.34)
 yield
 for(let k=0;k<=8;k++)bloque(N,.25+k*.68,1.2,-.03,k%4?.045:.12,3.9,.09)
 for(const y of [2.95,3.7,4.42])bloque(N,2.97,y,-.03,5.45,.05,.09)
 e.vidrio(.3,5.7,1.2,3.9,.01)
 bloque(0x231d18,2.95,2.36,-.5,5.3,.62,.08);e.aviso('cerveceria',2.78,2.52,.34,-.4,7)
 bloque(0x231d18,7.9,2.75,-.5,3.6,.55,.08);e.aviso('cerveceria',7.9,2.9,.26,-.4,7)
 for(const s of [.12,5.8,L-.1])bloque(N,s,Y,-.15,.26,5.1,.3)
 bloque(N,L/2,5.1,-.4,L,1.05,.75);bloque(0x151617,L/2,6.15,-1.2,L,.1,1.7)
 // Medallón de la casa: disco dorado con su orla, sin el dibujo menudo.
 for(let k=0;k<16;k++){const q=(r,j)=>[2.4+r*cos(j*PI/8),5.6+r*1.1*sin(j*PI/8),.37];e.plano(0xc9a45c,[[2.4,5.6,.37],q(.36,k),q(.36,k+1)],'calMonserrate',brillo(4));e.plano(0x8a6a34,[q(.36,k),q(.41,k),q(.41,k+1),q(.36,k+1)],'calMonserrate',brillo(4))}
 // Pantalla sobre la entrada; de día está apagada.
 bloque(0x2a2b2d,7.75,3.35,.25,4.3,2.15,.3);luz(0x77756c,7.75,3.45,4.1,1.95,.56,.6)
 for(const s of [6.4,9.2]){bloque(0x23211f,s,Y,.3,1,.34,.4);for(let k=0;k<2;k++){const [x,,z]=e.p(s-.25+k*.5,0,.5);arbustoOnce(b,x,z,.45,.66)}}
 for(let k=0;k<5;k++){const s=.9+k*1.15;vara(0x151515,[s,4.9,-1.6],[s,3.9,-1.6],.01,3);luz(0xffc673,s,3.65,.26,.26,-1.6,8)}
}
function* retiroVerde(b,ring,hondo){
 cuerpo(b,ring,4.7,hondo?0x6f6c62:0x3d423a,CON,[hondo?1:2])
 const e=hondo?fachada(b,T,60.05,69.95,16.85,-1):fachada(b,T,50.05,60,12.95,-1),{L,bloque,vara}=e
 e.salon(.2,L-.2,Y+.05,2.8,5,{fondo:hondo?0x6a7a55:0x7a5a3c,muro:0x5b4a38,cielo:0x2a2622,f:2.8});e.estantes(1,L-5.4,1.2,1.6,-4.8,[0xd9b25a,0x3f6b32,0x7a2d22,0xe8e4da],4,.22)
 for(let k=0;k<=4;k++)bloque(0x272a26,.12+k*(L-.24)/4,Y,-.1,.2,3,.22)
 for(const k of [0,3]){const w=(L-.24)/4;bloque(0x5b3a26,.12+(k+.5)*w,Y,-.05,w-.2,.9,.16);e.vidrio(.2+k*w,(k+1)*w,1.26,1.9)}
 bloque(hondo?0x3f5a38:0x27432e,L/2,3.35,-.2,L,1.35,.5);bloque(0x1f2320,L/2,4.7,-.3,L+.1,.1,.8)
 // Enredadera sobre la cornisa.
 for(let k=0;k<18;k++){const [x,,z]=e.p(.4+k*(L-.8)/17,0,.42);planta(b,x,4.5-.7*suerte(k,3),z,4,.5,HOJA,k)}
 for(let k=0;k<4;k++){const w=L/4,a=k*w,z=a+w,f=hondo?3.4:1.9;e.plano(hondo?0x35593f:0x26272a,[[a,2.75,f],[a,3.35,.3],[z,3.35,.3],[z,2.75,f]]);e.plano(hondo?0x2c4b35:0x1d1e20,[[a,2.75,f],[z,2.75,f],[z,2.52,f],[a,2.52,f]]);vara(0x2f3231,[a+.03,2.73,f],[a+.03,3.33,.3],.02,4)}
 if(hondo)for(const s of [.1,L/2,L-.1])vara(0x2f3231,[s,Y,3.35],[s,2.75,3.35],.035,5)
 yield
}
function* terrazaLadrillo(b,ring){
 // Esquina suroriental del tallo: terraza alta con murete de ladrillo y el local al fondo.
 const P=(s,d)=>enMarco(T,s,d),muro=(a,e)=>{const [x,z]=P(...a),[X,Z]=P(...e),l=hypot(X-x,Z-z);for(const [y,h,c,m] of [[-.1,1.35,0xb0603c,LAD],[1.25,.1,0x8a4a33,'solid']])b.box(m,c,(x+X)/2,y+h/2,(z+Z)/2,l+.2,h,m===LAD?.24:.34,Math.atan2(Z-z,X-x))}
 const borde=[[24.6,-6.35],[18.7,-6.35],[18.6,-11],[12.8,-11.2],[13,-16.1],[7.6,-16.5],[7.9,-20.3]]
 for(let i=1;i<borde.length;i++)if(i!==2)muro(borde[i-1],borde[i])
 // La entrada, con tres peldaños, parte el tramo que mira al sur.
 muro([18.7,-6.35],[18.65,-8.2]);muro([18.6,-9.9],[18.6,-11])
 for(let k=0;k<3;k++){const [x,z]=P(18.5-k*.3,-9.05);b.box('solid',0xa35a3c,x,Y+.32-k*.14,z,.32,.14,1.6,rumboDe(T))}
 const q=ring.map(([x,z])=>new Tres.Vector2(x,z))
 for(const [i,j,k] of Tres.ShapeUtils.triangulateShape(q,[]))b.face('solid',[k,j,i].map(l=>[ring[l][0],Y+.45,ring[l][1]]),0x8a5b42)
 yield
 // Local: ladrillo con ventanas de marco de madera, alero de teja metálica y los ductos de la cocina.
 const caja2=[P(24.7,-10.6),P(24.85,-19.6),P(14.8,-20),P(14.6,-14.6),P(18.9,-14.4),P(18.9,-10.6)]
 cuerpo(b,caja2,5.4,0xb5683f,LAD,[])
 for(const [m,s0,s1,d,l] of [[T,19,24.6,-10.6,1]]){
  const e=fachada(b,m,s0,s1,d,l),{L}=e
  e.luz(0xb98a4a,L/2,.85,L-.8,2.5,.03,2.8);e.vidrio(.4,L-.4,.85,2.5,.08);for(let k=0;k<=4;k++)e.bloque(0x9a6a35,.4+k*(L-.8)/4,.85,.02,.12,2.5,.1)
  e.luz(0xa57c48,L/2,4,L-1,.95,.03,2.4);for(let k=0;k<=5;k++)e.bloque(0x9a6a35,.5+k*(L-1)/5,4,.02,.09,.95,.08)
  e.plano(0x6c6f6e,[[-.4,5.1,1.2],[-.4,5.65,-.5],[L+.2,5.65,-.5],[L+.2,5.1,1.2]]);yield
 }
 const lado=(a,c,f)=>{const [x,z]=P(...a),[X,Z]=P(...c),l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,p=(s,y,d)=>[x+u*s+v*d,y,z+v*s-u*d];f(p,l)}
 for(const [a,c] of [[[14.6,-14.6],[14.8,-20]],[[18.9,-10.6],[18.9,-14.4]],[[18.9,-14.4],[14.6,-14.6]]])for(const s of [-1,1])lado(a,c,(p,l)=>{
  const D=s*.05,f=(x0,x1,y0,y1,m,k,o)=>b.face(m,[p(x0,y0,o),p(x0,y1,o),p(x1,y1,o),p(x1,y0,o)],k,brillo(2.6))
  f(.4,l-.4,1.1,3.2,'calMonserrate',0xa57c48,D);for(let j=0;j<=3;j++)f(.4+j*(l-.8)/3-.05,.4+j*(l-.8)/3+.05,1.1,3.2,'solid',0x9a6a35,D*1.3)})
 for(const [s,d,h,r] of [[21,-13,2.2,.45],[22.6,-14.2,1.6,.3],[17.4,-17.4,1.9,.4]]){const [x,z]=P(s,d);b.rod('steel',0xa5a9aa,[x,5.4,z],[x,5.4+h,z],r,r,9);b.rod('steel',0x8f9394,[x,5.4+h,z],[x,5.7+h,z],r*1.35,.05,9)}
 {const [x,z]=P(21.6,-17);b.box('cement',0x9aa09c,x,6.4,z,4.4,2,3.6,rumboDe(T))}
 for(let k=0;k<9;k++){const [x,z]=P(...[[23.6,-6.9],[21.4,-6.9],[19.4,-7.1],[18,-11.6],[15.6,-11.8],[13.6,-12.6],[13.5,-15],[10,-16.9],[8.2,-18]][k]);if(k%2)planta(b,x,1.2,z,7,.7,HOJA,k);else arbustoOnce(b,x,z,.6,1.1)}
 yield
}
// Pérgola parda de madera con teja, sobre el retiro.
function* pergola(b,ring){
 cuerpo(b,ring,4.9,0xb9ab98,CON,[5])
 const e=fachada(b,T,28.45,34.75,-11.7,1),{L,bloque,vara,pa}=e,M=0x4a3122
 e.salon(.2,L-.2,Y+.05,2.7,4,{fondo:0x8c4f5c,muro:0x7a5a50,cielo:0x2a2320,f:2.8});for(const s of [.12,2.2,4.3,L-.12])bloque(M,s,Y,-.1,.22,2.8,.22)
 e.vidrio(2.3,4.2,.45,2.6);bloque(0xb9ab98,L/2,3.1,-.15,L,1.8,.25,CON)
 for(let k=0;k<10;k++){const w=(L+.2)/10,a=-.1+k*w;e.plano(k%2?0x6b4632:0x5e3d2b,[[a,2.95,5.3],[a,3.85,.05],[a+w,3.85,.05],[a+w,2.95,5.3]])}
 bloque(M,L/2,2.78,5.2,L+.3,.18,.14);for(const s of [.05,L/2,L-.05]){vara(M,[s,Y,5.2],[s,2.8,5.2],.07,4);vara(M,[s,2.7,5.2],[s,3.6,.1],.045,4)}
 for(let k=0;k<5;k++){const s=.7+k*1.2;pa('warm',0xffffff,s,2.7,.14,.14,3.6-(k%2));vara(0x1f1f1f,[s,2.84,3.6-(k%2)],[s,3.3,3.6-(k%2)],.006,3)}
 // Cuerpo que llega al andén, con la puerta vino tinto.
 const f=fachada(b,T,24.75,28.45,-6.2,1);f.pa('calMonserrate',0xb9ab98,1.85,Y,3.6,4.4,.012,1,[2.6,0,.4,0,.4,0,2.6,0])
 f.bloque(0x6b2430,1.2,Y,0,1.2,2.4,.08);f.luz(0xb98a4a,2.75,1.2,1.1,1.4,.04,2.6);f.bloque(0x4a3122,1.85,3,0,3.7,.18,1.1);yield
}
function* isola(b,ring){
 cuerpo(b,ring,7,0x8f867a,CON,[1])
 const e=fachada(b,T,34.65,44.5,-6.3,1),{L,bloque,luz,pa,vara}=e,N=0x1f2022
 e.salon(.2,L-.2,Y+.05,2.9,6,{fondo:0x9a5a36,muro:0x6e4a35,cielo:0x231f1d,f:3.2});e.estantes(3.2,8.6,1.3,1.6,-5.8,[0xd9b25a,0x7a2d22,0x3f6b32,0xe8e4da],4.2,.2);bloque(0x5a3b28,5.9,Y,-4.6,5.4,1.1,.6)
 for(const s of [.12,3,4.8,L-.12])bloque(N,s,Y,-.1,.22,3,.24);e.vidrio(.3,2.9,.45,2.8);e.vidrio(4.9,L-.3,.45,2.8)
 bloque(N,L/2,3.35,-.2,L,.6,1.3);yield
 // Cajón de piedra del segundo piso, con su ventanal cuadriculado.
 const P=0xb39f82,c=4.1,w=6.6,y=3.95,h=3.4
 bloque(P,c,y,-.4,w,.5,.7,CON);bloque(P,c,y+h-.75,-.4,w,.75,.7,CON);for(const k of [-1,1])bloque(P,c+k*(w/2-.4),y,-.4,.8,h,.7,CON)
 luz(0x6f5a43,c,y+.5,w-1.6,h-1.2,-.3,2.2);pa('vitrina93',0x8fa3a5,c,y+.5,w-1.6,h-1.2,.1)
 for(let k=0;k<=8;k++)bloque(N,c-(w-1.6)/2+k*(w-1.6)/8,y+.5,.08,k%2?.05:.1,h-1.25,.08);for(const j of [1,2])bloque(N,c,y+.5+j*(h-1.25)/3,.08,w-1.6,.05,.08)
 e.aviso('isola',c,y+h+.08,.62,.12,9);for(const k of [-.5,.5])vara(N,[c+k,y+h,0],[c+k,y+h+.2,.06],.02,3)
 bloque(0x8f867a,8.7,3.95,-.6,2.2,1.4,.5,CON)
 // El costado sur recibe de noche la luz de la pérgola vecina, que se apaga hacia arriba.
 const o=entre(b,enMarco(T,34.86,-17),ring[1]);o.pa('calMonserrate',0x8f867a,o.L/2,3.9,o.L-.1,3.05,.02,1,[2.4,0,.3,0,.3,0,2.4,0])
}
function* toldosCrudos(b,ring){
 cuerpo(b,ring,5,0x9a8f7f,CON,[3,5])
 const e=fachada(b,T,44.5,51.7,-6.35,1),{L,bloque,luz,vara,pa}=e,N=0x26282a
 e.salon(.2,L-.2,Y+.05,2.8,5,{fondo:0x9a6a42,muro:0x7a5a44,cielo:0x2a2522,f:3});e.estantes(3.4,L-.6,1.3,1.5,-4.8,[0xd9b25a,0x2f3a45,0x7a2d22],4,.2)
 bloque(0xb0603c,4.7,Y,-.12,4.8,.8,.26,LAD);for(const s of [.12,2.2,4.7,L-.12])bloque(N,s,Y,-.1,.18,2.9,.2)
 bloque(0x6b6a62,L/2,3.25,-.2,L,1.4,.35)
 // Torrecita verde con cortina metálica.
 bloque(0x4d6450,1.2,3.3,-.3,2.3,2.9,.65);luz(0xd8d8d2,1.2,3.75,1.8,1.7,.37,1);for(let k=1;k<8;k++)pa('solid',0xb9bab5,1.2,3.75+k*.21,1.8,.02,.375)
 for(let k=0;k<4;k++)e.plano(0x4d6450,[[.05+k*.58,6.05,.95],[.05+k*.58,6.5,.3],[.62+k*.58,6.5,.3],[.62+k*.58,6.05,.95]])
 yield
 // Dos lonas crudas tensadas.
 for(const [a,z] of [[2.5,4.8],[4.9,L]]){e.plano(0xcfc3aa,[[a,2.75,2.7],[a+.2,4.4,.1],[z-.2,4.4,.1],[z,2.75,2.7]]);vara(0x8b8f90,[a,Y,2.7],[a,2.75,2.7],.03,5);vara(0x8b8f90,[z,Y,2.7],[z,2.75,2.7],.03,5)}
 for(let k=0;k<7;k++)pa('warm',0xffffff,2.8+k*.65,2.62,.08,.09,2.68)
 // Retiro del extremo norte.
 const f=fachada(b,T,51.75,54.65,-11.4,1);f.salon(.1,2.8,Y+.05,2.6,3,{f:2.6});f.bloque(0x9a8f7f,1.45,3,-.2,2.9,2,.35,CON)
}
function* toldoVerde(b,ring,corto){
 cuerpo(b,ring,4.9,0x7d7468,CON,[corto?0:1])
 const e=corto?fachada(b,T,64.65,70.45,-6.5,1):fachada(b,T,54.65,64.6,-6.45,1),{L,bloque,vara,pa}=e,V=0x274d3b
 e.salon(.2,L-.2,Y+.05,2.7,6,{fondo:corto?0xb08a5a:0x8a5f3c,muro:0x6e5540,cielo:0x2a2522,f:3.1});e.estantes(1,L-1.6,1.2,1.6,-5.8,[0xd9b25a,0x3f6b32,0xe8e4da,0x7a2d22,0x2f3a45],4,.22);bloque(0x6b4326,L/2,Y,-4.6,L-3,1.05,.6)
 for(let k=0;k<4;k++){const s=1.1+k*(L-2.2)/3;bloque(0x7a4f30,s,1.02,-2,.8,.05,.8);vara(0x222222,[s,Y,-1.6],[s,1.02,-1.6],.03,4)}
 for(const s of [.12,L/3,2*L/3,L-.12])bloque(0x3a2c22,s,Y,-.1,.2,2.8,.22)
 bloque(0x5c5247,L/2,3.2,-.2,L,1.7,.35);yield
 // Lona verde larga, con sus costillas y la caída ondeada.
 const n=round(L/1.25)
 for(let k=0;k<n;k++){const w=L/n,a=k*w,z=a+w;e.plano(k%2?V:0x2d5744,[[a,2.7,2.5],[a,4.25,.16],[z,4.25,.16],[z,2.7,2.5]]);e.plano(k%2?0x22412f:0x264a38,[[a,2.7,2.5],[z,2.7,2.5],[z,2.46,2.5],[a+w/2,2.4,2.5]]);e.plano(0x22412f,[[a,2.7,2.5],[a+w/2,2.4,2.5],[a,2.46,2.5]]);vara(0x2a2c2b,[a+.02,2.68,2.5],[a+.02,4.22,.16],.02,4)}
 for(const s of [.08,L/2,L-.08])vara(0x2a2c2b,[s,Y,2.45],[s,2.7,2.45],.035,5)
 for(let k=0;k<n*2;k++)pa('warm',0xffffff,(k+.5)*L/n/2,2.5,.07,.08,2.35)
}
function* pergolaNorte(b,ring){
 // Costado norte de la barra: pérgola de madera con techo de caña, tras un jardín.
 cuerpo(b,ring,6.4,0xad6242,LAD,[6])
 const e=fachada(b,B,87.6,96.9,11.5,-1),{L,bloque,luz,vara,pa}=e,M=0x3f2a1e
 e.salon(.2,L-.2,Y+.05,2.8,6,{fondo:0x9a6a42,muro:0x7a4a34,cielo:0x2a2320,f:3});e.estantes(1.4,6.2,1.2,1.7,-5.8,[0xd9b25a,0x3f6b32,0x7a2d22,0xe8e4da],4,.2)
 for(const s of [.12,3.1,6.2,L-.12])bloque(M,s,Y,-.1,.2,2.9,.22);e.vidrio(6.3,L-.3,.45,2.7)
 bloque(0xad6242,L/2,3.25,-.25,L,3.15,.35,LAD);luz(0x7c6a4c,2.8,4.1,3.6,1.7,.12,2);pa('vitrina93',0x8fa3a5,2.8,4.1,3.6,1.7,.15);for(const k of [-1.8,0,1.8])bloque(0xa8743f,2.8+k,4.1,.1,.12,1.7,.12)
 yield
 for(let k=0;k<12;k++){const w=(L+.6)/12,a=-.3+k*w;e.plano(k%2?0xc7a468:0xb9955a,[[a,3.1,3.6],[a,3.4,.1],[a+w-.05,3.4,.1],[a+w-.05,3.1,3.6]]);vara(M,[a,3.02,3.7],[a,3.34,.1],.045,4)}
 bloque(M,L/2,2.88,3.5,L+.5,.2,.14);for(let k=0;k<5;k++)vara(M,[.1+k*(L-.2)/4,Y,3.55],[.1+k*(L-.2)/4,2.9,3.55],.075,4)
 for(let k=0;k<6;k++)pa('warm',0xffffff,.9+k*1.5,2.86,.12,.14,2)
}
// Aristas y rumbos tomados de la huella de Catastro de cada predio.
const frentes={
 292351480:bershka,1656283302:totto,1385326686:(b,r)=>pullBear(b,r,false),2127157634:(b,r)=>pullBear(b,r,true),2021907370:bruder,
 1637749007:vapiano,156215397:vapianoOriente,1293227400:parasolesRojos,1568193155:cerveceria,664937168:(b,r)=>retiroVerde(b,r,false),1038878094:(b,r)=>retiroVerde(b,r,true),
 1363913662:terrazaLadrillo,3047440:pergola,1186396720:isola,1004977522:toldosCrudos,1944704764:(b,r)=>toldoVerde(b,r,false),1072805032:(b,r)=>toldoVerde(b,r,true),
 1326781346:pergolaNorte
}
export const frentesT=new Set(Object.keys(frentes).map(Number))
export function* frenteT(b,id,ring){materiales();yield* frentes[id](b,ring)}
export function* peatonalT(b){materiales();yield* piso(b);yield* mobiliario(b)}
// Piezas que comparte la Carrera 13 (carrera13.js).
export {materiales,caja,palo,cara,disco,brillo,planta,HOJA,matera,banca,poste,parasol,mesa,entre,cuerpo,LAD,CON}
