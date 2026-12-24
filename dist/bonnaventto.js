// Bonaventto, Calle 104B #45A-12, Estoril.
// Huella del catastro; fachadas medidas sobre fotos de calle de las carreras 45A y 46.
// La torre es una barra de 48 por 18 m. El brazo norte de la huella es un podio de dos pisos.
const idEdificio=1926118779
const origen=[-1291.9,-1266.4],ux=Math.sqrt(.91),uz=-.3
const giro=Math.atan2(uz,ux)
// El ladrillo real es café grisáceo: el tinte baja el rojo de la textura y aclara el resto.
const ladrillo={isColor:true,r:.92,g:1.07,b:1.12},zocaloLadrillo={isColor:true,r:.60,g:.69,b:.71},penumbra={isColor:true,r:.36,g:.42,b:.44}
const claro=0xe9e2d8,marco=0x2b2f31,sombra=0x1d1f20,herraje=0x26292a
const vidrio=[0x46677b,0x597989,0x436071,0x618594,0x537182]
const piso=[0xc3bcae,0xb5b1a7,0xc3c0b6,0xaeb0a6]
const base=.28,zocalo=3.55,primera=4.5,paso=2.85,filas=9
const azotea=primera+filas*paso,remate=33.9,terraza=7.35,fondoTorre=18.4
const mundo=(s,d,y=0)=>[origen[0]+ux*s+uz*d,y,origen[1]+uz*s-ux*d]

function placa(b,m,c,P,s,e,d,f,y,rep=1){
 b.face(m,[P(s,d,y),P(e,d,y),P(e,f,y),P(s,f,y)],c,[s/rep,d/rep,e/rep,d/rep,e/rep,f/rep,s/rep,f/rep])
}
function prisma(b,m,c,P,s,e,d,f,y,h){
 const p=P(s,d,y),q=P(e,d,y),r=P(e,f,y),t=P(s,f,y)
 const A=P(s,d,h),B=P(e,d,h),C=P(e,f,h),D=P(s,f,h)
 const L=e-s,W=f-d,H=h-y
 b.face(m,[p,q,B,A],c,[0,0,L,0,L,H,0,H])
 b.face(m,[q,r,C,B],c,[0,0,W,0,W,H,0,H])
 b.face(m,[r,t,D,C],c,[0,0,L,0,L,H,0,H])
 b.face(m,[t,p,A,D],c,[0,0,W,0,W,H,0,H])
 b.face(m,[A,B,C,D],c,[0,0,L,0,L,W,0,W])
}
function muro(b,P,m,c,s,e,y,h,d=0,rep=.72){
 if(e-s<.005||h-y<.005)return
 b.face(m,[P(s,d,y),P(s,d,h),P(e,d,h),P(e,d,y)],c,[s/rep,y/rep,s/rep,h/rep,e/rep,h/rep,e/rep,y/rep])
}
const lado=(A,B)=>{
 const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),u=dx/L,v=dz/L
 // La distancia d es positiva hacia la calle.
 return [(s,d,y)=>[A[0]+u*s+v*d,y,A[1]+v*s-u*d],L]
}
const planta=(s,d)=>{const [x,,z]=mundo(s,d);return [x,z]}
// Medidas en metros desde la esquina exterior de cada fachada.
const lateral={franjas:[[1.7,2.55],[14,14.85]],ventanas:[[3.6,5.25],[7.9,9.5],[11.4,13],[15.6,17.2]],panos:[[9.5,11.4]],chicas:[[6.65,7.2]],balcones:[]}
const parque={franjas:[[1.4,2.7]],ventanas:[[3.4,4.75],[11.7,13.15],[14.1,15.6],[19.6,20.9]],panos:[[13.15,14.1]],chicas:[[17.8,18.4]],balcones:[[6.6,10.4]]}
const norte={franjas:[[1.9,2.8]],ventanas:[[4,5.4],[15.5,17],[18.3,19.8]],panos:[[17,18.3]],chicas:[[21.6,22.2]],balcones:[[6.7,10.9],[11.7,14.1]]}
const voltear=(p,L)=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,v.map(([a,e])=>[L-e,L-a]).reverse()]))
const unir=(p,q)=>Object.fromEntries(Object.keys(p).map(k=>[k,[...p[k],...q[k]]]))

function ventana(b,P,s,e,y,h,c,persiana,nivel,hoja=.7){
 muro(b,P,'solid',marco,s,e,y,h,.02,1)
 muro(b,P,'glass',c,s+.07,e-.07,y+.07,h-.07,.045,1)
 if(persiana)muro(b,P,'solid',persiana>.9?0xd9d8d0:0xe6e3d9,s+.07,e-.07,h-.07-(h-y-.14)*persiana,h-.07,.07,1)
 if(!nivel||e-s<1)return
 const m=s+(e-s)*hoja
 muro(b,P,'solid',marco,m,m+.08,y,h,.095,1)
}
function balcon(b,P,s,e,y,j,nivel){
 const c=vidrio[(j*2+Math.round(s))%5],m=s+(e-s)*.62
 prisma(b,'cement',claro,P,s-.04,e+.04,-1.3,.6,y-.22,y)
 prisma(b,'cement',claro,P,s-.04,e+.04,.48,.6,y,y+.36)
 const Q=(a,d,h)=>P(a,d-1.3,h)
 ventana(b,Q,s+.12,m+.5,y+.02,y+2.28,c,0,nivel,.5)
 // Cortina recogida junto a la puerta corrediza.
 if(j%3!==1)muro(b,Q,'solid',0xe3dfd5,m-.25,m+.42,y+.07,y+2.23,.075,1)
 muro(b,P,'solid',herraje,s,e,y+1.04,y+1.11,.55,1)
 if(!nivel)return
 muro(b,P,'solid',herraje,s,e,y+.72,y+.745,.55,1)
 const n=nivel===2?Math.round((e-s)/.32):3
 for(let k=0;k<=n;k++){
  const a=s+(e-s-.03)*k/n
  muro(b,P,'solid',herraje,a,a+.03,y+.36,y+1.05,.55,1)
 }
}
function fachada(b,P,L,p,nivel,desde=0,hasta=L,bajo=zocalo){
 // Entre balcones el ladrillo es un paño liso de abajo arriba.
 const f0=bajo>zocalo?1:0,Y=j=>primera+j*paso
 let s=desde
 for(const [a,e] of [...p.balcones.filter(([a])=>a>=desde&&a<hasta),[hasta,hasta]]){
  muro(b,P,'clay',ladrillo,s,a,bajo,azotea,0,1.7);s=e
  if(e===a)break
  const B=Y(f0)-.22,D=-1.3
  muro(b,P,'clay',ladrillo,a,e,bajo,B,0,1.7)
  muro(b,P,'clay',penumbra,a,e,B,azotea,D,1.7)
  const w=1.3/1.7,h=(azotea-B)/1.7
  b.face('clay',[P(a,D,B),P(a,0,B),P(a,0,azotea),P(a,D,azotea)],penumbra,[0,0,w,0,w,h,0,h])
  b.face('clay',[P(e,D,B),P(e,D,azotea),P(e,0,azotea),P(e,0,B)],penumbra,[0,0,0,h,w,h,w,0])
  prisma(b,'clay',ladrillo,P,a,e,D,0,azotea-.32,azotea)
  for(let j=f0;j<filas;j++)balcon(b,P,a,e,Y(j),j,nivel)
 }
 const dentro=([a])=>a>=desde&&a<hasta
 for(const [a,e] of p.franjas.filter(dentro)){
  muro(b,P,'cement',claro,a,e,bajo,azotea-.55,.014,2)
  for(let j=f0;j<filas;j++)ventana(b,P,a,e,Y(j)+.72,Y(j)+2.24,vidrio[(j*3+1)%5],[0,.55,0,1,.35][(j+Math.round(a))%5],0)
 }
 for(let j=f0;j<filas;j++){
  const y=Y(j)+.72,h=y+1.52
  for(const [a,e] of p.panos.filter(dentro))muro(b,P,'cement',claro,a,e,y,h,.014,2)
  p.ventanas.forEach((v,k)=>{
   if(dentro(v))ventana(b,P,...v,y,h,vidrio[(j*3+k*2)%5],[.45,0,1,.6,.3,0,.8][(j*2+k*3)%7],nivel,k%2?.76:.2)
  })
  for(const [a,e] of p.chicas.filter(dentro)){
   // Derrame inclinado de las ventanas pequeñas.
   b.face('clay',[P(e,.012,h-.55),P(e,.012,h),P(e+.62,.012,h),P(e+.1,.012,h-.62)],penumbra,[0,0,0,.4,.4,.4,.1,0])
   ventana(b,P,a,e,h-.8,h,vidrio[j%5],0,0)
  }
 }
}
function basamento(b,nivel){
 const uno=(A,B)=>lado(planta(...A),planta(...B))
 const pie=(P,s,e,h=zocalo)=>muro(b,P,'clay',zocaloLadrillo,s,e,-.52,h,0,1.7)
 const oscuro=(P,s,e,y,h,d=.02)=>muro(b,P,'solid',sombra,s,e,y,h,d,1)
 const losa=(P,s,e)=>prisma(b,'cement',0xcfc6ba,P,s,e,-.05,.07,zocalo-.07,zocalo+.04)
 {// Carrera 46: zócalo ciego, rejilla corrida y puerta de servicio.
  const [P,L]=uno([0,0],[.3,36])
  pie(P,0,L);losa(P,0,L);oscuro(P,.3,L-.2,2.98,3.46)
  if(nivel)for(let k=0;k<5;k++)muro(b,P,'solid',0x3a3c3c,.3,L-.2,3.02+k*.09,3.05+k*.09,.03,1)
  oscuro(P,9,10.15,base-.1,2.72,.035)
  if(nivel===2)prisma(b,'steel',0xc7c4bb,P,9.14,9.26,.035,.1,1.32,1.36)
  muro(b,P,'clay',ladrillo,fondoTorre,L,zocalo,terraza+.4,0,1.7)
 }
 {// Podio: medianera y costado del patio.
  const [P,L]=uno([.3,36],[25.9,36.1]),[Q,M]=uno([25.9,36.1],[26,18.4])
  pie(P,0,L);muro(b,P,'clay',ladrillo,0,L,zocalo,terraza+.4,0,1.7)
  pie(Q,0,M);losa(Q,0,M);muro(b,Q,'clay',ladrillo,0,M,zocalo,terraza+.4,0,1.7)
  for(const s of [2.2,7.4,12.6])for(const a of [s,s+1.6])ventana(b,Q,a,a+1.45,5.2,6.72,vidrio[Math.round(a)%5],.4,nivel)
  for(const s of [1.2,6.6,12])oscuro(Q,s,s+4.4,base-.2,3.1)
 }
 {// Parqueadero abierto bajo la fachada norte.
  const [P,L]=uno([26,18.4],[48.4,18.5])
  pie(P,0,L);losa(P,0,L);oscuro(P,.4,L-.7,base-.2,3.15)
  for(let s=4.6;s<L-2;s+=4.4)prisma(b,'cement',0xb9b2a8,P,s,s+.42,.02,.16,0,3.2)
 }
 {// Carrera 45A: portón de garaje, muro del letrero, puerta y rampa.
  const [R,L]=uno([48.4,18.5],[48.4,0]),P=(s,d,y)=>R(L-s,d,y)
  pie(R,0,L);losa(R,0,L)
  const vano=(s,e,h)=>oscuro(R,L-e,L-s,base-.2,h)
  vano(.55,5.3,3.42);vano(8.85,9.85,2.75);vano(10.3,15.2,3.1)
  if(nivel){
   const n=nivel===2?17:8
   for(let k=0;k<n;k++){const y=.42+k*2.92/n;muro(b,R,'solid',0x45484a,L-5.2,L-.65,y,y+(nivel===2?.085:.18),.04,1)}
   for(const s of [2.88,2.98])muro(b,R,'solid',0x111314,L-s-.03,L-s,.3,3.4,.05,1)
   letrero(b,'BONAVENTTO',P,5.72,.03,1.42,.062,0x4b4640)
   for(const [a,e,y,h] of [[6.2,8.1,2.2,2.42],[6.45,7.85,2.42,2.62],[6.8,7.5,2.62,2.76],[7.1,7.2,1.95,2.2]])muro(b,R,'solid',0x6d665d,L-e,L-a,y,h,.03,1)
  }
 }
 for(const [A,B] of [[[48.4,0],[26.1,0]],[[22.3,0],[0,0]]]){
  const [P,L]=uno(A,B)
  pie(P,0,L);losa(P,0,L)
  for(const s of [3.4,11.7,14.1,19])ventana(b,P,s,s+1.4,1.25,2.45,vidrio[Math.round(s)%5],.5,nivel)
 }
}
function nicho(b,ring,nivel){
 for(const i of [6,7,8]){
  const [P,L]=lado(ring[i],ring[i+1])
  muro(b,P,'clay',i===7?ladrillo:zocaloLadrillo,0,L,i===7?zocalo:-.52,remate,0,1.7)
  if(i!==7)continue
  for(let j=0;j<filas+1;j++){
   const y=primera+j*paso+.72
   ventana(b,P,L*.2,L*.8,y,y+1.52,vidrio[j%5],j%3?.4:0,nivel)
  }
  const pieza=(m,c,s,e,y,h,d)=>prisma(b,m,c,P,s,e,d,-.06,y,h)
  muro(b,P,'cement',claro,0,L,base,zocalo,.015,2)
  muro(b,P,'glass',vidrio[1],.24,L-.24,.36,2.87,.028,1)
  for(let k=0;k<4;k++){const s=.25+k*(L-.5)/3;pieza('solid',marco,s-.035,s+.035,.34,2.91,.11)}
  pieza('solid',marco,.22,L-.22,2.84,2.985,.095)
  if(nivel===2)for(const s of [L*.46,L*.54])pieza('steel',0xc7c4bb,s-.018,s+.018,1.02,1.57,.22)
 }
}
// Último piso: volúmenes al ras con dos terrazas y retiro sobre la 45A.
function ultimoPiso(b,nivel){
 const T=3.6,contorno=[[0,0],[.2,18.4],[46.6,18.5],[46.6,9],[48.4,9],[48.4,0],[39.5,0],[39.5,T],[35.1,T],[35.1,0],[26.1,0],[26.1,4],[22.3,4],[22.3,0],[13.3,0],[13.3,T],[8.9,T],[8.9,0]]
 const alas={
  1:[[4,5.4],[7,10.6],[12,14],[15.5,17],[18.3,19.8],[26.6,28.1],[29.4,30.9],[32.4,34.4],[35.8,39.4],[41,42.4]],
  5:[[1.4,2.7],[4.4,4.95],[5.35,5.9],[6.9,8.6]],9:[[.3,1.8],[4,6.7]],13:[[2.3,5],[7.2,8.7]],17:[[.3,2],[3,3.55],[3.95,4.5],[6.2,7.5]],
  7:[[.25,4.1]],15:[[.25,4.1]],3:[],2:[[2,4.5]]
 }
 contorno.forEach((A,i)=>{
  if(i===10||i===11||i===12)return
  const B=contorno[(i+1)%contorno.length],[P,L]=lado(planta(...A),planta(...B)),terrado=i===7||i===15
  muro(b,P,'clay',ladrillo,0,L,azotea,remate,0,1.7)
  if(i===9)muro(b,P,'cement',claro,1.8,4,azotea+.42,azotea+1.94,.014,2)
  if(i===13)muro(b,P,'cement',claro,5,7.2,azotea+.42,azotea+1.94,.014,2)
  ;(alas[i]||[]).forEach(([a,e],k)=>ventana(b,P,a,e,terrado?azotea+.06:e-a<.7?azotea+1.2:azotea+.42,terrado?azotea+2.4:azotea+1.94,vidrio[(k*2+i)%5],terrado||k%3?0:.4,nivel))
  prisma(b,'cement',0xb5a899,P,-.04,L+.04,-.3,.045,remate-.12,remate)
 })
 for(const [s,e,d,f] of [[0,8.9,0,18.4],[8.9,13.3,T,18.4],[13.3,22.3,0,18.4],[22.3,26.1,4,18.4],[26.1,35.1,0,18.4],[35.1,39.5,T,18.4],[39.5,46.6,0,18.4],[46.6,48.4,0,9]])
  placa(b,'old',0xb3aa9f,mundo,s,e,d,f,remate-.35,3.7)
 // Terrazas, retiro oriental y sus barandas.
 for(const [s,e,d,f] of [[8.9,13.3,0,T],[35.1,39.5,0,T],[46.6,48.4,9,18.5]])placa(b,'old',0xa69c8d,mundo,s,e,d,f,azotea+.02,3.7)
 for(const s of [8.9,35.1])baranda(b,[s,.05],[s+4.4,.05],azotea+.25,nivel,azotea-.05)
 const [P,L]=lado(planta(48.4,18.5),planta(48.4,9))
 prisma(b,'clay',ladrillo,P,0,L,-.2,0,azotea,azotea+.85)
 // Buitrones de ladrillo que asoman sobre la fachada norte.
 for(const s of [14.6,21.4,27,33.8])prisma(b,'clay',zocaloLadrillo,mundo,s,s+.55,16.9,18.35,remate-.35,remate+2.3)
 if(!nivel)return
 for(const [s,e,d,f] of [[19,29,8.5,13.5]]){
  prisma(b,'clay',ladrillo,mundo,s,e,d,f,remate-.35,remate+1.9)
  prisma(b,'cement',0xb5a899,mundo,s-.06,e+.06,d-.06,f+.06,remate+1.9,remate+2)
 }
 for(const [s,d] of [[5,9],[14,11],[34,10],[41,7]])prisma(b,'cement',0x9d968a,mundo,s,s+1.08,d,d+.94,remate-.35,remate+.45)
}
// Barrotes oscuros sobre murete, entre dos puntos de la planta.
function baranda(b,A,B,y,nivel,pie=y,alto=.85,color=herraje){
 const [P,L]=lado(planta(...A),planta(...B))
 if(pie<y)prisma(b,'clay',ladrillo,P,0,L,-.12,.03,pie,y)
 for(const h of [y+.06,y+alto-.05])muro(b,P,'solid',color,0,L,h,h+.045,0,1)
 if(!nivel)return
 const n=Math.ceil(L/(nivel===2?.17:.6))
 for(let k=0;k<=n;k++){const s=(L-.045)*k/n;muro(b,P,'solid',color,s,s+.045,y,y+alto,0,1)}
}
function cubierta(b,nivel){
 placa(b,'old',0xa69c8d,mundo,.2,25.95,18.4,36,terraza,3.7)
 for(const [A,B] of [[[.25,18.5],[.35,35.9]],[[.35,35.9],[25.8,36]],[[25.8,36],[25.9,18.5]]])baranda(b,A,B,terraza+.4,nivel&&1,terraza+.4,.8)
 ultimoPiso(b,nivel)
}
const letras={
 B:['110','101','110','101','110'],O:['111','101','101','101','111'],
 N:['101','111','111','111','101'],A:['010','101','111','101','101'],
 V:['101','101','101','101','010'],E:['111','100','110','100','111'],
 T:['111','010','010','010','010'],
 '1':['010','110','010','010','111'],'2':['110','001','010','100','111'],
 '4':['101','101','111','001','001'],'5':['111','100','110','001','110'],
 '0':['111','101','101','101','111'],'–':['000','000','111','000','000']
}
function letrero(b,text,P,s,d,y,p,color){
 for(const letra of text){
  const filas=letras[letra]
  if(!filas){s+=p*2.6;continue}
  for(let j=0;j<5;j++){
   const fila=filas[j];let k=0
   while(k<3){
    if(fila[k]!=='1'){k++;continue}
    const a=k
    while(fila[k]==='1')k++
    const x=s+a*p,X=s+k*p-p*.07,h=y+(4-j)*p
    b.face('solid',[P(x,d,h),P(X,d,h),P(X,d,h+p*.93),P(x,d,h+p*.93)],color)
   }
  }
  s+=p*4.15
 }
}
function porteria(b,nivel){
 const s=22.2,e=26.15
 prisma(b,'cement',0xb8afa0,mundo,s-.21,e+.18,-.73,3.71,2.88,3.26)
 prisma(b,'solid',0x474844,mundo,s-.18,e+.15,-.78,-.63,2.95,3.21)
 if(nivel){
  letrero(b,'BONAVENTTO',mundo,22.46,-.792,2.991,.083,0xe1ddd2)
  letrero(b,'104B 45A–12',mundo,22.62,3.927,2.59,.042,0xe8e2d3)
 }
 if(nivel===2){
  for(const x of [22.53,25.79])prisma(b,'solid',0xa19b87,mundo,x,x+.16,-.67,-.54,2.947,2.975)
  prisma(b,'cement',0x7a7468,mundo,22.24,22.51,.08,3.65,base,.59)
  prisma(b,'cement',0x7a7468,mundo,25.89,26.18,.08,3.65,base,.59)
 }
}
export function edificioBonaventto(b,id,ring,nivel){
 if(id!==idEdificio)return false
 const [O,l]=lado(planta(0,0),planta(.2,18.4)),[N,n]=lado(planta(.2,18.4),planta(48.4,18.5))
 const [E,e]=lado(planta(48.4,18.5),planta(48.4,0)),[S,s]=lado(planta(48.4,0),planta(26.1,0)),[Q,q]=lado(planta(22.3,0),planta(0,0))
 const largo=unir(norte,voltear(norte,n))
 fachada(b,O,l,lateral,nivel)
 // Contra el podio la torre sólo asoma desde la segunda fila.
 fachada(b,N,n,largo,nivel,0,25.8,terraza);fachada(b,N,n,largo,nivel,25.8,n)
 fachada(b,E,e,voltear(lateral,e),nivel)
 fachada(b,S,s,parque,nivel);fachada(b,Q,q,voltear(parque,q),nivel)
 basamento(b,nivel);nicho(b,ring,nivel);cubierta(b,nivel);porteria(b,nivel)
 return true
}

function tramo(b,m,c,s,e,d,f,y,rep=1){
 const n=Math.ceil((e-s)/2.75)
 for(let k=0;k<n;k++)placa(b,m,c,mundo,s+(e-s)*k/n,s+(e-s)*(k+1)/n,d,f,y,rep)
}
function banco(b,s,d){
 for(const a of [s-.8,s+.7]){
  prisma(b,'solid',0x3f4947,mundo,a,a+.13,d-.23,d+.23,.18,.64)
  prisma(b,'solid',0x3f4947,mundo,a,a+.10,d+.17,d+.25,.6,1.04)
 }
 for(const p of [-.19,-.067,.056,.179])prisma(b,'solid',0x856751,mundo,s-1,s+1,d+p,d+p+.086,.545,.619)
 for(const h of [.78,.914])prisma(b,'solid',0x8f715a,mundo,s-1,s+1,d+.204,d+.27,h,h+.098)
}
function farol(b,s,d,alto=4.55){
 prisma(b,'solid',0x666d66,mundo,s-.119,s+.119,d-.119,d+.119,.074,.30)
 prisma(b,'solid',0x737b72,mundo,s-.059,s+.059,d-.054,d+.054,.25,alto)
 prisma(b,'solid',0x737b72,mundo,s-.037,s+.032,d-.59,d+.035,alto-.045,alto+.023)
 prisma(b,'solid',0x4c5550,mundo,s-.14,s+.14,d-.78,d-.4,alto-.075,alto+.028)
 placa(b,'solid',0xd8dac9,mundo,s-.112,s+.112,d-.748,d-.43,alto+.034,1)
}
function rejilla(b,s,d){
 placa(b,'solid',0x545952,mundo,s-.30,s+.30,d-.19,d+.19,.292,1)
 for(let i=-2;i<=2;i++)placa(b,'solid',0x333834,mundo,s+i*.093-.016,s+i*.093+.016,d-.15,d+.15,.297,1)
}
const hojas=[.505,.505,.994,.505,.994,.994,.505,.994]
function mata(b,s,d,y,R,h,alto){
 const color=[0x6f835c,0x73885c,alto,alto]
 b.face('follaje',[mundo(s-R,d,y),mundo(s+R,d,y),mundo(s+R,d,y+h),mundo(s-R,d,y+h)],color,hojas)
 b.face('follaje',[mundo(s,d-R,y),mundo(s,d+R,y),mundo(s,d+R,y+h),mundo(s,d-R,y+h)],color,hojas)
}
// Bordillo de ladrillo, gravilla y materas cuadradas de concreto.
function jardinera(b,s,e,d,f,materas){
 for(const [a,z,A,Z] of [[s,d,s+.14,f],[e-.14,d,e,f],[s,d,e,d+.14],[s,f-.14,e,f]])prisma(b,'clay',zocaloLadrillo,mundo,a,A,z,Z,.09,.46)
 placa(b,'old',0xe8ddca,mundo,s+.12,e-.12,d+.12,f-.12,.40,1.1)
 const largoS=e-s>f-d,L=largoS?e-s:f-d,n=Math.ceil(L/(materas?1.35:.87))
 for(let k=0;k<n;k++){
  const v=(k+.5)*L/n,lado=materas?(k%2?.2:-.2):0
  const x=largoS?s+v:(s+e)/2+lado,z=largoS?(d+f)/2+lado:d+v
  const alto=[0x8fae78,0x9cb67c,0xb3c296][k%3]
  if(!materas){mata(b,x,z,.424,.46,.55+(k%3)*.072,alto);continue}
  if(k%5===4)continue
  const w=[.27,.34,.24][k%3],h=[.48,.62,.4][k%3]
  prisma(b,'cement',0xc9c4ba,mundo,x-w,x+w,z-w,z+w,.38,.38+h)
  mata(b,x,z,.36+h,[.42,.36,.5][k%3],[1.05,.8,.6][k%3],alto)
 }
}
const jardineras=[[.75,5.93,-1.63,-.3],[13.22,20.44,-1.57,-.25],[27.09,34.82,-1.57,-.25],[40.12,47.12,-1.54,-.27]]
// Antejardines sobre las carreras 46 y 45A.
const antejardines=[[-1.95,-.08,.2,8.75],[-1.95,-.08,10.4,35.7],[48.55,50.1,5.6,8.6],[48.55,49.9,18.9,22.2],[48.55,49.9,28.6,33.4]]
const reja=[[48.4,33.4],[48.4,18.6]]
const bancos=[[28.5,-6.93],[46,-7.65],[13.5,-21.1],[-31.9,2.26]]
const faroles=[[1.2,-2.31],[34.1,-2.25],[54.71,9.26],[54.64,40.18],[33.2,-25.4]]
const cuadricula=(x,z)=>[Math.floor((x+128)/256),Math.floor((z+243)/256)]
export function obstaculosBonaventto(rectangulo,id){
 if(id!==idEdificio)return
 for(const [s,e,d,f] of [...jardineras,...antejardines]){
  const [x,,z]=mundo((s+e)/2,(d+f)/2)
  rectangulo(x,z,e-s,f-d,giro)
 }
 {const [x,,z]=mundo(48.4,26);rectangulo(x,z,.12,14.8,giro,0,false)}
 for(const [s,d] of bancos){
  const [x,,z]=mundo(s,d)
  rectangulo(x,z,2,.54,giro)
 }
 for(const [s,d] of faroles){
  const [x,,z]=mundo(s,d)
  rectangulo(x,z,.245,.245,giro)
 }
}
const tramoPuerta=b=>placa(b,'paving',piso[2],mundo,-1.95,0,9,10.15,.29,2)
export function* entornoBonaventto(b,d,nivel,i,j){
 if(!nivel||i!==-5||j!==-5&&j!==-4)return
 const pertenece=(s,d)=>{
  const [x,,z]=mundo(s,d),[I,J]=cuadricula(x,z)
  return i===I&&j===J
 }
 if(j===-5){
  // El sendero de la Calle 104B queda continuo frente a la portería.
  tramo(b,'paving',0xbbbab0,0,48.37,-2.68,.10,.267,2.6)
  tramo(b,'pavers',0xc0b4a4,20.88,26.63,-2.69,-.64,.282,1.7)
  for(let k=0;k<3;k++){
   placa(b,'paving',piso[k],mundo,22.24,26.04,-.64+k*1.52,.88+k*1.52,.283,2)
  }
  for(const x of [7.21,35.68])rejilla(b,x,-2.26)
  baranda(b,...reja,.2,nivel,.2,2.1)
  tramoPuerta(b)
  if(nivel===2){
   for(const [s,e,d,f] of jardineras){jardinera(b,s,e,d,f);yield}
   for(const [s,e,d,f] of antejardines){jardinera(b,s,e,d,f,true);yield}
   for(let s=21.33;s<26.63;s+=.37)placa(b,'solid',0xc7b46c,mundo,s,s+.316,-2.392,-2.28,.289,1)
  }
  yield
 }
 for(const [s,d] of bancos)if(pertenece(s,d)){
  banco(b,s,d)
  placa(b,'paving',0xada99f,mundo,s-1.2,s+1.2,d-.57,d+.58,.177,2.4)
  yield
 }
 for(const [s,d] of faroles)if(pertenece(s,d))farol(b,s,d)
}
