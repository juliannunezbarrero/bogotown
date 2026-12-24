// Recintos anteriores a la renovación del estadio. Medidas en metros del mapa.
import {minusculas,pincel,escribir} from './letraMinuscula.js'
const estadio={celda:'-3_17',predio:2217469445,x:-870.5,z:4335.7,angulo:-.417}
const arena={celda:'-4_16',predio:2217100806,x:-1016.3,z:3998.7,angulo:-.417}
const {abs,atan2,ceil,cos,hypot,max,min,PI,sin}=Math
const vuelta=2*PI
const concreto='#a7a59d', sombra='#494c4b', metal='#62686b', marfil='#dadcd7'
const amarillo='#dfae38', rojo='#aa3935', azul='#285579', blanco='#e4e8df'
const niveles=[12,36,80]
const nivelCampo=3.16

export function sustituye(id,sector){
 return (sector===estadio.celda&&id===estadio.predio)||(sector===arena.celda&&id===arena.predio)
}

function taller(b,s,altura){
 const c=cos(s.angulo),q=sin(s.angulo),q0=q,base=altura(s.x,s.z)
 const transformar=([x,y,z],asentar)=>{
  const X=s.x+x*c-z*q,Z=s.z+x*q+z*c
  return [X,asentar?y:y+base-altura(X,Z),Z]
 }
 const cara=(m,color,p,asentar=false)=>{
  const parte=p.map(a=>transformar(a,asentar))
  const uv=p.flatMap(([x,y,z])=>[x*.22+z*.17,z*.22+y*.23])
  b.face(m,parte,color,uv)
 }
 const piso=(m,color,x1,z1,x2,z2,y,asentar=false)=>{
  cara(m,color,[[x1,y,z1],[x1,y,z2],[x2,y,z2],[x2,y,z1]],asentar)
 }
 const tubo=(m,color,a,c,r,asentar=false,lados=5)=>b.rod(m,color,transformar(a,asentar),transformar(c,asentar),r,r,lados)
 const caja=(m,color,x,y,z,w,h,d,a=0,asentar=false)=>{
  const ca=cos(a),sa=sin(a),p=(i,j,k)=>[x+(i*w*ca-k*d*sa)*.5,y+j*h*.5,z+(i*w*sa+k*d*ca)*.5]
  const A=p(-1,-1,1),B=p(1,-1,1),C=p(1,1,1),D=p(-1,1,1)
  const E=p(-1,-1,-1),F=p(1,-1,-1),G=p(1,1,-1),H=p(-1,1,-1)
  for(const pts of [[A,B,C,D],[F,E,H,G],[B,F,G,C],[E,A,D,H],[D,C,G,H],[E,F,B,A]])cara(m,color,pts,asentar)
 }
 // Cara con normales propias por vértice, o con su uv.
 const lisa=(m,color,p,normales,uv)=>{const q=normales?.map(([x,y,z])=>[x*c-z*q0,y,x*q0+z*c]);b.face(m,p.map(a=>transformar(a)),color,uv??p.flatMap(([x,y,z])=>[x*.22+z*.17,z*.22+y*.23]),q)}
 return {cara,piso,tubo,caja,lisa,transformar,base,altura}
}

function capsula(q,r,largo,y){
 q=(q%1+1)%1*4
 if(q<1)return [r,y,(2*q-1)*largo]
 if(q<2){const a=PI*(q-1);return [cos(a)*r,y,largo+sin(a)*r]}
 if(q<3)return [-r,y,(5-2*q)*largo]
 const a=PI*(q-2)
 return [cos(a)*r,y,-largo+sin(a)*r]
}
function anillo(q,r,y){return [cos(q*vuelta)*r,y,sin(q*vuelta)*r]}
function banda(cara,m,color,a,b,c,d,terreno=false){
 cara(m,color,[a,c,d,b],terreno)
}
function cotaDeSuelo(t,x,z){
 const [X,,Z]=t.transformar([x,0,z],true)
 return t.altura(X,Z)-t.base
}

function* cancha(t,n){
 const {cara,piso,tubo}=t
 // Franja drenante, línea de banda y césped con cortes a 7.5 m.
 for(let j=-8;j<8;j++){
  const a=j*7.5,b=a+7.5
  piso('grass',j%2?'#688749':'#597b43',-37,a,37,b,nivelCampo)
  if(j%4===0)yield
 }
 const y=nivelCampo+.035
 const tinta=(x1,z1,x2,z2)=>piso('solid',blanco,x1,z1,x2,z2,y)
 for(const x of [-34,34])tinta(x-.095,-52.5,x+.095,52.5)
 for(const z of [-52.5,0,52.5])tinta(-34,z-.095,34,z+.095)
 const arco=(x,z,r,inicio,fin,pasos)=>{
  const P=(a,d)=>[x+cos(a)*d,y,z+sin(a)*d]
  for(let j=0;j<pasos;j++){
   const a=inicio+(fin-inicio)*j/pasos,b=inicio+(fin-inicio)*(j+1)/pasos
   banda(cara,'solid',blanco,P(a,r+.092),P(b,r+.092),P(a,r-.092),P(b,r-.092))
  }
 }
 arco(0,0,9.15,0,vuelta,n?40:20)
 tinta(-.13,-.13,.13,.13)
 for(const lado of [-1,1]){
  const fondo=lado*52.5
  for(const [w,d] of [[20.16,16.5],[9.16,5.5]]){
   const z=lado*(52.5-d)
   for(const x of [-w,w])tinta(x-.095,min(fondo,z),x+.095,max(fondo,z))
   tinta(-w,z-.095,w,z+.095)
  }
  const penal=lado*41.5
  tinta(-.13,penal-.13,.13,penal+.13)
  arco(0,penal,9.15,lado<0?.64:PI+.64,lado<0?PI-.64:vuelta-.64,n?16:8)
  for(const x of [-34,34]){
   const a=x>0?(lado>0?PI:PI/2):(lado>0?PI*1.5:0)
   arco(x,fondo,1,a,a+PI/2,5)
  }
  const D=fondo+lado*1.9
  const poste=(color,a,b,r,lados=5)=>tubo('solid',color,[a[0],a[1]+nivelCampo,a[2]],[b[0],b[1]+nivelCampo,b[2]],r,false,lados)
  for(const x of [-3.66,3.66]){
   poste(blanco,[x,.02,fondo],[x,2.44,fondo],.075)
   poste(blanco,[x,2.44,fondo],[x,2.16,D],.039)
   poste(blanco,[x,.02,D],[x,2.16,D],.031)
   if(n)poste(rojo,[x>0?33.7:-33.7,.02,fondo],[x>0?33.7:-33.7,1.43,fondo],.033)
  }
  poste(blanco,[-3.66,2.44,fondo],[3.66,2.44,fondo],.075)
  if(n===2){
   for(let x=-3.65;x<3.7;x+=.46)poste('#bac1b9',[x,.02,D],[x,2.16,D],.010,3)
   for(let h=.02;h<=2.16;h+=.28)poste('#bac1b9',[-3.66,h,D],[3.66,h,D],.010,3)
  }
  yield
 }
}

const letras={
 A:['010','101','111','101','101'], B:['110','101','110','101','110'],
 D:['110','101','101','101','110'], G:['111','100','101','101','111'],
 I:['111','010','010','010','111'], M:['10001','11011','10101','10001','10001'],
 N:['1001','1101','1011','1001','1001'], O:['111','101','101','101','111'],
 R:['110','101','110','101','101'], S:['111','100','111','001','111'],
 T:['111','010','010','010','010'], V:['101','101','101','101','010']
}
const palabra=(texto)=>Array.from({length:5},(_,i)=>Array.from(texto,l=>letras[l]?.[i]??'00').join('0'))
const mensajeOriente=palabra('IDRD BOGOTA')

function* graderia(t,n){
 const {cara,tubo}=t
 const segmentos=n===2?96:n===1?48:20
 const filas=n===2?25:n===1?13:5
 for(let i=0;i<segmentos;i++){
  const a=i/segmentos,b=(i+1)/segmentos
  const P=(r,h,s)=>capsula(a,r,s,h),Q=(r,h,s)=>capsula(b,r,s,h)
  const lateral=i<segmentos/4||i>=segmentos/2&&i<segmentos*.75
  const alto=lateral?23.2:18.8
  const codigo=mensajeOriente[0].length
  const oriente=a<.25
  for(let j=0;j<filas;j++){
   const u=j/filas,v=(j+1)/filas
   const baseGrada=nivelCampo+.54
   const y=baseGrada+(alto-baseGrada)*u**1.24,H=baseGrada+(alto-baseGrada)*v**1.24
   const R=43+23*u,S=43+23*v
   const s=31+16*u,U=31+16*v
   const pasillo=u>.38&&u<.46||u>.71&&u<.77
   const sector=i%max(3,segmentos/12)
   const pintura=oriente||lateral?amarillo:sector<3?rojo:azul
   const grada=pasillo?concreto:pintura
   banda(cara,'cement',concreto,Q(R,y,s),P(R,y,s),Q(R,H,s),P(R,H,s))
   banda(cara,'solid',grada,P(S,H,U),Q(S,H,U),P(R,H,s),Q(R,H,s))
   if(n!==2||pasillo)continue
   const fila=4-min(4,Math.floor(max(0,u-.46)*13))
   for(let k=0;k<7;k++){
    if(k===0&&i%3===0)continue
    const x=a+(b-a)*(k+.12)/7,z=a+(b-a)*(k+.85)/7
    const letra=Math.floor((1-(x-.017)/.216)*codigo)
    const tono=oriente&&u>.47&&u<.86&&mensajeOriente[fila]?.[letra]==='1'?rojo:grada
    const A=h=>capsula(x,R+.48,s+.22,h),B=h=>capsula(z,R+.48,s+.22,h)
    cara('solid',tono,[A(H+.14),B(H+.14),B(H+.43),A(H+.43)])
   }
  }
  cara('solid','#63745d',[P(43,nivelCampo-.02,31),[0,nivelCampo-.02,0],Q(43,nivelCampo-.02,31)])
  // Pasillo exterior de hormigón, apoyos radiales y voladizos de la grada.
  banda(cara,'cement',concreto,P(67,alto+.24,47),Q(67,alto+.24,47),P(64,alto+.24,45),Q(64,alto+.24,45))
  // Intradós opaco con la cara visible hacia el peatón bajo la tribuna.
  banda(cara,'cement','#928e84',Q(66,alto-1.15,47),P(66,alto-1.15,47),Q(47,5.4,33),P(47,5.4,33))
  banda(cara,'cement','#8c8a80',Q(47,5.4,33),P(47,5.4,33),Q(43,nivelCampo-.22,31),P(43,nivelCampo-.22,31))
  // Tapas en los cuatro encuentros de cabeceras bajas con laterales altos.
  if(i%(segmentos/4)===0){
   cara('solid','#99968a',[P(47,5.4,33),P(66,17.65,47),P(66,22.05,47),P(51,9.1,36)])
   cara('solid','#a9a59a',[P(66,17.65,47),P(67,19.12,47),P(67,23.52,47),P(66,22.05,47)])
  }
  banda(cara,'cement',concreto,P(66,alto-1.13,47),Q(66,alto-1.13,47),P(67,alto+.32,47),Q(67,alto+.32,47))
  if(n)tubo('steel',metal,P(67,alto+1.18,47),Q(67,alto+1.18,47),.037)
  if(i%(n===2?2:1)===0){
   const [, ,z]=P(57,0,44),[x]=P(57,0,44)
   tubo('cement',concreto,[x,cotaDeSuelo(t,x,z)-.15,z],P(61,alto*.66,46),n?.56:.75)
   tubo('cement','#96958d',P(54,4.4,40),P(67,alto-.8,47),.67)
   if(n)for(const y of [5.2,11.1]){
    banda(cara,'cement',concreto,P(60,y,45),Q(60,y,45),P(51,y,37),Q(51,y,37))
    tubo('steel',metal,P(60,y+1.04,45),Q(60,y+1.04,45),.052)
   }
  }
  if(i%2===0)yield
 }
}

function* techoEstadio(t,n){
 const {cara,tubo,caja}=t
 const secciones=n===2?26:n===1?14:6
 // Marquesinas laterales independientes, borde alto al campo, extremos descubiertos.
 for(const [inicio,fin,profundo,alto] of [[.004,.266,15.5,29.4],[.484,.758,22.6,31.3]]){
  for(let i=0;i<secciones;i++){
   const A=inicio+(fin-inicio)*i/secciones,B=inicio+(fin-inicio)*(i+1)/secciones
   const P=(q,r,y)=>capsula(q,r,48,y)
   const color=i%3===1?'#b8bdbe':'#c7cccb'
   banda(cara,'steel',color,P(A,68,alto-1.3),P(B,68,alto-1.3),P(A,68-profundo,alto),P(B,68-profundo,alto))
   banda(cara,'solid','#8e999a',P(A,68-profundo,alto-.50),P(B,68-profundo,alto-.50),P(A,68-profundo,alto),P(B,68-profundo,alto))
   if(n){
    tubo('steel',metal,P(A,68,alto-1.25),P(A,68-profundo,alto+.02),.052)
    tubo('steel',metal,P(A,66.5,22.8),P(A,66.5,alto-1.6),.14)
    tubo('steel',metal,P(A,66.5,alto-1.6),P(A,68-profundo,alto-.62),.12)
    tubo('steel',metal,P(A,66.5,alto-3.9),P(A,68-profundo*.6,alto-.92),.085)
   }
   if(i%3===0)yield
  }
 }
 // Cuatro mástiles de iluminación con celosías y matrices de luminarias.
 for(const x of [-50,50])for(const z of [-78,78]){
  const y0=cotaDeSuelo(t,x,z),punta=39.8
  const orden=n===2?9:4
  caja('cement',concreto,x,y0+.4,z,3.8,.8,3.8)
  for(const u of [-1,1])for(const v of [-1,1]){
   tubo('steel','#878d8b',[x+u*1.11,y0,z+v*1.11],[x+u*.69,punta,z+v*.69],n?.12:.20)
   for(let i=0;i<orden;i++){
    const h=y0+(punta-y0)*i/orden,j=y0+(punta-y0)*(i+1)/orden
    const p=1.11-.42*i/orden,r=1.11-.42*(i+1)/orden
    tubo('steel','#858c8d',[x+u*p,h,z+v*p],[x-u*r,j,z+v*r],.062)
    if(n)tubo('steel','#858c8d',[x+u*p,h,z+v*p],[x+u*r,j,z-v*r],.060)
   }
  }
  caja('solid',metal,x,punta,z,6.2,2.26,.64)
  const sentido=z>0?-1:1
  for(let u=-2.55;u<2.6;u+=n?.58:1.13)for(let j=0;j<(n?3:1);j++){
   caja('solid','#f3eee0',x+u,punta+(j-1)*.60,z+sentido*.36,.44,.43,.16)
  }
  yield
 }
}

function* plaza(t,n,curva,r0,r1,media){
 const {cara,tubo,caja}=t
 const sectores=niveles[n]
 for(let i=0;i<sectores;i++){
  const a=i/sectores,b=(i+1)/sectores
  const ancho=q=>r1+media(q)
  const profundo=q=>r0+(ancho(q)-r0)*.58
  banda(cara,'paving',i%7===0?'#c2bdb3':'#d4cfc7',curva(a,ancho(a),.166),curva(b,ancho(b),.166),curva(a,r0,.166),curva(b,r0,.166),true)
  if(n){
   banda(cara,'pavers','#ae8e79',curva(a,profundo(a)+.38,.178),curva(b,profundo(b)+.38,.178),curva(a,profundo(a),.178),curva(b,profundo(b),.178),true)
   banda(cara,'cement',concreto,curva(a,ancho(a),.07),curva(b,ancho(b),.07),curva(a,ancho(a),.176),curva(b,ancho(b),.176),true)
  }
  if(n&&i%(n===2?8:6)===0){
   const [x,,z]=curva(a,ancho(a)-1.4,0)
   const mag=hypot(x,z),dx=x/mag,dz=z/mag
   tubo('solid',metal,[x,.17,z],[x,7.1,z],.088,true)
   tubo('solid',metal,[x,7.05,z],[x-1.25*dx,7.32,z-1.25*dz],.051,true)
   caja('solid',marfil,x-1.25*dx,7.27,z-1.25*dz,.78,.11,.31,atan2(dz,dx),true)
   if(n===2){
    const [u,,v]=curva(a+.024,profundo(a)+.55,0)
    const c=atan2(v,u)+PI/2
    for(const q of [-1,1])caja('cement',concreto,u+q*.87*cos(c),.31,v+q*.87*sin(c),.28,.36,.49,c,true)
    caja('solid','#786354',u,.55,v,2.32,.11,.49,c,true)
   }
  }
  if(i%3===0)yield
 }
}

function* accesosEstadio(t,n){
 const {cara,tubo,caja}=t
 const sectores=n===2?72:n===1?36:12
 const P=(q,r,y)=>capsula(q,r,48,y)
 for(let i=0;i<sectores;i++){
  const a=i/sectores,b=(i+1)/sectores
  const calle=i%(sectores/6)===0
  banda(cara,'cement','#b0ada4',P(a,54,3.6),P(b,54,3.6),P(a,54,4.8),P(b,54,4.8))
  if(!calle){
   const m=i%4===1?'glass':'brick',color=m==='glass'?'#3b4d53':'#8e6653'
   banda(cara,m,color,P(a,54,-.65),P(b,54,-.65),P(a,54,3.6),P(b,54,3.6))
  }else{
   const [x,,z]=P((a+b)*.5,55,0)
   const q=atan2(z,x)+PI/2
   const h=cotaDeSuelo(t,x,z)
   caja('solid',azul,x,h+3.7,z,3.3,.49,.19,q)
   if(n)for(const k of [-1,0,1])caja('steel','#7b827e',x+k*.95*cos(q),h+.81,z+k*.95*sin(q),.58,1.28,.48,q)
  }
  // Muro de fondo en sombra detrás de los huecos de acceso.
  banda(cara,'cement','#444745',P(a,49,-1.5),P(b,49,-1.5),P(a,49,5.8),P(b,49,5.8))
  // Reja abierta en la plaza, con tramos retirados delante de los pórticos.
  if(n&&!calle){
   const p=h=>P(a,72,h),q=h=>P(b,72,h)
   tubo('solid','#595d58',p(.20),p(2.35),.047,true)
   for(const h of [.36,2.10])tubo('solid','#51534e',p(h),q(h),.041,true)
   if(n===2)for(let k=1;k<=5;k++){
    const u=a+(b-a)*k/6
    tubo('solid','#5c5e55',P(u,72,.23),P(u,72,2.21),.019,true,4)
   }
  }
  if(i%6===0)yield
 }
 // Escaleras exteriores diagonales con descansos, largueros y pasamanos.
 for(const lado of [-1,1])for(const centro of [-59,4,54]){
  const x=lado*(abs(centro)>55?60:63)
  const largo=15,ancho=3.15
  const inicio=centro-largo/2,fin=centro+largo/2
  const y0=cotaDeSuelo(t,x,inicio)+.16,alto=max(y0+2,6.55)
  const escalones=n===2?30:n===1?12:4
  for(let i=0;i<escalones;i++){
   const a=inicio+(fin-inicio)*i/escalones,b=inicio+(fin-inicio)*(i+1)/escalones
   const h=y0+(alto-y0)*(i+1)/escalones
   const anterior=y0+(alto-y0)*i/escalones
   t.piso('cement',concreto,x-ancho/2,a,x+ancho/2,b,h)
   cara('cement',concreto,[[x-ancho/2,anterior,a],[x+ancho/2,anterior,a],[x+ancho/2,h,a],[x-ancho/2,h,a]].reverse())
   if(n===2)t.piso('solid','#c7a341',x-ancho/2,a,x+ancho/2,a+.052,h+.006)
   if(n&&i%5===0)for(const u of [x-ancho/2,x+ancho/2])tubo('steel',amarillo,[u,h,a],[u,h+.96,a],.035)
  }
  for(const u of [x-ancho/2,x+ancho/2]){
   tubo('steel',amarillo,[u,y0+.96,inicio],[u,alto+.96,fin],.045)
   tubo('steel',metal,[u,y0-.16,inicio],[u,alto-.16,fin],.15)
  }
  caja('cement',concreto,x-lado*1.3,alto-.13,fin+1.15,ancho+2.6,.26,2.3)
  yield
 }
 // Dos rampas continuas desembocan bajo el primer pasillo lateral.
 for(const lado of [-1,1]){
  const a=lado*70,b=lado*59,z=-29,w=2.2
  const y=cotaDeSuelo(t,a,z)+.173,H=3.05
  const rampa=[[a,y,z-w],[a,y,z+w],[b,H,z+w],[b,H,z-w]]
  cara('cement',concreto,lado>0?rampa.reverse():rampa)
  for(const v of [z-w,z+w]){
   tubo('steel','#90968d',[a,y+.94,v],[b,H+.94,v],.045)
   if(n)for(let j=0;j<=5;j++){
    const q=j/5,x=a+(b-a)*q,h=y+(H-y)*q
    tubo('steel',metal,[x,h,v],[x,h+.94,v],.038)
   }
  }
  yield
 }
 // Cabinas de prensa y túneles bajo las tribunas, con tarjetas de color.
 for(const x of [-1,1]){
  caja('cement','#b6b2a5',x*61.5,13.8,0,2.3,3.1,31)
  for(let j=-6;j<=6;j++){
   caja('glass','#354650',x*62.7,14,j*2.31,.16,1.67,2.09)
   if(n)caja('solid','#7e8583',x*62.8,14,j*2.31+.99,.19,1.85,.075)
  }
  yield
 }
}

// Movistar Arena (foto desde la Carrera 30, febrero de 2026): tambor de siete hileras de cojines de ETFE, cincuenta por vuelta.
const COJINES=50,HILERAS=7,PISO1=3.3,HILADA=3.3
const panza=[56.3,57,57.45,57.65,57.65,57.45,57,56.4]
// Emblema de Movistar en una caja de ancho 1, por el eje del trazo.
const emeMovistar=[[.12,.02],[.075,.22],[.07,.42],[.11,.57],[.2,.62],[.29,.54],[.36,.36],[.43,.17],[.52,.09],[.61,.15],[.68,.34],[.75,.54],[.84,.66],[.92,.61],[.945,.44],[.92,.17]]
const redonda=minusculas(.14)
function* edificioArena(t,n){
 const {cara,tubo,caja}=t,fino=n===2
 const sectores=[25,COJINES,COJINES][n],hileras=n?HILERAS:2,alto=HILADA*HILERAS/hileras,cima=PISO1+HILADA*HILERAS
 const radio=y=>{const u=max(0,min(HILERAS-1e-6,(y-PISO1)/HILADA)),i=Math.floor(u);return panza[i]+(panza[i+1]-panza[i])*(u-i)}
 for(let i=0;i<sectores;i++){
  const a=i/sectores,b=(i+1)/sectores,u=(a+b)/2
  // Pretil, terraza hundida y cúpula blanca.
  banda(cara,'steel','#c5cac9',anillo(a,56.4,cima),anillo(b,56.4,cima),anillo(a,55.4,cima),anillo(b,55.4,cima))
  if(n)banda(cara,'solid','#8b9294',anillo(b,55.4,24.4),anillo(a,55.4,24.4),anillo(b,55.4,cima),anillo(a,55.4,cima))
  banda(cara,'steel','#6c7274',anillo(a,55.4,24.4),anillo(b,55.4,24.4),anillo(a,41.4,24.5),anillo(b,41.4,24.5))
  const techo=[[41.4,25.3],[29,27.4],[14,28.5],[0,28.9]]
  banda(cara,'steel','#b9bebd',anillo(a,41.4,24.5),anillo(b,41.4,24.5),anillo(a,41.4,25.3),anillo(b,41.4,25.3))
  for(let j=1;j<techo.length;j++){
   const [r,h]=techo[j-1],[R,H]=techo[j]
   if(R===0)cara('steel','#e0e3e0',[anillo(a,r,h),[0,H,0],anillo(b,r,h)])
   else banda(cara,'steel',i%5===1?'#d8dcd9':'#e0e3e0',anillo(a,r,h),anillo(b,r,h),anillo(a,R,H),anillo(b,R,H))
  }
  // Primer piso retirado: vidrio, puertas y viga blanca bajo el vuelo del tambor.
  const puerta=i%5===0,R=puerta?51:52.5
  banda(cara,'glass',puerta?'#5a6a6c':i%4===0?'#495f63':'#2b4148',anillo(a,R,-.36),anillo(b,R,-.36),anillo(a,R,2.75),anillo(b,R,2.75))
  banda(cara,'solid','#d9dcda',anillo(a,52.6,2.7),anillo(b,52.6,2.7),anillo(a,52.6,PISO1),anillo(b,52.6,PISO1))
  banda(cara,'steel','#a9b0b0',anillo(a,56.4,PISO1),anillo(b,56.4,PISO1),anillo(a,50.1,PISO1),anillo(b,50.1,PISO1))
  if(n)tubo('steel','#b8c1bf',anillo(a,52.54,.05),anillo(a,52.54,2.8),.09)
  if(fino){
   for(let j=1;j<4;j++)tubo('steel','#a8b4b3',anillo(a+(b-a)*j/4,R+.05,.05),anillo(a+(b-a)*j/4,R+.05,2.7),.04,false,3)
   if(puerta)banda(cara,'solid','#1f7fc4',anillo(a+.003,52.75,2.2),anillo(b-.003,52.75,2.2),anillo(a+.003,52.75,2.65),anillo(b-.003,52.75,2.65))
  }
  // Fondo de las juntas y cojines: cada uno abomba con sus normales, sin triángulos de más.
  if(fino)for(let j=0;j<HILERAS;j+=1)banda(cara,'solid','#7d888c',anillo(a,panza[j]-.14,PISO1+j*HILADA),anillo(b,panza[j]-.14,PISO1+j*HILADA),anillo(a,panza[j+1]-.14,PISO1+(j+1)*HILADA),anillo(b,panza[j+1]-.14,PISO1+(j+1)*HILADA))
  for(let j=0;j<hileras;j++){
   const m=fino?.00022:0,g=fino?.055:0,y0=PISO1+j*alto+g,y1=PISO1+(j+1)*alto-g,tono=['#cfd2d2','#c9cdce','#d3d5d4'][(i*3+j*5)%3]
   const P=(s,v)=>{const y=(y0+y1)/2+v*(y1-y0)/2,q=u+s*((b-a)/2-m);return anillo(q,radio(y)+(s||v?0:.34),y)}
   const N=(s,v)=>{const q=(u+s*(b-a)/2)*vuelta,c=cos(q),z=sin(q),x=c-z*s*.42,w=z+c*s*.42,l=hypot(x,v*.62,w);return [x/l,v*.62/l,w/l]}
   const L=v=>v<0?-.95:v?-.42:-.6
   const pieza=(s0,s1,v0,v1)=>t.lisa('calMonserrate',tono,[P(s0,v0),P(s0,v1),P(s1,v1),P(s1,v0)],[N(s0,v0),N(s0,v1),N(s1,v1),N(s1,v0)],[L(v0),0,L(v1),0,L(v1),0,L(v0),0])
   if(fino)for(const s of [-1,0])for(const v of [-1,0])pieza(s,s+1,v,v+1)
   else pieza(-1,1,-1,1)
  }
  if(i%2===0)yield
 }
 // Lo que va pegado al tambor: x de izquierda a derecha vista desde la calle, desde el punto qc de la vuelta.
 const sobre=(qc,r)=>([x,y])=>anillo(qc-x/(vuelta*r),r,y)
 const poner=(m,color,qc,r,uv)=>p=>{const q=p.map(sobre(qc,r)),[a,b,c]=p;const g=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);t.lisa(m,color,g>0?q:q.reverse(),null,uv?p.flatMap(()=>[uv,0]):null)}
 const lamina=(m,color,qc,r,x0,x1,y0,y1,uv,M=1)=>{for(let i=0;i<M;i++)poner(m,color,qc,r,uv)([[x0+(x1-x0)*i/M,y0],[x0+(x1-x0)*(i+1)/M,y0],[x0+(x1-x0)*(i+1)/M,y1],[x0+(x1-x0)*i/M,y1]])}
 // Pantalla de tres cojines por tres hileras.
 const qp=.4425,rp=58.35,A=10.8,y0=PISO1+2*HILADA,y1=PISO1+5*HILADA
 for(let i=0;i<14;i++)poner('solid','#303841',qp,rp)([[-A+i*2*A/14,y0],[-A+(i+1)*2*A/14,y0],[-A+(i+1)*2*A/14,y1],[-A+i*2*A/14,y1]])
 yield
 if(n){
  const s=rp+.06,B=9.1,luz=5,imagen=fino?6:3
  for(let i=0;i<imagen;i++)lamina('calMonserrate',['#123a63','#1a4f80','#174472','#1f5b8e','#16406b','#113456'][i],qp,s,-B+i*2*B/imagen,-B+(i+1)*2*B/imagen,y0+.35,y1-.35,luz)
  if(fino){
   // Cartel propio: telón azul, cantante de espaldas a la luz, fecha en barras y el emblema del recinto.
   const f=(c,p)=>{for(const q of p)poner('calMonserrate',c,qp,s+.05,luz)(q)}
   f('#2f79b5',[[[-B,y1-1],[-5,y1-.35],[-3.6,y1-.35],[-B,y1-3]],[[-1,y0+.4],[1.4,y0+.4],[3.4,y1-.4],[2.2,y1-.4]],[[5.6,y0+.4],[7,y0+.4],[8.9,y1-2.4],[8.9,y1-.4]]])
   f('#0c1420',[[[-4.9,y0+.4],[-1.8,y0+.4],[-2.4,y0+4.6],[-4.3,y0+4.6]],[[-4.3,y0+4.6],[-2.4,y0+4.6],[-2.8,y0+5.4],[-3.9,y0+5.4]],[[-4.1,y0+5.2],[-2.6,y0+5.2],[-2.7,y0+7],[-4,y0+7]],[[-2.6,y0+4.2],[-.3,y0+5.8],[-.6,y0+6.2],[-2.8,y0+4.9]]])
   f('#e8edf0',[[[.6,y1-2.2],[8,y1-2.2],[8,y1-1.2],[.6,y1-1.2]],[[1.4,y1-4.2],[7.4,y1-4.2],[7.4,y1-3.6],[1.4,y1-3.6]]])
   escribir(poner('calMonserrate','#f1f4f5',qp,s+.07,luz),redonda,'movistar arena',4.7,y1-6.1,.72,.07,8);pincel(poner('calMonserrate','#f1f4f5',qp,s+.07,luz),emeMovistar.map(([x,y])=>[.65+x*1.1,y1-6.1+y*1.1]),.16)
   yield
  }
 }
 if(n){
  // Letrero de lámina: canto oscuro detrás y cara clara encendida de noche, sobre el riel que lo une a la pantalla.
  const qt=.5072,y=PISO1+3*HILADA-1,m='difusorVirrey'
  lamina('solid','#5a6366',qt,58.05,-16.4,12.6,y+.86,y+1.08,0,fino?14:6)
  const capas=fino?[['solid','#51798a',58.25,.1],[m,'#dfe6e8',58.5,0]]:[[m,'#dfe6e8',58.4,0]]
  for(const [mat,color,r,d] of capas){
   const p=poner(mat,color,qt,r)
   escribir(p,redonda,'movistar arena',.4+d,y-d,2.5,.07,n===2?14:8)
   pincel(p,(n===2?emeMovistar:emeMovistar.filter((_,i)=>i%2===0||i===15)).map(([x,h])=>[-16.7+d+x*4.3,y-.35-d+h*4.3]),.66)
   yield
  }
 }
 // Lucernario largo sobre la cúpula.
 caja('steel','#d5d9d7',-2,28.9,0,40,1.5,11.4)
 yield
}

function* equipamientoArena(t,n){
 const {caja,tubo}=t
 // Bolardos y jardineras bajas en la explanada occidental.
 for(const [x,z] of [[-62,-24],[-66,-12],[-68,2],[-62,21],[-49,-48],[-29,-62],[-13,-66]]){
  if(n===2){
   caja('cement','#b0ada2',x,.36,z,2.15,.55,2.15,.10,true)
   caja('grass','#566548',x,.70,z,1.66,.13,1.66,.10,true)
  }
  for(const dx of [-2.8,0,2.8])tubo('steel','#707a7c',[x+dx,.13,z+3.1],[x+dx,.93,z+3.1],.084,true)
  yield
 }
 // Accesos de servicio y rejillas enfrentadas hacia la carrera 27A.
 for(const [x,z] of [[42,32],[48,22],[50,-17],[43,-31]]){
  const a=atan2(z,x)-PI/2
  caja('cement','#a4a6a2',x,2.5,z,4.35,4.65,2.42,a,true)
  for(let j=0;j<(n===2?12:4);j++){
   const h=.42+j*(3.78/(n===2?12:4))
   caja('solid','#475155',x+1.24*cos(a+PI/2),h,z+1.24*sin(a+PI/2),3.42,.075,.08,a,true)
  }
  yield
 }
}

// La piel de la Arena se enciende de noche con el material de los muros de Monserrate.
export async function prepararCelda(id){if(id===arena.celda)(await import('./render.js')).calDeNoche()}
export function* dibujar(b,t,n,d,altura){
 if(t.id===estadio.celda){
  const h=taller(b,estadio,altura)
  yield* plaza(h,n,(q,r,y)=>capsula(q,r,48,y),66.5,75,q=>q>.17&&q<.35?3:0)
  yield* cancha(h,n)
  yield* graderia(h,n)
  yield* techoEstadio(h,n)
  yield* accesosEstadio(h,n)
  yield* explanadaOriente(h,n)
 }
 if(t.id===arena.celda){
  const h=taller(b,arena,altura)
  yield* plaza(h,n,anillo,51,64,q=>max(0,-cos(q*vuelta))*9)
  yield* edificioArena(h,n)
  yield* equipamientoArena(h,n)
 }
}

function* explanadaOriente(t,n){
 const {piso,caja,tubo}=t
 // La explanada oriental conecta Transversal 28 con los accesos bajos.
 // Su borde oriental se mantiene separado de la calzada existente.
 for(let z=-46;z<50;z+=8){
  piso('paving',z%16===2?'#bdb6a8':'#d4cdc1',74,z,104,z+8,.21,true)
  piso('pavers','#a38b76',87.1,z,88.15,z+8,.224,true)
  if(n===2){
   for(const x of [79,94,101])piso('solid','#a7a396',x,z,x+.06,z+8,.226,true)
   piso('paving','#c4b698',75,z+.2,103,z+.55,.228,true)
  }
  if((z+46)%16===0)yield
 }
 if(n)for(const z of [-37,-17,12,39]){
  // Bancas de concreto con madera y lámparas en el retiro entre puertas.
  caja('cement',concreto,91,.34,z,2.8,.39,5.2,0,true)
  caja('grass','#6d784d',91,.57,z,2.41,.105,4.8,0,true)
  for(const x of [89.52,92.48])caja('solid','#786452',x,.58,z,.32,.09,4.5,0,true)
  tubo('steel',metal,[94,.20,z],[94,7.9,z],.103,true)
  tubo('steel',metal,[94,7.9,z],[92.05,8.15,z],.073,true)
  caja('solid',marfil,92.13,8.14,z,.55,.14,.45,0,true)
  for(const k of [-1,1]){
   caja('solid','#737a75',82,.58,z+k*2.3,.63,1.04,.64,0,true)
   caja('solid','#b0a796',81.99,1.12,z+k*2.3,.73,.08,.75,0,true)
  }
  if(n===2)for(const x of [98,100,102])tubo('steel','#788179',[x,.2,z],[x,.91,z],.077,true)
  yield
 }
}
