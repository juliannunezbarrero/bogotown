// Niza sur y Niza Antigua (Suba): al sur de la Av. Calle 127, entre la
// Av. Boyacá y la Av. Suba, hasta la Calle 118. Éxito Niza, frentes de la
// Av. Suba, Centro Deportivo Choquenzá y rejas de las casas del barrio.
// Los predios sustituidos conservan su huella catastral de colisión.
const exito=2213529149
const club=[1672277853,582424544,1887795413],porteria=2212152835
const pabellon=1719706058,coliseo=748095255
// Kioscos octogonales del Parque Infantil, con huella propia en el catastro.
const kioscos=new Set([2212152836,2212152837])
const reemplazos={'-13_-7':[exito,2213529132,2213529147,2213529146,2213529145],'-16_-6':[...club,pabellon],'-16_-5':[porteria,...kioscos],'-17_-6':[coliseo]}
export const celdasNizaSur=['-17_-7','-17_-6','-16_-8','-16_-7','-16_-6','-16_-5','-15_-8','-15_-7',
 '-15_-6','-15_-5','-14_-8','-14_-7','-14_-6','-13_-8','-13_-7','-13_-6']
export const sustituye=(id,sector)=>reemplazos[sector]?.includes(id)??false
// Contorno del sector: Av. Calle 127 al norte, Av. Suba al oriente, Calle
// 118 y el humedal al sur, Av. Boyacá al occidente.
const contorno=[[-4360,-1915],[-3612,-2352],[-3112,-1683],[-4000,-1420],[-4330,-1450]]

const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const area=q=>q.reduce((s,v,i)=>s+cruz(q[0],v,q[(i+1)%q.length]),0)
const media=q=>q.reduce(([x,z],v)=>[x+v[0]/q.length,z+v[1]/q.length],[0,0])
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function eje(a,b){const l=dist(a,b);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
// v positivo sale de la fachada cuando el anillo está en sentido positivo.
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
const lados=q=>orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
const caja=(e,a,b,i,j)=>[p(e,a,i),p(e,b,i),p(e,b,j),p(e,a,j)]
function dentro([x,z],q){
 let c=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[e,f]=q[j]
  if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
function cercano(q,s){
 const t=Math.max(0,Math.min(s.l,(q[0]-s.a[0])*s.dx+(q[1]-s.a[1])*s.dz))
 return p(s,t)
}
const angulo=e=>Math.atan2(e.dz,e.dx)
const tono=(id,lista)=>lista[Math.abs(id)%lista.length]

function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 function plano(q,cota,c,m='solid'){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(q=>pos(q,cota(q))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,q,v,c,m='solid'){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*.4,y*.4]))
 }
 function franja(e,u,w,y,h,v,c,m){
  if(w>.015&&h>.015)cara(e,[[u,y],[u+w,y],[u+w,y+h],[u,y+h]],v,c,m)
 }
 function bloque(e,u,v,y,w,d,altura,c,m='solid'){
  const [x,z]=p(e,u,v)
  b.box(m,c,x,y+altura/2-h(x,z),z,w,altura,d,angulo(e))
 }
 function barra(a,b0,ya,yb,r,c,s=r,m='solid'){b.rod(m,c,pos(a,ya),pos(b0,yb),r,s,5)}
 function muro(e,y,c,m='solid'){
  const pasos=Math.ceil(e.l/5)
  for(let i=0;i<pasos;i++){
   const a=p(e,e.l*i/pasos),b0=p(e,e.l*(i+1)/pasos)
   const w=e.l/pasos*.45,t=(y-piso(a,-.35))*.45
   b.face(m,[pos(b0,piso(b0,-.35)),pos(a,piso(a,-.35)),pos(a,y),pos(b0,y)],c,[w,0,0,0,0,t,w,t])
  }
 }
 function cuerpo(q,y,c,azotea=c,m='solid'){
  for(const e of lados(q))muro(e,y,c,m)
  plano(q,()=>y,azotea)
 }
 // Cara con la normal hacia arriba, sea cual sea el orden de los puntos.
 function techo(pts,c,m='solid'){
  const [a,b0,d]=pts
  const ny=(b0[1]-a[1])*(d[0]-a[0])-(b0[0]-a[0])*(d[1]-a[1])
  const q=ny<0?[...pts].reverse():pts
  b.face(m,q.map(([x,z,y])=>pos([x,z],y)),c,q.flatMap(([x,z])=>[x*.25,z*.25]))
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra,cuerpo,techo}
}
// Cubierta a cuatro aguas sobre el rectángulo u0..u1, v0..v1 del eje e.
function cuatroAguas(k,e,u0,u1,v0,v1,y,alto,c1,c2,m='solid'){
 const w=Math.abs(v1-v0)/2,vm=(v0+v1)/2,r0=Math.min(u0+w,(u0+u1)/2),r1=Math.max(u1-w,(u0+u1)/2)
 const P=(u,v,h)=>[...p(e,u,v),h]
 const A=P(u0,v0,y),B=P(u1,v0,y),C=P(u1,v1,y),D=P(u0,v1,y),R0=P(r0,vm,y+alto),R1=P(r1,vm,y+alto)
 k.techo([A,B,R1,R0],c1,m);k.techo([C,D,R0,R1],c2,m)
 k.techo([B,C,R1],c2,m);k.techo([D,A,R0],c1,m)
}
// Cubierta a dos aguas con cumbrera a lo largo de u y culatas en los extremos.
function dosAguas(k,e,u0,u1,v0,v1,y,alto,teja,culata){
 const vm=(v0+v1)/2,P=(u,v,h)=>[...p(e,u,v),h]
 k.techo([P(u0,v0,y),P(u1,v0,y),P(u1,vm,y+alto),P(u0,vm,y+alto)],teja)
 k.techo([P(u1,v1,y),P(u0,v1,y),P(u0,vm,y+alto),P(u1,vm,y+alto)],teja)
 for(const [u,s] of [[u0,-1],[u1,1]]){
  const f=eje(p(e,u,s>0?v0:v1),p(e,u,s>0?v1:v0))
  k.cara(f,[[0,y],[f.l,y],[f.l/2,y+alto]],0,culata)
 }
}
function luz(k,e,u,v,n,h=7){
 const q=p(e,u,v),y=k.piso(q)
 k.barra(q,q,y,y+h,.075,'#5a605d',.055)
 for(const s of [-1,1]){
  const a=p(e,u,v+s*1.1)
  k.barra(q,a,y+h-.25,y+h,.045,'#646a66')
  if(n)k.bloque(e,u,v+s*1.05,y+h-.12,.32,.7,.12,'#d9dcd5')
 }
}

// Atlas de rótulos: tipografía del sistema sobre un lienzo, como en la 85.
// Cada entrada es [x,y,ancho,alto] en píxeles del lienzo de 1024 × 1024.
const celdasAtlas={
 exito:[0,0,1024,160],cafam:[0,160,512,320],jenagro:[512,160,512,160],healthy:[512,320,512,160],
 strong:[0,480,1024,96],escape:[0,576,512,160],parqueo:[512,576,256,256],salida:[768,576,256,128],
 verduras:[0,736,512,288],club:[512,832,512,96]
}
let rotulo='solid'
function atlasNiza(T,mats){
 if(!mats||typeof document==='undefined'){rotulo='solid';return}
 rotulo='rotulosNiza'
 if(mats.rotulosNiza)return
 const lienzo=document.createElement('canvas');lienzo.width=lienzo.height=1024
 const g=lienzo.getContext('2d')
 const texto=(t,x,y,fuente,color,ancho,alinear='center')=>{
  g.save();g.font=fuente;g.fillStyle=color;g.textAlign=alinear;g.textBaseline='middle'
  const w=g.measureText(t).width;g.translate(x,y)
  if(ancho&&w>ancho)g.scale(ancho/w,1)
  g.fillText(t,0,0);g.restore()
 }
 const redondo=(x,y,w,h,r,c)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
 const sans='"Arial Rounded MT Bold","Avenir Next","Helvetica Neue",Arial,sans-serif'
 // «éxito» grafito y «vecino» rojo, sobre fondo transparente (va sobre el amarillo).
 texto('éxito',380,86,`bold 150px ${sans}`,'#231f20',620)
 texto('vecino',820,104,`italic 700 74px "Avenir Next",Arial,sans-serif`,'#e2231a',300)
 // Cafam Droguerías, «Encuéntrala AQUÍ» con el marcador de mapa.
 {const [x,y,w,h]=celdasAtlas.cafam
  redondo(x+4,y+4,w-8,h-8,14,'#109ea3')
  redondo(x+24,y+26,104,46,6,'#1d4fa0');texto('Cafam',x+76,y+50,`bold 30px Arial`,'#fff')
  texto('Droguerías',x+300,y+52,`800 64px ${sans}`,'#fff',330)
  redondo(x+120,y+108,272,52,26,'#fff');texto('Encuéntrala',x+256,y+135,`700 38px ${sans}`,'#109ea3')
  texto('AQUÍ',x+220,y+232,`900 118px ${sans}`,'#fff',300)
  g.fillStyle='#fff';g.beginPath();g.arc(x+430,y+212,36,Math.PI,0);g.lineTo(x+430,y+282);g.closePath();g.fill()
  g.fillStyle='#109ea3';g.beginPath();g.arc(x+430,y+210,14,0,Math.PI*2);g.fill()}
 // Jenagro: manzana roja con la J y nombre en verde.
 {const [x,y,w,h]=celdasAtlas.jenagro
  g.fillStyle='#f7f7f2';g.fillRect(x,y,w,h)
  g.fillStyle='#d8262b';g.beginPath();g.arc(x+78,y+84,52,0,Math.PI*2);g.fill()
  g.fillStyle='#3d8f2f';g.beginPath();g.ellipse(x+96,y+26,22,10,-.6,0,Math.PI*2);g.fill()
  texto('J',x+78,y+88,`900 76px ${sans}`,'#fff')
  texto('ENAGRO',x+310,y+70,`900 96px ${sans}`,'#2f8a3c',350)
  texto('¡frescura al alcance!',x+310,y+132,`italic 600 34px Georgia`,'#3a3a36',330)}
 {const [x,y,w,h]=celdasAtlas.healthy
  g.fillStyle='#f5f6f3';g.fillRect(x,y,w,h);g.fillStyle='#3aa5a1';g.fillRect(x,y+h-14,w,14)
  texto('Healthy',x+w/2,y+62,`italic 700 92px "Snell Roundhand","Brush Script MT",Georgia,serif`,'#2b8f8b',440)
  texto('CLÍNICA DE ADELGAZAMIENTO',x+w/2,y+124,`600 28px "Avenir Next",Arial`,'#55605f',420)}
 {const [x,y,w,h]=celdasAtlas.strong
  g.fillStyle='#f3f3f1';g.fillRect(x,y,w,h)
  texto('B E   S T R O N G   U N I T Y',x+w/2,y+h/2,`600 54px "Avenir Next",Arial`,'#2d3033',940)}
 {const [x,y,w,h]=celdasAtlas.escape
  g.fillStyle='#161616';g.fillRect(x,y,w,h)
  const c=[x+80,y+80],r=56,pts=[0,1,2,3,4,5].map(i=>[c[0]+r*Math.cos(i*Math.PI/3-Math.PI/2),c[1]+r*Math.sin(i*Math.PI/3-Math.PI/2)])
  for(const [i,col] of [[0,'#f39a1e'],[2,'#e9531d'],[4,'#f6c22d']].entries()){
   g.beginPath();g.moveTo(...c);g.lineTo(...pts[col[0]]);g.lineTo(...pts[col[0]+1]);g.lineTo(...pts[(col[0]+2)%6]);g.closePath();g.fillStyle=col[1];g.fill()}
  texto('ESCAPE',x+230,y+66,`800 62px "Avenir Next",Arial`,'#f39a1e',150)
  texto('ROOM',x+400,y+66,`300 62px "Avenir Next",Arial`,'#f4f4f4',150)
  texto('C O L O M B I A',x+316,y+122,`500 28px "Avenir Next",Arial`,'#c9c9c9',320)}
 {const [x,y,w,h]=celdasAtlas.parqueo
  redondo(x+6,y+6,w-12,h-12,16,'#1f4f9e');g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.roundRect(x+20,y+20,w-40,h-40,10);g.stroke()
  texto('P',x+w/2,y+h/2+6,`900 180px Arial`,'#fff')}
 {const [x,y,w,h]=celdasAtlas.salida
  g.fillStyle='#f2f2ee';g.fillRect(x,y,w,h);g.fillStyle='#c81f25';g.fillRect(x,y,w,30)
  texto('ENTRADA',x+w/2,y+15,`800 24px Arial`,'#fff');texto('SALIDA',x+w/2,y+80,`900 48px Arial`,'#1f2528',220)}
 {const [x,y,w,h]=celdasAtlas.verduras
  g.fillStyle='#e9efe3';g.fillRect(x,y,w,h)
  for(let i=0;i<14;i++){g.fillStyle=['#7cb342','#43a047','#c62828','#f9a825'][i%4];g.beginPath();g.ellipse(x+30+i*36,y+250-(i%3)*12,22,16,i,0,Math.PI*2);g.fill()}
  texto('Frutas',x+w/2,y+48,`800 64px ${sans}`,'#2f7d32',440)
  texto('Verduras',x+w/2,y+120,`800 64px ${sans}`,'#2f7d32',440)
  texto('Hortalizas',x+w/2,y+192,`800 58px ${sans}`,'#2f7d32',440)}
 {const [x,y,w,h]=celdasAtlas.club
  g.fillStyle='#ece7da';g.fillRect(x,y,w,h)
  texto('CLUB  ·  ADMINISTRACIÓN',x+w/2,y+h/2,`600 40px Georgia`,'#5a3a28',470)}
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.rotulosNiza=new T.MeshPhongMaterial({map,alphaTest:.43,specular:0x121416,emissive:0x0b0c0c,side:T.DoubleSide})
}
// Fachada por capas sobre una arista del predio, a la manera de volumen()
// de la Calle 85: s a lo largo de la arista, d hacia la calle, y sobre la base.
const metal=0x4b555c,negro=0x22292e,claro=0xc6cac6
function frente(k,e,y0,cerca){
 const P=(s,y,d)=>k.pos(p(e,s,d),y0+y)
 const cara=(pts,c,m,uv)=>k.b.face(m,pts,c,uv)
 function placa(a,b,y,h,d,c,m='solid',uv){
  cara([P(a,y,d),P(a,h,d),P(b,h,d),P(b,y,d)],c,m,uv??[a*.4,y*.4,a*.4,h*.4,b*.4,h*.4,b*.4,y*.4])
 }
 function caja(a,b,y,h,d,f,c,m='solid'){
  const A=P(a,y,d),B=P(a,h,d),C=P(b,h,d),D=P(b,y,d),E=P(a,y,f),F=P(a,h,f),G=P(b,h,f),H=P(b,y,f)
  const uv=[0,0,0,1,1,1,1,0]
  cara([A,B,C,D],c,m,[a*.4,y*.4,a*.4,h*.4,b*.4,h*.4,b*.4,y*.4]);cara([H,G,F,E],c,m,uv)
  cara([B,F,G,C],c,m,uv);cara([E,A,D,H],c,m,uv);cara([E,F,B,A],c,m,uv);cara([D,C,G,H],c,m,uv)
 }
 function vidrio(a,b,y,h,d,n,tono=0x52717c){
  const m=(b-a)/n
  if(!cerca){placa(a,b,y,h,d,tono,'glass');return}
  for(let j=0;j<n;j++){
   const s=a+j*m,c=Math.floor(j*9+y*21)%7
   placa(s,s+m,y,h,d,tono+0x040301*c,'glass')
   caja(s-.03,s+.03,y,h,d+.07,d-.01,metal)
  }
  caja(a-.03,b+.03,h,h+.06,d+.07,d-.01,metal);caja(a-.03,b+.03,y-.06,y,d+.07,d-.01,metal)
 }
 function acceso(s,w,y,d,marquesina=1.6){
  const a=s-w*.5,b=s+w*.5
  placa(a,b,.18,y,d,negro)
  vidrio(a+.12,b-.12,.26,y-.13,d+.014,4,0x3d5b63)
  for(const i of [-1,1])caja(s+i*.19-.024,s+i*.19+.024,.9,1.93,d+.147,d+.027,claro,'steel')
  caja(a-.04,b+.04,.12,.2,d+.4,d,metal)
  if(marquesina){caja(a-.44,b+.44,y,y+.14,d+marquesina,d,negro);placa(a-.44,b+.44,y+.06,y+.127,d+marquesina+.01,claro)}
 }
 function jardin(s,w,d){
  caja(s-w/2,s+w/2,0,.62,d+.47,d-.45,0x8b887f)
  caja(s-w/2+.06,s+w/2-.06,.62,.9,d+.38,d-.35,0x3b5a33)
  if(cerca)for(let i=0;i<w*3;i++){const a=s-w/2+i/3;placa(a,a+.62,.8,1.25+.12*Math.sin(i*4),d+.05*Math.sin(i),i%2?0xa1ab6a:0x84ab55,'ash')}
 }
 function aviso(nombre,s,y,an,al,d){
  const [x,yy,w,h]=celdasAtlas[nombre],u0=x/1024,u1=(x+w)/1024,vt=1-yy/1024,vb=1-(yy+h)/1024
  placa(s-an/2,s+an/2,y,y+al,d,0xffffff,rotulo,[u1,vb,u1,vt,u0,vt,u0,vb])
 }
 return {P,cara,placa,caja,vidrio,acceso,jardin,aviso,cerca}
}
// Carrito amarillo de supermercado, en fila de corral.
function carritos(f,s0,d,n){
 for(let i=0;i<n;i++){
  const s=s0+i*.34
  f.caja(s,s+.3,.42,.98,d+.42,d-.42,0xf0be12)
  f.caja(s+.02,s+.28,.18,.24,d+.36,d-.36,0x3b3f42)
  f.caja(s+.05,s+.08,.98,1.08,d+.44,d-.44,0x2b2f32)
 }
}

// ---------------------------------------------------------------- Éxito Niza
// Supermercado de un piso, Calle 120 con Av. Suba. Fachada norte hacia el
// parqueadero: vitrina corrida bajo alero blanco, panel amarillo acanalado
// con «éxito vecino» y aviso de Cafam Droguerías. Fachada oriental hacia la
// Av. Suba con franja amarilla en voladizo. Cubierta gris a cuatro aguas.
const amarillo=0xf3c514,acanalado=0xdcae0b,blancoExito='#eeede8',grafito='#2a2b2d'
const norteExito=eje([-3307.1,-1844.8],[-3275.9,-1860.5])
const orienteExito=eje([-3275.9,-1860.5],[-3241.8,-1792.2])
// Eje del carril occidental de la Av. Suba frente al almacén, para la reja.
const ejeSuba=eje([-3283.1,-1896.7],[-3214.1,-1811.1])
const rejaExito=[[22,30.5],[36.5,104]].map(([a,b])=>eje(p(ejeSuba,a,-11.7),p(ejeSuba,b,-11.7)))
const parqueo=caja(norteExito,-2,norteExito.l+3,0,25.5)
function* exitoNiza(k,q,n){
 const N=norteExito,E=orienteExito,cerca=n===2
 const y=k.piso(media(q),.12)
 k.cuerpo(q,y+5.6,blancoExito,'#b9bcba')
 cuatroAguas(k,E,1.2,E.l-1.2,-1.2,-31.5,y+5.6,2.7,'#c7cbca','#a9aeac')
 // Remate de la cubierta: canto gris corrido sobre los muros.
 for(const e of lados(q))if(e.l>2)frente(k,e,y,cerca).caja(-.05,e.l+.05,5.6,5.85,.12,-.25,0x9ea3a2)
 yield
 const f=frente(k,N,y,cerca),w=N.l
 // Zócalo, pilares salientes y vitrina en dos franjas bajo el alero.
 f.caja(-.2,w+.2,-.4,.42,.16,-.02,0x8e908d)
 const tramos=Math.round(w/4.4)
 for(let j=0;j<=tramos;j++){const s=w*j/tramos;f.caja(s-.22,s+.22,.42,3.3,.32,-.02,0xdedcd6)}
 f.vidrio(.25,w-.25,.5,2.45,.06,tramos*3)
 f.caja(.2,w-.2,2.45,2.56,.14,.02,metal)
 f.vidrio(.25,w-.25,2.56,3.2,.06,tramos*3,0x6a8790)
 // Alero blanco que vuela 1,7 m, con canto y filete gris.
 f.caja(-.35,w+.35,3.3,3.72,1.75,-.05,0xf4f3ef)
 f.placa(-.35,w+.35,3.42,3.52,1.76,0xa7aca9)
 if(cerca)for(let s=1.5;s<w;s+=3)f.caja(s-.3,s+.3,3.27,3.3,1.2,.9,0xfafaf2)
 // Panel amarillo acanalado en la mitad oriental, con remate blanco.
 const a0=w*.4
 f.caja(a0,w+.4,3.72,6.15,.5,-.05,amarillo)
 f.caja(a0-.05,w+.45,6.15,6.3,.58,-.08,0xf1f0ea)
 if(cerca)for(let s=a0+.15;s<w+.3;s+=.32)f.caja(s,s+.06,3.75,6.12,.55,.5,acanalado)
 f.aviso('exito',a0+(w+.4-a0)*.52,4.2,(w-a0)*.78,1.6,.6)
 // Aviso de Cafam Droguerías sobre el muro blanco del extremo occidental.
 f.caja(.9,6.3,3.72,7.1,.22,-.02,0x0c7e83)
 f.aviso('cafam',3.6,3.82,5.2,3.2,.24)
 yield
 // Acceso con puertas de vidrio, manijas y marquesina; corral de carritos.
 f.acceso(w*.62,4.4,3.0,.08,0)
 f.caja(w*.62-2.4,w*.62+2.4,.0,.06,1.8,-.02,0x9a9c98)
 if(cerca){
  carritos(f,w*.3,1.2,10)
  for(const s of [w*.3-.4,w*.3+3.8])f.caja(s-.03,s+.03,0,1.05,1.75,.65,metal,'steel')
  f.caja(w*.3-.4,w*.3+3.8,1.0,1.05,1.75,1.7,metal,'steel')
  for(const s of [w*.5,w*.75])f.caja(s-.1,s+.1,0,.9,2.6,2.4,0x3c4143)
 }
 yield
 // Fachada a la Av. Suba: franja amarilla en voladizo, local esquinero.
 const o=frente(k,E,y,cerca),L=E.l
 o.caja(-.2,L,-.4,.42,.16,-.02,0x8e908d)
 o.caja(-.4,L,3.45,6.15,.62,-.05,amarillo)
 o.caja(-.45,L+.05,6.15,6.3,.7,-.08,0xf1f0ea)
 o.caja(-.45,L+.05,3.3,3.45,.7,-.08,0xbfc2bf)
 if(cerca)for(let s=-.3;s<L;s+=.32)o.caja(s,s+.06,3.48,6.12,.67,.62,acanalado)
 o.aviso('exito',L*.72,3.9,8.6,2.2,.72)
 for(const s of [.6,4.6,8.6,12.2])o.caja(s-.2,s+.2,.42,3.45,.3,-.02,0xdedcd6)
 o.vidrio(.8,12,.5,2.4,.06,9)
 o.vidrio(.8,12,2.5,3.3,.06,9,0x6a8790)
 for(let s=16;s<L-8;s+=7.5){
  o.caja(s,s+3,.8,2.7,.12,-.02,0x2d3335)
  o.placa(s+.1,s+2.9,.9,2.6,.13,0x4f6b73,'glass')
 }
 for(const s of [L-6,L-3])o.caja(s,s+1.8,0,2.5,.08,-.02,0x6f7472)
 yield
}
// Parqueadero frente al acceso: andén de adoquín, demarcación, muro bajo con
// malla sobre la Calle 120, talanquera en la entrada y reja hacia la Av. Suba.
const entradaParqueo=[1,8.5]
const mallaCalle120=[[-2,entradaParqueo[0]],[entradaParqueo[1],norteExito.l+3]]
function* parqueadero(k,n){
 const N=norteExito,cerca=n===2,f=frente(k,N,k.piso(media(parqueo)),cerca)
 k.plano(caja(N,-1,N.l+2,0,3.4),q=>k.piso(q,.19),'#d9bba8','pavers')
 k.plano(caja(N,-2,N.l+3,3.4,25.5),q=>k.piso(q,.165),'#7a7d7d','road')
 const raya=(a,b,i,j,c='#e9e8e2')=>k.plano(caja(N,a,b,i,j),q=>k.piso(q,.185),c)
 for(const [v0,v1] of [[3.6,8.6],[14.4,19.4],[19.4,24.4]]){
  for(let u=0;u<=N.l+.5;u+=2.5)raya(u-.06,u+.06,v0,v1)
  raya(0,N.l,v1-.06,v1+.06)
 }
 raya(0,N.l,3.5,3.62)
 // Paso peatonal pintado hacia la entrada y flechas de circulación.
 for(let i=0;i<6;i++)raya(N.l*.62-2+i*.8,N.l*.62-1.6+i*.8,3.62,8.6,'#f1efe6')
 yield
 for(const u of [N.l*.25,N.l*.75])luz(k,N,u,11.5,n)
 // Muro bajo con malla sobre la Calle 120.
 for(const [a,b] of mallaCalle120){
  f.caja(a,b,0,.7,26.0,25.7,0xb2b0a8)
  f.caja(a,b,.7,.78,26.05,25.65,0xc8c6bf)
  if(n)for(let s=a;s<=b;s+=2.5){f.caja(s-.03,s+.03,.78,2.0,25.9,25.84,metal)}
  if(n)f.caja(a,b,1.95,2.0,25.9,25.84,metal)
  if(cerca){for(let s=a+.1;s<b;s+=.1)f.placa(s,s+.012,.8,1.95,25.87,0x5d6563);for(let h=.85;h<1.95;h+=.1)f.placa(a,b,h,h+.012,25.875,0x5d6563)}
 }
 // Entrada vehicular: caseta, talanquera y avisos de parqueadero.
 {const [a,b]=entradaParqueo
  f.caja(b+.2,b+1.6,0,2.4,25.4,24.1,0xe7e5df)
  f.caja(b+.1,b+1.7,2.4,2.55,25.5,24.0,0x3a3f42)
  if(n){f.placa(b+.35,b+1.45,1.0,1.9,25.41,0x4f6b73,'glass')
   f.caja(b-.25,b+.05,0,1.0,24.9,24.6,0xf2c200)
   f.caja(a+.2,b-.15,.92,1.0,24.8,24.7,0xf4f4f0);for(let s=a+.7;s<b-.2;s+=1.2)f.caja(s,s+.6,.92,1.0,24.81,24.69,0xd6262d)}
  f.caja(a-.12,a+.12,0,3.2,26.6,26.36,metal)
  f.aviso('parqueo',a,2.1,1.1,1.1,26.62)
  f.aviso('salida',a+3.5,2.0,1.6,.8,26.45)
  f.caja(a+2.68,a+2.78,0,2.0,26.45,26.35,metal);f.caja(a+4.22,a+4.32,0,2.0,26.45,26.35,metal)}
 // Bicicletero y materas junto al andén del almacén.
 if(cerca){
  for(let s=-.5;s<3;s+=.75){f.caja(s,s+.05,0,.8,2.9,2.85,claro,'steel');f.caja(s,s+.05,0,.8,2.25,2.2,claro,'steel');f.caja(s,s+.05,.75,.8,2.9,2.2,claro,'steel')}
  for(const s of [N.l*.45,N.l*.82])f.jardin(s,2.2,2.6)
 }
 yield
 // Reja de barrotes negros entre los jardines y el andén de la avenida.
 for(const r of rejaExito){
  for(let u=0;u<r.l;u+=2.4){
   const w=Math.min(2.4,r.l-u),y0=k.piso(p(r,u+w/2))
   k.bloque(r,u+w/2,0,y0+.15,w,.06,.06,grafito)
   k.bloque(r,u+w/2,0,y0+1.32,w,.06,.06,grafito)
   k.bloque(r,u,0,y0,.08,.08,1.42,grafito)
   if(n)for(let a=u+.16;a<u+w;a+=n===2?.14:.28)k.franja(r,a,.025,y0+.15,1.17,.02,grafito)
  }
  yield
 }
 // Materas con arbustos y palmas entre la fachada y la reja.
 if(n){const o=frente(k,orienteExito,k.piso(media(parqueo)),cerca)
  for(let u=3;u<orienteExito.l-4;u+=5.5)o.jardin(u,3.6,6.5)}
}

// ---------------------------------------------------- Centro Deportivo Choquenzá
// Club entre la Cra. 71D y la Av. Boyacá. Posiciones medidas sobre la
// ortofoto, referidas a los cruces de la Cra. 71D con las calles 120 y 121.
const ejeCampo=[.5732,.8192]
const ejeLocal=(c,largo)=>eje([c[0]-ejeCampo[0]*largo/2,c[1]-ejeCampo[1]*largo/2],[c[0]+ejeCampo[0]*largo/2,c[1]+ejeCampo[1]*largo/2])
const canchas=[ejeLocal([-4145,-1581],104),ejeLocal([-4224,-1526],96)]
const anchosCancha=[66,60]
const tenis=ejeLocal([-4220,-1645.1],36)
const arena=ejeLocal([-4119.3,-1500.1],24)
const columpios=ejeLocal([-4154.3,-1463.3],6),rodadero=ejeLocal([-4148,-1445],5)
// Seto de cipreses del costado occidental de la Cra. 71D, con portones en la
// Calle 120 y en el acceso al parqueadero.
const ejeCra71D=eje([-3996.6,-1523],[-4158.4,-1739.1])
const setos=[[24,190],[198,262]].map(([a,b])=>eje(p(ejeCra71D,a,6.8),p(ejeCra71D,b,6.8)))
function rayasCancha(k,e,ancho,n){
 const w=ancho/2,L=e.l,cota=q=>k.piso(q,.07)
 const linea=(u0,u1,v0,v1)=>k.plano(caja(e,u0,u1,v0,v1),cota,'#f1f2ec')
 linea(0,L,-w,-w+.12);linea(0,L,w-.12,w);linea(0,.12,-w,w);linea(L-.12,L,-w,w);linea(L/2-.06,L/2+.06,-w,w)
 for(const [a,s] of [[0,1],[L,-1]]){
  const [u0,u1]=s>0?[a,a+16.5]:[a-16.5,a],[g0,g1]=s>0?[a,a+5.5]:[a-5.5,a]
  linea(Math.min(u0,u1),Math.max(u0,u1),-20.16,-20.04);linea(Math.min(u0,u1),Math.max(u0,u1),20.04,20.16)
  linea(s>0?a+16.44:a-16.56,s>0?a+16.56:a-16.44,-20.16,20.16)
  linea(Math.min(g0,g1),Math.max(g0,g1),-9.16,-9.04);linea(Math.min(g0,g1),Math.max(g0,g1),9.04,9.16)
  linea(s>0?a+5.44:a-5.56,s>0?a+5.56:a-5.44,-9.16,9.16)
 }
 const N=n===2?28:16,c=p(e,L/2)
 for(let i=0;i<N;i++){
  const a=i*2*Math.PI/N,b0=(i+1)*2*Math.PI/N
  const r=(t,s)=>[c[0]+Math.cos(t)*s,c[1]+Math.sin(t)*s]
  k.plano([r(a,9.09),r(a,9.21),r(b0,9.21),r(b0,9.09)],cota,'#f1f2ec')
 }
}
function arco(k,e,u,n){
 for(const v of [-3.66,3.66]){
  const q=p(e,u,v),y=k.piso(q)
  k.barra(q,q,y,y+2.44,.06,'#f4f4f0')
  if(n){const r=p(e,u+(u?1.6:-1.6),v);k.barra(q,r,y+2.44,y,.025,'#bfc3c0')}
 }
 const a=p(e,u,-3.66),b0=p(e,u,3.66),y=k.piso(a)
 k.barra(a,b0,y+2.44,y+2.44,.06,'#f4f4f0')
}
function* choquenza(k,celda,n){
 if(celda==='-16_-6'){
  // Las dos canchas de fútbol quedan en esta celda.
  for(const [i,e] of canchas.entries()){
   rayasCancha(k,e,anchosCancha[i],n)
   arco(k,e,0,n);arco(k,e,e.l,n)
   yield
  }
  // Tres canchas de tenis en polvo de ladrillo con malla perimetral.
  const t=tenis,W=32.5
  k.plano(caja(t,-1,t.l+1,-W,W),q=>k.piso(q,.04),'#b5623d','clay')
  for(let i=0;i<3;i++){
   const v=-W+W*2*(i+.5)/3,w=5.49,l=11.89,u=t.l/2,cota=q=>k.piso(q,.055)
   const linea=(a,b,c,d)=>k.plano(caja(t,a,b,v+c,v+d),cota,'#f2eee6')
   linea(u-l,u+l,-w,-w+.07);linea(u-l,u+l,w-.07,w);linea(u-l,u+l,-4.11,-4.04);linea(u-l,u+l,4.04,4.11)
   linea(u-l,u-l+.07,-w,w);linea(u+l-.07,u+l,-w,w);linea(u-6.4,u-6.33,-4.11,4.11);linea(u+6.33,u+6.4,-4.11,4.11)
   linea(u-6.4,u+6.4,-.035,.035)
   const a=p(t,u,v-6.4),b0=p(t,u,v+6.4),y=k.piso(a)
   k.barra(a,a,y,y+1.07,.04,'#2e3a33');k.barra(b0,b0,y,y+1.07,.04,'#2e3a33')
   if(n)k.b.face('solid',[k.pos(a,y+.1),k.pos(b0,y+.1),k.pos(b0,y+.95),k.pos(a,y+.95)],'#262b29',[0,0,1,0,1,1,0,1])
  }
  yield
  for(const [u0,v0,u1,v1] of [[-1,-W,t.l+1,-W],[t.l+1,-W,t.l+1,W],[t.l+1,W,-1,W],[-1,W,-1,-W]]){
   const f=eje(p(t,u0,v0),p(t,u1,v1))
   for(let u=0;u<f.l;u+=3){
    const q=p(f,u),y=k.piso(q)
    k.barra(q,q,y,y+3.4,.045,'#355344')
    if(n){
     const r=p(f,Math.min(f.l,u+3))
     k.barra(q,r,y+3.35,k.piso(r)+3.35,.03,'#355344')
     k.bloque(f,u+Math.min(3,f.l-u)/2,0,y+.05,Math.min(3,f.l-u),.04,2.1,'#2b4a3a')
    }
   }
  }
  yield
  // Seto alto y tupido sobre la Cra. 71D, con cipreses que lo sobrepasan.
  for(const s of setos){
   const paso=n===2?1.6:4
   for(let u=0;u<s.l;u+=paso){
    const w=Math.min(paso,s.l-u),q=p(s,u+w/2),y=k.piso(q)
    const alto=2.8+((u*7.3)%1.0),j=n===2?((u*3.7)%.36)-.18:0
    k.bloque(s,u+w/2,j,y,w+.25,1.5+Math.abs(j),alto,['#3e5c34','#36522f','#46663a','#3a5631'][(u/paso|0)%4])
    if(n===2)k.bloque(s,u+w/2,-j,y+alto-.2,w*.7,1.1,.45+((u*5.1)%.4),['#4a6b3d','#3f5f35'][(u/paso|0)%2])
    if(n&&(u/paso|0)%(n===2?5:2)===0){
     const c=p(s,u+w/2,((u*3.1)%1)-.5)
     k.barra(c,c,y+alto-.4,y+alto+2.4,.9,'#3a5a31',.05)
    }
   }
   yield
  }
 }
 if(celda==='-16_-5'){
  // Cancha de voleibol en arena, kioscos del Parque Infantil y juegos.
  const e=arena
  k.plano(caja(e,0,e.l,-8,8),q=>k.piso(q,.045),'#d9c79e','paving')
  for(const v of [-4.6,4.6]){const q=p(e,e.l/2,v),y=k.piso(q);k.barra(q,q,y,y+2.43,.05,'#e4e4de')}
  if(n){const a=p(e,e.l/2,-4.6),b0=p(e,e.l/2,4.6),y=k.piso(a);k.b.face('solid',[k.pos(a,y+1.43),k.pos(b0,y+1.43),k.pos(b0,y+2.43),k.pos(a,y+2.43)],'#2a2d2c',[0,0,1,0,1,1,0,1])}
  yield
  // Columpios de tubo y rodadero con escalera.
  {
   const e=columpios,y=k.piso(p(e,3))
   for(const u of [0,e.l])for(const s of [-1,1]){
    const a=p(e,u,s*.9),q=p(e,u)
    k.barra(a,q,y,y+2.3,.05,'#c9382f')
   }
   k.barra(p(e,0),p(e,e.l),y+2.3,y+2.3,.06,'#c9382f')
   if(n)for(const u of [1.5,3,4.5]){
    for(const s of [-.22,.22])k.barra(p(e,u+s),p(e,u+s),y+.5,y+2.3,.012,'#8d8f8c')
    k.bloque(e,u,0,y+.45,.5,.2,.05,'#2c2f2e')
   }
  }
  {
   const e=rodadero,y=k.piso(p(e,2))
   k.bloque(e,.6,0,y,1.2,1.2,1.8,'#e2b43a')
   k.techo([[...p(e,1.2,-.4),y+1.8],[...p(e,1.2,.4),y+1.8],[...p(e,e.l,.4),y+.25],[...p(e,e.l,-.4),y+.25]],'#2f7cc0')
   for(const s of [-.4,.4])k.barra(p(e,0,s),p(e,-1.2,s),y+1.8,y,.04,'#5c615e')
  }
  yield
 }
}
// Kiosco: piso de concreto, columnas de madera y cubierta cónica de teja.
function* kiosco(k,q,n){
 const c=media(q),r=q.reduce((s,v)=>s+dist(v,c),0)/q.length,y=k.piso(c)
 const hacia=(v,f)=>[c[0]+(v[0]-c[0])*f,c[1]+(v[1]-c[1])*f]
 k.plano(q,()=>y+.12,'#b8ae9d','paving')
 for(const [i,v] of q.entries()){
  const w=q[(i+1)%q.length],a=hacia(v,.9)
  k.barra(a,a,y,y+2.6,.09,'#6b4a35')
  if(n)k.barra(a,hacia(w,.9),y+2.45,k.piso(c)+2.45,.05,'#6b4a35')
  k.techo([[...hacia(v,1.18),y+2.6],[...hacia(w,1.18),y+2.6],[...c,y+2.6+r*.6]],i%2?'#7d5a46':'#8a6450')
 }
 if(n)k.barra(c,c,y+2.5+r*.6,y+3.2+r*.6,.05,'#4e443b')
 yield
}
// Casa club, pabellón y portería: muros blancos sobre zócalo de piedra,
// ventanas de marco de madera con antepecho, aleros con tapa y teja de barro.
const teja='#a65f45',tejaOscura='#8c4f3b',muroClub='#eeeae0',madera=0x6a4430,piedra=0x8f8577
function* edificioClub(k,q,pisos,n,id){
 const e=lados(q).sort((a,b)=>b.l-a.l)[0],m=media(q),cerca=n===2
 const fondo=Math.max(...q.map(r=>-((r[0]-e.a[0])*e.dz-(r[1]-e.a[1])*e.dx)))
 const y=k.piso(m,.1),h=id===porteria?2.7:3.4,alto=id===porteria?1.1:Math.min(2.4,fondo*.3)
 k.cuerpo(q,y+h,muroClub)
 dosAguas(k,e,-.6,e.l+.6,.75,-fondo-.75,y+h,alto,id===pabellon?tejaOscura:teja,muroClub)
 // Tapas de alero en los dos faldones.
 const f0=frente(k,e,y,cerca)
 f0.caja(-.6,e.l+.6,h-.22,h+.02,.8,.6,0xf2efe6)
 f0.caja(-.6,e.l+.6,h-.22,h+.02,-fondo-.6,-fondo-.8,0xf2efe6)
 yield
 for(const f of lados(q)){
  if(f.l<2.5)continue
  const g=frente(k,f,y,cerca)
  g.caja(-.05,f.l+.05,-.4,.55,.1,-.02,piedra,cerca?'cement':'solid')
  g.caja(-.05,f.l+.05,.55,.62,.14,-.02,0xd8d2c4)
  const hacia71D=dist(cercano(p(f,f.l/2,6),ejeCra71D),p(f,f.l/2,6))<dist(cercano(p(f,f.l/2,-6),ejeCra71D),p(f,f.l/2,-6))
  const N=Math.max(1,Math.floor(f.l/3.4)),puerta=hacia71D&&f.l>6?Math.floor(N/2):-1
  for(let i=0;i<N;i++){
   const s=(i+.5)*f.l/N
   if(i===puerta){
    g.caja(s-.95,s+.95,.0,2.55,.16,-.02,madera)
    g.placa(s-.8,s+.8,.08,2.4,.17,0x5a3a28)
    if(cerca){g.vidrio(s-.65,s+.65,1.1,2.25,.18,2,0x4f6460);g.caja(s+.45,s+.5,1.0,1.3,.3,.17,claro,'steel')}
    g.caja(s-1.3,s+1.3,2.55,2.7,1.1,-.02,0xf4f1ea)
    if(id===club[0])g.aviso('club',s,h-.5,2.6,.48,.16)
    continue
   }
   const a=id===porteria?.55:.7
   g.caja(s-a-.1,s+a+.1,.95,2.55,.14,-.02,madera)
   g.vidrio(s-a,s+a,1.05,2.45,.15,cerca?2:1,0x48605e)
   g.caja(s-a-.18,s+a+.18,.88,.98,.3,-.02,0xe6e0d2)
   if(cerca)g.caja(s-.03,s+.03,1.05,2.45,.19,.15,madera)
  }
  yield
 }
}
// Coliseo de tenis: zócalo, pilares metálicos salientes, banda de
// policarbonato por paños y bóveda de lámina con canto.
function* coliseoTenis(k,q,n){
 const e=lados(q).sort((a,b)=>b.l-a.l)[0],cerca=n===2
 const fondo=Math.max(...q.map(r=>-((r[0]-e.a[0])*e.dz-(r[1]-e.a[1])*e.dx)))
 const y=k.piso(media(q),.1)
 k.cuerpo(q,y+6.2,'#d8d9d4','#9fa4a3')
 for(const f of lados(q)){
  const g=frente(k,f,y,cerca),M=Math.max(1,Math.round(f.l/5))
  g.caja(-.05,f.l+.05,-.4,1.1,.12,-.02,0x9a9b96,'cement')
  g.vidrio(0,f.l,2.2,5.6,.06,M*2,0xb7c6c2)
  g.caja(-.1,f.l+.1,5.6,6.35,.18,-.02,0x5f6b68)
  for(let j=0;j<=M;j++){const s=f.l*j/M;g.caja(s-.14,s+.14,1.1,6.2,.3,-.02,0x6c7774)}
  yield
 }
 // Bóveda de lámina sobre el eje largo, con cantos en los extremos.
 const N=n===2?12:6,P=(u,v,h)=>[...p(e,u,v),h]
 for(let j=0;j<N;j++){
  const a=Math.PI*j/N,b0=Math.PI*(j+1)/N,v1=-fondo/2-(fondo/2+.4)*Math.cos(a),v2=-fondo/2-(fondo/2+.4)*Math.cos(b0)
  k.techo([P(-.4,v1,y+6.2+3.2*Math.sin(a)),P(e.l+.4,v1,y+6.2+3.2*Math.sin(a)),P(e.l+.4,v2,y+6.2+3.2*Math.sin(b0)),P(-.4,v2,y+6.2+3.2*Math.sin(b0))],j%2?'#a3a8a7':'#b0b5b3')
  if(n)for(const u of [-.4,e.l+.4])k.barra(p(e,u,v1),p(e,u,v2),y+6.2+3.2*Math.sin(a),y+6.2+3.2*Math.sin(b0),.12,'#5f6b68')
 }
 yield
}
// Talanquera de la portería al final de la Calle 120.
function talanquera(k,n){
 const a=[-4012.9,-1524.4],b=[-4015.3,-1529.2],y=k.piso(a),e=eje(a,b)
 k.bloque(e,0,0,y,.4,.4,1.1,'#f2c200')
 k.barra(p(e,.1),p(e,e.l+.3),y+1.0,y+1.0,.05,'#f4f4f0')
 if(n)for(let u=.6;u<e.l;u+=1.2)k.barra(p(e,u),p(e,u+.6),y+1.0,y+1.0,.055,'#d6262d')
}

// ------------------------------------------- Locales de la Av. Suba
// Cuatro frentes al norte de la Calle 120, leídos en fotos de calle (2025-2026):
// Jenagro en la esquina, Be Strong Unity, Healthy y Escape Room Colombia.
const locales=new Map([
 [2213529132,{rotulo:'jenagro',muro:'#b46a4d',m:'brick',pilar:0x1f2326,banda:0x1f2326,filete:0x3d8f2f,vitrina:0x3a5157,atico:true}],
 [2213529147,{rotulo:'strong',muro:'#ecebe6',pilar:0xd9d9d4,banda:0xf1f1ee,filete:0x2d3033,vitrina:0x262f33}],
 [2213529146,{rotulo:'healthy',muro:'#eeeeea',pilar:0xdcdcd8,banda:0xf5f6f3,filete:0x3aa5a1,vitrina:0x4a6b70,lamas:true}],
 [2213529145,{rotulo:'escape',muro:'#d9d6cf',pilar:0x2a2c2e,banda:0x161616,filete:0xf39a1e,vitrina:0x33424a}]
])
function frenteAvenida(q,vias){
 let mejor=null
 for(const e of lados(q)){
  if(e.l<4)continue
  const m=p(e,e.l/2)
  for(const v of vias){
   if(!avenidaSuba(v.n))continue
   const c=cercano(m,v.s),dd=dist(c,m)
   if(dd<.5||dd>45)continue
   if(((c[0]-m[0])*e.dz-(c[1]-m[1])*e.dx)/dd<.8)continue
   if(!mejor||e.l>mejor.l)mejor=e
  }
 }
 return mejor??lados(q).sort((a,b)=>b.l-a.l)[0]
}
function* localSuba(k,q,pisos,n,d,id){
 const s=locales.get(id),cerca=n===2
 const e=frenteAvenida(q,segmentos(d)),L=e.l
 const y=k.piso(p(e,L/2),.12),H=pisos*3.2
 k.cuerpo(q,y+H+.45,s.muro,'#8d8b86',s.m)
 for(const f of lados(q))if(f.l>2)frente(k,f,y,cerca).caja(-.05,f.l+.05,H+.3,H+.6,.16,-.2,0xcfcdc6)
 yield
 const f=frente(k,e,y,cerca),T=Math.max(1,Math.round(L/4.4))
 // Primer piso: zócalo, pilares salientes, vitrina en dos franjas, acceso.
 f.caja(-.1,L+.1,-.4,.35,.16,-.02,0x6f6f6b)
 for(let j=0;j<=T;j++){const u=L*j/T;f.caja(u-.22,u+.22,.35,3.1,.3,-.02,s.pilar)}
 const puerta=L*(T>1?.5/T:.5)
 for(let j=0;j<T;j++){
  const a=L*j/T+.25,b=L*(j+1)/T-.25
  if(j===0){f.acceso(puerta,Math.min(1.9,b-a),2.45,.04,0);continue}
  f.vidrio(a,b,.45,2.4,.05,cerca?3:1,s.vitrina)
  if(s.rotulo==='jenagro'&&j<3)f.aviso('verduras',(a+b)/2,.9,b-a-.3,1.4,.07)
 }
 f.caja(.2,L-.2,2.4,2.5,.12,.02,metal)
 f.vidrio(.25,L-.25,2.5,3.05,.05,cerca?T*3:T,s.vitrina+0x101010)
 // Banda corrida que vuela con canto y filete de color, y el aviso real.
 f.caja(-.15,L+.15,3.1,3.75,.95,-.02,s.banda)
 f.placa(-.15,L+.15,3.12,3.22,.96,s.filete)
 f.aviso(s.rotulo,L/2,3.25,Math.min(L*.8,s.rotulo==='strong'?9:5.2),s.rotulo==='strong'?.5:s.rotulo==='jenagro'?1.15:1.3,.97)
 yield
 // Pisos superiores: ventanas corridas con marco, antepecho y lamas.
 for(let i=1;i<pisos;i++){
  const h0=i*3.2
  f.caja(-.05,L+.05,h0+.55,h0+.68,.2,-.02,s.pilar)
  f.vidrio(.6,L-.6,h0+.75,h0+2.65,.05,cerca?T*2:T,s.vitrina)
  if(s.lamas&&cerca)for(let h=h0+.85;h<h0+2.6;h+=.22)f.caja(.6,L-.6,h,h+.05,.32,.2,0xd9dad5)
  for(let j=0;j<=T;j++){const u=.6+(L-1.2)*j/T;f.caja(u-.08,u+.08,h0+.7,h0+2.7,.16,-.02,s.pilar)}
 }
 if(s.atico){
  f.caja(1.2,L-1.2,H+.6,H+3.2,-2.4,-9,0x2e3538)
  f.vidrio(1.3,L-1.3,H+.75,H+3.0,-2.38,cerca?8:2,0x40555b)
  f.caja(1,L-1,H+3.2,H+3.45,-2.2,-9.2,0x1f2326)
 }
 // A pie de calle: materas y bicicletero.
 if(cerca){
  f.jardin(L*.75,2.4,1.9)
  if(s.rotulo==='jenagro')for(let u=L-4;u<L-1;u+=.7){f.caja(u,u+.05,0,.8,2.4,2.35,claro,'steel');f.caja(u,u+.05,0,.8,1.75,1.7,claro,'steel');f.caja(u,u+.05,.75,.8,2.4,1.7,claro,'steel')}
 }
 yield
}
function segmentos(d){
 const vias=[]
 for(const v of d[0])for(let i=1;i<v[3].length;i++){
  const s=eje(v[3][i-1],v[3][i])
  if(s.l>.4)vias.push({n:v[2],w:v[0]/100,s})
 }
 return vias
}

// ------------------------------------------- Casas de Niza y frentes de la Av. Suba
// Antejardines cerrados con reja sobre murete de ladrillo, y avisos de bandera
// en los locales de la Av. Suba. El análisis se hace al abrir la celda y lo
// usan tanto el dibujo como las colisiones.
const analisis=new Map()
const avenidaSuba=n=>n==='Transversal 60'||n==='Avenida Suba'
function analizar(id,d){
 const vias=[]
 for(const v of d[0])for(let i=1;i<v[3].length;i++){
  const s=eje(v[3][i-1],v[3][i])
  if(s.l>.4)vias.push({n:v[2],w:v[0]/100,s})
 }
 const predios=d[1].map(([idp,pisos,,q])=>({id:idp,pisos,q}))
 const ocupado=(q,propio)=>predios.some(r=>r.id!==propio&&dentro(q,r.q))
 const rejas=[],avisos=[],bolardos=[]
 for(const {id:idp,pisos,q} of predios){
  if(sustituye(idp,id)||pisos>3||!dentro(media(q),contorno))continue
  if(Math.abs(area(q))>1300)continue
  for(const e of lados(q)){
   if(e.l<3)continue
   const m=p(e,e.l/2)
   let mejor=null
   for(const v of vias){
    const c=cercano(m,v.s),dd=dist(c,m)
    if(dd<.5||dd>45)continue
    const frente=((c[0]-m[0])*e.dz-(c[1]-m[1])*e.dx)/dd
    const paralelo=Math.abs(e.dx*v.s.dx+e.dz*v.s.dz)
    if(frente<.88||paralelo<.88)continue
    const gap=dd-v.w
    if(!mejor||gap<mejor.gap)mejor={gap,n:v.n,w:v.w}
   }
   if(!mejor)continue
   if(avenidaSuba(mejor.n)){
    if(mejor.gap<32&&e.l>4)avisos.push({e,id:idp})
    continue
   }
   if(mejor.w>4.5||mejor.gap<4.2||mejor.gap>11)continue
   const o=mejor.gap-3
   if([0,.5,1].some(t=>ocupado(p(e,e.l*t,o),idp)))continue
   rejas.push({e,o,id:idp})
  }
 }
 // Bolardos en el borde del andén occidental de la Av. Suba.
 for(const v of vias){
  if(!avenidaSuba(v.n))continue
  for(const lado of [-1,1])for(let u=1;u<v.s.l;u+=2.6){
   const q=p(v.s,u,lado*(v.w+.45))
   if(!dentro(q,contorno)||ocupado(q))continue
   if(vias.some(o=>dist(cercano(q,o.s),q)<o.w+.3))continue
   if(!predios.some(r=>dentro(media(r.q),contorno)&&r.q.some(c=>dist(c,q)<13)))continue
   bolardos.push(q)
  }
 }
 analisis.set(id,{rejas,avisos,bolardos})
}
const blancos=['#ecebe6','#ecebe6','#e6e6df','#25282a','#2f5243']
// Repetir un barrote por UV en un solo paño recortado. No hay transparencia
// ordenada ni descarga. Las pilastras y el remate conservan su volumen.
function materialReja(T,mats){
 if(!mats||mats.rejaNiza)return
 const pixels=new Uint8Array(64*4).fill(255)
 for(let i=0;i<64;i++)pixels[i*4+3]=i>=26&&i<38?255:0
 const map=new T.DataTexture(pixels,64,1)
 map.wrapS=T.RepeatWrapping;map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true
 mats.rejaNiza=new T.MeshPhongMaterial({map,alphaTest:.42,side:T.DoubleSide,vertexColors:true,specular:0x111111})
}
function* rejasCasas(k,lista,n){
 let i=0
 for(const {e,o,id} of lista){
  const color=tono(id,blancos),pintado=id%7===3
  const y=k.piso(p(e,e.l/2,o)),base=pintado?'#e4dfd3':'#a5583f',mb=pintado?'solid':'brick'
  // Mantener el ancho y la coronación en la vista próxima. A distancia
  // los paños de doble cara evitan modelar el interior de cada muro.
  if(n===2){
   k.bloque(e,e.l/2,o,y-.2,e.l,.22,.65,base,mb)
   k.bloque(e,e.l/2,o,y+.44,e.l,.26,.05,'#b9a99a')
  }else{
   k.franja(e,0,e.l,y-.2,.65,o,base)
   k.franja(e,0,e.l,y+.45,.04,o,'#b9a99a')
  }
  if(n){
   const N=Math.max(1,Math.round(e.l/3))
   for(let j=0;j<=N;j++){
    const u=e.l*j/N
    if(n===2)k.bloque(e,u,o,y-.2,.34,.34,2.15,base,mb)
    else k.franja(e,u-.17,.34,y+.49,1.46,o+.06,base)
   }
   for(const h of [1.84,.62])k.franja(e,0,e.l,y+h,.05,o+.025,color)
   const a=.15,b=e.l-.15
   if(b>a){
    const r=Math.max(1,Math.round((b-a)/.15))
    const P=(u,h)=>k.pos(p(e,u,o+.02),y+h)
    k.b.face('rejaNiza',[P(a,1.87),P(b,1.87),P(b,.49),P(a,.49)],color,[0,1,r,1,r,0,0,0])
   }
  }
  if(++i%6===0)yield
 }
}
const coloresAviso=['#d8262e','#1f5fa8','#f2b705','#2e8b57','#f4f4f0','#e2672b','#7b3f98']
function* avisosSuba(k,lista,bolardos,n){
 let i=0
 for(const {e,id} of lista){
  for(let u=2.2,j=0;u<e.l-1;u+=6.5,j++){
   const y=k.piso(p(e,u)),c=tono(id+j*3,coloresAviso)
   k.bloque(e,u,.75,y+3.15,.16,1.1,.8,c)
   if(n){
    k.bloque(e,u,.8,y+3.35,.2,.8,.36,c==='#f4f4f0'?'#c22d2d':'#f7f6f0')
    k.barra(p(e,u,.06),p(e,u,1.3),y+3.98,y+3.98,.025,'#3b3f3e')
   }
  }
  if(++i%8===0)yield
 }
 for(const q of bolardos){
  const y=k.piso(q)
  k.barra(q,q,y+.1,y+.95,.07,'#3c4140',.06)
  if(n)k.barra(q,q,y+.8,y+.86,.075,'#d9b23a')
 }
 yield
}

// -------------------------------------------------------------------- Ganchos
export function arboladoOnce(id,d){
 if(!celdasNizaSur.includes(id))return
 analizar(id,d)
 const libre=q=>{
  if(id==='-13_-7'&&dentro(q,parqueo))return false
  if(id==='-13_-7'&&rejaExito.some(r=>dist(cercano(q,r),q)<1.2))return false
  for(const [i,e] of canchas.entries()){
   const u=(q[0]-e.a[0])*e.dx+(q[1]-e.a[1])*e.dz,v=(q[0]-e.a[0])*e.dz-(q[1]-e.a[1])*e.dx
   if(u>-3&&u<e.l+3&&Math.abs(v)<anchosCancha[i]/2+3)return false
  }
  for(const [e,w,m] of [[tenis,32.5,2],[arena,8,2]]){
   const u=(q[0]-e.a[0])*e.dx+(q[1]-e.a[1])*e.dz,v=(q[0]-e.a[0])*e.dz-(q[1]-e.a[1])*e.dx
   if(u>-m-1&&u<e.l+m+1&&Math.abs(v)<w+m)return false
  }
  if(setos.some(s=>dist(cercano(q,s),q)<1.6))return false
  if(dist(q,p(columpios,3))<4.5||dist(q,p(rodadero,2))<3.5)return false
  const a=analisis.get(id)
  if(a?.rejas.some(({e,o})=>dist(cercano(q,eje(p(e,0,o),p(e,e.l,o))),q)<.7))return false
  return true
 }
 d[3]=d[3].filter(libre)
}
export function murosInstitucionales(id,rect){
 if(!celdasNizaSur.includes(id))return
 const a=analisis.get(id)
 if(a){
  for(const {e,o} of a.rejas)rect(...p(e,e.l/2,o),e.l+.3,.34,angulo(e))
  for(const q of a.bolardos)rect(...q,.16,.16)
 }
 if(id==='-13_-7'){
  for(const r of rejaExito)rect(...p(r,r.l/2),r.l,.12,angulo(r))
  const N=norteExito,g=angulo(N)
  for(const [a,b] of mallaCalle120)rect(...p(N,(a+b)/2,25.85),b-a,.35,g)
  rect(...p(N,entradaParqueo[1]+.9,24.75),1.4,1.3,g)
  rect(...p(N,entradaParqueo[0],26.48),.24,.24,g)
  for(const u of [norteExito.l*.25,norteExito.l*.75])rect(...p(norteExito,u,11.5),.2,.2)
 }
 if(id==='-16_-6'){
  for(const s of setos)rect(...p(s,s.l/2),s.l,1.5,angulo(s))
  const t=tenis,W=32.5
  for(const [u0,v0,u1,v1] of [[-1,-W,t.l+1,-W],[t.l+1,-W,t.l+1,W],[-1,W,-1,-W]]){
   const f=eje(p(t,u0,v0),p(t,u1,v1));rect(...p(f,f.l/2),f.l,.12,angulo(f))
  }
  // Lado norte con un vano de acceso de dos metros.
  const f=eje(p(t,t.l+1,W),p(t,-1,W))
  rect(...p(f,(f.l-2)/4),(f.l-2)/2,.12,angulo(f));rect(...p(f,f.l-(f.l-2)/4),(f.l-2)/2,.12,angulo(f))
 }
 if(id==='-16_-6')for(const e of canchas)for(const u of [0,e.l])for(const v of [-3.66,3.66])rect(...p(e,u,v),.14,.14)
 if(id==='-16_-5'){
  rect(...p(rodadero,.6),1.2,1.2,angulo(rodadero))
  for(const v of [-4.6,4.6])rect(...p(arena,arena.l/2,v),.12,.12)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasNizaSur.includes(t.id))return
 atlasNiza(T,mats)
 const k=util(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(id===exito)yield* exitoNiza(k,q,n)
  else if(id===coliseo)yield* coliseoTenis(k,q,n)
  else if(kioscos.has(id))yield* kiosco(k,q,n)
  else if(locales.has(id))yield* localSuba(k,q,pisos,n,d,id)
  else yield* edificioClub(k,q,pisos,n,id)
 }
 if(t.id==='-13_-7')yield* parqueadero(k,n)
 if(t.id==='-16_-6'||t.id==='-16_-5'||t.id==='-17_-6')yield* choquenza(k,t.id,n)
 if(t.id==='-16_-5')talanquera(k,n)
 if(!analisis.has(t.id))analizar(t.id,d)
 const a=analisis.get(t.id)
 if(n&&a.rejas.length)materialReja(T,mats)
 yield* rejasCasas(k,a.rejas,n)
 yield* avisosSuba(k,a.avisos,a.bolardos,n)
}
// Utilidades para las pruebas.
export const nizaSur={analizar,analisis,contorno,norteExito,orienteExito,canchas,setos,celdasAtlas}
