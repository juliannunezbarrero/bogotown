// Calle 93 entre la 11 y la Séptima. Coordenadas locales en metros.
// Accesos, fuentes, bancas y estación tomados de la extracción OSM del mapa.
// El cerramiento occidental se retira hasta el borde del andén del juego.
// Las secciones, acabados y la demarcación vial son aproximaciones.
import {altura} from './relieve.js'
const {cos,sin,hypot,atan2,ceil,PI}=Math
const rejas={
 '4_0':[
  [954.1,-179,954.1,-139],[954.1,-133,954.1,-77],[954.1,-73,954.1,-45],
  [976.55,-37.9,975.52,13],[1146,-100.2,1146.7,-87.9],
  [1146.9,-78.9,1147.5,-59.2],[1147.6,-52.8,1148.05,-31.2],[1148.05,-31.2,1152.56,13,true]
 ],
 '4_1':[[975.52,13,975.01,38.02,true],[1152.96,19.3,1155.39,81.8]]
}
const bancas=[[1074.54,12.84,.42],[1142.73,-.56,1.56],[1091.56,-97.06,.016]]
const estacion=[930.91,-205.65]
const surtidor=[1126.16,-23.54]
export function obstaculosEje93(rectangulo,id){
 if(!rejas[id])return
 for(const [x,z,X,Z] of rejas[id])rectangulo((x+X)*.5,(z+Z)*.5,hypot(X-x,Z-z),.29,atan2(Z-z,X-x))
 if(id!=='4_0')return
 for(const [x,z,a] of bancas)rectangulo(x,z,1.85,.49,a)
 rectangulo(...estacion,1.98,6.9)
 // El otro surtidor ya pertenece a un estanque con colisión propia.
 rectangulo(...surtidor,3.35,3.35)
}

// En el atlas común del arbolado hay 16 barrotes entre x=828 y 988.
// El mismo recorte alfa se usa al proyectar sombra y al reflejar la reja.
const forja=[828/1024,324/1024,988/1024,324/1024,988/1024,348/1024,828/1024,348/1024]
function* cerramiento(b,n,[x,z,X,Z,continuacion]){
 const L=hypot(X-x,Z-z),a=atan2(Z-z,X-x),u=cos(a),v=sin(a)
 const P=(s,y,t=0)=>[x+u*s-v*t,y,z+v*s+u*t]
 const N=ceil(L/5.6),l=L/N
 for(let i=0;i<=N;i++){
  if(i&&i%5===0)yield
  const s=i*l,e=s+l,acceso=i===0||i===N,r=acceso?.47:.295,h=acceso?2.36:1.99
  if(i||!continuacion){
   b.box('cement',0xd9c8ae,...P(s,h*.5),r,h,r,a)
   if(n===2||acceso)b.box('solid',0x795343,...P(s,h+.045),r+.13,.107,r+.13,a)
  }
  if(i===N)break
  // Las testas quedan ocultas en los pilares. La piedra sigue la pendiente.
  const t=.1325,c=.77
  for(const lado of [-t,t]){
   const A=lado>0?s:e,B=lado>0?e:s
   b.face('cement',[P(A,0,lado),P(B,0,lado),P(B,c,lado),P(A,c,lado)],0xc2b49b,[0,0,l/2,0,l/2,c/2,0,c/2])
  }
  b.face('solid',[P(s,c,t),P(e,c,t),P(e,c,-t),P(s,c,-t)],0x817163)
  b.face('follaje',[P(s,c),P(e,c),P(e,1.815),P(s,1.815)],0x37423d,forja)
  b.box('solid',0x334039,...P(s+l*.5,1.71),l,.075,.057,a)
 }
}
function banca(b,n,x,z,a){
 const P=(s,y,t)=>[x+s*cos(a)-t*sin(a),y,z+s*sin(a)+t*cos(a)]
 for(const s of [-.69,.69]){
  b.box('solid',0x4b514f,...P(s,.373,0),.081,.46,.45,a)
  b.box('solid',0x4b514f,...P(s,.81,.205),.059,.62,.058,a)
 }
 const l=n===2?5:1
 for(let i=0;i<l;i++)b.box('solid',i%2?0x956648:0x825438,...P(0,.623,((i+.5)/l-.5)*.48),1.86,.059,.48/l-.014,a)
 for(let i=0;i<2;i++)b.box('solid',0x926145,...P(0,.883+i*.143,.172),1.86,.118,.048,a)
}
function fuente(b,n,x,z,estanque,agua){
 // El lote se asienta al terminar. Compensar la pendiente del terreno para
 // mantener horizontales la lámina de agua y las tazas superpuestas.
 const H=altura(x,z),N=n===2?24:12
 function p(i,r,y){
  const a=i*2*PI/N,X=x+r*cos(a),Z=z-r*sin(a)
  return [X,y===0?0:y+H-altura(X,Z),Z]
 }
 function perfil(m,c,r,y,R,h){
  for(let i=0;i<N;i++){
   const cara=[p(i,r,y),p(i+1,r,y),p(i+1,R,h)]
   if(R)cara.push(p(i,R,h))
   b.face(m,cara,c)
  }
 }
 const piedra=0xbeb198
 if(!estanque){
  perfil('solid',0x988978,1.83,0,1.83,.53)
  perfil('solid',piedra,1.83,.53,1.63,.53)
  perfil('solid',0x766e5f,1.63,.53,1.63,.44)
  perfil(agua,0x557f87,1.63,.44,0,.44)
 }
 perfil('solid',0x9c927e,.34,.08,.19,1.05)
 perfil('solid',piedra,.2,.81,.79,1.15)
 perfil('solid',0xd2c9af,.79,1.15,.79,1.26)
 perfil('solid',piedra,.79,1.26,.72,1.26)
 perfil(agua,0x7da2a2,.72,1.26,0,1.26)
 perfil('solid',piedra,.126,1.26,.081,1.69)
 perfil('solid',piedra,.081,1.69,0,1.69)
 if(n===2&&agua==='estanque'){
  // El chorro y los hilos de rebose comparten el material del estanque.
  const y=estanque?.16:.449
  b.rod(agua,0xffffff,[x,1.68,z],[x,2.005,z],.045,.018,7)
  for(let k=0;k<8;k++){
   const a=PI*k*.25,c=cos(a),s=sin(a)
   const punto=(r,h)=>{
    const X=x+c*r,Z=z+s*r
    return [X,h+H-altura(X,Z),Z]
   }
   b.rod(agua,0xffffff,punto(.726,1.268),punto(.868,1.20),.021,.023,4)
   b.rod(agua,0xffffff,punto(.868,1.20),punto(.986,y),.023,.013,4)
  }
 }
}
function* sendero(b,r){
 // Compartir los dos extremos en cada giro evita huecos en los bordes.
 const normales=r.map(([x,z],j)=>{
  const d=k=>{
   const [X,Z]=r[k],l=hypot(X-x,Z-z)
   return [(X-x)/l,(Z-z)/l]
  }
  const [u,v]=j===0?d(1):d(j-1).map(a=>-a)
  const [a,c]=j===0||j===r.length-1?[u,v]:d(j+1)
  const den=1+u*a+v*c
  return [-(v+c)/den,(u+a)/den]
 })
 let fase=0
 for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1],[X,Z]=r[i],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
  const N=ceil(L/2.4)
  function p(l,t){
   const j=l===0?i-1:l===L?i:null
   if(j===null)return [x+u*l-v*t,.203,z+v*l+u*t]
   return [r[j][0]+normales[j][0]*t,.203,r[j][1]+normales[j][1]*t]
  }
  for(let k=0;k<N;k++){
   const s=k*L/N,e=k+1===N?L:(k+1)*L/N
   for(const [t,d,c] of [[-1.46,-1.31,0x985d46],[-1.31,1.31,0xcebaa3],[1.31,1.46,0x985d46]]){
    const a=(fase+s)/3,h=(fase+e)/3
    b.face('pavers',[p(s,d),p(e,d),p(e,t),p(s,t)],c,[a,d/3,h,d/3,h,t/3,a,t/3])
   }
   if(k%12===11)yield
  }
  fase+=L
 }
}
// Patio reticulado al sur de la casona, ajustado a la ortofoto de 2025.
// Conservar tierra alrededor de los troncos registrados en el inventario JBB.
function* patio(b,arboles){
 const cercanos=arboles.filter(([x,z])=>x>980&&x<1012&&z>-85&&z< -42)
 const tonos=[0xc4b8a9,0xb5a899,0xcbbdae,0xbeb4aa]
 for(let i=0;i<15;i++){
  if(i%4===0)yield
  for(let j=0;j<18;j++){
   if(i>10&&(j<6||j>7)||i<5&&j>15)continue
   const x=982+2*i,z=-81+2*j
   if(cercanos.some(([X,Z])=>Math.abs(x+1-X)<1.1&&Math.abs(z+1-Z)<1.1))continue
   const h=.195,c=tonos[((i>>1)*5+(j>>1)*7)%4]
   b.face('paving',[[x,h,z],[x,h,z+2],[x+2,h,z+2],[x+2,h,z]],c,
    [i*.5,j*.5,i*.5,(j+1)*.5,(i+1)*.5,(j+1)*.5,(i+1)*.5,j*.5])
  }
 }
}
function* bicis(b,n){
 const [x,z]=estacion,metal=0x424749
 b.box('solid',metal,x+.54,.205,z,.34,.168,6.7)
 b.box('solid',metal,x+.54,1.19,z-3.22,.21,2.14,.449)
 b.box('solid',0xe7833a,x+.54,1.948,z-3.22,.242,.68,.484)
 for(let i=0;i<8;i++){
  const Z=z-2.58+i*.783
  b.box('solid',metal,x+.54,.486,Z,.22,.572,.142)
  b.box('solid',0xc9c9bb,x+.54,.8,Z,.314,.13,.156)
  if(i!==1&&i!==4&&i!==5)continue
  const P=(s,y,t=0)=>[x+s,y,Z+t]
  const barra=(a,d,c=0xd56e28)=>b.rod('solid',c,a,d,.028,.028,4)
  const m=n===2?14:8
  for(const s of [-.7,.416]){
   const p=(r,k)=>P(s+r*cos(2*PI*k/m),.493+r*sin(2*PI*k/m))
   for(let k=0;k<m;k++){
    const llanta=[p(.336,k),p(.336,k+1),p(.288,k+1),p(.288,k)]
    b.face('solid',llanta,0x232325);b.face('solid',llanta.reverse(),0x232325)
   }
  }
  const A=P(-.7,.493),B=P(-.17,.47),C=P(-.34,1.07),D=P(.25,.949)
  barra(A,B);barra(C,A);barra(B,C);barra(B,D);barra(D,P(.416,.493),metal)
  barra(D,P(.18,1.189),metal);barra(P(.18,1.189,-.237),P(.18,1.189,.237),metal)
  b.box('solid',0x212425,x-.34,1.082,Z,.243,.086,.15)
  yield
 }
}
// Demarcación sobre las líneas de centro del sector para que el desplazamiento
// lateral siga la curva de la vía, también en los paraderos de la Séptima.
function marcas(b,x,z,u,v){
 const P=(s,t)=>[x+u*s-v*t,.204,z+v*s+u*t]
 const blanco=0xccc7b7,amarillo=0xd8ad50
 const cinta=(s,e,o,g,c)=>b.face('paint',[P(s,o+g),P(e,o+g),P(e,o),P(s,o)],c)
 const flecha=(s,t)=>{
  cinta(s-1.7,s+.54,t-.105,.21,blanco)
  b.face('paint',[P(s+.5,t+.56),P(s+1.85,t),P(s+.5,t-.56)],blanco)
 }
 function parada(){
  for(let i=-4;i<=4;i++)cinta(i*2-.58,i*2+.58,.44,.12,amarillo)
  for(const s of [-8.64,8.52]){
   cinta(s,s+.12,.44,2.94,amarillo)
   for(let i=0;i<2;i++){
    const a=s<0?s+.15+i*1.19:s-2.04-i*1.19
    b.face('paint',[P(a,3.38),P(a+.16,3.38),P(a+2.04,.56),P(a+1.88,.56)],amarillo)
   }
  }
 }
 return {flecha,parada,cinta,amarillo,blanco}
}
function diagonal(b,x,z,X,Z){
 const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,N=ceil(l/2.5)
 const P=(k,t)=>[x+k*l/N*u-v*t,.206,z+k*l/N*v+u*t]
 for(let k=0;k<N;k++)b.face('paint',[P(k,.093),P(k+1,.093),P(k+1,-.093),P(k,-.093)],0xcfac58)
}
function* demarcar(b,d,i,j){
 // La cruz de la 93A con la 11 y la cabecera de la 10 en la 92 se
 // distinguen en el mosaico aéreo. Dejar libre la ciclorruta al oriente.
 if(i===3&&j===0){
  diagonal(b,640,-140.8,645.2,-134.8)
  diagonal(b,645.2,-140.8,640,-134.8)
 }
 if(i===3&&j===1){
  for(let z=62;z<=74;z+=2.4)diagonal(b,747.54,z,752.32,z-2.73)
  for(const x of [747.46,752.37])diagonal(b,x,59.16,x,74.25)
 }

 for(const [cm,,nombre,r,unica] of d[0]){
  if(!['Avenida Carrera 11','Carrera 9','Carrera 10','Carrera 9A','Calle 93','Calle 93A','Calle 93B'].includes(nombre))continue
  for(let k=1;k<r.length;k++){
   const [x,z]=r[k-1],[X,Z]=r[k],L=hypot(X-x,Z-z)
   if(L<25||Math.min(x,X)<555||Math.max(x,X)>1180||Math.max(z,Z)>104)continue
   const u=(X-x)/L,v=(Z-z)/L
   const {flecha,cinta,amarillo,blanco}=marcas(b,x,z,u,v)
   if(nombre==='Avenida Carrera 11'){
    if(cm===360)for(const [tipo,px,pz] of d[5]){
     if(tipo!==2)continue
     const s=(px-x)*u+(pz-z)*v
     if(s>0&&s<L&&Math.abs((px-x)*v-(pz-z)*u)<7)marcas(b,x+s*u,z+s*v,u,v).parada()
    }
    if(L>50)flecha(L-17,cm===360?-1.72:0)
   }else{
    const carrera9=nombre==='Carrera 9'&&cm>600
    const a=carrera9&&z===-42.3?2:10,e=carrera9&&(Z===-42.3||Z===13)?L:nombre==='Carrera 10'&&Z===76?L-19:L-10
    for(let s=a;s<e;s+=6.8){
     const fin=Math.min(e,s+2.75)
     cinta(s,fin,-.06,.12,unica?blanco:amarillo)
     if(carrera9)for(const lado of [-1,1])cinta(s,fin,lado*3.38-.05,.1,blanco)
    }
    if(unica&&L>58)flecha(L-16,1.76)
   }
   yield
  }
 }
 if(i===5&&j===0){
  const L=hypot(-10,37.5)
  marcas(b,1175.9,-189.9,-10/L,37.5/L).parada()
 }
}
export function* eje93(b,d,n,i,j,agua='steel'){
 if(!n||i<2||i>5||j<0||j>1)return
 yield* demarcar(b,d,i,j)
 if(i!==4)return
 for(const r of rejas[i+'_'+j])yield* cerramiento(b,n,r)
 if(j===1){
  yield* sendero(b,[[1144.978,13],[1152.84,15.89],[1155.87,17.51]])
  return
 }
 for(const r of [
  [[952.6,-42.03],[976.7,-40.96],[984.0,-38.15],[991.2,-38.1],[1008.63,-40],[1018.77,-39.69],[1053.43,-37.29],[1061.8,-34.1],[1069.1,-32.66],[1105,-10.75],[1113,-4.2],[1118,1.2],[1123,5.1],[1128.4,6.4],[1136,9.7],[1144.978,13]],
  [[1008.63,-41.4],[1008.98,-44.94],[1012.0,-53.3],[1011.9,-69.99],[1016.49,-72.87],[1027.49,-80.34],[1045.77,-83.56],[1075,-87.6],[1111,-83.7],[1141,-86.3],[1148.96,-83.8],[1153,-82.23]],
  [[1116.62,-36.72],[1115.86,-54.31],[1142.54,-55.59],[1150.85,-55.98],[1153.6,-56.04]]
 ])yield* sendero(b,r)
 yield* patio(b,d[3])
 for(const p of bancas)banca(b,n,...p)
 yield
 fuente(b,n,1057.84,-122.01,true,agua)
 fuente(b,n,...surtidor,false,agua)
 yield
 yield* bicis(b,n)
}
